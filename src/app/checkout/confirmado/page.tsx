import type { Metadata } from "next";
import { ConfirmationView } from "@/components/checkout/ConfirmationView";
import { seo } from "@/data/store";

export const metadata: Metadata = { title: seo.confirmation };

export default function ConfirmationPage() {
  return <ConfirmationView />;
}
