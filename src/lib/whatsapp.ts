import { store, whatsappMessages } from "@/data/store";

export const whatsappUrl = (message: string = whatsappMessages.default) =>
  `https://wa.me/${store.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const isFortalezaCep = (cep: string) => {
  const n = Number(cep.replace(/\D/g, ""));
  return n >= store.fortalezaCep.from && n <= store.fortalezaCep.to;
};
