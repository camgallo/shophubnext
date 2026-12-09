"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Brand } from "@/components/brand";
import { CategoryIcon, SparkIcon, StarIcon } from "@/components/icons";
import { FAVORITES_EVENT, readFavorites } from "@/lib/favorites";
import type { CategoryIconKey } from "@/lib/catalog";

type NavCategory = {
  slug: string;
  name: string;
  tagline: string;
  icon: CategoryIconKey;
  count: number;
};

const primaryLinks = [
  { href: "/colecao", label: "Explorar coleção" },
  { href: "/categoria/iluminacao", label: "Destaques" },
  { href: "/sobre", label: "Como curamos" },
  { href: "/favoritos", label: "Minha seleção" },
];

export function SiteHeader({ categories }: { categories: NavCategory[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [favorites, setFavorites] = useState(0);

  const syncFavorites = useCallback(() => setFavorites(readFavorites().length), []);

  useEffect(() => {
    syncFavorites();
    window.addEventListener(FAVORITES_EVENT, syncFavorites);
    window.addEventListener("storage", syncFavorites);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, [syncFavorites]);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const isLocked = menuOpen || searchOpen;
    document.body.style.overflow = isLocked ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, searchOpen]);

  const totalPieces = useMemo(
    () => categories.reduce((total, category) => total + category.count, 0),
    [categories],
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/92 backdrop-blur-md">
        <div className="container-wide flex h-[68px] items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de categorias"
              aria-expanded={menuOpen}
              aria-controls="side-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M4 7h16M4 12h11M4 17h16" />
              </svg>
            </button>
            <Brand />
          </div>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            <Link href="/colecao" className="text-[0.83rem] font-medium text-muted transition hover:text-ink">
              Coleção
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-1.5 text-[0.83rem] font-medium text-muted transition hover:text-ink"
            >
              Categorias
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
            <Link href="/sobre" className="text-[0.83rem] font-medium text-muted transition hover:text-ink">
              Como curamos
            </Link>
            <Link href="/favoritos" className="text-[0.83rem] font-medium text-muted transition hover:text-ink">
              Minha seleção
            </Link>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar na curadoria"
              className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-mist hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
            </button>
            <Link
              href="/favoritos"
              aria-label={`Minha seleção (${favorites} peças)`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-mist hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20s-7-4.5-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.5 12 20 12 20Z" />
              </svg>
              {favorites > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[0.6rem] font-semibold text-white">
                  {favorites}
                </span>
              )}
            </Link>
            <Link href="/colecao" className="btn btn-primary ml-1 hidden !px-4 !py-2.5 text-[0.8rem] sm:inline-flex">
              Ver a coleção
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* Drawer lateral expansível */}
      <div
        className={`fixed inset-0 z-50 ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          aria-label="Fechar menu"
          className={`absolute inset-0 bg-ink/35 backdrop-blur-[2px] transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          id="side-menu"
          aria-label="Menu lateral de categorias"
          className={`absolute left-0 top-0 flex h-full w-[88%] max-w-[380px] flex-col border-r border-line bg-white shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Brand compact={false} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:bg-mist hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-6 pt-5">
            <div className="flex items-center justify-between rounded-xl border border-brand-100 bg-brand-50/70 px-3.5 py-3">
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brand-700">Coleção 2026</p>
                <p className="mt-1 text-[0.8rem] font-medium text-ink">
                  {totalPieces} peças · {categories.length} categorias
                </p>
              </div>
              <SparkIcon className="h-5 w-5 text-brand-500" />
            </div>

            <nav aria-label="Seções do site" className="mt-6">
              <p className="px-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">Navegar</p>
              <ul className="mt-2.5 space-y-0.5">
                {primaryLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between rounded-lg px-2 py-2.5 text-[0.88rem] font-medium text-ink transition hover:bg-mist"
                    >
                      {link.label}
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand-600" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                        <path d="M6 3l5 5-5 5" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 border-t border-line pt-4">
              <div className="flex items-center justify-between px-1">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">Categorias</p>
                <span className="text-[0.62rem] font-medium text-muted">{categories.length}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {categories.map((category) => {
                  const isOpen = expanded === category.slug;
                  return (
                    <li key={category.slug} className="rounded-xl border border-transparent transition hover:border-line">
                      <button
                        type="button"
                        onClick={() => setExpanded(isOpen ? null : category.slug)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-mist"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-mist text-brand-700">
                          <CategoryIcon name={category.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.85rem] font-medium text-ink">{category.name}</span>
                          <span className="block text-[0.68rem] text-muted">{category.count} peças curadas</span>
                        </span>
                        <svg
                          viewBox="0 0 16 16"
                          className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        >
                          <path d="M4 6l4 4 4-4" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="fade-in px-2 pb-3 pl-[52px]">
                          <p className="text-[0.74rem] leading-relaxed text-muted">{category.tagline}</p>
                          <Link
                            href={`/categoria/${category.slug}`}
                            className="mt-2 inline-flex items-center gap-1 text-[0.74rem] font-semibold text-brand-700 hover:text-brand-800"
                          >
                            Explorar {category.name.toLowerCase()}
                            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                              <path d="M3 8h10M9 4l4 4-4 4" />
                            </svg>
                          </Link>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-ink p-4 text-white">
              <p className="flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand-200">
                <StarIcon className="h-3 w-3" /> Curadoria semanal
              </p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-white/80">
                Receba os achados antes de todo mundo. Uma seleção curta, sem spam.
              </p>
              <Link href="/#newsletter" className="btn mt-3 w-full bg-white !py-2.5 text-[0.78rem] text-ink hover:bg-brand-50">
                Quero receber
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Busca */}
      <div className={`fixed inset-0 z-50 ${searchOpen ? "" : "pointer-events-none"}`} aria-hidden={!searchOpen}>
        <button
          type="button"
          tabIndex={searchOpen ? 0 : -1}
          onClick={() => setSearchOpen(false)}
          aria-label="Fechar busca"
          className={`absolute inset-0 bg-ink/35 backdrop-blur-[2px] transition-opacity duration-200 ${
            searchOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-x-0 top-0 mx-auto w-full max-w-2xl px-4 pt-20 transition-all duration-300 ${
            searchOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
        >
          <div className="rounded-2xl border border-line bg-white p-5 shadow-2xl">
            <form action="/colecao" method="get" className="flex items-center gap-2 rounded-xl border border-line bg-mist px-4 py-3">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                name="q"
                autoFocus={searchOpen}
                placeholder="Busque por luminária, vaso, prateleira…"
                aria-label="Termo de busca"
                className="w-full bg-transparent text-[0.9rem] text-ink outline-none placeholder:text-muted/80"
              />
              <button type="submit" className="btn btn-primary !px-3.5 !py-2 text-[0.78rem]">
                Buscar
              </button>
            </form>
            <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">Categorias em alta</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categoria/${category.slug}`}
                  className="chip"
                  onClick={() => setSearchOpen(false)}
                >
                  <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
