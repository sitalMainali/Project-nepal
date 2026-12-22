"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds the `in` class to [data-fade] elements as they scroll into view.
 * Siblings that reveal together are staggered through the --d custom property.
 */
export function MotionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-fade]:not(.in)"));
    els.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const sibs = Array.from(parent.children).filter((c) => c.hasAttribute("data-fade"));
      const i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--d", `${Math.min(i, 6) * 90}ms`);
    });
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
