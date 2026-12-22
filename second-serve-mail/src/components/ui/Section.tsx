import { Emph } from "./Emph";
import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  tone = "cream",
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "cream" | "surface" | "ink";
  labelledBy?: string;
}) {
  const toneClass = tone === "surface" ? "bg-surface" : tone === "ink" ? "bg-ink text-cream" : "bg-cream";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-20 ${toneClass} ${className}`}>
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 md:py-28">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  center = false,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`} data-fade>
      <h2 id={id} className="section-title font-serif text-ink">
        <Emph>{title}</Emph>
      </h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
