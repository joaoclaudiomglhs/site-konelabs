"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Pausa as animacoes CSS dos filhos enquanto o bloco esta fora da tela. As ilustracoes em SVG
// animam elementos internos, o que obriga o navegador a recalcular layout a cada quadro,
// mesmo quando ninguem as ve.
export default function PausaForaDaTela({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const vigia = new IntersectionObserver(([e]) => {
      el.dataset.foraDaTela = String(!e.isIntersecting);
    }, { rootMargin: "120px 0px" });
    vigia.observe(el);
    return () => vigia.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
