const crawlers = [
  { bot: "OAI-SearchBot", nome: "ChatGPT Search" },
  { bot: "Googlebot", nome: "Google Search e recursos de IA" },
  { bot: "Bingbot", nome: "Bing Search" },
  { bot: "PerplexityBot", nome: "Perplexity" },
  { bot: "Claude-SearchBot", nome: "Claude Search" },
];

type Regra = { permite: boolean; caminho: string };
type Grupo = { agentes: string[]; regras: Regra[] };
export type ArquivoRobots = { html: string; status: number } | null;

function normalizarCaminho(caminho: string) {
  return caminho.replace(/[^\x00-\x7F]/gu, encodeURIComponent).replace(/%[a-f\d]{2}/gi, (codigo) => {
    const caractere = String.fromCharCode(parseInt(codigo.slice(1), 16));
    return /^[a-z\d_.~-]$/i.test(caractere) ? caractere : codigo.toUpperCase();
  });
}

function corresponde(regra: string, caminho: string) {
  const ateFim = regra.endsWith("$");
  const partes = (ateFim ? regra.slice(0, -1) : regra).split("*");
  const inicio = partes[0];
  if (!caminho.startsWith(inicio)) return false;
  if (partes.length === 1) return !ateFim || caminho === inicio;

  let posicao = inicio.length;
  const final = partes[partes.length - 1];
  const limite = ateFim ? caminho.length - final.length : caminho.length;
  if (ateFim && !caminho.endsWith(final)) return false;
  for (const trecho of partes.slice(1, ateFim ? -1 : undefined)) {
    if (!trecho) continue;
    const indice = caminho.indexOf(trecho, posicao);
    if (indice < 0) return false;
    posicao = indice + trecho.length;
  }
  return posicao <= limite;
}

export function analisarRobots(arquivo: ArquivoRobots, url: URL) {
  const grupos: Grupo[] = [];
  let atual: Grupo | undefined;
  let emRegras = false;
  const sitemaps = new Set<string>();
  for (const linha of (arquivo?.html ?? "").split(/\r?\n/)) {
    const diretiva = linha.split("#", 1)[0];
    const separador = diretiva.indexOf(":");
    if (separador === -1) continue;
    const nome = diretiva.slice(0, separador).trim().toLowerCase();
    const valor = diretiva.slice(separador + 1).trim();
    if (nome === "sitemap" && /^https?:\/\/\S+$/i.test(valor)) sitemaps.add(valor);
    if (nome === "user-agent" && valor) {
      if (!atual || emRegras) {
        atual = { agentes: [], regras: [] };
        grupos.push(atual);
      }
      atual.agentes.push(valor.toLowerCase());
      emRegras = false;
    } else if (atual && (nome === "allow" || nome === "disallow")) {
      emRegras = true;
      if (valor.startsWith("/")) atual.regras.push({ permite: nome === "allow", caminho: normalizarCaminho(valor) });
    }
  }

  const caminho = normalizarCaminho(url.pathname + url.search);
  return {
    sitemaps: sitemaps.size,
    crawlers: crawlers.map(({ bot, nome }) => {
      if (!arquivo) return { bot, nome, permitido: null, detalhe: "A consulta ao robots.txt ficou inconclusiva." };
      if (arquivo.status === 404 || arquivo.status === 410) {
        return { bot, nome, permitido: true, detalhe: `Arquivo ausente (HTTP ${arquivo.status}).` };
      }

      const especificos = grupos.filter((grupo) => grupo.agentes.includes(bot.toLowerCase()));
      const aplicaveis = especificos.length ? especificos : grupos.filter((grupo) => grupo.agentes.includes("*"));
      let decisiva: Regra | undefined;
      let especificidade = -1;
      for (const { regras } of aplicaveis) {
        for (const regra of regras) {
          const tamanho = regra.caminho.replace(/%[a-f\d]{2}/gi, "_").length;
          if (tamanho < especificidade || !corresponde(regra.caminho, caminho)) continue;
          if (tamanho > especificidade || !decisiva?.permite) decisiva = regra;
          especificidade = tamanho;
        }
      }
      return {
        bot, nome, permitido: decisiva?.permite ?? true,
        detalhe: decisiva
          ? `Regra aplicável: ${decisiva.permite ? "Allow" : "Disallow"}: ${decisiva.caminho.slice(0, 160)}.`
          : "Nenhuma regra de bloqueio aplicável ao caminho.",
      };
    }),
  };
}
