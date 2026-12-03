"use client";

import { useState } from "react";
import { shop } from "@/data/store";
import { priceBounds } from "@/lib/catalog";
import { brl } from "@/lib/pricing";

const GAP = 20;

export function PriceRange({ min, max, onCommit }: { min: number; max: number; onCommit: (min: number, max: number) => void }) {
  // Enquanto arrasta, só o controle muda; a URL é atualizada ao soltar.
  const [draft, setDraft] = useState<[number, number] | null>(null);
  const [low, high] = draft ?? [min, max];
  const percent = (v: number) => ((v - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100;

  const commit = () => {
    if (!draft) return;
    onCommit(draft[0], draft[1]);
    setDraft(null);
  };

  const inputs = [
    { value: low, label: shop.minPrice, set: (v: number) => setDraft([Math.min(v, high - GAP), high]) },
    { value: high, label: shop.maxPrice, set: (v: number) => setDraft([low, Math.max(v, low + GAP)]) },
  ];

  return (
    <div>
      <div className="relative mx-1 h-[30px]">
        <span className="absolute inset-x-0 top-[13px] h-1 rounded bg-line2" />
        <span className="absolute top-[13px] h-1 rounded bg-brand" style={{ left: `${percent(low)}%`, right: `${100 - percent(high)}%` }} />
        {inputs.map((input) => (
          <input
            key={input.label}
            type="range"
            aria-label={input.label}
            aria-valuetext={brl(input.value)}
            min={priceBounds.min}
            max={priceBounds.max}
            step={priceBounds.step}
            value={input.value}
            onChange={(e) => input.set(Number(e.target.value))}
            onPointerUp={commit}
            onKeyUp={commit}
            onBlur={commit}
            className="range-thumb absolute inset-x-0 top-1 h-[22px] w-full"
          />
        ))}
      </div>
      <p className="mt-1 flex justify-between text-[13.5px] font-bold text-[#cad7ce]"><span>{brl(low)}</span><span>{brl(high)}</span></p>
    </div>
  );
}
