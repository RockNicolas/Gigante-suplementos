import type { FormEvent, ReactNode } from "react";
import { checkout } from "@/data/store";

export function Step({ number, title, current, summary, onEdit, onSubmit, children }: { number: number; title: string; current: number; summary?: string; onEdit: () => void; onSubmit: () => void; children: ReactNode }) {
  const on = current === number;
  const done = current > number;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <section id={`etapa-${number}`} className={`mb-4 overflow-hidden rounded-[20px] border bg-card transition-colors ${on ? "border-brand/55 shadow-[0_0_0_4px_rgb(63_224_79/0.06)]" : "border-line2"}`}>
      <div className="flex items-center gap-3 px-4 py-4 md:gap-3.5 md:px-6 md:py-5">
        <span className={`display grid size-9 shrink-0 place-items-center rounded-[10px] border text-xl ${on ? "border-brand bg-brand text-ink" : done ? "border-brand/40 bg-brand/15 text-brand" : "border-line2 bg-bg"}`}>{number}</span>
        <h2 className="display text-[22px] md:text-[26px]">{title}</h2>
        {done && (
          <>
            <span className="ml-auto min-w-0 truncate text-right text-[13.5px] text-muted">{summary}</span>
            <button type="button" onClick={onEdit} className="text-[13px] font-bold text-brand underline">{checkout.edit}</button>
          </>
        )}
      </div>
      <div className={`grid transition-[grid-template-rows] duration-500 ease-out-soft ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <form onSubmit={submit} inert={!on} noValidate className="px-4 pb-5 pt-1 md:px-6 md:pb-6">{children}</form>
        </div>
      </div>
    </section>
  );
}
