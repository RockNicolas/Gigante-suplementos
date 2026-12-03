import { combo } from "@/data/products";
import { getProduct } from "./catalog";
import { comboFullPrice, currentPrice, pixPrice } from "./pricing";

export interface CartItem {
  id: string;
  flavor: string | null;
  quantity: number;
}

export function parseCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (i): i is CartItem => Boolean(i) && typeof i.id === "string" && Boolean(getProduct(i.id)) && Number.isInteger(i.quantity) && i.quantity > 0,
  );
}

export function cartTotals(items: CartItem[]) {
  let subtotal = 0;
  let count = 0;
  for (const item of items) {
    const product = getProduct(item.id);
    if (!product) continue;
    subtotal += currentPrice(product) * item.quantity;
    count += item.quantity;
  }
  const combos = Math.min(...combo.productIds.map((id) => items.filter((i) => i.id === id).reduce((s, i) => s + i.quantity, 0)));
  const comboDiscount = combos * comboFullPrice * combo.discount;
  const total = subtotal - comboDiscount;
  return { count, subtotal, comboDiscount, total, pixTotal: pixPrice(total) };
}
