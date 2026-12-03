import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopFromUrl, ShopView } from "@/components/shop/ShopView";
import { seo } from "@/data/store";

export const metadata: Metadata = { title: seo.shop };

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopView query="" />}>
      <ShopFromUrl />
    </Suspense>
  );
}
