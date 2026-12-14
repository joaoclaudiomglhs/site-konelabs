// Consulta real as IAs com busca na web: a mesma pergunta vai para ChatGPT, Gemini, Perplexity e Claude,
// e o resultado mostra a resposta, as fontes usadas e se o dominio ou a marca apareceram.
// As chaves ficam apenas em variaveis de ambiente do servidor. Os modelos podem ser trocados por variavel.

export type Fonte = { titulo: string; url: string; dominio: string; doSite: boolean };
export type ResultadoIa = {
  id: "chatgpt" | "gemini" | "perplexity" | "claude";
  nome: string;
  modelo: string;
  estado: "ok" | "sem-chave" | "erro";
  // Dominio analisado aparece entre as fontes citadas ou consultadas.
  citado: boolean;
  // Marca ou dominio aparecem no texto da resposta.
  mencionado: boolean;
  resposta: string;
  fontes: Fonte[];
  erro?: string;
};

type Bruto = { texto: string; fontes: { titulo: string; url: string }[] };
type Provedor = {
  id: ResultadoIa["id"];
  nome: string;
  chave: string;
  modelo: string;
  consultar(pergunta: string, chave: string, modelo: string, sinal: AbortSignal): Promise<Bruto>;
};

const maxResposta = 1400;
const maxFontes = 10;

async function postar(url: string, cabecalhos: Record<string, string>, corpo: unknown, sinal: AbortSignal) {
  const resposta = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...cabecalhos },
    body: JSON.stringify(corpo),
    signal: sinal,
    cache: "no-store",
  });
  const dados = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    const motivo = dados?.error?.message ?? dados?.error ?? dados?.message ?? "";
    throw new Error(`HTTP ${resposta.status}${typeof motivo === "string" && motivo ? `: ${motivo.slice(0, 200)}` : ""}`);
  }
  return dados;
}

const lista = (valor: unknown): any[] => (Array.isArray(valor) ? valor : []);

// ChatGPT: Responses API com a ferramenta web_search. Citações chegam como anotacoes url_citation.
async function chatgpt(pergunta: string, chave: string, modelo: string, sinal: AbortSignal): Promise<Bruto> {
  const dados = await postar("https://api.openai.com/v1/responses", { Authorization: `Bearer ${chave}` }, {
    model: modelo,
    input: pergunta,
    tools: [{ type: "web_search", user_location: { type: "approximate", country: "BR" } }],
    include: ["web_search_call.action.sources"],
    max_output_tokens: 2500,
  }, sinal);
  let texto = "";
  const fontes: Bruto["fontes"] = [];
  for (const item of lista(dados?.output)) {
    if (item?.type === "message") {
      for (const parte of lista(item.content)) {
        if (parte?.type !== "output_text") continue;
        texto += parte.text ?? "";
        for (const nota of lista(parte.annotations)) {
          if (nota?.type === "url_citation" && nota.url) fontes.push({ titulo: nota.title ?? "", url: nota.url });
        }
      }
    }
  }
  // Fontes consultadas, mas sem citação no texto, entram depois das citadas.
  for (const item of lista(dados?.output)) {
    if (item?.type !== "web_search_call") continue;
    for (const fonte of lista(item.action?.sources)) {
      if (fonte?.url) fontes.push({ titulo: fonte.title ?? "", url: fonte.url });
    }
  }
  return { texto, fontes };
}

// Gemini: generateContent com a ferramenta google_search. Os links das fontes passam pelo Google
// (vertexaisearch), e o dominio de origem vem no titulo de cada fonte.
async function gemini(pergunta: string, chave: string, modelo: string, sinal: AbortSignal): Promise<Bruto> {
  const dados = await postar(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent`,
    { "x-goog-api-key": chave }, {
      contents: [{ parts: [{ text: pergunta }] }],
      tools: [{ google_search: {} }],
    }, sinal);
  const candidato = lista(dados?.candidates)[0];
  const texto = lista(candidato?.content?.parts).map((parte) => parte?.text ?? "").join("");
  const fontes = lista(candidato?.groundingMetadata?.groundingChunks)
    .filter((pedaco) => pedaco?.web?.uri)
    .map((pedaco) => ({ titulo: pedaco.web.title ?? "", url: pedaco.web.uri }));
  return { texto, fontes };
}

// Perplexity: Sonar. Aceita a resposta no formato de chat (choices) e no formato do Agent API (output).
async function perplexity(pergunta: string, chave: string, modelo: string, sinal: AbortSignal): Promise<Bruto> {
  const dados = await postar("https://api.perplexity.ai/v1/sonar", { Authorization: `Bearer ${chave}` }, {
    model: modelo,
    messages: [{ role: "user", content: pergunta }],
  }, sinal);
  let texto = lista(dados?.choices)[0]?.message?.content ?? "";
  const fontes: Bruto["fontes"] = lista(dados?.search_results).map((r) => ({ titulo: r?.title ?? "", url: r?.url ?? "" }));
  for (const url of lista(dados?.citations)) if (typeof url === "string") fontes.push({ titulo: "", url });
  for (const item of lista(dados?.output)) {
    if (item?.type === "message") {
      texto += lista(item.content).map((parte) => parte?.text ?? "").join("");
    } else if (item?.type === "search_results") {
      for (const r of lista(item.results)) fontes.push({ titulo: r?.title ?? "", url: r?.url ?? "" });
    }
  }
  return { texto: typeof texto === "string" ? texto : "", fontes };
}

// Claude: Messages API com a ferramenta de busca do servidor. As citações ficam em cada bloco de texto.
async function claude(pergunta: string, chave: string, modelo: string, sinal: AbortSignal): Promise<Bruto> {
  const dados = await postar("https://api.anthropic.com/v1/messages", {
    "x-api-key": chave,
    "anthropic-version": "2023-06-01",
    // Se o modelo recusar a pergunta, a API repete em outro modelo na mesma chamada.
    "anthropic-beta": "server-side-fallback-2026-07-01",
  }, {
    model: modelo,
    fallbacks: "default",
    max_tokens: 4000,
    output_config: { effort: "low" },
    tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 3, user_location: { type: "approximate", country: "BR" } }],
    messages: [{ role: "user", content: pergunta }],
  }, sinal);
  let texto = "";
  const citadas: Bruto["fontes"] = [];
  const consultadas: Bruto["fontes"] = [];
  for (const bloco of lista(dados?.content)) {
    if (bloco?.type === "text") {
      texto += bloco.text ?? "";
      for (const citacao of lista(bloco.citations)) {
        if (citacao?.url) citadas.push({ titulo: citacao.title ?? "", url: citacao.url });
      }
    } else if (bloco?.type === "web_search_tool_result") {
      for (const r of lista(bloco.content)) if (r?.url) consultadas.push({ titulo: r.title ?? "", url: r.url });
    }
  }
  return { texto, fontes: [...citadas, ...consultadas] };
}

const provedores = (): Provedor[] => [
  { id: "chatgpt", nome: "ChatGPT", chave: process.env.OPENAI_API_KEY ?? "", modelo: process.env.OPENAI_MODEL || "gpt-5-mini", consultar: chatgpt },
  { id: "gemini", nome: "Gemini", chave: process.env.GEMINI_API_KEY ?? "", modelo: process.env.GEMINI_MODEL || "gemini-3.5-flash", consultar: gemini },
  { id: "perplexity", nome: "Perplexity", chave: process.env.PERPLEXITY_API_KEY ?? "", modelo: process.env.PERPLEXITY_MODEL || "sonar", consultar: perplexity },
  { id: "claude", nome: "Claude", chave: process.env.ANTHROPIC_API_KEY ?? "", modelo: process.env.ANTHROPIC_MODEL || "claude-opus-5-5", consultar: claude },
];

export const iasConfiguradas = () => provedores().filter(({ chave }) => chave).length;

const semWww = (host: string) => host.toLowerCase().replace(/^www\./, "");
const normalizar = (texto: string) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function dominioDe(url: string, titulo: string) {
  try {
    const host = semWww(new URL(url).hostname);
    // Links do Gemini passam por um endereco do Google; o titulo traz o dominio de origem.
    if (host.endsWith("vertexaisearch.cloud.google.com") && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(titulo.trim())) return semWww(titulo.trim());
    return host;
  } catch {
    return "";
  }
}

const doSite = (dominio: string, site: string) => dominio === site || dominio.endsWith(`.${site}`);

export async function consultarIas({ pergunta, dominio, marca }: { pergunta: string; dominio: string; marca: string }): Promise<ResultadoIa[]> {
  const site = semWww(dominio);
  const termos = [site, marca].map((termo) => normalizar(termo.trim())).filter((termo) => termo.length >= 3);
  return Promise.all(provedores().map(async ({ id, nome, chave, modelo, consultar }): Promise<ResultadoIa> => {
    const base = { id, nome, modelo, citado: false, mencionado: false, resposta: "", fontes: [] };
    if (!chave) return { ...base, estado: "sem-chave" };
    try {
      const { texto, fontes } = await consultar(pergunta, chave, modelo, AbortSignal.timeout(50000));
      const vistas = new Set<string>();
      const unicas = fontes.flatMap(({ titulo, url }) => {
        if (!/^https?:\/\//i.test(url) || vistas.has(url)) return [];
        vistas.add(url);
        const dominioFonte = dominioDe(url, titulo);
        return [{ titulo: titulo.slice(0, 160), url: url.slice(0, 2048), dominio: dominioFonte, doSite: doSite(dominioFonte, site) }];
      });
      const textoNormalizado = normalizar(texto);
      return {
        ...base,
        estado: "ok",
        citado: unicas.some((fonte) => fonte.doSite),
        mencionado: termos.some((termo) => textoNormalizado.includes(termo)),
        resposta: texto.length > maxResposta ? `${texto.slice(0, maxResposta - 3).trimEnd()}...` : texto,
        // Fontes do proprio site primeiro, para ficarem visiveis mesmo com o limite.
        fontes: [...unicas.filter((f) => f.doSite), ...unicas.filter((f) => !f.doSite)].slice(0, maxFontes),
      };
    } catch (erro) {
      console.error(`Consulta ${nome} falhou`, erro);
      const tempo = erro instanceof Error && (erro.name === "TimeoutError" || erro.name === "AbortError");
      return { ...base, estado: "erro", erro: tempo ? "A resposta demorou mais que o limite." : "A plataforma não respondeu a esta consulta." };
    }
  }));
}
