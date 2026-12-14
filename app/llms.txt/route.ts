import { areaAtendida, contato, faq, perfis, hero, projetos, servicos, sobre } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { postsOrdenados } from "@/content/blog";

// llms.txt (llmstxt.org): resumo em Markdown para assistentes de IA, gerado do mesmo conteudo do site.
export const dynamic = "force-static";

// O que a Mova Digital entregou vem primeiro; a descricao do cliente so entra quando ja esta confirmada.
const descricaoProjeto = (p: (typeof projetos)[number]) => {
  const entrega = `${p.categoria} (${p.setor}, ${p.ano}).`;
  return p.descricao.toLowerCase().includes("pendente") ? entrega : `${entrega} ${p.descricao}`;
};

export function GET() {
  const linhas = [
    "# Mova Digital",
    "",
    `> ${hero.descricao}`,
    "",
    `${sobre.texto} Empresa fundada em 2018 por ${contato.pessoa}.`,
    "",
    `Área atendida: ${areaAtendida.texto}`,
    "",
    "## Serviços",
    "",
    ...servicos.flatMap((s) => [
      `### [${s.titulo}](${siteUrl}/servicos/${s.id})`,
      "",
      s.pagina.resumo,
      "",
      `Entregas: ${s.pagina.entregas.join("; ")}.`,
      "",
      ...s.pagina.faq.flatMap((f) => [`**${f.p}**`, "", f.r, ""]),
    ]),
    "## Projetos",
    "",
    ...projetos.map((p) => `- [${p.nome}](${siteUrl}/projetos/${p.slug}): ${descricaoProjeto(p)}`),
    "",
    "## Blog",
    "",
    ...postsOrdenados.map((p) => `- [${p.titulo}](${siteUrl}/blog/${p.slug}): ${p.resumo}`),
    "",
    "## Perguntas frequentes",
    "",
    ...faq.itens.flatMap((f) => [`### ${f.p}`, "", f.r, ""]),
    "## Páginas",
    "",
    `- [Início](${siteUrl}/)`,
    `- [Serviços](${siteUrl}/servicos)`,
    `- [Projetos](${siteUrl}/projetos)`,
    `- [Blog](${siteUrl}/blog): artigos sobre sites, software sob medida, UX, SEO e GEO`,
    `- [Sobre](${siteUrl}/sobre)`,
    `- [Contato](${siteUrl}/contato): solicite uma proposta`,
    `- [Ferramentas](${siteUrl}/ferramentas): análise gratuita de SEO e GEO e analisador de SERP`,
    "",
    "## Contato",
    "",
    `- E-mail: ${contato.email}`,
    `- Telefone e WhatsApp: ${contato.telefone}`,
    ...perfis.map((p) => `- ${p.nome}: ${p.url}`),
    "",
  ];
  return new Response(linhas.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
