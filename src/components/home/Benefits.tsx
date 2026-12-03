import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/data/store";

export function Benefits() {
  return (
    <section className="border-y border-line bg-bg2">
      <Reveal stagger className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <div key={b.title} className="flex items-center gap-2.5 border-line px-3 py-4 even:border-l md:gap-3.5 md:px-6 md:py-5 max-lg:[&:nth-child(n+3)]:border-t lg:border-l lg:first:border-l-0">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand md:size-12"><Icon name={b.icon} className="size-6" /></span>
            <div>
              <b className="label-caps block text-[15px] leading-tight tracking-[0.02em] md:text-lg">{b.title}</b>
              <span className="text-xs text-muted md:text-[13.5px]">{b.text}</span>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
