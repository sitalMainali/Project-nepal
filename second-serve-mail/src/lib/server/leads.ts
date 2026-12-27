import { promises as fs } from "node:fs";
import path from "node:path";
import { breakdownText, sanitiseInputs } from "@/lib/calculator";
import type { LeadInput } from "@/lib/schemas";
import { emails, site, winBackOffer } from "@/content";

export type StoredLead = {
  id: string;
  receivedAt: string;
  type: LeadInput["type"];
  name: string;
  email: string;
  venue?: string;
  details: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
};

const LABELS: Record<LeadInput["type"], string> = {
  audit: "Audit request",
  "health-check": "Guest-list health check",
  calculator: "Calculator breakdown",
  testimonial: "Testimonial submission",
  "win-back": "Mailing list sign-up",
};

export function toStoredLead(input: LeadInput, meta: { ip?: string; userAgent?: string } = {}): StoredLead {
  // Strip spam-control fields before storing.
  const { company_website: _hp, turnstileToken: _t, consent: _c, type, name = "", email, ...rest } = input as LeadInput & {
    name?: string;
    company_website?: string;
    turnstileToken?: string;
  };
  const details: Record<string, unknown> = { ...rest, consent: true, consentAt: new Date().toISOString() };
  if (input.type === "calculator") {
    details.inputs = sanitiseInputs(input.inputs);
    details.breakdown = breakdownText(input.inputs);
  }
  // Proof of marketing consent: the exact words they signed up under.
  if (input.type === "win-back") details.consentWording = winBackOffer.consent;
  return {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    type,
    name,
    email,
    venue: "venue" in input ? input.venue : undefined,
    details,
    ip: meta.ip,
    userAgent: meta.userAgent,
  };
}

// ── Email content ───────────────────────────────────────────────────────────
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function textToHtml(text: string): string {
  return `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#12303A">${escapeHtml(text)
    .split("\n\n")
    .map((p) => `<p style="margin:0 0 14px">${p.replace(/\n/g, "<br>")}</p>`)
    .join("")}</div>`;
}

function formatDetails(lead: StoredLead): string {
  const lines = [`Type: ${LABELS[lead.type]}`, `Email: ${lead.email}`];
  if (lead.name) lines.splice(1, 0, `Name: ${lead.name}`);
  if (lead.venue) lines.push(`Venue: ${lead.venue}`);
  for (const [k, v] of Object.entries(lead.details)) {
    if (k === "inputs" || k === "breakdown") continue;
    if (v === "" || v === undefined) continue;
    lines.push(`${k}: ${typeof v === "object" ? JSON.stringify(v) : String(v)}`);
  }
  if (typeof lead.details.breakdown === "string") lines.push("", lead.details.breakdown);
  lines.push("", `Received: ${lead.receivedAt}`, `Lead ID: ${lead.id}`);
  return lines.join("\n");
}

export function buildOwnerEmail(lead: StoredLead) {
  const text = formatDetails(lead);
  return {
    subject: `New lead: ${LABELS[lead.type]} from ${lead.name || lead.email}${lead.venue ? ` (${lead.venue})` : ""}`,
    text,
    html: textToHtml(text),
  };
}

export function buildAutoReply(lead: StoredLead) {
  if (lead.type === "win-back") {
    const { body, ps, signoff } = emails.winBackReply;
    const bookAt = /^https?:\/\//.test(site.bookingUrl) ? site.bookingUrl : `${site.url}/book`;
    const text = `${body}\n\n${signoff}\n\n${ps}\n\nPick a time: ${bookAt}\n\n\n${site.name}, ABN ${site.abn}, ${site.email}\nYou asked for this on our website and joined our email list. To unsubscribe, reply with "unsubscribe".`;
    return { subject: emails.winBackReply.subject, text, html: textToHtml(text) };
  }
  const firstName = lead.name.split(" ")[0];
  const bookingLine = /^https?:\/\//.test(site.bookingUrl) ? `\n\nBook a time: ${site.bookingUrl}` : "";
  const footer =
    "\n\nYou're receiving this one-off email because you submitted a form on our website. We won't add you to any marketing list unless you ask us to.";
  let copy: { subject: string; intro: string };
  let extra = "";
  switch (lead.type) {
    case "audit":
      copy = emails.auditReply;
      extra = bookingLine;
      break;
    case "health-check":
      copy = emails.healthCheckReply;
      break;
    case "calculator":
      copy = emails.calculatorReply;
      extra = `\n\n${lead.details.breakdown as string}\n\nThis is an estimate based on the assumptions you entered. It is not a guarantee of results.${bookingLine}`;
      break;
    case "testimonial":
      copy = emails.testimonialReply;
      break;
  }
  const text = `Hi ${firstName},\n\n${copy.intro}${extra}\n\n${emails.signoff}${footer}`;
  return { subject: copy.subject, text, html: textToHtml(text) };
}

// ── Delivery ────────────────────────────────────────────────────────────────
/**
 * secondservemails.com is verified in Resend. The address is send-only (no
 * mailbox), so every email sets a reply-to. If the domain ever loses its
 * verification, all form emails fail and visitors see an error.
 */
const DEFAULT_FROM = `${emails.senderName} <hello@secondservemails.com>`;

async function sendViaResend(msg: { to: string; subject: string; text: string; html: string; replyTo?: string; headers?: Record<string, string> }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || DEFAULT_FROM;
  if (!key) {
    console.warn(`[leads] RESEND_API_KEY not set, email not sent: "${msg.subject}"`);
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [msg.to],
      subject: msg.subject,
      text: msg.text,
      html: msg.html,
      ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      ...(msg.headers ? { headers: msg.headers } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
  return true;
}

/** Starts the follow-up series, an Automation in Resend triggered by this event. */
export const SIGNUP_EVENT = "popup.signup";

async function resend(method: "GET" | "POST", path: string, body?: unknown): Promise<Response> {
  return fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}

/**
 * Add a pop-up sign-up to Contacts in Resend, where the owner can see the list
 * and email it with Broadcasts, and start the follow-up series for people who
 * are new to the list. Needs an API key with full access: a "sending access"
 * key can't touch contacts. `unsubscribed` is left out on purpose, so signing
 * up again never overrides an earlier unsubscribe.
 */
async function addToMailingList(email: string): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false;
  let isNew = false;
  try {
    isNew = (await resend("GET", `/contacts/${encodeURIComponent(email)}`)).status === 404;
    const res = await resend("POST", "/contacts", { email });
    if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("[leads] adding to mailing list failed", err);
    return false;
  }
  if (isNew) {
    try {
      const res = await resend("POST", "/events/send", { event: SIGNUP_EVENT, email });
      if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
    } catch (err) {
      console.error("[leads] starting the follow-up series failed", err);
    }
  }
  return true;
}

/**
 * Store the lead. In order of preference:
 *  1. Google Sheet via an Apps Script web app (SHEETS_WEBHOOK_URL) - see docs/google-sheets-apps-script.js
 *  2. Local JSON-lines file (.data/leads.jsonl) when running locally
 * Resolves to whether the lead was actually kept. The server log only gets the
 * ID, type and venue, so on Vercel without a Sheet nothing is stored.
 */
async function storeLead(lead: StoredLead): Promise<boolean> {
  console.info("[leads] received", JSON.stringify({ id: lead.id, type: lead.type, venue: lead.venue }));
  const hook = process.env.SHEETS_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: process.env.SHEETS_WEBHOOK_SECRET ?? "", lead }),
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Sheets webhook error ${res.status}`);
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (data && data.ok === false) throw new Error(`Sheets webhook rejected lead: ${data.error ?? "unknown"}`);
    return true;
  }
  if (!process.env.VERCEL) {
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, "leads.jsonl"), JSON.stringify(lead) + "\n", "utf8");
    return true;
  }
  return false;
}

export async function processLead(input: LeadInput, meta: { ip?: string; userAgent?: string }) {
  const lead = toStoredLead(input, meta);
  const isSignup = lead.type === "win-back";
  const listed = isSignup && (await addToMailingList(lead.email));
  if (isSignup) {
    lead.details.mailingList = listed
      ? "Added to Contacts in Resend"
      : "NOT added. Add this address to Contacts in Resend yourself, and check that the API key has full access";
  }
  const owner = process.env.LEAD_NOTIFY_EMAIL || site.email;

  // Storage and owner notification are the critical path: if neither one
  // happens, including because it isn't set up, the visitor gets an error and
  // our email address instead of a false "thanks".
  const results = await Promise.allSettled([
    storeLead(lead),
    sendViaResend({ to: owner, replyTo: lead.email, ...buildOwnerEmail(lead) }),
  ]);
  const [stored, notified] = results;
  if (stored.status === "rejected") console.error("[leads] storage failed", stored.reason);
  if (notified.status === "rejected") console.error("[leads] owner email failed", notified.reason);
  const reached = listed || results.some((r) => r.status === "fulfilled" && r.value);
  if (!reached) {
    throw new Error("Lead could not be stored or delivered");
  }

  // Auto-reply is best effort, except for sign-ups, where it is what they asked for.
  try {
    await sendViaResend({
      to: lead.email,
      replyTo: site.email,
      ...buildAutoReply(lead),
      ...(isSignup ? { headers: { "List-Unsubscribe": `<mailto:${site.email}?subject=unsubscribe>` } } : {}),
    });
  } catch (err) {
    console.error("[leads] auto-reply failed", err);
    if (isSignup) throw err;
  }
  return lead;
}
