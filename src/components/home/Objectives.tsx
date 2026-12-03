import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { objectives } from "@/data/products";
import { home, shop } from "@/data/store";
import { countByObjective, productImage } from "@/lib/catalog";

export function Objectives() {
  const copy = home.objectives;
  return (
    <section className="container-page py-14 md:py-[90px]">
      <SectionHeading kicker={copy.kicker} title={copy.title} highlight={copy.highlight} action={<Link href="/loja" className="label-caps inline-flex items-center gap-2 text-[15px] text-brand">{copy.more} <Icon name="arrow" className="size-4" /></Link>} />
      <Reveal stagger className="grid grid-cols-2 gap-2.5 md:gap-[18px] xl:grid-cols-4">
        {objectives.map((o) => (
          <Link key={o.id} href={`/loja?obj=${o.id}`} className="group relative isolate flex h-[210px] flex-col justify-end overflow-hidden rounded-2xl border border-line2 bg-card p-4 hover:-translate-y-1.5 hover:border-brand md:h-[300px] md:rounded-[22px] md:p-6">
            <Image src={productImage(o.imageId)} alt="" width={260} height={260} className="absolute -right-[12%] -top-[8%] -z-20 w-[78%] max-w-[300px] rotate-10 rounded-2xl opacity-55 transition duration-700 ease-out-soft group-hover:rotate-3 group-hover:scale-105 group-hover:opacity-85" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-transparent from-20% to-bg/95 to-75%" />
            <span className="mb-auto grid size-11 place-items-center rounded-[14px] bg-brand text-ink md:size-[54px]"><Icon name={o.icon} className="size-7" /></span>
            <h3 className="display text-[26px] md:pr-8 md:text-[38px]">{o.label}</h3>
            <p className="mt-1.5 text-xs text-muted md:pr-12 md:text-sm"><span className="hidden md:inline">{o.description} · </span>{shop.count(countByObjective(o.id))}</p>
            <span className="absolute bottom-6 right-5 hidden size-11 place-items-center rounded-full border-[1.5px] border-line2 transition duration-500 group-hover:-rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-ink md:grid"><Icon name="arrow" /></span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
