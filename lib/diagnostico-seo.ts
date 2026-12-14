import { detectarTecnologias, type CabecalhosTecnologia, type Tecnologia } from "./tecnologias-site";
import { guiaCrawler, guias, type Criterio } from "./guias-seo-geo";
import { analisarRobots, type ArquivoRobots } from "./robots-seo";

type ElementoHtml = {
  tagName: string;
  text: string;
  rawText: string;
  outerHTML: string;
  nextElementSibling: ElementoHtml | null;
  parentNode: ElementoHtml | null;
  closest(selector: string): ElementoHtml | null;
  querySelector(selector: string): ElementoHtml | null;
  querySelectorAll(selector: string): ElementoHtml[];
  getAttribute(nome: string): string | undefined;
};

// O Next já distribui este parser no pacote com versão fixada no projeto.
const { parse } = require("next/dist/compiled/node-html-parser") as {
  parse(html: string): ElementoHtml;
};

type Estado = "ok" | "ajuste" | "revisao" | "inconclusivo";

// Onde o problema aparece na pagina: os elementos encontrados no HTML, com trecho do codigo.
// escopo e seletor reproduzem a mesma busca no navegador, para gerar capturas destacando cada elemento.
// indices aponta a posicao de cada item em escopo.querySelectorAll(seletor).
export type Evidencia = {
  escopo: string;
  seletor: string;
  visual: boolean;
  total: number;
  itens: { indice: number; texto: string; trecho: string; imagem?: string }[];
};

type Resultado = { titulo: Criterio; estado: Estado; detalhe: string; acao?: string; evidencia?: Evidencia };
export type Verificacao = Omit<Resultado, "titulo"> & { titulo: string; guia: typeof guiaCrawler };

// Limite de elementos listados por item, para o relatorio continuar legivel.
const maxEvidencias = 12;

function trechoHtml(el: ElementoHtml) {
  const html = el.outerHTML.replace(/\s+/g, " ").trim();
  // Elementos grandes: mostra so a tag de abertura e o comeco do conteudo.
  return html.length > 220 ? `${html.slice(0, 217)}...` : html;
}

function evidencia(escopo: string, seletor: string, elementos: ElementoHtml[], indices: number[], visual = true, imagem?: (el: ElementoHtml) => string | undefined): Evidencia | undefined {
  if (!indices.length) return undefined;
  return {
    escopo, seletor, visual, total: indices.length,
    itens: indices.slice(0, maxEvidencias).map((indice) => {
      const el = elementos[indice];
      return { indice, texto: el.text.replace(/\s+/g, " ").trim().slice(0, 160), trecho: trechoHtml(el), imagem: imagem?.(el) };
    }),
  };
}

const todos = (lista: unknown[]) => lista.map((_, i) => i);
type Grupo = { pontuacao: number; verificacoes: Verificacao[] };

export type Diagnostico = {
  url: string;
  status: number;
  tecnologias: Tecnologia[];
  notaGeral: number;
  totalAvaliados: number;
  previa: {
    nome: string;
    titulo: string;
    descricao: string;
    imagem: string | null;
    textoImagem: string;
    favicon: string | null;
  };
  seo: Grupo;
  geo: Grupo;
  aeo: Grupo;
  acesso: Verificacao[];
};

function verificar(titulo: Criterio, passou: boolean, detalhe: string, acao: string, onde?: Evidencia): Resultado {
  return {
    titulo, estado: passou ? "ok" : "ajuste", detalhe: detalhe || "Nenhum valor correspondente encontrado.",
    acao: passou ? undefined : acao, evidencia: passou ? undefined : onde,
  };
}

function comGuias(resultados: Resultado[]): Verificacao[] {
  return resultados.map((resultado) => ({ ...resultado, guia: guias[resultado.titulo] }));
}

function grupo(resultados: Resultado[]): Grupo {
  const verificacoes = comGuias(resultados);
  return { pontuacao: calcularNota(verificacoes).notaGeral, verificacoes };
}

function calcularNota(verificacoes: Verificacao[]) {
  const aprovadas = verificacoes.filter(({ estado }) => estado === "ok").length;
  const totalAvaliados = verificacoes.filter(({ estado }) => estado === "ok" || estado === "ajuste").length;
  return { notaGeral: totalAvaliados ? Math.round(100 * aprovadas / totalAvaliados) : 0, totalAvaliados };
}

function inspecionarJsonLd(scripts: ElementoHtml[]) {
  let invalidos = 0;
  const metadados = { autor: false, data: false, identidade: false };
  const tipos = new Set<string>();
  for (const script of scripts) {
    try {
      const documento: unknown = JSON.parse(script.rawText);
      const itens = Array.isArray(documento) ? documento : [documento];
      for (const item of itens) {
        const nos = Array.isArray(item?.["@graph"]) ? [item, ...item["@graph"]] : [item];
        for (const no of nos) {
          if (!no || typeof no !== "object") continue;
          metadados.autor ||= Boolean(no.author || no.creator);
          metadados.data ||= Boolean(no.datePublished || no.dateModified);
          const tipo = no["@type"];
          metadados.identidade ||= Boolean(no.name && (Array.isArray(tipo) ? tipo : [tipo])
            .some((valor) => typeof valor === "string" && /(?:^|\/)(Organization|LocalBusiness|Person|Corporation)$/i.test(valor)));
          for (const valor of Array.isArray(tipo) ? tipo : [tipo]) {
            if (typeof valor === "string" && valor.trim()) tipos.add(valor.trim().slice(0, 80));
          }
        }
      }
    } catch {
      invalidos++;
    }
  }
  return { tipos: [...tipos].slice(0, 8), invalidos, ...metadados };
}

function httpUrl(valor: string, base?: URL) {
  try {
    const url = new URL(valor, base);
    return url.protocol === "http:" || url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

const palavras = (texto: string) => texto.trim().split(/\s+/).filter(Boolean).length;
const semAcento = (texto: string) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const inicioPergunta = /^(o que|oque|como|por que|porque|para que|quando|onde|quem|qual|quais|quanto|quantos|quantas|vale a pena|e possivel|existe|posso|preciso|devo|what|how|why|when|where|who|which|can|does|do|is|are|should)\b/;
const ehPergunta = (texto: string) => {
  const limpo = texto.replace(/\s+/g, " ").trim();
  return limpo.endsWith("?") || inicioPergunta.test(semAcento(limpo));
};

// Primeiro bloco de texto depois de um titulo, subindo ate tres niveis quando o titulo esta dentro de um wrapper.
function textoSeguinte(titulo: ElementoHtml) {
  let atual: ElementoHtml | null = titulo;
  for (let nivel = 0; atual && nivel < 3; nivel++, atual = atual.parentNode) {
    for (let irmao = atual.nextElementSibling; irmao; irmao = irmao.nextElementSibling) {
      if (/^H[1-6]$/.test(irmao.tagName)) return "";
      const bloco = /^(P|LI|DD)$/.test(irmao.tagName) ? irmao : irmao.querySelector("p, li, dd") ?? irmao;
      const texto = bloco.text.replace(/\s+/g, " ").trim();
      if (texto) return texto;
    }
  }
  return "";
}

export function analisarPagina({ html, url, status, robots, cabecalhos }: { html: string; url: URL; status: number; robots: string; cabecalhos?: CabecalhosTecnologia }, arquivoRobots: ArquivoRobots): Diagnostico {
  const pagina = parse(html);
  const head = pagina.querySelector("head") ?? pagina;
  const corpo = pagina.querySelector("body") ?? pagina;
  const titulo = head.querySelector("title")?.text.trim().slice(0, 180) ?? "";
  const metas = head.querySelectorAll("meta");
  const meta = (nome: string) => metas.find((el) => el.getAttribute("name")?.toLowerCase() === nome)?.getAttribute("content")?.trim() ?? "";
  const descricao = meta("description");
  const metadado = (nome: string) => metas.find((el) =>
    [el.getAttribute("property"), el.getAttribute("name")].some((chave) => chave?.toLowerCase() === nome)
  )?.getAttribute("content")?.trim() ?? "";
  const baseHref = head.querySelector("base[href]")?.getAttribute("href");
  const base = (baseHref && httpUrl(baseHref, url)) || url;
  const resolverImagem = (valor: string) => valor ? httpUrl(valor, base)?.href ?? null : null;
  const icone = head.querySelector('link[rel~="icon"][href], link[rel="apple-touch-icon"][href]');
  const previa = {
    nome: (metadado("og:site_name") || url.hostname).slice(0, 120),
    titulo: (metadado("og:title") || metadado("twitter:title") || titulo || url.hostname).slice(0, 180),
    descricao: (metadado("og:description") || metadado("twitter:description") || descricao).slice(0, 320),
    imagem: resolverImagem(metadado("og:image:secure_url") || metadado("og:image") || metadado("og:image:url") || metadado("twitter:image")),
    textoImagem: (metadado("og:image:alt") || metadado("twitter:image:alt")).slice(0, 200),
    favicon: resolverImagem(icone?.getAttribute("href")?.trim() ?? "") ?? new URL("/favicon.ico", url).href,
  };
  const principalMain = corpo.querySelector("main, [role=main]");
  const principal = principalMain ?? corpo.querySelector("article");
  const conteudo = principal ?? corpo;
  // Seletor da mesma regiao no navegador, para as capturas.
  const regiao = principalMain ? "main, [role=main]" : principal ? "article" : "body";
  const h1 = conteudo.querySelectorAll("h1");
  const idioma = pagina.querySelector("html")?.getAttribute("lang")?.trim().slice(0, 32) ?? "";
  const canonicos = head.querySelectorAll("link").filter((el) => el.getAttribute("rel")?.toLowerCase().split(/\s+/).includes("canonical"));
  const canonico = httpUrl(canonicos[0]?.getAttribute("href")?.trim() ?? "");
  const metaBots = metas.flatMap((el) => {
    const agente = el.getAttribute("name")?.toLowerCase();
    return agente ? [{ agente, valor: el.getAttribute("content") ?? "" }] : [];
  });
  const cabecalhoBots: typeof metaBots = [];
  let escopo = "robots";
  for (const parte of robots.split(",")) {
    const valor = parte.trim();
    const prefixo = valor.match(/^([a-z][a-z0-9_-]*):\s*/i);
    const temAgente = prefixo && !/^(max-snippet|max-image-preview|max-video-preview|unavailable_after)$/i.test(prefixo[1]);
    if (temAgente) escopo = prefixo[1].toLowerCase();
    cabecalhoBots.push({ agente: escopo, valor: temAgente ? valor.slice(prefixo[0].length) : valor });
  }
  const bots = [...metaBots, ...cabecalhoBots];
  const diretivasPara = (agente: string) => bots.filter((d) => d.agente === "robots" || d.agente === agente.toLowerCase()).map((d) => d.valor);
  const bloqueia = (diretivas: string[]) => diretivas.some((d) => /(?:^|[\s,])(?:noindex|none)(?:$|[\s,])/i.test(d));
  const bloqueiaIndexacao = bloqueia([...diretivasPara("Googlebot"), ...diretivasPara("Bingbot")]);
  const restringeTrechos = [...diretivasPara("Googlebot"), ...diretivasPara("Bingbot")]
    .some((d) => /(?:^|[\s,])(?:nosnippet|none|max-snippet:\s*0)(?:$|[\s,])/i.test(d));
  const acesso = analisarRobots(arquivoRobots, url);
  const imagens = corpo.querySelectorAll("img");
  const imagensSemAlt = corpo.querySelectorAll("img:not([alt])");
  const semAlt = imagensSemAlt.length;

  const schema = inspecionarJsonLd(pagina.querySelectorAll('script[type="application/ld+json"]'));
  const autorVisivel = conteudo.querySelector('[rel~="author"], [itemprop="author"]');
  const autor = Boolean(autorVisivel?.text.trim() || meta("author") || schema.autor);
  const artigo = conteudo.querySelector("article") || corpo.querySelector("article") ||
    schema.tipos.some((tipo) => /(?:Article|BlogPosting)$/i.test(tipo));
  const data = schema.data || Boolean(conteudo.querySelector("time[datetime]") ||
    metas.some((el) => /^article:(published|modified)_time$/i.test(el.getAttribute("property") ?? "") && el.getAttribute("content")));
  const titulos = conteudo.querySelectorAll("h1, h2, h3, h4, h5, h6");
  const niveis = titulos.map((el) => Number(el.tagName.slice(1)));
  const indicesSaltos = niveis.flatMap((nivel, i) => (i > 0 && nivel > niveis[i - 1] + 1 ? [i] : []));
  const saltos = indicesSaltos.length;
  const tituloOuSecao = titulos.some((el) => el.text.trim());
  const linksInternos = new Set<string>();
  // AEO: perguntas, respostas diretas e blocos faceis de extrair.
  const subtitulosAeo = conteudo.querySelectorAll("h2, h3, h4");
  const indicesPerguntas = subtitulosAeo.flatMap((el, i) => (ehPergunta(el.text) ? [i] : []));
  const indicesSemResposta = indicesPerguntas.filter((i) => {
    const total = palavras(textoSeguinte(subtitulosAeo[i]));
    return total < 8 || total > 90;
  });
  const blocosTexto = conteudo.querySelectorAll("p");
  const primeiroParagrafo = blocosTexto.findIndex((el) => palavras(el.text) >= 8);
  const palavrasResumo = primeiroParagrafo >= 0 ? palavras(blocosTexto[primeiroParagrafo].text) : 0;
  const indicesLongos = blocosTexto.flatMap((el, i) => (palavras(el.text) > 150 ? [i] : []));
  const listas = conteudo.querySelectorAll("ol, ul").filter((el) => !el.closest("nav") && el.querySelectorAll("li").length >= 3).length;
  const tabelas = conteudo.querySelectorAll("table").length;
  const faqMarcado = schema.tipos.some((tipo) => /(?:^|\/)(FAQPage|QAPage)$/i.test(tipo));
  const restringeCopilot = diretivasPara("Bingbot").some((d) => /(?:^|[\s,])(?:noarchive|nocache)(?:$|[\s,])/i.test(d));
  const subtitulos = conteudo.querySelectorAll("h2, h3").filter((el) => el.text.trim()).length;
  const paragrafos = conteudo.querySelectorAll("p, li, dd").filter((el) => el.text.trim().split(/\s+/).length >= 8).length;
  const linksExternos = new Set(conteudo.querySelectorAll("a[href], blockquote[cite]").flatMap((el) => {
    const destino = httpUrl(el.getAttribute("href") ?? el.getAttribute("cite") ?? "", url);
    if (!destino) return [];
    if (destino.hostname.replace(/^www\./, "") !== url.hostname.replace(/^www\./, "")) return [destino.hostname];
    if (destino.pathname !== url.pathname) linksInternos.add(destino.pathname);
    return [];
  }));

  const resultado = {
    url: url.href,
    status,
    previa,
    tecnologias: detectarTecnologias(pagina, url, cabecalhos),
    acesso: [
      ...acesso.crawlers.map(({ bot, nome, permitido, detalhe }): Verificacao => ({
        titulo: `${nome} · ${bot}`,
        guia: guiaCrawler,
        estado: permitido === null ? "inconclusivo" : permitido ? "ok" : "ajuste",
        detalhe: permitido === false ? `${detalhe} Revise o bloqueio se quiser permitir a descoberta desta página.` : detalhe,
      })),
      ...comGuias([
      verificar("Permissão para gerar trechos", !restringeTrechos, restringeTrechos ? "Foi detectada uma restrição total de trechos para Googlebot ou Bingbot." : "Nenhuma restrição total de trechos foi detectada para Googlebot ou Bingbot.", "Revise nosnippet, max-snippet:0 ou none nas diretivas aplicáveis à busca."),
      verificar("Uso em respostas do Bing e do Copilot", !restringeCopilot, restringeCopilot ? "Diretiva noarchive ou nocache detectada para Bingbot." : "Nenhuma diretiva noarchive ou nocache foi detectada para Bingbot.", "Revise noarchive e nocache se quiser que a página seja usada em respostas do Copilot."),
      { titulo: "Controle de IA generativa no Google", estado: "revisao", detalhe: "Esta configuração fica no Search Console e não aparece no HTML. Confirme que o site está incluído nos recursos de IA generativa da Pesquisa." },
      { titulo: "Sitemap no robots.txt", estado: acesso.sitemaps ? "ok" : arquivoRobots ? "revisao" : "inconclusivo",
        detalhe: acesso.sitemaps ? `${acesso.sitemaps} referências declaradas. Verifique se o sitemap inclui a URL canônica.` : "Se houver um sitemap, indique sua URL ou confirme o envio no painel do buscador." },
      ]),
    ],
    seo: grupo([
      verificar("HTTPS", url.protocol === "https:", `Protocolo da URL final: ${url.protocol.slice(0, -1).toUpperCase()}.`, "Sirva a página em HTTPS e redirecione o endereço HTTP."),
      verificar("Título da página", Boolean(titulo), titulo, "Inclua um título único e descritivo no elemento title."),
      verificar("Meta description", Boolean(descricao), descricao.slice(0, 240), "Escreva uma descrição específica para esta página."),
      verificar("Título principal", h1.length === 1 && Boolean(h1[0].text.trim()), `${h1.length} elementos H1. ${h1[0]?.text.trim().slice(0, 180) ?? ""}`.trim(), "Use um H1 com texto que identifique o assunto.",
        evidencia(regiao, "h1", h1, todos(h1))),
      verificar("URL canônica", canonicos.length === 1 && Boolean(canonico), `${canonicos.length} declarações. ${canonico?.href.slice(0, 240) ?? ""}`.trim(), "Defina um único link canonical com a URL absoluta preferida.",
        evidencia("head", 'link[rel~="canonical" i]', canonicos, todos(canonicos), false)),
      verificar("Diretivas de indexação", !bloqueiaIndexacao, bloqueiaIndexacao ? "Diretiva noindex ou none detectada para Googlebot ou Bingbot." : "Nenhuma diretiva noindex encontrada para Googlebot ou Bingbot.", "Foi encontrada uma diretiva de exclusão. Se a página deve aparecer na busca, revise as meta tags de robots e o cabeçalho X-Robots-Tag."),
      verificar("Idioma do documento", Boolean(idioma), idioma, "Declare o idioma principal no atributo lang do elemento html."),
      verificar("Alternativas de imagem", semAlt === 0, `${semAlt} de ${imagens.length} imagens sem atributo alt.`, `${semAlt} de ${imagens.length} imagens sem alt. Descreva imagens informativas e use alt vazio em imagens decorativas.`,
        evidencia("body", "img:not([alt])", imagensSemAlt, todos(imagensSemAlt), true,
          (img) => resolverImagem((img.getAttribute("src") ?? "").trim()) ?? undefined)),
      verificar("Viewport para celulares", /(?:^|,)\s*width\s*=\s*device-width(?:\s*,|\s*$)/i.test(meta("viewport")), meta("viewport").slice(0, 180), "Defina o viewport com largura igual à do dispositivo."),
      { titulo: "Versões internacionais", estado: "revisao", detalhe: `${head.querySelectorAll('link[hreflang]').length} referências hreflang no HTML. Aplique esta revisão se houver versões equivalentes em outros idiomas ou regiões.` },
      { titulo: "Desempenho e Core Web Vitals", estado: "revisao", detalhe: "As notas de velocidade no celular e no computador aparecem no topo do relatório. Para LCP, INP e CLS em detalhe, abra o PageSpeed Insights." },
      { titulo: "Indexação real e descoberta", estado: "revisao", detalhe: "Consulte a URL nas ferramentas de inspeção dos buscadores." },
    ]),
    geo: grupo([
      verificar("Texto no HTML inicial", paragrafos > 0, `${paragrafos} blocos de texto substantivo detectados no HTML recebido.`, "Entregue a informação central como texto no HTML inicial."),
      verificar("Conteúdo principal identificável", Boolean(principal), principal ? `Região identificada em <${principal.tagName.toLowerCase()}>.` : "Nenhuma região main ou article foi encontrada.", "Delimite semanticamente o conteúdo central da página."),
      verificar("Hierarquia dos títulos", tituloOuSecao && saltos === 0, `${subtitulos} subtítulos H2 ou H3 e ${saltos} saltos de nível detectados.`, "Use títulos descritivos e organize subtítulos em ordem hierárquica.",
        evidencia(regiao, "h1, h2, h3, h4, h5, h6", titulos, indicesSaltos)),
      verificar("Links internos de contexto", linksInternos.size > 0, `${linksInternos.size} caminhos internos distintos no conteúdo analisado.`, "Onde fizer sentido, conecte a página a guias, serviços, casos ou tópicos relacionados por links HTML."),
      { titulo: "Dados estruturados", estado: schema.invalidos ? "ajuste" : schema.tipos.length ? "ok" : "revisao",
        detalhe: schema.invalidos ? `${schema.invalidos} blocos com erro de sintaxe JSON. Corrija o código e confira a correspondência com o conteúdo visível.` : schema.tipos.length ? `Tipos declarados: ${schema.tipos.join(", ")}. A auditoria verifica sintaxe e tipos detectados.` : "Se houver um tipo aplicável, descreva a entidade principal com marcação coerente com o conteúdo visível." },
      { titulo: "Autoria e organização responsável", estado: autor || schema.identidade ? "ok" : artigo ? "ajuste" : "revisao",
        detalhe: autor || schema.identidade ? "Foram detectados sinais de autoria ou identidade da organização. Confira se a informação é clara para o leitor." : "Identifique o responsável pelo conteúdo ou pelo site. Em artigos, inclua uma assinatura acompanhada de perfil quando pertinente." },
      { titulo: "Data editorial", estado: data ? "ok" : "revisao",
        detalhe: data ? "Data editorial encontrada na marcação. Confira se ela corresponde à publicação ou à última alteração relevante." : "Em artigos e informações que mudam com o tempo, indique a data de publicação ou de atualização." },
      { titulo: "Fontes e evidências", estado: "revisao",
        detalhe: `${linksExternos.size} domínios externos encontrados no conteúdo analisado. Confira se afirmações importantes se apoiam em fontes primárias, dados próprios ou evidências verificáveis.` },
      { titulo: "Respostas úteis para o público", estado: "revisao", detalhe: "Compare o texto com as perguntas e necessidades reais do público." },
      { titulo: "Originalidade e experiência", estado: "revisao", detalhe: "Revise contribuições próprias, exemplos e evidências práticas." },
      { titulo: "Menções e citações em respostas de IA", estado: "revisao", detalhe: "Use a consulta às IAs no fim do relatório para ver se ChatGPT, Gemini, Perplexity e Claude citam esta página." },
    ]),
    aeo: grupo([
      verificar("Perguntas como subtítulos", indicesPerguntas.length > 0, `${indicesPerguntas.length} de ${subtitulosAeo.length} subtítulos H2 a H4 escritos como pergunta.`, "Reescreva as seções principais como perguntas reais do público, quando o tema permitir."),
      indicesPerguntas.length
        ? verificar("Resposta direta após cada pergunta", indicesSemResposta.length === 0, `${indicesPerguntas.length - indicesSemResposta.length} de ${indicesPerguntas.length} perguntas têm logo abaixo uma resposta de 8 a 90 palavras.`, "Coloque um parágrafo curto e completo logo abaixo de cada pergunta destacada.",
          evidencia(regiao, "h2, h3, h4", subtitulosAeo, indicesSemResposta))
        : { titulo: "Resposta direta após cada pergunta", estado: "inconclusivo", detalhe: "Nenhum subtítulo em forma de pergunta foi encontrado para avaliar as respostas." },
      verificar("Resumo direto no início", palavrasResumo >= 15 && palavrasResumo <= 80, primeiroParagrafo < 0 ? "Nenhum parágrafo de texto foi encontrado no conteúdo principal." : `O primeiro parágrafo tem ${palavrasResumo} palavras.`, palavrasResumo > 80 ? "Encurte o primeiro parágrafo para até 80 palavras, com a resposta principal logo no começo." : "Abra a página com um parágrafo que resuma o assunto em 15 a 80 palavras.",
        primeiroParagrafo >= 0 ? evidencia(regiao, "p", blocosTexto, [primeiroParagrafo]) : undefined),
      verificar("Parágrafos fáceis de extrair", indicesLongos.length === 0, `${indicesLongos.length} de ${blocosTexto.length} parágrafos com mais de 150 palavras.`, "Divida os parágrafos longos em blocos com uma ideia cada.",
        evidencia(regiao, "p", blocosTexto, indicesLongos)),
      { titulo: "Listas e tabelas", estado: listas || tabelas ? "ok" : "revisao",
        detalhe: listas || tabelas ? `Listas com 3 ou mais itens: ${listas}. Tabelas: ${tabelas}.` : "Nenhuma lista com 3 ou mais itens nem tabela foi encontrada. Avalie se há etapas ou comparações que ficariam mais claras nesse formato." },
      { titulo: "Perguntas frequentes marcadas", estado: faqMarcado ? "ok" : "revisao",
        detalhe: faqMarcado ? "Marcação FAQPage ou QAPage encontrada. Confira se ela corresponde ao texto visível." : indicesPerguntas.length >= 3 ? `A página tem ${indicesPerguntas.length} perguntas nos subtítulos, mas nenhuma marcação FAQPage. Avalie se elas formam uma seção de perguntas frequentes.` : "Nenhuma marcação FAQPage ou QAPage encontrada. Avalie se uma seção de perguntas frequentes ajudaria o público." },
      { titulo: "Nomes e fatos consistentes", estado: "revisao", detalhe: "Compare nome da empresa, serviços, preços e dados com as outras páginas e perfis externos." },
    ]),
  };
  const nota = calcularNota([...resultado.acesso, ...resultado.seo.verificacoes, ...resultado.geo.verificacoes, ...resultado.aeo.verificacoes]);
  return { ...resultado, ...nota };
}
