import type { Metadata } from "next";
import Link from "next/link";

import { CollectionExplorer } from "@/components/collection-explorer";
import { JsonLd } from "@/components/json-ld";
import { SparkIcon } from "@/components/icons";
import { getCategories, getProducts, type ProductSort } from "@/lib/data";
import { SITE_URL, breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/site";

  const validSorts: ProductSort[] = ["curadoria", "preco-asc", "preco-desc", "avaliacao", "desconto"];

export const metadata: Metadata = {
  title: "Explorar a coleção · 12 peças curadas da Shopee",
  description:
    "Explore as 12 peças curadas da ShopHub: iluminação, vasos e objetos, plantas, móveis, parede e prateleiras e escritório. Filtre por categoria, preço e vantagens com preços conferidos na Shopee.",
  alternates: { canonical: "/colecao" },
  openGraph: {
    title: "Explorar a coleção · 12 peças curadas da Shopee",
    description:
      "Filtre as 12 peças curadas por categoria, faixa de preço e frete grátis. Curadoria independente de decoração e casa.",
    url: `${SITE_URL}/colecao`,
  },
};

export default async function CollectionPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; q?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  const initialSort: ProductSort = validSorts.includes(params.sort as ProductSort)
    ? (params.sort as ProductSort)
    : "curadoria";

  const categoryName = categories.find((category) => category.slug === params.cat)?.name;

  return (
    <div className="bg-white">
      <div className="border-b border-line bg-mist/70">
        <div className="container-wide py-10 lg:py-14">
          <nav aria-label="Trilha de navegação" className="flex items-center gap-2 text-[0.72rem] text-muted">
            <Link href="/" className="transition hover:text-ink">
              Início
            </Link>
            <span className="text-muted/50">/</span>
            <span className="font-medium text-ink">Coleção</span>
            {categoryName && (
              <>
                <span className="text-muted/50">/</span>
                <span className="font-medium text-ink">{categoryName}</span>
              </>
            )}
          </nav>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <SparkIcon className="h-3.5 w-3.5" /> Explorador da coleção
              </p>
              <h1 className="display-title mt-3 max-w-2xl text-[2.1rem] text-ink sm:text-[2.7rem]">
                {categoryName
                  ? `${categoryName}: as peças aprovadas pela curadoria.`
                  : "Doze peças. Seis categorias. Nenhuma indicação por acaso."}
              </h1>
              <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-muted">
                Use os filtros da lateral para navegar por categoria, faixa de preço e vantagens.
                Todas as peças foram compradas, usadas e conferidas pela nossa equipe antes de
                aparecer aqui.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: `${products.length}`, label: "peças curadas" },
                { value: `${categories.length}`, label: "categorias" },
                { value: "30 dias", label: "de teste real" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line bg-white p-4">
                  <p className="text-[1.15rem] font-semibold tracking-tight text-ink">{stat.value}</p>
                  <p className="mt-1 text-[0.66rem] uppercase tracking-[0.1em] text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-wide py-10 lg:py-14">
        <CollectionExplorer
          products={products}
          categories={categories}
          initialCategory={params.cat ?? "todas"}
          initialQuery={params.q ?? ""}
          initialSort={initialSort}
          sidebar
        />

        <div className="mt-14 rounded-3xl border border-line bg-mist p-7 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="eyebrow">Curadoria, não catálogo</p>
              <h2 className="display-title mt-2.5 max-w-xl text-[1.6rem] text-ink">
                Por que só 12 peças? Porque testar leva tempo.
              </h2>
              <p className="mt-3 max-w-xl text-[0.86rem] leading-relaxed text-muted">
                Analisamos mais de 400 anúncios por mês e compramos boa parte deles. A coleção é
                curta porque cada peça precisa passar por verificação de ficha técnica, reputação do
                vendedor, frete real e 30 dias de uso antes de virar recomendação.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <Link href="/sobre" className="btn btn-primary">
                Como curamos
              </Link>
              <Link href="/favoritos" className="btn btn-ghost">
                Minha seleção
              </Link>
            </div>
          </div>
        </div>
      </div>

      <JsonLd
        id="ld-collection"
        data={collectionPageJsonLd({
          name: "Coleção ShopHub Curadoria 2026",
          description:
            "Seleção editorial de 12 peças de decoração e casa com preços conferidos na Shopee.",
          path: "/colecao",
          products,
        })}
      />
      <JsonLd
        id="ld-collection-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Coleção", path: "/colecao" },
        ])}
      />
    </div>
  );
}
