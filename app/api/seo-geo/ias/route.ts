import { consultarIas, iasConfiguradas } from "@/lib/consulta-ias";

export const runtime = "nodejs";
export const maxDuration = 60;

// Limites para controlar o custo das consultas pagas. Ficam na memoria de cada instancia do servidor,
// entao sao aproximados: uma nova instancia comeca a contagem do zero.
const limitePorVisitante = Number(process.env.IAS_LIMITE_DIARIO) || 3;
const limiteGeral = Number(process.env.IAS_LIMITE_GERAL) || 60;
const usos = new Map<string, number>();
let diaAtual = "";
let usosGerais = 0;

function contar(visitante: string) {
  const hoje = new Date().toISOString().slice(0, 10);
  if (hoje !== diaAtual) {
    diaAtual = hoje;
    usos.clear();
    usosGerais = 0;
  }
  const usados = usos.get(visitante) ?? 0;
  if (usados >= limitePorVisitante) return "visitante";
  if (usosGerais >= limiteGeral) return "geral";
  usos.set(visitante, usados + 1);
  usosGerais++;
  return limitePorVisitante - usados - 1;
}

export function GET() {
  return Response.json({ configuradas: iasConfiguradas(), limite: limitePorVisitante }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type") !== "application/json") {
    return Response.json({ erro: "Envie a pergunta para consulta." }, { status: 400 });
  }
  const corpo = await request.text();
  if (corpo.length > 4096) return Response.json({ erro: "A pergunta excede o limite permitido." }, { status: 413 });

  let entrada: { pergunta?: unknown; url?: unknown; marca?: unknown };
  try {
    entrada = JSON.parse(corpo);
  } catch {
    return Response.json({ erro: "Envie uma pergunta válida." }, { status: 400 });
  }
  const pergunta = typeof entrada.pergunta === "string" ? entrada.pergunta.replace(/\s+/g, " ").trim() : "";
  const marca = typeof entrada.marca === "string" ? entrada.marca.replace(/\s+/g, " ").trim().slice(0, 80) : "";
  let dominio = "";
  try {
    const url = new URL(typeof entrada.url === "string" ? entrada.url : "");
    if (url.protocol === "http:" || url.protocol === "https:") dominio = url.hostname;
  } catch {}
  if (pergunta.length < 8 || pergunta.length > 300) {
    return Response.json({ erro: "Escreva uma pergunta entre 8 e 300 caracteres." }, { status: 400 });
  }
  if (!dominio) return Response.json({ erro: "Analise uma página antes de consultar as IAs." }, { status: 400 });
  if (!iasConfiguradas()) {
    return Response.json({ erro: "A consulta às IAs ainda não está ativa neste site." }, { status: 503 });
  }

  const visitante = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "anonimo";
  const restantes = contar(visitante);
  if (restantes === "visitante") {
    return Response.json({ erro: `Você usou as ${limitePorVisitante} consultas de hoje. Tente novamente amanhã.` }, { status: 429 });
  }
  if (restantes === "geral") {
    return Response.json({ erro: "O limite diário de consultas do site foi atingido. Tente novamente amanhã." }, { status: 429 });
  }

  const resultados = await consultarIas({ pergunta, dominio, marca });
  return Response.json({ pergunta, dominio, restantes, resultados }, { headers: { "Cache-Control": "no-store" } });
}
