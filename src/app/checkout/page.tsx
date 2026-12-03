import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { seo } from "@/data/store";

export const metadata: Metadata = { title: seo.checkout };

export default function CheckoutPage() {
  return <CheckoutView />;
}
