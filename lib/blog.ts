import { posts, type Post } from "@/content/blog";

// Links no texto dos posts, no formato [texto](/caminho).
export const padraoLink = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// Texto sem a marcacao de link, para metadados e dados estruturados.
export const textoPuro = (texto: string) => texto.replace(padraoLink, "$1");

// Data por extenso em portugues, sem depender do fuso do servidor.
const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export function dataPorExtenso(iso: string) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${meses[mes - 1]} de ${ano}`;
}

// Todo o texto visivel do artigo, para contar palavras e estimar o tempo de leitura.
export function textoDoPost(p: Post) {
  const blocos = p.secoes.flatMap((s) => [
    s.titulo,
    ...s.blocos.flatMap((b) => {
      if (b.tipo === "p" || b.tipo === "subtitulo") return [b.texto];
      if (b.tipo === "lista") return b.itens;
      if (b.tipo === "exemplo") return [b.titulo, ...b.itens];
      return [b.legenda, ...b.cabecalho, ...b.linhas.flat()];
    }),
  ]);
  return textoPuro([p.resumo, ...p.pontosPrincipais, ...blocos, ...p.faq.flatMap((f) => [f.p, f.r])].join(" "));
}

export const contarPalavras = (texto: string) => texto.split(/\s+/).filter(Boolean).length;

// Cerca de 200 palavras por minuto, arredondado para cima.
export const minutosDeLeitura = (p: Post) => Math.max(1, Math.ceil(contarPalavras(textoDoPost(p)) / 200));

export const buscarPost = (slug: string) => posts.find((p) => p.slug === slug);
