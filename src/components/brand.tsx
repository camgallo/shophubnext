import Link from "next/link";

import { SparkIcon } from "@/components/icons";

export function Brand({
  compact = false,
  onDark = false,
}: {
  compact?: boolean;
  onDark?: boolean;
}) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="ShopHub Curadoria — página inicial">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_6px_16px_-8px_rgba(29,78,216,0.9)]">
        <SparkIcon className="h-4 w-4" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.18rem] font-semibold tracking-tight ${onDark ? "text-white" : "text-ink"}`}
        >
          shop<span className={onDark ? "text-brand-200" : "text-brand-600"}>hub</span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.28em] ${
              onDark ? "text-white/60" : "text-muted"
            }`}
          >
            Curadoria
          </span>
        )}
      </span>
    </Link>
  );
}
