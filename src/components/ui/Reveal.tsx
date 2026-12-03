"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

/** Anima o bloco (ou os filhos, com `stagger`) quando ele entra na tela. */
export function Reveal({ stagger = false, className = "", ...props }: HTMLAttributes<HTMLDivElement> & { stagger?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute("data-in", "");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`${stagger ? "stagger" : "reveal"} ${className}`} {...props} />;
}
