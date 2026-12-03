"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { checkout, store } from "@/data/store";
import { maskCard, maskCvv, maskExpiry } from "@/lib/masks";
import type { PaymentMethod } from "@/lib/order";
import { brl } from "@/lib/pricing";
import { Field } from "./Field";

const copy = checkout.payment;

/** Cartão só visual: os dados ficam neste componente e não são enviados nem salvos.
 *  TODO: integrar — substituir por campos do gateway de pagamento (tokenização). */
function CardForm({ total }: { total: number }) {
  const [card, setCard] = useState({ number: "", holder: "", expiry: "", cvv: "" });
  const set = (key: keyof typeof card) => (value: string) => setCard((c) => ({ ...c, [key]: value }));
  const preview = card.number + "•••• •••• •••• ••••".slice(card.number.length);

  return (
    <div className="grid items-center gap-5 xl:grid-cols-[1fr_300px]">
      <div className="grid gap-3.5 md:grid-cols-2">
        <Field full label={copy.number.label} placeholder={copy.number.placeholder} value={card.number} onValue={set("number")} mask={maskCard} inputMode="numeric" autoComplete="off" />
        <Field full label={copy.holder.label} placeholder={copy.holder.placeholder} value={card.holder} onValue={set("holder")} autoComplete="off" />
        <Field label={copy.expiry.label} placeholder={copy.expiry.placeholder} value={card.expiry} onValue={set("expiry")} mask={maskExpiry} inputMode="numeric" autoComplete="off" />
        <Field label={copy.cvv.label} placeholder={copy.cvv.placeholder} value={card.cvv} onValue={set("cvv")} mask={maskCvv} inputMode="numeric" autoComplete="off" />
        <label className="block md:col-span-2">
          <span className="mb-2 block text-[12.5px] font-semibold tracking-[0.04em] text-muted">{copy.installments}</span>
          <select className="field">
            {Array.from({ length: store.payment.installments }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{copy.installment(n, brl(total / n))}</option>)}
          </select>
        </label>
      </div>
      <div aria-hidden="true" className="relative mx-auto aspect-[300/186] w-full max-w-[300px] overflow-hidden rounded-[18px] border border-brand/35 bg-linear-135 from-[#1c2a20] to-[#0b120d] p-5 shadow-[0_20px_40px_-14px_rgb(0_0_0/0.8)]">
        <span className="block h-[30px] w-10 rounded-md bg-linear-135 from-[#e9d59a] to-[#b8964f]" />
        <p className="mb-4 mt-6 font-mono text-[17px] font-semibold tracking-[0.08em]">{preview}</p>
        <div className="flex justify-between gap-3 text-xs uppercase text-[#a9bbb0]">
          <span className="min-w-0">{copy.cardHolder}<b className="mt-1 block truncate text-[13.5px] text-white">{card.holder.toUpperCase() || copy.cardName}</b></span>
          <span>{copy.expiry.label}<b className="mt-1 block text-[13.5px] text-white">{card.expiry || copy.expiry.placeholder}</b></span>
        </div>
      </div>
    </div>
  );
}

export function PaymentFields({ method, onMethod, total }: { method: PaymentMethod; onMethod: (m: PaymentMethod) => void; total: number }) {
  const options = [
    { id: "pix", icon: "pix", chip: "bg-[#32bcad] text-ink", ...copy.pix },
    { id: "card", icon: "card", chip: "bg-white text-ink", ...copy.card },
  ] as const;

  return (
    <>
      <fieldset className="mb-4 grid gap-2.5 md:grid-cols-2">
        <legend className="sr-only">{copy.method}</legend>
        {options.map((o) => (
          <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-[14px] border-[1.5px] p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-lime ${method === o.id ? "border-brand bg-brand/6" : "border-line2 bg-bg"}`}>
            <input type="radio" name="payment" className="sr-only" checked={method === o.id} onChange={() => onMethod(o.id)} />
            <span className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${o.chip}`}><Icon name={o.icon} /></span>
            <span><b className="block text-[15px]">{o.title}</b><span className={`text-[12.5px] ${o.id === "pix" ? "font-bold text-brand" : "text-muted"}`}>{o.text}</span></span>
          </label>
        ))}
      </fieldset>
      {method === "pix" ? (
        <div className="flex items-center gap-4 rounded-[14px] border border-[#32bcad]/35 bg-[#32bcad]/8 p-4">
          <Icon name="pix" className="size-10 text-[#32bcad]" />
          <p className="text-sm text-[#c9dcd9]">{copy.pixInfo}</p>
        </div>
      ) : (
        <CardForm total={total} />
      )}
    </>
  );
}
