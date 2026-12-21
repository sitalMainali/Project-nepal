"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Site-wide motion driver:
 * - Lenis smooth scrolling (skipped when reduced motion is preferred)
 * - writes scroll progress to --scroll on <html> (top progress bar)
 * - toggles `scrolled` on <html> once the page leaves the top (nav shadow)
 * - fills [data-scroll-line] elements as they pass through the viewport (--line: 0..1)
 * - moves [data-parallax="0.15"] elements at a fraction of scroll speed
 * - feeds the cursor position to [data-spotlight] cards (--mx / --my)
 */
export function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 }, autoRaf: false });
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? y / max : 0));
      root.classList.toggle("scrolled", y > 8);

      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-scroll-line]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = (vh * 0.75 - r.top) / Math.max(1, r.height || r.width);
        el.style.setProperty("--line", String(Math.min(1, Math.max(0, p))));
      });
      if (!reduce) {
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const k = Number(el.dataset.parallax) || 0.1;
          el.style.transform = `translate3d(0, ${(y * k).toFixed(1)}px, 0)`;
        });
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div aria-hidden="true" className="scroll-progress" />;
}
