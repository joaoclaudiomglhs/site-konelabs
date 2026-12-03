"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll, type Variants } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Code,
  Compass,
  Layers,
  MonitorSmartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { springUi, staggerStep } from "@/lib/motion";
import AppIcon, { iconeSeoGeo, iconeSerp, type TemaIcone } from "@/components/AppIcon";
import { ctaProjeto, ferramentaSeoGeo, ferramentaSerp, nav, servicos, type Servico } from "@/content/site";

// Icones dos servicos, pelos nomes usados em content/site.ts.
const iconesServicos: Record<Servico["icone"], LucideIcon> = {
  "monitor-smartphone": MonitorSmartphone,
  compass: Compass,
  layers: Layers,
  code: Code,
  users: Users,
};

// tema: as ferramentas usam o icone de app (degrade), igual ao da pagina de ferramentas.
type ItemPainel = { href: string; titulo: string; texto: string; Icone: LucideIcon; tema?: TemaIcone };
type Painel = { itens: ItemPainel[]; todos: { href: string; label: string }; estreito?: boolean };

// Itens com painel: Servicos e Ferramentas. Cada painel termina com o link para a pagina da secao.
const paineis: Record<string, Painel> = {
  "/servicos": {
    itens: servicos.map((s) => ({ href: `/servicos/${s.id}`, titulo: s.titulo, texto: s.texto, Icone: iconesServicos[s.icone] })),
    todos: { href: "/servicos", label: "Todos os serviços" },
  },
  "/ferramentas": {
    itens: [
      { href: ferramentaSeoGeo.href, titulo: ferramentaSeoGeo.titulo, texto: ferramentaSeoGeo.descricao, ...iconeSeoGeo },
      { href: ferramentaSerp.href, titulo: ferramentaSerp.titulo, texto: ferramentaSerp.descricao, ...iconeSerp },
    ],
    todos: { href: "/ferramentas", label: "Todas as ferramentas" },
    estreito: true,
  },
};

const itens = [{ href: "/", label: "Início" }, ...nav];

// Paineis e menu mobile: entram com opacidade e um leve deslocamento, saem mais rapido.
const painelVar: Variants = {
  closed: { opacity: 0, y: -6, transition: { duration: 0.14 } },
  open: { opacity: 1, y: 0, transition: { ...springUi, staggerChildren: staggerStep / 2, delayChildren: 0.04 } },
};

const itemVar: Variants = {
  closed: { opacity: 0, y: 6 },
  open: { opacity: 1, y: 0, transition: springUi },
};

const FOCAVEIS = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Header() {
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const [mobileAberto, setMobileAberto] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);
  const [rolado, setRolado] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  const { scrollY } = useScroll();
  const reduzirMovimento = useReducedMotion();
  const transicao = reduzirMovimento ? { duration: 0 } : springUi;

  // Com histerese, para a superficie flutuante nao piscar perto do limite.
  useMotionValueEvent(scrollY, "change", (posicao) => {
    setRolado((anterior) => (anterior ? posicao > 18 : posicao > 42));
  });

  useEffect(() => {
    setRolado(window.scrollY > 42);
  }, []);

  // Indicador que desliza entre os itens do menu desktop: segue o item sob o mouse, com foco ou com painel aberto.
  // A pagina atual nao e destacada.
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [rects, setRects] = useState<Record<string, { x: number; w: number }>>({});

  const alvo = hovered ?? submenu;
  const rectAlvo = alvo ? rects[alvo] : undefined;

  const medir = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const base = track.getBoundingClientRect().left;
    const novo: Record<string, { x: number; w: number }> = {};
    for (const [chave, el] of Object.entries(itemRefs.current)) {
      if (!el) continue;
      const r = el.getBoundingClientRect();
      novo[chave] = { x: r.left - base, w: r.width };
    }
    setRects(novo);

    // Largura da barra depois de rolar: os links no centro e, dos dois lados, o maior entre a logo
    // e o botao Contato, mais o espaco entre colunas e o espaco interno. Assim os links continuam
    // centralizados e a barra abraca o conteudo.
    const header = headerRef.current;
    const logo = logoRef.current;
    const cta = ctaRef.current;
    if (header && logo && cta) {
      const inner = logo.parentElement as HTMLElement;
      const estilo = getComputedStyle(inner);
      const gap = parseFloat(estilo.columnGap) || 0;
      const pad = parseFloat(estilo.getPropertyValue("--menu-pad-rolado")) || 0;
      // A variavel do fim vem como calc(); o valor resolvido sai de uma medida no proprio elemento.
      const sonda = document.createElement("div");
      sonda.style.cssText = "position:absolute;visibility:hidden;width:var(--menu-pad-rolado-fim)";
      inner.appendChild(sonda);
      const padFim = sonda.getBoundingClientRect().width;
      sonda.remove();
      const lado = Math.max(logo.offsetWidth, cta.offsetWidth);
      const largura = Math.ceil(track.offsetWidth + 2 * lado + 2 * gap + pad + padFim);
      header.style.setProperty("--menu-largura", `${largura}px`);
    }
  }, []);

  useLayoutEffect(() => {
    medir();
    const track = trackRef.current;
    if (!track) return;
    // Remede quando a fonte carrega ou a largura muda.
    const ro = new ResizeObserver(medir);
    ro.observe(track);
    if (logoRef.current) ro.observe(logoRef.current);
    if (ctaRef.current) ro.observe(ctaRef.current);
    document.fonts?.ready.then(medir);
    return () => ro.disconnect();
  }, [medir]);

  // Trocar de pagina fecha os menus.
  useEffect(() => {
    setMobileAberto(false);
    setSubmenu(null);
    setHovered(null);
  }, [pathname]);

  // Menu mobile aberto: trava a rolagem da pagina e prende o foco no menu.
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

  // Painel aberto no desktop: fecha com Esc (devolvendo o foco ao botao) e com clique fora.
  useEffect(() => {
    if (!submenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const chave = submenu;
      setSubmenu(null);
      itemRefs.current[chave]?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setSubmenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [submenu]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Com mouse, o painel abre ao passar sobre o item e fecha com uma pequena tolerancia ao sair.
  // Toque e teclado usam o clique no botao.
  const abrirNoHover = (href: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setSubmenu(href), 60);
  };
  const fecharNoHover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setSubmenu(null), 160);
  };

  // Seta para baixo no botao abre o painel e leva o foco ao primeiro item.
  const onBotaoKey = (href: string) => (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    setSubmenu(href);
    requestAnimationFrame(() => navRef.current?.querySelector<HTMLElement>(".nav-panel a")?.focus());
  };

  return (
    <header ref={headerRef} className="header" data-scrolled={rolado} data-menu-aberto={mobileAberto || undefined}>
      <div className="container header-inner">
        {/* Superficie flutuante que aparece ao rolar; a largura do menu se ajusta no CSS (data-scrolled) */}
        <m.div
          className="header-fundo"
          aria-hidden="true"
          initial={false}
          animate={{ opacity: rolado ? 1 : 0 }}
          transition={transicao}
        />

        <Link ref={logoRef} href="/" className="header-logo" aria-label="Konelabs, página inicial">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-konelabs-tema-claro.svg" alt="Konelabs" width={120} height={28} />
        </Link>

        <nav ref={navRef} className="header-nav" aria-label="Principal">
          <div ref={trackRef} className="header-nav-track" onPointerLeave={() => setHovered(null)}>
            <m.span
              className="header-nav-indicator"
              aria-hidden="true"
              initial={false}
              animate={rectAlvo ? { opacity: 1, x: rectAlvo.x, width: rectAlvo.w } : { opacity: 0 }}
              transition={transicao}
            />
            <ul className="header-links">
              {itens.map(({ href, label }) => {
                const painel = paineis[href];
                if (!painel) {
                  return (
                    <li key={href}>
                      <Link
                        ref={(el) => {
                          itemRefs.current[href] = el;
                        }}
                        href={href}
                        className="header-item"
                        aria-current={isCurrent(href) ? "page" : undefined}
                        onPointerEnter={() => setHovered(href)}
                        onFocus={() => setHovered(href)}
                        onBlur={() => setHovered(null)}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                }
                const aberto = submenu === href;
                const id = `painel${href.replace("/", "-")}`;
                return (
                  <li
                    key={href}
                    onPointerEnter={abrirNoHover(href)}
                    onPointerLeave={fecharNoHover}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null) && submenu === href) setSubmenu(null);
                    }}
                  >
                    <button
                      ref={(el) => {
                        itemRefs.current[href] = el;
                      }}
                      type="button"
                      className="header-item"
                      aria-expanded={aberto}
                      aria-controls={id}
                      onClick={() => setSubmenu(aberto ? null : href)}
                      onKeyDown={onBotaoKey(href)}
                      onPointerEnter={() => setHovered(href)}
                      onFocus={() => setHovered(href)}
                      onBlur={() => setHovered(null)}
                    >
                      {label}
                      <m.span className="header-item-chevron" initial={false} animate={{ rotate: aberto ? 180 : 0 }} transition={transicao} aria-hidden="true">
                        <ChevronDown size={16} />
                      </m.span>
                    </button>

                    <AnimatePresence>
                      {aberto && (
                        <m.div
                          id={id}
                          className={painel.estreito ? "nav-panel nav-panel-estreito" : "nav-panel"}
                          variants={painelVar}
                          initial="closed"
                          animate="open"
                          exit="closed"
                        >
                          <ul>
                            {painel.itens.map(({ href: link, titulo, texto, Icone, tema }) => (
                              <m.li key={link} variants={itemVar}>
                                <Link href={link} className="nav-panel-link" aria-current={pathname === link ? "page" : undefined} onClick={() => setSubmenu(null)}>
                                  {tema ? <AppIcon Icone={Icone} tema={tema} tamanho="sm" className="nav-panel-icon" /> : <Icone className="nav-panel-icon" size={22} strokeWidth={1.6} aria-hidden="true" />}
                                  <span>
                                    <span className="nav-panel-title">{titulo}</span>
                                    <span className="nav-panel-text">{texto}</span>
                                  </span>
                                </Link>
                              </m.li>
                            ))}
                            <m.li variants={itemVar}>
                              <Link
                                href={painel.todos.href}
                                className="nav-panel-link nav-panel-all"
                                aria-current={pathname === painel.todos.href ? "page" : undefined}
                                onClick={() => setSubmenu(null)}
                              >
                                <span className="nav-panel-title">{painel.todos.label}</span>
                                <ArrowRight size={18} aria-hidden="true" />
                              </Link>
                            </m.li>
                          </ul>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        <Link ref={ctaRef} className="btn btn-primary header-contato" href={ctaProjeto.href} aria-current={isCurrent(ctaProjeto.href) ? "page" : undefined}>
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
          <>
            <m.div
              key="fundo"
              className="mobile-nav-scrim"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              onClick={() => setMobileAberto(false)}
            />
            <m.nav
              key="menu"
              ref={mobileRef}
              id="menu-mobile"
              className="mobile-nav"
              aria-label="Menu"
              data-lenis-prevent
              variants={painelVar}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {itens.map(({ href, label }) => {
                const painel = paineis[href];
                if (!painel) {
                  return (
                    <m.div key={href} variants={itemVar}>
                      <Link
                        href={href}
                        className="mobile-nav-link"
                        aria-current={isCurrent(href) ? "page" : undefined}
                        onClick={() => setMobileAberto(false)}
                      >
                        {label}
                      </Link>
                    </m.div>
                  );
                }
                const idGrupo = `menu-mobile${href.replace("/", "-")}`;
                return (
                  <Fragment key={href}>
                    <m.p className="mobile-nav-group" id={idGrupo} variants={itemVar}>
                      {label}
                    </m.p>
                    <ul className="mobile-nav-sub" aria-labelledby={idGrupo}>
                      {painel.itens.map(({ href: link, titulo, Icone, tema }) => (
                        <m.li key={link} variants={itemVar}>
                          <Link
                            href={link}
                            className="nav-panel-link"
                            aria-current={pathname === link ? "page" : undefined}
                            onClick={() => setMobileAberto(false)}
                          >
                            {tema ? <AppIcon Icone={Icone} tema={tema} tamanho="sm" className="nav-panel-icon" /> : <Icone className="nav-panel-icon" size={22} strokeWidth={1.6} aria-hidden="true" />}
                            <span className="nav-panel-title">{titulo}</span>
                          </Link>
                        </m.li>
                      ))}
                      <m.li variants={itemVar}>
                        <Link
                          href={painel.todos.href}
                          className="nav-panel-link nav-panel-all"
                          aria-current={pathname === painel.todos.href ? "page" : undefined}
                          onClick={() => setMobileAberto(false)}
                        >
                          <span className="nav-panel-title">{painel.todos.label}</span>
                          <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                      </m.li>
                    </ul>
                  </Fragment>
                );
              })}

              <m.div variants={itemVar}>
                <Link
                  href={ctaProjeto.href}
                  className="btn btn-primary mobile-nav-cta"
                  aria-current={isCurrent(ctaProjeto.href) ? "page" : undefined}
                  onClick={() => setMobileAberto(false)}
                >
                  Contato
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
