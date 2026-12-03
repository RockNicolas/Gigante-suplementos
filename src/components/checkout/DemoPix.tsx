"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { confirmation } from "@/data/store";
import { brl } from "@/lib/pricing";

const SIZE = 29;
const copy = confirmation.pix;

/** Desenho que imita um QR Code. Não é legível por banco nenhum, de propósito. */
const modules = Array.from({ length: SIZE * SIZE }, (_, i) => ({ x: i % SIZE, y: Math.floor(i / SIZE), i }))
  .filter(({ x, y, i }) => {
    const finder = (x < 8 && y < 8) || (x > SIZE - 9 && y < 8) || (x < 8 && y > SIZE - 9);
    const hash = Math.imul(i + 7, 0x9e3779b1) ^ Math.imul(i + 13, 0x85ebca6b);
    return !finder && ((hash >>> 17) & 1) === 1;
  });

function FakeQr() {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={copy.qrAlt} shapeRendering="crispEdges" className="size-full">
      {modules.map((m) => <rect key={m.i} x={m.x} y={m.y} width="1" height="1" />)}
      {[[0, 0], [SIZE - 7, 0], [0, SIZE - 7]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
      <rect x="2" y="12" width={SIZE - 4} height="5" fill="#fff" />
      <text x={SIZE / 2} y="15.6" textAnchor="middle" fontSize="3.2" fontWeight="700">DEMO</text>
    </svg>
  );
}

export function DemoPix({ total }: { total: number }) {
  const { notify } = useCart();
  const [seconds, setSeconds] = useState(1800);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const copyCode = () => {
    navigator.clipboard?.writeText(copy.code).catch(() => {});
    notify(copy.copied);
  };
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="rounded-[22px] border border-line2 bg-card p-5 text-center md:p-6">
      <h2 className="display text-[28px]">{copy.title}</h2>
      <p className="mb-4 mt-2.5 inline-flex items-center gap-2 rounded-[9px] bg-gold/10 px-3.5 py-2 text-sm font-bold text-gold"><Icon name="clock" className="size-[17px]" />{copy.expires} <b className="tabular-nums">{time}</b></p>
      <div className="mx-auto size-60 rounded-2xl bg-white p-3.5 text-black"><FakeQr /></div>
      <p className="display mt-4 text-[44px]">{brl(total)}</p>
      <p className="text-[13px] font-semibold text-brand">{copy.discount}</p>
      <div className="mt-4 flex gap-2">
        <input readOnly value={copy.code} aria-label={copy.codeLabel} className="field h-12 min-w-0 flex-1 text-[13px] text-muted" />
        <button type="button" onClick={copyCode} className="btn btn-primary min-h-12 px-4"><Icon name="copy" className="size-[18px]" />{copy.copy}</button>
      </div>
    </div>
  );
}
