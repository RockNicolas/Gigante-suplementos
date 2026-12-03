"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { categoryCopy, type Product } from "@/data/products";
import { productPage } from "@/data/store";

const copy = productPage.tabs;
const labels = [copy.description, copy.benefits, copy.usage];

const Confirm = () => <span className="mr-2 inline-block rounded border border-gold/50 bg-gold/10 px-1.5 text-xs font-bold text-gold">{productPage.confirmTag}</span>;

export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const text = categoryCopy[product.category];
  const specs = [
    [productPage.specs.brand, product.brand],
    [productPage.specs.category, product.category],
    [productPage.specs.size, product.size],
    [productPage.specs.flavors, product.flavors?.join(", ") ?? productPage.specs.noFlavor],
  ];

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (tab + (e.key === "ArrowRight" ? 1 : labels.length - 1)) % labels.length;
    setTab(next);
    buttons.current[next]?.focus();
  };

  return (
    <section aria-label={copy.label} className="mt-8 border-t border-line pt-5">
      <div role="tablist" onKeyDown={onKeyDown} className="no-scrollbar flex gap-1.5 overflow-x-auto p-1">
        {labels.map((label, i) => (
          <button key={label} ref={(el) => { buttons.current[i] = el; }} id={`tab-${i}`} type="button" role="tab" aria-selected={i === tab} aria-controls="tab-panel" tabIndex={i === tab ? 0 : -1} onClick={() => setTab(i)} className={`label-caps h-11 shrink-0 rounded-[10px] border-[1.5px] px-3.5 text-base tracking-[0.04em] md:px-[18px] ${i === tab ? "border-line2 bg-card text-brand" : "border-transparent text-muted"}`}>{label}</button>
        ))}
      </div>
      <div key={tab} id="tab-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-4 max-w-[780px] animate-slide-in text-[15.5px] leading-relaxed text-soft">
        {tab === 0 && (
          <>
            <p><Confirm />{text.description}</p>
            <ul className="ml-5 mt-3 list-disc">{productPage.descriptionBullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <dl className="mt-5 grid grid-cols-[120px_1fr] overflow-hidden rounded-[14px] border border-line text-[14.5px] sm:grid-cols-[180px_1fr]">
              {specs.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="border-b border-line bg-card px-4 py-3 text-muted">{k}</dt>
                  <dd className="border-b border-line px-4 py-3">{v}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {tab === 1 && (
          <>
            <p><Confirm /></p>
            <ul className="ml-5 mt-2 list-disc">{text.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </>
        )}
        {tab === 2 && (
          <>
            <p><Confirm />{text.usage}</p>
            <p className="mt-3 text-[13.5px] text-muted">{productPage.usageNote}</p>
          </>
        )}
      </div>
    </section>
  );
}
