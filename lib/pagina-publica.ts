import { Resolver } from "node:dns/promises";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP } from "node:net";

import { cabecalhosTecnologia, type CabecalhosTecnologia } from "./tecnologias-site";

const enderecosEspeciais = new BlockList();
const redesReservadas: [string, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8],
  ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24],
  ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24],
  ["224.0.0.0", 3],
];
for (const [rede, bits] of redesReservadas) enderecosEspeciais.addSubnet(rede, bits);

export class ErroAnalise extends Error {
  constructor(message: string, public readonly status = 422) {
    super(message);
  }
}

export function normalizarUrl(entrada: string) {
  const valor = entrada.trim();
  if (!valor || valor.length > 2048) throw new ErroAnalise("Informe uma URL válida de até 2.048 caracteres.", 400);

  let url: URL;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(valor) ? valor : `https://${valor}`);
  } catch {
    throw new ErroAnalise("Confira o endereço informado e tente novamente.", 400);
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port) {
    throw new ErroAnalise("Use uma URL pública HTTP ou HTTPS, com a porta padrão e sem credenciais.", 400);
  }
  url.hash = "";
  return url;
}

async function resolverEndereco(url: URL, signal: AbortSignal) {
  const host = url.hostname.replace(/\.$/, "");
  if (!host.includes(".") || /\.(local|localhost|internal|test|invalid|onion|lan|home\.arpa)$/i.test(host)) {
    throw new ErroAnalise("Use um domínio público com suporte a IPv4.");
  }

  const resolver = new Resolver({ timeout: 1500, tries: 1 });
  const cancelar = () => resolver.cancel();
  signal.throwIfAborted();
  signal.addEventListener("abort", cancelar, { once: true });

  try {
    const enderecos = isIP(host) === 4 ? [host] : await resolver.resolve4(host);
    if (!enderecos.length || enderecos.some((ip) => enderecosEspeciais.check(ip))) {
      throw new ErroAnalise("O endereço precisa apontar para uma página pública.");
    }
    return enderecos[0];
  } finally {
    signal.removeEventListener("abort", cancelar);
  }
}

type Modo = "html" | "robots" | "imagem";

type RespostaPagina =
  | { redirecionamento: string }
  | { conteudo: string; status: number; robots: string; cabecalhos?: CabecalhosTecnologia };

function requisitar(url: URL, endereco: string, signal: AbortSignal, modo: Modo): Promise<RespostaPagina> {
  return new Promise((resolve, reject) => {
    const enviar = url.protocol === "https:" ? httpsRequest : httpRequest;
    // Fixa o IP validado na conexão e mantém hostname, Host e TLS da URL.
    const pedido = enviar(url, {
      agent: false,
      family: 4,
      lookup: (_host, _opcoes, done) => done(null, endereco, 4),
      signal,
      maxHeaderSize: 16 * 1024,
      headers: {
        Accept: modo === "imagem" ? "image/*" : modo === "robots" ? "text/plain" : "text/html, application/xhtml+xml",
        "Accept-Encoding": "identity",
        "User-Agent": "MovaDigitalSeoGeo/1.0",
      },
    }, (resposta) => {
      resposta.on("error", reject);
      const status = resposta.statusCode ?? 0;
      const tipo = resposta.headers["content-type"] ?? "";
      const redirecionamento = resposta.headers.location;
      const encoding = resposta.headers["content-encoding"] ?? "identity";
      const mime = tipo.split(";")[0].trim().toLowerCase();
      const limite = modo === "imagem" ? 700 * 1024 : modo === "robots" ? 512 * 1024 : 2 * 1024 * 1024;
      const tipoAceito = modo === "imagem" ? /^image\/(png|jpeg|gif|webp|avif|svg\+xml|x-icon|vnd\.microsoft\.icon)$/ :
        modo === "robots" ? /^text\/plain$/ : /^(text\/html|application\/xhtml\+xml)$/;
      const erroTamanho = modo === "html" ? "O HTML da página excede o limite de 2 MB." : "O recurso excede o limite de tamanho.";

      if ([301, 302, 303, 307, 308].includes(status) && redirecionamento) {
        resolve({ redirecionamento });
      } else if (modo === "robots" && [404, 410].includes(status)) {
        resolve({ conteudo: "", status, robots: "" });
      } else if (status < 200 || status >= 300) {
        reject(new ErroAnalise(`A página respondeu com HTTP ${status}. Confira se ela abre sem login.`));
      } else if (!tipoAceito.test(mime) || encoding !== "identity") {
        reject(new ErroAnalise("A URL precisa retornar uma página HTML em um formato compatível."));
      } else if (Number(resposta.headers["content-length"]) > limite) {
        reject(new ErroAnalise(erroTamanho));
      } else {
        const partes: Buffer[] = [];
        let tamanho = 0;
        resposta.on("data", (parte: Buffer) => {
          tamanho += parte.length;
          if (tamanho > limite) {
            reject(new ErroAnalise(erroTamanho));
            resposta.destroy();
            return;
          }
          partes.push(parte);
        });
        resposta.on("end", () => {
          try {
            const charset = tipo.match(/charset\s*=\s*["']?([\w-]+)/i)?.[1];
            const dados = Buffer.concat(partes);
            const conteudo = modo === "imagem" ? `data:${mime};base64,${dados.toString("base64")}` :
              new TextDecoder(charset || "utf-8").decode(dados);
            const cabecalhos: CabecalhosTecnologia = {};
            if (modo === "html") {
              for (const nome of cabecalhosTecnologia) {
                const valor = resposta.headers[nome];
                if (typeof valor === "string") cabecalhos[nome] = valor.slice(0, 256);
              }
            }
            resolve({ conteudo, status, cabecalhos, robots: resposta.headers["x-robots-tag"]?.toString() ?? "" });
          } catch {
            reject(new ErroAnalise("A codificação do HTML não é compatível."));
          }
        });
        return;
      }
      resposta.destroy();
    });
    pedido.on("error", reject);
    pedido.end();
  });
}

async function carregarRecurso(url: URL, modo: Modo) {
  const signal = AbortSignal.timeout(modo === "imagem" ? 2200 : modo === "robots" ? 3500 : 9000);
  try {
    for (let etapa = 0; etapa <= 4; etapa++) {
      const endereco = await resolverEndereco(url, signal);
      const resposta = await requisitar(url, endereco, signal, modo);
      if (!("redirecionamento" in resposta)) return { ...resposta, url };
      const destino = new URL(resposta.redirecionamento, url);
      if (!["http:", "https:"].includes(destino.protocol)) {
        throw new ErroAnalise("O redirecionamento precisa usar HTTP ou HTTPS.");
      }
      url = normalizarUrl(destino.href);
    }
  } catch (erro) {
    if (erro instanceof ErroAnalise) throw erro;
    if (signal.aborted) throw new ErroAnalise("A página demorou demais para responder. Tente novamente.", 504);
    throw new ErroAnalise("Não foi possível acessar a página pública. Confira o endereço e tente novamente.");
  }
  throw new ErroAnalise("A página excedeu o limite de redirecionamentos.");
}

export async function carregarPagina(url: URL, arquivoRobots = false) {
  const { conteudo: html, ...pagina } = await carregarRecurso(url, arquivoRobots ? "robots" : "html");
  return { ...pagina, html };
}

export async function carregarImagem(href: string | null) {
  if (!href) return null;
  try {
    const imagem = await carregarRecurso(normalizarUrl(href), "imagem");
    return imagem.conteudo;
  } catch {
    return null;
  }
}

// Confere se a URL aponta para um endereco publico, com as mesmas regras do carregamento do HTML.
// Usada pelo navegador das capturas para recusar recursos em redes internas.
export async function enderecoPublico(url: URL) {
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port) {
    throw new ErroAnalise("Use uma URL pública HTTP ou HTTPS, com a porta padrão e sem credenciais.", 400);
  }
  return resolverEndereco(url, AbortSignal.timeout(2500));
}
