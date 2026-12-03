import type { InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
  label: string;
  value: string;
  onValue: (value: string) => void;
  mask?: (value: string) => string;
  full?: boolean;
};

export function Field({ label, value, onValue, mask, full, ...input }: Props) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="mb-2 block text-[12.5px] font-semibold tracking-[0.04em] text-muted">{label}</span>
      <input {...input} value={value} onChange={(e) => onValue(mask ? mask(e.target.value) : e.target.value)} className="field" />
    </label>
  );
}
