import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ferramentaSeoGeo, ferramentaSerp } from "@/content/site";
import { metadadosPagina } from "@/lib/site";
import AppIcon, { iconeSeoGeo, iconeSerp, type IconeApp } from "@/components/AppIcon";
import styles from "./ferramentas.module.css";

const caminho = "/ferramentas";
const titulo = "Ferramentas";
const descricao = "Ferramentas da Mova Digital para analisar e melhorar seu site.";

export const metadata = metadadosPagina({ titulo, descricao, caminho });

type App = IconeApp & { href: string; nome: string; categoria: string; descricao: string };

// Cada ferramenta aparece como um app: nome curto, categoria e icone proprio.
const apps: App[] = [
  { ...ferramentaSeoGeo, nome: "Análise de SEO e GEO", categoria: "SEO e buscas com IA · Gratuita", ...iconeSeoGeo },
  { ...ferramentaSerp, nome: "Analisador de SERP", categoria: "Posição no Google", ...iconeSerp },
];

const destaque = apps[0];

export default function FerramentasPage() {
  return (
    <>
      <PageHero pagina={titulo} caminho={caminho} titulo={titulo} apoio={descricao} />

      <div className={`container ${styles.loja}`}>
        <section aria-labelledby="destaque-titulo">
          <h2 id="destaque-titulo" className={styles.secaoTitulo}>Em destaque</h2>
          <Link href={destaque.href} className={styles.destaque}>
            <div className={styles.destaqueTexto}>
              <h3>{destaque.nome}</h3>
              <p>{destaque.descricao}</p>
              <span className={styles.abrir}>Abrir</span>
            </div>
            <AppIcon Icone={destaque.Icone} tema={destaque.tema} tamanho="lg" className={styles.destaqueIcone} />
          </Link>
        </section>

        <section aria-labelledby="todas-titulo">
          <h2 id="todas-titulo" className={styles.secaoTitulo}>Todas as ferramentas</h2>
          <ul className={styles.lista}>
            {apps.map(({ href, nome, categoria, descricao, Icone, tema }) => (
              <li key={href}>
                <Link href={href} className={styles.app}>
                  <AppIcon Icone={Icone} tema={tema} tamanho="md" className={styles.appIconeLista} />
                  <div className={styles.appTexto}>
                    <h3>{nome}</h3>
                    <span className={styles.categoria}>{categoria}</span>
                    <span className={styles.appDescricao}>{descricao}</span>
                  </div>
                  <span className={styles.abrir}>Abrir</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
