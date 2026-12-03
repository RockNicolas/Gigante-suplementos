"use client";

import Link from "next/link";
import { useSyncExternalStore, type CSSProperties } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { confirmation as copy, whatsappMessages } from "@/data/store";
import { orderStore } from "@/lib/order";
import { brl } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import { CheckoutHeader } from "./CheckoutHeader";
import { DemoPix } from "./DemoPix";

const colors = ["#3fe04f", "#a4ff3c", "#ffffff", "#ffd43b"];
const confetti = Array.from({ length: 90 }, (_, i) => ({
  left: (i * 37) % 100,
  color: colors[i % colors.length],
  drift: ((i * 53) % 240) - 120,
  turn: (i * 97) % 720,
  duration: 1.8 + ((i * 13) % 18) / 10,
  delay: ((i * 7) % 6) / 10,
}));

function Confetti() {
  return (
    <div aria-hidden="true" className="confetti pointer-events-none fixed inset-0 z-80 overflow-hidden">
      {confetti.map((c, i) => (
        <i key={i} className="absolute -top-5 h-4 w-2.5 animate-confetti rounded-sm" style={{ left: `${c.left}%`, background: c.color, animationDuration: `${c.duration}s`, animationDelay: `${c.delay}s`, "--x": `${c.drift}px`, "--r": `${c.turn}deg` } as CSSProperties} />
      ))}
    </div>
  );
}

export function ConfirmationView() {
  const order = useSyncExternalStore(orderStore.subscribe, orderStore.get, orderStore.getServer);
  const { ready } = useCart();

  if (!ready || !order) {
    return (
      <>
        <CheckoutHeader current={3} />
        <main className="container-page grid min-h-[60vh] place-content-center text-center">
          {ready && (
            <>
              <h1 className="display text-5xl">{copy.none.title}</h1>
              <p className="mt-3 text-muted">{copy.none.text}</p>
              <Link href="/loja" className="btn btn-primary mt-7 justify-self-center">{copy.none.button}</Link>
            </>
          )}
        </main>
      </>
    );
  }

  const pix = order.payment === "pix";
  const t = copy.timeline;
  const timeline: { icon: IconName; title: string; text: string; state: "done" | "now" | "next" }[] = [
    { icon: "check", ...t.received, state: "done" },
    { icon: pix ? "pix" : "card", ...(pix ? t.pix : t.card), state: "now" },
    { icon: "box", ...t.picking, state: "next" },
    { icon: order.delivery === "pickup" ? "store" : "truck", ...(order.delivery === "pickup" ? t.pickup : t.shipping), state: "next" },
  ];

  return (
    <>
      <CheckoutHeader current={4} />
      <Confetti />
      <main className="container-page grid animate-page items-start gap-8 pb-24 pt-8 lg:grid-cols-[1.1fr_0.9fr] md:pt-10">
        <div className="min-w-0">
          <span className="grid size-24 place-items-center rounded-full bg-brand text-ink animate-pin"><Icon name="check" className="size-14" /></span>
          <h1 className="display mb-3 mt-6 text-[clamp(48px,5.4vw,80px)]">{copy.title} <span className="text-gradient">{copy.highlight}</span></h1>
          <p className="max-w-[540px] text-[17px] text-soft">{copy.lead(order.firstName || copy.fallbackName, order.payment)}</p>
          <p className="mt-4 inline-flex items-center gap-2.5 rounded-[10px] border border-line2 bg-card px-4 py-2.5 text-sm font-semibold">{copy.number} <b className="font-mono tracking-wider text-brand">{order.number}</b></p>
          <p className="mt-3 max-w-[540px] rounded-xl border border-gold/35 bg-gold/8 px-4 py-3 text-[13.5px] font-semibold text-gold">{copy.demo}</p>
          <ol className="mt-8">
            {timeline.map((item, i) => (
              <li key={item.title} className="relative flex gap-4 pb-5">
                {i < timeline.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-8 w-0.5 bg-line2" />}
                <span className={`z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 ${item.state === "done" ? "border-brand bg-brand text-ink" : item.state === "now" ? "border-brand bg-bg text-brand" : "border-line2 bg-bg"}`}><Icon name={item.icon} className="size-4" /></span>
                <span><b className="block text-[15px]">{item.title}</b><span className="text-[13px] text-muted">{item.text}</span></span>
              </li>
            ))}
          </ol>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={whatsappUrl(whatsappMessages.order)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Icon name="wa" /> {copy.track}</a>
            <Link href="/" className="btn btn-outline">{copy.back}</Link>
          </div>
        </div>
        {pix ? <DemoPix total={order.total} /> : (
          <div className="rounded-[22px] border border-line2 bg-card p-6 text-center">
            <Icon name="card" className="mx-auto size-14 text-brand" />
            <p className="mt-3 text-muted">{copy.cardTotal}</p>
            <p className="display text-[44px]">{brl(order.total)}</p>
          </div>
        )}
      </main>
    </>
  );
}
