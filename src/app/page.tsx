import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CategoryBoard } from "@/components/category-board";
import { CollectionExplorer } from "@/components/collection-explorer";
import { JsonLd } from "@/components/json-ld";
import { SparkIcon, StarIcon } from "@/components/icons";
import { getCategories, getProducts } from "@/lib/data";
import { formatBRL } from "@/lib/catalog";
import {
  SITE,
  SITE_URL,
  howWeCurateJsonLd,
  itemListJsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE_URL,
    type: "website",
  },
};

const trustItems = [
  {
    title: "Curadoria independente",
    description: "Nada entra por comissão: só por mérito.",
    icon: (
      <path d="M12 3l2.2 4.9L19 9l-3.6 3.8.7 5.2-4.1-2.4-4.1 2.4.7-5.2L5 9l4.8-1.1L12 3Z" />
    ),
  },
  {
    title: "Preço conferido",
    description: "Comparamos o valor real com frete e cupom.",
    icon: <path d="M4 7h16M4 12h10M4 17h7" />,
  },
  {
    title: "Links oficiais",
    description: "Você compra direto na Shopee, com segurança.",
    icon: (
      <>
        <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Teste de 30 dias",
    description: "Usamos cada peça antes de recomendar.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
  },
];

const steps = [
  {
    number: "01",
    title: "Garimpo",
    text: "Analisamos vendas, avaliações reais e índice de devolução em mais de 400 anúncios por mês.",
  },
  {
    number: "02",
    title: "Verificação",
    text: "Ficha técnica, reputação do vendedor, prazo e custo final do frete. Se algo não fecha, sai da lista.",
  },
  {
    number: "03",
    title: "Teste em casa",
    text: "Compramos, montamos e usamos por no mínimo 30 dias. Nada de review em cima de foto de catálogo.",
  },
  {
    number: "04",
    title: "Publicação",
    text: "Só publicamos o que indicaríamos para a nossa própria sala. A coleção é curta porque é exigente.",
  },
];

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const counts = Object.fromEntries(
    categories.map((category) => [
      category.slug,
      products.filter((product) => product.categorySlug === category.slug).length,
    ]),
  );
  const topPick = products.find((product) => product.editorPick) ?? products[0];
  const heroPick = products.find((product) => product.slug === "vaso-ceramica-terra") ?? topPick;
  const averageRating =
    products.reduce((total, product) => total + product.rating, 0) / Math.max(products.length, 1);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-brand-50 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-sand blur-3xl" />
        <div className="container-wide relative grid gap-12 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50/80 px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
              <SparkIcon className="h-3.5 w-3.5" />
              Curadoria premium · Edição 2026
            </p>
            <h1 className="display-title mt-5 text-[2.45rem] leading-[1.04] text-ink sm:text-[3.1rem] lg:text-[3.5rem]">
              Os melhores achados da Shopee,{" "}
              <span className="italic text-brand-600">em um só lugar.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-muted">
              12 peças de decoração e casa selecionadas a dedo entre milhares de anúncios. Cada item
              passa por verificação de preço, análise de avaliações reais e 30 dias de teste em
              ambiente de verdade. Você só escolhe o que combina com a sua casa.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="#colecao" className="btn btn-primary">
                Explorar a coleção
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
              <Link href="/sobre" className="btn btn-ghost">
                Como curamos
              </Link>
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-muted">Peças curadas</dt>
                <dd className="mt-1 text-[1.5rem] font-semibold tracking-tight text-ink">
                  {products.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-muted">Categorias</dt>
                <dd className="mt-1 text-[1.5rem] font-semibold tracking-tight text-ink">
                  {categories.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-muted">Nota média</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-[1.5rem] font-semibold tracking-tight text-ink">
                  {averageRating.toFixed(1)}
                  <StarIcon className="h-4 w-4 text-amber-500" />
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[30727755, 29904622, 25857376, 35266315].map((photo) => (
                  <span
                    key={photo}
                    className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-sand"
                  >
                    <Image
                      src={`https://images.pexels.com/photos/${photo}/pexels-photo-${photo}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=80&h=80`}
                      alt=""
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
              <p className="text-[0.76rem] leading-snug text-muted">
                <strong className="font-semibold text-ink">Comunidade ShopHub</strong> · 26 mil
                avaliações verificadas nas peças da coleção
              </p>
            </div>
          </div>

          {/* Colagem visual */}
          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div className="relative overflow-hidden rounded-[26px] border border-line bg-sand shadow-[0_40px_80px_-50px_rgba(13,21,38,0.5)]">
              <div className="relative aspect-[4/4.35] sm:aspect-[4/3.6] lg:aspect-[4/4.2]">
                <Image
                  src="https://images.pexels.com/photos/36777853/pexels-photo-36777853.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1100&h=1100"
                  alt="Sala de estar clara com plantas, prateleiras e iluminação quente — referência da curadoria ShopHub"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              </div>

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-ink">
                  Coleção ativa
                </span>
              </div>

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/95 p-3 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="relative h-12 w-12 overflow-hidden rounded-xl bg-sand">
                    <Image src={heroPick.imageUrl} alt={heroPick.name} fill sizes="48px" className="object-cover" />
                  </span>
                  <div>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-brand-700">
                      Achado da semana
                    </p>
                    <p className="text-[0.82rem] font-semibold text-ink">{heroPick.name}</p>
                    <p className="text-[0.72rem] text-muted">
                      {formatBRL(heroPick.priceCents)} · {heroPick.rating.toFixed(1)} ★
                    </p>
                  </div>
                </div>
                <Link
                  href={`/produto/${heroPick.slug}`}
                  aria-label={`Ver ${heroPick.name}`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition hover:bg-brand-700"
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="absolute -right-2 -top-4 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_20px_40px_-30px_rgba(13,21,38,0.6)] sm:block lg:-right-6">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">Teste real</p>
              <p className="mt-1 flex items-center gap-1.5 text-[0.82rem] font-semibold text-ink">
                <SparkIcon className="h-3.5 w-3.5 text-brand-600" /> 30 dias de uso
              </p>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_20px_40px_-30px_rgba(13,21,38,0.6)] sm:block lg:-left-6">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">Economia média</p>
              <p className="mt-1 text-[0.82rem] font-semibold text-ink">32% abaixo do original</p>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de confiança */}
      <section aria-label="Compromissos da curadoria" className="border-b border-line bg-white">
        <div className="container-wide grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-mist text-brand-700">
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {item.icon}
                </svg>
              </span>
              <div>
                <p className="text-[0.8rem] font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-[0.72rem] leading-snug text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section id="categorias" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="container-wide">
          <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Navegue por categoria</p>
              <h2 className="display-title mt-2.5 max-w-xl text-[1.9rem] text-ink sm:text-[2.35rem]">
                Seis universos, doze peças. Comece pelo quadrado que combina com você.
              </h2>
            </div>
            <p className="max-w-sm text-[0.84rem] leading-relaxed text-muted">
              Cada categoria tem curadoria própria e no máximo duas peças — o suficiente para
              resolver o ambiente sem cair no excesso.
            </p>
          </div>
          <div className="mt-8">
            <CategoryBoard categories={categories} counts={counts} />
          </div>
        </div>
      </section>

      {/* Coleção com filtros */}
      <section id="colecao" className="scroll-mt-24 border-y border-line bg-mist/60 py-16 lg:py-20">
        <div className="container-wide">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">A coleção 2026</p>
              <h2 className="display-title mt-2.5 max-w-2xl text-[1.9rem] text-ink sm:text-[2.35rem]">
                As 12 peças curadas para transformar a casa sem refazer o orçamento.
              </h2>
            </div>
            <Link href="/colecao" className="btn btn-ghost w-fit">
              Abrir explorador completo
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
          <div className="mt-8">
            <CollectionExplorer products={products} categories={categories} />
          </div>
        </div>
      </section>

      {/* Destaque editorial */}
      {topPick && (
        <section className="bg-white py-16 lg:py-20">
          <div className="container-wide grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-sand">
              <div className="relative aspect-[4/3.4]">
                <Image
                  src={topPick.gallery[1] ?? topPick.imageUrl}
                  alt={`${topPick.name} em ambiente real`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/95 px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-brand-700 backdrop-blur">
                Escolha do curador
              </div>
            </div>
            <div>
              <p className="eyebrow">Por que esta peça entrou</p>
              <h2 className="display-title mt-3 max-w-xl text-[1.85rem] text-ink sm:text-[2.3rem]">
                {topPick.name}
              </h2>
              <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-muted">
                {topPick.curatorNote}
              </p>
              <ul className="mt-6 space-y-2.5">
                {topPick.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-[0.86rem] text-ink">
                    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m4 10 4 4 8-8" />
                    </svg>
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href={`/produto/${topPick.slug}`} className="btn btn-primary">
                  Ver detalhes da peça
                </Link>
                <span className="text-[0.86rem] font-semibold text-ink">{formatBRL(topPick.priceCents)}</span>
                <span className="text-[0.78rem] text-muted line-through">
                  {formatBRL(topPick.originalPriceCents)}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Processo */}
      <section className="border-y border-line bg-ink py-16 text-white lg:py-20">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-300">
                Processo editorial
              </p>
              <h2 className="display-title mt-3 max-w-md text-[1.9rem] sm:text-[2.35rem]">
                Quatro etapas entre o anúncio e a sua casa.
              </h2>
              <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-white/70">
                A coleção é curta porque o filtro é longo. Nada de lista infinita: preferimos
                recomendar poucas peças que realmente valem o clique.
              </p>
              <Link href="/sobre" className="btn mt-6 bg-white text-ink hover:bg-brand-50">
                Conhecer a curadoria
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm"
                >
                  <p className="font-display text-[1.4rem] text-brand-300">{step.number}</p>
                  <h3 className="mt-2 text-[0.98rem] font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-white/65">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4">
            {[
              { value: "400+", label: "anúncios analisados por mês" },
              { value: "12", label: "peças aprovadas nesta edição" },
              { value: "30", label: "dias mínimos de teste real" },
              { value: "4.8", label: "nota média das peças" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[1.8rem] text-white">{stat.value}</p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-[0.1em] text-white/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona / CTA final */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Comprar com a curadoria</p>
            <h2 className="display-title mt-3 max-w-lg text-[1.9rem] text-ink sm:text-[2.3rem]">
              Você escolhe. A gente confere o resto.
            </h2>
            <div className="mt-6 space-y-5">
              {[
                {
                  title: "Salve as peças que gostou",
                  text: "Use o coração em qualquer cartão para montar a sua seleção. Ela fica salva no seu navegador.",
                },
                {
                  title: "Confira o cupom antes de comprar",
                  text: "Cada página de peça traz o cupom ativo e o valor real da parcela, sem letras miúdas.",
                },
                {
                  title: "Finalize na Shopee",
                  text: "O link leva direto para o anúncio oficial. O preço é o mesmo — a diferença é chegar já sabendo o que vale.",
                },
              ].map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-100 bg-brand-50 text-[0.78rem] font-semibold text-brand-700">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-[0.83rem] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-mist p-7 sm:p-9">
            <p className="flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
              <SparkIcon className="h-3.5 w-3.5" /> Seleção pronta para começar
            </p>
            <h3 className="display-title mt-3 text-[1.5rem] text-ink">
              Comece pelas categorias mais procuradas
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {categories.slice(0, 6).map((category) => (
                <Link key={category.slug} href={`/categoria/${category.slug}`} className="chip">
                  {category.name}
                </Link>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-line bg-white p-5">
              <p className="text-[0.82rem] font-semibold text-ink">Entrega da curadoria semanal</p>
              <p className="mt-1 text-[0.79rem] leading-relaxed text-muted">
                Toda quinta, de 3 a 5 achados novos com preço conferido. Inscreva-se no formulário
                abaixo.
              </p>
              <Link href="#newsletter" className="btn btn-primary mt-4 w-full">
                Receber a próxima edição
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd id="ld-home-itemlist" data={itemListJsonLd(products, categories)} />
      <JsonLd id="ld-home-howto" data={howWeCurateJsonLd()} />
    </>
  );
}
