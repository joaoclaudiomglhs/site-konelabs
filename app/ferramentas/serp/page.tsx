import PageHero from "@/components/PageHero";
import { ferramentaSerp } from "@/content/site";
import { metadadosPagina } from "@/lib/site";
import AnalisadorSerp from "./AnalisadorSerp";
import styles from "./serp.module.css";

const { href: caminho, titulo, descricao } = ferramentaSerp;
export const metadata = metadadosPagina({ titulo, descricao, caminho });

export default function SerpPage() {
  return (
    <>
      <PageHero pagina={titulo} caminho={caminho} titulo={titulo} apoio={descricao}
        pai={{ nome: "Ferramentas", caminho: "/ferramentas" }} />
      <section className={`container ${styles.area}`} aria-label="Análise da busca orgânica" data-clarity-mask="true">
        <AnalisadorSerp automatico={Boolean(process.env.SERPAPI_KEY)} />
        <section className={styles.metodo}>
          <h2>O que o Analisador de SERP acompanha?</h2>
          <p>A ferramenta acompanha a melhor posição de um domínio nos dez primeiros resultados orgânicos do Google para uma palavra-chave. A posição 1 é a mais alta. Anúncios, mapas e outros módulos ficam fora da contagem.</p>
          <p>Cada consulta ou registro manual adiciona uma medição ao histórico deste navegador. A série é específica para a combinação de palavra-chave, domínio, região e dispositivo.</p>
        </section>
      </section>
    </>
  );
}
