import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Splash } from "@/components/layout/Splash";
import { ToastViewport } from "@/components/layout/ToastViewport";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CartProvider } from "@/context/CartContext";
import { seo } from "@/data/store";
import { barlow, barlowCondensed } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: seo.title, template: seo.titleTemplate },
  description: seo.description,
  // Demonstração para aprovação: não indexar. Remover ao publicar a loja.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#060907" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${barlowCondensed.variable}`} data-scroll-behavior="smooth">
      <body>
        <Splash />
        <CartProvider>
          {children}
          <CartDrawer />
          <ToastViewport />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
