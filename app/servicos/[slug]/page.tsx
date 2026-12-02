import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CaseSection from "@/components/CaseSection";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import WorkCard from "@/components/WorkCard";
import { Contato } from "@/components/Sections";
import { areaAtendida, ctaProjeto, projetos, servicos } from "@/content/site";
import { metadadosPagina, siteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// Apenas os servicos cadastrados em content/site.ts existem. Qualquer outro endereco cai na pagina 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = servicos.find((x) => x.id === slug);
  if (!s) return {};
  return metadadosPagina({ titulo: s.pagina.tituloSeo, descricao: s.pagina.descricaoSeo, caminho: `/servicos/${s.id}` });
}

export default async function ServicoPage({ params }: Params) {
  const { slug } = await params;
  const index = servicos.findIndex((x) => x.id === slug);
  if (index === -1) notFound();

  const s = servicos[index];
  const { pagina } = s;
  const url = `${siteUrl}/servicos/${s.id}`;
  const relacionados = (pagina.projetos ?? [])
    .map((slugProjeto) => projetos.find((p) => p.slug === slugProjeto))
    .filter((p) => p !== undefined);
  const outros = servicos.filter((x) => x.id !== s.id);

  // Servico e perguntas frequentes com os mesmos textos visiveis na pagina.
  const dados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servico`,
        name: s.titulo,
        alternateName: pagina.sinonimos,
        description: pagina.resumo,
        serviceType: s.titulo,
        url,
        areaServed: areaAtendida.schema,
        provider: { "@id": `${siteUrl}/#organizacao` },
        audience: { "@type": "BusinessAudience", audienceType: pagina.paraQuem },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${s.titulo}: o que entregamos`,
          itemListElement: pagina.entregas.map((e) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: e } })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: pagina.faq.map((f) => ({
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
      <PageHero
        pagina={s.titulo}
        caminho={`/servicos/${s.id}`}
        pai={{ nome: "Serviços", caminho: "/servicos" }}
        titulo={pagina.h1}
        apoio={pagina.resumo}
        complemento={
          <div className="service-page-actions">
            <Link className="btn btn-primary" href={ctaProjeto.href}>
              {ctaProjeto.label}
              <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
            </Link>
            {pagina.recurso && (
              <Link className="btn" href={pagina.recurso.href}>
                {pagina.recurso.label}
                <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        }
      />

      <div className="container case-sections service-sections">
        <CaseSection id="o-que-e" tag="O serviço" titulo={`O que é ${s.titulo.charAt(0).toLowerCase()}${s.titulo.slice(1)}`}>
          {pagina.oQueE.map((t) => (
            <p key={t} className="case-text">{t}</p>
          ))}
        </CaseSection>

        <CaseSection id="entregas" tag="Entregas" titulo="O que entregamos">
          <ul className="case-deliverables">
            {pagina.entregas.map((e) => (
              <li key={e}>
                <Check size={20} aria-hidden="true" color="var(--success)" />
                {e}
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection id="para-quem" tag="Para quem" titulo="Para quem é este serviço">
          <p className="case-text">{pagina.paraQuem}</p>
          <p className="case-text">{areaAtendida.texto}</p>
        </CaseSection>

        <CaseSection id="como-funciona" tag="Processo" titulo="Como funciona">
          <ol className="service-steps">
            {pagina.etapas.map((e) => (
              <li key={e.titulo}>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        {pagina.recurso && (
          <CaseSection id="analise-gratuita" tag="Ferramenta" titulo="Comece por uma análise gratuita">
            <p className="case-text">{pagina.recurso.texto}</p>
            <Link className="link-arrow" href={pagina.recurso.href}>
              {pagina.recurso.label}
              <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
            </Link>
          </CaseSection>
        )}

        {relacionados.length > 0 && (
          <section className="case-section" aria-labelledby="projetos-relacionados">
            <div className="section-head">
              <p className="tag">Projetos</p>
              <h2 className="case-h2" id="projetos-relacionados">Projetos deste serviço</h2>
            </div>
            <ul className="works-grid">
              {relacionados.map((p) => (
                <li key={p.slug}>
                  <WorkCard projeto={p} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <CaseSection id="perguntas" tag="FAQ" titulo={`Perguntas frequentes sobre ${s.titulo.charAt(0).toLowerCase()}${s.titulo.slice(1)}`}>
          <FaqList itens={pagina.faq} />
        </CaseSection>

        <nav className="project-nav" aria-label="Outros serviços">
          {outros.map((o) => (
            <Link key={o.id} href={`/servicos/${o.id}`}>
              <span>Outro serviço</span>
              <strong>{o.titulo}</strong>
            </Link>
          ))}
        </nav>
      </div>
      <Contato />
    </>
  );
}
