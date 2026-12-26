"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { winBackOffer } from "@/content";
import { winBackSchema } from "@/lib/schemas";
import { track } from "@/lib/analytics";
import { Emph } from "@/components/ui/Emph";
import { FormStatus, Honeypot, SubmitButton, TextField } from "@/components/forms/Fields";
import { Turnstile } from "@/components/forms/Turnstile";
import { useLeadSubmit } from "@/components/forms/useLeadSubmit";

/** "done" after signing up, otherwise the time it was last shown. */
const KEY = "ss-winback";
const QUIET_MS = 30 * 24 * 60 * 60 * 1000;
const SKIP_PATHS = ["/book", "/thank-you", "/privacy", "/terms", "/spam-act-compliance"];

const MIN_TIME_MS = 12_000;
const MIN_SCROLL = 0.4;
const SCROLL_PAUSE_MS = 700;
const FALLBACK_MS = 45_000;
const EXIT_MS = 220;

function remember(value: string) {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
}

function recentlySeen(): boolean {
  try {
    if (sessionStorage.getItem("ss-lead-submitted")) return true;
    const v = localStorage.getItem(KEY);
    return v === "done" || (v !== null && Date.now() - Number(v) < QUIET_MS);
  } catch {
    return true; // Storage blocked: we couldn't remember a "no", so never ask.
  }
}

/** Mid-form, in the booking calendar, in the menu or in another dialog. */
function busy(): boolean {
  return (
    Boolean(document.querySelector("dialog[open], [aria-expanded='true'][aria-controls='mobile-menu']")) ||
    Boolean(document.activeElement?.matches("input, select, textarea, iframe"))
  );
}

const schema = winBackSchema.omit({ type: true, consent: true });
type Values = z.infer<typeof schema>;

function OfferForm({ onSuccess }: { onSuccess: () => void }) {
  const { register, handleSubmit, setError, formState } = useForm<Values>({ resolver: zodResolver(schema) });
  const { state, message, submit, setTurnstileToken, resetKey } = useLeadSubmit<Values>(setError);

  return (
    <form
      noValidate
      aria-label="Get the win-back emails"
      className="relative mt-5 space-y-3"
      onSubmit={handleSubmit(async (v) => {
        const ok = await submit({ ...v, consent: true, type: "win-back" });
        if (!ok) return;
        track("popup_submitted");
        onSuccess();
      })}
    >
      <TextField id="winback-email" label="Email" type="email" inputMode="email" autoComplete="email" registration={register("email")} error={formState.errors.email} />
      <Honeypot registration={register("company_website")} />
      <Turnstile onToken={setTurnstileToken} resetKey={resetKey} />
      <FormStatus state={state} message={message} />
      <p className="text-[13px] leading-snug text-muted">
        {winBackOffer.consent}{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy
        </Link>
      </p>
      <div className="[&>button]:w-full">
        <SubmitButton state={state}>{winBackOffer.button}</SubmitButton>
      </div>
    </form>
  );
}

/**
 * Pop-up that swaps three win-back emails for a place on our mailing list.
 * Opens once someone has read for a while and paused, or as a desktop visitor
 * heads for the tab bar. Closing it keeps it away for 30 days, and signing up
 * keeps it away for good. A ?winback=1 link always opens it.
 */
export function WinBackPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);
  const [closing, setClosing] = useState(false);
  const pathname = usePathname();
  const params = useSearchParams();
  const forced = params.get("winback") === "1";
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  const open = useCallback(() => {
    const d = ref.current;
    if (!d || d.open) return;
    remember(String(Date.now()));
    setShown(true);
    d.showModal();
    track("popup_shown");
  }, []);

  // Focus the heading, not the email field: on a phone that would throw the keyboard up.
  useEffect(() => {
    if (shown) titleRef.current?.focus({ preventScroll: true });
  }, [shown, done]);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      ref.current?.close();
      setClosing(false);
    }, EXIT_MS);
  }, []);

  useEffect(() => {
    if (forced) {
      open();
      return;
    }
    if (recentlySeen()) return;

    const start = performance.now();
    let pause = 0;
    let fallback = 0;

    const stop = () => {
      clearTimeout(pause);
      clearTimeout(fallback);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
    const tryOpen = () => {
      if (recentlySeen()) return stop();
      if (SKIP_PATHS.includes(pathRef.current) || busy() || document.hidden) return;
      stop();
      open();
    };
    const early = () => performance.now() - start < MIN_TIME_MS;
    const onScroll = () => {
      clearTimeout(pause);
      pause = window.setTimeout(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (!early() && max > 0 && window.scrollY / max >= MIN_SCROLL) tryOpen();
      }, SCROLL_PAUSE_MS);
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !early()) tryOpen();
    };
    const onFallback = () => {
      fallback = window.setTimeout(onFallback, 10_000); // try again later if they're busy
      tryOpen();
    };

    fallback = window.setTimeout(onFallback, FALLBACK_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return stop;
  }, [forced, open]);

  // Following a link inside the pop-up closes it.
  useEffect(() => {
    if (ref.current?.open && !forced) ref.current.close();
  }, [pathname, forced]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="winback-title"
      data-lenis-prevent
      data-testid="winback-popup"
      className={`winback ${closing ? "closing" : ""}`}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      {shown && (
        <div className="winback-panel">
          <div className={`winback-art ${done ? "sent" : ""}`} aria-hidden="true">
            {winBackOffer.cards.map((c, i) => (
              <div key={c} className={`winback-card winback-card-${i + 1}`}>
                <span>{i + 1}</span>
                <p>{c}</p>
              </div>
            ))}
          </div>
          <div className="winback-body">
            <h2 id="winback-title" ref={titleRef} tabIndex={-1} className="section-title outline-none">
              <Emph>{done ? winBackOffer.successHeading : winBackOffer.heading}</Emph>
            </h2>
            <p className="mt-3 text-muted" role={done ? "status" : undefined}>
              {done ? winBackOffer.successBody : winBackOffer.body}
            </p>
            {!done && (
              <OfferForm
                onSuccess={() => {
                  remember("done");
                  setDone(true);
                }}
              />
            )}
          </div>
          <button type="button" onClick={close} aria-label="Close" className="winback-close">
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
