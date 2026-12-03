"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { search } from "@/data/store";
import { productHref, productImage, searchProducts } from "@/lib/catalog";
import { brl, currentPrice } from "@/lib/pricing";

export function SearchBar() {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const results = searchProducts(query).slice(0, 5);
  const visible = open && query.trim().length > 0;
  const resultsHref = `/loja?${new URLSearchParams({ q: query.trim() })}`;

  const go = (href: string) => {
    setOpen(false);
    setActive(-1);
    (document.activeElement as HTMLElement | null)?.blur();
    router.push(href);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (results[active]) go(productHref(results[active].id));
    else go(query.trim() ? resultsHref : "/loja");
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (!results.length || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    e.preventDefault();
    setOpen(true);
    setActive((i) => (e.key === "ArrowDown" ? (i + 1) % results.length : (i <= 0 ? results.length : i) - 1));
  };

  return (
    <div className="relative w-full" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <form role="search" onSubmit={submit} className="flex h-[46px] items-center rounded-xl border-[1.5px] border-line2 bg-card transition focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgb(63_224_79/0.15)] lg:h-[50px]">
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={search.placeholder}
          aria-label={search.label}
          aria-controls={listId}
          autoComplete="off"
          className="h-full min-w-0 flex-1 text-ellipsis bg-transparent px-4 outline-none placeholder:text-muted"
        />
        <button type="submit" aria-label={search.submit} className="mr-[5px] grid h-9 w-11 place-items-center rounded-[9px] bg-brand text-ink lg:h-10">
          <Icon name="search" />
        </button>
      </form>
      <div id={listId} className={`absolute inset-x-0 top-full z-10 mt-2 rounded-2xl border border-line2 bg-card p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] transition-all duration-200 ${visible ? "visible opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}>
        <p className="px-3 pb-2 pt-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{results.length ? search.heading : search.empty}</p>
        {results.map((p, i) => (
          <Link key={p.id} href={productHref(p.id)} onClick={() => setOpen(false)} className={`flex items-center gap-3.5 rounded-xl px-2.5 py-2 hover:bg-card2 ${i === active ? "bg-card2" : ""}`}>
            <Image src={productImage(p.id)} alt="" width={52} height={52} className="rounded-[10px]" />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[14.5px] font-semibold">{p.name}</b>
              <span className="text-[12.5px] text-muted">{p.brand} · {p.category}</span>
            </span>
            <em className="display text-lg text-brand">{brl(currentPrice(p))}</em>
          </Link>
        ))}
        {results.length > 0 && (
          <Link href={resultsHref} onClick={() => setOpen(false)} className="block p-3 text-center text-[13px] font-bold text-brand">{search.all(query.trim())}</Link>
        )}
      </div>
    </div>
  );
}
