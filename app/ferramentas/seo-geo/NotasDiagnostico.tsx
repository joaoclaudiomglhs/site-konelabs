"use client";

import { useEffect, useState } from "react";
import { MessageCircleQuestion, Monitor, Search, Smartphone, Sparkles } from "lucide-react";
import type { Diagnostico } from "@/lib/diagnostico-seo";
import styles from "./seo-geo.module.css";

type Falha = "cota" | "tempo" | "erro" | null;
type Velocidade = { celular: number | null; computador: number | null; falhas?: { celular: Falha; computador: Falha } };

const textosFalha: Record<Exclude<Falha, null>, string> = {
  cota: "Limite de medições do Google atingido",
  tempo: "A medição demorou mais que o limite",
  erro: "Medição indisponível",
};
const segmentos = 39;

function faixa(nota: number) {
  if (nota >= 90) return { cor: styles.notaBoa, texto: "Bom" };
  if (nota >= 50) return { cor: styles.notaMedia, texto: "Pode melhorar" };
  return { cor: styles.notaBaixa, texto: "Precisa de atenção" };
}

export default function NotasDiagnostico({ diagnostico }: { diagnostico: Diagnostico }) {
  const [velocidade, setVelocidade] = useState<Velocidade | null>(null);
  const { url, notaGeral, seo, geo, aeo, totalAvaliados } = diagnostico;
  const geral = faixa(notaGeral);
  const paginaPsi = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}`;

  useEffect(() => {
    const controle = new AbortController();
    fetch("/api/seo-geo/velocidade", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
      signal: controle.signal,
    }).then(async (resposta) => {
      const notas: Velocidade = resposta.ok ? await resposta.json() : { celular: null, computador: null };
      if (!controle.signal.aborted) setVelocidade(notas);
    }).catch(() => {
      if (!controle.signal.aborted) setVelocidade({ celular: null, computador: null });
    });
    return () => controle.abort();
  }, [url]);

  const notas = [
    { titulo: "SEO técnico", Icone: Search, valor: seo.pontuacao, medindo: false, falha: null as Falha },
    { titulo: "Preparo para IA · GEO", Icone: Sparkles, valor: geo.pontuacao, medindo: false, falha: null as Falha },
    { titulo: "Respostas diretas · AEO", Icone: MessageCircleQuestion, valor: aeo.pontuacao, medindo: false, falha: null as Falha },
    { titulo: "Velocidade no celular", Icone: Smartphone, valor: velocidade?.celular ?? null, medindo: !velocidade, falha: velocidade?.falhas?.celular ?? null },
    { titulo: "Velocidade no computador", Icone: Monitor, valor: velocidade?.computador ?? null, medindo: !velocidade, falha: velocidade?.falhas?.computador ?? null },
  ];

  return (
    <section className={styles.notas} aria-label="Notas da auditoria">
      <div className={`${styles.card} ${styles.notaDestaque}`}>
        <div>
          <h3>Nota geral</h3>
          <p className={geral.cor}>{geral.texto}</p>
          <p className={styles.notaExplicacao}>{totalAvaliados} verificações automáticas conclusivas. Velocidade medida à parte.</p>
        </div>
        <div className={`${styles.arco} ${geral.cor}`} role="meter"
          aria-label={`Nota geral. ${geral.texto}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={notaGeral}>
          <svg viewBox="0 0 220 119" aria-hidden="true">
            {Array.from({ length: segmentos }, (_, i) => (
              <line key={i} x1="110" x2="110" y1="7" y2="27"
                transform={`rotate(${-90 + 180 * i / (segmentos - 1)} 110 110)`}
                className={i < Math.round(notaGeral * segmentos / 100) ? styles.tracoAtivo : styles.trilhaNota}
                strokeWidth="5" strokeLinecap="round" />
            ))}
          </svg>
          <span aria-hidden="true">{notaGeral}</span>
        </div>
      </div>

      <div className={styles.gradeNotas}>
        {notas.map(({ titulo, Icone, valor, medindo, falha }) => {
          const estado = valor === null ? null : faixa(valor);
          return (
            <article key={titulo} className={`${styles.card} ${styles.cartaoNota}`}>
              <Icone size={30} aria-hidden="true" />
              <h3>{titulo}</h3>
              <div className={`${styles.anelNota} ${estado?.cor ?? ""}`}
                role={valor === null ? undefined : "meter"}
                aria-label={valor === null ? undefined : `${titulo}. ${estado?.texto}`}
                aria-valuemin={valor === null ? undefined : 0} aria-valuemax={valor === null ? undefined : 100}
                aria-valuenow={valor ?? undefined}>
                <svg viewBox="0 0 96 96" aria-hidden="true">
                  <circle className={styles.trilhaNota} cx="48" cy="48" r="42" />
                  {valor !== null && valor > 0 && <circle className={styles.tracoAtivo} cx="48" cy="48" r="42" pathLength="100"
                    strokeDasharray={`${valor} 100`} strokeLinecap="round" transform="rotate(-90 48 48)" />}
                </svg>
                <span aria-hidden="true">{valor ?? "–"}</span>
              </div>
              <p aria-live={valor === null || titulo.startsWith("Velocidade") ? "polite" : undefined}>
                {estado?.texto ?? (medindo ? "Medindo…" : textosFalha[falha ?? "erro"])}
                {valor === null && !medindo && <> · <a href={paginaPsi} target="_blank" rel="noopener noreferrer">Testar no PageSpeed</a></>}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
