import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/data/store";
import { offerProducts } from "@/lib/catalog";
import { Countdown } from "./Countdown";

export function Offers() {
  const copy = home.offers;
  // 4 itens fecham a grade de 2/4 colunas; o 5º aparece só quando há 5 colunas.
  const list = offerProducts.slice(0, 5);
  return (
    <section id="ofertas" className="container-page pb-14 md:pb-[90px]">
      <Reveal className="overflow-hidden rounded-[20px] border border-danger/25 bg-[radial-gradient(800px_400px_at_0%_0%,rgb(255_77_77/0.18),transparent_60%),linear-gradient(180deg,#0f0a0a,#0a0707)] px-3 py-7 md:rounded-[28px] md:px-11 md:py-12">
        <div className="mb-7 flex flex-col items-start gap-5 md:mb-9 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <span className="label-caps mb-3 block text-[15px] tracking-[0.2em] text-danger">{copy.kicker}</span>
            <h2 className="display text-[40px] md:text-[clamp(40px,4.4vw,64px)]">{copy.title} <span className="text-danger">{copy.highlight}</span></h2>
          </div>
          <Countdown />
        </div>
        <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {list.map((p, i) => (
            <li key={p.id} className={`flex ${i === 4 ? "hidden xl:flex" : ""} ${i === 3 ? "md:max-lg:hidden" : ""}`}><ProductCard product={p} className="w-full" /></li>
          ))}
        </ul>
        <div className="mt-7 text-center">
          <Link href="/loja?oferta=1" className="btn btn-outline">{copy.all} <Icon name="arrow" /></Link>
        </div>
      </Reveal>
    </section>
  );
}
