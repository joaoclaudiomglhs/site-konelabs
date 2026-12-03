import { normalizarUrl } from "@/lib/pagina-publica";

// O Lighthouse no modo celular costuma levar de 15 a 40 segundos. O limite da funcao fica acima disso.
export const maxDuration = 60;

// Motivo da falha, mostrado no card para o visitante entender por que a nota nao apareceu.
export type FalhaVelocidade = "cota" | "tempo" | "erro";
type Medicao = { nota: number } | { falha: FalhaVelocidade };

async function medir(url: string, dispositivo: "mobile" | "desktop"): Promise<Medicao> {
  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.search = new URLSearchParams({ url, strategy: dispositivo, category: "performance" }).toString();
  // Sem chave, a API usa uma cota anonima compartilhada que se esgota com frequencia (erro 429).
  const chave = process.env.PAGESPEED_API_KEY;
  if (chave) endpoint.searchParams.set("key", chave);

  try {
    // So respostas 200 entram no cache do Next; falhas sao refeitas na proxima analise.
    const resposta = await fetch(endpoint, { signal: AbortSignal.timeout(55000), next: { revalidate: 3600 } });
    if (!resposta.ok) {
      const corpo = await resposta.text().catch(() => "");
      console.error(`PageSpeed ${dispositivo}: HTTP ${resposta.status}${chave ? "" : " (sem PAGESPEED_API_KEY)"} ${corpo.slice(0, 300)}`);
      return { falha: resposta.status === 429 ? "cota" : "erro" };
    }
    const dados = await resposta.json();
    const nota: unknown = dados.lighthouseResult?.categories?.performance?.score;
    return typeof nota === "number" && Number.isFinite(nota) && nota >= 0 && nota <= 1
      ? { nota: Math.round(nota * 100) }
      : { falha: "erro" };
  } catch (erro) {
    const tempo = erro instanceof Error && (erro.name === "TimeoutError" || erro.name === "AbortError");
    console.error(`PageSpeed ${dispositivo}: ${tempo ? "tempo esgotado" : String(erro)}`);
    return { falha: tempo ? "tempo" : "erro" };
  }
}

const nota = (m: Medicao) => ("nota" in m ? m.nota : null);
const falha = (m: Medicao) => ("falha" in m ? m.falha : null);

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
  return Response.json(
    { celular: nota(celular), computador: nota(computador), falhas: { celular: falha(celular), computador: falha(computador) } },
    { headers: { "Cache-Control": "no-store" } },
  );
}
