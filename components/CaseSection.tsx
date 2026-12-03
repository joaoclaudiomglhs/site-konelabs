import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/Reveal";

// Bloco de conteudo em duas colunas: tag e H2 a esquerda, texto a direita.
// Usado nos cases de projeto e nas paginas de servico.
export default function CaseSection({ id, tag, titulo, children }: { id: string; tag: string; titulo: string; children: ReactNode }) {
  return (
    <section className="case-section" aria-labelledby={id}>
      <RevealGroup className="case-row">
        <RevealItem className="case-head">
          <p className="tag">{tag}</p>
          <h2 className="case-h2" id={id}>
            {titulo}
          </h2>
        </RevealItem>
        <RevealItem className="case-body">{children}</RevealItem>
      </RevealGroup>
    </section>
  );
}
