"use client";

import { useEffect, useRef, useState } from "react";
import { atRest, body, loop, step, type Body } from "./physics";

type Message = { readonly when: string; readonly channel: string; readonly title: string; readonly line: string };

// Resting pose for each depth in the pile: front card square, the rest fanned behind.
const POSE = [
  { x: 0, y: 0, r: -2 },
  { x: 18, y: -16, r: 4 },
  { x: -16, y: -30, r: -7 },
  { x: 22, y: -42, r: 8 },
  { x: -10, y: -52, r: -11 },
];
const TONES = ["tone-paper", "tone-ink", "tone-blush", "tone-butter", "tone-white"];

type Card = { x: Body; y: Body; r: Body };

/**
 * A pile of messages one guest gets in their first months. Drag or flick the
 * front card and it swoops to the back on a spring; the pile drops in on load.
 * The loop only runs while something moves or is on screen.
 */
export function MessageStack({ messages, label }: { messages: readonly Message[]; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLLIElement | null)[]>([]);
  const [order, setOrder] = useState(() => messages.map((_, i) => i)); // order[depth] = card index
  const orderRef = useRef(order);
  const api = useRef<{ next: () => void } | null>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards: Card[] = messages.map((_, i) => {
      const p = POSE[i];
      const c = { x: body(p.x, 140, 16), y: body(reduce ? p.y : -620 - i * 40, 140, 16), r: body(reduce ? p.r : p.r * 4, 120, 11) };
      c.x.target = p.x; c.y.target = p.y; c.r.target = p.r;
      return c;
    });
    const delay = messages.map((_, i) => (reduce ? 0 : 0.35 + (messages.length - 1 - i) * 0.09));
    let t = 0;
    let visible = true;
    let drag: { id: number; sx: number; sy: number; lx: number; lt: number; vx: number } | null = null;

    const render = () => {
      orderRef.current.forEach((ci, depth) => {
        const el = els.current[ci];
        const c = cards[ci];
        if (!el) return;
        el.style.zIndex = String(50 - depth);
        el.style.transform = `translate3d(${c.x.x.toFixed(2)}px, ${c.y.x.toFixed(2)}px, 0) rotate(${c.r.x.toFixed(3)}deg)`;
        if (t > 0) el.style.opacity = "1";
      });
    };

    const engine = loop((dt) => {
      t += dt;
      let moving = !!drag;
      cards.forEach((c, i) => {
        if (t < delay[i]) { moving = true; return; }
        if (drag && orderRef.current[0] === i) return; // the dragged card follows the finger
        for (const b of [c.x, c.y, c.r]) { step(b, dt); if (!atRest(b, 0.02)) moving = true; }
      });
      render();
      return visible && moving;
    });

    const retarget = () => orderRef.current.forEach((ci, depth) => {
      const p = POSE[depth];
      cards[ci].x.target = p.x; cards[ci].y.target = p.y; cards[ci].r.target = p.r;
    });

    const sendBack = (dir: number) => {
      const front = orderRef.current[0];
      const next = [...orderRef.current.slice(1), front];
      orderRef.current = next;
      setOrder(next);
      retarget();
      // kick it outward so it swings round the pile instead of sliding through it
      cards[front].x.v += dir * 900;
      cards[front].y.v -= 500;
      cards[front].r.v += dir * 260;
      engine.wake();
    };
    api.current = { next: () => sendBack(1) };

    const onDown = (e: PointerEvent) => {
      const ci = orderRef.current[0];
      if (e.currentTarget !== els.current[ci] || e.button > 0) return;
      drag = { id: e.pointerId, sx: e.clientX - cards[ci].x.x, sy: e.clientY - cards[ci].y.x, lx: e.clientX, lt: e.timeStamp, vx: 0 };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      engine.wake();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const c = cards[orderRef.current[0]];
      const dtm = Math.max(1, e.timeStamp - drag.lt);
      drag.vx = drag.vx * 0.6 + ((e.clientX - drag.lx) / dtm) * 1000 * 0.4;
      drag.lx = e.clientX; drag.lt = e.timeStamp;
      c.x.x = e.clientX - drag.sx;
      c.y.x = (e.clientY - drag.sy) * 0.6; // a little resistance vertically
      c.r.x = POSE[0].r + c.x.x * 0.06;
      c.x.v = drag.vx; c.y.v = 0; c.r.v = 0;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const c = cards[orderRef.current[0]];
      const vx = drag.vx;
      const flung = Math.abs(c.x.x) > 110 || Math.abs(vx) > 700;
      drag = null;
      if (flung) sendBack(Math.sign(c.x.x) || Math.sign(vx) || 1);
      engine.wake();
    };
    const listeners = els.current.map((el) => {
      if (!el) return null;
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", onUp);
      return el;
    });

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) engine.wake();
    });
    io.observe(host);
    render();
    engine.wake();
    return () => {
      engine.stop();
      io.disconnect();
      listeners.forEach((el) => {
        if (!el) return;
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
      });
    };
  }, [messages]);

  const front = messages[order[0]];
  return (
    <figure ref={root} className="stack" aria-label={label} data-pause-offscreen>
      <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="stamp-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
        <circle cx="60" cy="60" r="57" />
        <circle cx="60" cy="60" r="31" className="stamp-inner" />
        <text textLength="272" lengthAdjust="spacing"><textPath href="#stamp-ring" textLength="272" lengthAdjust="spacing">BACK FOR SECONDS · BRISBANE · </textPath></text>
        <text x="60" y="68" textAnchor="middle" className="stamp-mark">2nd</text>
      </svg>
      {/* An original line drawing: the plate the messages are served on */}
      <svg className="plate" viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="190" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="146" strokeDasharray="1 7" />
        <path d="M18 120v70M30 120v70M42 120v70M18 190c0 14 24 14 24 0M30 196v170" />
        <path d="M372 112c-14 18-16 60-4 86l4 8v164" />
      </svg>
      <ul className="stack-pile">
        {messages.map((m, i) => (
          <li
            key={m.title}
            ref={(el) => { els.current[i] = el; }}
            className={`stack-card ${TONES[i % TONES.length]}`}
            aria-hidden={order[0] !== i}
          >
            <div className="stack-meta">
              <span>{m.when} · {m.channel}</span>
              <span>Fig &amp; Ember</span>
            </div>
            <p className="stack-title">{m.title}</p>
            <p className="stack-line">{m.line}</p>
            <span className="stack-pill">{m.channel === "SMS" ? "Reply BOOK" : "Book a table"}</span>
          </li>
        ))}
      </ul>
      <figcaption className="stack-caption">
        <span aria-live="polite">
          {order[0] + 1} of {messages.length}. {front.when}: {front.title}
        </span>
        <button type="button" className="stack-next" onClick={() => api.current?.next()} aria-label="Show the next message">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </figcaption>
    </figure>
  );
}
