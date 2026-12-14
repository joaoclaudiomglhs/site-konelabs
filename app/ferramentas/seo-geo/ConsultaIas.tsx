"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { ChevronDown, CircleAlert, CircleCheck, CircleHelp, CircleX, LoaderCircle, Send } from "lucide-react";
import type { ResultadoIa } from "@/lib/consulta-ias";
import CopyButton from "@/components/CopyButton";
import styles from "./seo-geo.module.css";

type Resposta = { pergunta: string; dominio: string; restantes: number; resultados: ResultadoIa[] };

const enderecoIcones = "https://unpkg.com/@lobehub/icons-static-svg@latest/icons";
const icones: Record<ResultadoIa["id"], string> = {
  chatgpt: "openai",
  gemini: "gemini-color",
  perplexity: "perplexity-color",
  claude: "claude-color",
};

function situacao(r: ResultadoIa) {
  if (r.estado === "sem-chave") return { rotulo: "Consulta não configurada", Icone: CircleHelp, classe: styles.neutro };
  if (r.estado === "erro") return { rotulo: "Sem resposta", Icone: CircleHelp, classe: styles.neutro };
  if (r.citado) return { rotulo: "Site usado como fonte", Icone: CircleCheck, classe: styles.ok };
  if (r.mencionado) return { rotulo: "Marca mencionada, sem link", Icone: CircleAlert, classe: styles.ajuste };
  return { rotulo: "Site não apareceu", Icone: CircleX, classe: styles.notaBaixa };
}

// Relatorio em texto simples para registrar o teste, como recomendam os guias: data, pergunta e fontes citadas.
function relatorio({ pergunta, dominio, resultados }: Resposta) {
  return [
    `Consulta às IAs sobre ${dominio}`,
    `Data: ${new Date().toLocaleString("pt-BR")}`,
    `Pergunta: ${pergunta}`,
    ...resultados.flatMap((r) => [
      "",
      `${r.nome} (${r.modelo}): ${situacao(r).rotulo}`,
      ...(r.fontes.length ? ["Fontes:", ...r.fontes.map((f) => `- ${f.dominio || f.url}: ${f.url}`)] : []),
    ]),
  ].join("\n");
}

export default function ConsultaIas({ url, marca }: { url: string; marca: string }) {
  const id = useId();
  const [disponivel, setDisponivel] = useState<{ configuradas: number; limite: number } | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [resposta, setResposta] = useState<Resposta | null>(null);

  useEffect(() => {
    const controle = new AbortController();
    fetch("/api/seo-geo/ias", { signal: controle.signal })
      .then((r) => (r.ok ? r.json() : { configuradas: 0, limite: 0 }))
      .then((dados) => { if (!controle.signal.aborted) setDisponivel(dados); })
      .catch(() => { if (!controle.signal.aborted) setDisponivel({ configuradas: 0, limite: 0 }); });
    return () => controle.abort();
  }, []);

  async function consultar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (carregando) return;
    const dados = new FormData(evento.currentTarget);
    setCarregando(true);
    setErro("");
    setResposta(null);
    try {
      const r = await fetch("/api/seo-geo/ias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, pergunta: dados.get("pergunta"), marca: dados.get("marca") }),
        signal: AbortSignal.timeout(70000),
      });
      const corpo: Resposta | { erro: string } = await r.json();
      if ("erro" in corpo) setErro(corpo.erro);
      else setResposta(corpo);
    } catch {
      setErro("Não foi possível concluir a consulta. Tente novamente em instantes.");
    } finally {
      setCarregando(false);
    }
  }

  const inativo = disponivel !== null && disponivel.configuradas === 0;
  const consultadas = resposta?.resultados.filter((r) => r.estado === "ok") ?? [];
  const citadas = consultadas.filter((r) => r.citado).length;

  return (
    <section className={`${styles.card} ${styles.consultaIas}`} aria-labelledby={`${id}-titulo`}>
      <h3 id={`${id}-titulo`}>Teste real nas IAs</h3>
      <p className={styles.url}>
        Faça uma pergunta que seu cliente faria. A mesma pergunta vai para ChatGPT, Gemini, Perplexity e Claude com busca na web ativada, e o relatório mostra se cada um cita {new URL(url).hostname} como fonte.
      </p>
      {inativo ? (
        <p className={styles.capturaAviso}>A consulta direta às IAs ainda não está ativa neste site. Enquanto isso, faça a pergunta em cada plataforma e anote as fontes citadas.</p>
      ) : (
        <form onSubmit={consultar} className={styles.formIas}>
          <div>
            <label htmlFor={`${id}-pergunta`}>Pergunta</label>
            <textarea id={`${id}-pergunta`} name="pergunta" rows={2} minLength={8} maxLength={300} required readOnly={carregando}
              placeholder="Ex.: Quem desenvolve sites otimizados para buscadores e IA?" aria-describedby={`${id}-ajuda`} />
          </div>
          <div>
            <label htmlFor={`${id}-marca`}>Nome da marca</label>
            <input id={`${id}-marca`} name="marca" type="text" maxLength={80} defaultValue={marca} readOnly={carregando} />
          </div>
          <p id={`${id}-ajuda`} className={styles.url}>
            Cada resposta é única e pode mudar com o tempo. {disponivel?.limite ? `Limite de ${disponivel.limite} consultas por dia.` : ""}
          </p>
          <button className="btn" type="submit" disabled={carregando || disponivel === null}>
            {carregando ? <LoaderCircle className={styles.girando} size={20} aria-hidden="true" /> : <Send size={20} aria-hidden="true" />}
            {carregando ? "Consultando as IAs" : "Consultar as IAs"}
          </button>
        </form>
      )}
      <div role="status" className={styles.status}>
        {carregando ? "Consultando ChatGPT, Gemini, Perplexity e Claude. Isso pode levar até um minuto." : resposta ? "Consulta concluída." : ""}
      </div>
      {erro && <p role="alert" className={styles.erro}>{erro}</p>}
      {resposta && (
        <div className={styles.resultadoIas}>
          <div className={styles.placarIas}>
            <p><strong>{citadas} de {consultadas.length}</strong> {consultadas.length === 1 ? "IA usou" : "IAs usaram"} o site como fonte para esta pergunta.</p>
            <CopyButton texto={relatorio(resposta)} rotulo="Copiar relatório" rotuloCopiado="Relatório copiado" />
          </div>
          <ul className={styles.gradeIas}>
            {resposta.resultados.map((r) => {
              const { rotulo, Icone, classe } = situacao(r);
              return (
                <li key={r.id} className={styles.cartaoIa}>
                  <div className={styles.cabecalhoIa}>
                    <img src={`${enderecoIcones}/${icones[r.id]}.svg`} alt="" width={28} height={28} />
                    <span><strong>{r.nome}</strong><small>{r.modelo}</small></span>
                  </div>
                  <p className={styles.situacaoIa}><Icone size={20} className={classe} aria-hidden="true" /> {rotulo}</p>
                  {r.estado === "sem-chave" && <p className={styles.url}>A chave desta plataforma ainda não foi cadastrada.</p>}
                  {r.erro && <p className={styles.url}>{r.erro}</p>}
                  {r.estado === "ok" && r.fontes.length > 0 && (
                    <>
                      <strong className={styles.rotuloFontes}>Fontes usadas</strong>
                      <ol className={styles.fontesIa}>
                        {r.fontes.map((f) => (
                          <li key={f.url} className={f.doSite ? styles.fonteDoSite : undefined}>
                            <a href={f.url} target="_blank" rel="noopener noreferrer nofollow">{f.dominio || f.url}</a>
                            {f.doSite && <span> · seu site</span>}
                            {f.titulo && f.titulo !== f.dominio && <small>{f.titulo}</small>}
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                  {r.estado === "ok" && !r.fontes.length && <p className={styles.url}>A resposta não trouxe fontes.</p>}
                  {r.resposta && (
                    <details className={styles.respostaIa}>
                      <summary>Ver resposta <ChevronDown size={16} className={styles.seta} aria-hidden="true" /></summary>
                      <p>{r.resposta}</p>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
          {resposta.restantes >= 0 && <p className={styles.url}>Consultas restantes hoje: {resposta.restantes}.</p>}
        </div>
      )}
    </section>
  );
}
