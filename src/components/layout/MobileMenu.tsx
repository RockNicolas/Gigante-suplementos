"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { useDialog } from "@/components/ui/useDialog";
import { Veil } from "@/components/ui/Veil";
import { categories } from "@/data/products";
import { home, nav } from "@/data/store";
import { categoryHref, productImage } from "@/lib/catalog";

const links = [
  { href: "/", label: nav.home },
  { href: "/loja", label: nav.shop },
  { href: "/loja?oferta=1", label: nav.offers },
  { href: `/#${home.apparel.id}`, label: nav.apparel },
  { href: "#contato", label: nav.contact },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const closeOnLink = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) onClose();
  };

  return (
    <div className="lg:hidden">
      <Veil open={open} onClick={onClose} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={nav.menu} inert={!open} onClick={closeOnLink} className={`no-scrollbar fixed inset-y-0 left-0 z-90 flex w-[min(360px,88%)] flex-col overflow-y-auto border-r border-line2 bg-bg2 p-5 duration-500 ease-out-soft ${open ? "visible transition-[translate]" : "invisible -translate-x-full transition-[translate,visibility]"}`}>
        <div className="mb-4 flex items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} aria-label={nav.close} className="grid size-[42px] place-items-center rounded-[11px] border border-line2"><Icon name="x" /></button>
        </div>
        <nav aria-label={nav.main} className="flex flex-1 flex-col">
          <ul className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <li key={l.label} className="last:odd:col-span-2"><Link href={l.href} className="label-caps flex h-11 items-center justify-center rounded-[10px] border border-line2 text-base">{l.label}</Link></li>
            ))}
          </ul>
          <p className="label-caps mt-6 text-sm tracking-[0.2em] text-brand">{nav.categories}</p>
          <ul className="mb-5">
            {categories.map((c) => (
              <li key={c.name}>
                <Link href={categoryHref(c.name)} className="display flex items-center gap-3.5 border-b border-line px-1.5 py-2.5 text-2xl">
                  <Image src={productImage(c.imageId)} alt="" width={44} height={44} className="rounded-[10px]" />
                  {c.name}
                  <Icon name="arrow" className="ml-auto size-5 text-brand" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/loja" className="btn btn-primary mt-auto shrink-0">{nav.allShop}</Link>
        </nav>
      </div>
    </div>
  );
}
