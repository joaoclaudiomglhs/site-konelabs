# Site Konelabs

Next.js 16 (App Router) + React 19, CSS próprio com os tokens do Guia Konelabs, ícones Lucide, Motion para entradas escalonadas com mola e Lenis para rolagem suave.

## Rodar

    npm install
    npm run imagens   # baixa as capas dos projetos do site atual para public/
    npm run dev       # http://localhost:3000

Build de produção: `npm run build` e `npm start`.

## Onde editar

- Todo o texto: `content/site.ts`
- Regras de texto: `regras-texto-sem-cara-de-ia.md` (vale para site, blog e propostas). No Claude Code, o skill `sem-cara-de-ia` aplica essas regras.
- Cores, espaçamentos e estilos: `app/globals.css` (tokens no topo)
- Logos de clientes: salve em `public/clientes/` com o nome indicado em `content/site.ts`. Enquanto o arquivo não existir, aparece o nome em texto.
- Capas: `public/capas/`. Sem o arquivo, aparece um placeholder com o nome do projeto.

## Variáveis de ambiente

- `PAGESPEED_API_KEY`: chave da API PageSpeed Insights do Google, usada para medir a velocidade na análise de SEO e GEO (`/ferramentas/seo-geo`). Sem ela, a API usa uma cota anônima compartilhada que costuma estar esgotada, e os cards de velocidade mostram "Limite de medições do Google atingido". Crie a chave no Google Cloud (APIs e serviços, ative "PageSpeed Insights API" e gere uma chave de API) e cadastre na Vercel em Settings, Environment Variables, para Production e Preview.

## Pendências de conteúdo

Veja `inventario/inventario-site-atual.md`, seção 6.
