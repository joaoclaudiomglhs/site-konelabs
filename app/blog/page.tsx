import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Contato } from "@/components/Sections";
import { blog, postsOrdenados } from "@/content/blog";
import { servicos } from "@/content/site";
import { dataPorExtenso, minutosDeLeitura } from "@/lib/blog";
import { metadadosPagina, siteNome, siteUrl } from "@/lib/site";

const caminho = "/blog";

export const metadata: Metadata = metadadosPagina({ titulo: blog.titulo, descricao: blog.descricao, caminho });

const dados = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${siteUrl}${caminho}#blog`,
  name: `${blog.titulo} da ${siteNome}`,
  url: `${siteUrl}${caminho}`,
  description: blog.descricao,
  inLanguage: "pt-BR",
  publisher: { "@id": `${siteUrl}/#organizacao` },
  blogPost: postsOrdenados.map((p) => ({
    "@type": "BlogPosting",
    "@id": `${siteUrl}/blog/${p.slug}#artigo`,
    headline: p.titulo,
    url: `${siteUrl}/blog/${p.slug}`,
    datePublished: p.publicadoEm,
    dateModified: p.atualizadoEm,
  })),
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={dados} />
      <PageHero pagina={blog.titulo} caminho={caminho} titulo={blog.h1} apoio={blog.descricao} />
      <div className="container blog-lista-wrap">
        {postsOrdenados.length === 0 ? (
          <div className="pending">
            <p className="pending-title">Nenhum artigo publicado ainda</p>
            <p>
              Enquanto isso, conheça os <Link href="/servicos">serviços da Mova Digital</Link>.
            </p>
          </div>
        ) : (
          <ul className="blog-lista" aria-label="Artigos">
            {postsOrdenados.map((p) => {
              const servico = servicos.find((s) => s.id === p.servico);
              return (
                <li key={p.slug}>
                  <article className="blog-item">
                    <p className="blog-meta">
                      {servico && <span>{servico.titulo}</span>}
                      <time dateTime={p.publicadoEm}>{dataPorExtenso(p.publicadoEm)}</time>
                      <span>{minutosDeLeitura(p)} min de leitura</span>
                    </p>
                    <h2>
                      <Link href={`/blog/${p.slug}`} className="blog-item-link">
                        {p.titulo}
                      </Link>
                    </h2>
                    <p className="blog-item-resumo">{p.descricaoSeo}</p>
                    <span className="blog-item-acao" aria-hidden="true">
                      Ler artigo <ArrowRight size={18} />
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <Contato />
    </>
  );
}
