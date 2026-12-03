import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({ kicker, title, highlight, action, tone = "brand", id }: { kicker: string; title: string; highlight: string; action?: ReactNode; tone?: "brand" | "danger"; id?: string }) {
  return (
    <Reveal className="mb-7 flex flex-col items-start gap-5 md:mb-9 md:flex-row md:items-end md:justify-between">
      <div>
        <span className={`label-caps mb-3 block text-[15px] tracking-[0.2em] ${tone === "danger" ? "text-danger" : "text-brand"}`}>{kicker}</span>
        <h2 id={id} className="display text-[40px] md:text-[clamp(40px,4.4vw,64px)]">
          {title} <span className={tone === "danger" ? "text-danger" : "text-gradient"}>{highlight}</span>
        </h2>
      </div>
      {action}
    </Reveal>
  );
}
