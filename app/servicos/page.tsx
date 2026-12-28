import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { Contato, Servicos, servicosTitulo } from "@/components/Sections";
import { areaAtendida, servicos } from "@/content/site";
import { metadadosPagina, siteUrl } from "@/lib/site";

const descricao =
  "Conheça os serviços da Mova Digital para criar e evoluir sua presença digital: desenvolvimento de sites, software sob medida e consultoria SEO e GEO.";

export const metadata: Metadata = metadadosPagina({ titulo: "Serviços", descricao, caminho: "/servicos" });

// Cada servico como Service ligado a organizacao, com os mesmos textos da pagina.
const dados = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Serviços da Mova Digital",
  itemListElement: servicos.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.titulo,
      description: s.pagina.resumo,
      serviceType: s.titulo,
      url: `${siteUrl}/servicos/${s.id}`,
      areaServed: areaAtendida.schema,
      provider: { "@id": `${siteUrl}/#organizacao` },
    },
  })),
};

export default function ServicosPage() {
  return (
    <>
      <JsonLd data={dados} />
      <PageHero pagina="Serviços" caminho="/servicos" titulo={servicosTitulo} />
      <Servicos cabecalho={false} />
      <Contato />
    </>
  );
}
