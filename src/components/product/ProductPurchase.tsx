"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { card, productPage } from "@/data/store";

const heading = "label-caps mb-3 text-[15px] tracking-[0.12em]";

export function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [flavor, setFlavor] = useState(product.flavors?.[0] ?? null);
  const [quantity, setQuantity] = useState(1);

  const buyNow = () => {
    add(product.id, { flavor, quantity, openDrawer: false, silent: true });
    router.push("/checkout");
  };

  return (
    <div>
      {product.flavors && (
        <fieldset className="mb-5">
          <legend className={heading}>{productPage.flavor}: <span className="text-brand">{flavor}</span></legend>
          <div className="flex flex-wrap gap-2">
            {product.flavors.map((f) => (
              <button key={f} type="button" aria-pressed={f === flavor} onClick={() => setFlavor(f)} className={`h-[42px] rounded-[10px] border-[1.5px] px-4 text-sm font-semibold transition-colors ${f === flavor ? "border-brand bg-brand/12 text-brand" : "border-line2 hover:border-brand"}`}>{f}</button>
            ))}
          </div>
        </fieldset>
      )}
      <p className={heading}>{productPage.quantity}</p>
      <div className="flex gap-2.5 sm:gap-3">
        <QuantityStepper size="lg" value={quantity} onChange={setQuantity} />
        <button type="button" disabled={product.soldOut} onClick={() => add(product.id, { flavor, quantity })} className="btn btn-primary min-h-14 min-w-0 flex-1 whitespace-normal px-3 text-center max-sm:text-sm max-sm:tracking-[0.04em] disabled:opacity-40">
          <Icon name="cart" className="hidden size-5 sm:block" /> {product.soldOut ? card.soldOut : productPage.add}
        </button>
      </div>
      <button type="button" disabled={product.soldOut} onClick={buyNow} className="btn btn-outline mt-3 w-full disabled:opacity-40">{productPage.buyNow}</button>
    </div>
  );
}
