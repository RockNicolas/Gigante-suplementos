import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/products";
import { home, shop } from "@/data/store";
import { categoryHref, countByCategory, productImage } from "@/lib/catalog";

export function Categories() {
  const copy = home.categories;
  return (
    <section className="container-page pb-14 md:pb-[90px]">
      <SectionHeading kicker={copy.kicker} title={copy.title} highlight={copy.highlight} />
      <Reveal stagger className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
        {categories.map((c) => (
          <Link key={c.name} href={categoryHref(c.name)} className="group flex min-w-0 flex-col items-start gap-2.5 rounded-[18px] border border-line bg-card p-3 hover:-translate-y-1 hover:border-brand hover:bg-card2 sm:flex-row sm:items-center sm:gap-4 sm:p-3.5">
            <Image src={productImage(c.imageId)} alt="" width={86} height={86} className="aspect-square w-full rounded-xl object-cover sm:w-[86px]" />
            <span className="min-w-0">
              <b className="display block text-xl sm:text-2xl">{c.name}</b>
              <span className="text-[13px] text-muted">{shop.count(countByCategory(c.name))}</span>
            </span>
            <Icon name="arrow" className="ml-auto hidden size-5 text-brand transition-transform group-hover:translate-x-1 xl:block" />
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
