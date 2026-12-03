"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { productImage } from "@/lib/catalog";

export function ToastViewport() {
  const { toast, isOpen } = useCart();
  // Com a gaveta aberta, o aviso sai de cima dos botões do carrinho.
  const position = isOpen ? "top-[78px] sm:top-auto sm:bottom-6 sm:right-[476px] sm:justify-end" : "bottom-24 sm:bottom-6";
  return (
    <div role="status" className={`pointer-events-none fixed inset-x-4 z-95 flex justify-center ${position}`}>
      {toast && (
        <div key={toast.key} className="flex max-w-full animate-pop items-center gap-3 rounded-[14px] bg-white py-2.5 pl-2.5 pr-4 text-ink shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)]">
          {toast.imageId && <Image src={productImage(toast.imageId)} alt="" width={44} height={44} className="rounded-[9px]" />}
          <span className="min-w-0 pl-1">
            <b className="block text-sm leading-tight">{toast.title}</b>
            {toast.text && <span className="block truncate text-[13px] text-[#4c5a50]">{toast.text}</span>}
          </span>
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-brand"><Icon name="check" className="size-4" /></span>
        </div>
      )}
    </div>
  );
}
