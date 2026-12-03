"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { card, store } from "@/data/store";
import { productHref, productImage } from "@/lib/catalog";
import { brl, currentPrice, installmentValue, pixPrice } from "@/lib/pricing";
import { ProductTags } from "./ProductTags";

export function ProductCard({ product, className = "", delay }: { product: Product; className?: string; delay?: number }) {
  const { add } = useCart();
  const [favorite, setFavorite] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const price = currentPrice(product);

  const buy = () => {
    add(product.id);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article style={delay === undefined ? undefined : { animationDelay: `${delay}ms` }} className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-line bg-card transition duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-brand/55 hover:shadow-[0_30px_60px_-30px_rgb(63_224_79/0.45)] ${delay === undefined ? "" : "animate-card"} ${className}`}>
      <div className="relative aspect-square overflow-hidden bg-photo">
        <Link href={productHref(product.id)} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <Image src={productImage(product.id)} alt={product.name} fill sizes="(min-width: 1280px) 260px, (min-width: 768px) 33vw, 50vw" className={`object-cover transition-transform duration-700 ease-out-soft group-hover:scale-107 ${product.soldOut ? "grayscale" : ""}`} />
          <span className="absolute inset-x-2.5 bottom-2.5 hidden h-10 translate-y-16 items-center justify-center gap-2 rounded-[10px] bg-bg/85 text-[13px] font-bold backdrop-blur-sm transition-transform duration-500 ease-out-soft group-hover:translate-y-0 md:flex">
            <Icon name="eye" className="size-[18px]" /> {card.details}
          </span>
        </Link>
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          <ProductTags product={product} />
        </div>
        <button type="button" onClick={() => setFavorite((f) => !f)} aria-pressed={favorite} aria-label={card.favorite(product.name)} className={`absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-full bg-black/65 transition hover:scale-110 ${favorite ? "text-danger [&_path]:fill-current" : "text-white hover:text-brand"}`}>
          <Icon name="heart" className="size-[18px]" />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-2.5 pb-3 pt-2.5 md:px-4 md:pb-4 md:pt-3.5">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">{product.brand}</span>
        <h3 className="mb-2.5 mt-2 line-clamp-2 min-h-[2.6em] text-[13.5px] font-semibold leading-[1.3] md:text-[15px]">
          <Link href={productHref(product.id)} className="hover:text-brand">{product.name}</Link>
        </h3>
        <div className="mt-auto">
          {product.salePrice ? <s className="block text-[13px] text-faint"><span className="sr-only">{card.from} </span>{brl(product.price)}</s> : <span className="block text-[13px]" aria-hidden="true">&nbsp;</span>}
          <span className="display my-1 block text-2xl md:text-3xl">{brl(price)}</span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-brand md:text-[13px]"><Icon name="pix" className="size-[15px]" />{card.pix(brl(pixPrice(price)))}</span>
          <span className="mt-1 hidden text-[12.5px] text-muted md:block">{card.installments(store.payment.installments, brl(installmentValue(price)))}</span>
        </div>
        <button type="button" onClick={buy} disabled={product.soldOut} className={`label-caps mt-3 flex h-[42px] items-center justify-center gap-2 rounded-[11px] text-sm transition active:scale-97 disabled:bg-danger/15 disabled:text-danger md:mt-3.5 md:h-[46px] md:text-base ${added ? "bg-white text-ink" : "bg-brand text-ink hover:bg-lime"}`}>
          {product.soldOut ? card.soldOut : (<><Icon name={added ? "check" : "cart"} className="size-[19px]" />{added ? card.added : card.add}</>)}
        </button>
      </div>
    </article>
  );
}
