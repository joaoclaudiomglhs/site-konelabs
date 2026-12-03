"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { TableOfContents } from "lucide-react";
import { springUi } from "@/lib/motion";

type Item = { id: string; titulo: string };

// Distancia do topo da janela a partir da qual uma secao conta como "em foco" (abaixo do header fixo).
const LINHA_FOCO = 140;

// Indice do artigo ("Neste artigo"). No computador fica fixo na lateral esquerda e destaca a secao em foco.
// No celular (ate 1000 px) vira um botao flutuante no canto inferior esquerdo, com o painel de topicos acima dele.
// Os links sao ancoras; a rolagem suave fica a cargo do SmoothScroll.
export default function IndicePost({ itens }: { itens: Item[] }) {
  const [ativo, setAtivo] = useState(itens[0]?.id);
  const [aberto, setAberto] = useState(false);
  const painelId = useId();
  const botaoRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();

  // Secao em foco: a ultima cujo titulo ja passou da linha de foco.
  useEffect(() => {
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      let atual = itens[0]?.id;
      for (const { id } of itens) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= LINHA_FOCO) atual = id;
      }
      // No fim da pagina, a ultima secao fica ativa mesmo que o titulo nao alcance a linha.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) atual = itens[itens.length - 1]?.id;
      setAtivo(atual);
    };
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, [itens]);

  const fechar = useCallback((devolverFoco: boolean) => {
    setAberto(false);
    if (devolverFoco) botaoRef.current?.focus();
  }, []);

  // Painel do celular: fecha com Esc e ao tocar fora.
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar(true);
    };
    const onPointer = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (!painelRef.current?.contains(alvo) && !botaoRef.current?.contains(alvo)) fechar(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [aberto, fechar]);

  const lista = (aoEscolher?: () => void) => (
    <ul className="indice-lista">
      {itens.map(({ id, titulo }) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={ativo === id ? "location" : undefined} onClick={aoEscolher}>
            {titulo}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* A coluna tem a altura do artigo; o indice fixo fica preso a ela e para antes da navegacao final. */}
      <div className="indice-coluna">
        <nav className="indice-lateral" aria-labelledby={`${painelId}-titulo`}>
          <p id={`${painelId}-titulo`} className="indice-titulo">
            Neste artigo
          </p>
          {lista()}
        </nav>
      </div>

      <div className="indice-movel">
        <AnimatePresence>
          {aberto && (
            <m.div
              ref={painelRef}
              id={painelId}
              className="indice-painel"
              role="region"
              aria-label="Tópicos do artigo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: reduzir ? { duration: 0 } : springUi }}
              exit={{ opacity: 0, y: 8, transition: { duration: reduzir ? 0 : 0.14 } }}
            >
              <p className="indice-titulo">Neste artigo</p>
              {lista(() => fechar(false))}
            </m.div>
          )}
        </AnimatePresence>
        <button
          ref={botaoRef}
          type="button"
          className="btn indice-botao"
          aria-expanded={aberto}
          aria-controls={painelId}
          onClick={() => setAberto((v) => !v)}
        >
          <TableOfContents className="btn-icon" size={18} aria-hidden="true" />
          Neste artigo
        </button>
      </div>
    </>
  );
}
