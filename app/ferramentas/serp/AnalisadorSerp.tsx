"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CircleAlert, Search } from "lucide-react";
import { chaveSerp, regioesSerp, validarConsulta, type ConsultaSerp, type MedicaoSerp } from "@/lib/serp";
import styles from "./serp.module.css";

const chaveHistorico = "konelabs:serp:v1";
const dataCurta = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" });
const dataCompleta = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });
const rotuloPosicao = (posicao: number | null) => posicao === null ? "Fora do top 10" : `${posicao}º lugar`;

function lerHistorico(): MedicaoSerp[] {
  const dados = JSON.parse(localStorage.getItem(chaveHistorico) ?? "[]");
  return Array.isArray(dados) ? dados : [];
}

function Grafico({ medicoes }: { medicoes: MedicaoSerp[] }) {
  const inicio = Date.parse(medicoes[0].data);
  const fim = Date.parse(medicoes[medicoes.length - 1].data);
  const pontos = medicoes.map((item) => ({
    ...item,
    x: fim === inicio ? 352 : 58 + 588 * (Date.parse(item.data) - inicio) / (fim - inicio),
    y: 24 + ((item.posicao ?? 11) - 1) * 17,
  }));
  const linha = pontos.map(({ x, y, posicao }, i) =>
    posicao === null ? "" : `${i > 0 && pontos[i - 1].posicao !== null ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <figure className={styles.grafico}>
      <svg viewBox="0 0 680 246" role="img" aria-label="Histórico de posições. Posição 1 no topo. A tabela abaixo contém todos os valores.">
        {[1, 4, 7, 10, 11].map((valor) => {
          const y = 24 + (valor - 1) * 17;
          return <g key={valor}>
            <text x="45" y={y + 4} textAnchor="end">{valor === 11 ? ">10" : valor}</text>
            <line x1="58" x2="646" y1={y} y2={y} />
          </g>;
        })}
        <path d={linha} fill="none" stroke="var(--accent-ink)" strokeWidth="2" />
        {pontos.map(({ id, x, y, posicao, data }) => (
          <circle key={id} cx={x} cy={y} r="4" fill={posicao === null ? "var(--text-muted)" : "var(--accent-ink)"}>
            <title>{dataCompleta.format(new Date(data))} · {rotuloPosicao(posicao)}</title>
          </circle>
        ))}
        <text x="58" y="227">{dataCurta.format(inicio)}</text>
        {inicio !== fim && <text x="646" y="227" textAnchor="end">{dataCurta.format(fim)}</text>}
      </svg>
      <figcaption>Posições menores aparecem mais acima. “&gt;10” indica uma medição fora dos dez primeiros resultados.</figcaption>
    </figure>
  );
}

export default function AnalisadorSerp({ automatico }: { automatico: boolean }) {
  const [termo, setTermo] = useState("");
  const [dominio, setDominio] = useState("");
  const [regiao, setRegiao] = useState("br");
  const [dispositivo, setDispositivo] = useState<ConsultaSerp["dispositivo"]>("mobile");
  const [historico, setHistorico] = useState<MedicaoSerp[]>([]);
  const [manual, setManual] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      setHistorico(lerHistorico());
    } catch {
      setStatus("Não foi possível acessar o histórico salvo neste navegador.");
    }
  }, []);

  const consulta = validarConsulta({ termo, dominio, regiao, dispositivo });
  const regiaoAtual = regioesSerp.find(({ id }) => id === regiao) ?? regioesSerp[0];
  const medicoes = consulta ? historico.filter(({ consulta: anterior }) => chaveSerp(anterior) === chaveSerp(consulta))
    .sort((a, b) => a.data.localeCompare(b.data)) : [];
  const recente = medicoes[medicoes.length - 1];
  const consultasSalvas = new Map([...historico].reverse().map(({ consulta: salva }) => [chaveSerp(salva), salva]));

  function recuperarConsulta(chave: string) {
    const salva = consultasSalvas.get(chave);
    if (!salva) return;
    setTermo(salva.termo);
    setDominio(salva.dominio);
    setRegiao(salva.regiao);
    setDispositivo(salva.dispositivo);
    setErro("");
    setStatus("");
  }

  function registrar(alvo: ConsultaSerp, dados: Pick<MedicaoSerp, "posicao" | "origem" | "resultados">) {
    const agora = new Date().toISOString();
    const medicao = { ...dados, consulta: alvo, id: crypto.randomUUID(), data: agora };
    try {
      const anteriores = lerHistorico();
      const atualizado = [...anteriores, medicao].slice(-300);
      localStorage.setItem(chaveHistorico, JSON.stringify(atualizado));
      setHistorico(atualizado);
      setStatus("Medição adicionada ao histórico.");
    } catch {
      setHistorico((anteriores) => [...anteriores, medicao].slice(-300));
      setStatus("Medição disponível nesta sessão. O navegador não permitiu salvar o histórico.");
    }
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (carregando) return;
    setErro("");
    setStatus("");
    if (!consulta) {
      setErro("Informe uma palavra-chave e um domínio válido.");
      return;
    }

    const origem = (evento.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (origem === "manual" || !automatico) {
      if (!manual) {
        setErro("Escolha a posição orgânica antes de salvar.");
        return;
      }
      registrar(consulta, { posicao: manual === "fora" ? null : Number(manual), origem: "manual" });
      return;
    }

    setCarregando(true);
    try {
      const resposta = await fetch("/api/serp", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consulta), signal: AbortSignal.timeout(14000),
      });
      const dados = await resposta.json();
      if (!resposta.ok) {
        setErro(dados.erro ?? "Não foi possível consultar o Google.");
        return;
      }
      registrar(consulta, { posicao: dados.posicao, resultados: dados.resultados, origem: "automatica" });
    } catch {
      setErro("A consulta não foi concluída. Tente novamente ou registre uma medição manual.");
    } finally {
      setCarregando(false);
    }
  }

  const google = new URLSearchParams({ q: termo.trim(), gl: regiaoAtual.pais, hl: regiaoAtual.idioma });

  return (
    <>
      <form className={styles.painel} onSubmit={enviar}>
        {consultasSalvas.size > 0 && (
          <label className={styles.salvas}>Consultas salvas
            <select value={consulta ? chaveSerp(consulta) : ""} onChange={(e) => recuperarConsulta(e.target.value)} disabled={carregando}>
              <option value="">Selecione uma consulta</option>
              {[...consultasSalvas].map(([chave, salva]) => (
                <option key={chave} value={chave}>
                  {salva.termo} · {salva.dominio} · {regioesSerp.find(({ id }) => id === salva.regiao)?.label} · {salva.dispositivo === "mobile" ? "Celular" : "Computador"}
                </option>
              ))}
            </select>
          </label>
        )}
        <fieldset disabled={carregando} className={styles.campos}>
          <label>Palavra-chave<input required maxLength={160} value={termo} onChange={(e) => setTermo(e.target.value)} placeholder="Ex.: criação de sites para clínicas" /></label>
          <label>Domínio para acompanhar<input required maxLength={2048} inputMode="url" value={dominio} onChange={(e) => setDominio(e.target.value)} placeholder="exemplo.com.br" /></label>
          <label>Região<select value={regiao} onChange={(e) => setRegiao(e.target.value)}>
            {regioesSerp.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select></label>
          <label>Dispositivo<select value={dispositivo} onChange={(e) => setDispositivo(e.target.value === "desktop" ? "desktop" : "mobile")}>
            <option value="mobile">Celular</option><option value="desktop">Computador</option>
          </select></label>
          {automatico && <button type="submit" value="automatica" className="btn">
            <Search size={20} aria-hidden="true" />{carregando ? "Consultando…" : "Consultar posições"}
          </button>}
        </fieldset>
        <details className={styles.manual} open={!automatico}>
          <summary>Registrar posição manualmente</summary>
          <p>Confira a busca na região e no dispositivo escolhidos. O link abre o Google com idioma e país sugeridos. Para comparar cidades, confirme a localização da busca antes de registrar.</p>
          {termo.trim() && <a href={`https://www.google.com/search?${google}`} target="_blank" rel="noopener noreferrer">Abrir busca no Google <ArrowUpRight size={16} aria-hidden="true" /></a>}
          <div className={styles.registro}>
            <label>Melhor posição orgânica<select value={manual} onChange={(e) => setManual(e.target.value)} disabled={carregando}>
              <option value="">Selecione a posição</option>
              <option value="fora">Fora do top 10</option>
              {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}º lugar</option>)}
            </select></label>
            <button type="submit" value="manual" className="btn" disabled={carregando}>Salvar medição</button>
          </div>
        </details>
        <p role="status">{status}</p>
        {erro && <p role="alert" className={styles.erro}><CircleAlert className="erro-icone" size={16} aria-hidden="true" />{erro}</p>}
      </form>

      <section className={styles.painel} aria-labelledby="historico-serp">
        <h2 id="historico-serp">Histórico de posições</h2>
        {recente ? (
          <>
            <p>{consulta?.termo} · {consulta?.dominio} · {regiaoAtual.label} · {dispositivo === "mobile" ? "Celular" : "Computador"}</p>
            <p><strong>Última medição</strong> · {rotuloPosicao(recente.posicao)}</p>
            <Grafico medicoes={medicoes} />
            {medicoes.length === 1 && <p>Registre uma nova medição para acompanhar a evolução.</p>}
            <details className={styles.manual}>
              <summary>Ver medições ({medicoes.length})</summary>
              <div className={styles.tabela}>
                <table>
                  <thead><tr><th scope="col">Data</th><th scope="col">Posição</th><th scope="col">Origem</th></tr></thead>
                  <tbody>{[...medicoes].reverse().map((item) => (
                    <tr key={item.id}><td>{dataCompleta.format(new Date(item.data))}</td><td>{rotuloPosicao(item.posicao)}</td><td>{item.origem === "manual" ? "Manual" : "Google via SerpApi"}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            </details>
            {recente.resultados && recente.resultados.length > 0 && (
              <details className={styles.manual}>
                <summary>Ver resultados orgânicos da última consulta</summary>
                <ul>{recente.resultados.map((item) => (
                  <li key={`${item.posicao}-${item.url}`}>{item.posicao}º · <a href={item.url} target="_blank" rel="noopener noreferrer">{item.titulo}</a></li>
                ))}</ul>
              </details>
            )}
          </>
        ) : <p>{consulta ? "Ainda não há medições para estes filtros." : "Informe a palavra-chave e o domínio para acessar o histórico dos filtros selecionados."}</p>}
      </section>
    </>
  );
}
