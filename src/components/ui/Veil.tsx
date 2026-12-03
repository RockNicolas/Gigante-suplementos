export function Veil({ open, onClick, className = "z-[85]" }: { open: boolean; onClick: () => void; className?: string }) {
  return <div aria-hidden="true" onClick={onClick} className={`fixed inset-0 bg-black/60 backdrop-blur-[3px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"} ${className}`} />;
}
