"use client";

import { Icon } from "@/components/ui/Icon";
import { whatsappButton } from "@/data/store";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label={whatsappButton} className="fixed bottom-4 right-4 z-60 grid size-[54px] place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgb(37_211_102/0.7)] sm:bottom-6 sm:right-6 sm:size-[60px]">
      <span aria-hidden="true" className="absolute inset-0 animate-ripple rounded-full border-2 border-[#25d366]" />
      <Icon name="wa" className="size-[30px]" />
    </a>
  );
}
