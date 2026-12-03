"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useDialog } from "@/components/ui/useDialog";
import { Veil } from "@/components/ui/Veil";
import { useCart } from "@/context/CartContext";
import { upsellId } from "@/data/products";
import { cart as copy, nav } from "@/data/store";
import { getProduct, productHref, productImage } from "@/lib/catalog";
import { brl, currentPrice } from "@/lib/pricing";

export function CartDrawer() {
  const { items, totals, isOpen, close, add, setQuantity, remove } = useCart();
  const checkoutPage = usePathname().startsWith("/checkout");
  const ref = useDialog<HTMLDivElement>(isOpen, close);
  const upsell = getProduct(upsellId);
  if (checkoutPage) return null;

  return (
    <>
      <Veil open={isOpen} onClick={close} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={copy.title} inert={!isOpen} className={`fixed inset-y-0 right-0 z-90 flex w-full flex-col border-l border-line2 bg-bg2 duration-500 ease-out-soft sm:w-[460px] ${isOpen ? "visible transition-[translate]" : "invisible translate-x-full transition-[translate,visibility]"}`}>
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <h2 className="display text-3xl">{copy.title} {totals.count > 0 && <small className="ml-1 font-sans text-sm font-semibold normal-case not-italic text-muted">({nav.items(totals.count)})</small>}</h2>
          <button type="button" onClick={close} aria-label={nav.close} className="grid size-[42px] place-items-center rounded-[11px] border border-line2 transition hover:rotate-90 hover:border-brand"><Icon name="x" /></button>
        </div>
        <p className="mx-5 mt-3.5 flex items-center gap-2.5 rounded-xl border border-brand/30 bg-brand/10 px-3.5 py-3 text-[13.5px] font-semibold text-[#cfeed4] sm:mx-6">
          <Icon name="truck" className="size-5 text-brand" />
          <span>{copy.freeShipping.before} <b>{copy.freeShipping.strong}</b> {copy.freeShipping.after}</span>
        </p>

        <div className="flex-1 overflow-y-auto px-5 pb-4 pt-1.5 sm:px-6">
          {items.length === 0 ? (
            <div className="px-2 py-16 text-center text-muted">
              <Icon name="cart" className="mx-auto mb-4 size-14 text-brand/60" />
              <p>{copy.empty[0]}<br />{copy.empty[1]}</p>
              <Link href="/loja" onClick={close} className="btn btn-primary mt-6">{nav.allShop}</Link>
            </div>
          ) : (
            <>
              <ul>
                {items.map((item, index) => {
                  const p = getProduct(item.id);
                  if (!p) return null;
                  return (
                    <li key={`${item.id}-${item.flavor}`} className="flex animate-slide-in gap-3.5 border-b border-line py-4">
                      <Link href={productHref(p.id)} onClick={close} className="shrink-0 self-start overflow-hidden rounded-xl bg-photo">
                        <Image src={productImage(p.id)} alt={p.name} width={78} height={78} />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <b className="block text-[14.5px] font-semibold leading-tight">{p.name}</b>
                        <small className="mt-0.5 block text-[12.5px] text-muted">{item.flavor ? `${copy.flavor}: ${item.flavor} · ` : ""}{p.brand}</small>
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <QuantityStepper value={item.quantity} onChange={(q) => setQuantity(index, q)} />
                            <button type="button" onClick={() => remove(index)} className="text-xs text-muted underline hover:text-danger">{copy.remove}</button>
                          </div>
                          <span className="display text-[22px]">{brl(currentPrice(p) * item.quantity)}</span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {upsell && !items.some((i) => i.id === upsell.id) && (
                <div className="mt-4 flex items-center gap-3 rounded-[14px] border border-dashed border-line2 bg-card p-3">
                  <Image src={productImage(upsell.id)} alt="" width={56} height={56} className="rounded-[10px]" />
                  <div className="flex-1">
                    <small className="block text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{copy.upsell}</small>
                    <b className="block text-[13.5px] font-semibold leading-tight">{upsell.name}</b>
                    <span className="text-[13px] font-bold text-brand">{brl(currentPrice(upsell))}</span>
                  </div>
                  <button type="button" onClick={() => add(upsell.id)} aria-label={copy.upsellAdd(upsell.name)} className="grid size-10 place-items-center rounded-[10px] bg-brand text-ink"><Icon name="plus" /></button>
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line bg-bg px-5 pb-5 pt-4 text-sm sm:px-6">
            <dl className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 text-muted">
              <dt>{copy.subtotal}</dt><dd className="text-right font-semibold text-fg">{brl(totals.subtotal)}</dd>
              {totals.comboDiscount > 0 && (<><dt>{copy.comboDiscount}</dt><dd className="text-right font-semibold text-fire">− {brl(totals.comboDiscount)}</dd></>)}
              <dt>{copy.shipping}</dt><dd className="text-right font-semibold text-brand">{copy.free}</dd>
              <dt className="mt-2 text-fg">{copy.total}</dt><dd className="display mt-2 text-right text-[32px] text-fg">{brl(totals.total)}</dd>
              <dt className="flex items-center gap-1.5 text-brand"><Icon name="pix" className="size-4" />{copy.pix}</dt><dd className="text-right font-semibold text-brand">{brl(totals.pixTotal)}</dd>
            </dl>
            <Link href="/checkout" onClick={close} className="btn btn-primary mt-3.5 w-full">{copy.checkout} <Icon name="arrow" /></Link>
            <button type="button" onClick={close} className="mt-3 w-full text-[13px] font-semibold text-muted hover:text-brand">{copy.keep}</button>
          </div>
        )}
      </div>
    </>
  );
}
