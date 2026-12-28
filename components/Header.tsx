"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowRight } from "lucide-react";
import { springUi } from "@/lib/motion";
import { ctaProjeto, nav } from "@/content/site";

const FOCAVEIS = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Menu simples: logo, links diretos e o botao Contato. No mobile, os mesmos links numa lista.
export default function Header() {
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const [mobileAberto, setMobileAberto] = useState(false);
  const [rolado, setRolado] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const reduzirMovimento = useReducedMotion();
  const transicao = reduzirMovimento ? { duration: 0 } : springUi;

  // No topo, a barra fica sem fundo; ao rolar, ganha a superficie. Com histerese para nao piscar perto do limite.
  useMotionValueEvent(scrollY, "change", (posicao) => {
    setRolado((anterior) => (anterior ? posicao > 18 : posicao > 42));
  });

  useEffect(() => {
    setRolado(window.scrollY > 42);
  }, []);

  // Trocar de pagina fecha o menu mobile.
  useEffect(() => {
    setMobileAberto(false);
  }, [pathname]);

  // Menu mobile aberto: trava a rolagem da pagina, fecha com Esc e prende o foco no menu.
  useEffect(() => {
    if (!mobileAberto) return;
    const html = document.documentElement;
    html.classList.add("menu-aberto");
    window.dispatchEvent(new CustomEvent("kl:travar-rolagem", { detail: true }));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileAberto(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const focaveis = [toggleRef.current, ...Array.from(mobileRef.current?.querySelectorAll<HTMLElement>(FOCAVEIS) ?? [])].filter(
        (el): el is HTMLElement => !!el,
      );
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      const ativo = document.activeElement as HTMLElement | null;
      if (!ativo || !focaveis.includes(ativo)) {
        e.preventDefault();
        primeiro.focus();
      } else if (e.shiftKey && ativo === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && ativo === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    // Se a tela crescer ate o layout desktop, o menu mobile fecha.
    const mq = window.matchMedia("(min-width: 1001px)");
    const onMq = () => mq.matches && setMobileAberto(false);
    mq.addEventListener("change", onMq);

    return () => {
      html.classList.remove("menu-aberto");
      window.dispatchEvent(new CustomEvent("kl:travar-rolagem", { detail: false }));
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [mobileAberto]);

  return (
    <header className="header" data-scrolled={rolado} data-menu-aberto={mobileAberto || undefined}>
      <div className="container header-inner">
        <Link href="/" className="header-logo" aria-label="Konelabs, página inicial">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-konelabs-tema-claro.svg" alt="Konelabs" width={120} height={28} />
        </Link>

        <nav className="header-nav" aria-label="Principal">
          <ul className="header-links">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="header-item" aria-current={isCurrent(href) ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link className="btn btn-primary header-contato" href={ctaProjeto.href} aria-current={isCurrent(ctaProjeto.href) ? "page" : undefined}>
          Contato
          <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={mobileAberto}
          aria-controls="menu-mobile"
          aria-label={mobileAberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMobileAberto((v) => !v)}
        >
          {/* Duas linhas que giram e formam um X ao abrir */}
          <span className="menu-toggle-lines" aria-hidden="true">
            <m.span initial={false} animate={mobileAberto ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }} transition={transicao} />
            <m.span initial={false} animate={mobileAberto ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }} transition={transicao} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileAberto && (
          <m.nav
            key="menu"
            ref={mobileRef}
            id="menu-mobile"
            className="mobile-nav"
            aria-label="Menu"
            data-lenis-prevent
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0, transition: transicao }}
            exit={{ opacity: 0, transition: { duration: reduzirMovimento ? 0 : 0.14 } }}
          >
            <ul>
              {nav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="mobile-nav-link" aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setMobileAberto(false)}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={ctaProjeto.href}
              className="btn btn-primary mobile-nav-cta"
              aria-current={isCurrent(ctaProjeto.href) ? "page" : undefined}
              onClick={() => setMobileAberto(false)}
            >
              Contato
              <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
            </Link>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
