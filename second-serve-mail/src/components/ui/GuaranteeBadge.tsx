import Link from "next/link";
import { grandSlam } from "@/content";

export function GuaranteeBadge({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-[32rem] rounded-2xl bg-highlight px-5 py-4 text-lg font-semibold leading-snug text-ink ${className}`}>
      {grandSlam.badge}{" "}
      <Link href="/#guarantee" className="whitespace-nowrap text-[15px] font-medium underline underline-offset-2">
        {grandSlam.conditionsLink}
      </Link>
    </p>
  );
}
