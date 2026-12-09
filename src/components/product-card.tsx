import Image from "next/image";
import Link from "next/link";

import { FavoriteButton } from "@/components/favorite-button";
import { StarIcon } from "@/components/icons";
import {
  discountPercent,
  formatBRL,
  installmentValue,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";

export function ProductCard({
  product,
  category,
  priority = false,
}: {
  product: CatalogProduct;
  category?: CatalogCategory;
  priority?: boolean;
}) {
  const discount = discountPercent(product.priceCents, product.originalPriceCents);
  const isTop = product.rating >= 4.8;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-30px_rgba(13,21,38,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Link href={`/produto/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <Image
            src={product.imageUrl}
            alt={`${product.name} — ${product.tagline}`}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
            priority={priority}
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
        <div className="absolute right-3 top-3">
          <FavoriteButton slug={product.slug} name={product.name} />
        </div>
        {discount > 0 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-brand-600 px-2.5 py-1 text-[0.66rem] font-semibold text-white shadow-sm">
            −{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
            {category?.name ?? "Curadoria"}
          </span>
          <span className="inline-flex items-center gap-1 text-[0.68rem] font-medium text-muted">
            <StarIcon className="h-3 w-3 text-amber-500" />
            {product.rating.toFixed(1)}
            <span className="text-muted/70">({product.reviewCount.toLocaleString("pt-BR")})</span>
          </span>
        </div>

        <h3 className="mt-2 text-[0.98rem] font-semibold leading-snug tracking-tight text-ink">
          <Link href={`/produto/${product.slug}`} className="transition group-hover:text-brand-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{product.tagline}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[1.12rem] font-semibold tracking-tight text-ink">
              {formatBRL(product.priceCents)}
            </span>
            <span className="text-[0.72rem] text-muted line-through">
              {formatBRL(product.originalPriceCents)}
            </span>
          </div>
          <p className="mt-0.5 text-[0.7rem] text-muted">
            ou {product.installments}x de {installmentValue(product.priceCents, product.installments)} sem juros
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
            <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium text-muted">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" />
                <circle cx="7" cy="18" r="1.6" />
                <circle cx="17" cy="18" r="1.6" />
              </svg>
              {product.freeShipping ? "Frete grátis" : "Frete calculado"}
            </span>
            <Link
              href={`/produto/${product.slug}`}
              className="inline-flex items-center gap-1 text-[0.74rem] font-semibold text-brand-700 transition hover:gap-1.5 hover:text-brand-800"
            >
              Ver achado
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
          {isTop && (
            <p className="mt-2 flex items-center gap-1 text-[0.64rem] font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Aprovado pela curadoria · {product.soldCount.toLocaleString("pt-BR")}+ vendidos
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
