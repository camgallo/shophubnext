import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CategoryIcon, SparkIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { catalogCategories } from "@/lib/catalog";
import { getAllProducts, getCategories } from "@/lib/data";
import {
  SITE_URL,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  itemListJsonLd,
} from "@/lib/site";

export async function generateStaticParams() {
  return catalogCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: "Categoria não encontrada" };

  const title = `${category.name} · curadoria de achados da Shopee`;
  const description = `${category.description} Peças aprovadas pela ShopHub Curadoria, com preço conferido, cupons ativos e links oficiais da Shopee.`;

  return {
    title,
    description,
    alternates: { canonical: `/categoria/${category.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/categoria/${category.slug}`,
      images: [{ url: category.imageUrl, width: 1000, height: 1000, alt: category.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [category.imageUrl],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [categories, products] = await Promise.all([getCategories(), getAllProducts()]);
  const category = categories.find((item) => item.slug === slug);

  if (!category) notFound();

  const categoryProducts = products.filter((product) => product.categorySlug === category.slug);
  const otherCategories = categories.filter((item) => item.slug !== category.slug);

  return (
    <div className="bg-white">
      <div className="container-wide py-6">
        <nav aria-label="Trilha de navegação" className="flex flex-wrap items-center gap-2 text-[0.72rem] text-muted">
          <Link href="/" className="transition hover:text-ink">
            Início
          </Link>
          <span className="text-muted/50">/</span>
          <Link href="/colecao" className="transition hover:text-ink">
            Coleção
          </Link>
          <span className="text-muted/50">/</span>
          <span className="font-medium text-ink">{category.name}</span>
        </nav>
      </div>

      <section className="container-wide pb-10">
        <div className="grid overflow-hidden rounded-3xl border border-line bg-mist lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
              <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
              {categoryProducts.length} peças curadas
            </span>
            <h1 className="display-title mt-4 text-[2.1rem] text-ink sm:text-[2.7rem]">
              {category.name}
            </h1>
            <p className="mt-2 font-display text-[1.05rem] italic text-brand-700">
              {category.tagline}
            </p>
            <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-muted">
              {category.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/colecao" className="btn btn-primary">
                Ver coleção completa
              </Link>
              <Link href="/favoritos" className="btn btn-ghost">
                Minha seleção
              </Link>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-5">
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.12em] text-muted">Curadoria</dt>
                <dd className="mt-1 text-[0.86rem] font-semibold text-ink">Teste de 30 dias</dd>
              </div>
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.12em] text-muted">Origem</dt>
                <dd className="mt-1 text-[0.86rem] font-semibold text-ink">Shopee oficial</dd>
              </div>
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.12em] text-muted">Atualização</dt>
                <dd className="mt-1 text-[0.86rem] font-semibold text-ink">Semanal</dd>
              </div>
            </dl>
          </div>
          <div className="relative min-h-[260px]">
            <Image
              src={category.imageUrl}
              alt={`Referência visual de ${category.name} na curadoria ShopHub`}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent lg:bg-gradient-to-r" />
          </div>
        </div>
      </section>

      <div className="container-wide">
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-y border-line py-4">
          <Link href="/colecao" className="chip">
            Todas as peças
          </Link>
          {categories.map((item) => (
            <Link
              key={item.slug}
              href={`/categoria/${item.slug}`}
              className={`chip ${item.slug === category.slug ? "chip-active" : ""}`}
            >
              <CategoryIcon name={item.icon} className="h-3.5 w-3.5" />
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <section className="container-wide py-10 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <SparkIcon className="h-3.5 w-3.5" /> Seleção da categoria
            </p>
            <h2 className="display-title mt-2.5 text-[1.7rem] text-ink">
              {categoryProducts.length} peças aprovadas em {category.name.toLowerCase()}
            </h2>
          </div>
          <p className="max-w-sm text-[0.82rem] leading-relaxed text-muted">
            Cada item foi comprado e usado pela equipe. Se uma peça for retirada do catálogo, ela
            também sai daqui.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryProducts.map((product) => (
            <ProductCard key={product.slug} product={product} category={category} />
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Continue explorando</p>
              <h2 className="display-title mt-2.5 text-[1.5rem] text-ink">
                Outras categorias da coleção
              </h2>
            </div>
            <Link href="/colecao" className="btn btn-ghost">
              Explorar todas
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/categoria/${item.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 transition hover:border-brand-200 hover:bg-brand-50/40"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-mist text-brand-700">
                  <CategoryIcon name={item.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.85rem] font-semibold text-ink">{item.name}</span>
                  <span className="block truncate text-[0.7rem] text-muted">{item.tagline}</span>
                </span>
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand-600" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        id="ld-category"
        data={collectionPageJsonLd({
          name: `${category.name} — ShopHub Curadoria`,
          description: category.description,
          path: `/categoria/${category.slug}`,
          products: categoryProducts,
        })}
      />
      <JsonLd id="ld-category-list" data={itemListJsonLd(categoryProducts, categories)} />
      <JsonLd
        id="ld-category-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Coleção", path: "/colecao" },
          { name: category.name, path: `/categoria/${category.slug}` },
        ])}
      />
    </div>
  );
}
