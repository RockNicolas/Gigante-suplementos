import { LogoMark } from "@/components/ui/Logo";

export function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <div className="flex flex-col items-center gap-5">
        <LogoMark className="size-24 text-7xl" />
        <div className="h-1 w-56 overflow-hidden rounded bg-white/10">
          <div className="splash-bar h-full bg-linear-to-r from-brand to-lime" />
        </div>
      </div>
    </div>
  );
}
