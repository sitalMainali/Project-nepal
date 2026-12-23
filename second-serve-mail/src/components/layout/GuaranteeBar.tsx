import Link from "next/link";
import { grandSlam } from "@/content";

export function GuaranteeBar() {
  return (
    <aside aria-label="Our guarantee" className="bg-ink text-center text-[15px] font-semibold leading-snug text-cream">
      <Link href="/#guarantee" className="block px-4 py-3">
        {grandSlam.bar} <span className="whitespace-nowrap font-medium text-highlight underline underline-offset-2">{grandSlam.conditionsLink}</span>
      </Link>
    </aside>
  );
}
