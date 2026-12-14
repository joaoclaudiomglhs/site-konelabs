# Site Konelabs

Next.js 16 (App Router) + React 19, CSS próprio com os tokens do Guia Konelabs, ícones Lucide, Motion para entradas escalonadas com mola e Lenis para rolagem suave.

## Rodar

    npm install
    npm run imagens   # baixa as capas dos projetos do site atual para public/
    npm run dev       # http://localhost:3000

Build de produção: `npm run build` e `npm start`.

## Onde editar

- Todo o texto: `content/site.ts`
- Cores, espaçamentos e estilos: `app/globals.css` (tokens no topo)
- Logos de clientes: salve em `public/clientes/` com o nome indicado em `content/site.ts`. Enquanto o arquivo não existir, aparece o nome em texto.
- Capas: `public/capas/`. Sem o arquivo, aparece um placeholder com o nome do projeto.

## Variáveis de ambiente

- `PAGESPEED_API_KEY`: chave da API PageSpeed Insights do Google, usada para medir a velocidade na análise de SEO e GEO (`/ferramentas/seo-geo`). Sem ela, a API usa uma cota anônima compartilhada que costuma estar esgotada, e os cards de velocidade mostram "Limite de medições do Google atingido". Crie a chave no Google Cloud (APIs e serviços, ative "PageSpeed Insights API" e gere uma chave de API) e cadastre na Vercel em Settings, Environment Variables, para Production e Preview.

Teste real nas IAs (`/api/seo-geo/ias`). Cada chave ativa uma plataforma; sem nenhuma, a seção mostra que a consulta não está ativa. As chamadas são pagas por uso em cada provedor.

- `OPENAI_API_KEY`: ChatGPT, pela Responses API com a ferramenta `web_search`. Modelo em `OPENAI_MODEL` (padrão `gpt-5-mini`).
- `GEMINI_API_KEY`: Gemini, pela Gemini API com a ferramenta `google_search`. Modelo em `GEMINI_MODEL` (padrão `gemini-3.5-flash`).
- `PERPLEXITY_API_KEY`: Perplexity, pela Sonar API. Modelo em `PERPLEXITY_MODEL` (padrão `sonar`).
- `ANTHROPIC_API_KEY`: Claude, pela Messages API com a ferramenta de busca na web. Modelo em `ANTHROPIC_MODEL` (padrão `claude-opus-5-5`).
- `IAS_LIMITE_DIARIO`: consultas por visitante por dia (padrão 3). `IAS_LIMITE_GERAL`: consultas por dia no site todo (padrão 60). Os limites ficam na memória de cada instância do servidor, então são aproximados.

## Pendências de conteúdo

Veja `inventario/inventario-site-atual.md`, seção 6.
