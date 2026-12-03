"use client";

import { useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bestSellerIds, bestSellerTabs } from "@/data/products";
import { home } from "@/data/store";
import { getProducts } from "@/lib/catalog";

const arrow = "grid size-12 place-items-center rounded-xl border-[1.5px] border-line2 transition-colors hover:border-brand hover:bg-brand hover:text-ink";

export function BestSellers() {
  const copy = home.bestSellers;
  const [tab, setTab] = useState(0);
  const track = useRef<HTMLUListElement>(null);
  const category = bestSellerTabs[tab].category;
  const list = getProducts(bestSellerIds).filter((p) => !category || p.category === category);

  const scroll = (direction: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const select = (i: number) => {
    setTab(i);
    track.current?.scrollTo({ left: 0 });
  };

  return (
    <section className="container-page pb-14 md:pb-[90px]">
      <SectionHeading
        kicker={copy.kicker}
        title={copy.title}
        highlight={copy.highlight}
        action={
          <div className="hidden gap-2.5 md:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label={copy.prev} className={arrow}><Icon name="arrow" className="size-5 rotate-180" /></button>
            <button type="button" onClick={() => scroll(1)} aria-label={copy.next} className={arrow}><Icon name="arrow" /></button>
          </div>
        }
      />
      <div role="group" aria-label={copy.tabs} className="no-scrollbar mb-4 flex gap-2 overflow-x-auto p-1">
        {bestSellerTabs.map((t, i) => (
          <button key={t.label} type="button" aria-pressed={i === tab} onClick={() => select(i)} className={`label-caps h-10 shrink-0 rounded-[10px] border-[1.5px] px-[18px] text-[15px] transition-colors ${i === tab ? "border-brand bg-brand text-ink" : "border-line2 text-[#cfdcd3] hover:border-brand"}`}>{t.label}</button>
        ))}
      </div>
      <ul ref={track} className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc(50%-6px)] grid-flow-col gap-3 overflow-x-auto px-0.5 pb-6 pt-2 md:auto-cols-[calc((100%-36px)/3)] md:gap-[18px] lg:auto-cols-[calc((100%-54px)/4)] xl:auto-cols-[calc((100%-72px)/5)]">
        {list.map((p, i) => (
          <li key={`${tab}-${p.id}`} className="flex snap-start"><ProductCard product={p} delay={Math.min(i, 6) * 60} className="w-full" /></li>
        ))}
      </ul>
    </section>
  );
}
