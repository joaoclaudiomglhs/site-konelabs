"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown, CircleAlert, CircleCheck, CircleHelp, Globe, LoaderCircle, Search } from "lucide-react";
import type { Diagnostico, Evidencia } from "@/lib/diagnostico-seo";
import CopyButton from "@/components/CopyButton";
import ConsultaIas from "./ConsultaIas";
import NotasDiagnostico from "./NotasDiagnostico";
import styles from "./seo-geo.module.css";

const estados = {
  ok: { rotulo: "Verificado", icone: CircleCheck, classe: styles.ok },
  ajuste: { rotulo: "Ajustar", icone: CircleAlert, classe: styles.ajuste },
  revisao: { rotulo: "Revisão manual", icone: CircleHelp, classe: styles.neutro },
  inconclusivo: { rotulo: "Inconclusivo", icone: CircleHelp, classe: styles.neutro },
};

type Verificacao = Diagnostico["acesso"][number];
// Capturas por item (titulo), na ordem dos elementos da evidencia. undefined: ainda gerando ou indisponivel.
type Capturas = Record<string, (string | null)[]>;
type EstadoCapturas = { carregando: boolean; capturas: Capturas; erro: boolean };

const maxCapturas = 6;

function OndeEsta({ evidencia, titulo, capturas }: { evidencia: Evidencia; titulo: string; capturas?: EstadoCapturas }) {
  const lista = capturas?.capturas[titulo];
  return (
    <>
      <strong>Onde está na página</strong>
      {evidencia.total > evidencia.itens.length && (
        <p>Mostrando {evidencia.itens.length} de {evidencia.total} elementos.</p>
      )}
      <ul className={styles.ondeEsta}>
        {evidencia.itens.map((item, posicao) => {
          const captura = evidencia.visual && posicao < maxCapturas ? lista?.[posicao] : undefined;
          const gerando = evidencia.visual && posicao < maxCapturas && capturas?.carregando;
          return (
            <li key={item.indice}>
              <span className={styles.elementoRotulo}>Elemento {posicao + 1}{item.texto ? `: ${item.texto}` : ""}</span>
              {captura ? (
                <img className={styles.captura} src={captura} loading="lazy"
                  alt={`Captura da página com o elemento ${posicao + 1} destacado em vermelho${item.texto ? `: ${item.texto}` : ""}`} />
              ) : gerando ? (
                <p className={styles.capturaAviso}><LoaderCircle className={styles.girando} size={16} aria-hidden="true" /> Gerando captura</p>
              ) : evidencia.visual && lista && posicao < maxCapturas ? (
                <p className={styles.capturaAviso}>Elemento presente no código, mas oculto na tela de computador. Confira se ele aparece no celular.</p>
              ) : null}
              {!captura && item.imagem && (
                <img className={styles.miniatura} src={item.imagem} alt={`Imagem sem texto alternativo ${posicao + 1}`} loading="lazy"
                  onError={(evento) => { evento.currentTarget.hidden = true; }} />
              )}
              <code className={styles.trecho}>{item.trecho}</code>
            </li>
          );
        })}
      </ul>
      {evidencia.visual && capturas?.erro && <p className={styles.capturaAviso}>Não foi possível gerar as capturas desta página. Os trechos do código mostram onde está cada elemento.</p>}
    </>
  );
}

// Instrucoes de um item em texto simples, prontas para colar em um chamado, no CMS ou em um assistente de IA.
function instrucoes(v: Verificacao, url: string) {
  const { rotulo } = estados[v.estado];
  return [
    `${v.titulo} (${rotulo})`,
    `Página analisada: ${url}`,
    "",
    `O que foi encontrado: ${v.detalhe}`,
    `Por que importa: ${v.guia.motivo}`,
    ...(v.evidencia ? [
      "",
      `Onde está na página (${v.evidencia.total} ${v.evidencia.total === 1 ? "elemento" : "elementos"}):`,
      ...v.evidencia.itens.map((item, i) => `${i + 1}. ${item.trecho}`),
    ] : []),
    "",
    v.estado === "ajuste" ? "Como corrigir:" : "Como verificar:",
    ...(v.acao ? [v.acao] : []),
    ...v.guia.passos.map((passo, i) => `${i + 1}. ${passo}`),
    ...(v.guia.recurso ? ["", `Referência: ${v.guia.recurso.nome} (${v.guia.recurso.href})`] : []),
    ...(v.guia.fontes?.length ? ["", "Documentação oficial:", ...v.guia.fontes.map((f) => `- ${f.nome}: ${f.href}`)] : []),
  ].join("\n");
}

// Barra com a proporcao de itens verificados, a ajustar e de revisao manual, com legenda em texto.
function Distribuicao({ verificacoes }: { verificacoes: Verificacao[] }) {
  const partes = [
    { rotulo: "verificados", total: verificacoes.filter((v) => v.estado === "ok").length, classe: styles.barraOk },
    { rotulo: "a ajustar", total: verificacoes.filter((v) => v.estado === "ajuste").length, classe: styles.barraAjuste },
    { rotulo: "revisão manual", total: verificacoes.filter((v) => v.estado === "revisao" || v.estado === "inconclusivo").length, classe: styles.barraNeutra },
  ];
  return (
    <div className={styles.distribuicao}>
      <div className={styles.barra} aria-hidden="true">
        {partes.map(({ rotulo, total, classe }) => total > 0 && <span key={rotulo} className={classe} style={{ flexGrow: total }} />)}
      </div>
      <p>{partes.map(({ rotulo, total }) => `${total} ${rotulo}`).join(" · ")}</p>
    </div>
  );
}

function Resultados({ titulo, verificacoes, pontuacao, url, capturas, grupo }: {
  titulo: string;
  verificacoes: Verificacao[];
  // Todas as verificacoes da area, inclusive as listadas nas prioridades, para a barra de distribuicao.
  grupo?: Verificacao[];
  pontuacao?: number;
  url: string;
  capturas?: EstadoCapturas;
}) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTopo}>
        <h3>{titulo}</h3>
        {pontuacao !== undefined && <span className={styles.nota}>{pontuacao}<small>/100</small></span>}
      </div>
      {grupo && <Distribuicao verificacoes={grupo} />}
      {verificacoes.length > 1 && (
        <div className={styles.copiarTodos}>
          <CopyButton
            texto={verificacoes.map((v) => instrucoes(v, url)).join("\n\n---\n\n")}
            rotulo={`Copiar as ${verificacoes.length} instruções`}
            rotuloCopiado="Instruções copiadas"
          />
        </div>
      )}
      {verificacoes.length === 0 && <p className={styles.url}>Veja todos os itens desta área nas prioridades de correção.</p>}
      <ul className={styles.verificacoes}>
        {verificacoes.map((verificacao) => {
          const { titulo, estado, detalhe, acao, guia, evidencia } = verificacao;
          const { rotulo, icone: Icone, classe } = estados[estado];
          return (
            <li key={titulo}>
              <details className={styles.item}>
                <summary className={styles.resumo}>
                  <Icone size={23} className={classe} aria-hidden="true" />
                  <span>
                    <strong>{titulo}</strong>
                    <small>{rotulo}</small>
                  </span>
                  <ChevronDown size={18} className={styles.seta} aria-hidden="true" />
                </summary>
                <div className={styles.detalhes}>
                  <strong>O que foi encontrado</strong>
                  <p>{detalhe}</p>
                  {evidencia && <OndeEsta evidencia={evidencia} titulo={titulo} capturas={capturas} />}
                  <strong>Por que importa</strong>
                  <p>{guia.motivo}</p>
                  <strong>{estado === "ajuste" ? "Como corrigir" : "Como verificar"}</strong>
                  {acao && <p>{acao}</p>}
                  <ol>
                    {guia.passos.map((passo) => <li key={passo}>{passo}</li>)}
                  </ol>
                  {guia.recurso && <a href={guia.recurso.href} target="_blank" rel="noopener noreferrer">{guia.recurso.nome}</a>}
                  {guia.fontes && (
                    <>
                      <strong>Documentação oficial</strong>
                      <ul className={styles.fontesOficiais}>
                        {guia.fontes.map((fonte) => (
                          <li key={fonte.href}><a href={fonte.href} target="_blank" rel="noopener noreferrer">{fonte.nome}</a></li>
                        ))}
                      </ul>
                    </>
                  )}
                  <div className={styles.copiarItem}>
                    <CopyButton texto={instrucoes(verificacao, url)} rotulo="Copiar instruções" rotuloCopiado="Instruções copiadas" />
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ResumoDiagnostico({ diagnostico }: { diagnostico: Diagnostico }) {
  const { previa, url } = diagnostico;
  return (
    <div className={styles.visaoGeral}>
      <article className={`${styles.card} ${styles.previa}`} aria-label="Prévia do link">
        {previa.imagem && (
          <img className={styles.imagemPrevia} src={previa.imagem} alt={previa.textoImagem}
            onError={(evento) => { evento.currentTarget.hidden = true; }} />
        )}
        <div className={styles.previaTexto}>
          <div className={styles.nomeSite}>
            <span className={styles.favicon}>
              <Globe size={16} aria-hidden="true" />
              {previa.favicon && <img src={previa.favicon} alt="" width={20} height={20}
                onError={(evento) => { evento.currentTarget.hidden = true; }} />}
            </span>
            {previa.nome}
          </div>
          <h3>{previa.titulo}</h3>
          {previa.descricao && <p>{previa.descricao}</p>}
          <p className={styles.url}>{url} · HTTP {diagnostico.status}</p>
        </div>
      </article>

    </div>
  );
}

function TecnologiasDetectadas({ tecnologias }: { tecnologias: Diagnostico["tecnologias"] }) {
  const categorias = new Map<string, Diagnostico["tecnologias"]>();
  for (const tecnologia of tecnologias) {
    const itens = categorias.get(tecnologia.categoria) ?? [];
    itens.push(tecnologia);
    categorias.set(tecnologia.categoria, itens);
  }

  return (
    <section className={`${styles.card} ${styles.tecnologias}`} aria-labelledby="tecnologias-detectadas">
      <h3 id="tecnologias-detectadas">Tecnologias detectadas</h3>
      <p>Identificações baseadas no HTML inicial, nas referências a recursos e nos cabeçalhos públicos da URL analisada. Tecnologias carregadas depois ou usadas apenas no servidor podem ficar fora do relatório.</p>
      {tecnologias.length === 0 && <p>Nenhuma tecnologia reconhecida nos sinais disponíveis.</p>}
      <div className={styles.categoriasTecnologia}>
        {[...categorias].map(([categoria, itens]) => (
          <div key={categoria}>
            <h4>{categoria}</h4>
            <ul className={styles.verificacoes}>
              {itens.map(({ nome, versao, evidencias }) => (
                <li key={nome}>
                  <details>
                    <summary className={styles.resumo}>
                      <span><strong>{nome}</strong>{versao && <small>Versão declarada {versao}</small>}</span>
                      <ChevronDown size={18} className={styles.seta} aria-hidden="true" />
                    </summary>
                    <ul className={styles.evidenciasTecnologia}>
                      {evidencias.map((evidencia) => <li key={evidencia}>{evidencia}</li>)}
                    </ul>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Analisador() {
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [diagnostico, setDiagnostico] = useState<Diagnostico | null>(null);
  const [capturas, setCapturas] = useState<EstadoCapturas | undefined>();

  // Depois do diagnostico, pede as capturas dos itens a corrigir que apontam elementos visiveis.
  useEffect(() => {
    if (!diagnostico) return;
    const alvos = [...diagnostico.seo.verificacoes, ...diagnostico.geo.verificacoes, ...diagnostico.aeo.verificacoes]
      .filter((v) => v.estado === "ajuste" && v.evidencia?.visual)
      .slice(0, 4)
      .map((v) => ({
        id: v.titulo, escopo: v.evidencia!.escopo, seletor: v.evidencia!.seletor,
        indices: v.evidencia!.itens.slice(0, maxCapturas).map((item) => item.indice),
      }));
    if (!alvos.length) return;
    const controle = new AbortController();
    setCapturas({ carregando: true, capturas: {}, erro: false });
    fetch("/api/seo-geo/evidencias", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: diagnostico.url, alvos }),
      signal: controle.signal,
    }).then(async (resposta) => {
      const dados: { capturas?: Capturas } = await resposta.json().catch(() => ({}));
      if (!controle.signal.aborted) setCapturas({ carregando: false, capturas: dados.capturas ?? {}, erro: !resposta.ok || !dados.capturas });
    }).catch(() => {
      if (!controle.signal.aborted) setCapturas({ carregando: false, capturas: {}, erro: true });
    });
    return () => controle.abort();
  }, [diagnostico]);

  async function analisar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (carregando) return;

    const url = new FormData(evento.currentTarget).get("url");
    setCarregando(true);
    setErro("");
    setDiagnostico(null);
    setCapturas(undefined);

    try {
      const resposta = await fetch("/api/seo-geo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
        signal: AbortSignal.timeout(22000),
      });
      const dados: Diagnostico | { erro: string } = await resposta.json();
      if ("erro" in dados) {
        setErro(dados.erro);
      } else if (resposta.ok) {
        setDiagnostico(dados);
      } else {
        setErro("A análise está indisponível. Tente novamente em instantes.");
      }
    } catch {
      setErro("Não foi possível concluir a análise. Confira sua conexão e tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  const ajustes = diagnostico ? [
    ...diagnostico.acesso,
    ...diagnostico.seo.verificacoes,
    ...diagnostico.geo.verificacoes,
    ...diagnostico.aeo.verificacoes,
  ].filter(({ estado }) => estado === "ajuste") : [];
  const demais = (itens: Diagnostico["acesso"]) => itens.filter(({ estado }) => estado !== "ajuste");

  return (
    <>
      <form onSubmit={analisar} className={styles.form}>
        <label htmlFor="url-auditoria">URL da página</label>
        <div className={styles.controles}>
          <input id="url-auditoria" name="url" type="text" inputMode="url" autoComplete="url" autoCorrect="off" autoCapitalize="none" spellCheck={false} maxLength={2048} placeholder="exemplo.com/pagina" required readOnly={carregando} aria-describedby="escopo-auditoria" />
          <button className="btn" type="submit" disabled={carregando}>
            {carregando ? <LoaderCircle className={styles.girando} size={20} aria-hidden="true" /> : <Search size={20} aria-hidden="true" />}
            {carregando ? "Analisando" : "Analisar página"}
          </button>
        </div>
        <p id="escopo-auditoria">A auditoria consulta o HTML inicial e o robots.txt da URL final. As notas resumem os testes automáticos de SEO, GEO e AEO. Depois da análise, você pode consultar ChatGPT, Gemini, Perplexity e Claude para ver se eles citam o site.</p>
      </form>
      <div role="status" className={styles.status}>
        {carregando ? "Consultando a página…" : diagnostico ? "Análise concluída." : ""}
      </div>
      {erro && <p role="alert" className={styles.erro}>{erro}</p>}
      {diagnostico && (
        <section className={styles.resultados} aria-labelledby="resultado-auditoria">
          <h2 id="resultado-auditoria">Resultado da análise</h2>
          <ResumoDiagnostico diagnostico={diagnostico} />
          <NotasDiagnostico diagnostico={diagnostico} />
          <p className={styles.url}>Selecione um item para ver a evidência e os passos de correção ou validação. Use os botões de copiar para levar as instruções ao seu time, ao CMS ou a um assistente de IA.</p>
          {ajustes.length > 0 && (
            <div className={styles.acesso}>
              <Resultados titulo={`Prioridades de correção (${ajustes.length})`} verificacoes={ajustes} url={diagnostico.url} capturas={capturas} />
            </div>
          )}
          <div className={styles.acesso}>
            <Resultados titulo="Acesso por buscadores e IA" verificacoes={demais(diagnostico.acesso)} url={diagnostico.url} capturas={capturas} />
          </div>
          <div className={styles.grade}>
            <Resultados titulo="SEO técnico" pontuacao={diagnostico.seo.pontuacao} grupo={diagnostico.seo.verificacoes} verificacoes={demais(diagnostico.seo.verificacoes)} url={diagnostico.url} capturas={capturas} />
            <Resultados titulo="GEO e qualidade do conteúdo" pontuacao={diagnostico.geo.pontuacao} grupo={diagnostico.geo.verificacoes} verificacoes={demais(diagnostico.geo.verificacoes)} url={diagnostico.url} capturas={capturas} />
            <Resultados titulo="AEO e respostas diretas" pontuacao={diagnostico.aeo.pontuacao} grupo={diagnostico.aeo.verificacoes} verificacoes={demais(diagnostico.aeo.verificacoes)} url={diagnostico.url} capturas={capturas} />
          </div>
          <ConsultaIas url={diagnostico.url} marca={diagnostico.previa.nome} />
          <TecnologiasDetectadas tecnologias={diagnostico.tecnologias} />
        </section>
      )}
    </>
  );
}
