import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { ferramentaSeoGeo } from "@/content/site";
import { metadadosPagina, siteUrl } from "@/lib/site";
import Analisador from "./Analisador";
import GuiaAuditoria from "./GuiaAuditoria";
import styles from "./seo-geo.module.css";

const { href: caminho, titulo, descricao } = ferramentaSeoGeo;

const descricaoSeo = "Analise uma página gratuitamente. Confira rastreamento, indexação, velocidade, preparo para buscas com IA e respostas diretas (AEO), e teste se ChatGPT, Gemini, Perplexity e Claude citam o site.";

export const metadata = metadadosPagina({ titulo, descricao: descricaoSeo, caminho });

const marcas = [
  { nome: "Google", icone: "google-color" },
  { nome: "ChatGPT", icone: "openai" },
  { nome: "Gemini", icone: "gemini-color" },
  { nome: "Perplexity", icone: "perplexity-color" },
  { nome: "Claude", icone: "claude-color" },
];
const enderecoIcones = "https://unpkg.com/@lobehub/icons-static-svg@latest/icons";

export default function SeoGeoPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: titulo,
        description: descricaoSeo,
        url: `${siteUrl}${caminho}`,
        inLanguage: "pt-BR",
        isAccessibleForFree: true,
        publisher: { "@type": "Organization", name: "Konelabs", url: siteUrl },
      }} />
      <PageHero
        pagina={titulo} caminho={caminho} pai={{ nome: "Ferramentas", caminho: "/ferramentas" }}
        titulo={titulo} apoio={descricao}
        complemento={(
          <ul className={styles.marcasPesquisa} aria-label="Plataformas de busca e IA">
            {marcas.map(({ nome, icone }) => (
              <li key={nome}>
                <img src={`${enderecoIcones}/${icone}.svg`} alt="" width={24} height={24} />
                <span>{nome}</span>
              </li>
            ))}
          </ul>
        )}
      />
      <section className={`container ${styles.area}`} aria-label="Auditoria de página" data-clarity-mask="true">
        <Analisador />
      </section>
      <GuiaAuditoria />
    </>
  );
}
