import { bestSellerIds, categories, objectives, products, type CategoryName, type ObjectiveId, type Product } from "@/data/products";
import { currentPrice, discountPercent } from "./pricing";

const byId = new Map(products.map((p) => [p.id, p]));

export const getProduct = (id: string) => byId.get(id);
export const getProducts = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);
export const productImage = (id: string) => `/img/p/${id}.jpg`;
export const productHref = (id: string) => `/produto/${id}`;
export const categoryHref = (name: CategoryName) => `/loja?${new URLSearchParams({ cat: name })}`;
export const countByCategory = (name: CategoryName) => products.filter((p) => p.category === name).length;
export const countByObjective = (id: ObjectiveId) => products.filter((p) => p.objectives.includes(id)).length;
export const brandNames = [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b, "pt-BR"));

export const priceBounds = {
  min: Math.floor(Math.min(...products.map(currentPrice)) / 5) * 5,
  max: Math.ceil(Math.max(...products.map(currentPrice)) / 5) * 5,
  step: 5,
};

export const offerProducts = products.filter((p) => p.salePrice).sort((a, b) => discountPercent(b) - discountPercent(a));

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

export function searchProducts(query: string): Product[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((p) => {
    const haystack = normalize(`${p.name} ${p.brand} ${p.category}`);
    return words.every((w) => haystack.includes(w));
  });
}

export type SortId = "rel" | "asc" | "desc" | "off" | "az";

export interface Filters {
  categories: CategoryName[];
  brands: string[];
  objective: ObjectiveId | null;
  min: number;
  max: number;
  onlyOffers: boolean;
  query: string;
  sort: SortId;
}

const SORTS: SortId[] = ["rel", "asc", "desc", "off", "az"];

/** URL → filtros. Parâmetros: cat, marca, obj, min, max, oferta, q, ord. */
export function parseFilters(params: URLSearchParams): Filters {
  const num = (key: string, fallback: number) => {
    const n = Number(params.get(key) ?? NaN);
    return Number.isFinite(n) ? Math.min(priceBounds.max, Math.max(priceBounds.min, n)) : fallback;
  };
  const sort = params.get("ord") as SortId;
  return {
    categories: params.getAll("cat").filter((c): c is CategoryName => categories.some((x) => x.name === c)),
    brands: params.getAll("marca").filter((b) => brandNames.includes(b)),
    objective: objectives.find((o) => o.id === params.get("obj"))?.id ?? null,
    min: num("min", priceBounds.min),
    max: num("max", priceBounds.max),
    onlyOffers: params.get("oferta") === "1",
    query: params.get("q")?.trim() ?? "",
    sort: SORTS.includes(sort) ? sort : "rel",
  };
}

export function filtersToQuery(f: Filters): string {
  const params = new URLSearchParams();
  f.categories.forEach((c) => params.append("cat", c));
  f.brands.forEach((b) => params.append("marca", b));
  if (f.objective) params.set("obj", f.objective);
  if (f.min > priceBounds.min) params.set("min", String(f.min));
  if (f.max < priceBounds.max) params.set("max", String(f.max));
  if (f.onlyOffers) params.set("oferta", "1");
  if (f.query) params.set("q", f.query);
  if (f.sort !== "rel") params.set("ord", f.sort);
  return params.toString();
}

const rank = (p: Product) => {
  const i = bestSellerIds.indexOf(p.id);
  return i < 0 ? bestSellerIds.length : i;
};

const comparators: Record<SortId, (a: Product, b: Product) => number> = {
  rel: (a, b) => rank(a) - rank(b),
  asc: (a, b) => currentPrice(a) - currentPrice(b),
  desc: (a, b) => currentPrice(b) - currentPrice(a),
  off: (a, b) => discountPercent(b) - discountPercent(a),
  az: (a, b) => a.name.localeCompare(b.name, "pt-BR"),
};

export function applyFilters(f: Filters): Product[] {
  const base = f.query ? searchProducts(f.query) : products;
  return base
    .filter(
      (p) =>
        (!f.categories.length || f.categories.includes(p.category)) &&
        (!f.brands.length || f.brands.includes(p.brand)) &&
        (!f.objective || p.objectives.includes(f.objective)) &&
        currentPrice(p) >= f.min &&
        currentPrice(p) <= f.max &&
        (!f.onlyOffers || Boolean(p.salePrice)),
    )
    .sort(comparators[f.sort]);
}

export function relatedProducts(product: Product, count = 4): Product[] {
  const score = (p: Product) =>
    p.objectives.filter((o) => product.objectives.includes(o)).length + (p.category === product.category ? 0.5 : 0);
  return products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => score(b) - score(a) || rank(a) - rank(b))
    .slice(0, count);
}
