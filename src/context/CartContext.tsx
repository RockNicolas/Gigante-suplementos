"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cartTotals, parseCart, type CartItem } from "@/lib/cart";
import { getProduct } from "@/lib/catalog";
import { createPersistentStore } from "@/lib/persistentStore";
import { cart as copy } from "@/data/store";

// TODO: integrar — o carrinho vive só no navegador. Aqui entra a sincronização com a API.
const cartStore = createPersistentStore<CartItem[]>("gigante-carrinho", [], parseCart);

export interface Toast {
  title: string;
  text: string;
  imageId?: string;
  key: number;
}

interface CartApi {
  items: CartItem[];
  totals: ReturnType<typeof cartTotals>;
  /** false durante a renderização no servidor, antes de ler o localStorage. */
  ready: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string, options?: { flavor?: string | null; quantity?: number; openDrawer?: boolean; silent?: boolean }) => void;
  setQuantity: (index: number, quantity: number) => void;
  remove: (index: number) => void;
  clear: () => void;
  toast: Toast | null;
  notify: (title: string, text?: string, imageId?: string) => void;
}

const CartContext = createContext<CartApi | null>(null);
const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(cartStore.subscribe, cartStore.get, cartStore.getServer);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toastKey = useRef(0);

  const notify = useCallback((title: string, text = "", imageId?: string) => {
    clearTimeout(timer.current);
    setToast({ title, text, imageId, key: ++toastKey.current });
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const add = useCallback<CartApi["add"]>(
    (id, { flavor, quantity = 1, openDrawer = true, silent = false } = {}) => {
      const product = getProduct(id);
      if (!product || product.soldOut) return;
      const chosen = flavor ?? product.flavors?.[0] ?? null;
      const current = cartStore.get();
      const exists = current.some((i) => i.id === id && i.flavor === chosen);
      cartStore.set(
        exists
          ? current.map((i) => (i.id === id && i.flavor === chosen ? { ...i, quantity: i.quantity + quantity } : i))
          : [...current, { id, flavor: chosen, quantity }],
      );
      if (!silent) notify(copy.toast, product.name, id);
      if (openDrawer) setOpen(true);
    },
    [notify],
  );

  const setQuantity = useCallback((index: number, quantity: number) => {
    const current = cartStore.get();
    cartStore.set(quantity < 1 ? current.filter((_, i) => i !== index) : current.map((item, i) => (i === index ? { ...item, quantity } : item)));
  }, []);

  const remove = useCallback((index: number) => setQuantity(index, 0), [setQuantity]);
  const clear = useCallback(() => cartStore.set([]), []);
  const totals = useMemo(() => cartTotals(items), [items]);

  const value = useMemo(
    () => ({ items, totals, ready, isOpen, open, close, add, setQuantity, remove, clear, toast, notify }),
    [items, totals, ready, isOpen, open, close, add, setQuantity, remove, clear, toast, notify],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de <CartProvider>");
  return context;
}
