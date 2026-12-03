import { topBar } from "@/data/store";

export function TopBar() {
  return (
    <div className="flex h-[34px] items-center overflow-hidden bg-brand text-ink">
      <ul className="sr-only">{topBar.map((t) => <li key={t}>{t}</li>)}</ul>
      <div aria-hidden="true" className="label-caps flex w-max animate-marquee whitespace-nowrap text-[13px] tracking-[0.12em]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex">
            {[...topBar, ...topBar].map((text, i) => (
              <span key={i} className="flex items-center gap-6 pr-6 after:content-['⚡']">{text}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
