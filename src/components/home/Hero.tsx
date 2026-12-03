"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type TouchEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { hero } from "@/data/store";
import { productImage } from "@/lib/catalog";
import { brl, lowestPrice } from "@/lib/pricing";

const INTERVAL = 6000;
const motionQuery = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(motionQuery);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
}

const packPosition = [
  "left-[1%] top-[18%] w-[40%] max-w-[300px]",
  "left-[28%] top-[2%] z-10 w-[46%] max-w-[340px]",
  "left-[60%] top-[22%] w-[40%] max-w-[300px]",
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const touchStart = useRef(0);
  const total = hero.slides.length;
  const running = !paused && !reduced;
  const go = (i: number) => setCurrent((i + total) % total);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % total), INTERVAL);
    return () => clearTimeout(timer);
  }, [current, running, total]);

  const onTouchEnd = (e: TouchEvent) => {
    const delta = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 50) go(current + (delta < 0 ? 1 : -1));
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={hero.label}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      className="relative overflow-hidden bg-[radial-gradient(900px_600px_at_72%_50%,rgb(63_224_79/0.22),transparent_60%),radial-gradient(700px_500px_at_10%_110%,rgb(164_255_60/0.1),transparent_60%)]"
    >
      <div aria-hidden="true" className="hero-stripes" />
      <span aria-hidden="true" className="display pointer-events-none absolute -bottom-[6%] -right-[2%] whitespace-nowrap text-[clamp(160px,24vw,380px)] text-transparent [-webkit-text-stroke:2px_rgb(63_224_79/0.12)]">{hero.watermark}</span>

      {/* Os slides ocupam a mesma célula: a altura é a do maior e nada é cortado. */}
      <div className="relative grid">
        {hero.slides.map((slide, i) => {
          const active = i === current;
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div key={slide.id} data-active={active ? "" : undefined} inert={!active} aria-hidden={!active} className={`hero-slide col-start-1 row-start-1 flex items-center ${active ? "visible" : "invisible"}`}>
              <div className="container-page grid items-center gap-3 pb-24 pt-7 lg:min-h-[600px] lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-20 lg:pt-10">
                <div>
                  <span className="hero-fx label-caps inline-flex items-center gap-2.5 text-sm tracking-[0.2em] text-brand before:h-[3px] before:w-8 before:-skew-x-12 before:bg-brand md:text-base">{slide.kicker}</span>
                  <Title className="display my-3 text-[clamp(50px,14vw,76px)] leading-[0.86] lg:my-5 lg:text-[clamp(64px,7.4vw,120px)]">
                    {slide.lines.map((line) => (
                      <span key={line.text} className="hero-line block overflow-hidden pb-[0.04em]">
                        <span className={line.highlight ? "text-gradient" : "pr-[0.08em]"}>{line.text}</span>
                      </span>
                    ))}
                  </Title>
                  <p className="hero-fx max-w-[470px] text-[15.5px] font-medium text-soft lg:text-[19px]">{slide.subtitle}</p>
                  <div className="hero-fx mt-5 flex flex-wrap items-center gap-3 lg:mt-8">
                    <Link href={slide.primary.href} className="btn btn-primary max-sm:px-4">{slide.primary.label} <Icon name="arrow" /></Link>
                    <Link href={slide.secondary.href} className="btn btn-outline max-sm:px-4">{slide.secondary.label}</Link>
                  </div>
                  <div className="hero-fx mt-3 flex min-h-9 flex-wrap items-center gap-4">
                    {slide.fromCategory && (
                      <p className="flex items-baseline gap-2 text-sm font-semibold text-muted">{hero.from} <b className="display text-3xl text-white">{brl(lowestPrice(slide.fromCategory))}</b></p>
                    )}
                    {slide.note && <span className="label-caps rounded-md bg-brand/15 px-2.5 py-1.5 text-sm text-brand">{slide.note}</span>}
                  </div>
                </div>
                <div aria-hidden="true" className="relative mx-auto h-[min(54vw,300px)] w-full max-w-[520px] lg:h-[440px] lg:max-w-[700px]">
                  {slide.images.map((id, k) => (
                    <div key={id} className={`hero-pack absolute aspect-square ${packPosition[k]}`}>
                      <div className="relative size-full animate-float overflow-hidden rounded-[18px] border border-brand/35 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),0_0_60px_-10px_rgb(63_224_79/0.35)] lg:rounded-[22px]" style={{ animationDelay: `${k * -1.5}s` }}>
                        <Image src={productImage(id)} alt="" fill sizes="(min-width: 1024px) 340px, 46vw" loading={i === 0 ? "eager" : "lazy"} className="object-cover" />
                      </div>
                    </div>
                  ))}
                  <div className="hero-badge display absolute -bottom-2 right-0 z-20 grid size-24 place-content-center rounded-full bg-brand text-center text-base text-ink shadow-[0_20px_40px_-10px_rgb(63_224_79/0.6)] lg:right-[3%] lg:size-[132px] lg:text-[22px]">
                    <span>{slide.badge.top}<br />{slide.badge.bottom}</span>
                    <small className="mx-auto mt-1 block max-w-[90px] font-sans text-[10px] font-bold normal-case not-italic leading-tight lg:max-w-none lg:text-xs">{slide.badge.small}</small>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="container-page absolute inset-x-0 bottom-4 z-20 flex items-center gap-5 lg:bottom-6 lg:justify-between lg:pr-28">
        <div className="flex gap-2.5">
          {hero.slides.map((slide, i) => (
            <button key={slide.id} type="button" onClick={() => go(i)} aria-label={hero.goTo(i + 1)} aria-current={i === current} className="py-2">
              <span className={`relative block h-1.5 overflow-hidden rounded-full bg-white/20 transition-all duration-500 ${i === current ? "w-16" : "w-6"}`}>
                {i === current && <span key={String(running)} className={`absolute inset-0 origin-left bg-brand ${running ? "animate-progress" : ""}`} />}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {([[-1, hero.prev], [1, hero.next]] as const).map(([step, label]) => (
            <button key={step} type="button" onClick={() => go(current + step)} aria-label={label} className="grid size-11 place-items-center rounded-xl border-[1.5px] border-line2 bg-bg/70 transition-colors hover:border-brand hover:bg-brand hover:text-ink">
              <Icon name="arrow" className={`size-5 ${step < 0 ? "rotate-180" : ""}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
