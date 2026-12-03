"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { useDialog } from "@/components/ui/useDialog";
import { Veil } from "@/components/ui/Veil";
import { objectives } from "@/data/products";
import { nav, shop } from "@/data/store";
import { applyFilters, filtersToQuery, parseFilters, priceBounds, type Filters, type SortId } from "@/lib/catalog";
import { brl } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import { FilterPanel } from "./FilterPanel";

const EMPTY: Partial<Filters> = { categories: [], brands: [], objective: null, min: priceBounds.min, max: priceBounds.max, onlyOffers: false, query: "" };

/** Os filtros vivem na URL: dá para compartilhar o link e o botão voltar funciona. */
export function ShopFromUrl() {
  return <ShopView query={useSearchParams().toString()} />;
}

function heading(f: Filters): { before?: string; highlight: string; crumb: string } {
  if (f.query) return { before: shop.searchTitle, highlight: `“${f.query}”`, crumb: shop.crumbSearch };
  if (f.categories.length === 1) return { highlight: f.categories[0], crumb: f.categories[0] };
  const objective = objectives.find((o) => o.id === f.objective);
  if (objective) return { highlight: objective.label, crumb: objective.label };
  if (f.onlyOffers) return { before: shop.offersTitle, highlight: shop.offersHighlight, crumb: shop.crumbOffers };
  return { before: shop.title, highlight: shop.titleHighlight, crumb: shop.crumbShop };
}

function activeChips(f: Filters): { label: string; patch: Partial<Filters> }[] {
  const objective = objectives.find((o) => o.id === f.objective);
  return [
    ...f.categories.map((c) => ({ label: c, patch: { categories: f.categories.filter((x) => x !== c) } })),
    ...f.brands.map((b) => ({ label: b, patch: { brands: f.brands.filter((x) => x !== b) } })),
    ...(objective ? [{ label: objective.label, patch: { objective: null } }] : []),
    ...(f.onlyOffers ? [{ label: shop.offersChip, patch: { onlyOffers: false } }] : []),
    ...(f.query ? [{ label: `“${f.query}”`, patch: { query: "" } }] : []),
    ...(f.min > priceBounds.min || f.max < priceBounds.max ? [{ label: `${brl(f.min)} – ${brl(f.max)}`, patch: { min: priceBounds.min, max: priceBounds.max } }] : []),
  ];
}

export function ShopView({ query }: { query: string }) {
  const filters = parseFilters(new URLSearchParams(query));
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheet = useDialog<HTMLDivElement>(sheetOpen, () => setSheetOpen(false));
  const list = applyFilters(filters);
  const title = heading(filters);
  const chips = activeChips(filters);

  const update = (patch: Partial<Filters>) => {
    const next = filtersToQuery({ ...filters, ...patch });
    window.history.replaceState(null, "", next ? `/loja?${next}` : "/loja");
  };
  const clear = () => update(EMPTY);

  return (
    <>
      <section className="container-page pt-6 md:pt-8">
        <nav aria-label={shop.crumbShop} className="flex gap-2 text-[13px] font-semibold text-muted">
          <Link href="/" className="hover:text-brand">{shop.crumbHome}</Link><span>/</span><span>{title.crumb}</span>
        </nav>
        <h1 className="display mb-5 mt-4 text-[clamp(50px,6.5vw,100px)] leading-[0.88]">
          {title.before} <span className="text-gradient break-words">{title.highlight}</span>
          <small className="mt-2 block font-sans text-lg font-semibold normal-case not-italic leading-none text-muted md:ml-3 md:mt-0 md:inline-block md:align-middle">{shop.count(list.length)}</small>
        </h1>
        <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0">
          {[{ id: null, label: shop.allObjectives, icon: "box" as const }, ...objectives].map((o) => {
            const on = filters.objective === o.id;
            return (
              <button key={o.label} type="button" aria-pressed={on} onClick={() => update({ objective: o.id })} className={`label-caps flex h-12 shrink-0 items-center gap-2.5 rounded-xl border-[1.5px] pl-2 pr-[18px] text-[17px] tracking-[0.04em] transition-colors ${on ? "border-brand bg-brand text-ink" : "border-line2 bg-card hover:border-brand"}`}>
                <span className={`grid size-[34px] place-items-center rounded-[9px] text-brand ${on ? "bg-ink" : "bg-brand/12"}`}><Icon name={o.icon} className="size-[19px]" /></span>
                {o.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="sticky top-[126px] z-40 mt-5 border-y border-line bg-bg/95 backdrop-blur-md lg:top-[123px]">
        <div className="container-page flex h-[62px] items-center gap-3.5 lg:h-[70px]">
          <button type="button" onClick={() => setSheetOpen(true)} aria-expanded={sheetOpen} className="label-caps flex h-[46px] items-center gap-2 rounded-[11px] border-[1.5px] border-line2 px-4 text-base lg:hidden">
            <Icon name="sliders" /> {shop.filters}
            {chips.length > 0 && <span className="min-w-[22px] rounded-full bg-brand text-center font-sans text-xs not-italic leading-[22px] text-ink">{chips.length}</span>}
          </button>
          <p aria-live="polite" className="hidden text-muted sm:block"><b className="text-fg">{list.length}</b> {shop.found(list.length)}</p>
          <label className="ml-auto flex h-[46px] min-w-0 items-center gap-1.5 rounded-[11px] border-[1.5px] border-line2 pl-3.5 text-sm text-muted focus-within:border-brand">
            <span className="max-[430px]:sr-only">{shop.sort}:</span>
            <select value={filters.sort} onChange={(e) => update({ sort: e.target.value as SortId })} className="h-full min-w-0 rounded-[11px] bg-bg pr-2 font-semibold text-fg outline-none">
              {shop.sortOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="container-page grid items-start gap-8 pt-5 lg:grid-cols-[250px_1fr] lg:pt-7">
        <aside aria-label={shop.filters} className="no-scrollbar sticky top-[210px] hidden max-h-[calc(100vh-226px)] overflow-y-auto px-1 pb-4 lg:block">
          <FilterPanel filters={filters} onChange={update} />
          {chips.length > 0 && <button type="button" onClick={clear} className="mt-5 text-[13px] font-bold text-brand underline">{shop.clear}</button>}
        </aside>

        <div className="min-w-0">
          {chips.length > 0 && (
            <ul className="mb-5 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip.label}>
                  <button type="button" onClick={() => update(chip.patch)} aria-label={shop.removeFilter(chip.label)} className="inline-flex h-8 animate-pop items-center gap-1.5 rounded-lg border border-brand/35 bg-brand/12 pl-3 pr-2 text-[13px] font-semibold text-[#d7f5dc]">
                    {chip.label} <Icon name="x" className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {list.length > 0 ? (
            <ul key={query} className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-[18px] xl:grid-cols-4">
              {list.map((p, i) => (
                <li key={p.id} className="flex min-w-0"><ProductCard product={p} delay={Math.min(i, 8) * 45} className="w-full" /></li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[20px] border-[1.5px] border-dashed border-line2 px-5 py-16 text-center text-muted">
              <h2 className="display mb-2.5 text-4xl text-fg">{shop.empty.title}</h2>
              <p className="mx-auto max-w-md">{shop.empty.text}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clear} className="btn btn-primary">{shop.clear}</button>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Icon name="wa" /> {shop.empty.whatsapp}</a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:hidden">
        <Veil open={sheetOpen} onClick={() => setSheetOpen(false)} />
        <div ref={sheet} role="dialog" aria-modal="true" aria-label={shop.filters} inert={!sheetOpen} className={`fixed inset-x-0 bottom-0 z-90 flex max-h-[85dvh] flex-col rounded-t-[22px] border-t border-line2 bg-bg2 duration-500 ease-out-soft ${sheetOpen ? "visible transition-[translate]" : "invisible translate-y-full transition-[translate,visibility]"}`}>
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="display text-[28px]">{shop.filters}</h2>
            <button type="button" onClick={() => setSheetOpen(false)} aria-label={nav.close} className="grid size-[42px] place-items-center rounded-[11px] border border-line2"><Icon name="x" /></button>
          </div>
          <div className="overflow-y-auto p-5"><FilterPanel filters={filters} onChange={update} /></div>
          <div className="flex gap-2.5 border-t border-line px-5 pb-5 pt-3">
            <button type="button" onClick={clear} className="btn btn-outline px-5">{shop.clearShort}</button>
            <button type="button" onClick={() => setSheetOpen(false)} className="btn btn-primary flex-1 px-3">{shop.see(list.length)}</button>
          </div>
        </div>
      </div>
    </>
  );
}
