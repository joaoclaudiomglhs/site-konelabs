import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Chromium das capturas da analise de SEO e GEO: fica fora do bundle e e carregado no servidor.
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  // Arquivos cifrados das propostas, lidos pelas rotas em app/propostas no servidor.
  outputFileTracingIncludes: {
    "/propostas/**": ["./conteudo-privado/**"],
    // Binarios compactados do Chromium, extraidos em /tmp na primeira execucao.
    "/api/seo-geo/evidencias": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
  // Propostas nunca entram em buscadores.
  async headers() {
    return [
      {
        source: "/propostas/:caminho*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
