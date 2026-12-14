import FormularioProposta from "./FormularioProposta";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Contato, Faq } from "@/components/Sections";
import { areaAtendida, chamadaContato, contato } from "@/content/site";
import { metadadosPagina, siteNome, siteUrl } from "@/lib/site";

const descricao = "Solicite uma proposta da Mova Digital para desenvolvimento de sites, software sob medida ou consultoria SEO e GEO.";

export const metadata: Metadata = metadadosPagina({ titulo: "Contato", descricao, caminho: "/contato" });

const dados = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contato da Mova Digital",
  url: `${siteUrl}/contato`,
  description: descricao,
  mainEntity: {
    "@type": "Organization",
    "@id": `${siteUrl}/#organizacao`,
    name: siteNome,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contato.email,
      telephone: contato.telefone,
      areaServed: areaAtendida.schema,
      availableLanguage: "Portuguese",
    },
  },
};

export default function ContatoPage() {
  return (
    <>
      <JsonLd data={dados} />
      <PageHero pagina="Contato" caminho="/contato" titulo={chamadaContato.titulo} apoio={chamadaContato.texto} />
      <FormularioProposta />
      <Contato cabecalho={false} />
      <Faq />
    </>
  );
}
