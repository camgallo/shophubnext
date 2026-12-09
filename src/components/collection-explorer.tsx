"use client";

import { useMemo, useState } from "react";

import { CategoryIcon, SparkIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import type { CatalogCategory, CatalogProduct } from "@/lib/catalog";
import type { ProductSort } from "@/lib/data";

type PriceBand = "todos" | "ate100" | "100a250" | "acima250";

const sortLabels: { value: ProductSort; label: string }[] = [
  { value: "curadoria", label: "Ordem da curadoria" },
  { value: "preco-asc", label: "Menor preço" },
  { value: "preco-desc", label: "Maior preço" },
  { value: "avaliacao", label: "Melhor avaliados" },
  { value: "desconto", label: "Maior desconto" },
];

const priceBands: { value: PriceBand; label: string }[] = [
  { value: "todos", label: "Qualquer preço" },
  { value: "ate100", label: "Até R$ 100" },
  { value: "100a250", label: "R$ 100 a R$ 250" },
  { value: "acima250", label: "Acima de R$ 250" },
];

function inBand(priceCents: number, band: PriceBand) {
  switch (band) {
    case "ate100":
      return priceCents <= 10000;
    case "100a250":
      return priceCents > 10000 && priceCents <= 25000;
    case "acima250":
      return priceCents > 25000;
    default:
      return true;
  }
}

function sortItems(items: CatalogProduct[], sort: ProductSort) {
  const list = [...items];
  switch (sort) {
    case "preco-asc":
      return list.sort((a, b) => a.priceCents - b.priceCents);
    case "preco-desc":
      return list.sort((a, b) => b.priceCents - a.priceCents);
    case "avaliacao":
      return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "desconto":
      return list.sort(
        (a, b) =>
          (b.originalPriceCents - b.priceCents) / b.originalPriceCents -
          (a.originalPriceCents - a.priceCents) / a.originalPriceCents,
      );
    default:
      return list.sort((a, b) => a.sortOrder - b.sortOrder);
  }
}

export function CollectionExplorer({
  products,
  categories,
  initialCategory = "todas",
  initialQuery = "",
  initialSort = "curadoria",
  sidebar = false,
}: {
  products: CatalogProduct[];
  categories: CatalogCategory[];
  initialCategory?: string;
  initialQuery?: string;
  initialSort?: ProductSort;
  sidebar?: boolean;
}) {
  const validInitial = categories.some((category) => category.slug === initialCategory)
    ? initialCategory
    : "todas";
  const [category, setCategory] = useState(validInitial);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<ProductSort>(initialSort);
  const [band, setBand] = useState<PriceBand>("todos");
  const [onlyFreeShipping, setOnlyFreeShipping] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryMap = useMemo(
    () => new Map(categories.map((item) => [item.slug, item])),
    [categories],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const categoryItem of categories) {
      map[categoryItem.slug] = products.filter(
        (product) => product.categorySlug === categoryItem.slug,
      ).length;
    }
    return map;
  }, [categories, products]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "todas" || product.categorySlug === category;
      const matchesTerm =
        !term ||
        [product.name, product.tagline, product.description, product.categorySlug]
          .join(" ")
          .toLowerCase()
          .includes(term);
      const matchesBand = inBand(product.priceCents, band);
      const matchesShipping = !onlyFreeShipping || product.freeShipping;
      return matchesCategory && matchesTerm && matchesBand && matchesShipping;
    });
    return sortItems(filtered, sort);
  }, [products, category, query, band, onlyFreeShipping, sort]);

  const activeFilters = (category !== "todas" ? 1 : 0) + (band !== "todos" ? 1 : 0) + (onlyFreeShipping ? 1 : 0);

  function reset() {
    setCategory("todas");
    setQuery("");
    setBand("todos");
    setOnlyFreeShipping(false);
    setSort("curadoria");
  }

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">Categorias</p>
        <ul className="mt-3 space-y-1">
          <li>
            <button
              type="button"
              onClick={() => setCategory("todas")}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[0.82rem] transition ${
                category === "todas" ? "bg-brand-50 font-semibold text-brand-800" : "text-muted hover:bg-mist hover:text-ink"
              }`}
            >
              Todas as peças
              <span className="text-[0.68rem] text-muted">{products.length}</span>
            </button>
          </li>
          {categories.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => setCategory(item.slug)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[0.82rem] transition ${
                  category === item.slug ? "bg-brand-50 font-semibold text-brand-800" : "text-muted hover:bg-mist hover:text-ink"
                }`}
              >
                <span className="flex items-center gap-2">
                  <CategoryIcon name={item.icon} className="h-3.5 w-3.5" />
                  {item.name}
                </span>
                <span className="text-[0.68rem] text-muted">{counts[item.slug]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line pt-5">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">Faixa de preço</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {priceBands.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setBand(option.value)}
              className={`chip !text-[0.72rem] ${band === option.value ? "chip-active" : ""}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-5">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">Vantagens</p>
        <label className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1.5 text-[0.8rem] text-muted transition hover:text-ink">
          <input
            type="checkbox"
            checked={onlyFreeShipping}
            onChange={(event) => setOnlyFreeShipping(event.target.checked)}
            className="h-4 w-4 rounded border-line text-brand-600 accent-brand-600"
          />
          Somente com frete grátis
        </label>
        <button
          type="button"
          onClick={reset}
          className="mt-3 inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-brand-700 hover:text-brand-800"
        >
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M3 8a5 5 0 1 0 1.6-3.7M3 3v3h3" />
          </svg>
          Limpar filtros
        </button>
      </div>

      <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-3.5">
        <p className="flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-brand-800">
          <SparkIcon className="h-3.5 w-3.5" /> Garantia editorial
        </p>
        <p className="mt-1.5 text-[0.74rem] leading-relaxed text-muted">
          Nenhuma peça entra aqui sem teste de uso real. Se algo sair da coleção, você saberá o
          motivo.
        </p>
      </div>
    </div>
  );

  return (
    <div className={sidebar ? "grid gap-8 lg:grid-cols-[248px_1fr]" : ""}>
      {sidebar && (
        <>
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-line bg-white p-5">{filterPanel}</div>
          </aside>
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            className="chip mb-4 w-fit lg:hidden"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M2 4h12M4 8h8M6 12h4" />
            </svg>
            Filtros
            {activeFilters > 0 && (
              <span className="grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[0.6rem] font-semibold text-white">
                {activeFilters}
              </span>
            )}
          </button>
          {filtersOpen && (
            <div className="fade-in mb-5 rounded-2xl border border-line bg-white p-5 lg:hidden">{filterPanel}</div>
          )}
        </>
      )}

      <div>
        {!sidebar && (
          <div className="mb-6 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
              <button
                type="button"
                onClick={() => setCategory("todas")}
                className={`chip ${category === "todas" ? "chip-active" : ""}`}
              >
                Todas
                <span className="opacity-60">{products.length}</span>
              </button>
              {categories.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setCategory(item.slug)}
                  className={`chip ${category === item.slug ? "chip-active" : ""}`}
                >
                  <CategoryIcon name={item.icon} className="h-3.5 w-3.5" />
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-full items-center gap-2 rounded-full border border-line bg-white px-4 sm:w-72">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar na coleção"
                aria-label="Buscar na coleção"
                className="w-full bg-transparent text-[0.82rem] text-ink outline-none placeholder:text-muted/80"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Limpar busca" className="text-muted hover:text-ink">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                    <path d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
              )}
            </div>
            {sidebar && activeFilters > 0 && (
              <span className="hidden text-[0.72rem] text-muted sm:inline">{activeFilters} filtro(s) ativo(s)</span>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p className="text-[0.74rem] text-muted">
              <strong className="font-semibold text-ink">{results.length}</strong> de {products.length} peças
            </p>
            <label className="relative">
              <span className="sr-only">Ordenar coleção</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as ProductSort)}
                className="h-10 appearance-none rounded-full border border-line bg-white pl-4 pr-9 text-[0.78rem] font-medium text-ink outline-none transition hover:border-brand-200 focus:border-brand-400"
              >
                {sortLabels.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 16 16" className="pointer-events-none absolute right-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </label>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                category={categoryMap.get(product.categorySlug)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-line bg-mist px-6 py-16 text-center">
            <p className="font-display text-[1.4rem] text-ink">Nenhuma peça com esses filtros</p>
            <p className="mx-auto mt-2 max-w-sm text-[0.84rem] leading-relaxed text-muted">
              A curadoria é curta por definição. Tente outra categoria ou limpe os filtros para ver
              as 12 peças da coleção.
            </p>
            <button type="button" onClick={reset} className="btn btn-primary mt-5">
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
