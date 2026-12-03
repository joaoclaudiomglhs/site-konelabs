import TextoRico from "@/components/TextoRico";
import type { BlocoPost } from "@/content/blog";

// Blocos de conteudo de um artigo do blog (content/blog.ts).
export default function PostConteudo({ blocos }: { blocos: BlocoPost[] }) {
  return blocos.map((b, i) => {
    switch (b.tipo) {
      case "p":
        return (
          <p key={i}>
            <TextoRico texto={b.texto} />
          </p>
        );
      case "subtitulo":
        return <h3 key={i}>{b.texto}</h3>;
      case "lista": {
        const Lista = b.ordenada ? "ol" : "ul";
        return (
          <Lista key={i} className="post-lista">
            {b.itens.map((item) => (
              <li key={item}>
                <TextoRico texto={item} />
              </li>
            ))}
          </Lista>
        );
      }
      case "exemplo":
        return (
          <div key={i} className="post-exemplo">
            <p className="post-exemplo-titulo">{b.titulo}</p>
            <ul>
              {b.itens.map((item) => (
                <li key={item}>
                  <TextoRico texto={item} />
                </li>
              ))}
            </ul>
          </div>
        );
      case "tabela":
        // Rola dentro do proprio bloco quando nao cabe na tela, sem rolagem horizontal na pagina.
        return (
          <div key={i} className="post-tabela" role="region" aria-label={b.legenda} tabIndex={0}>
            <table>
              <caption>{b.legenda}</caption>
              <thead>
                <tr>
                  {b.cabecalho.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.linhas.map((linha) => (
                  <tr key={linha.join("|")}>
                    {linha.map((c, j) =>
                      j === 0 ? (
                        <th key={j} scope="row">
                          {c}
                        </th>
                      ) : (
                        <td key={j}>{c}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  });
}
