import { ChartNoAxesCombined, Search, type LucideIcon } from "lucide-react";
import styles from "./AppIcon.module.css";

export type TemaIcone = "verde" | "grafite";
export type IconeApp = { Icone: LucideIcon; tema: TemaIcone };

// Icone de cada ferramenta, usado na pagina de ferramentas e no menu.
export const iconeSeoGeo: IconeApp = { Icone: Search, tema: "verde" };
export const iconeSerp: IconeApp = { Icone: ChartNoAxesCombined, tema: "grafite" };

// Icone de app no estilo de loja: quadrado de cantos continuos, degradê da marca e simbolo Lucide.
// E decorativo: o nome do app sempre aparece em texto ao lado.
export default function AppIcon({ Icone, tema, tamanho, className }: IconeApp & { tamanho: "sm" | "md" | "lg"; className?: string }) {
  return (
    <span className={[styles.appIcon, styles[`tema-${tema}`], styles[`icone-${tamanho}`], className].filter(Boolean).join(" ")} aria-hidden="true">
      <Icone strokeWidth={2.25} />
    </span>
  );
}
