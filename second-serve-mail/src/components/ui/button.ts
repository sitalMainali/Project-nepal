export type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "btn-sheen bg-accent text-white hover:bg-accent-dark shadow-sm hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(122,36,56,0.6)] active:translate-y-0",
  secondary:
    "bg-transparent text-ink ring-1 ring-inset ring-ink/30 hover:bg-surface hover:ring-ink/60 hover:-translate-y-0.5 active:translate-y-0",
  ghost: "text-accent-dark underline underline-offset-4 hover:text-ink",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  const base =
    variant === "ghost"
      ? "inline-flex min-h-[44px] items-center font-medium"
      : "inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-base font-semibold transition-[color,background-color,box-shadow,transform] duration-300 ease-out";
  return `${base} ${styles[variant]} ${extra}`.trim();
}

