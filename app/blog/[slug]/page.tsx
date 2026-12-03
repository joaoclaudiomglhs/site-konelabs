import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PostConteudo from "@/components/PostConteudo";
import { Contato } from "@/components/Sections";
import { blog, postsOrdenados } from "@/content/blog";
import { ctaProjeto, servicos } from "@/content/site";
import { buscarPost, contarPalavras, dataPorExtenso, minutosDeLeitura, textoDoPost } from "@/lib/blog";
import { metadadosPagina, ogImagem, siteNome, siteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// Apenas os posts cadastrados em content/blog.ts existem. Qualquer outro endereco cai na pagina 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return postsOrdenados.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = buscarPost(slug);
  if (!p) return {};
  const base = metadadosPagina({ titulo: p.tituloSeo, descricao: p.descricaoSeo, caminho: `/blog/${p.slug}` });
  return {
    ...base,
    keywords: p.palavrasChave,
    authors: [{ name: p.autor.nome, url: p.autor.url }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: p.publicadoEm,
      modifiedTime: p.atualizadoEm,
      authors: [p.autor.nome],
      section: blog.titulo,
      tags: p.palavrasChave,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const p = buscarPost(slug);
  if (!p) notFound();

  const url = `${siteUrl}/blog/${p.slug}`;
  const servico = servicos.find((s) => s.id === p.servico);
  const outros = postsOrdenados.filter((x) => x.slug !== p.slug).slice(0, 2);
  const atualizado = p.atualizadoEm !== p.publicadoEm;

  // Artigo e perguntas frequentes com os mesmos textos visiveis na pagina.
  const dados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#artigo`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        headline: p.titulo,
        alternativeHeadline: p.tituloSeo,
        description: p.descricaoSeo,
        abstract: p.resumo,
        image: [`${siteUrl}${ogImagem.url}`],
        datePublished: p.publicadoEm,
        dateModified: p.atualizadoEm,
        inLanguage: "pt-BR",
        wordCount: contarPalavras(textoDoPost(p)),
        keywords: p.palavrasChave.join(", "),
        articleSection: blog.titulo,
        author: { "@type": "Person", name: p.autor.nome, ...(p.autor.url ? { url: p.autor.url } : {}) },
        publisher: { "@id": `${siteUrl}/#organizacao` },
        isPartOf: { "@id": `${siteUrl}/blog#blog` },
        ...(servico ? { about: { "@type": "Service", name: servico.titulo, url: `${siteUrl}/servicos/${servico.id}`, provider: { "@id": `${siteUrl}/#organizacao` } } } : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: p.faq.map((f) => ({
          "@type": "Question",
          name: f.p,
          acceptedAnswer: { "@type": "Answer", text: f.r },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={dados} />
      {/* O artigo inclui o topo da pagina, para o H1 ficar dentro do article. */}
      <article>
      <PageHero
        pagina={p.tituloSeo}
        caminho={`/blog/${p.slug}`}
        pai={{ nome: blog.titulo, caminho: "/blog" }}
        titulo={p.titulo}
        complemento={
          <p className="blog-meta">
            <span>
              Por {p.autor.url ? <a href={p.autor.url} target="_blank" rel="noreferrer">{p.autor.nome}</a> : p.autor.nome}
            </span>
            <span>
              Publicado em <time dateTime={p.publicadoEm}>{dataPorExtenso(p.publicadoEm)}</time>
            </span>
            {atualizado && (
              <span>
                Atualizado em <time dateTime={p.atualizadoEm}>{dataPorExtenso(p.atualizadoEm)}</time>
              </span>
            )}
            <span>{minutosDeLeitura(p)} min de leitura</span>
          </p>
        }
      />

      <div className="container post">
        <div className="post-corpo">
          <p className="post-resumo">{p.resumo}</p>

          <section className="post-pontos" aria-labelledby="pontos-principais">
            <h2 id="pontos-principais">Pontos principais</h2>
            <ul className="post-lista">
              {p.pontosPrincipais.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <nav className="post-indice" aria-labelledby="indice-titulo">
            <p id="indice-titulo" className="post-indice-titulo">Neste artigo</p>
            <ul>
              {p.secoes.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.titulo}</a>
                </li>
              ))}
              <li>
                <a href="#perguntas">Perguntas frequentes</a>
              </li>
            </ul>
          </nav>

          {p.secoes.map((s) => (
            <section key={s.id} className="post-secao" aria-labelledby={s.id}>
              <h2 id={s.id}>{s.titulo}</h2>
              <PostConteudo blocos={s.blocos} />
            </section>
          ))}

          <section className="post-secao" aria-labelledby="perguntas">
            <h2 id="perguntas">Perguntas frequentes</h2>
            <FaqList itens={p.faq} />
          </section>

          {p.fontes && p.fontes.length > 0 && (
            <section className="post-fontes" aria-labelledby="fontes">
              <h2 id="fontes">Fontes</h2>
              <ul>
                {p.fontes.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          )}

          {servico && (
            <aside className="post-servico card-raised" aria-labelledby="servico-relacionado">
              <p className="blog-meta">Serviço relacionado</p>
              <h2 id="servico-relacionado">{servico.titulo}</h2>
              <p>{servico.pagina.resumo}</p>
              <div className="service-page-actions">
                <Link className="btn btn-primary" href={ctaProjeto.href}>
                  {ctaProjeto.label}
                  <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
                </Link>
                <Link className="btn" href={`/servicos/${servico.id}`}>
                  Conhecer o serviço
                  <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          )}
        </div>

        <nav className="project-nav" aria-label={outros.length ? "Outros artigos" : "Voltar ao blog"}>
          {outros.length ? (
            outros.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`}>
                <span>Outro artigo</span>
                <strong>{o.tituloSeo}</strong>
              </Link>
            ))
          ) : (
            <Link href="/blog">
              <span>Blog</span>
              <strong>Todos os artigos da {siteNome}</strong>
            </Link>
          )}
        </nav>
      </div>
      </article>
      <Contato />
    </>
  );
}
