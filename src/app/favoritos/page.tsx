import type { Metadata } from "next";
import Link from "next/link";

import { FavoritesList } from "@/components/favorites-list";
import { JsonLd } from "@/components/json-ld";
import { getAllProducts, getCategories } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Minha seleção",
  description:
    "As peças da curadoria ShopHub que você salvou para comprar depois. Sua seleção fica guardada no navegador, sem cadastro.",
  alternates: { canonical: "/favoritos" },
  robots: { index: false, follow: true },
};

export default async function FavoritesPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()]);

  return (
    <div className="bg-white">
      <div className="border-b border-line bg-mist/60">
        <div className="container-wide py-10 lg:py-14">
          <nav aria-label="Trilha de navegação" className="flex items-center gap-2 text-[0.72rem] text-muted">
            <Link href="/" className="transition hover:text-ink">
              Início
            </Link>
            <span className="text-muted/50">/</span>
            <span className="font-medium text-ink">Minha seleção</span>
          </nav>
          <p className="eyebrow mt-6">Sua curadoria pessoal</p>
          <h1 className="display-title mt-3 max-w-2xl text-[2.1rem] text-ink sm:text-[2.6rem]">
            Minha seleção de achados.
          </h1>
          <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-muted">
            Salve as peças que gostou enquanto navega pela coleção. Elas ficam aqui até você decidir
            — sem login, sem e-mail e sem pressa.
          </p>
        </div>
      </div>

      <div className="container-wide py-10 lg:py-14">
        <FavoritesList products={products} categories={categories} />
      </div>

      <JsonLd
        id="ld-favorites-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Minha seleção", path: "/favoritos" },
        ])}
      />
    </div>
  );
}
