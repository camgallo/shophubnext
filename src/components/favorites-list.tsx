"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { CategoryIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import type { CatalogCategory, CatalogProduct } from "@/lib/catalog";
import { FAVORITES_EVENT, readFavorites, removeFavorite } from "@/lib/favorites";

export function FavoritesList({
  products,
  categories,
}: {
  products: CatalogProduct[];
  categories: CatalogCategory[];
}) {
  const [slugs, setSlugs] = useState<string[] | null>(null);

  const sync = useCallback(() => setSlugs(readFavorites()), []);

  useEffect(() => {
    sync();
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  if (slugs === null) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-80 animate-pulse rounded-2xl border border-line bg-mist" />
        ))}
      </div>
    );
  }

  const saved = products.filter((product) => slugs.includes(product.slug));

  if (saved.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-mist px-6 py-16 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-line bg-white text-brand-700">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20s-7-4.5-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.5 12 20 12 20Z" />
          </svg>
        </span>
        <h2 className="display-title mt-5 text-[1.5rem] text-ink">Sua seleção está vazia</h2>
        <p className="mx-auto mt-2 max-w-sm text-[0.86rem] leading-relaxed text-muted">
          Toque no coração de qualquer peça para salvá-la aqui. A seleção fica guardada neste
          navegador, sem cadastro.
        </p>
        <Link href="/colecao" className="btn btn-primary mt-6">
          Explorar as 12 peças
        </Link>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {categories.slice(0, 4).map((category) => (
            <Link key={category.slug} href={`/categoria/${category.slug}`} className="chip">
              <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.82rem] text-muted">
          <strong className="font-semibold text-ink">{saved.length}</strong> peça(s) salva(s) neste
          navegador
        </p>
        <button
          type="button"
          onClick={() => {
            saved.forEach((product) => removeFavorite(product.slug));
            sync();
          }}
          className="chip"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
          Limpar seleção
        </button>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            category={categories.find((category) => category.slug === product.categorySlug)}
          />
        ))}
      </div>
    </div>
  );
}
