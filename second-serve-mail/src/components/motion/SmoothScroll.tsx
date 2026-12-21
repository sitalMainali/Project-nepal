"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Site-wide motion driver:
 * - Lenis smooth scrolling (skipped when reduced motion is preferred)
 * - scales the top progress bar with scroll position
 * - toggles `scrolled` on the site header once the page leaves the top (nav shadow)
 * - fills [data-scroll-line] elements as they pass through the viewport (--line: 0..1)
 * - moves [data-parallax="0.15"] elements at a fraction of scroll speed
 * - pauses CSS animations inside [data-pause-offscreen] while they are out of view
 * - feeds the cursor position to [data-spotlight] cards (--mx / --my)
 *
 * Work per frame is kept small: element lists are cached, only elements
 * currently on screen are measured or moved, and nothing is written to <html>
 * (an inherited custom property there would restyle the whole page every frame).
 */
export function SmoothScroll() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const bar = barRef.current;
    const header = document.querySelector<HTMLElement>(".site-nav");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 }, autoRaf: true });
    }

    const lines = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-line]"));
    const parallax = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const visible = new Set<Element>();

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
        if (e.target.hasAttribute("data-pause-offscreen")) e.target.classList.toggle("offscreen", !e.isIntersecting);
      }
    });
    [...lines, ...parallax, ...document.querySelectorAll("[data-pause-offscreen]")].forEach((el) => io.observe(el));

    let ticking = false;
    let lastScrolled = false;
    let lastProgress = "";
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      const prog = (max > 0 ? y / max : 0).toFixed(3);
      if (prog !== lastProgress && bar) bar.style.transform = `scaleX(${(lastProgress = prog)})`;
      const scrolled = y > 8;
      if (scrolled !== lastScrolled) header?.classList.toggle("scrolled", (lastScrolled = scrolled));

      const vh = window.innerHeight;
      for (const el of lines) {
        if (!visible.has(el)) continue;
        const r = el.getBoundingClientRect();
        const p = (vh * 0.75 - r.top) / Math.max(1, r.height > 4 ? r.height : r.width);
        el.style.setProperty("--line", Math.min(1, Math.max(0, p)).toFixed(3));
      }
      for (const el of parallax) {
        if (!visible.has(el)) continue;
        const k = Number(el.dataset.parallax) || 0.1;
        el.style.transform = `translate3d(0, ${(y * k).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    let spot: HTMLElement | null = null;
    let sx = 0;
    let sy = 0;
    let spotQueued = false;
    const onMove = (e: PointerEvent) => {
      spot = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spotlight]") ?? null;
      if (!spot) return;
      sx = e.clientX;
      sy = e.clientY;
      if (spotQueued) return;
      spotQueued = true;
      requestAnimationFrame(() => {
        spotQueued = false;
        if (!spot) return;
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${sx - r.left}px`);
        spot.style.setProperty("--my", `${sy - r.top}px`);
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      lenis?.destroy();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={barRef} aria-hidden="true" className="scroll-progress" />;
}
