import { cart } from "@/data/store";
import { Icon } from "./Icon";

export function QuantityStepper({ value, onChange, min = 1, size = "sm" }: { value: number; onChange: (value: number) => void; min?: number; size?: "sm" | "lg" }) {
  const button = `grid place-items-center text-brand disabled:opacity-30 ${size === "lg" ? "h-14 w-10 sm:w-12" : "size-9"}`;
  return (
    <div className={`inline-flex shrink-0 items-center border-line2 ${size === "lg" ? "rounded-xl border-[1.5px]" : "rounded-[9px] border"}`}>
      <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={cart.decrease}>
        <Icon name="minus" className="size-4" />
      </button>
      <span aria-live="polite" className={`min-w-6 text-center font-bold ${size === "lg" ? "text-[17px]" : "text-sm"}`}>{value}</span>
      <button type="button" className={button} onClick={() => onChange(value + 1)} aria-label={cart.increase}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  );
}
