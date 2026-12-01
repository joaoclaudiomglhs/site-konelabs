"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, type Variants } from "motion/react";
import { ArrowRight, ChevronDown, Code, Compass, Layers, MonitorSmartphone, Users, type LucideIcon } from "lucide-react";
import { springUi, staggerStep } from "@/lib/motion";
import { nav, servicos, type Servico } from "@/content/site";

// Icones dos servicos no menu, os mesmos nomes usados em content/site.ts.
const iconesServicos: Record<Servico["icone"], LucideIcon> = {
  "monitor-smartphone": MonitorSmartphone,
  compass: Compass,
  layers: Layers,
  code: Code,
  users: Users,
};

// Resumo curto de cada servico no menu: as tres primeiras aplicacoes, em frase.
// So a inicial vira minuscula, e so em palavras comuns (SaaS e DesignOps ficam como estao).
function resumo(s: Servico) {
  const itens = s.aplicacoes.slice(0, 3).map((a, i) => (i > 0 && /^[A-Z][^A-Z]*$/.test(a) ? a[0].toLowerCase() + a.slice(1) : a));
  return itens.length > 1 ? `${itens.slice(0, -1).join(", ")} e ${itens[itens.length - 1]}` : itens[0];
}

const hrefServico = (s: Servico) => `/servicos#servico-${s.id}`;

// Painel de servicos (desktop) e menu mobile: entram com opacidade e um leve deslocamento, saem mais rapido.
const painel: Variants = {
  closed: { opacity: 0, y: -6, transition: { duration: 0.14 } },
  open: { opacity: 1, y: 0, transition: { ...springUi, staggerChildren: staggerStep / 2, delayChildren: 0.04 } },
};

const itemPainel: Variants = {
  closed: { opacity: 0, y: 6 },
  open: { opacity: 1, y: 0, transition: springUi },
};

const FOCAVEIS = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Header() {
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const [open, setOpen] = useState(false);
  const [servicosOpen, setServicosOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLElement>(null);
  const servicosBtnRef = useRef<HTMLButtonElement>(null);
  const servicosItemRef = useRef<HTMLLIElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // Indicador que desliza entre os itens do menu desktop: segue o item sob o mouse ou com foco
  // e volta para a pagina atual quando o ponteiro sai.
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [rects, setRects] = useState<Record<string, { x: number; w: number }>>({});

  const chaveAtual = isCurrent("/servicos") ? "/servicos" : (nav.find((n) => isCurrent(n.href))?.href ?? null);
  const alvo = hovered ?? (servicosOpen ? "/servicos" : chaveAtual);
  const rectAlvo = alvo ? rects[alvo] : undefined;

  const medir = useCallback(() => {
    const lista = trackRef.current;
    if (!lista) return;
    const base = lista.getBoundingClientRect().left;
    const novo: Record<string, { x: number; w: number }> = {};
    for (const [chave, el] of Object.entries(itemRefs.current)) {
      if (!el) continue;
      const r = el.getBoundingClientRect();
      novo[chave] = { x: r.left - base, w: r.width };
    }
    setRects(novo);
  }, []);

  useLayoutEffect(() => {
    medir();
    const lista = trackRef.current;
    if (!lista) return;
    // Remede quando a fonte carrega ou a largura muda.
    const ro = new ResizeObserver(medir);
    ro.observe(lista);
    document.fonts?.ready.then(medir);
    return () => ro.disconnect();
  }, [medir]);

  // Header ganha borda e fundo mais firme depois que a pagina rola.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trocar de pagina fecha os menus.
  useEffect(() => {
    setOpen(false);
    setServicosOpen(false);
    setHovered(null);
  }, [pathname]);

  // Menu mobile aberto: trava a rolagem da pagina (inclusive a rolagem suave) e prende o foco no header.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("menu-aberto");
    window.dispatchEvent(new CustomEvent("kl:travar-rolagem", { detail: true }));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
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
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onMq);

    return () => {
      html.classList.remove("menu-aberto");
      window.dispatchEvent(new CustomEvent("kl:travar-rolagem", { detail: false }));
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Painel de servicos: fecha com Esc (devolvendo o foco ao botao) e com clique fora.
  useEffect(() => {
    if (!servicosOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServicosOpen(false);
      servicosBtnRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!servicosItemRef.current?.contains(e.target as Node)) setServicosOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [servicosOpen]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Com mouse, o painel abre ao passar sobre "Servicos" e fecha com uma pequena tolerancia ao sair.
  // Toque e teclado usam o clique no botao.
  const abrirNoHover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setServicosOpen(true), 60);
  };
  const fecharNoHover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setServicosOpen(false), 160);
  };

  // Seta para baixo no botao abre o painel e leva o foco ao primeiro servico.
  const onBotaoServicosKey = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    setServicosOpen(true);
    requestAnimationFrame(() => servicosItemRef.current?.querySelector<HTMLElement>(".nav-panel a")?.focus());
  };

  return (
    <header ref={headerRef} className="header" data-scrolled={scrolled || undefined} data-menu-aberto={open || undefined}>
      <div className="container">
        <div className="header-bar">
          <Link href="/" className="header-logo" aria-label="Konelabs, página inicial">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-konelabs-escuro.svg" alt="Konelabs" width={120} height={28} />
          </Link>

          <nav className="header-nav" aria-label="Principal">
            <div ref={trackRef} className="header-nav-track" onPointerLeave={() => setHovered(null)}>
              <m.span
                className="header-nav-indicator"
                aria-hidden="true"
                initial={false}
                animate={rectAlvo ? { opacity: 1, x: rectAlvo.x, width: rectAlvo.w } : { opacity: 0 }}
                transition={springUi}
              />
              <ul>

              <li
                ref={servicosItemRef}
                className="header-nav-dropdown"
                onPointerEnter={abrirNoHover}
                onPointerLeave={fecharNoHover}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicosOpen(false);
                }}
              >
                <button
                  ref={(el) => {
                    servicosBtnRef.current = el;
                    itemRefs.current["/servicos"] = el;
                  }}
                  type="button"
                  className="header-nav-link"
                  aria-expanded={servicosOpen}
                  aria-controls="painel-servicos"
                  data-current={isCurrent("/servicos") || undefined}
                  onClick={() => setServicosOpen((v) => !v)}
                  onKeyDown={onBotaoServicosKey}
                  onPointerEnter={() => setHovered("/servicos")}
                  onFocus={() => setHovered("/servicos")}
                  onBlur={() => setHovered(null)}
                >
                  Serviços
                  <m.span className="header-nav-chevron" animate={{ rotate: servicosOpen ? 180 : 0 }} transition={springUi} aria-hidden="true">
                    <ChevronDown size={16} />
                  </m.span>
                </button>

                <AnimatePresence>
                  {servicosOpen && (
                    <m.div
                      id="painel-servicos"
                      className="nav-panel"
                      variants={painel}
                      initial="closed"
                      animate="open"
                      exit="closed"
                    >
                      <ul>
                        {servicos.map((s) => {
                          const Icone = iconesServicos[s.icone];
                          return (
                            <m.li key={s.id} variants={itemPainel}>
                              <Link href={hrefServico(s)} className="nav-panel-link" onClick={() => setServicosOpen(false)}>
                                <Icone className="nav-panel-icon" size={22} strokeWidth={1.6} aria-hidden="true" />
                                <span>
                                  <span className="nav-panel-title">{s.titulo}</span>
                                  <span className="nav-panel-text">{resumo(s)}</span>
                                </span>
                              </Link>
                            </m.li>
                          );
                        })}
                        <m.li variants={itemPainel}>
                          <Link
                            href="/servicos"
                            className="nav-panel-link nav-panel-all"
                            aria-current={pathname === "/servicos" ? "page" : undefined}
                            onClick={() => setServicosOpen(false)}
                          >
                            <span className="nav-panel-title">Todos os serviços</span>
                            <ArrowRight className="icon-right" size={18} aria-hidden="true" />
                          </Link>
                        </m.li>
                      </ul>
                    </m.div>
                  )}
                </AnimatePresence>
              </li>

              {nav
                .filter((n) => n.href !== "/servicos")
                .map((n) => (
                  <li key={n.href}>
                    <Link
                      ref={(el) => {
                        itemRefs.current[n.href] = el;
                      }}
                      href={n.href}
                      className="header-nav-link"
                      aria-current={isCurrent(n.href) ? "page" : undefined}
                      onPointerEnter={() => setHovered(n.href)}
                      onFocus={() => setHovered(n.href)}
                      onBlur={() => setHovered(null)}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="header-actions">
            <Link className="btn" href="/contato" aria-current={isCurrent("/contato") ? "page" : undefined}>
              Vamos conversar
              <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {/* Duas linhas que giram e formam um X ao abrir */}
              <span className="menu-toggle-lines" aria-hidden="true">
                <m.span initial={false} animate={open ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }} transition={springUi} />
                <m.span initial={false} animate={open ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }} transition={springUi} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="fundo"
              className="mobile-nav-scrim"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              onClick={() => setOpen(false)}
            />
            <m.nav
              key="menu"
              ref={mobileRef}
              id="menu-mobile"
              className="mobile-nav"
              aria-label="Menu"
              data-lenis-prevent
              variants={painel}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <m.p className="mobile-nav-group" id="menu-mobile-servicos" variants={itemPainel}>
                Serviços
              </m.p>
              <ul className="mobile-nav-services" aria-labelledby="menu-mobile-servicos">
                {servicos.map((s) => {
                  const Icone = iconesServicos[s.icone];
                  return (
                    <m.li key={s.id} variants={itemPainel}>
                      <Link href={hrefServico(s)} className="nav-panel-link" onClick={() => setOpen(false)}>
                        <Icone className="nav-panel-icon" size={22} strokeWidth={1.6} aria-hidden="true" />
                        <span>
                          <span className="nav-panel-title">{s.titulo}</span>
                          <span className="nav-panel-text">{resumo(s)}</span>
                        </span>
                      </Link>
                    </m.li>
                  );
                })}
                <m.li variants={itemPainel}>
                  <Link
                    href="/servicos"
                    className="nav-panel-link nav-panel-all"
                    aria-current={pathname === "/servicos" ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span className="nav-panel-title">Todos os serviços</span>
                    <ArrowRight className="icon-right" size={18} aria-hidden="true" />
                  </Link>
                </m.li>
              </ul>

              <ul className="mobile-nav-main">
                {nav
                  .filter((n) => n.href !== "/servicos")
                  .map((n) => (
                    <m.li key={n.href} variants={itemPainel}>
                      <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                        {n.label}
                      </Link>
                    </m.li>
                  ))}
              </ul>

              <m.div variants={itemPainel}>
                <Link
                  href="/contato"
                  className="btn mobile-nav-cta"
                  aria-current={isCurrent("/contato") ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  Vamos conversar
                  <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
                </Link>
              </m.div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
