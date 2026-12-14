type Link = { nome: string; href: string };
// fontes: documentacao oficial das plataformas que sustenta a orientacao.
type Guia = { motivo: string; passos: [string, string]; recurso?: Link; fontes?: Link[] };

const docs = {
  googleIa: { nome: "Google: recursos de IA na Pesquisa", href: "https://developers.google.com/search/docs/appearance/ai-features" },
  googleControle: { nome: "Google: controle de IA generativa no Search Console", href: "https://support.google.com/webmasters/answer/16908024?hl=pt-BR" },
  openai: { nome: "OpenAI: crawlers e OAI-SearchBot", href: "https://developers.openai.com/api/docs/bots" },
  perplexity: { nome: "Perplexity: PerplexityBot", href: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers" },
  anthropic: { nome: "Anthropic: ClaudeBot, Claude-User e Claude-SearchBot", href: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" },
  bing: { nome: "Bing: diretrizes para webmasters", href: "https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a" },
  snippet: { nome: "Google: trechos em destaque", href: "https://developers.google.com/search/docs/appearance/featured-snippets" },
} satisfies Record<string, Link>;

export const guiaCrawler: Guia = {
  motivo: "O arquivo robots.txt declara se o agente pode rastrear a URL. A decisão pode variar por crawler e por caminho.",
  passos: [
    "Abra /robots.txt no domínio final. Encontre o grupo User-agent indicado e confira a regra Allow ou Disallow para o caminho auditado.",
    "Se quiser permitir a descoberta, ajuste a regra específica sem liberar áreas privadas. Confirme que o CDN ou firewall também permite o acesso e rode a análise novamente.",
  ],
  fontes: [docs.openai, docs.perplexity, docs.anthropic, docs.googleIa],
};

export const guias = {
  "HTTPS": {
    motivo: "HTTPS protege a conexão e ajuda a manter uma única versão pública da URL.",
    passos: ["Ative um certificado válido no provedor de hospedagem e configure o redirecionamento permanente de HTTP para HTTPS.", "Atualize links internos, canonicals e sitemaps para apontar para HTTPS."],
  },
  "Título da página": {
    motivo: "O título ajuda leitores e buscadores a identificar rapidamente o assunto da página.",
    passos: ["Edite o elemento <title> no <head> ou o campo de título SEO no CMS. Comece pelo assunto principal.", "Confira no HTML inicial se existe um único título específico para a página e diferente dos títulos das outras URLs."],
  },
  "Meta description": {
    motivo: "A descrição pode ser usada como resumo nos resultados de busca.",
    passos: ["Preencha o campo de descrição SEO ou a tag <meta name=\"description\"> no <head>.", "Resuma o que a página entrega em uma ou duas frases. Compare com outras páginas para evitar cópias."],
  },
  "Título principal": {
    motivo: "Um título principal claro organiza a leitura e ajuda a identificar a finalidade da página.",
    passos: ["Marque o título visível do conteúdo principal como <h1> e descreva o tema em termos concretos.", "Use <h2> para as seções e estilos CSS para mudar a aparência."],
  },
  "URL canônica": {
    motivo: "A URL canônica sinaliza qual versão deve representar conteúdos equivalentes nos resultados de busca.",
    passos: ["Escolha a URL preferida, pública e indexável. Declare um único <link rel=\"canonical\"> absoluto no <head>.", "Confira se sitemap, links internos e redirecionamentos apontam para a mesma versão quando possível."],
  },
  "Diretivas de indexação": {
    motivo: "Noindex afeta a elegibilidade da página para aparecer nos resultados de busca.",
    passos: ["Inspecione as meta tags robots e os cabeçalhos X-Robots-Tag da resposta final para localizar a diretiva.", "Se a página deve aparecer na busca, retire o bloqueio aplicável e verifique a URL publicada no Search Console e no Bing Webmaster Tools."],
  },
  "Permissão para gerar trechos": {
    motivo: "Restrições de trechos influenciam o conteúdo que pode aparecer nos resultados de busca.",
    passos: ["Procure nosnippet e max-snippet:0 nas meta tags e no cabeçalho X-Robots-Tag.", "Se quiser liberar trechos, mude a diretiva na origem e confira os cabeçalhos da URL final."],
    fontes: [docs.snippet, docs.bing],
  },
  "Sitemap no robots.txt": {
    motivo: "Um sitemap indica URLs que o site quer disponibilizar para descoberta.",
    passos: ["Abra o sitemap e confirme que a URL canônica aparece com o protocolo, host e caminho esperados.", "Declare a URL absoluta com Sitemap: no robots.txt ou envie o sitemap pelo painel do buscador."],
  },
  "Idioma do documento": {
    motivo: "O idioma declarado melhora o suporte de tecnologias assistivas e identifica o idioma padrão do documento.",
    passos: ["Declare o idioma em <html lang=\"pt-BR\"> ou use o código correspondente à versão.", "Teste cada versão isoladamente e confira se a declaração corresponde ao texto."],
  },
  "Alternativas de imagem": {
    motivo: "O texto alternativo comunica a função e o conteúdo das imagens informativas.",
    passos: ["Revise as imagens do conteúdo e preencha alt com uma descrição contextual quando a imagem carregar informação.", "Use alt=\"\" nas imagens puramente decorativas e confira no HTML publicado."],
  },
  "Texto no HTML inicial": {
    motivo: "Texto entregue na resposta HTML pode ser extraído antes da execução de JavaScript.",
    passos: ["Abra o código-fonte da página e procure uma frase importante do conteúdo principal.", "Se o texto aparece apenas depois de scripts, entregue a informação na renderização do servidor ou na geração estática e valide novamente."],
    fontes: [docs.googleIa],
  },
  "Conteúdo principal identificável": {
    motivo: "A marcação semântica ajuda a distinguir o conteúdo principal de menus, rodapé e barras laterais.",
    passos: ["Agrupe o conteúdo principal em <main> e use <article> para um texto independente quando fizer sentido.", "Mantenha cabeçalho de navegação e rodapé fora da região principal."],
  },
  "Hierarquia dos títulos": {
    motivo: "Títulos descritivos ajudam a localizar respostas e entender como as seções se relacionam.",
    passos: ["Organize a página por temas, com <h2> para seções e <h3> para subseções.", "Confira a ordem no código e use estilos para controlar o tamanho visual."],
  },
  "Links internos de contexto": {
    motivo: "Links internos facilitam a descoberta e conectam conteúdos relacionados.",
    passos: ["Adicione links HTML para páginas complementares onde eles ajudarem o leitor.", "Use texto de link descritivo e confira se cada destino resolve para a URL esperada."],
  },
  "Dados estruturados": {
    motivo: "Dados estruturados descrevem entidades e atributos em formato legível por máquinas. O Google informa que eles não são exigidos para aparecer nos recursos de IA da Pesquisa, mas continuam valendo para resultados avançados.",
    passos: ["Escolha um tipo pertinente. Corrija o JSON-LD e confirme que seus atributos representam informações visíveis na página.", "Valide a sintaxe e as propriedades no Schema Markup Validator. Verifique a elegibilidade separadamente se pretender usar resultados avançados do Google."],
    recurso: { nome: "Schema Markup Validator", href: "https://validator.schema.org/" },
    fontes: [docs.googleIa],
  },
  "Autoria e organização responsável": {
    motivo: "Identificar o responsável ajuda o leitor a avaliar a procedência das informações.",
    passos: ["Informe o autor, revisor ou organização responsável no conteúdo visível e vincule um perfil quando houver.", "Use a mesma identidade nas páginas institucionais e no JSON-LD aplicável."],
  },
  "Data editorial": {
    motivo: "Datas ajudam a contextualizar conteúdo que pode mudar com o tempo.",
    passos: ["Informe a data real de publicação ou de uma revisão substancial nos conteúdos em que ela importa.", "Use <time datetime> ou datePublished e dateModified coerentes com a informação visível."],
  },
  "Fontes e evidências": {
    motivo: "Referências verificáveis ajudam o leitor a conferir as afirmações.",
    passos: ["Identifique afirmações importantes e acrescente fontes primárias, metodologia ou dados próprios próximos a elas.", "Abra cada referência e confirme se ela realmente sustenta a afirmação."],
  },
  "Viewport para celulares": {
    motivo: "Uma configuração de viewport adequada permite que o layout se adapte à largura do dispositivo.",
    passos: ["Configure <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">.", "Teste as larguras de celular, o zoom e a leitura sem rolagem horizontal."],
  },
  "Versões internacionais": {
    motivo: "Hreflang ajuda buscadores a selecionar a versão correta para cada idioma ou região.",
    passos: ["Se houver versões equivalentes, liste todas as URLs absolutas com rel=\"alternate\" e hreflang, incluindo a própria versão.", "Confirme os links recíprocos e as canônicas de cada versão."],
    recurso: { nome: "Guia do Google para versões localizadas", href: "https://developers.google.com/search/docs/specialty/international/localized-versions" },
  },
  "Desempenho e Core Web Vitals": {
    motivo: "LCP, INP e CLS ajudam a avaliar carregamento, interação e estabilidade visual.",
    passos: ["Teste a URL no PageSpeed Insights no modo móvel. Use dados de campo quando estiverem disponíveis.", "Priorize o problema encontrado, como imagem principal pesada, JavaScript bloqueante ou mídia sem espaço reservado, e repita o teste."],
    recurso: { nome: "PageSpeed Insights", href: "https://pagespeed.web.dev/" },
  },
  "Indexação real e descoberta": {
    motivo: "A inspeção nos buscadores confirma se a URL foi descoberta, processada e selecionada como canônica.",
    passos: ["Inspecione a URL no Google Search Console ou no Bing Webmaster Tools e confira o motivo de ausência ou exclusão.", "Corrija a causa indicada, revise links internos de entrada e confira a inclusão no sitemap."],
    recurso: { nome: "Google Search Console", href: "https://search.google.com/search-console" },
  },
  "Respostas úteis para o público": {
    motivo: "Conteúdo que resolve uma dúvida concreta é mais fácil de entender e reutilizar como referência.",
    passos: ["Liste as perguntas reais que levariam alguém até a página e marque onde o texto responde a cada uma.", "Acrescente uma resposta direta, contexto e exemplos. Use listas ou tabelas quando facilitarem a compreensão."],
  },
  "Originalidade e experiência": {
    motivo: "Exemplos próprios, evidências e metodologia tornam o conteúdo mais informativo e verificável.",
    passos: ["Compare a página com referências sobre o tema e identifique o que ela acrescenta.", "Inclua dados próprios, casos, demonstrações ou resultados com contexto suficiente para avaliação."],
  },
  "Menções e citações em respostas de IA": {
    motivo: "A resposta de cada plataforma pode variar por pergunta, momento e contexto. Use a consulta às IAs no fim do relatório para testar perguntas reais.",
    passos: ["Teste perguntas reais do público em mais de uma plataforma e registre data, pergunta e fontes citadas.", "Anote quais páginas e evidências cada resposta usou. Repita os mesmos testes após as mudanças."],
    fontes: [docs.googleIa, docs.openai, docs.perplexity, docs.anthropic],
  },
  "Uso em respostas do Bing e do Copilot": {
    motivo: "Segundo o Bing, NOARCHIVE impede o uso do conteúdo em respostas do Copilot, e NOCACHE limita o uso a URL, título e trecho.",
    passos: ["Procure noarchive e nocache nas meta tags robots, nas meta tags bingbot e no cabeçalho X-Robots-Tag.", "Se quiser que a página seja usada nas respostas, retire a diretiva e confira a URL no Bing Webmaster Tools."],
    fontes: [docs.bing],
  },
  "Controle de IA generativa no Google": {
    motivo: "O Search Console tem um controle para incluir ou excluir o site dos recursos de IA generativa da Pesquisa, como AI Overviews e AI Mode. Google-Extended afeta apenas o treinamento de modelos.",
    passos: ["No Search Console, abra a configuração de IA generativa da Pesquisa e confirme que o site está incluído.", "Acompanhe o relatório de desempenho em IA generativa para ver impressões e cliques vindos desses recursos."],
    fontes: [docs.googleControle, docs.googleIa],
  },
  "Perguntas como subtítulos": {
    motivo: "Mecanismos de resposta e assistentes de IA procuram trechos que respondam a uma pergunta específica. Subtítulos em forma de pergunta deixam claro onde está cada resposta.",
    passos: ["Liste as perguntas reais do público sobre o tema da página, por exemplo vindas do atendimento ou do Search Console.", "Transforme as seções principais em subtítulos <h2> ou <h3> com essas perguntas, sem forçar quando o tema não for uma dúvida."],
    fontes: [docs.snippet, docs.bing],
  },
  "Resposta direta após cada pergunta": {
    motivo: "Uma resposta curta logo abaixo da pergunta facilita a extração do trecho exato. O Bing recomenda declarar os fatos de forma direta e colocar a informação essencial perto do início.",
    passos: ["Logo abaixo de cada pergunta, escreva um parágrafo de 1 a 3 frases que responda de forma completa e autossuficiente.", "Depois da resposta curta, aprofunde com contexto, exemplos, listas ou tabelas."],
    fontes: [docs.bing, docs.snippet],
  },
  "Resumo direto no início": {
    motivo: "O primeiro parágrafo costuma ser o trecho mais usado para entender do que a página trata e para gerar respostas.",
    passos: ["Abra a página com um parágrafo de até 80 palavras que diga o que é, para quem é e o principal resultado.", "Evite introduções genéricas. Use os mesmos nomes de produto, serviço e empresa usados no resto do site."],
    fontes: [docs.bing],
  },
  "Parágrafos fáceis de extrair": {
    motivo: "Blocos de texto muito longos misturam ideias e dificultam a citação de um trecho preciso.",
    passos: ["Divida parágrafos com mais de 150 palavras em blocos com uma ideia cada.", "Use listas para etapas e itens, e tabelas para comparações."],
  },
  "Listas e tabelas": {
    motivo: "Listas numeradas e tabelas organizam etapas, requisitos e comparações em um formato que buscadores e assistentes conseguem reproduzir.",
    passos: ["Identifique etapas, critérios, preços ou comparações escritas em texto corrido.", "Reescreva esses trechos como <ol>, <ul> ou <table> com cabeçalhos, mantendo o texto visível no HTML."],
    fontes: [docs.snippet],
  },
  "Perguntas frequentes marcadas": {
    motivo: "Uma seção de perguntas frequentes reúne respostas objetivas. A marcação FAQPage descreve essas perguntas para máquinas, mas o Google mostra resultados avançados de FAQ apenas para alguns sites de governo e saúde.",
    passos: ["Reúna as dúvidas frequentes em uma seção visível, com a pergunta como título e a resposta logo abaixo.", "Se fizer sentido, descreva a seção com JSON-LD FAQPage idêntico ao texto visível e valide a sintaxe."],
    recurso: { nome: "Schema Markup Validator", href: "https://validator.schema.org/" },
  },
  "Nomes e fatos consistentes": {
    motivo: "Assistentes de IA combinam informações de várias páginas. Nomes, preços e dados divergentes reduzem a confiança na resposta.",
    passos: ["Confira se nome da empresa, serviços, endereço e números aparecem iguais na página, no rodapé, nos perfis externos e no JSON-LD.", "Mantenha um único tema principal por URL e atualize todas as páginas quando um dado mudar."],
    fontes: [docs.bing],
  },
} satisfies Record<string, Guia>;

export type Criterio = keyof typeof guias;
