import { normalizarUrl } from "@/lib/pagina-publica";

export const maxDuration = 35;

async function medir(url: string, dispositivo: "mobile" | "desktop") {
  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.search = new URLSearchParams({ url, strategy: dispositivo, category: "performance" }).toString();
  const chave = process.env.PAGESPEED_API_KEY;
  if (chave) endpoint.searchParams.set("key", chave);

  try {
    const resposta = await fetch(endpoint, { signal: AbortSignal.timeout(28000), next: { revalidate: 3600 } });
    if (!resposta.ok) return null;
    const dados = await resposta.json();
    const nota: unknown = dados.lighthouseResult?.categories?.performance?.score;
    return typeof nota === "number" && Number.isFinite(nota) && nota >= 0 && nota <= 1 ? Math.round(nota * 100) : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const dados = await request.json().catch(() => null);
  if (typeof dados?.url !== "string") return Response.json({ erro: "Informe uma URL válida." }, { status: 400 });

  let url: string;
  try {
    url = normalizarUrl(dados.url).href;
  } catch {
    return Response.json({ erro: "Informe uma URL pública válida." }, { status: 400 });
  }

  const [celular, computador] = await Promise.all([medir(url, "mobile"), medir(url, "desktop")]);
  return Response.json({ celular, computador }, { headers: { "Cache-Control": "no-store" } });
}
