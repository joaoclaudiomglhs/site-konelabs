import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./GrupoSantaDuo.module.css";

const siteGrupoSanta = "https://gruposanta.com.br/";

export default function GrupoSantaDuo() {
  return (
    <section className={`container ${styles.secao}`} aria-labelledby="grupo-santa-destaque">
      <div className={styles.painel}>
        <div className={styles.texto}>
          <h2 className="h2" id="grupo-santa-destaque">Grupo Santa</h2>
          <p>Site da rede hospitalar com acesso a agendamentos e busca de unidades.</p>
          <div className={styles.acoes}>
            <Link href="/projetos/grupo-santa" className="btn btn-primary">
              Ver projeto <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
            </Link>
            <a href={siteGrupoSanta} target="_blank" rel="noopener noreferrer" className="btn">
              Abrir site <ArrowUpRight className="btn-icon icon-up-right" size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={styles.duo}>
          <div className={styles.tela}>
            <iframe src={siteGrupoSanta} title="Site do Grupo Santa na tela aberta do iPhone Duo"
              loading="lazy" referrerPolicy="no-referrer" tabIndex={-1} />
          </div>
          <span className={styles.dobra} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
