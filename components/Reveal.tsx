"use client";

import { m, useInView, type Variants } from "motion/react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { springReveal, staggerStep } from "@/lib/motion";

// Entrada escalonada: deslocamento sutil no eixo Y com opacidade, em sequencia.
const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: staggerStep, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: springReveal },
};

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
};

const groupTags = { div: m.div, ul: m.ul, section: m.section };
const itemTags = { div: m.div, li: m.li };

// Anima uma unica vez, quando 15% do grupo entra na tela.
const viewport = { once: true, amount: 0.15 } as const;

// true so enquanto o React hidrata o HTML que veio do servidor; false em montagens depois disso
// (navegacao entre paginas pelo site).
const nada = () => () => {};
function useVeioDoServidor() {
  const hidratando = useSyncExternalStore(nada, () => false, () => true);
  return useState(hidratando)[0];
}

export function RevealGroup({ children, className, as = "div" }: Props) {
  const Tag = groupTags[as];
  const veioDoServidor = useVeioDoServidor();
  const ref = useRef<HTMLElement>(null);
  const naTela = useInView(ref, viewport);
  const [abaixoDaDobra, setAbaixoDaDobra] = useState(false);

  // Na primeira carga, o conteudo chega do servidor ja visivel: assim nada some e reaparece enquanto o
  // JavaScript carrega (o site piscava ao abrir). Depois de hidratar, so os grupos que ainda estao
  // abaixo da tela sao escondidos, fora da vista, e entram com a animacao quando o visitante rola.
  useLayoutEffect(() => {
    if (!veioDoServidor || !ref.current) return;
    if (ref.current.getBoundingClientRect().top >= window.innerHeight) setAbaixoDaDobra(true);
  }, [veioDoServidor]);

  if (veioDoServidor) {
    return (
      <Tag ref={ref as never} className={className} variants={group} initial={false} animate={abaixoDaDobra && !naTela ? "hidden" : "show"}>
        {children}
      </Tag>
    );
  }

  // Paginas abertas pela navegacao do site: entrada animada como antes.
  return (
    <Tag className={className} variants={group} initial="hidden" whileInView="show" viewport={viewport}>
      {children}
    </Tag>
  );
}

export function RevealItem({ children, className, as = "div" }: Omit<Props, "as"> & { as?: "div" | "li" }) {
  const Tag = itemTags[as];
  return (
    <Tag className={className} variants={item}>
      {children}
    </Tag>
  );
}
