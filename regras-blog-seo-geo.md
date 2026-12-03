# Regras do blog Konelabs: SEO e GEO

Regras obrigatórias para planejar, escrever, revisar e publicar qualquer artigo do blog (`/blog`). O objetivo de cada post é ser encontrado no Google, ser citado por assistentes de IA (ChatGPT, Gemini, Claude, Perplexity, AI Overviews e Modo IA do Google) e levar o leitor a um dos serviços da Konelabs.

Este documento complementa `regras-ux-ui.md` e `regras-texto-sem-cara-de-ia.md`. As regras de texto de lá valem aqui: sem emojis, sem travessão longo, voz ativa, frases curtas, nada de linguagem de marketing genérica e nenhum dos padrões de texto com cara de IA.

## 1. Premissas fixas

Todo post parte de duas premissas. Um tema que não se liga a nenhuma delas não entra no blog.

### 1.1 Os serviços

Todo post tem um serviço principal (campo `servico` em `content/blog.ts`), escolhido entre as páginas que já existem:

| Serviço | Página | Temas que levam a ele |
| --- | --- | --- |
| Desenvolvimento de sites | `/servicos/desenvolvimento-de-sites` | site institucional, landing page, loja virtual, redesign, Framer, performance, conversão, experiência no site |
| Software sob medida | `/servicos/software-sob-medida` | SaaS, aplicativos, sistemas internos, UX e UI, produto digital, usabilidade, métricas de experiência, IA em produtos |
| Consultoria SEO e GEO | `/servicos/consultoria-seo-geo` | SEO técnico, indexação, dados estruturados, conteúdo para busca, buscas com IA, posicionamento local |

Regras:

- O post explica o tema por inteiro, de forma útil mesmo para quem nunca vai contratar. A ligação com o serviço aparece no fim, em uma seção prática ("como resolver isso no seu site ou sistema"), e no bloco de serviço relacionado que a página monta sozinha.
- Pelo menos um link no texto para a página do serviço principal, com um texto de link descritivo (por exemplo "desenvolvimento de sites", nunca "clique aqui").
- Quando fizer sentido, um link para outro serviço, para uma ferramenta (`/ferramentas/seo-geo`, `/ferramentas/serp`) ou para outro post.
- Descrever o serviço só com o que já está publicado em `content/site.ts`. Não prometer prazo, preço, resultado ou entrega que o site não promete.

### 1.2 A localização: Brasília (DF)

A Konelabs fica em Brasília e atende todo o Brasil, os EUA e o Canadá (`areaAtendida` em `content/site.ts`). O post reforça essa entidade sem parecer forçado:

- Citar Brasília no texto pelo menos uma vez, de preferência na seção final ligada ao serviço ("A Konelabs, em Brasília, ...").
- Quando o tema tiver recorte local, usar a forma como as pessoas buscam: "em Brasília", "no DF", "Distrito Federal". Exemplo de título: "Quanto custa um site institucional em Brasília".
- Usar exemplos e contextos locais só quando forem reais e verificáveis (setores fortes no DF, órgãos públicos, eventos). Nunca inventar clientes, casos ou números locais.
- Não repetir "Brasília" em todo parágrafo nem criar posts quase iguais trocando só a cidade ou a região administrativa. O Google trata isso como conteúdo em escala para manipular ranking.
- Mencionar a área atendida completa (todo o Brasil, EUA e Canadá) quando citar a Konelabs, para não limitar o alcance do post.

## 2. Escolha do tema

- Partir de uma pergunta real do público: dúvidas de clientes em conversas comerciais, perguntas do FAQ do site, buscas do Google Search Console e sugestões do analisador de SERP.
- Um post responde a uma intenção principal. Se o tema tem duas intenções diferentes (por exemplo "o que é" e "quanto custa"), avaliar se são dois posts.
- Antes de escrever, buscar o termo no Google e em um assistente de IA. Anotar o que já aparece e o que falta. O post precisa trazer algo que as respostas atuais não trazem: experiência prática, exemplo, cálculo, comparação, opinião fundamentada.
- Não escrever post que só resume o que já existe. O guia do Google para buscas com IA pede conteúdo próprio, com ponto de vista e experiência de primeira mão, e não algo que qualquer IA geraria sozinha.
- Não criar uma página para cada variação de palavra-chave. Uma página completa vale mais do que várias rasas.

## 3. Estrutura do artigo

A página `/blog/[slug]` já monta a estrutura. O conteúdo precisa preencher cada parte assim:

| Campo em `content/blog.ts` | Onde aparece | Regra |
| --- | --- | --- |
| `slug` | URL | Curto, em minúsculas, com hifens, sem acentos, sem data e sem palavras vazias. Contém o termo principal. Não muda depois de publicado. |
| `tituloSeo` | Aba e resultado do Google | Até cerca de 60 caracteres (o site acrescenta "\| Konelabs"). Termo principal no começo. |
| `titulo` | H1 | Termo principal e a promessa do artigo. Pode ser mais longo que o `tituloSeo`. Um só H1 por página. |
| `descricaoSeo` | Meta description, Open Graph e lista do blog | Entre 140 e 160 caracteres. Diz o que a pessoa vai aprender. Sem aspas e sem reticências. |
| `resumo` | Primeiro parágrafo | Resposta direta à pergunta principal, de 40 a 60 palavras, que faz sentido sozinha. É o trecho com mais chance de ser citado por IA. |
| `pontosPrincipais` | Lista "Pontos principais" | De 3 a 6 frases completas, cada uma uma conclusão do artigo. |
| `secoes` | H2 e conteúdo | De 4 a 9 seções. Ver 3.1. |
| `faq` | Perguntas frequentes e `FAQPage` | De 3 a 6 perguntas. Ver 3.2. |
| `fontes` | Lista "Fontes" | Obrigatória quando o texto cita número, estudo ou pesquisa. |
| `publicadoEm`, `atualizadoEm` | Datas visíveis e dados estruturados | Formato AAAA-MM-DD. Ver seção 7. |
| `autor` | Assinatura e `author` do `BlogPosting` | Pessoa real, responsável pelo conteúdo. |
| `palavrasChave` | `keywords` e tags do Open Graph | Termo principal e de 3 a 6 variações reais. |

### 3.1 Seções e parágrafos

- Título de seção (H2) com o termo que a pessoa usaria na busca, de preferência em forma de pergunta ou de tarefa: "O que é", "Como calcular", "Quanto custa", "Quando usar", "Diferença entre X e Y".
- A primeira frase de cada seção responde ao título sozinha, sem depender do resto da página. As frases seguintes explicam, exemplificam e trazem nuances. Esse padrão facilita a citação por IA e o trecho em destaque do Google.
- Parágrafos de 2 a 4 frases. Uma ideia por parágrafo.
- Definir cada termo técnico na primeira vez em que aparece. Siglas por extenso na primeira menção, com a sigla entre parênteses.
- Usar listas para passos, critérios e itens paralelos. Usar `ordenada: true` só quando a ordem importa. O número nunca aparece na tela (regra do `regras-ux-ui.md`).
- Usar tabela para comparações e dados com mais de uma dimensão. No máximo 4 colunas, para caber no celular.
- Usar o bloco `exemplo` para cálculos e casos práticos, com números reais ou claramente hipotéticos ("Exemplo: 300 respostas...").
- Subtítulo (H3, bloco `subtitulo`) só para dividir uma seção longa. Nunca pular do H2 para H4.
- A última seção liga o tema ao serviço e cita Brasília (ver 1.1 e 1.2).

### 3.2 Perguntas frequentes

- Perguntas que as pessoas fazem de verdade, escritas como elas escrevem na busca ou na conversa com a IA.
- Resposta de 1 a 3 frases, que começa respondendo ("Sim.", "Não.", "Depende de...", ou a definição).
- Não repetir literalmente um H2 do artigo. A FAQ cobre dúvidas vizinhas: diferenças, custos, prazos, erros comuns.
- O texto da FAQ é o mesmo nos dados estruturados e na tela (a página já faz isso). Nunca marcar em `FAQPage` algo que não está visível.

## 4. GEO: como ser citado por assistentes de IA

GEO (Generative Engine Optimization) é a otimização para mecanismos de busca com IA. Segundo o próprio Google, GEO continua sendo SEO: as mesmas boas práticas valem, e não existe arquivo, marcação ou formato especial obrigatório para aparecer nas respostas com IA. O que aumenta a chance de citação é conteúdo útil, confiável e fácil de extrair.

- Resposta antes de contexto: o `resumo` e a primeira frase de cada seção trazem a resposta. Introduções longas atrasam a resposta e reduzem a chance de citação.
- Frases autocontidas: evitar "como dito acima", "isso", "ele" no começo de parágrafo. Repetir o sujeito ("O Customer Effort Score mede...") para que o trecho faça sentido fora da página.
- Definições claras: "X é Y que faz Z". Assistentes de IA usam muito esse formato.
- Dados com fonte: todo número traz a origem no próprio texto ("Segundo a Gartner, ...") e na lista de fontes. Número sem fonte não entra.
- Entidades consistentes: escrever sempre "Konelabs" (sem variações), os nomes dos serviços exatamente como em `content/site.ts` e "Brasília" com acento.
- Comparações e tabelas: respostas do tipo "diferença entre" e "qual escolher" são muito buscadas em IA. Quando o tema permitir, incluir uma tabela comparativa.
- Ponto de vista próprio: incluir o que a Konelabs observa na prática, sempre que for verdadeiro e confirmado pelo Joca. Experiência de primeira mão é o que diferencia o post de uma resposta genérica.
- Atualização: conteúdo desatualizado deixa de ser citado. Ver seção 7.
- O `llms.txt` do site já lista os posts automaticamente. Ele ajuda outros assistentes, mas o Google informa que não usa esse arquivo.

## 5. SEO técnico (já automatizado, só conferir)

A página do post já gera, a partir de `content/blog.ts`:

- Título, meta description e URL canônica.
- Open Graph do tipo `article`, com data de publicação, data de atualização, autor e tags, e cartão do Twitter.
- Dados estruturados `BlogPosting` (título, descrição, resumo, imagem, datas, autor, editora com a organização Konelabs, contagem de palavras, palavras-chave e o serviço relacionado em `about`), `FAQPage` e `BreadcrumbList`.
- Entrada no `sitemap.xml` com a data de atualização, no `llms.txt` e na página `/blog` (com dados estruturados `Blog`).
- Tempo de leitura e datas visíveis.

O que conferir antes de publicar:

- `npm run build` sem erros.
- A página abre em `/blog/[slug]` e aparece na lista de `/blog`.
- Validar a URL publicada no [Teste de pesquisa aprimorada do Google](https://search.google.com/test/rich-results) e no [Validador do schema.org](https://validator.schema.org/).
- Depois do deploy, pedir a indexação da URL no Google Search Console.

## 6. Confiança (E-E-A-T) e fatos

- Não inventar fatos sobre a Konelabs: clientes, resultados, números, prazos, preços, prêmios ou parcerias. Só o que está em `content/site.ts` ou foi confirmado pelo Joca.
- Não inventar estatísticas, estudos ou citações de terceiros. Cada número precisa de fonte identificável. Na dúvida, tirar o número.
- Corrigir erros do material de origem em vez de reproduzi-los (contas, escalas, nomes).
- Escrever "segundo [fonte]" em vez de afirmar como verdade absoluta o que é resultado de uma pesquisa.
- Autor real, com nome e link para um perfil público. Por padrão, João Cláudio Magalhães, quando ele revisou o conteúdo.
- O que precisa de confirmação fica anotado em comentário no `content/blog.ts`, acima do post, e o post não vai ao ar até a confirmação.

## 7. Datas e atualização

- `publicadoEm` é a data da primeira publicação e não muda.
- `atualizadoEm` muda só quando o conteúdo muda de verdade (nova informação, correção, seção nova). Corrigir um erro de digitação não conta.
- Revisar cada post pelo menos uma vez por ano, ou antes se o tema mudar (ferramentas de IA, regras do Google, preços de mercado).
- Ao atualizar, manter o mesmo `slug`. Se um post precisar sair do ar, combinar antes um redirecionamento para o conteúdo mais próximo.

## 8. Traduções e adaptações

Quando o post nasce de um conteúdo de outro site:

- Confirmar que a Konelabs pode usar o material. Tradução de texto de terceiros pode depender de autorização do autor.
- Adaptar, não só traduzir: reescrever com as palavras da Konelabs, reorganizar no padrão deste documento, corrigir erros, trocar exemplos estrangeiros por exemplos do Brasil quando fizer sentido e acrescentar a visão da Konelabs.
- Tirar links de citação do texto quando pedido, mas manter o nome da fonte junto do dado ("Segundo a Gartner, ...") e na lista de fontes.
- Dar crédito ao conteúdo original na lista de fontes, a menos que o Joca decida o contrário.
- Remover chamadas comerciais do material original (por exemplo a recomendação de uma plataforma) e substituir pela ligação com o serviço da Konelabs.

## 9. O que não fazer

- Repetir a palavra-chave de forma artificial. Usar sinônimos e variações naturais.
- Criar posts parecidos trocando só a cidade, o setor ou uma palavra do título.
- Publicar texto gerado por IA sem revisão humana, sem fonte e sem nada próprio.
- Usar os padrões de `regras-texto-sem-cara-de-ia.md`, como "não é X, é Y", frase de efeito no fim de seção, parágrafo final que só resume o post e "especialistas afirmam" sem fonte.
- Usar título que promete algo que o artigo não entrega.
- Esconder texto, marcar nos dados estruturados conteúdo que não está na página ou inventar avaliações.
- Bloquear robôs de IA ou do Google no `robots.ts`. Hoje tudo está liberado, exceto `/api/`.
- Usar emojis, travessão longo, caixa alta em frases ou exclamações desnecessárias.

## 10. Como publicar um post

1. Adicionar um objeto ao array `posts` em `content/blog.ts`, seguindo os tipos e os comentários do arquivo.
2. Escrever os links internos no formato `[texto do link](/caminho)`.
3. Anotar em comentário, acima do post, tudo que ainda precisa de confirmação.
4. Rodar `npm run typecheck` e `npm run build`.
5. Conferir a página no navegador, no computador e no celular.
6. Passar pelo checklist da seção 11.
7. Abrir um pull request para revisão. O post só vai ao ar depois do merge.

## 11. Checklist antes de publicar

Tema e serviço

- [ ] O tema responde a uma pergunta real do público.
- [ ] O post tem um serviço principal e um link no texto para a página dele.
- [ ] Brasília aparece no texto de forma natural, com a área atendida completa ao citar a Konelabs.
- [ ] O post traz algo próprio: exemplo, cálculo, comparação ou experiência prática.

Estrutura

- [ ] `tituloSeo` com até cerca de 60 caracteres e o termo principal no começo.
- [ ] `descricaoSeo` entre 140 e 160 caracteres.
- [ ] `resumo` de 40 a 60 palavras que responde sozinho à pergunta principal.
- [ ] De 3 a 6 pontos principais.
- [ ] H2 com termos de busca, e a primeira frase de cada seção responde ao título.
- [ ] Pelo menos uma lista, tabela ou exemplo quando o tema permitir.
- [ ] De 3 a 6 perguntas frequentes, sem repetir os H2.

Confiança

- [ ] Nenhum fato inventado sobre a Konelabs.
- [ ] Todo número tem fonte no texto e na lista de fontes.
- [ ] Autor real e datas corretas.
- [ ] Pendências confirmadas pelo Joca.

Texto

- [ ] Sem emojis, sem travessão longo, sem exclamações desnecessárias.
- [ ] Texto revisado com o checklist de `regras-texto-sem-cara-de-ia.md`.
- [ ] Siglas por extenso na primeira menção.
- [ ] Revisão de ortografia e de acentos.

Técnico

- [ ] `npm run typecheck` e `npm run build` sem erros.
- [ ] Página conferida no computador e no celular.
- [ ] Depois do deploy: Teste de pesquisa aprimorada e pedido de indexação no Search Console.

## Referências

- Google Search Central, [Otimizar o site para recursos de IA generativa na Pesquisa Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Google Search Central, [Dados estruturados de artigo (Article, BlogPosting)](https://developers.google.com/search/docs/appearance/structured-data/article?hl=pt-br).
- Google Search Central, [Como criar conteúdo útil, confiável e que prioriza as pessoas](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=pt-br).
