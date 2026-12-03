import type { Product } from "@/data/products";
import { card } from "@/data/store";
import { discountPercent } from "@/lib/pricing";

const base = "label-caps inline-flex h-6 items-center rounded-md px-2.5 text-xs";

export function ProductTags({ product }: { product: Product }) {
  const off = discountPercent(product);
  return (
    <>
      {product.soldOut && <span className={`${base} bg-danger text-ink`}>{card.soldOut}</span>}
      {off > 0 && <span className={`${base} bg-danger text-ink`}>-{off}%</span>}
      {product.tag && <span className={`${base} ${product.tag === "Mais vendido" ? "bg-brand text-ink" : "border border-gold bg-black text-gold"}`}>{product.tag}</span>}
    </>
  );
}
