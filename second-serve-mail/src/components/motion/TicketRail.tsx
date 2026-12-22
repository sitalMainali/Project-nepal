"use client";

import { useEffect, useRef } from "react";
import { atRest, body, loop, step, type Body } from "./physics";

export type Docket = { readonly when: string; readonly title: string; readonly line: string; readonly channel: "Email" | "SMS" };

/**
 * Kitchen dockets clipped to a steel rail. Each docket is a damped pendulum:
 * it drops onto the rail on load, swings when the cursor brushes past it, and
 * sways a little with fast scrolling. Only transforms change, and the physics
 * loop sleeps once everything has settled.
 */
export function TicketRail({ dockets, label }: { dockets: readonly Docket[]; label: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-docket]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      els.forEach((el) => (el.style.transform = "none"));
      return;
    }

    // angle (deg) and drop (px) per docket; slightly different stiffness so they don't swing in lockstep
    const swing: Body[] = els.map((_, i) => body(0, 70 + i * 9, 4.2));
    const drop: Body[] = els.map(() => body(-260, 170, 15));
    const delay = els.map((_, i) => 0.25 + i * 0.11);
    let clock = 0;
    let visible = true;

    const sim = loop((dt) => {
      clock += dt;
      let moving = false;
      els.forEach((el, i) => {
        const started = clock >= delay[i];
        if (started) {
          step(drop[i], dt);
          step(swing[i], dt);
        }
        // landing kicks the swing, like paper catching on a clip
        if (started && drop[i].v > 0 && drop[i].x > -2 && !el.dataset.landed) {
          el.dataset.landed = "1";
          swing[i].v += (i % 2 ? -1 : 1) * 70;
        }
        el.style.transform = `translate3d(0, ${drop[i].x.toFixed(2)}px, 0) rotate(${swing[i].x.toFixed(2)}deg)`;
        el.style.opacity = started ? "1" : "0";
        if (!started || !atRest(drop[i], 0.05) || !atRest(swing[i], 0.02)) moving = true;
      });
      return moving && visible;
    });
    sim.wake();

    // Brushing past: horizontal pointer speed pushes the docket under it.
    let lastX = 0;
    let lastT = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const vx = lastT ? (e.clientX - lastX) / Math.max(8, now - lastT) : 0;
      lastX = e.clientX;
      lastT = now;
      const el = (e.target as Element).closest<HTMLElement>("[data-docket]");
      const i = el ? els.indexOf(el) : -1;
      if (i < 0 || Math.abs(vx) < 0.05) return;
      // paper is light: a brush nudges it, it never spins
      const push = (b: Body | undefined, f: number) => {
        if (!b) return;
        b.v = Math.max(-90, Math.min(90, b.v - Math.max(-60, Math.min(60, vx * 40)) * f));
      };
      push(swing[i], 1);
      // neighbours feel a little of it through the rail
      push(swing[i - 1], 0.2);
      push(swing[i + 1], 0.2);
      sim.wake();
    };
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const el = (e.target as Element).closest<HTMLElement>("[data-docket]");
      const i = el ? els.indexOf(el) : -1;
      if (i < 0) return;
      swing[i].v += (Math.random() > 0.5 ? 1 : -1) * 70;
      sim.wake();
    };

    // Fast scrolling sways the whole rail.
    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (!visible || Math.abs(dy) < 2) return;
      swing.forEach((b, i) => (b.v = Math.max(-60, Math.min(60, b.v + Math.max(-12, Math.min(12, dy * 0.25)) * (1 - i * 0.08)))));
      sim.wake();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) sim.wake();
    });
    io.observe(root);
    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerdown", onTap, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      sim.stop();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onTap);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <figure ref={rootRef} className="rail" aria-label={label}>
      <div className="rail-bar" aria-hidden="true" />
      <ul className="rail-tickets">
        {dockets.map((d, i) => (
          <li key={d.title} data-docket className="docket" style={{ ["--n" as string]: i }}>
            <span className="docket-clip" aria-hidden="true" />
            <div className="docket-paper">
              <p className="docket-meta">
                <span>{d.when}</span>
                <span>{d.channel}</span>
              </p>
              <p className="docket-title">{d.title}</p>
              <p className="docket-line">{d.line}</p>
              <p className="docket-foot" aria-hidden="true">
                <span>Sam R.</span>
                <span>Fig &amp; Ember</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="rail-caption">{label}</figcaption>
    </figure>
  );
}
