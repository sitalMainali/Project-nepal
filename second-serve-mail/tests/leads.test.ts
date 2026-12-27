import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { leadSchema } from "@/lib/schemas";
import { buildAutoReply, buildOwnerEmail, escapeHtml, processLead, toStoredLead } from "@/lib/server/leads";
import { _resetRateLimit, rateLimit } from "@/lib/server/rate-limit";
import { site, winBackOffer } from "@/content";
import { DEFAULT_INPUTS } from "@/lib/calculator";

const base = { name: "Alex Smith", email: "alex@example.com", consent: true as const };

describe("lead schema", () => {
  it("accepts a valid audit request", () => {
    const r = leadSchema.safeParse({ ...base, type: "audit", venue: "Example Bar", phone: "0400 000 000" });
    expect(r.success).toBe(true);
  });

  it("requires consent on every form", () => {
    for (const type of ["audit", "health-check", "calculator", "testimonial"]) {
      const r = leadSchema.safeParse({ ...base, consent: false, type, venue: "X Bar" });
      expect(r.success).toBe(false);
    }
  });

  it("rejects a filled honeypot", () => {
    const r = leadSchema.safeParse({ ...base, type: "audit", venue: "Example Bar", company_website: "http://spam" });
    expect(r.success).toBe(false);
  });

  it("rejects calculator inputs outside the caps", () => {
    const r = leadSchema.safeParse({ ...base, type: "calculator", venue: "X Bar", inputs: { ...DEFAULT_INPUTS, guests: -5 } });
    expect(r.success).toBe(false);
  });

  it("testimonials need explicit permission to publish", () => {
    const t = { ...base, type: "testimonial", role: "Owner", venue: "X Bar", quote: "It was a genuinely good experience working together." };
    expect(leadSchema.safeParse(t).success).toBe(false);
    expect(leadSchema.safeParse({ ...t, permission: true }).success).toBe(true);
  });
});

describe("lead emails", () => {
  it("calculator auto-reply includes the server-recomputed breakdown and disclaimer", () => {
    const input = leadSchema.parse({ ...base, type: "calculator", venue: "X Bar", inputs: DEFAULT_INPUTS });
    const lead = toStoredLead(input);
    const reply = buildAutoReply(lead);
    expect(reply.text).toContain("Hi Alex");
    expect(reply.text).toContain("Estimated extra revenue (12 months): $8,640");
    expect(reply.text).toContain("It is not a guarantee of results.");
    expect(buildOwnerEmail(lead).subject).toContain("Calculator breakdown");
  });

  it("no auto-reply contains an unfilled [PLACEHOLDER]", () => {
    const quote = "It was a genuinely good experience working together.";
    for (const extra of [
      { type: "audit" },
      { type: "health-check", listSize: "Under 1,000", tools: "none", lastSend: "Never" },
      { type: "calculator", inputs: DEFAULT_INPUTS },
      { type: "testimonial", role: "Owner", quote, permission: true },
    ]) {
      const reply = buildAutoReply(toStoredLead(leadSchema.parse({ ...base, venue: "X Bar", ...extra })));
      expect(reply.subject + reply.text).not.toMatch(/\[[A-Z ]+\]/);
    }
  });

  it("strips spam-control fields from stored leads", () => {
    const input = leadSchema.parse({ ...base, type: "audit", venue: "X Bar", turnstileToken: "tok", company_website: "" });
    const lead = toStoredLead(input);
    expect(JSON.stringify(lead)).not.toContain("turnstileToken");
    expect(JSON.stringify(lead)).not.toContain("company_website");
    expect(lead.details.consent).toBe(true);
  });

  it("escapes HTML in emails", () => {
    expect(escapeHtml(`<script>"x" & 'y'</script>`)).toBe("&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;");
    const input = leadSchema.parse({ ...base, name: "<b>Evil</b>", type: "audit", venue: "X Bar" });
    expect(buildOwnerEmail(toStoredLead(input)).html).not.toContain("<b>Evil</b>");
  });
});

describe("lead delivery on Vercel", () => {
  const input = leadSchema.parse({ ...base, type: "audit", venue: "X Bar" });
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("VERCEL", "1");
    for (const k of ["RESEND_API_KEY", "EMAIL_FROM", "LEAD_NOTIFY_EMAIL", "SHEETS_WEBHOOK_URL"]) vi.stubEnv(k, "");
    fetchMock.mockReset().mockImplementation(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    for (const m of ["info", "warn", "error"] as const) vi.spyOn(console, m).mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("fails instead of claiming success when nothing is set up", async () => {
    await expect(processLead(input, {})).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("needs only the Resend key to email the site inbox and the visitor", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    await processLead(input, {});
    const sent = fetchMock.mock.calls.map(([, init]) => JSON.parse(init.body));
    expect(sent.map((m) => m.to[0])).toEqual([site.email, base.email]);
    expect(sent[0].reply_to).toBe(base.email);
    expect(sent[1].reply_to).toBe(site.email);
    expect(sent[1].from).toBe("Sital | Second Serve Emails <hello@secondservemails.com>");
  });

  it("fails when Resend rejects the email and there is no Sheet", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    fetchMock.mockImplementation(async () => new Response("domain not verified", { status: 403 }));
    await expect(processLead(input, {})).rejects.toThrow();
  });

  it("succeeds on the Sheet alone", async () => {
    vi.stubEnv("SHEETS_WEBHOOK_URL", "https://sheet.example/exec");
    await expect(processLead(input, {})).resolves.toMatchObject({ venue: "X Bar" });
  });
});

describe("pop-up sign-up", () => {
  const input = leadSchema.parse({ type: "win-back", email: "chef@example.com", consent: true });
  const calls = () => fetchMock.mock.calls.map(([url, init]) => ({ path: `${init.method} ${new URL(url).pathname}`, body: init.body && JSON.parse(init.body) }));
  /** Resend, where `known` says whether the visitor is already a contact. */
  const resend = (known: boolean, status: Record<string, number> = {}) => async (url: string, init: RequestInit) => {
    const path = new URL(url).pathname;
    return new Response("{}", { status: status[path] ?? (init.method === "GET" && !known ? 404 : 200) });
  };
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("RESEND_API_KEY", "re_test");
    for (const k of ["EMAIL_FROM", "LEAD_NOTIFY_EMAIL", "SHEETS_WEBHOOK_URL"]) vi.stubEnv(k, "");
    fetchMock.mockReset().mockImplementation(resend(false));
    vi.stubGlobal("fetch", fetchMock);
    for (const m of ["info", "warn", "error"] as const) vi.spyOn(console, m).mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("saves the contact, tells the owner and sends the three emails with an unsubscribe", async () => {
    await processLead(input, {});
    const [, contact, event, owner, reply] = calls();
    // No `unsubscribed` field, so signing up again can't undo an unsubscribe.
    expect(contact).toEqual({ path: "POST /contacts", body: { email: "chef@example.com" } });
    expect(event).toEqual({ path: "POST /events/send", body: { event: "popup.signup", email: "chef@example.com" } });
    expect(owner.body.to).toEqual([site.email]);
    expect(owner.body.text).toContain("Added to Contacts in Resend");
    expect(owner.body.text).toContain(winBackOffer.consent);
    expect(reply.body.to).toEqual(["chef@example.com"]);
    for (const t of ["EMAIL 1", "EMAIL 2", "EMAIL 3", "P.S.", site.bookingUrl, "unsubscribe", site.abn]) expect(reply.body.text).toContain(t);
    expect(reply.body.headers["List-Unsubscribe"]).toContain(site.email);
  });

  it("still works when the key can't add contacts, and warns the owner", async () => {
    fetchMock.mockImplementation(resend(false, { "/contacts": 401, "/contacts/chef%40example.com": 401 }));
    await processLead(input, {});
    const sent = calls().filter((c) => c.path === "POST /emails");
    expect(sent).toHaveLength(2);
    expect(sent[0].body.text).toContain("NOT added");
  });

  it("doesn't restart the follow-up series for someone already on the list", async () => {
    fetchMock.mockImplementation(resend(true));
    await processLead(input, {});
    expect(calls().map((c) => c.path)).not.toContain("POST /events/send");
  });

  it("still sends the three emails if the follow-up series can't start", async () => {
    fetchMock.mockImplementation(resend(false, { "/events/send": 500 }));
    await processLead(input, {});
    expect(calls().filter((c) => c.path === "POST /emails")).toHaveLength(2);
  });

  it("shows an error if the three emails can't be sent", async () => {
    fetchMock.mockImplementation(resend(false, { "/emails": 500 }));
    await expect(processLead(input, {})).rejects.toThrow();
  });

  it("needs consent, and leaves every other form off the list", async () => {
    expect(leadSchema.safeParse({ type: "win-back", email: "chef@example.com" }).success).toBe(false);
    await processLead(leadSchema.parse({ ...base, type: "audit", venue: "X Bar" }), {});
    expect(calls().some((c) => c.path.includes("/contacts"))).toBe(false);
  });
});

describe("rate limit", () => {
  beforeEach(() => _resetRateLimit());
  it("blocks after the limit within the window", () => {
    for (let i = 0; i < 3; i++) expect(rateLimit("ip", 3).ok).toBe(true);
    const blocked = rateLimit("ip", 3);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfter).toBeGreaterThan(0);
    expect(rateLimit("other-ip", 3).ok).toBe(true);
  });
});
