"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/products";
import { footer, store } from "@/data/store";
import { categoryHref } from "@/lib/catalog";
import { whatsappUrl } from "@/lib/whatsapp";

const heading = "label-caps mb-4 text-[17px] tracking-[0.12em] text-white";
const list = "grid gap-2.5 text-[14.5px] text-[#b9c7bd]";
const link = "text-left transition-colors hover:text-brand";

export function Footer() {
  const { notify } = useCart();
  return (
    <footer id="contato" className="mt-16 border-t border-line bg-[#030504] pb-24 pt-14 md:mt-[90px] md:pb-7 md:pt-16">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[330px] text-sm text-muted">{footer.about}</p>
            <h2 className={`${heading} mt-6`}>{footer.social}</h2>
            <a href={store.instagram.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 text-[14.5px] ${link}`}>
              <Icon name="ig" /> {store.instagram.handle}
            </a>
          </div>
          <div>
            <h2 className={heading}>{footer.categories}</h2>
            <ul className={list}>{categories.map((c) => <li key={c.name}><Link href={categoryHref(c.name)} className={link}>{c.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className={heading}>{footer.institutional}</h2>
            <ul className={list}>
              <li><Link href="/#loja-fisica" className={link}>{footer.physicalStore}</Link></li>
              {footer.pages.map((page) => <li key={page}><button type="button" onClick={() => notify(footer.pageSoon, page)} className={link}>{page}</button></li>)}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>{footer.service}</h2>
            <ul className={list}>
              <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {store.whatsapp.display}</a></li>
              <li>{store.hours.short}</li>
            </ul>
            <h2 className={`${heading} mt-6`}>{footer.address}</h2>
            <address className="text-[14.5px] not-italic text-[#b9c7bd]">{store.address.full}</address>
            <h2 className={`${heading} mt-6`}>{footer.payment}</h2>
            <ul className="flex flex-wrap gap-2">
              {store.payment.methods.map((m) => <li key={m} className={`grid h-[30px] place-items-center rounded-md px-2.5 text-xs font-bold ${m === "PIX" ? "bg-[#32bcad] text-ink" : "bg-white text-[#111]"}`}>{m}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-11 flex flex-col gap-2 border-t border-line pt-5 text-center text-[13px] text-faint md:flex-row md:justify-between md:pr-20 md:text-left">
          <span>{footer.copyright}</span>
          <span>{footer.developedBy} <b className="font-semibold text-brand">{footer.developer}</b></span>
        </div>
      </div>
    </footer>
  );
}
