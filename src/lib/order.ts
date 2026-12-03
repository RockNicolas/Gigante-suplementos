import { createPersistentStore } from "./persistentStore";

export type PaymentMethod = "pix" | "card";
export type DeliveryMethod = "delivery" | "pickup";

/** Pedido FICTÍCIO, só para a tela de confirmação. TODO: integrar — virá da API de pedidos. */
export interface DemoOrder {
  number: string;
  firstName: string;
  payment: PaymentMethod;
  delivery: DeliveryMethod;
  total: number;
}

export const orderStore = createPersistentStore<DemoOrder | null>(
  "gigante-pedido-demo",
  null,
  (raw) => (raw && typeof raw === "object" && "number" in raw ? (raw as DemoOrder) : null),
  "session",
);
