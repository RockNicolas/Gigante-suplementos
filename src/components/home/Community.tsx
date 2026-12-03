import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { home, store, whatsappMessages } from "@/data/store";
import { whatsappUrl } from "@/lib/whatsapp";

export function Community() {
  const copy = home.community;
  return (
    <section className="container-page">
      <Reveal className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-line2 bg-linear-135 from-[#0f1a12] to-[#08100a] p-5 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Image src="/img/ig/comunidade.jpg" alt={copy.imageAlt} width={584} height={640} sizes="(min-width: 1024px) 40vw, 90vw" className="mx-auto h-auto w-full max-w-[480px] rounded-[20px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]" />
        <div className="min-w-0">
          <span className="label-caps mb-3 block text-[15px] tracking-[0.2em] text-brand">{copy.kicker}</span>
          <h2 className="display text-[clamp(44px,5vw,76px)]">{copy.title} <span className="text-gradient">{copy.highlight}</span></h2>
          <p className="mb-7 mt-4 max-w-[520px] text-[17px] text-soft">{copy.text}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={whatsappUrl(whatsappMessages.vip)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Icon name="wa" /> {copy.vip}</a>
            <a href={store.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline max-w-full max-sm:px-3 max-sm:text-[13px] max-sm:tracking-normal"><Icon name="ig" /> <span className="truncate">{store.instagram.handle}</span></a>
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-9 gap-y-4">
            {copy.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{s.label}</dt>
                <dd className="display text-[38px] text-brand md:text-[44px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
