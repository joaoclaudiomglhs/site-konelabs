import { analisarPagina } from "@/lib/diagnostico-seo";
import { carregarImagem, carregarPagina, ErroAnalise, normalizarUrl } from "@/lib/pagina-publica";

export const runtime = "nodejs";
export const maxDuration = 18;

let analisesAtivas = 0;

async function lerUrl(request: Request) {
  if (request.headers.get("content-type") !== "application/json" || !request.body) {
    throw new ErroAnalise("Envie uma URL para análise.", 400);
  }

  const leitor = request.body.getReader();
  const decoder = new TextDecoder();
  let corpo = "";
  let total = 0;
  try {
    while (true) {
      const { done, value } = await leitor.read();
      if (done) break;
      total += value.byteLength;
      if (total > 8192) {
        await leitor.cancel();
        throw new ErroAnalise("O endereço informado excede o limite permitido.", 413);
      }
      corpo += decoder.decode(value, { stream: true });
    }
  } finally {
    leitor.releaseLock();
  }

  let entrada: unknown;
  try {
    entrada = JSON.parse(corpo + decoder.decode())?.url;
  } catch {
    throw new ErroAnalise("Envie uma URL válida para análise.", 400);
  }
  if (typeof entrada !== "string") throw new ErroAnalise("Envie uma URL válida para análise.", 400);
  return normalizarUrl(entrada);
}

export async function POST(request: Request) {
  if (analisesAtivas >= 4) {
    return Response.json({ erro: "Há várias análises em andamento. Tente novamente em alguns segundos." }, { status: 429 });
  }
  analisesAtivas++;

  try {
    const url = await lerUrl(request);
    const pagina = await carregarPagina(url);
    const arquivoRobots = await carregarPagina(new URL("/robots.txt", pagina.url), true).catch(() => null);
    const diagnostico = analisarPagina(pagina, arquivoRobots);
    const [imagem, favicon] = await Promise.all([
      carregarImagem(diagnostico.previa.imagem),
      carregarImagem(diagnostico.previa.favicon),
    ]);
    return Response.json({
      ...diagnostico,
      previa: { ...diagnostico.previa, imagem, favicon },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (erro) {
    if (erro instanceof ErroAnalise) return Response.json({ erro: erro.message }, { status: erro.status });
    return Response.json({ erro: "Não foi possível analisar o HTML desta página." }, { status: 422 });
  } finally {
    analisesAtivas--;
  }
}
