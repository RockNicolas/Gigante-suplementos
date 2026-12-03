"use client";

import { useSyncExternalStore } from "react";
import { home, store } from "@/data/store";

const end = new Date(store.offerEndsAt).getTime();
const secondsLeft = () => Math.max(0, Math.floor((end - Date.now()) / 1000));
const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 1000);
  return () => clearInterval(timer);
};

export function Countdown() {
  const left = useSyncExternalStore(subscribe, secondsLeft, () => null);
  if (left === 0) return <p className="label-caps text-danger">{home.offers.ended}</p>;

  const values = left === null ? null : [Math.floor(left / 86400), Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60];

  return (
    <div role="timer" className="flex items-center gap-2 md:gap-2.5">
      <span className="mr-2 hidden text-[13px] font-bold uppercase tracking-[0.1em] text-[#e8bcbc] md:block">{home.offers.endsIn}</span>
      {home.offers.units.map((unit, i) => {
        const text = values ? String(values[i]).padStart(2, "0") : "--";
        return (
          <div key={unit} className="min-w-14 rounded-xl border border-danger/30 bg-[#1c0f0f] py-2.5 text-center md:min-w-[68px]">
            <b key={text} className="display block animate-tick text-[26px] tabular-nums md:text-[34px]">{text}</b>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#d79a9a]">{unit}</span>
          </div>
        );
      })}
    </div>
  );
}
