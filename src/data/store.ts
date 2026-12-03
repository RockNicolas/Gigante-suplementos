/**
 * Dados da loja e textos fixos. Os componentes não guardam texto nem preço: tudo sai daqui
 * (ou de products.ts). Itens marcados com CONFIRMAR precisam de validação do cliente.
 */
import type { CategoryName } from "./products";

export const store = {
  name: "Gigante Suplementos Fortaleza",
  shortName: "Gigante Suplementos",
  logo: { mark: "G", name: "GIGANTE", sub: "SUPLEMENTOS" },
  whatsapp: { number: "5585989388371", display: "(85) 98938-8371", secondary: "(85) 99131-8371" },
  address: {
    street: "Rua Cônego de Castro, 2947 · Loja 07",
    district: "Manoel Sátiro, Fortaleza – CE",
    full: "Rua Cônego de Castro, 2947 · Loja 07 · Manoel Sátiro, Fortaleza – CE",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Rua Cônego de Castro, 2947, Manoel Sátiro, Fortaleza - CE"),
  },
  hours: { short: "Seg a sex 8h às 18h · Sáb 8h às 13h", long: "Segunda a sexta: 8h às 18h · Sábado: 8h às 13h" },
  instagram: { handle: "@gigantesuplementos.fortaleza", url: "https://www.instagram.com/gigantesuplementos.fortaleza/" },
  /** CONFIRMAR: condições de pagamento. */
  payment: { pixDiscount: 0.05, installments: 3, methods: ["PIX", "VISA", "MASTER", "ELO", "HIPER"] },
  /** CONFIRMAR: data real de encerramento das ofertas. */
  offerEndsAt: "2026-12-31T23:59:59-03:00",
  /** Faixa de CEP de Fortaleza, usada só na simulação visual de frete. */
  fortalezaCep: { from: 60000000, to: 61599999 },
};

export const seo = {
  title: "Gigante Suplementos Fortaleza — Loja online de suplementos",
  titleTemplate: "%s — Gigante Suplementos",
  description: "Whey, creatina, pré-treino e muito mais. Produtos 100% originais, entrega grátis em Fortaleza e a loja de suplementos mais bem avaliada da cidade.",
  shop: "Loja",
  checkout: "Finalizar compra",
  confirmation: "Pedido confirmado",
};

export const whatsappMessages = {
  default: "Olá, Gigante! Vim pelo site 💪",
  vip: "Quero entrar no Grupo VIP da Gigante!",
  order: "Olá, Gigante! Quero acompanhar meu pedido.",
  help: (product: string) => `Olá, Gigante! Tenho uma dúvida sobre: ${product}`,
  freight: "Olá, Gigante! Quero consultar a entrega para o meu CEP.",
  apparel: "Olá! Vi as roupas fitness no site e quero saber mais.",
};

export const topBar = [
  "Black Gigante · ofertas reais",
  "Frete grátis em Fortaleza",
  "Produtos 100% originais",
  "+400 avaliações 5 estrelas no Google",
  "5% OFF pagando no Pix",
  "Loja física no Manoel Sátiro",
];

export const nav = {
  skip: "Pular para o conteúdo",
  home: "Início",
  shop: "Loja",
  offers: "Ofertas",
  categories: "Categorias",
  apparel: "Roupas",
  contact: "Contato",
  hot: "Black Gigante",
  allShop: "Ver toda a loja",
  menu: "Menu",
  openMenu: "Abrir menu",
  close: "Fechar",
  main: "Navegação principal",
  account: { hello: "Olá, entre", label: "Minha conta", soon: "Área do cliente entra na próxima fase" },
  whatsapp: { hello: "Atendimento", label: "WhatsApp" },
  cart: "Carrinho",
  openCart: "Abrir carrinho",
  items: (n: number) => `${n} ${n === 1 ? "item" : "itens"}`,
  homeAria: "Gigante Suplementos — página inicial",
};

export const search = {
  placeholder: "O que você procura? Whey, creatina, pré-treino…",
  label: "Buscar produtos",
  submit: "Buscar",
  heading: "Produtos",
  empty: "Nenhum produto encontrado",
  all: (q: string) => `Ver todos os resultados para “${q}” →`,
};

export const footer = {
  about: "Há mais de 7 anos no mercado, com produtos 100% originais, entrega rápida em Fortaleza e atendimento humano para cada objetivo.",
  categories: "Categorias",
  institutional: "Institucional",
  physicalStore: "Loja física",
  pages: ["Trocas e devoluções", "Política de privacidade", "Termos de uso"],
  pageSoon: "Página em construção",
  service: "Atendimento",
  address: "Endereço",
  social: "Redes sociais",
  payment: "Pagamento",
  copyright: "© 2026 Gigante Suplementos Fortaleza · Todos os direitos reservados",
  developedBy: "Desenvolvido por",
  developer: "Rock Software Solutions",
};

export const whatsappButton = "Falar no WhatsApp";

export type HeroSlide = {
  id: string;
  kicker: string;
  lines: { text: string; highlight?: boolean }[];
  subtitle: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Mostra "a partir de" calculado pelo menor preço da categoria. */
  fromCategory?: CategoryName;
  note?: string;
  images: [string, string, string];
  badge: { top: string; bottom: string; small: string };
};

export const hero: { label: string; from: string; prev: string; next: string; goTo: (n: number) => string; watermark: string; slides: HeroSlide[] } = {
  label: "Destaques",
  from: "a partir de",
  prev: "Destaque anterior",
  next: "Próximo destaque",
  goTo: (n) => `Ir para o destaque ${n}`,
  watermark: "GIGANTE",
  slides: [
    {
      id: "black",
      kicker: "Black Gigante · ofertas reais",
      lines: [{ text: "Black" }, { text: "Gigante", highlight: true }],
      subtitle: "Os suplementos mais vendidos de Fortaleza com preço de Black. Produtos 100% originais e entrega grátis na cidade.",
      primary: { label: "Ver ofertas", href: "/loja?oferta=1" },
      secondary: { label: "Toda a loja", href: "/loja" },
      images: ["insane", "dux-isolado", "dux-creatina"],
      // CONFIRMAR: percentual máximo anunciado.
      badge: { top: "Até", bottom: "18% OFF", small: "em itens selecionados" },
    },
    {
      id: "creatina",
      kicker: "Creatina",
      lines: [{ text: "Força. Foco." }, { text: "Evolução.", highlight: true }],
      subtitle: "Creatina monohidratada das marcas que você confia: Dux, Growth, Max Titanium, Black Skull e Darkness.",
      primary: { label: "Comprar creatina", href: "/loja?cat=Creatina" },
      secondary: { label: "Toda a loja", href: "/loja" },
      fromCategory: "Creatina",
      images: ["max-creatina", "blackskull-creatina", "darkness-creatina"],
      badge: { top: "100%", bottom: "Pura", small: "monohidratada" },
    },
    {
      id: "whey",
      kicker: "Whey Protein",
      lines: [{ text: "Proteína pura," }, { text: "resultado real.", highlight: true }],
      subtitle: "Concentrado, isolado e refil: whey para todo objetivo e todo bolso — com 5% OFF no Pix.",
      primary: { label: "Comprar whey", href: "/loja?cat=Whey+Protein" },
      secondary: { label: "Toda a loja", href: "/loja" },
      fromCategory: "Whey Protein",
      note: "5% OFF no Pix",
      images: ["probiotica-whey", "dux-whey", "shark-whey"],
      badge: { top: "Frete", bottom: "grátis", small: "em Fortaleza" },
    },
  ],
};

export const benefits = [
  { icon: "truck", title: "Entrega grátis", text: "Para toda Fortaleza" },
  { icon: "shield", title: "100% originais", text: "Produtos com procedência" },
  { icon: "star", title: "+400 avaliações", text: "5 estrelas no Google" },
  { icon: "pix", title: "5% OFF no Pix", text: "ou em até 3x sem juros" },
] as const;

export const home = {
  objectives: { kicker: "Compre por objetivo", title: "Qual é o seu", highlight: "objetivo?", more: "Ver toda a loja" },
  bestSellers: { kicker: "Os queridinhos da galera", title: "Mais", highlight: "vendidos", prev: "Produtos anteriores", next: "Próximos produtos", tabs: "Filtrar mais vendidos" },
  combo: {
    kicker: "Combo Queima",
    title: "Combo",
    highlight: "Queima",
    emoji: "🔥",
    text: "Termogênico + cafeína + whey isolado para acelerar sua definição. Leve os três juntos e pague menos.",
    button: "Adicionar combo",
    added: "Combo adicionado ao carrinho!",
  },
  delivery: {
    title: ["Entrega", "grátis em", "Fortaleza"],
    text: "Pediu, a gente leva. Entrega rápida para Fortaleza e região, ou retire na loja do Manoel Sátiro.",
    button: "Aproveitar agora",
  },
  offers: {
    kicker: "Black Gigante",
    title: "Ofertas",
    highlight: "imperdíveis",
    endsIn: "Termina em",
    ended: "Ofertas encerradas",
    units: ["dias", "horas", "min", "seg"],
    all: "Ver todas as ofertas",
  },
  categories: { kicker: "Categorias", title: "Navegue por", highlight: "categoria" },
  brands: "Marcas que você encontra na Gigante",
  apparel: {
    id: "roupas",
    kicker: "G.FIT Moda Fitness",
    title: "Roupas para combinar",
    highlight: "com seu treino",
    text: "Conforto e estilo, do treino para a vida. Veja os looks da G.FIT e consulte modelos, tamanhos e valores.",
    logoAlt: "Logo da G.FIT Moda Fitness",
    /** CONFIRMAR: se o WhatsApp das roupas é o mesmo da loja de suplementos. */
    whatsapp: "Perguntar no WhatsApp",
    instagram: { handle: "@usegigantefit", url: "https://www.instagram.com/usegigantefit/" },
    lookAria: (name: string) => `${name}: ver publicação no Instagram`,
    /** Fotos do Instagram @usegigantefit. CONFIRMAR: autorização de imagem e nomes dos looks. */
    looks: [
      { image: "jaqueta", post: "reel/DQgwsxhkZBC", name: "Jaqueta cinza + short-saia" },
      { image: "legging", post: "reel/DSVTqpaD651", name: "Top + legging cinza" },
      { image: "top", post: "reel/DTa5oylj9Ai", name: "Look preto com short" },
      { image: "praia", post: "p/DRIvswpjxpu", name: "Cropped preto + short branco" },
      { image: "short", post: "reel/DVMDlwkkfSw", name: "Regata branca + short preto" },
      { image: "collection", post: "reel/DUi_vvFj2-A", name: "Coleção Clean" },
    ],
  },
  reviews: {
    kicker: "Avaliações reais",
    title: "A mais bem avaliada",
    highlight: "de Fortaleza",
    score: "5,0",
    scoreAria: "Nota 5 de 5",
    count: "416 avaliações no Google",
    text: "Mais de 400 clientes deram nota máxima para o nosso atendimento. Orientação de verdade para cada objetivo — seja performance, saúde ou estética.",
    google: { mark: "G", title: "Google Empresa", text: "Loja de vitaminas e suplementos" },
    chip: { value: "+400", label: "avaliações 5 estrelas" },
    imageAlt: "Arte da Gigante: a mais bem avaliada de Fortaleza no Google",
  },
  physicalStore: {
    kicker: "Loja física",
    title: "Venha nos",
    highlight: "visitar",
    imageAlt: "Fachada verde da loja Gigante Suplementos",
    caption: ["Gigante", "Suplementos"],
    captionText: "Atendimento especializado · retire seu pedido na loja",
    hours: "Horário de funcionamento",
    whatsapp: "WhatsApp",
    map: "Abrir no mapa",
  },
  community: {
    kicker: "Comunidade Gigante",
    title: "Nosso foco é o",
    highlight: "seu resultado!",
    text: "Dicas de suplementação, resultados reais e promoções antes de todo mundo. Entre no Grupo VIP e siga a Gigante no Instagram.",
    vip: "Entrar no Grupo VIP",
    imageAlt: "Arte da Comunidade Gigante",
    stats: [
      { value: "7.316", label: "seguidores" },
      { value: "+400", label: "avaliações 5★" },
      { value: "+7 anos", label: "de mercado" },
    ],
  },
};

export const card = {
  add: "Adicionar",
  added: "Adicionado",
  soldOut: "Esgotado",
  details: "Ver detalhes",
  favorite: (name: string) => `Favoritar ${name}`,
  pix: (value: string) => `${value} no Pix`,
  installments: (n: number, value: string) => `ou ${n}x de ${value} sem juros`,
  from: "De",
};

export const cart = {
  title: "Carrinho",
  freeShipping: { before: "Entrega", strong: "GRÁTIS", after: "para toda Fortaleza" },
  freeShippingShort: "Entrega grátis em Fortaleza",
  empty: ["Seu carrinho está vazio.", "Bora escolher seus suplementos?"],
  flavor: "Sabor",
  remove: "remover",
  decrease: "Diminuir quantidade",
  increase: "Aumentar quantidade",
  upsell: "Combina com seu pedido",
  upsellAdd: (name: string) => `Adicionar ${name}`,
  subtotal: "Subtotal",
  comboDiscount: "Desconto Combo Queima",
  shipping: "Entrega (Fortaleza)",
  free: "Grátis",
  total: "Total",
  pix: "No Pix (5% OFF)",
  checkout: "Finalizar compra",
  keep: "Continuar comprando",
  toast: "Adicionado ao carrinho!",
};

export const shop = {
  crumbHome: "Início",
  crumbShop: "Loja",
  crumbSearch: "Busca",
  crumbOffers: "Ofertas",
  title: "Toda a",
  titleHighlight: "loja",
  searchTitle: "Busca:",
  offersTitle: "Black",
  offersHighlight: "Gigante",
  count: (n: number) => `${n} ${n === 1 ? "produto" : "produtos"}`,
  found: (n: number) => (n === 1 ? "produto encontrado" : "produtos encontrados"),
  allObjectives: "Todos",
  filters: "Filtros",
  category: "Categoria",
  brand: "Marca",
  objective: "Objetivo",
  price: "Faixa de preço",
  minPrice: "Preço mínimo",
  maxPrice: "Preço máximo",
  highlights: "Destaques",
  onlyOffers: "Só em promoção",
  clear: "Limpar filtros",
  clearShort: "Limpar",
  see: (n: number) => `Ver ${n} ${n === 1 ? "produto" : "produtos"}`,
  sort: "Ordenar",
  sortOptions: [
    { id: "rel", label: "Relevância" },
    { id: "asc", label: "Menor preço" },
    { id: "desc", label: "Maior preço" },
    { id: "off", label: "Maior desconto" },
    { id: "az", label: "Nome (A–Z)" },
  ] as const,
  removeFilter: (label: string) => `Remover filtro ${label}`,
  offersChip: "Em promoção",
  empty: { title: "Nada por aqui", text: "Tente outro filtro, ou chame a gente no WhatsApp que a Gigante encontra pra você.", whatsapp: "Chamar no WhatsApp" },
};

export const productPage = {
  inStock: "Em estoque",
  soldOut: "Esgotado",
  original: "Produto 100% original",
  zoom: "Passe o mouse para ampliar",
  view: (n: number) => `Ver detalhe ${n} da foto`,
  pixNote: "(5% de desconto)",
  installments: (n: number, value: string) => `ou ${n}x de ${value} sem juros no cartão`,
  flavor: "Sabor",
  quantity: "Quantidade",
  add: "Adicionar ao carrinho",
  buyNow: "Comprar agora",
  shipping: {
    title: "Calcular frete e prazo",
    label: "Seu CEP",
    placeholder: "Digite seu CEP",
    button: "Calcular",
    invalid: "Digite os 8 números do CEP.",
    // CONFIRMAR: prazos de entrega e retirada.
    delivery: { title: "Entrega grátis em Fortaleza", text: "Receba em até 1 dia útil" },
    pickup: { title: "Retirar na loja · Manoel Sátiro", text: "Pronto para retirada em até 1 hora" },
    outside: { title: "CEP fora de Fortaleza", text: "Consulte a entrega com a gente pelo WhatsApp", action: "Consultar" },
    note: "Simulação visual: o cálculo real entra na próxima fase.",
  },
  trust: [
    { icon: "shield", text: "Compra 100% segura" },
    { icon: "box", text: "Produto original com procedência" },
    { icon: "wa", text: "Dúvidas? Fale no WhatsApp" },
  ] as const,
  confirmTag: "[CONFIRMAR]",
  tabs: { label: "Informações do produto", description: "Descrição", benefits: "Benefícios", usage: "Como usar" },
  usageNote: "Informações gerais. Confira sempre o rótulo do produto. Este produto não é medicamento.",
  descriptionBullets: ["Produto 100% original, vendido pela Gigante Suplementos", "Entrega grátis para Fortaleza"],
  specs: { brand: "Marca", category: "Categoria", size: "Conteúdo", flavors: "Sabores", noFlavor: "Sem sabor / único" },
  related: { kicker: "Para o mesmo objetivo", title: "Quem comprou", highlight: "também levou" },
};

export const checkout = {
  secure: "Compra 100% segura",
  demo: "Demonstração visual: nada é enviado, nenhum pedido é criado e nada é cobrado. Não digite dados reais.",
  steps: ["Carrinho", "Identificação", "Entrega", "Pagamento"],
  stepsLabel: "Etapas da compra",
  edit: "Editar",
  customer: {
    title: "Seus dados",
    name: { label: "Nome completo", placeholder: "Como no seu documento" },
    email: { label: "E-mail", placeholder: "voce@email.com" },
    phone: { label: "WhatsApp", placeholder: "(85) 90000-0000" },
    cpf: { label: "CPF", placeholder: "000.000.000-00" },
    next: "Continuar para entrega",
  },
  delivery: {
    title: "Entrega",
    method: "Forma de entrega",
    options: [
      { id: "delivery", title: "Entrega Gigante · Fortaleza", text: "Receba em até 1 dia útil" },
      { id: "pickup", title: "Retirar na loja · Manoel Sátiro", text: "Rua Cônego de Castro, 2947 · pronto em até 1 hora" },
    ] as const,
    cep: { label: "CEP", placeholder: "00000-000" },
    city: { label: "Cidade", placeholder: "Cidade – UF" },
    fortaleza: "Fortaleza – CE",
    street: { label: "Endereço", placeholder: "Rua / Avenida" },
    number: { label: "Número", placeholder: "Nº" },
    district: { label: "Bairro", placeholder: "Bairro" },
    next: "Continuar para pagamento",
    pickupSummary: "Retirada na loja",
    deliverySummary: "Entrega Gigante",
  },
  payment: {
    title: "Pagamento",
    method: "Forma de pagamento",
    pix: { title: "Pix", text: "5% de desconto · aprovação na hora" },
    card: { title: "Cartão de crédito", text: "em até 3x sem juros" },
    pixInfo: "Ao finalizar, você recebe o QR Code e o código Pix copia e cola. O pagamento é aprovado na hora e seu pedido já entra em separação.",
    number: { label: "Número do cartão", placeholder: "0000 0000 0000 0000" },
    holder: { label: "Nome impresso no cartão", placeholder: "Como está no cartão" },
    expiry: { label: "Validade", placeholder: "MM/AA" },
    cvv: { label: "CVV", placeholder: "123" },
    installments: "Parcelas",
    installment: (n: number, value: string) => `${n}x de ${value} sem juros`,
    cardName: "SEU NOME",
    cardHolder: "Titular",
    finish: "Finalizar pedido",
  },
  summary: {
    title: "Resumo do pedido",
    coupon: "Cupom de desconto",
    apply: "Aplicar",
    couponSoon: "Cupons entram na próxima fase.",
    subtotal: "Subtotal",
    shipping: "Entrega",
    free: "Grátis",
    pix: "Desconto Pix (5%)",
    total: "Total",
    installments: (n: number, value: string) => `em até ${n}x de ${value} sem juros`,
    seal: "Ambiente seguro. Seus dados são protegidos e usados apenas para entregar seu pedido.",
  },
  empty: { title: "Seu carrinho está vazio", text: "Escolha seus suplementos para ver o checkout.", button: "Ver a loja" },
  processing: { title: "Processando pedido…", text: "Não feche esta página" },
};

export const confirmation = {
  title: "Pedido",
  highlight: "confirmado!",
  lead: (name: string, payment: "pix" | "card") =>
    `Valeu, ${name}! Recebemos seu pedido. ${payment === "pix" ? "Pague com Pix para aprovação imediata" : "Seu pagamento está sendo aprovado"} e enviamos a confirmação para o seu WhatsApp.`,
  fallbackName: "Cliente",
  number: "Nº do pedido",
  demo: "Demonstração: este número é fictício. Nenhum pedido foi enviado e nada foi cobrado.",
  timeline: {
    received: { title: "Pedido recebido", text: "Agora mesmo" },
    pix: { title: "Aguardando pagamento Pix", text: "Aprovação na hora após o pagamento" },
    card: { title: "Aprovando pagamento", text: "Cartão em análise" },
    picking: { title: "Separação", text: "Conferimos e embalamos seus produtos" },
    shipping: { title: "Saiu para entrega", text: "Você acompanha tudo pelo WhatsApp" },
    pickup: { title: "Pronto para retirada", text: "Avisamos pelo WhatsApp" },
  },
  track: "Acompanhar no WhatsApp",
  back: "Voltar à loja",
  pix: {
    title: "Pague com Pix",
    expires: "Expira em",
    qrAlt: "QR Code ilustrativo, sem validade",
    discount: "com 5% de desconto no Pix",
    code: "PIX-DE-DEMONSTRACAO-SEM-VALIDADE",
    codeLabel: "Código Pix copia e cola",
    copy: "Copiar",
    copied: "Código de demonstração copiado",
  },
  cardTotal: "Total no cartão",
  none: { title: "Nenhum pedido por aqui", text: "Finalize uma compra de demonstração para ver esta tela.", button: "Ver a loja" },
};

export const notFound = { title: "Ops, nada aqui", text: "Essa página ou produto não existe.", button: "Ver a loja" };
