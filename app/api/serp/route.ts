import { hostSerp, regioesSerp, validarConsulta, type ResultadoSerp } from "@/lib/serp";

export const maxDuration = 15;
let proximaConsulta = 0;

export async function POST(request: Request) {
  const chave = process.env.SERPAPI_KEY;
  if (!chave) return Response.json({ erro: "A consulta automática está indisponível. Você pode registrar a posição manualmente." }, { status: 503 });

  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ erro: "Envie a consulta em JSON." }, { status: 415 });
  }
  const entrada = await request.json().catch(() => null);
  const consulta = entrada && validarConsulta(entrada);
  const regiao = consulta && regioesSerp.find((item) => item.id === consulta.regiao);
  if (!consulta || !regiao) return Response.json({ erro: "Informe a busca, o domínio, a região e o dispositivo." }, { status: 400 });

  if (Date.now() < proximaConsulta) {
    return Response.json({ erro: "Aguarde alguns segundos e tente a consulta novamente." }, { status: 429 });
  }
  proximaConsulta = Date.now() + 5000;

  const endpoint = new URL("https://serpapi.com/search.json");
  endpoint.search = new URLSearchParams({
    engine: "google", q: consulta.termo, location: regiao.location, gl: regiao.pais,
    hl: regiao.idioma, device: consulta.dispositivo, api_key: chave,
  }).toString();

  try {
    const resposta = await fetch(endpoint, { cache: "no-store", signal: AbortSignal.timeout(11000) });
    if (!resposta.ok) throw new Error();
    const dados = await resposta.json();
    if (dados.error || dados.search_metadata?.status !== "Success") throw new Error();
    const itens: unknown[] = Array.isArray(dados.organic_results) ? dados.organic_results : [];
    const resultados = itens.flatMap((item): ResultadoSerp[] => {
      if (!item || typeof item !== "object") return [];
      const { link, title, position } = item as Record<string, unknown>;
      if (typeof link !== "string" || !/^https?:\/\//i.test(link) || !hostSerp(link) ||
        typeof position !== "number" || !Number.isInteger(position) || position < 1 || position > 10) return [];
      return [{ url: link, titulo: typeof title === "string" ? title.slice(0, 200) : hostSerp(link), posicao: position }];
    }).sort((a, b) => a.posicao - b.posicao);
    const encontrado = resultados.find(({ url }) => {
      const host = hostSerp(url);
      return host === consulta.dominio || host.endsWith(`.${consulta.dominio}`);
    });
    return Response.json({ posicao: encontrado?.posicao ?? null, resultados }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ erro: "Não foi possível consultar os resultados do Google neste momento." }, { status: 502 });
  }
}
