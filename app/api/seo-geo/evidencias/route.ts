import chromium from "@sparticuz/chromium";
import puppeteer, { type Browser, type Page } from "puppeteer-core";
import { enderecoPublico, ErroAnalise, normalizarUrl } from "@/lib/pagina-publica";

// Capturas que mostram onde cada problema aparece na pagina: abre a URL em um Chromium sem interface,
// destaca cada elemento apontado pelo diagnostico e recorta a regiao em volta dele.
export const runtime = "nodejs";
export const maxDuration = 60;

export type Alvo = { id: string; escopo: string; seletor: string; indices: number[] };
// Uma captura por indice, na mesma ordem. null quando o elemento nao existe ou esta oculto nesta largura.
export type Capturas = Record<string, (string | null)[]>;

const largura = 1280;
const altura = 900;
const maxAlvos = 4;
const maxIndices = 6;
// Seletores aceitos: so tags, atributos e pseudo-classes simples, como os gerados pelo diagnostico.
const seletorSeguro = /^[\w\s,.#:()[\]="~^$*|>+-]{1,120}$/;

function lerAlvos(entrada: unknown): Alvo[] {
  if (!Array.isArray(entrada)) return [];
  return entrada.slice(0, maxAlvos).flatMap((a) => {
    if (!a || typeof a !== "object") return [];
    const { id, escopo, seletor, indices } = a as Record<string, unknown>;
    if (typeof id !== "string" || id.length > 120 || typeof escopo !== "string" || typeof seletor !== "string") return [];
    if (!seletorSeguro.test(escopo) || !seletorSeguro.test(seletor) || !Array.isArray(indices)) return [];
    const lista = indices.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < 500).slice(0, maxIndices);
    return lista.length ? [{ id, escopo, seletor, indices: lista }] : [];
  });
}

async function bloquearRedesInternas(pagina: Page) {
  const aprovados = new Map<string, Promise<boolean>>();
  await pagina.setRequestInterception(true);
  pagina.on("request", (pedido) => {
    if (pedido.isInterceptResolutionHandled()) return;
    let url: URL;
    try {
      url = new URL(pedido.url());
    } catch {
      pedido.abort().catch(() => {});
      return;
    }
    if (url.protocol === "data:" || url.protocol === "blob:") {
      pedido.continue().catch(() => {});
      return;
    }
    // Midia e conexoes longas nao mudam a captura e so atrasam o carregamento.
    if (["media", "websocket", "eventsource", "manifest"].includes(pedido.resourceType())) {
      pedido.abort().catch(() => {});
      return;
    }
    const chave = `${url.protocol}//${url.host}`;
    if (!aprovados.has(chave)) aprovados.set(chave, enderecoPublico(url).then(() => true, () => false));
    aprovados.get(chave)!.then((ok) => (ok ? pedido.continue() : pedido.abort())).catch(() => {});
  });
}

async function capturar(pagina: Page, alvo: Alvo) {
  const resultado: (string | null)[] = [];
  for (const [posicao, indice] of alvo.indices.entries()) {
    const caixa = await pagina.evaluate(({ escopo, seletor, indice, numero }) => {
      document.getElementById("__konelabs-destaque")?.remove();
      const regiao = document.querySelector(escopo) ?? document.body;
      const el = regiao.querySelectorAll(seletor)[indice] as HTMLElement | undefined;
      if (!el) return null;
      el.scrollIntoView({ block: "center", inline: "nearest" });
      const r = el.getBoundingClientRect();
      const estilo = getComputedStyle(el);
      if (r.width < 2 || r.height < 2 || estilo.visibility === "hidden" || estilo.display === "none") return null;
      const marca = document.createElement("div");
      marca.id = "__konelabs-destaque";
      Object.assign(marca.style, {
        position: "fixed", left: `${r.left - 6}px`, top: `${r.top - 6}px`, width: `${r.width + 12}px`, height: `${r.height + 12}px`,
        border: "3px solid #d92d20", borderRadius: "6px", boxShadow: "0 0 0 9999px rgba(0,0,0,0.28)",
        zIndex: "2147483647", pointerEvents: "none",
      });
      const rotulo = document.createElement("span");
      rotulo.textContent = String(numero);
      Object.assign(rotulo.style, {
        position: "absolute", left: "-3px", top: "-30px", padding: "2px 9px", background: "#d92d20", color: "#fff",
        font: "600 14px/22px system-ui, sans-serif", borderRadius: "4px",
      });
      marca.appendChild(rotulo);
      document.body.appendChild(marca);
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    }, { escopo: alvo.escopo, seletor: alvo.seletor, indice, numero: posicao + 1 });

    if (!caixa) {
      resultado.push(null);
      continue;
    }
    // Recorte com margem em volta do destaque, limitado a tela visivel.
    const margem = 48;
    const x = Math.max(0, caixa.x - margem);
    const y = Math.max(0, caixa.y - margem - 30);
    const w = Math.min(largura - x, caixa.w + margem * 2);
    const h = Math.min(altura - y, caixa.h + margem * 2 + 30);
    const imagem = await pagina.screenshot({ type: "jpeg", quality: 62, encoding: "base64", clip: { x, y, width: Math.max(w, 80), height: Math.max(h, 60) } });
    resultado.push(`data:image/jpeg;base64,${imagem}`);
  }
  await pagina.evaluate(() => document.getElementById("__konelabs-destaque")?.remove());
  return resultado;
}

export async function POST(request: Request) {
  const dados = await request.json().catch(() => null);
  const alvos = lerAlvos(dados?.alvos);
  let url: URL;
  try {
    url = normalizarUrl(typeof dados?.url === "string" ? dados.url : "");
    await enderecoPublico(url);
  } catch (erro) {
    const mensagem = erro instanceof ErroAnalise ? erro.message : "Informe uma URL pública válida.";
    return Response.json({ erro: mensagem }, { status: 400 });
  }
  if (!alvos.length) return Response.json({ capturas: {} });

  let navegador: Browser | null = null;
  try {
    navegador = await puppeteer.launch({
      args: chromium.args,
      executablePath: process.env.CHROMIUM_PATH || (await chromium.executablePath()),
      headless: true,
      defaultViewport: { width: largura, height: altura, deviceScaleFactor: 1 },
    });
    const pagina = await navegador.newPage();
    await bloquearRedesInternas(pagina);
    await pagina.setUserAgent({ userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36 MovaDigitalSeoGeo/1.0" });
    await pagina.goto(url.href, { waitUntil: "networkidle2", timeout: 25000 }).catch(async (erro) => {
      // Paginas com conexoes abertas nunca ficam ociosas: segue com o que ja carregou.
      if (!(erro instanceof Error && erro.name === "TimeoutError")) throw erro;
    });
    // Destino final tambem precisa ser publico (redirecionamentos).
    await enderecoPublico(new URL(pagina.url()));
    // Animacoes de entrada atrasam elementos; desliga transicoes para capturar o estado final.
    await pagina.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" }).catch(() => {});

    const capturas: Capturas = {};
    for (const alvo of alvos) capturas[alvo.id] = await capturar(pagina, alvo);
    return Response.json({ capturas }, { headers: { "Cache-Control": "no-store" } });
  } catch (erro) {
    console.error("Capturas SEO/GEO:", erro instanceof Error ? erro.message : String(erro));
    return Response.json({ erro: "Não foi possível gerar as capturas desta página." }, { status: 502 });
  } finally {
    await navegador?.close().catch(() => {});
  }
}
