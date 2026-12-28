import Link from "next/link";
import Cover from "@/components/Cover";
import type { Projeto } from "@/content/site";

// O hover e o foco destacam a moldura da capa e o titulo (globals.css), sem mudar o tamanho de nada.
// A capa tem alt vazio porque o titulo do card ja nomeia o link.
export default function WorkCard({ projeto: p }: { projeto: Projeto }) {
  return (
    <Link href={`/projetos/${p.slug}`} className="work-card">
      <Cover src={p.capa} alt="" label={p.nome} />
      <div className="work-info">
        <h3>{p.nome}</h3>
        <p className="work-meta">
          {p.categoria} · {p.ano}
        </p>
      </div>
    </Link>
  );
}
