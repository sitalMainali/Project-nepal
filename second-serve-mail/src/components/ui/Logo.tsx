import Image from "next/image";

const wordmark = { src: "/brand/second-serve-wordmark.png", width: 900, height: 129 };
const fullLogo = { src: "/brand/second-serve-logo-800.png", width: 800, height: 176 };

/** Decorative two-circle motif, used as an accent (not the brand logo). */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="15" cy="20" r="11" fill="#7A2438" />
      <circle cx="25" cy="20" r="11" fill="#EAC3CB" fillOpacity="0.9" />
      <path d="M20 10.6a11 11 0 0 1 0 18.8 11 11 0 0 1 0-18.8z" fill="#12303A" />
    </svg>
  );
}

/**
 * Brand logo. "wordmark" (Second Serve) for the nav, "full" (with the
 * "Emails & SMS" line) for larger placements. Files live in /public/brand.
 * Pass alt="" when a surrounding link already names the brand.
 */
export function Logo({ variant = "wordmark", className, alt = "", priority = false }: { variant?: "wordmark" | "full"; className?: string; alt?: string; priority?: boolean }) {
  const src = variant === "full" ? fullLogo : wordmark;
  return (
    <Image
      src={src.src}
      width={src.width}
      height={src.height}
      alt={alt}
      priority={priority}
      sizes={variant === "full" ? "330px" : "220px"}
      className={className ?? (variant === "full" ? "h-12 w-auto" : "h-7 w-auto sm:h-8")}
    />
  );
}
