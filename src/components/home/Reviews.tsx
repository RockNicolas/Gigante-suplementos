import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { home } from "@/data/store";

export function Reviews() {
  const copy = home.reviews;
  return (
    <section className="container-page grid items-center gap-10 overflow-x-clip py-14 md:py-[90px] lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <span className="label-caps mb-3 block text-[15px] tracking-[0.2em] text-brand">{copy.kicker}</span>
        <h2 className="display text-[clamp(44px,5.6vw,86px)]">{copy.title} <span className="text-gradient block">{copy.highlight}</span></h2>
        <div className="mb-3 mt-6 flex items-end gap-4">
          <b className="display text-[100px] leading-[0.8] md:text-[140px]">{copy.score}</b>
          <div>
            <div role="img" aria-label={copy.scoreAria} className="flex gap-1 text-gold">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className="size-6 md:size-7" />)}</div>
            <span className="font-semibold text-muted">{copy.count}</span>
          </div>
        </div>
        <p className="max-w-[480px] text-[17px] font-medium leading-relaxed text-soft">{copy.text}</p>
        <div className="mt-6 inline-flex items-center gap-3.5 rounded-[14px] border border-line2 bg-card px-4 py-3.5">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-white text-[22px] font-bold text-[#4285f4]">{copy.google.mark}</span>
          <span><b className="block font-semibold">{copy.google.title}</b><span className="text-[13px] text-muted">{copy.google.text}</span></span>
        </div>
      </Reveal>
      <Reveal className="relative w-full max-w-[440px] justify-self-center">
        <Image src="/img/ig/avaliada.jpg" alt={copy.imageAlt} width={480} height={640} sizes="(min-width: 1024px) 440px, 90vw" className="h-auto w-full rotate-3 rounded-3xl border border-brand/40 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),0_0_80px_-20px_rgb(63_224_79/0.4)]" />
        <p className="display absolute bottom-10 left-0 animate-float rounded-[14px] bg-brand px-4 py-3.5 text-[28px] text-ink shadow-[0_20px_40px_-14px_rgb(63_224_79/0.7)] lg:-left-10">
          {copy.chip.value}<small className="block font-sans text-xs font-bold normal-case not-italic">{copy.chip.label}</small>
        </p>
      </Reveal>
    </section>
  );
}
