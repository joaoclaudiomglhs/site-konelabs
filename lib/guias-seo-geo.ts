type Guia = { motivo: string; passos: [string, string]; recurso?: { nome: string; href: string } };

export const guiaCrawler: Guia = {
  motivo: "O arquivo robots.txt declara se o agente pode rastrear a URL. A decisão pode variar por crawler e por caminho.",
  passos: [
    "Abra /robots.txt no domínio final. Encontre o grupo User-agent indicado e confira a regra Allow ou Disallow para o caminho auditado.",
    "Se quiser permitir a descoberta, ajuste a regra específica sem liberar áreas privadas. Confirme que o CDN ou firewall também permite o acesso e rode a análise novamente.",
  ],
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
    motivo: "Dados estruturados descrevem entidades e atributos em formato legível por máquinas.",
    passos: ["Escolha um tipo pertinente. Corrija o JSON-LD e confirme que seus atributos representam informações visíveis na página.", "Valide a sintaxe e as propriedades no Schema Markup Validator. Verifique a elegibilidade separadamente se pretender usar resultados avançados do Google."],
    recurso: { nome: "Schema Markup Validator", href: "https://validator.schema.org/" },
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
    motivo: "A resposta de cada plataforma pode variar por pergunta, momento e contexto.",
    passos: ["Teste perguntas reais do público em mais de uma plataforma e registre data, pergunta e fontes citadas.", "Anote quais páginas e evidências cada resposta usou. Repita os mesmos testes após as mudanças."],
  },
} satisfies Record<string, Guia>;

export type Criterio = keyof typeof guias;
