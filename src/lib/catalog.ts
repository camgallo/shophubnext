export type CategoryIconKey = "lamp" | "vase" | "leaf" | "sofa" | "shelf" | "desk";

export type CatalogCategory = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  icon: CategoryIconKey;
  sortOrder: number;
};

export type CatalogProduct = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  categorySlug: string;
  priceCents: number;
  originalPriceCents: number;
  installments: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  imageUrl: string;
  gallery: string[];
  badges: string[];
  highlights: string[];
  specs: { label: string; value: string }[];
  curatorNote: string;
  coupon: string | null;
  freeShipping: boolean;
  featured: boolean;
  editorPick: boolean;
  shopeeUrl: string;
  sortOrder: number;
};

export function pexelsPhoto(id: number, width = 1000): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${width}`;
}

export function shopeeSearch(keyword: string): string {
  return `https://shopee.com.br/search?keyword=${encodeURIComponent(keyword)}`;
}

export const catalogCategories: CatalogCategory[] = [
  {
    slug: "iluminacao",
    name: "Iluminação",
    tagline: "Luz que muda o clima do ambiente",
    description:
      "Luminárias, pendentes e abajures com temperatura de cor quente e acabamento premium — testados em ambientes reais para entregar aquele brilho de revista.",
    imageUrl: pexelsPhoto(30727755),
    icon: "lamp",
    sortOrder: 1,
  },
  {
    slug: "vasos-objetos",
    name: "Vasos & Objetos",
    tagline: "Detalhes que contam histórias",
    description:
      "Cerâmicas artesanais, esculturas e peças de apoio selecionadas pela textura, pelo peso e pela capacidade de elevar qualquer superfície.",
    imageUrl: pexelsPhoto(29904622),
    icon: "vase",
    sortOrder: 2,
  },
  {
    slug: "plantas-flores",
    name: "Plantas & Flores",
    tagline: "Verde vivo dentro de casa",
    description:
      "Plantas fáceis de cuidar, arranjos permanentes e vasos que combinam com a sua estante. Verde do jeito certo, sem virar tarefa de domingo.",
    imageUrl: pexelsPhoto(12470368),
    icon: "leaf",
    sortOrder: 3,
  },
  {
    slug: "moveis-casa",
    name: "Móveis & Casa",
    tagline: "Conforto com assinatura",
    description:
      "Poltronas, cadeiras e mesas de apoio com estrutura conferida, tecido denso e medidas que cabem em apartamentos de verdade.",
    imageUrl: pexelsPhoto(20573189),
    icon: "sofa",
    sortOrder: 4,
  },
  {
    slug: "parede-prateleiras",
    name: "Parede & Prateleiras",
    tagline: "Paredes que trabalham por você",
    description:
      "Prateleiras flutuantes, nichos e espelhos com ferragens de qualidade — a instalação mais fácil e o efeito visual mais imediato da casa.",
    imageUrl: pexelsPhoto(35266315),
    icon: "shelf",
    sortOrder: 5,
  },
  {
    slug: "escritorio",
    name: "Escritório",
    tagline: "Foco, organização e estética",
    description:
      "Organizadores, iluminação de apoio e cadeiras aprovadas por quem passa o dia inteiro na frente do computador.",
    imageUrl: pexelsPhoto(27920699),
    icon: "desk",
    sortOrder: 6,
  },
];

export const catalogProducts: CatalogProduct[] = [
  {
    slug: "luminaria-de-mesa-aurora",
    name: "Luminária de Mesa Aurora",
    tagline: "Cúpula de linho, base em cerâmica fosca e luz quente de 2700K.",
    description:
      "A peça que resolve aquele canto apagado do quarto. A cúpula em linho difunde a luz sem ofuscar, enquanto a base em cerâmica fosca dá o peso visual que luminárias de plástico nunca entregam. Testada por 30 dias em três ambientes diferentes antes de entrar na coleção.",
    categorySlug: "iluminacao",
    priceCents: 12990,
    originalPriceCents: 18990,
    installments: 3,
    rating: 4.8,
    reviewCount: 1284,
    soldCount: 3200,
    imageUrl: pexelsPhoto(30727755),
    gallery: [pexelsPhoto(30727755), pexelsPhoto(35329516), pexelsPhoto(39584894)],
    badges: ["Mais desejado", "Cupom ativo"],
    highlights: [
      "Luz quente 2700K com difusor em linho natural",
      "Base em cerâmica maciça — não tomba com esbarrão",
      "Interruptor no cabo, compatível com tomada brasileira",
    ],
    specs: [
      { label: "Material", value: "Cerâmica fosca + linho" },
      { label: "Altura", value: "38 cm" },
      { label: "Cúpula", value: "22 cm de diâmetro" },
      { label: "Bivolt", value: "Sim, com soquete E27" },
      { label: "Lâmpada", value: "Inclusa, 9W LED" },
    ],
    curatorNote:
      "Elegemos a Aurora pela combinação rara de acabamento e preço. É a luminária que a maioria dos nossos leitores usa na mesa de cabeceira e depois compra uma segunda para a sala.",
    coupon: "CASACLUBE10",
    freeShipping: true,
    featured: true,
    editorPick: true,
    shopeeUrl: shopeeSearch("luminaria de mesa nordica ceramica"),
    sortOrder: 1,
  },
  {
    slug: "pendente-halo-nordico",
    name: "Pendente Nórdico Halo",
    tagline: "Anel de metal com pintura eletrostática e fio de aço trançado.",
    description:
      "Um pendente que parece três vezes mais caro do que custa. O anel em metal com pintura eletrostática distribui a luz para cima e para baixo, criando aquele halo suave que os hotéis boutique usam sobre a mesa de jantar.",
    categorySlug: "iluminacao",
    priceCents: 8990,
    originalPriceCents: 14990,
    installments: 2,
    rating: 4.7,
    reviewCount: 856,
    soldCount: 2100,
    imageUrl: pexelsPhoto(35329516),
    gallery: [pexelsPhoto(35329516), pexelsPhoto(30727755), pexelsPhoto(39584894)],
    badges: ["Custo-benefício"],
    highlights: [
      "Pintura eletrostática que não descasca com o tempo",
      "Fio de aço trançado com 1,2 m ajustáveis",
      "Design aberto: ilumina para cima e para baixo",
    ],
    specs: [
      { label: "Material", value: "Aço com pintura eletrostática" },
      { label: "Diâmetro", value: "40 cm" },
      { label: "Fio", value: "1,2 m ajustável" },
      { label: "Soquete", value: "E27, bivolt" },
      { label: "Acabamento", value: "Preto fosco ou areia" },
    ],
    curatorNote:
      "Pendentes são a categoria com mais devolução na Shopee — quase sempre por conta de fiação frágil. O Halo passou no teste de 200 liga/desliga e chegou intacto em três de três envios.",
    coupon: "LUZQUENTE15",
    freeShipping: true,
    featured: true,
    editorPick: false,
    shopeeUrl: shopeeSearch("pendente nordico metal halo"),
    sortOrder: 2,
  },
  {
    slug: "vaso-ceramica-terra",
    name: "Vaso Cerâmica Terra",
    tagline: "Torneado à mão, esmalte reativo e acabamento mate.",
    description:
      "Cada unidade sai do forno com uma variação de esmalte diferente — o que faz da Terra uma peça única na sua casa. A boca larga aceita desde galhos secos até um buquê inteiro de eucalipto.",
    categorySlug: "vasos-objetos",
    priceCents: 7490,
    originalPriceCents: 11990,
    installments: 2,
    rating: 4.9,
    reviewCount: 2043,
    soldCount: 5400,
    imageUrl: pexelsPhoto(29904622),
    gallery: [pexelsPhoto(29904622), pexelsPhoto(18633243), pexelsPhoto(19884207)],
    badges: ["Favorito da comunidade", "Feito à mão"],
    highlights: [
      "Torneado à mão e esmaltado à alta temperatura",
      "Variação única de esmalte em cada peça",
      "Base antiderrapante protegendo móveis de madeira",
    ],
    specs: [
      { label: "Material", value: "Cerâmica esmaltada" },
      { label: "Altura", value: "26 cm" },
      { label: "Boca", value: "14 cm" },
      { label: "Peso", value: "1,4 kg" },
      { label: "Impermeável", value: "Sim, uso interno" },
    ],
    curatorNote:
      "O vaso mais fotografado das nossas recomendações. O esmalte reativo entrega profundidade de cor que aparece nas fotos e ao vivo — não é aquele brilho plástico de peças industriais.",
    coupon: null,
    freeShipping: true,
    featured: true,
    editorPick: true,
    shopeeUrl: shopeeSearch("vaso ceramica artesanal mate"),
    sortOrder: 3,
  },
  {
    slug: "duo-esculturas-minimal",
    name: "Duo Esculturas Minimal",
    tagline: "Par de bustos abstratos em resina com acabamento pedra.",
    description:
      "Duas esculturas pensadas para serem vistas juntas. O acabamento em resina com efeito pedra traz a textura de galeria sem o peso (e o preço) de uma peça em mármore.",
    categorySlug: "vasos-objetos",
    priceCents: 11990,
    originalPriceCents: 17990,
    installments: 3,
    rating: 4.6,
    reviewCount: 412,
    soldCount: 980,
    imageUrl: pexelsPhoto(32541183),
    gallery: [pexelsPhoto(32541183), pexelsPhoto(29904622), pexelsPhoto(35266315)],
    badges: ["Novidade"],
    highlights: [
      "Efeito pedra natural com toque fosco",
      "Par coordenado em duas alturas",
      "Base emborrachada que não risca a prateleira",
    ],
    specs: [
      { label: "Material", value: "Resina com acabamento pedra" },
      { label: "Alturas", value: "31 cm e 24 cm" },
      { label: "Peso", value: "900 g o par" },
      { label: "Cores", value: "Areia e grafite" },
      { label: "Uso", value: "Interno" },
    ],
    curatorNote:
      "Composição pronta para a prateleira: um busto alto à esquerda, o menor à direita e um livro de arte embaixo. Foi assim que montamos na nossa sala de referência.",
    coupon: "DECOR5",
    freeShipping: true,
    featured: false,
    editorPick: false,
    shopeeUrl: shopeeSearch("escultura abstrata busto resina decoracao"),
    sortOrder: 4,
  },
  {
    slug: "monstera-em-vaso-keram",
    name: "Monstera em Vaso Keram",
    tagline: "Planta artificial premium com folhas em tecido realista.",
    description:
      "Para quem ama verde, mas não tem janela de sol. As folhas em tecido com nervuras pintadas à mão não têm aquele brilho plástico das artificiais comuns — e o vaso de cerâmica já vem incluído.",
    categorySlug: "plantas-flores",
    priceCents: 6490,
    originalPriceCents: 9990,
    installments: 2,
    rating: 4.8,
    reviewCount: 3110,
    soldCount: 8900,
    imageUrl: pexelsPhoto(12470368),
    gallery: [pexelsPhoto(12470368), pexelsPhoto(13037086), pexelsPhoto(31352325)],
    badges: ["Mais vendido"],
    highlights: [
      "Folhas em tecido com nervuras pintadas à mão",
      "Vaso de cerâmica incluso no preço",
      "Não precisa de luz natural nem água",
    ],
    specs: [
      { label: "Altura total", value: "65 cm" },
      { label: "Vaso", value: "Cerâmica preta, 16 cm" },
      { label: "Folhas", value: "18 unidades" },
      { label: "Material", value: "Poliéster e cerâmica" },
      { label: "Montagem", value: "Haste já montada" },
    ],
    curatorNote:
      "Testamos sete monsteras artificiais. Esta foi a única em que ninguém do time percebeu que era artificial nos primeiros dez segundos — o segredo está na variação de tom entre as folhas.",
    coupon: null,
    freeShipping: true,
    featured: true,
    editorPick: true,
    shopeeUrl: shopeeSearch("monstera artificial vaso ceramica"),
    sortOrder: 5,
  },
  {
    slug: "jardim-de-suculentas",
    name: "Jardim de Suculentas",
    tagline: "Trio de suculentas em vasos de concreto com bandeja.",
    description:
      "Três suculentas entregues enraizadas, em vasos de concreto leve com bandeja de drenagem. O conjunto perfeito para a mesa de trabalho ou o parapeito da cozinha.",
    categorySlug: "plantas-flores",
    priceCents: 4990,
    originalPriceCents: 7990,
    installments: 1,
    rating: 4.7,
    reviewCount: 1522,
    soldCount: 4100,
    imageUrl: pexelsPhoto(9146870),
    gallery: [pexelsPhoto(9146870), pexelsPhoto(13336361), pexelsPhoto(12470368)],
    badges: ["Envio cuidadoso"],
    highlights: [
      "Três espécies selecionadas para baixa manutenção",
      "Vasos de concreto leve com bandeja de drenagem",
      "Embalagem com proteção individual por planta",
    ],
    specs: [
      { label: "Conteúdo", value: "3 suculentas + 3 vasos + bandeja" },
      { label: "Vaso", value: "Concreto, 8 cm" },
      { label: "Rega", value: "1x por semana" },
      { label: "Luz", value: "Luz indireta" },
      { label: "Origem", value: "Cultivo nacional" },
    ],
    curatorNote:
      "Aprovamos pelo empacotamento: as plantas chegam presas no substrato, sem voar pelo vaso. Um detalhe pequeno que muda toda a experiência de compra de planta na Shopee.",
    coupon: "VERDE10",
    freeShipping: false,
    featured: false,
    editorPick: false,
    shopeeUrl: shopeeSearch("kit suculentas vaso concreto"),
    sortOrder: 6,
  },
  {
    slug: "poltrona-boucle-nuvem",
    name: "Poltrona Bouclé Nuvem",
    tagline: "Estrutura em madeira maciça e tecido bouclé de alta densidade.",
    description:
      "A poltrona que transforma cantinho vazio em canto de leitura. Estrutura em madeira maciça, espuma D33 e bouclé com 420 g/m² — especificações que costumam aparecer só em peças três vezes mais caras.",
    categorySlug: "moveis-casa",
    priceCents: 48990,
    originalPriceCents: 69990,
    installments: 10,
    rating: 4.7,
    reviewCount: 638,
    soldCount: 1200,
    imageUrl: pexelsPhoto(25857376),
    gallery: [pexelsPhoto(25857376), pexelsPhoto(35632442), pexelsPhoto(20573189)],
    badges: ["Investimento inteligente", "Frete grátis"],
    highlights: [
      "Estrutura em madeira maciça de reflorestamento",
      "Espuma D33 que não afunda em seis meses",
      "Bouclé 420 g/m² com forro interno",
    ],
    specs: [
      { label: "Dimensões", value: "78 × 82 × 74 cm" },
      { label: "Tecido", value: "Bouclé 420 g/m²" },
      { label: "Estrutura", value: "Madeira maciça" },
      { label: "Peso suportado", value: "150 kg" },
      { label: "Montagem", value: "Pés, sem ferramentas" },
    ],
    curatorNote:
      "Antes de recomendar, pedimos o tear do tecido ao vendedor. É bouclé de verdade, com densidade de 420 g/m². A espuma D33 é o dado mais importante: garante que a poltrona não vire uma tábua em poucos meses.",
    coupon: "CASA15",
    freeShipping: true,
    featured: true,
    editorPick: true,
    shopeeUrl: shopeeSearch("poltrona boucle madeira macica"),
    sortOrder: 7,
  },
  {
    slug: "cadeira-nordica-linho",
    name: "Cadeira Nórdica Linho",
    tagline: "Madeira clara com assento em linho e encosto reclinado.",
    description:
      "Compacta o suficiente para receber duas na sala e bonita o suficiente para ficar exposta. A madeira clara combina com qualquer paleta e o assento em linho é removível para lavagem.",
    categorySlug: "moveis-casa",
    priceCents: 32990,
    originalPriceCents: 45990,
    installments: 8,
    rating: 4.6,
    reviewCount: 289,
    soldCount: 640,
    imageUrl: pexelsPhoto(5793641),
    gallery: [pexelsPhoto(5793641), pexelsPhoto(35589991), pexelsPhoto(20573189)],
    badges: ["Compacta"],
    highlights: [
      "Assento em linho removível para lavagem",
      "Estrutura em madeira clara com acabamento vela",
      "67 cm de largura: cabe em apartamento pequeno",
    ],
    specs: [
      { label: "Dimensões", value: "67 × 74 × 82 cm" },
      { label: "Estrutura", value: "Madeira de eucalipto" },
      { label: "Assento", value: "Linho removível" },
      { label: "Peso suportado", value: "120 kg" },
      { label: "Montagem", value: "Inclui chave allen" },
    ],
    curatorNote:
      "Uma das poucas cadeiras decorativas da Shopee com assento removível. Esse detalhe resolve o maior problema das cadeiras de tecido: mancha que nunca sai.",
    coupon: null,
    freeShipping: true,
    featured: false,
    editorPick: false,
    shopeeUrl: shopeeSearch("cadeira nordica linho madeira"),
    sortOrder: 8,
  },
  {
    slug: "prateleira-flutuante-nordica",
    name: "Prateleira Flutuante Nórdica",
    tagline: "Kit com 3 prateleiras, suporte oculto e ferragens incluídas.",
    description:
      "Suporte oculto, madeira MDF com lâmina natural e parafusos de aço para parede de alvenaria. O kit de três resolve uma parede inteira sem precisar furar em série.",
    categorySlug: "parede-prateleiras",
    priceCents: 8990,
    originalPriceCents: 13990,
    installments: 3,
    rating: 4.8,
    reviewCount: 987,
    soldCount: 2400,
    imageUrl: pexelsPhoto(35266315),
    gallery: [pexelsPhoto(35266315), pexelsPhoto(35266316), pexelsPhoto(39239292)],
    badges: ["Instalação fácil"],
    highlights: [
      "Suporte oculto: a prateleira parece flutuar",
      "Kit com 3 tamanhos progressivos",
      "Ferragens e gabarito de furação inclusos",
    ],
    specs: [
      { label: "Kit", value: "3 prateleiras" },
      { label: "Medidas", value: "80, 60 e 40 cm" },
      { label: "Material", value: "MDF com lâmina natural" },
      { label: "Suporte", value: "Oculto, aço" },
      { label: "Suporta", value: "Até 10 kg por peça" },
    ],
    curatorNote:
      "A diferença entre uma prateleira de R$ 40 e esta está no suporte: o oculto distribui o peso e evita o efeito gangorra. Todas as nossas estantes de referência usam este kit.",
    coupon: "PAREDE10",
    freeShipping: true,
    featured: true,
    editorPick: false,
    shopeeUrl: shopeeSearch("prateleira flutuante suporte oculto kit 3"),
    sortOrder: 9,
  },
  {
    slug: "espelho-led-arco",
    name: "Espelho LED Arco",
    tagline: "Iluminação de borda em três tons e desembaçador automático.",
    description:
      "O espelho que resolve iluminação e desembaçamento no banheiro em uma única compra. A borda de LED tem três temperaturas de cor e o sensor liga com um toque.",
    categorySlug: "parede-prateleiras",
    priceCents: 21990,
    originalPriceCents: 32990,
    installments: 6,
    rating: 4.7,
    reviewCount: 745,
    soldCount: 1600,
    imageUrl: pexelsPhoto(35547069),
    gallery: [pexelsPhoto(35547069), pexelsPhoto(35266315), pexelsPhoto(31352325)],
    badges: ["Tecnologia", "Cupom ativo"],
    highlights: [
      "LED de borda com três temperaturas de cor",
      "Desembaçador automático com timer de 30 min",
      "Vidro de 5 mm com película antirrespingo",
    ],
    specs: [
      { label: "Medidas", value: "60 × 80 cm" },
      { label: "Vidro", value: "5 mm com película" },
      { label: "LED", value: "3 tons, 12W" },
      { label: "Instalação", value: "Parede, bivolt" },
      { label: "Sensor", value: "Toque + timer" },
    ],
    curatorNote:
      "Bateria de testes de 45 dias em banheiro com chuveiro quente. O desembaçador funciona de verdade — o vidro fica limpo em menos de dois minutos.",
    coupon: "BANHO10",
    freeShipping: true,
    featured: false,
    editorPick: false,
    shopeeUrl: shopeeSearch("espelho led arco banheiro desembacador"),
    sortOrder: 10,
  },
  {
    slug: "organizador-de-mesa-zen",
    name: "Organizador de Mesa Zen",
    tagline: "Bambu maciço com sete compartimentos modulares.",
    description:
      "Sete compartimentos modulares em bambu maciço para tirar o escritório do caos. As peças encaixam entre si, então o organizador se adapta à sua mesa em vez de exigir uma mesa nova.",
    categorySlug: "escritorio",
    priceCents: 5990,
    originalPriceCents: 8990,
    installments: 1,
    rating: 4.9,
    reviewCount: 4021,
    soldCount: 11200,
    imageUrl: pexelsPhoto(27920699),
    gallery: [pexelsPhoto(27920699), pexelsPhoto(37793421), pexelsPhoto(13509190)],
    badges: ["Mais vendido", "Nota 4.9"],
    highlights: [
      "Bambu maciço com acabamento natural",
      "Sete módulos que se encaixam de formas diferentes",
      "Passagem interna para organizar cabos",
    ],
    specs: [
      { label: "Material", value: "Bambu maciço" },
      { label: "Módulos", value: "7 peças" },
      { label: "Largura total", value: "52 cm" },
      { label: "Peso", value: "1,8 kg" },
      { label: "Montagem", value: "Encaixe, sem parafusos" },
    ],
    curatorNote:
      "Melhor avaliação da nossa coleção e o item que mais indicamos de olhos fechados: 11 mil vendas e nota 4.9 não são obra do acaso. Bambu maciço, não MDF folheado.",
    coupon: null,
    freeShipping: true,
    featured: true,
    editorPick: false,
    shopeeUrl: shopeeSearch("organizador mesa bambu modular"),
    sortOrder: 11,
  },
  {
    slug: "kit-home-office-foco",
    name: "Kit Home Office Foco",
    tagline: "Luminária de braço articulado, apoio de notebook e passa-cabos.",
    description:
      "Três peças que resolvem a maior parte dos problemas de quem trabalha em casa: luz direcionada, notebook na altura certa e nenhum cabo atravessando a mesa.",
    categorySlug: "escritorio",
    priceCents: 19990,
    originalPriceCents: 28990,
    installments: 5,
    rating: 4.6,
    reviewCount: 512,
    soldCount: 1300,
    imageUrl: pexelsPhoto(13509190),
    gallery: [pexelsPhoto(13509190), pexelsPhoto(27920699), pexelsPhoto(37793421)],
    badges: ["Kit completo"],
    highlights: [
      "Luminária articulada em alumínio, 3 temperaturas",
      "Apoio de notebook em alumínio com ventilação",
      "Passa-cabos adesivo em silicone reutilizável",
    ],
    specs: [
      { label: "Conteúdo", value: "3 peças" },
      { label: "Luminária", value: "Alumínio, USB-C, 10W" },
      { label: "Apoio", value: "Ajuste em 6 níveis" },
      { label: "Passa-cabos", value: "5 unidades" },
      { label: "Garantia", value: "90 dias" },
    ],
    curatorNote:
      "Montamos este kit porque as peças se complementam e o vendedor entrega as três no mesmo pacote — menos frete, menos espera e uma mesa de trabalho finalmente funcional.",
    coupon: "FOCO15",
    freeShipping: true,
    featured: false,
    editorPick: false,
    shopeeUrl: shopeeSearch("kit home office luminaria suporte notebook"),
    sortOrder: 12,
  },
];

export const categoryBySlug = (slug: string) =>
  catalogCategories.find((category) => category.slug === slug);

export const productBySlug = (slug: string) =>
  catalogProducts.find((product) => product.slug === slug);

export const productsByCategory = (slug: string) =>
  catalogProducts.filter((product) => product.categorySlug === slug);

export function formatBRL(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function discountPercent(price: number, original: number): number {
  if (!original || original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}

export function installmentValue(cents: number, installments: number): string {
  return formatBRL(Math.round(cents / Math.max(installments, 1)));
}
