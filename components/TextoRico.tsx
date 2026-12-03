import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { padraoLink } from "@/lib/blog";

// Texto corrido com links no formato [texto](/caminho), como no Markdown.
// Links internos usam o Link do Next; externos abrem em outra aba.

export default function TextoRico({ texto }: { texto: string }) {
  const partes: ReactNode[] = [];
  let inicio = 0;
  for (const m of texto.matchAll(padraoLink)) {
    const [inteiro, rotulo, href] = m;
    const pos = m.index ?? 0;
    if (pos > inicio) partes.push(texto.slice(inicio, pos));
    partes.push(
      href.startsWith("/") ? (
        <Link key={pos} href={href}>
          {rotulo}
        </Link>
      ) : (
        <a key={pos} href={href} target="_blank" rel="noreferrer">
          {rotulo}
        </a>
      ),
    );
    inicio = pos + inteiro.length;
  }
  if (inicio < texto.length) partes.push(texto.slice(inicio));
  return <>{partes.map((p, i) => (typeof p === "string" ? <Fragment key={`t${i}`}>{p}</Fragment> : p))}</>;
}

