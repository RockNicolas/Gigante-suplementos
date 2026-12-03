import { combo, products, type CategoryName, type Product } from "@/data/products";
import { store } from "@/data/store";

const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const brl = (value: number) => formatter.format(value);
export const currentPrice = (p: Product) => p.salePrice ?? p.price;
export const pixPrice = (value: number) => value * (1 - store.payment.pixDiscount);
export const installmentValue = (value: number) => value / store.payment.installments;
export const discountPercent = (p: Product) => (p.salePrice ? Math.round((1 - p.salePrice / p.price) * 100) : 0);

export const lowestPrice = (category: CategoryName) =>
  Math.min(...products.filter((p) => p.category === category).map(currentPrice));

const comboItems = combo.productIds.flatMap((id) => products.find((p) => p.id === id) ?? []);
export const comboFullPrice = comboItems.reduce((sum, p) => sum + currentPrice(p), 0);
export const comboPrice = comboFullPrice * (1 - combo.discount);
