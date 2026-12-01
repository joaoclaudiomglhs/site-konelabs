import Link from "next/link";
import { ArrowRight, ChartNoAxesCombined, Search } from "lucide-react";
import PageHero from "@/components/PageHero";
import { ferramentaSeoGeo, ferramentaSerp } from "@/content/site";
import { metadadosPagina } from "@/lib/site";
import styles from "./ferramentas.module.css";

const caminho = "/ferramentas";
const titulo = "Ferramentas";
const descricao = "Ferramentas da Konelabs para analisar e melhorar seu site.";

export const metadata = metadadosPagina({ titulo, descricao, caminho });

export default function FerramentasPage() {
  return (
    <>
      <PageHero pagina={titulo} caminho={caminho} titulo={titulo} apoio={descricao} />
      <ul className={`container ${styles.lista}`} aria-label="Ferramentas disponíveis">
        {[{ ...ferramentaSeoGeo, Icone: Search }, { ...ferramentaSerp, Icone: ChartNoAxesCombined }].map(({ href, titulo, descricao, Icone }) => (
          <li key={href}>
            <Link href={href} className={styles.card}>
              <Icone className={styles.icone} size={40} aria-hidden="true" />
              <h2>{titulo}</h2>
              <p>{descricao}</p>
              <span className={styles.acao}>Abrir ferramenta <ArrowRight size={18} aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
