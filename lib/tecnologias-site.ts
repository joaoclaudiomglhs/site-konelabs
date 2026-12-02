type Elemento = {
  rawText: string;
  getAttribute(nome: string): string | undefined;
  querySelectorAll(seletor: string): Elemento[];
};

export const cabecalhosTecnologia = ["server", "x-powered-by", "cf-ray", "x-vercel-id", "x-nf-request-id", "x-wix-request-id", "x-framer-cache", "x-shopid"] as const;
type Cabecalho = (typeof cabecalhosTecnologia)[number];
export type CabecalhosTecnologia = Partial<Record<Cabecalho, string>>;
export type Tecnologia = { nome: string; categoria: string; evidencias: string[]; versao?: string };

type Sinais = {
  gerador: string;
  recursos: URL[];
  scripts: string[];
  pagina: Elemento;
  cabecalhos: CabecalhosTecnologia;
};

type Evidencia = { texto: string; versao?: string };
type Regra = [nome: string, categoria: string, ...detectores: ((sinais: Sinais) => Evidencia | undefined)[]];

function gerador(padrao: RegExp) {
  return ({ gerador }: Sinais) => {
    const achado = gerador.match(padrao);
    return achado ? { texto: "Meta tag generator", versao: achado[1] } : undefined;
  };
}

function cabecalho(nome: Cabecalho, padrao?: RegExp) {
  return ({ cabecalhos }: Sinais) => {
    const valor = cabecalhos[nome];
    if (!valor) return;
    const achado = padrao?.exec(valor);
    if (!padrao || achado) return { texto: `Cabeçalho HTTP ${nome}`, versao: achado?.[1] };
  };
}

function recurso(host: string, caminho?: RegExp) {
  return ({ recursos }: Sinais) => recursos.some((url) =>
    (url.hostname === host || url.hostname.endsWith(`.${host}`)) && (!caminho || caminho.test(url.pathname))
  ) ? { texto: `Recurso de ${host}${caminho ? " com caminho característico" : ""}` } : undefined;
}

function caminhoLocal(padrao: RegExp, exemplo: string) {
  return ({ recursos }: Sinais) => recursos.some(({ pathname }) => padrao.test(pathname)) ?
    { texto: `Recurso com caminho ${exemplo}` } : undefined;
}

function marcador(seletor: string, descricao: string) {
  return ({ pagina }: Sinais) => pagina.querySelectorAll(seletor).length ? { texto: descricao } : undefined;
}

function script(padrao: RegExp, descricao: string) {
  return ({ scripts }: Sinais) => scripts.some((texto) => padrao.test(texto)) ? { texto: descricao } : undefined;
}

const regras: Regra[] = [
  ["WordPress", "CMS e publicação", gerador(/^WordPress(?:\s+([\d.]+))?\b/i), caminhoLocal(/\/(?:wp-content|wp-includes)\//i, "wp-content ou wp-includes")],
  ["Drupal", "CMS e publicação", gerador(/^Drupal(?:\s+([\d.]+))?\b/i), marcador("script[data-drupal-selector]", "Atributo data-drupal-selector em script")],
  ["Joomla", "CMS e publicação", gerador(/^Joomla!?\b/i)],
  ["Ghost", "CMS e publicação", gerador(/^Ghost(?:\s+([\d.]+))?\b/i)],
  ["Webflow", "CMS e publicação", gerador(/^Webflow\b/i), marcador("html[data-wf-site][data-wf-page]", "Identificadores data-wf-site e data-wf-page")],
  ["Framer", "CMS e publicação", gerador(/^Framer\b/i), cabecalho("x-framer-cache"), marcador("html[data-framer-site]", "Atributo data-framer-site")],
  ["Wix", "CMS e publicação", gerador(/^Wix(?:\.com)?\b/i), cabecalho("x-wix-request-id"), recurso("parastorage.com", /\/services\/wix-thunderbolt\//i)],
  ["Squarespace", "CMS e publicação", gerador(/^Squarespace\b/i), script(/\bStatic\.SQUARESPACE_CONTEXT\s*=/, "Objeto SQUARESPACE_CONTEXT em script")],
  ["Shopify", "Comércio eletrônico", cabecalho("x-shopid"), recurso("cdn.shopify.com", /^\/s\//), script(/\bShopify\.shop\s*=/, "Configuração Shopify.shop em script")],
  ["WooCommerce", "Comércio eletrônico", gerador(/^WooCommerce(?:\s+([\d.]+))?\b/i), caminhoLocal(/\/wp-content\/plugins\/woocommerce\//i, "wp-content/plugins/woocommerce")],
  ["Next.js", "Frameworks e bibliotecas", cabecalho("x-powered-by", /^Next\.js(?:\/([\d.]+))?\b/i), marcador("script#__NEXT_DATA__", "Dados de inicialização __NEXT_DATA__"), caminhoLocal(/\/_next\/static\//, "_next/static")],
  ["Nuxt", "Frameworks e bibliotecas", marcador("script#__NUXT_DATA__", "Dados de inicialização __NUXT_DATA__"), script(/\bwindow\.__NUXT__\s*=/, "Objeto window.__NUXT__")],
  ["Astro", "Frameworks e bibliotecas", gerador(/^Astro(?:\s+v?([\d.]+))?\b/i), marcador("astro-island", "Elemento astro-island no HTML")],
  ["Gatsby", "Frameworks e bibliotecas", gerador(/^Gatsby(?:\s+([\d.]+))?\b/i), script(/\bwindow\.___gatsby\b/, "Marcador window.___gatsby")],
  ["Angular", "Frameworks e bibliotecas", ({ pagina }) => {
    const versao = pagina.querySelectorAll("[ng-version]")[0]?.getAttribute("ng-version");
    return versao && /^\d+(?:\.\d+){0,3}$/.test(versao) ? { texto: "Atributo ng-version no HTML", versao } : undefined;
  }],
  ["React", "Frameworks e bibliotecas", recurso("unpkg.com", /^\/react(?:-dom)?(?:@[^/]+)?\/umd\//), recurso("cdn.jsdelivr.net", /^\/npm\/react(?:-dom)?(?:@[^/]+)?\/umd\//)],
  ["Bootstrap", "Frameworks e bibliotecas", recurso("cdn.jsdelivr.net", /^\/npm\/bootstrap@/), recurso("bootstrapcdn.com", /\/bootstrap\/(?:[^/]+\/)+bootstrap(?:\.bundle)?(?:\.min)?\.(?:css|js)$/i)],
  ["jQuery", "Frameworks e bibliotecas", ({ recursos }) => {
    const arquivo = recursos.map(({ pathname }) => pathname.match(/\/jquery(?:-([\d.]+))?(?:\.min)?\.js$/i)).find(Boolean);
    return arquivo ? { texto: "Arquivo jquery.js ou variante versionada", versao: arquivo[1] } : undefined;
  }],
  ["Cloudflare", "Infraestrutura", cabecalho("cf-ray"), cabecalho("server", /^cloudflare\b/i)],
  ["Vercel", "Infraestrutura", cabecalho("x-vercel-id"), cabecalho("server", /^Vercel\b/i)],
  ["Netlify", "Infraestrutura", cabecalho("x-nf-request-id"), cabecalho("server", /^Netlify\b/i)],
  ["NGINX", "Infraestrutura", cabecalho("server", /^nginx(?:\/([\d.]+))?\b/i)],
  ["Apache HTTP Server", "Infraestrutura", cabecalho("server", /^Apache(?:\/([\d.]+))?(?=\s|$)/i)],
  ["PHP", "Infraestrutura", cabecalho("x-powered-by", /^PHP(?:\/([\d.]+))?\b/i)],
  ["Google Tag Manager", "Métricas e marketing", recurso("googletagmanager.com", /^\/(?:gtm\.js|ns\.html)$/), script(/googletagmanager\.com\/gtm\.js\?id=/i, "Carregamento do GTM em script inline")],
  ["Google Analytics", "Métricas e marketing", recurso("google-analytics.com", /^\/(?:analytics\.js|ga\.js)$/), script(/\bgtag\s*\(\s*["']config["']\s*,\s*["'](?:G-|UA-)[\w-]+["']/i, "Configuração de medição do Google Analytics"), ({ recursos }) =>
    recursos.some((url) => url.hostname === "www.googletagmanager.com" && url.pathname === "/gtag/js" && /^(G-|UA-)/i.test(url.searchParams.get("id") ?? "")) ?
      { texto: "Script gtag.js com identificador do Google Analytics" } : undefined],
  ["Microsoft Clarity", "Métricas e marketing", recurso("clarity.ms", /^\/tag\//), script(/https:\/\/www\.clarity\.ms\/tag\//i, "Carregamento do Clarity em script inline")],
  ["Meta Pixel", "Métricas e marketing", recurso("connect.facebook.net", /\/fbevents\.js$/), script(/\bfbq\s*\(\s*["']init["']\s*,\s*["']\d+/i, "Inicialização fbq em script inline")],
  ["Hotjar", "Métricas e marketing", recurso("hotjar.com"), script(/static\.hotjar\.com\/c\/hotjar-/i, "Carregamento do Hotjar em script inline")],
  ["HubSpot", "Métricas e marketing", recurso("hs-scripts.com"), recurso("hsforms.net")],
  ["Stripe", "Pagamentos", recurso("js.stripe.com", /^\/v[2-9]\b/)],
  ["PayPal", "Pagamentos", recurso("paypal.com", /^\/sdk\/js$/)],
  ["Google Fonts", "Fontes", recurso("fonts.googleapis.com", /^\/css2?$/), recurso("fonts.gstatic.com", /^\/s\//)],
  ["Adobe Fonts", "Fontes", recurso("use.typekit.net", /\.(?:css|js)$/)],
  ["Cookiebot", "Consentimento", recurso("cookiebot.com", /^\/uc\.js$/)],
  ["OneTrust", "Consentimento", recurso("cookielaw.org", /\/otSDKStub\.js$/i)],
];

export function detectarTecnologias(pagina: Elemento, url: URL, cabecalhos: CabecalhosTecnologia = {}): Tecnologia[] {
  const scripts = pagina.querySelectorAll("script");
  const elementos = pagina.querySelectorAll('script[src], link[href], iframe[src], img[src]');
  const recursos = elementos.flatMap((elemento) => {
    const endereco = (elemento.getAttribute("src") ?? elemento.getAttribute("href"))?.trim();
    if (!endereco || endereco.length > 4096) return [];
    try {
      const destino = new URL(endereco, url);
      return ["https:", "http:"].includes(destino.protocol) ? [destino] : [];
    } catch {
      return [];
    }
  });
  const sinais: Sinais = {
    gerador: pagina.querySelectorAll("meta[name]")
      .find((el) => el.getAttribute("name")?.toLowerCase() === "generator")?.getAttribute("content")?.trim().slice(0, 256) ?? "",
    scripts: scripts.filter((el) => !el.getAttribute("src") && !/json/i.test(el.getAttribute("type") ?? "")).map((el) => el.rawText),
    recursos, pagina, cabecalhos,
  };
  return regras.flatMap(([nome, categoria, ...detectores]) => {
    const achados = detectores.flatMap((detectar) => detectar(sinais) ?? []);
    return achados.length ? [{
      nome, categoria, evidencias: [...new Set(achados.map(({ texto }) => texto))],
      versao: achados.find(({ versao }) => versao)?.versao,
    }] : [];
  });
}
