/** Endless ribbon of words. Pauses on hover; static under reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8">
          <span>{t}</span>
          <svg viewBox="0 0 20 20" className="h-4 w-4 text-highlight" aria-hidden="true">
            <path d="M10 0l2.6 7.4L20 10l-7.4 2.6L10 20l-2.6-7.4L0 10l7.4-2.6z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee bg-ink py-5 text-cream" data-pause-offscreen>
      <div className="marquee-track font-serif text-2xl font-semibold sm:text-3xl">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
