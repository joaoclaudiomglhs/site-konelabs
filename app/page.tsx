import { Clientes, Contato, Faq, Hero, Projetos, Servicos, Sobre } from "@/components/Sections";
import HeroArt from "@/components/HeroArt";
import JsonLd from "@/components/JsonLd";
import PageLoader from "@/components/PageLoader";
import { areaAtendida, contato, faq, hero, perfis, rodape, servicos } from "@/content/site";
import { siteNome, siteUrl } from "@/lib/site";

// Organizacao, site e perguntas frequentes, com os mesmos dados que aparecem na pagina.
const dados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organizacao`,
      name: siteNome,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/apple-icon.png`,
      description: hero.descricao,
      slogan: rodape.lema,
      foundingDate: "2018",
      taxID: rodape.cnpj,
      email: contato.email,
      telephone: contato.telefone,
      areaServed: areaAtendida.schema,
      sameAs: perfis.map((p) => p.url),
      knowsAbout: [...servicos.map((s) => s.titulo), "Sistemas SaaS", "Produtos digitais", "Inteligência artificial"],
      founder: { "@type": "Person", name: contato.pessoa, url: contato.site },
      // Mesmos servicos da pagina /servicos, para buscadores e assistentes de IA ligarem a empresa ao que ela oferece.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da Mova Digital",
        itemListElement: servicos.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.titulo, description: s.pagina.resumo, url: `${siteUrl}/servicos/${s.id}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: `${siteUrl}/`,
      name: siteNome,
      description: hero.descricao,
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#organizacao` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.itens.map((f) => ({
        "@type": "Question",
        name: f.p,
        acceptedAnswer: { "@type": "Answer", text: f.r },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <PageLoader />
      <JsonLd data={dados} />
      <Hero />
      <Servicos />
      <Projetos />
      <Clientes />
      <Sobre />
      <Faq />
      <Contato />
      <section className="container secao-ilustracao" aria-label="Ilustração da Mova Digital">
        <div className="ilustracao-encerramento">
          <HeroArt />
        </div>
      </section>
    </>
  );
}
