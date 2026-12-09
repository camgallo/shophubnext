import Image from "next/image";
import Link from "next/link";

import { CategoryIcon } from "@/components/icons";
import type { CatalogCategory } from "@/lib/catalog";

export function CategoryBoard({
  categories,
  counts,
}: {
  categories: CatalogCategory[];
  counts: Record<string, number>;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category, index) => (
        <Link
          key={category.slug}
          href={`/categoria/${category.slug}`}
          className="group relative overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-30px_rgba(13,21,38,0.35)]"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-sand">
            <Image
              src={category.imageUrl}
              alt={`Categoria ${category.name} — curadoria de decoração`}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
              className="object-cover transition duration-700 group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
            <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-xl border border-white/60 bg-white/95 text-brand-700 backdrop-blur">
              <CategoryIcon name={category.icon} className="h-4.5 w-4.5" />
            </span>
            <span className="absolute right-3 top-3 rounded-full border border-white/50 bg-white/90 px-2.5 py-1 text-[0.64rem] font-semibold text-ink backdrop-blur">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="absolute inset-x-4 bottom-3.5 text-white">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                {counts[category.slug] ?? 0} peças curadas
              </p>
              <h3 className="mt-1 text-[1.02rem] font-semibold tracking-tight">{category.name}</h3>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3.5">
            <p className="line-clamp-1 text-[0.76rem] text-muted">{category.tagline}</p>
            <span className="inline-flex shrink-0 items-center gap-1 text-[0.74rem] font-semibold text-brand-700 transition group-hover:gap-1.5">
              Explorar
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
