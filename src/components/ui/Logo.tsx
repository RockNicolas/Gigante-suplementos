import Link from "next/link";
import { nav, store } from "@/data/store";

export function LogoMark({ className = "size-9 text-[28px] lg:size-[46px] lg:text-4xl" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`display grid shrink-0 -skew-x-8 place-items-center rounded-xl bg-linear-135 from-brand to-lime text-ink shadow-[0_8px_24px_-8px_rgb(63_224_79/0.7)] ${className}`}>
      <span className="skew-x-8 pr-0.5">{store.logo.mark}</span>
    </span>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label={nav.homeAria} className="flex items-center gap-3">
      <LogoMark />
      <span className={`flex-col leading-none ${compact ? "hidden sm:flex" : "flex"}`}>
        <b className="display text-[26px] text-brand [text-shadow:0_0_18px_rgb(63_224_79/0.35)] lg:text-[33px]">{store.logo.name}</b>
        <small className="mt-1 pl-0.5 text-[8.5px] font-bold tracking-[0.52em] text-white lg:text-[10.5px]">{store.logo.sub}</small>
      </span>
    </Link>
  );
}
