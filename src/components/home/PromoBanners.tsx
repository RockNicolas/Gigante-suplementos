"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { useCart } from "@/context/CartContext";
import { combo } from "@/data/products";
import { home } from "@/data/store";
import { getProducts, productHref, productImage } from "@/lib/catalog";
import { brl, comboFullPrice, comboPrice } from "@/lib/pricing";

export function PromoBanners() {
  const { add, open, notify } = useCart();
  const items = getProducts(combo.productIds);

  const addCombo = () => {
    items.forEach((p) => add(p.id, { openDrawer: false, silent: true }));
    notify(home.combo.added, items.map((p) => p.brand).join(" + "), items[0]?.id);
    open();
  };

  return (
    <section className="container-page grid gap-[18px] pb-14 lg:grid-cols-[1.25fr_1fr] md:pb-[90px]">
      <Reveal className="relative overflow-hidden rounded-3xl border border-fire/35 bg-[radial-gradient(500px_300px_at_85%_30%,rgb(255_110_40/0.3),transparent_60%),linear-gradient(135deg,#1a0c06,#0b0705)] p-6 md:p-9">
        <span aria-hidden="true" className="display pointer-events-none absolute -bottom-8 -right-5 text-[220px] opacity-10">{home.combo.emoji}</span>
        <span className="label-caps text-[15px] tracking-[0.2em] text-[#ff9a5c]">{home.combo.kicker}</span>
        <h2 className="display mb-2.5 mt-3 text-[46px] md:text-[64px]">{home.combo.title} <span className="text-fire">{home.combo.highlight}</span> {home.combo.emoji}</h2>
        <p className="max-w-[360px] text-[15px] text-[#e4c9bd]">{home.combo.text}</p>
        <ul className="my-6 flex items-center gap-2">
          {items.map((p, i) => (
            <li key={p.id} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="display text-2xl text-[#ff9a5c]">+</span>}
              <Link href={productHref(p.id)} className="relative block aspect-square w-[min(23vw,96px)] overflow-hidden rounded-[14px] border border-white/12 transition-transform hover:-translate-y-1">
                <Image src={productImage(p.id)} alt={p.name} fill sizes="96px" className="object-cover" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative flex flex-wrap items-center gap-x-6 gap-y-3">
          <p><s className="block text-[#b08f80]">{brl(comboFullPrice)}</s><b className="display text-[42px]">{brl(comboPrice)}</b></p>
          <button type="button" onClick={addCombo} className="btn bg-fire text-[#1a0700] hover:-translate-y-0.5"><Icon name="cart" /> {home.combo.button}</button>
        </div>
      </Reveal>

      <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-linear-135 from-brand to-[#2fb53e] p-6 text-ink md:p-9">
        <Icon name="truck" className="absolute right-4 top-6 size-28 animate-drive md:size-44" />
        <div className="relative pt-24 md:pt-0">
          <h2 className="display text-[46px] leading-[0.88] md:text-[64px]">{home.delivery.title.map((line) => <span key={line} className="block">{line}</span>)}</h2>
          <p className="mt-3 max-w-[340px] text-base font-semibold leading-snug">{home.delivery.text}</p>
        </div>
        <Link href="/loja" className="btn mt-6 self-start bg-ink text-brand hover:-translate-y-0.5">{home.delivery.button}</Link>
      </Reveal>
    </section>
  );
}
