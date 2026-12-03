/**
 * Catálogo da loja (demonstração).
 * Nomes e preços vieram do catálogo da loja e PRECISAM DE CONFERÊNCIA com o cliente.
 * TODO: integrar — trocar estes arrays pela API de produtos/estoque.
 */

export type CategoryName =
  | "Whey Protein"
  | "Creatina"
  | "Pré-treino"
  | "Termogênico"
  | "Hipercalórico"
  | "Saúde"
  | "Aminoácidos"
  | "Acessórios";

export type ObjectiveId = "massa" | "definicao" | "energia" | "saude";

export type ProductTag = "Mais vendido" | "Premium" | "Melhor preço" | "Creapure" | "Queridinho" | "Queima";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryName;
  objectives: ObjectiveId[];
  /** Preço cheio, em reais. */
  price: number;
  /** Preço promocional, quando houver. */
  salePrice?: number;
  flavors?: string[];
  tag?: ProductTag;
  /** Conteúdo da embalagem. */
  size: string;
  /** Marque para exibir como esgotado. */
  soldOut?: boolean;
}

export const products: Product[] = [
  { id: "dux-whey", name: "Dux 100% Whey Concentrado 900g", brand: "Dux Nutrition", category: "Whey Protein", objectives: ["massa"], price: 250, salePrice: 229.9, flavors: ["Cookies", "Chocolate", "Baunilha"], tag: "Mais vendido", size: "900g" },
  { id: "dux-isolado", name: "Dux Whey Protein Isolado 900g", brand: "Dux Nutrition", category: "Whey Protein", objectives: ["massa", "definicao"], price: 420, salePrice: 389.9, flavors: ["Cookies"], tag: "Premium", size: "900g" },
  { id: "probiotica-whey", name: "100% Pure Whey Probiótica Refil 900g", brand: "Probiótica", category: "Whey Protein", objectives: ["massa"], price: 187, flavors: ["Chocolate", "Baunilha", "Morango", "Cookies"], size: "900g" },
  { id: "integral-whey", name: "Whey 100% Pure Integralmedica Refil 900g", brand: "Integralmedica", category: "Whey Protein", objectives: ["massa"], price: 169.89, flavors: ["Coco", "Chocolate"], tag: "Melhor preço", size: "900g" },
  { id: "evorox-whey", name: "100% Whey Concentrate Evorox 900g", brand: "Evorox", category: "Whey Protein", objectives: ["massa"], price: 199.9, salePrice: 179.9, flavors: ["Chocolate", "Baunilha", "Morango"], size: "900g" },
  { id: "shark-whey", name: "100% Whey Protein Shark Pro Refil 900g", brand: "Shark Pro", category: "Whey Protein", objectives: ["massa"], price: 210, salePrice: 189.9, flavors: ["Chocolate", "Avelã", "Baunilha", "Cookies", "Leitinho", "Morango"], size: "900g" },
  { id: "dux-creatina", name: "Creatina Monohidratada Dux 300g", brand: "Dux Nutrition", category: "Creatina", objectives: ["massa", "energia"], price: 99.99, salePrice: 89.9, tag: "Mais vendido", size: "300g" },
  { id: "growth-creatina", name: "Creatina Monohidratada Growth 250g", brand: "Growth", category: "Creatina", objectives: ["massa", "energia"], price: 74.9, size: "250g" },
  { id: "max-creatina", name: "Creatina Max Titanium 300g", brand: "Max Titanium", category: "Creatina", objectives: ["massa", "energia"], price: 85, size: "300g" },
  { id: "integral-creatina", name: "Creatina Hardcore Integralmedica 300g", brand: "Integralmedica", category: "Creatina", objectives: ["massa", "energia"], price: 85, salePrice: 79.9, size: "300g" },
  { id: "blackskull-creatina", name: "Creatine Black Skull 300g", brand: "Black Skull", category: "Creatina", objectives: ["massa", "energia"], price: 69.9, tag: "Melhor preço", size: "300g" },
  { id: "darkness-creatina", name: "Creatine Darkness Creapure 200g", brand: "Darkness", category: "Creatina", objectives: ["massa", "energia"], price: 169.9, tag: "Creapure", size: "200g" },
  { id: "c4-free", name: "C4 Caffeine Free Pré-Workout 220g", brand: "New Millen", category: "Pré-treino", objectives: ["energia"], price: 99.9, flavors: ["Laranja", "Limão", "Melancia"], size: "220g" },
  { id: "diabo-verde", name: "Diabo Verde Insano Pré-Workout 150g", brand: "FTW", category: "Pré-treino", objectives: ["energia"], price: 90, flavors: ["Limão", "Cereja Ice", "Energético"], tag: "Queridinho", size: "150g" },
  { id: "insane", name: "Insane Original Pré-Treino 300g", brand: "Demons Lab", category: "Pré-treino", objectives: ["energia"], price: 156.8, salePrice: 139.9, flavors: ["Uva"], size: "300g" },
  { id: "beta-alanina", name: "Beta Alanine 100% Pure 200g", brand: "Atlhetica", category: "Pré-treino", objectives: ["energia"], price: 79.9, size: "200g" },
  { id: "thermo-crazy", name: "Diabo Verde Thermo Crazy 60 cápsulas", brand: "FTW", category: "Termogênico", objectives: ["definicao", "energia"], price: 100, tag: "Queima", size: "60 cáps" },
  { id: "dux-cafeina", name: "Cafeína 200mg Dux 90 cápsulas", brand: "Dux Nutrition", category: "Termogênico", objectives: ["definicao", "energia"], price: 94.9, size: "90 cáps" },
  { id: "mass-titanium", name: "Hipercalórico Max Titanium Zero Lactose", brand: "Max Titanium", category: "Hipercalórico", objectives: ["massa"], price: 150, salePrice: 139.9, flavors: ["Chocolate", "Morango"], size: "Pacote" },
  { id: "creamass", name: "Creamass Hipercalórico Integralmedica 3kg", brand: "Integralmedica", category: "Hipercalórico", objectives: ["massa"], price: 145, salePrice: 134.9, flavors: ["Chocolate", "Baunilha", "Cookies", "Morango"], size: "3kg" },
  { id: "dux-collagen", name: "Multi Collagen Dux 470g", brand: "Dux Nutrition", category: "Saúde", objectives: ["saude"], price: 310, salePrice: 289.9, size: "470g" },
  { id: "omegafor", name: "Omegafor Plus Vitafor 120 cápsulas", brand: "Vitafor", category: "Saúde", objectives: ["saude"], price: 227, salePrice: 204.9, size: "120 cáps" },
  { id: "magnesium", name: "Magnesium Complex União Vegetal 60 cáps", brand: "União Vegetal", category: "Saúde", objectives: ["saude"], price: 79.9, size: "60 cáps" },
  { id: "dux-glutamina", name: "Glutamina Dux 300g", brand: "Dux Nutrition", category: "Aminoácidos", objectives: ["massa", "saude"], price: 150, salePrice: 129.9, size: "300g" },
  { id: "dux-coqueteleira", name: "Coqueteleira Dux com Compartimento", brand: "Dux Nutrition", category: "Acessórios", objectives: [], price: 45, salePrice: 34.9, size: "700ml" },
];

export const categories: { name: CategoryName; imageId: string }[] = [
  { name: "Whey Protein", imageId: "dux-whey" },
  { name: "Creatina", imageId: "blackskull-creatina" },
  { name: "Pré-treino", imageId: "diabo-verde" },
  { name: "Termogênico", imageId: "thermo-crazy" },
  { name: "Hipercalórico", imageId: "mass-titanium" },
  { name: "Saúde", imageId: "omegafor" },
  { name: "Aminoácidos", imageId: "dux-glutamina" },
  { name: "Acessórios", imageId: "dux-coqueteleira" },
];

export const objectives: {
  id: ObjectiveId;
  label: string;
  icon: "dumbbell" | "fire" | "bolt" | "heart";
  imageId: string;
  description: string;
}[] = [
  { id: "massa", label: "Ganhar massa", icon: "dumbbell", imageId: "mass-titanium", description: "Whey, creatina e hipercalóricos para construir músculo." },
  { id: "definicao", label: "Definição & queima", icon: "fire", imageId: "thermo-crazy", description: "Termogênicos e isolados para secar com energia." },
  { id: "energia", label: "Energia & foco", icon: "bolt", imageId: "insane", description: "Pré-treinos para treinos insanos do início ao fim." },
  { id: "saude", label: "Saúde & bem-estar", icon: "heart", imageId: "dux-collagen", description: "Colágeno, ômega 3 e vitaminas para o dia a dia." },
];

/** Ordem usada em "Mais vendidos" e na ordenação por relevância. */
export const bestSellerIds = [
  "dux-whey", "dux-creatina", "diabo-verde", "blackskull-creatina", "probiotica-whey", "thermo-crazy",
  "insane", "integral-whey", "growth-creatina", "dux-cafeina", "shark-whey", "c4-free",
];

export const bestSellerTabs: { label: string; category: CategoryName | null }[] = [
  { label: "Todos", category: null },
  { label: "Whey", category: "Whey Protein" },
  { label: "Creatina", category: "Creatina" },
  { label: "Pré-treino", category: "Pré-treino" },
  { label: "Termogênico", category: "Termogênico" },
];

export const combo = {
  productIds: ["thermo-crazy", "dux-cafeina", "dux-isolado"],
  /** Desconto aplicado quando os três itens estão no carrinho. CONFIRMAR com a loja. */
  discount: 0.1,
};

export const upsellId = "dux-coqueteleira";

export interface CategoryCopy {
  description: string;
  benefits: string[];
  usage: string;
}

/** Textos de EXEMPLO da página de produto, por categoria. Todos exibidos com [CONFIRMAR]. */
export const categoryCopy: Record<CategoryName, CategoryCopy> = {
  "Whey Protein": {
    description: "Suplemento proteico em pó para complementar a ingestão diária de proteínas com praticidade — no pós-treino, no café da manhã ou entre as refeições.",
    benefits: ["Ajuda a completar a meta diária de proteína", "Preparo rápido na coqueteleira", "Combina com o pós-treino e lanches"],
    usage: "Misture a porção indicada no rótulo em 200–300 ml de água ou leite e agite bem na coqueteleira. Ajuste a quantidade com seu nutricionista.",
  },
  Creatina: {
    description: "Creatina monohidratada para treinos de força e alta intensidade. Sem sabor, fácil de misturar e ideal para uso diário.",
    benefits: ["Apoio a treinos de força e alta intensidade", "Fácil de misturar", "Rotina simples de uso diário"],
    usage: "Consuma a porção indicada no rótulo uma vez ao dia, todos os dias, misturada em água, suco ou no seu shake.",
  },
  "Pré-treino": {
    description: "Pré-treino para mais energia, foco e disposição nos treinos intensos.",
    benefits: ["Mais disposição para treinar", "Foco do início ao fim do treino", "Prático de preparar"],
    usage: "Consuma a porção indicada no rótulo cerca de 30 minutos antes do treino. Contém estimulantes: respeite a dose e consulte um profissional.",
  },
  Termogênico: {
    description: "Termogênico em cápsulas para energia e foco no dia a dia e nos treinos, aliado a dieta e exercícios.",
    benefits: ["Energia para a rotina e os treinos", "Cápsulas práticas de levar", "Aliado de dieta e exercícios"],
    usage: "Siga a porção do rótulo, de preferência pela manhã. Contém cafeína: evite à noite e consulte um profissional.",
  },
  Hipercalórico: {
    description: "Hipercalórico para quem precisa de calorias extras e quer ganhar peso e massa com praticidade.",
    benefits: ["Calorias extras de forma prática", "Apoio a quem busca ganhar peso", "Fácil de encaixar entre refeições"],
    usage: "Misture a porção do rótulo em leite ou água e consuma entre as refeições, conforme orientação nutricional.",
  },
  Saúde: {
    description: "Suplemento para a rotina de saúde e bem-estar, complementando a alimentação do dia a dia.",
    benefits: ["Complementa a alimentação", "Fácil de incluir na rotina", "Para o cuidado do dia a dia"],
    usage: "Siga a porção indicada no rótulo, preferencialmente junto às refeições.",
  },
  Aminoácidos: {
    description: "Aminoácido em pó para complementar a dieta e a rotina de treinos.",
    benefits: ["Complementa a dieta", "Mistura fácil em água", "Para a rotina de treinos"],
    usage: "Consuma a porção do rótulo diluída em água, conforme orientação profissional.",
  },
  Acessórios: {
    description: "Acessório para deixar sua rotina de suplementação mais prática.",
    benefits: ["Praticidade no treino e no trabalho", "Compartimento para levar a dose", "Fácil de carregar"],
    usage: "Lave antes do primeiro uso.",
  },
};
