import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { checkout } from "@/data/store";

/** `current`: índice da etapa ativa em checkout.steps; as anteriores aparecem concluídas. */
export function CheckoutHeader({ current }: { current: number }) {
  return (
    <header className="border-b border-line bg-bg2">
      <div className="container-page flex h-16 items-center gap-3 md:h-[78px] md:gap-8">
        <Logo compact />
        <ol aria-label={checkout.stepsLabel} className="mx-auto flex items-center gap-2 md:gap-2.5">
          {checkout.steps.map((label, i) => {
            const done = i < current;
            const on = i === current;
            return (
              <li key={label} aria-current={on ? "step" : undefined} className="flex items-center gap-2 md:gap-2.5">
                {i > 0 && <span aria-hidden="true" className={`h-0.5 w-4 transition-colors duration-500 md:w-5 xl:w-11 ${i <= current ? "bg-brand" : "bg-line2"}`} />}
                <span aria-hidden="true" className={`grid size-[30px] place-items-center rounded-full border-[1.5px] text-[13px] font-bold ${done ? "border-brand bg-brand text-ink" : on ? "border-brand text-brand" : "border-line2 text-faint"}`}>
                  {done ? <Icon name="check" className="size-4" /> : i + 1}
                </span>
                <span className={`label-caps text-base max-lg:sr-only ${done ? "text-brand" : on ? "text-white" : "text-faint"}`}>{label}</span>
              </li>
            );
          })}
        </ol>
        <p className="hidden items-center gap-2 text-[13.5px] font-semibold text-muted xl:flex"><Icon name="lock" className="size-5 text-brand" />{checkout.secure}</p>
      </div>
    </header>
  );
}
