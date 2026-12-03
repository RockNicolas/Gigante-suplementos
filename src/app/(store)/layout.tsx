import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { nav } from "@/data/store";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[110] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-ink">
        {nav.skip}
      </a>
      <TopBar />
      <Header />
      <main id="conteudo" className="animate-page">{children}</main>
      <Footer />
    </>
  );
}
