import type { LucideIcon } from "lucide-react";
import styles from "./ferramentas.module.css";

export type TemaIcone = "verde" | "grafite";

// Icone de app no estilo de loja: quadrado de cantos continuos, degradê da marca e simbolo Lucide.
// E decorativo: o nome do app sempre aparece em texto ao lado.
export default function AppIcon({ Icone, tema, tamanho }: { Icone: LucideIcon; tema: TemaIcone; tamanho: "md" | "lg" }) {
  return (
    <span className={`${styles.appIcon} ${styles[`tema-${tema}`]} ${styles[`icone-${tamanho}`]}`} aria-hidden="true">
      <Icone strokeWidth={2.25} />
    </span>
  );
}
