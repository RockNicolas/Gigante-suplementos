"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Product } from "@/data/products";
import { productPage } from "@/data/store";
import { productImage } from "@/lib/catalog";
import { ProductTags } from "./ProductTags";

/** A loja tem uma foto por produto: as miniaturas são recortes dela. */
const views = [
  { origin: "50% 50%", scale: 1 },
  { origin: "30% 45%", scale: 1.9 },
  { origin: "72% 55%", scale: 1.9 },
];

export function ProductGallery({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  const [pointer, setPointer] = useState<string | null>(null);
  const src = productImage(product.id);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setPointer(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="min-w-0 lg:sticky lg:top-[150px]">
      <div onPointerMove={onMove} onPointerLeave={() => setPointer(null)} className="relative aspect-square cursor-zoom-in overflow-hidden rounded-3xl border border-line2 bg-photo">
        <Image src={src} alt={product.name} fill sizes="(min-width: 1024px) 50vw, 100vw" loading="eager" fetchPriority="high" className="object-cover transition-transform duration-500 ease-out-soft" style={{ transformOrigin: pointer ?? views[view].origin, transform: `scale(${pointer ? 2 : views[view].scale})` }} />
        <div className="pointer-events-none absolute left-4 top-4 flex gap-2"><ProductTags product={product} /></div>
        <span className={`pointer-events-none absolute bottom-3.5 right-3.5 hidden h-[34px] items-center gap-1.5 rounded-[9px] bg-black/65 px-3 text-[12.5px] font-semibold transition-opacity lg:flex ${pointer ? "opacity-0" : ""}`}>
          <Icon name="zoom" className="size-[15px]" /> {productPage.zoom}
        </span>
      </div>
      <div className="mt-3 flex gap-2.5">
        {views.map((v, i) => (
          <button key={v.origin} type="button" onClick={() => setView(i)} aria-label={productPage.view(i + 1)} aria-pressed={i === view} className={`relative size-[76px] overflow-hidden rounded-[14px] border-2 bg-photo transition md:size-[84px] ${i === view ? "border-brand" : "border-transparent opacity-60 hover:opacity-100"}`}>
            <Image src={src} alt="" fill sizes="160px" className="object-cover" style={{ transformOrigin: v.origin, transform: `scale(${v.scale})` }} />
          </button>
        ))}
      </div>
    </div>
  );
}
