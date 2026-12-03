"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { checkout } from "@/data/store";
import { maskCep, maskCpf, maskPhone } from "@/lib/masks";
import { orderStore, type DeliveryMethod, type PaymentMethod } from "@/lib/order";
import { isFortalezaCep } from "@/lib/whatsapp";
import { CheckoutHeader } from "./CheckoutHeader";
import { Field } from "./Field";
import { OrderSummary } from "./OrderSummary";
import { PaymentFields } from "./PaymentFields";
import { Step } from "./Step";

export function CheckoutView() {
  const router = useRouter();
  const { items, totals, ready, clear } = useCart();
  const [step, setStep] = useState(1);
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", cpf: "" });
  const [address, setAddress] = useState({ cep: "", city: "", street: "", number: "", district: "" });
  const [delivery, setDelivery] = useState<DeliveryMethod>("delivery");
  const [payment, setPayment] = useState<PaymentMethod>("pix");
  const [processing, setProcessing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const person = (key: keyof typeof customer) => (value: string) => setCustomer((c) => ({ ...c, [key]: value }));
  const place = (key: keyof typeof address) => (value: string) => setAddress((a) => ({ ...a, [key]: value }));
  // TODO: integrar — buscar o endereço completo pelo CEP.
  const onCep = (cep: string) =>
    setAddress((a) => ({ ...a, cep, city: cep.length === 9 && isFortalezaCep(cep) ? checkout.delivery.fortaleza : a.city }));

  const goTo = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => document.getElementById(`etapa-${n}`)?.scrollIntoView({ block: "nearest" }));
  };

  const finish = () => {
    setProcessing(true);
    // TODO: integrar — criar o pedido na API e iniciar o pagamento (Pix/cartão) no gateway.
    // Nesta demonstração nada é enviado: só simulamos a espera e um número fictício.
    timer.current = setTimeout(() => {
      orderStore.set({
        number: `GS-${26110000 + Math.floor(Math.random() * 9000)}`,
        firstName: customer.name.trim().split(" ")[0] ?? "",
        payment,
        delivery,
        total: payment === "pix" ? totals.pixTotal : totals.total,
      });
      router.push("/checkout/confirmado");
      clear();
    }, 1600);
  };

  const addressLine = [address.street, address.number].filter(Boolean).join(", ");
  const deliverySummary = delivery === "pickup" ? checkout.delivery.pickupSummary : addressLine || checkout.delivery.deliverySummary;

  return (
    <>
      <CheckoutHeader current={step} />
      <main className="container-page animate-page pb-24 pt-4 md:pt-6">
        {!ready ? (
          <div className="min-h-[60vh]" />
        ) : items.length === 0 && !processing ? (
          <div className="mx-auto max-w-lg py-20 text-center">
            <Icon name="cart" className="mx-auto mb-5 size-16 text-brand/60" />
            <h1 className="display text-5xl">{checkout.empty.title}</h1>
            <p className="mt-3 text-muted">{checkout.empty.text}</p>
            <Link href="/loja" className="btn btn-primary mt-7">{checkout.empty.button}</Link>
          </div>
        ) : (
          <>
            <h1 className="sr-only">{checkout.steps[step]}</h1>
            <p className="mb-4 rounded-xl border border-gold/35 bg-gold/8 px-4 py-3 text-[13.5px] font-semibold text-gold">{checkout.demo}</p>
            <div className="grid items-start gap-5 lg:grid-cols-[1fr_420px] lg:gap-8">
              <div className="min-w-0">
                <Step number={1} title={checkout.customer.title} current={step} summary={[customer.name, customer.email].filter(Boolean).join(" · ")} onEdit={() => goTo(1)} onSubmit={() => goTo(2)}>
                  <div className="grid gap-3.5 md:grid-cols-2">
                    <Field full {...checkout.customer.name} value={customer.name} onValue={person("name")} autoComplete="off" />
                    <Field {...checkout.customer.email} type="email" value={customer.email} onValue={person("email")} autoComplete="off" />
                    <Field {...checkout.customer.phone} inputMode="numeric" value={customer.phone} onValue={person("phone")} mask={maskPhone} autoComplete="off" />
                    <Field {...checkout.customer.cpf} inputMode="numeric" value={customer.cpf} onValue={person("cpf")} mask={maskCpf} autoComplete="off" />
                  </div>
                  <button type="submit" className="btn btn-primary mt-5 w-full md:w-auto">{checkout.customer.next} <Icon name="arrow" /></button>
                </Step>

                <Step number={2} title={checkout.delivery.title} current={step} summary={deliverySummary} onEdit={() => goTo(2)} onSubmit={() => goTo(3)}>
                  <fieldset className="grid gap-2.5">
                    <legend className="label-caps mb-3 text-[15px] tracking-[0.12em]">{checkout.delivery.method}</legend>
                    {checkout.delivery.options.map((o) => (
                      <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-[14px] border-[1.5px] p-4 transition-colors ${delivery === o.id ? "border-brand bg-brand/6" : "border-line2 bg-bg"}`}>
                        <input type="radio" name="delivery" className="size-5 shrink-0 accent-brand" checked={delivery === o.id} onChange={() => setDelivery(o.id)} />
                        <span className="min-w-0 flex-1"><b className="block text-[15px] leading-tight">{o.title}</b><span className="text-[13px] text-muted">{o.text}</span></span>
                        <em className="display text-[22px] text-brand">{checkout.summary.free}</em>
                      </label>
                    ))}
                  </fieldset>
                  {delivery === "delivery" && (
                    <div className="mt-4 grid animate-slide-in gap-3.5 md:grid-cols-2">
                      <Field {...checkout.delivery.cep} inputMode="numeric" value={address.cep} onValue={onCep} mask={maskCep} autoComplete="off" />
                      <Field {...checkout.delivery.city} value={address.city} onValue={place("city")} autoComplete="off" />
                      <Field full {...checkout.delivery.street} value={address.street} onValue={place("street")} autoComplete="off" />
                      <Field {...checkout.delivery.number} inputMode="numeric" value={address.number} onValue={place("number")} autoComplete="off" />
                      <Field {...checkout.delivery.district} value={address.district} onValue={place("district")} autoComplete="off" />
                    </div>
                  )}
                  <button type="submit" className="btn btn-primary mt-5 w-full max-sm:px-3 max-sm:text-sm md:w-auto">{checkout.delivery.next} <Icon name="arrow" /></button>
                </Step>

                <Step number={3} title={checkout.payment.title} current={step} onEdit={() => goTo(3)} onSubmit={finish}>
                  <PaymentFields method={payment} onMethod={setPayment} total={totals.total} />
                  <button type="submit" disabled={processing} className="btn btn-primary mt-5 min-h-[60px] w-full text-lg"><Icon name="lock" /> {checkout.payment.finish}</button>
                </Step>
              </div>
              <div className="min-w-0 max-lg:order-first lg:sticky lg:top-6"><OrderSummary payment={payment} /></div>
            </div>
          </>
        )}
      </main>
      {processing && (
        <div role="alert" className="fixed inset-0 z-90 grid place-content-center bg-bg/90 text-center backdrop-blur-sm">
          <span className="mx-auto mb-5 size-[74px] animate-spin rounded-full border-[5px] border-line2 border-t-brand" />
          <b className="display text-3xl">{checkout.processing.title}</b>
          <p className="mt-2 text-muted">{checkout.processing.text}</p>
        </div>
      )}
    </>
  );
}
