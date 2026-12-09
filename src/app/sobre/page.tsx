import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { SparkIcon, StarIcon } from "@/components/icons";
import { getCategories, getAllProducts } from "@/lib/data";
import {
  SITE,
  SITE_URL,
  breadcrumbJsonLd,
  faqJsonLd,
  howWeCurateJsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Como curamos · critérios, testes e transparência",
  description:
    "Conheça o processo editorial da ShopHub Curadoria: garimpo em mais de 400 anúncios por mês, verificação de vendedor, teste real de 30 dias e transparência sobre links de afiliado.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    title: "Como curamos · ShopHub Curadoria",
    description:
      "Critérios, testes e transparência: entenda por que apenas 12 peças entram na coleção ShopHub.",
    url: `${SITE_URL}/sobre`,
    images: [
      {
        url: "https://images.pexels.com/photos/30727755/pexels-photo-30727755.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Detalhe de luminária em ambiente com decoração curada",
      },
    ],
  },
};

const criteria = [
  {
    title: "Acabamento real",
    text: "Conferimos material, peso e costura. Nada de aprovar por foto de catálogo: pedimos vídeo e, quando possível, compramos.",
  },
  {
    title: "Reputação do vendedor",
    text: "Só indicamos lojas com histórico consistente, prazo de envio razoável e respostas claras em pós-venda.",
  },
  {
    title: "Preço honesto",
    text: "Comparamos o valor com frete e cupom. Se o desconto não se sustenta no checkout, a peça não entra.",
  },
  {
    title: "Funciona na vida real",
    text: "Avaliamos medidas, instalação, manutenção e durabilidade no uso doméstico — não só a estética.",
  },
  {
    title: "Zero urgência artificial",
    text: "Não usamos contagem regressiva falsa nem escassez inventada. Você compra quando fizer sentido para você.",
  },
  {
    title: "Direito de sair da coleção",
    text: "Se o vendedor piorar a entrega ou o produto mudar, retiramos a recomendação e avisamos a comunidade.",
  },
];

const faqs = [
  {
    question: "A ShopHub vende os produtos?",
    answer:
      "Não. Somos uma curadoria independente. Você clica no achado e finaliza a compra diretamente na Shopee, com o mesmo preço, proteção ao comprador e política de devolução da plataforma.",
  },
  {
    question: "Como a curadoria é remunerada?",
    answer:
      "Participamos do Programa de Afiliados da Shopee. Quando você compra por um dos nossos links, podemos receber uma comissão paga pela plataforma — sem custo extra para você. A comissão não influencia a nota nem a permanência de uma peça na coleção.",
  },
  {
    question: "Por que apenas 12 peças?",
    answer:
      "Porque cada peça passa por teste real de 30 dias. Uma coleção curta é mais útil do que uma lista infinita: você decide rápido e com menos risco de arrependimento.",
  },
  {
    question: "Com que frequência a coleção muda?",
    answer:
      "Avaliamos novas peças toda semana e publicamos atualizações às quintas-feiras. Quando uma peça sai da coleção, o motivo é registrado na página da categoria.",
  },
  {
    question: "Os preços e cupons são atualizados?",
    answer:
      "Preços, parcelas e cupons são conferidos na publicação de cada peça e revisados na newsletter semanal. Na Shopee, o valor pode mudar sem aviso — confira sempre o checkout antes de finalizar.",
  },
  {
    question: "Como salvo as peças que gostei?",
    answer:
      "Use o ícone de coração nos cartões. A seleção fica guardada no seu navegador, na página Minha seleção, sem necessidade de cadastro.",
  },
];

export default async function AboutPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategories()]);
  const totalReviews = products.reduce((total, product) => total + product.reviewCount, 0);

  return (
    <div className="bg-white">
      <section className="border-b border-line bg-mist/60">
        <div className="container-wide py-10 lg:py-14">
          <nav aria-label="Trilha de navegação" className="flex items-center gap-2 text-[0.72rem] text-muted">
            <Link href="/" className="transition hover:text-ink">
              Início
            </Link>
            <span className="text-muted/50">/</span>
            <span className="font-medium text-ink">Como curamos</span>
          </nav>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <SparkIcon className="h-3.5 w-3.5" /> Nossa curadoria
              </p>
              <h1 className="display-title mt-3 max-w-xl text-[2.2rem] text-ink sm:text-[2.9rem]">
                Menos achismo. Mais teste, verificação e transparência.
              </h1>
              <p className="mt-5 max-w-xl text-[0.96rem] leading-relaxed text-muted">
                A ShopHub nasceu de uma frustração simples: garimpar decoração na Shopee exige horas
                de comparação e ainda assim é fácil errar. Decidimos fazer esse trabalho com método —
                e dividir só o que passou no teste.
              </p>
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6">
                <div>
                  <p className="text-[1.4rem] font-semibold text-ink">400+</p>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.1em] text-muted">anúncios/mês</p>
                </div>
                <div>
                  <p className="text-[1.4rem] font-semibold text-ink">{totalReviews.toLocaleString("pt-BR")}</p>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.1em] text-muted">avaliações lidas</p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-[1.4rem] font-semibold text-ink">
                    30 <span className="text-[0.7rem] font-medium text-muted">dias</span>
                  </p>
                  <p className="mt-1 text-[0.68rem] uppercase tracking-[0.1em] text-muted">de teste real</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-sand">
              <div className="relative aspect-[4/3.2]">
                <Image
                  src="https://images.pexels.com/photos/7836571/pexels-photo-7836571.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1100&h=900"
                  alt="Ambiente claro com plantas e móveis utilizados nos testes da curadoria ShopHub"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/95 p-4 backdrop-blur">
                <p className="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand-700">
                  <StarIcon className="h-3 w-3 text-amber-500" /> Ambiente de teste
                </p>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">
                  “Toda peça aprovada passa pelo menos um mês em uso real antes de aparecer na
                  coleção.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="criterios" className="scroll-mt-24 py-16 lg:py-20">
        <div className="container-wide">
          <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Critérios editoriais</p>
              <h2 className="display-title mt-2.5 max-w-xl text-[1.9rem] text-ink sm:text-[2.3rem]">
                Seis filtros antes de qualquer recomendação.
              </h2>
            </div>
            <p className="max-w-sm text-[0.84rem] leading-relaxed text-muted">
              Nenhuma peça entra por popularidade isolada ou por comissão maior. O que vale é o
              conjunto: acabamento, vendedor, preço e uso real.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {criteria.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-5">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-brand-100 bg-brand-50 text-[0.78rem] font-semibold text-brand-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[0.96rem] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink py-16 text-white lg:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-300">
              Fluxo de curadoria
            </p>
            <h2 className="display-title mt-3 max-w-sm text-[1.9rem] sm:text-[2.3rem]">
              Do garimpo à publicação, sem atalhos.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-white/70">
              O processo é o mesmo desde a primeira edição. A diferença é que hoje temos um arquivo
              com centenas de peças reprovadas — e sabemos exatamente por quê.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categoria/${category.slug}`}
                  className="rounded-full border border-white/20 px-3 py-1.5 text-[0.7rem] font-medium text-white/80 transition hover:border-white/50 hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <ol className="space-y-4">
            {[
              {
                title: "Garimpo contínuo",
                text: "Monitoramos buscas, tendências e novos vendedores. Cerca de 400 anúncios entram na triagem por mês.",
              },
              {
                title: "Triagem técnica",
                text: "Ficha do vendedor, material, medidas, política de devolução e custo real do frete com cupom aplicado.",
              },
              {
                title: "Compra e teste",
                text: "A peça é comprada como qualquer cliente compraria e usada por 30 dias no nosso ambiente de referência.",
              },
              {
                title: "Publicação e revisão",
                text: "Publicamos a ficha completa e revisamos preço e disponibilidade semanalmente. Se piorar, sai da coleção.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                <span className="font-display text-[1.3rem] text-brand-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[0.95rem] font-semibold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-[0.83rem] leading-relaxed text-white/65">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="transparencia" className="scroll-mt-24 py-16 lg:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Transparência</p>
            <h2 className="display-title mt-2.5 max-w-md text-[1.8rem] text-ink sm:text-[2.2rem]">
              Como o site se paga (e por que isso não muda a curadoria).
            </h2>
            <div className="mt-5 space-y-4 text-[0.88rem] leading-relaxed text-muted">
              <p>
                A {SITE.name} participa do Programa de Afiliados da Shopee. Isso significa que
                podemos receber uma comissão quando alguém compra por um dos nossos links.
              </p>
              <p>
                A comissão é paga pela plataforma, nunca por você, e não interfere na nota, na ordem
                de exibição ou na permanência de uma peça. Ao clicar, o link é identificado como
                patrocinado (<code className="rounded bg-mist px-1 py-0.5 text-[0.78rem]">rel=&quot;sponsored&quot;</code>),
                como manda a boa prática.
              </p>
              <p>
                Não vendemos posição, não publicamos avaliação de produto que não testamos e não
                usamos escassez artificial. Se algo mudar, você fica sabendo pelo e-mail da
                curadoria.
              </p>
            </div>
            <div className="mt-6 rounded-2xl border border-line bg-mist p-5">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink">
                Fale com a curadoria
              </p>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">
                Indicação de peça, correção de preço ou pedido de retirada de link: escreva para{" "}
                <a href={`mailto:${SITE.email}`} className="font-medium text-brand-700 underline underline-offset-2">
                  {SITE.email}
                </a>
                . Respondemos em até dois dias úteis.
              </p>
            </div>
          </div>

          <div id="faq" className="scroll-mt-24">
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 className="display-title mt-2.5 text-[1.8rem] text-ink sm:text-[2.2rem]">
              O que todo mundo pergunta antes de comprar.
            </h2>
            <div className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {faqs.map((faq) => (
                <details key={faq.question} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.88rem] font-medium text-ink">
                    {faq.question}
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </summary>
                  <p className="mt-2.5 text-[0.83rem] leading-relaxed text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link href="/colecao" className="btn btn-primary">
                Explorar a coleção
              </Link>
              <Link href="/favoritos" className="btn btn-ghost">
                Ver minha seleção
              </Link>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        id="ld-about-breadcrumb"
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Como curamos", path: "/sobre" },
        ])}
      />
      <JsonLd id="ld-about-faq" data={faqJsonLd(faqs)} />
      <JsonLd id="ld-about-howto" data={howWeCurateJsonLd()} />
    </div>
  );
}
