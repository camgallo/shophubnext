import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { ProductCta } from "@/components/product-cta";
import { ProductGallery } from "@/components/product-gallery";
import { StarIcon, SparkIcon } from "@/components/icons";
import {
  formatBRL,
  installmentValue,
  discountPercent,
  catalogProducts,
  categoryBySlug,
} from "@/lib/catalog";
import {
  getAllProducts,
  getCategories,
  getInterestCount,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/data";
import { absoluteUrl, breadcrumbJsonLd, productJsonLd } from "@/lib/site";

export async function generateStaticParams() {
  return catalogProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Peça não encontrada" };
  const category = categoryBySlug(product.categorySlug);
  const title = `${product.name} · ${formatBRL(product.priceCents)} na Shopee`;
  const description = `${product.tagline} Nota ${product.rating.toFixed(1)} com ${product.reviewCount.toLocaleString("pt-BR")} avaliações. Curadoria ShopHub em ${category?.name ?? "decoração"}.`;

  return {
    title,
    description,
    alternates: { canonical: `/produto/${product.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(`/produto/${product.slug}`),
      images: [{ url: product.imageUrl, width: 1000, height: 1000, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.imageUrl],
    },
    other: {
      "product:price:amount": (product.priceCents / 100).toFixed(2),
      "product:price:currency": "BRL",
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, categories, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getCategories(),
    getAllProducts(),
  ]);

  if (!product) notFound();

  const category = categories.find((item) => item.slug === product.categorySlug);
  const related = getRelatedProducts(allProducts, product, 3);
  const interestCount = await getInterestCount(product.slug);
  const discount = discountPercent(product.priceCents, product.originalPriceCents);
  const savings = product.originalPriceCents - product.priceCents;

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
          {category && (
            <>
              <Link href={`/categoria/${category.slug}`} className="transition hover:text-ink">
                {category.name}
              </Link>
              <span className="text-muted/50">/</span>
            </>
          )}
          <span className="font-medium text-ink">{product.name}</span>
        </nav>
      </div>

      <section className="container-wide pb-14">
        <div className="grid gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <ProductGallery
            images={[product.imageUrl, ...product.gallery]}
            name={product.name}
            badges={product.badges}
            discount={discount}
          />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {category && (
                <Link
                  href={`/categoria/${category.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-mist px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-brand-700 transition hover:border-brand-200"
                >
                  <SparkIcon className="h-3 w-3" />
                  {category.name}
                </Link>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[0.66rem] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Aprovado na curadoria
              </span>
            </div>

            <h1 className="display-title mt-4 text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
              {product.name}
            </h1>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{product.tagline}</p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <StarIcon className="h-3.5 w-3.5 text-amber-500" />
                {product.rating.toFixed(1)}
                <span className="font-normal text-muted">
                  ({product.reviewCount.toLocaleString("pt-BR")} avaliações)
                </span>
              </span>
              <span>{product.soldCount.toLocaleString("pt-BR")}+ vendidos</span>
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" />
                  <circle cx="7" cy="18" r="1.6" />
                  <circle cx="17" cy="18" r="1.6" />
                </svg>
                {product.freeShipping ? "Frete grátis" : "Frete calculado no checkout"}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-mist/60 p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="text-[2rem] font-semibold tracking-tight text-ink">
                  {formatBRL(product.priceCents)}
                </span>
                <span className="pb-1 text-[0.86rem] text-muted line-through">
                  {formatBRL(product.originalPriceCents)}
                </span>
                {discount > 0 && (
                  <span className="mb-1 rounded-full bg-brand-600 px-2.5 py-1 text-[0.68rem] font-semibold text-white">
                    −{discount}%
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[0.82rem] text-muted">
                em até <strong className="font-semibold text-ink">{product.installments}x</strong> de{" "}
                {installmentValue(product.priceCents, product.installments)} sem juros
              </p>
              {savings > 0 && (
                <p className="mt-1 text-[0.78rem] font-medium text-emerald-700">
                  Você economiza {formatBRL(savings)} em relação ao preço original
                </p>
              )}

              <ProductCta
                slug={product.slug}
                shopeeUrl={product.shopeeUrl}
                coupon={product.coupon}
                initialClicks={interestCount}
              />
            </div>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-[0.82rem] leading-snug text-ink">
                  <svg viewBox="0 0 20 20" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m4 10 4 4 8-8" />
                  </svg>
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
              {[
                { label: "Compra segura", value: "Shopee oficial" },
                { label: "Devolução", value: "Até 7 dias" },
                { label: "Curadoria", value: "Teste de 30 dias" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[0.78rem] font-medium text-ink">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Descrição e curadoria */}
      <section className="border-y border-line bg-mist/60 py-14">
        <div className="container-wide grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="eyebrow">Sobre a peça</p>
            <h2 className="display-title mt-2.5 text-[1.7rem] text-ink">Descrição da curadoria</h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">{product.description}</p>

            <h3 className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">
              Ficha técnica
            </h3>
            <dl className="mt-3 overflow-hidden rounded-2xl border border-line bg-white">
              {product.specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`flex items-start justify-between gap-6 px-4 py-3 text-[0.82rem] ${
                    index !== 0 ? "border-t border-line" : ""
                  }`}
                >
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="text-right font-medium text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div className="rounded-2xl border border-brand-100 bg-white p-6">
              <p className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
                <SparkIcon className="h-3.5 w-3.5" /> Nota do curador
              </p>
              <p className="mt-3 font-display text-[1.08rem] leading-relaxed text-ink">
                “{product.curatorNote}”
              </p>
              <p className="mt-4 text-[0.74rem] text-muted">
                Equipe ShopHub · verificado em teste de 30 dias
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-line bg-white p-6">
              <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">
                Como usar na sua casa
              </h3>
              <ul className="mt-3 space-y-2.5 text-[0.83rem] leading-relaxed text-muted">
                <li className="flex gap-2">
                  <span className="text-brand-600">01</span> Combine com peças de textura natural
                  para equilibrar o acabamento.
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-600">02</span> Deixe respirar: pelo menos 15 cm livres
                  ao redor em prateleiras.
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-600">03</span> Repita o material em outro ponto do
                  ambiente para criar unidade visual.
                </li>
              </ul>
              {category && (
                <Link
                  href={`/categoria/${category.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-brand-700 hover:text-brand-800"
                >
                  Ver outras peças de {category.name}
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14">
          <div className="container-wide">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Complete a seleção</p>
                <h2 className="display-title mt-2.5 text-[1.7rem] text-ink">
                  Outras peças aprovadas pela curadoria
                </h2>
              </div>
              <Link href="/colecao" className="btn btn-ghost">
                Ver as 12 peças
              </Link>
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  category={categories.find((categoryItem) => categoryItem.slug === item.categorySlug)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <JsonLd id="ld-product" data={productJsonLd(product, category)} />
      <JsonLd
        id="ld-product-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Coleção", path: "/colecao" },
          ...(category ? [{ name: category.name, path: `/categoria/${category.slug}` }] : []),
          { name: product.name, path: `/produto/${product.slug}` },
        ])}
      />
    </div>
  );
}
