import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home, store } from "@/data/store";

export function PhysicalStore() {
  const copy = home.physicalStore;
  const rows: { icon: IconName; title: string; text: string }[] = [
    { icon: "pin", title: store.address.street, text: store.address.district },
    { icon: "clock", title: copy.hours, text: store.hours.long },
    { icon: "wa", title: copy.whatsapp, text: `${store.whatsapp.display} · ${store.whatsapp.secondary}` },
  ];

  return (
    <section id="loja-fisica" className="container-page pb-14 md:pb-[90px]">
      <SectionHeading kicker={copy.kicker} title={copy.title} highlight={copy.highlight} />
      <div className="grid gap-[18px] lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="relative min-h-[320px] overflow-hidden rounded-3xl border border-line2 md:min-h-[380px]">
          <Image src="/img/ig/fachada.jpg" alt={copy.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-bg/95 to-transparent to-55%" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="display text-4xl md:text-[52px]">{copy.caption[0]}<br />{copy.caption[1]}</h3>
            <p className="mt-2 text-soft">{copy.captionText}</p>
          </div>
        </Reveal>
        <Reveal className="flex flex-col gap-4 rounded-3xl border border-line2 bg-card p-5 md:p-7">
          {rows.map((row) => (
            <div key={row.title} className="flex gap-3.5">
              <span className="grid size-[42px] shrink-0 place-items-center rounded-[11px] bg-brand/12 text-brand"><Icon name={row.icon} /></span>
              <div><b className="block text-[15px]">{row.title}</b><span className="text-sm text-muted">{row.text}</span></div>
            </div>
          ))}
          <div aria-hidden="true" className="relative h-[150px] overflow-hidden rounded-2xl border border-line bg-[#0b120d]">
            <svg viewBox="0 0 400 150" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
              <g stroke="#1b2a20" strokeWidth="10"><path d="M-10 40 410 70M-10 115 410 100M90-10l30 170M260-10l-30 170M330-10l30 170" /></g>
              <g stroke="#24402c" strokeWidth="3"><path d="M-10 40 410 70M90-10l30 170M260-10l-30 170" /></g>
              <path d="M40 140C120 110 160 80 232 64" stroke="var(--color-brand)" strokeWidth="3" strokeDasharray="6 6" />
            </svg>
            <span className="absolute left-[58%] top-[42%] -ml-[11px] -mt-[11px] size-[22px] animate-pin rounded-full bg-brand" />
          </div>
          <a href={store.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Icon name="pin" /> {copy.map}</a>
        </Reveal>
      </div>
    </section>
  );
}
