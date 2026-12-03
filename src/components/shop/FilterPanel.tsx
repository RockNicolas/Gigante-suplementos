"use client";

import { useId } from "react";
import { categories, objectives, products, type CategoryName } from "@/data/products";
import { shop } from "@/data/store";
import { brandNames, countByCategory, countByObjective, type Filters } from "@/lib/catalog";
import { PriceRange } from "./PriceRange";

const group = "mb-5 border-b border-line pb-5";
const legend = "label-caps mb-3 text-base tracking-[0.12em]";
const row = "flex cursor-pointer select-none items-center gap-3 py-1.5 text-[14.5px] text-[#cad7ce]";
const control = "size-[18px] shrink-0 accent-brand";
const count = "ml-auto text-[12.5px] text-faint";

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

export function FilterPanel({ filters, onChange }: { filters: Filters; onChange: (patch: Partial<Filters>) => void }) {
  const objectiveName = useId();
  return (
    <div>
      <fieldset className={group}>
        <legend className={legend}>{shop.category}</legend>
        {categories.map((c) => (
          <label key={c.name} className={row}>
            <input type="checkbox" className={control} checked={filters.categories.includes(c.name)} onChange={() => onChange({ categories: toggle<CategoryName>(filters.categories, c.name) })} />
            {c.name}<span className={count}>{countByCategory(c.name)}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className={group}>
        <legend className={legend}>{shop.objective}</legend>
        <label className={row}>
          <input type="radio" name={objectiveName} className={control} checked={!filters.objective} onChange={() => onChange({ objective: null })} />
          {shop.allObjectives}<span className={count}>{products.length}</span>
        </label>
        {objectives.map((o) => (
          <label key={o.id} className={row}>
            <input type="radio" name={objectiveName} className={control} checked={filters.objective === o.id} onChange={() => onChange({ objective: o.id })} />
            {o.label}<span className={count}>{countByObjective(o.id)}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className={group}>
        <legend className={legend}>{shop.price}</legend>
        <PriceRange min={filters.min} max={filters.max} onCommit={(min, max) => onChange({ min, max })} />
      </fieldset>

      <fieldset className={group}>
        <legend className={legend}>{shop.brand}</legend>
        {brandNames.map((b) => (
          <label key={b} className={row}>
            <input type="checkbox" className={control} checked={filters.brands.includes(b)} onChange={() => onChange({ brands: toggle(filters.brands, b) })} />
            {b}<span className={count}>{products.filter((p) => p.brand === b).length}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className={legend}>{shop.highlights}</legend>
        <label className={`${row} justify-between`}>
          {shop.onlyOffers}
          <input type="checkbox" role="switch" className="peer sr-only" checked={filters.onlyOffers} onChange={(e) => onChange({ onlyOffers: e.target.checked })} />
          <span aria-hidden="true" className="relative h-6 w-[42px] rounded-full bg-line2 transition-colors after:absolute after:left-[3px] after:top-[3px] after:size-[18px] after:rounded-full after:bg-white after:transition-transform peer-checked:bg-brand peer-checked:after:translate-x-[18px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime" />
        </label>
      </fieldset>
    </div>
  );
}
