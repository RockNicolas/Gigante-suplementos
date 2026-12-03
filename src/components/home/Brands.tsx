import { home } from "@/data/store";
import { brandNames } from "@/lib/catalog";

export function Brands() {
  return (
    <section aria-label={home.brands} className="overflow-hidden border-y border-line bg-bg2 py-6">
      <ul className="sr-only">{brandNames.map((b) => <li key={b}>{b}</li>)}</ul>
      <div aria-hidden="true" className="flex w-max animate-marquee whitespace-nowrap">
        {[...brandNames, ...brandNames].map((b, i) => (
          <span key={i} className={`display pr-16 text-4xl ${i % 3 === 0 ? "text-white/85" : "text-transparent [-webkit-text-stroke:1.2px_rgb(255_255_255/0.35)]"}`}>{b}</span>
        ))}
      </div>
    </section>
  );
}
