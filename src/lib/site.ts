import type { CatalogCategory, CatalogProduct } from "@/lib/catalog";
import { discountPercent } from "@/lib/catalog";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://curadorias-shophub.com.br"
).replace(/\/$/, "");

export const SITE = {
  name: "ShopHub Curadoria",
  legalName: "ShopHub Curadoria Premium",
  shortName: "shophub",
  title: "ShopHub Curadoria · Os melhores achados da Shopee em um só lugar",
  description:
    "Curadoria premium de decoração e casa: 12 peças selecionadas a dedo na Shopee entre iluminação, vasos, plantas, móveis, prateleiras e escritório. Preços verificados, cupons ativos e links seguros.",
  url: SITE_URL,
  locale: "pt_BR",
  language: "pt-BR",
  email: "curadoria@curadorias-shophub.com.br",
  instagram: "https://instagram.com",
  keywords: [
    "curadoria shopee",
    "achados shopee decoração",
    "melhores produtos shopee casa",
    "luminárias shopee",
    "vasos cerâmica shopee",
    "móveis shopee",
    "prateleiras shopee",
    "organização escritório shopee",
  ],
};

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/colecao")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE.legalName,
    url: SITE_URL,
    email: SITE.email,
    slogan: "Os melhores achados da Shopee em um só lugar",
    description: SITE.description,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.svg"),
      width: 512,
      height: 512,
    },
    sameAs: [SITE.instagram],
    knowsAbout: ["Decoração", "Design de interiores", "Curadoria de produtos", "Shopee"],
  };
}

export function itemListJsonLd(products: CatalogProduct[], categories: CatalogCategory[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "As 12 peças curadas da ShopHub",
    description:
      "Seleção editorial de peças de decoração e casa aprovadas pela curadoria ShopHub.",
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => {
      const category = categories.find((item) => item.slug === product.categorySlug);
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.tagline,
          image: product.imageUrl,
          category: category?.name ?? "Decoração",
          brand: { "@type": "Brand", name: "Shopee" },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: Math.max(product.reviewCount, 1),
          },
          offers: {
            "@type": "Offer",
            priceCurrency: "BRL",
            price: (product.priceCents / 100).toFixed(2),
            availability: "https://schema.org/InStock",
            url: absoluteUrl(`/produto/${product.slug}`),
          },
        },
      };
    }),
  };
}

export function productJsonLd(product: CatalogProduct, category?: CatalogCategory) {
  const discount = discountPercent(product.priceCents, product.originalPriceCents);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    alternateName: product.tagline,
    description: product.description,
    image: [product.imageUrl, ...product.gallery].slice(0, 4),
    sku: product.slug,
    category: category?.name ?? "Casa & Decoração",
    brand: { "@type": "Brand", name: "Shopee" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: Math.max(product.reviewCount, 1),
      bestRating: 5,
      worstRating: 1,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: (product.priceCents / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: product.shopeeUrl,
      seller: { "@type": "Organization", name: "Shopee" },
      ...(discount > 0
        ? {
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "BRL",
              price: (product.priceCents / 100).toFixed(2),
              valueAddedTaxIncluded: true,
            },
          }
        : {}),
    },
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
    isRelatedTo: category
      ? { "@type": "CollectionPage", name: category.name, url: absoluteUrl(`/categoria/${category.slug}`) }
      : undefined,
  };
}

export function collectionPageJsonLd(params: {
  name: string;
  description: string;
  path: string;
  products: CatalogProduct[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: params.name,
    description: params.description,
    url: absoluteUrl(params.path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: SITE.language,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: params.products.length,
      itemListElement: params.products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: absoluteUrl(`/produto/${product.slug}`),
      })),
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function howWeCurateJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Como a ShopHub Curadoria seleciona as peças",
    description: "Nosso processo editorial em quatro etapas antes de recomendar um achado da Shopee.",
    totalTime: "P30D",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Garimpo",
        text: "Analisamos vendas, avaliações reais e devoluções em mais de 400 anúncios por mês.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Verificação",
        text: "Conferimos especificação técnica, ficha do vendedor, prazo e custo real do frete.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Teste",
        text: "Compramos a peça e a usamos em ambiente real por no mínimo 30 dias.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Publicação",
        text: "Só entra na coleção o que a equipe recomendaria para a própria casa.",
      },
    ],
  };
}
