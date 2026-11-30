import { Clientes, Contato, Faq, Hero, Projetos, Servicos, Sobre } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import PageLoader from "@/components/PageLoader";
import { contato, faq, hero, servicos } from "@/content/site";
import type { Viewport } from "next";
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
      description: hero.apoio,
      foundingDate: "2018",
      email: contato.email,
      telephone: contato.telefone,
      areaServed: "BR",
      knowsAbout: servicos.map((s) => s.titulo),
      founder: { "@type": "Person", name: contato.pessoa, url: contato.site },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: `${siteUrl}/`,
      name: siteNome,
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

// Teste do tema claro: so a home usa. O marcador .tema-claro troca os tokens em :root (ver globals.css),
// entao header, rodape e fundo animado acompanham sem mudar as outras paginas.
export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function Home() {
  return (
    <div className="tema-claro">
      <PageLoader />
      <JsonLd data={dados} />
      <Hero />
      <Servicos />
      <Projetos />
      <Clientes />
      <Sobre />
      <Faq />
      <Contato />
    </div>
  );
}
