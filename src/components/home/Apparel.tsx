import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home, whatsappMessages } from "@/data/store";
import { whatsappUrl } from "@/lib/whatsapp";

/** Vitrine das roupas fitness. Sem preço nem carrinho: cada look leva à publicação no Instagram. */
export function Apparel() {
  const copy = home.apparel;
  return (
    <section id={copy.id} aria-labelledby={`${copy.id}-titulo`} className="container-page scroll-mt-32 pb-14 md:pb-[90px] lg:scroll-mt-36">
      <SectionHeading
        id={`${copy.id}-titulo`}
        kicker={copy.kicker}
        title={copy.title}
        highlight={copy.highlight}
        action={
          <a href={copy.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline shrink-0">
            <Icon name="ig" /> {copy.instagram.handle}
          </a>
        }
      />
      <Reveal className="mb-6 flex flex-col items-start gap-4 rounded-[20px] border border-line2 bg-card p-4 sm:flex-row sm:items-center md:p-5">
        <Image src="/img/gfit/logo.jpg" alt={copy.logoAlt} width={72} height={72} className="rounded-[14px]" />
        <p className="flex-1 text-[15px] text-soft md:text-[17px]">{copy.text}</p>
        <a href={whatsappUrl(whatsappMessages.apparel)} target="_blank" rel="noopener noreferrer" className="btn btn-primary max-sm:w-full">
          <Icon name="wa" /> {copy.whatsapp}
        </a>
      </Reveal>
      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 lg:grid-cols-6">
        {copy.looks.map((look) => (
          <li key={look.image} className="w-[62%] shrink-0 snap-start sm:w-[38%] md:w-auto">
            <a href={`${copy.instagram.url}${look.post}/`} target="_blank" rel="noopener noreferrer" aria-label={copy.lookAria(look.name)} className="group relative block aspect-[9/16] overflow-hidden rounded-[18px] border border-line2 bg-card transition-colors hover:border-brand">
              <Image src={`/img/gfit/${look.image}.jpg`} alt={look.name} fill sizes="(min-width: 1024px) 220px, (min-width: 768px) 32vw, 62vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-end gap-2 bg-linear-to-t from-black/90 via-black/60 to-transparent p-3 pt-12">
                <b className="display flex-1 text-xl leading-none">{look.name}</b>
                <Icon name="arrow" className="size-5 shrink-0 text-brand" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
