"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { cart, checkout, store } from "@/data/store";
import { getProduct, productImage } from "@/lib/catalog";
import type { PaymentMethod } from "@/lib/order";
import { brl, currentPrice, installmentValue } from "@/lib/pricing";

export function OrderSummary({ payment }: { payment: PaymentMethod }) {
  const { items, totals } = useCart();
  const [couponSent, setCouponSent] = useState(false);
  const copy = checkout.summary;
  const pix = payment === "pix";

  // TODO: integrar — validar o cupom na API.
  const applyCoupon = (e: FormEvent) => {
    e.preventDefault();
    setCouponSent(true);
  };

  return (
    <aside className="rounded-[20px] border border-line2 bg-card p-4 md:p-[22px] lg:sticky lg:top-6">
      <h2 className="display mb-3 text-[26px]">{copy.title}</h2>
      <ul className="max-h-[340px] overflow-y-auto pt-1.5">
        {items.map((item) => {
          const p = getProduct(item.id);
          if (!p) return null;
          return (
            <li key={`${item.id}-${item.flavor}`} className="flex items-center gap-3 border-b border-line py-2.5">
              <span className="relative shrink-0">
                <Image src={productImage(p.id)} alt="" width={58} height={58} className="rounded-[10px]" />
                <i className="absolute -right-1.5 -top-1.5 min-w-5 rounded-full bg-brand text-center text-[11px] font-bold not-italic leading-5 text-ink">{item.quantity}</i>
              </span>
              <span className="min-w-0 flex-1">
                <b className="block text-[13.5px] font-semibold leading-tight">{p.name}</b>
                <small className="text-xs text-muted">{item.flavor ? `${cart.flavor}: ${item.flavor}` : p.brand}</small>
              </span>
              <em className="display text-lg">{brl(currentPrice(p) * item.quantity)}</em>
            </li>
          );
        })}
      </ul>
      <form onSubmit={applyCoupon} className="mt-4 flex gap-2">
        <input aria-label={copy.coupon} placeholder={copy.coupon} onChange={() => setCouponSent(false)} className="field h-11 min-w-0 flex-1" />
        <button type="submit" className="h-11 rounded-[10px] border-[1.5px] border-line2 px-4 text-[13px] font-bold hover:border-brand">{copy.apply}</button>
      </form>
      <p aria-live="polite" className="mt-1.5 min-h-5 text-xs text-gold">{couponSent && copy.couponSoon}</p>
      <dl className="mt-1 grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 text-sm text-muted">
        <dt>{copy.subtotal}</dt><dd className="text-right font-semibold text-fg">{brl(totals.subtotal)}</dd>
        {totals.comboDiscount > 0 && (<><dt>{cart.comboDiscount}</dt><dd className="text-right font-semibold text-fire">− {brl(totals.comboDiscount)}</dd></>)}
        <dt>{copy.shipping}</dt><dd className="text-right font-semibold text-brand">{copy.free}</dd>
        {pix && (<><dt className="text-brand">{copy.pix}</dt><dd className="text-right font-semibold text-brand">− {brl(totals.total - totals.pixTotal)}</dd></>)}
        <dt className="mt-2 text-fg">{copy.total}</dt><dd className="display mt-2 text-right text-[40px] text-fg">{brl(pix ? totals.pixTotal : totals.total)}</dd>
      </dl>
      {!pix && <p className="text-right text-sm text-muted">{copy.installments(store.payment.installments, brl(installmentValue(totals.total)))}</p>}
      <p className="mt-4 flex items-center gap-2.5 rounded-xl bg-bg p-3 text-[12.5px] text-muted"><Icon name="shield" className="size-[26px] text-brand" />{copy.seal}</p>
    </aside>
  );
}
