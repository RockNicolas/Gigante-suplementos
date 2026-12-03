"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/products";
import { home, nav } from "@/data/store";
import { categoryHref } from "@/lib/catalog";
import { brl } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import { MobileMenu } from "./MobileMenu";
import { SearchBar } from "./SearchBar";

const navItem = "label-caps flex h-[38px] items-center gap-1.5 rounded-[9px] px-3.5 text-base transition-colors hover:bg-card2 hover:text-brand";
const headerAction = "h-[50px] items-center gap-2.5 rounded-xl px-3 text-left transition-colors hover:bg-card";

export function Header() {
  const { totals, open, notify } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-70 border-b border-line bg-bg/95 backdrop-blur-lg">
        <div className={`container-page flex flex-wrap items-center gap-x-3 lg:flex-nowrap lg:gap-x-7 lg:transition-[height] lg:duration-300 ${scrolled ? "lg:h-[70px]" : "lg:h-[82px]"}`}>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label={nav.openMenu} aria-expanded={menuOpen} className="-ml-2 grid h-16 w-11 place-items-center lg:hidden">
            <Icon name="menu" className="size-6" />
          </button>
          <Logo />
          <div className="order-last w-full pb-3 lg:order-none lg:mx-auto lg:max-w-[640px] lg:flex-1 lg:pb-0">
            <SearchBar />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={() => notify(nav.account.soon)} className={`${headerAction} hidden xl:flex`}>
              <Icon name="user" className="size-6" />
              <span className="leading-tight"><small className="block text-xs text-muted">{nav.account.hello}</small><b className="text-sm">{nav.account.label}</b></span>
            </button>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${headerAction} hidden xl:flex`}>
              <Icon name="wa" className="size-6" />
              <span className="leading-tight"><small className="block text-xs text-muted">{nav.whatsapp.hello}</small><b className="text-sm">{nav.whatsapp.label}</b></span>
            </a>
            <button type="button" onClick={open} aria-label={`${nav.openCart} (${nav.items(totals.count)})`} className="relative flex h-11 items-center gap-3 rounded-xl bg-brand px-3.5 text-ink transition-transform hover:-translate-y-0.5 lg:h-[50px] lg:pr-[18px]">
              <Icon name="cart" className="size-6" />
              <span key={totals.count} className="absolute left-7 top-1 h-[19px] min-w-[19px] animate-bump rounded-full bg-ink px-1 text-center text-[11px] font-bold leading-[19px] text-brand ring-2 ring-brand">{totals.count}</span>
              <span className="hidden text-left lg:block"><small className="block text-[11px] font-semibold leading-none opacity-75">{nav.cart}</small><b className="display text-lg">{brl(totals.total)}</b></span>
            </button>
          </div>
        </div>
        <nav aria-label={nav.main} className="hidden border-t border-line bg-bg2 lg:block">
          <ul className="container-page flex h-[52px] items-center gap-1.5">
            <li><Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`${navItem} ${pathname === "/" ? "bg-card2 text-brand" : ""}`}>{nav.home}</Link></li>
            <li><Link href="/loja" aria-current={pathname === "/loja" ? "page" : undefined} className={`${navItem} ${pathname === "/loja" ? "bg-card2 text-brand" : ""}`}>{nav.shop}</Link></li>
            <li><Link href="/loja?oferta=1" className={navItem}>{nav.offers}</Link></li>
            <li
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setCategoriesOpen(false)}
              onKeyDown={(e) => e.key === "Escape" && setCategoriesOpen(false)}
            >
              <button type="button" aria-expanded={categoriesOpen} onClick={() => setCategoriesOpen(true)} className={navItem}>
                {nav.categories} <Icon name="chevron" className="size-4" />
              </button>
              <ul className={`absolute left-0 top-full z-20 w-60 rounded-2xl border border-line2 bg-card p-2 shadow-[0_24px_50px_-16px_rgb(0_0_0/0.8)] transition-all duration-200 ${categoriesOpen ? "visible opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}>
                {categories.map((c) => (
                  <li key={c.name}><Link href={categoryHref(c.name)} onClick={() => setCategoriesOpen(false)} className="block rounded-lg px-3.5 py-2.5 font-medium hover:bg-card2 hover:text-brand">{c.name}</Link></li>
                ))}
              </ul>
            </li>
            <li><Link href={`/#${home.apparel.id}`} className={navItem}>{nav.apparel}</Link></li>
            <li><a href="#contato" className={navItem}>{nav.contact}</a></li>
            <li className="ml-auto">
              <Link href="/loja?oferta=1" className="label-caps flex h-[38px] items-center gap-2 rounded-[9px] border border-danger/40 bg-linear-to-r from-[#1b0d0d] to-[#2a0f0f] px-3.5 text-base text-[#ffd3d3]">
                <i className="size-2 animate-ping-red rounded-full bg-danger" />{nav.hot}
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
