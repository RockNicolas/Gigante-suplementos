"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cart, productPage, whatsappMessages } from "@/data/store";
import { maskCep } from "@/lib/masks";
import { isFortalezaCep, whatsappUrl } from "@/lib/whatsapp";

const copy = productPage.shipping;

function Option({ icon, title, text, extra }: { icon: IconName; title: string; text: string; extra: ReactNode }) {
  return (
    <li className="flex animate-slide-in items-center gap-3 rounded-xl border border-line bg-bg px-3.5 py-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand/12 text-brand"><Icon name={icon} /></span>
      <span className="min-w-0 flex-1"><b className="block text-sm leading-tight">{title}</b><span className="text-[12.5px] text-muted">{text}</span></span>
      {extra}
    </li>
  );
}

export function ShippingCalculator() {
  const [cep, setCep] = useState("");
  const [result, setResult] = useState<"fortaleza" | "outside" | "invalid" | null>(null);

  // TODO: integrar — consultar a API de frete com o CEP.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (cep.replace(/\D/g, "").length < 8) return setResult("invalid");
    setResult(isFortalezaCep(cep) ? "fortaleza" : "outside");
  };

  const free = <em className="display text-xl text-brand">{cart.free}</em>;

  return (
    <section className="mt-5 rounded-2xl border border-line2 p-4">
      <h2 className="label-caps mb-3 flex items-center gap-2 text-[15px] tracking-[0.1em]"><Icon name="truck" className="size-5 text-brand" /> {copy.title}</h2>
      <form onSubmit={submit} className="flex gap-2.5">
        <input value={cep} onChange={(e) => { setCep(maskCep(e.target.value)); setResult(null); }} inputMode="numeric" aria-label={copy.label} placeholder={copy.placeholder} className="field h-12 min-w-0 flex-1" />
        <button type="submit" className="label-caps h-12 rounded-[11px] bg-white px-4 text-[15px] text-ink sm:px-5">{copy.button}</button>
      </form>
      <div aria-live="polite">
        {result === "invalid" && <p className="mt-3 text-sm text-danger">{copy.invalid}</p>}
        {(result === "fortaleza" || result === "outside") && (
          <ul className="mt-3 grid gap-2">
            {result === "fortaleza" ? (
              <Option icon="truck" {...copy.delivery} extra={free} />
            ) : (
              <Option icon="truck" title={copy.outside.title} text={copy.outside.text} extra={<a href={whatsappUrl(whatsappMessages.freight)} target="_blank" rel="noopener noreferrer" className="label-caps text-sm text-brand underline">{copy.outside.action}</a>} />
            )}
            <Option icon="store" {...copy.pickup} extra={free} />
          </ul>
        )}
        {result && result !== "invalid" && <p className="mt-2 text-xs text-faint">{copy.note}</p>}
      </div>
    </section>
  );
}
