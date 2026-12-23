"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { samples } from "@/content";
import Image from "next/image";

const TABS = [
  { id: "email", label: "Email examples" },
  { id: "sms", label: "SMS examples" },
] as const;

function SampleBadge() {
  return <span className="rounded-full bg-highlight/35 px-2.5 py-0.5 text-xs font-bold text-ink">Sample</span>;
}

export function SampleCampaigns() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("email");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActive(TABS[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Sample campaign type" className="inline-flex rounded-full bg-surface p-1 ring-1 ring-line">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-[44px] rounded-full px-5 font-semibold transition-colors ${
              active === t.id ? "bg-ink text-cream" : "text-ink hover:bg-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-email" aria-labelledby="tab-email" hidden={active !== "email"} tabIndex={0} className="mt-6">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {samples.email.map((e) => (
            <li key={e.name} className="flex flex-col overflow-hidden rounded-card bg-white shadow-[0_30px_60px_-35px_rgba(18,48,58,0.45)] ring-1 ring-line">
              <div className="border-b border-line px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-accent-dark">{e.name}</p>
                  <SampleBadge />
                </div>
                <p className="mt-2 font-semibold leading-snug text-ink">{e.subject}</p>
                <p className="mt-1 text-sm leading-snug text-muted">{e.preheader}</p>
              </div>
              {/* The whole email, scrollable inside the card like an inbox preview */}
              <div className="email-scroll h-[520px] overflow-y-auto overscroll-contain bg-surface" data-lenis-prevent tabIndex={0} aria-label={`${e.name} email, scroll to read`}>
                <Image src={e.image} width={e.width} height={e.height} alt={e.alt} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" className="block h-auto w-full" />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">Scroll inside each email to read it all.</p>
      </div>

      <div role="tabpanel" id="panel-sms" aria-labelledby="tab-sms" hidden={active !== "sms"} tabIndex={0} className="mt-6">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {samples.sms.map((s) => (
            <li key={s.name} className="rounded-card bg-ink p-5 text-cream">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{s.name}</p>
                <span className="rounded-full bg-highlight px-2.5 py-0.5 text-xs font-bold text-ink">Sample</span>
              </div>
              <p className="mt-4 rounded-2xl rounded-tl-sm bg-cream px-4 py-3 text-[15px] leading-relaxed text-ink">{s.body}</p>
              <p className="mt-3 text-xs text-cream/75">{s.body.length} characters</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
