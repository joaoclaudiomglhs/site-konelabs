"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Rolagem nativa do navegador: segue o trackpad e o mouse sem atraso e roda fora da thread principal.
// So os links de ancora da pagina atual rolam com animacao (instantaneo com prefers-reduced-motion).
// A cada troca de pagina, volta ao topo imediatamente, a menos que a URL tenha uma ancora.
export default function SmoothScroll() {
  const pathname = usePathname();

  // Links para ancoras da pagina atual (ex.: "/#contato" estando na home) rolam ate a secao.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest("a");
      if (!link || !link.hash || link.target) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduzir ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
