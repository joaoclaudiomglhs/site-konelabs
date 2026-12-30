// Fonte unica de conteudo do site. Edite os textos aqui.
// Regras: sem emojis, sem travessao longo, frases curtas e diretas.

export const contato = {
  pessoa: "João Cláudio Magalhães",
  // Telefone do site atual. A proposta comercial usa (61) 98225-6762: confirmar qual e o correto.
  telefone: "+55 (61) 98225-7872",
  whatsapp: "https://wa.me/5561982257872",
  email: "joao.magalhaes@konelabs.com.br",
  site: "https://joaoclaudiomagalhaes.com/",
};

// Perfis oficiais da Mova Digital, usados nos dados estruturados (sameAs) e no llms.txt.
export const perfis = [
  { nome: "Instagram", url: "https://www.instagram.com/kone.labs/" },
  { nome: "LinkedIn", url: "https://www.linkedin.com/company/konelabs/" },
  { nome: "Google Maps", url: "https://maps.app.goo.gl/W6QY36JqchCWAFEu5" },
];

// Area atendida: foco em Brasilia, com clientes em todo o Brasil, nos EUA e no Canada.
export const areaAtendida = {
  texto: "Foco em Brasília, com clientes em todo o Brasil, nos EUA e no Canadá.",
  schema: [
    { "@type": "City", name: "Brasília" },
    { "@type": "Country", name: "Brasil" },
    { "@type": "Country", name: "Estados Unidos" },
    { "@type": "Country", name: "Canadá" },
  ],
};

export const ctaProjeto = { href: "/contato", label: "Conversar sobre meu projeto" };

export const nav = [
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/ferramentas", label: "Ferramentas" },
  { href: "/blog", label: "Blog" },
];

// Rodape: todas as paginas proprias, para navegacao e rastreamento.
export const navRodape = [
  ...nav,
  { href: "/contato", label: "Contato" },
];

export const ferramentaSeoGeo = {
  href: "/ferramentas/seo-geo",
  titulo: "Análise de SEO e GEO gratuita para seu site",
  descricao: "Analise o SEO, a velocidade de carregamento e o preparo de uma página para mecanismos de busca com IA.",
};

export const ferramentaSerp = {
  href: "/ferramentas/serp",
  titulo: "Analisador de SERP",
  descricao: "Acompanhe a posição de um domínio no Google por palavra-chave, região e dispositivo.",
};

export const hero = {
  // Linha discreta acima do titulo sobre a troca de marca; o trecho em destaque fica na cor da marca.
  aviso: { texto: "Konelabs agora é", destaque: "Mova Digital" },
  titulo: "Criamos sites, sistemas SaaS e produtos digitais com IA integrada para sua empresa",
  apoio: "Estratégia, design e desenvolvimento do planejamento ao lançamento, com foco em resultado para o seu negócio.",
  destaquesApoio: ["Estratégia", "resultado"],
  // Resumo para buscadores e assistentes de IA (meta description da home e dados estruturados).
  descricao:
    "A Mova Digital cria sites, sistemas SaaS e produtos digitais com IA integrada para empresas em Brasília, em todo o Brasil, nos EUA e no Canadá.",
};

export type PerguntaFaq = { p: string; r: string };

export type Servico = {
  id: string;
  titulo: string;
  texto: string;
  icone: "monitor-smartphone" | "compass" | "layers" | "code" | "users";
  // Pagina propria do servico (/servicos/[id]). Textos escritos para busca e para citacao por IA:
  // a primeira frase de cada bloco responde a pergunta sozinha, sem depender do resto da pagina.
  pagina: {
    // Titulo da aba e do resultado de busca (o layout acrescenta "| Mova Digital").
    tituloSeo: string;
    // H1 da pagina, com o termo principal e a regiao.
    h1: string;
    // Resposta direta: o que e, para quem e onde. Usada no topo, na meta description e nos dados estruturados.
    resumo: string;
    descricaoSeo: string;
    // Outros nomes pelos quais o servico e buscado (alternateName no schema.org).
    sinonimos: string[];
    oQueE: string[];
    entregas: string[];
    paraQuem: string;
    etapas: { titulo: string; texto: string }[];
    // Projetos do portfolio ligados ao servico, pelo slug. So projetos que ja estao no site.
    projetos?: string[];
    recurso?: { href: string; label: string; texto: string };
    faq: PerguntaFaq[];
  };
};

export const servicos: Servico[] = [
  {
    id: "desenvolvimento-de-sites",
    titulo: "Desenvolvimento de sites",
    texto: "Sites institucionais, landing pages e lojas virtuais com design próprio.",
    icone: "monitor-smartphone",
    pagina: {
      tituloSeo: "Desenvolvimento de sites em Brasília",
      h1: "Desenvolvimento de sites para empresas em Brasília e em todo o Brasil",
      resumo:
        "A Mova Digital cria sites institucionais, landing pages e lojas virtuais com design próprio, conteúdo organizado e base técnica de SEO. Atendemos empresas em Brasília, em todo o Brasil, nos EUA e no Canadá.",
      descricaoSeo:
        "Criação de sites institucionais, landing pages e lojas virtuais em Brasília, com design próprio e base de SEO. Atendemos todo o Brasil, EUA e Canadá.",
      sinonimos: ["Criação de sites", "Web design", "Desenvolvimento web", "Site institucional", "Landing page"],
      oQueE: [
        "Quando o site não comunica bem ou não gera resultado, criamos uma experiência que ajuda o visitante a entender a empresa, confiar e avançar na decisão. Conectamos estrutura, conteúdo e tecnologia ao objetivo do negócio, do planejamento das páginas ao site publicado.",
        "Desenvolvemos em Framer ou em código, conforme o que o projeto pede. Também implementamos sites a partir de um design pronto, com fidelidade ao layout, boa performance e consistência em diferentes telas.",
      ],
      entregas: [
        "Sites institucionais",
        "Landing pages",
        "One pages",
        "Lojas virtuais (e-commerce)",
        "Blogs e portais",
        "Hotsites",
        "Redesign de sites",
        "Desenvolvimento front-end a partir de um design existente",
      ],
      paraQuem:
        "Empresas que precisam de um site novo, de um redesign ou de uma página para uma campanha. Já criamos sites para empresas de saúde, telecomunicações, segurança, sustentabilidade, tecnologia e arte.",
      etapas: [
        { titulo: "Conversa e diagnóstico", texto: "Entendemos o objetivo do site, o público e o que a presença digital atual entrega ou deixa de entregar." },
        { titulo: "Estrutura e conteúdo", texto: "Definimos as páginas, a hierarquia das informações e as chamadas para ação de cada uma." },
        { titulo: "Design", texto: "Criamos uma interface própria, alinhada à sua marca. Você aprova cada etapa antes de seguirmos." },
        { titulo: "Desenvolvimento e publicação", texto: "Implementamos o site para celular e computador, com títulos, descrições e dados estruturados para buscadores, e publicamos no seu domínio." },
      ],
      projetos: ["grupo-santa", "aranet-play", "abramar", "pedro-nomu"],
      faq: [
        {
          p: "Quanto custa criar um site com a Mova Digital?",
          r: "O investimento depende do tipo de site, da quantidade de páginas e das funcionalidades. Depois da primeira conversa enviamos uma proposta com escopo, prazo e valor.",
        },
        {
          p: "Quanto tempo leva para desenvolver um site?",
          r: "Depende do tamanho do projeto. Uma landing page fica pronta mais rápido do que um site institucional com várias páginas ou uma loja virtual. O prazo de cada etapa vem na proposta, assim que o escopo é definido.",
        },
        {
          p: "Vocês criam sites em Framer?",
          r: "Sim. Os sites do Grupo Santa, da Aranet Play, da Brasimpex, da Abramar e da Invisual foram desenvolvidos em Framer. Quando o projeto pede, desenvolvemos em código.",
        },
        {
          // Confirmar com o Joca: o que entra em todo projeto de site.
          p: "O site já sai preparado para o Google e para buscas com IA?",
          r: "Sim. Todo site sai com a base técnica: título e descrição em cada página, endereços limpos, sitemap, dados estruturados e versão para celular. Para um trabalho contínuo de posicionamento, existe a Consultoria SEO e GEO.",
        },
        {
          p: "Vocês fazem redesign de sites que já existem?",
          r: "Sim. Começamos pelo que o site atual entrega e pelo que precisa mudar, e redesenhamos estrutura, conteúdo e interface com foco no objetivo do negócio.",
        },
        {
          p: "A Mova Digital atende empresas fora de Brasília?",
          r: "Sim. A Mova Digital fica em Brasília e atende clientes em todo o Brasil, nos EUA e no Canadá.",
        },
      ],
    },
  },
  {
    id: "software-sob-medida",
    titulo: "Software sob medida",
    texto: "Aplicativos, sistemas SaaS e plataformas com UX, design e desenvolvimento sob medida.",
    icone: "layers",
    pagina: {
      tituloSeo: "Software sob medida, SaaS e aplicativos",
      h1: "Desenvolvimento de software sob medida: sistemas SaaS, aplicativos e plataformas com IA",
      resumo:
        "A Mova Digital cria e evolui software sob medida, como sistemas SaaS, aplicativos, plataformas e sistemas internos, unindo estratégia de produto, UX, design de interface e desenvolvimento. Atendemos empresas em Brasília, em todo o Brasil, nos EUA e no Canadá.",
      descricaoSeo:
        "Software sob medida, sistemas SaaS, aplicativos e plataformas com UX, design e IA integrada. Mova Digital, em Brasília, atende todo o Brasil, EUA e Canadá.",
      sinonimos: ["Desenvolvimento de software", "Desenvolvimento de SaaS", "Desenvolvimento de aplicativos", "Produto digital", "UX e UI design"],
      oQueE: [
        "Quando falta clareza sobre o que construir ou por onde começar, estruturamos o produto, organizamos a arquitetura e definimos prioridades para evitar retrabalho e direcionar o investimento com mais segurança.",
        "Quando o produto já existe mas não performa como poderia, evoluímos a experiência com foco em usabilidade, clareza e resultado, alinhando o que o usuário precisa com o que o negócio exige. Quando faz sentido para o produto, integramos recursos de inteligência artificial, sempre a partir de um problema real do usuário.",
      ],
      entregas: [
        "Sistemas SaaS",
        "Aplicativos",
        "Plataformas web",
        "Sistemas internos",
        "Interfaces de autocompra e totens",
        "Estratégia e estrutura de produto",
        "Diagnóstico e evolução de produtos existentes",
        "Consultoria para times de produto e design",
      ],
      paraQuem:
        "Empresas que vão lançar um produto digital, que precisam reorganizar um sistema que cresceu sem estrutura ou que querem um time de produto e design mais maduro.",
      etapas: [
        { titulo: "Diagnóstico", texto: "Entendemos o negócio, os usuários e o estado atual do produto ou da ideia." },
        { titulo: "Estratégia e arquitetura", texto: "Definimos o escopo, a estrutura das funcionalidades e as prioridades de cada fase." },
        { titulo: "UX e design de interface", texto: "Desenhamos fluxos e telas com foco em usabilidade. Você aprova cada etapa antes de seguirmos." },
        { titulo: "Desenvolvimento e evolução", texto: "Implementamos com código estruturado, fiel ao design e consistente entre telas, e entregamos a documentação para o seu time continuar." },
      ],
      faq: [
        {
          p: "O que é software sob medida?",
          r: "Software sob medida é um sistema criado para os processos e objetivos de uma empresa específica, em vez de um produto pronto adaptado. Faz sentido quando as ferramentas de mercado não atendem o fluxo do negócio ou quando o próprio software é o produto, como em um SaaS.",
        },
        {
          p: "A Mova Digital desenvolve sistemas SaaS?",
          r: "Sim. Trabalhamos da estratégia e estrutura do produto ao design de interface e ao desenvolvimento, tanto em produtos novos quanto na evolução de um SaaS que já está no ar.",
        },
        {
          p: "Vocês podem melhorar um sistema que já existe?",
          r: "Sim. Fazemos um diagnóstico do produto e da interface, apontamos o que trava o usuário e o negócio e evoluímos o sistema em etapas, sem precisar começar do zero.",
        },
        {
          p: "Como a inteligência artificial entra no projeto?",
          r: "A IA entra quando resolve um problema real do usuário ou do negócio. Avaliamos essa possibilidade na fase de estratégia e só incluímos recursos de IA que façam sentido para o produto.",
        },
        {
          p: "Quanto custa desenvolver um software sob medida?",
          r: "O valor depende do escopo, da quantidade de funcionalidades e das integrações. Depois da primeira conversa enviamos uma proposta com escopo, prazo e investimento, dividida em etapas.",
        },
        {
          p: "Vocês ajudam o time interno de produto e design?",
          r: "Sim. Oferecemos mentoria, diagnóstico e otimização de interfaces, DesignOps e apoio na formação e evolução de times de produto e design.",
        },
      ],
    },
  },
  {
    id: "consultoria-seo-geo",
    titulo: "Consultoria SEO e GEO",
    texto: "SEO técnico e preparo para seu site ser encontrado nas buscas com IA.",
    icone: "compass",
    pagina: {
      tituloSeo: "Consultoria SEO e GEO em Brasília",
      h1: "Consultoria SEO e GEO para sua empresa ser encontrada no Google e nas buscas com IA",
      resumo:
        "A consultoria SEO e GEO da Mova Digital prepara o site da sua empresa para aparecer no Google e ser citado por assistentes de IA, como ChatGPT, Gemini e Claude. Unimos SEO técnico, conteúdo com respostas diretas e dados estruturados. Atendemos empresas em Brasília, em todo o Brasil, nos EUA e no Canadá.",
      descricaoSeo:
        "Consultoria SEO e GEO em Brasília: SEO técnico, dados estruturados e conteúdo para seu site aparecer no Google e ser citado por ChatGPT, Gemini e Claude.",
      sinonimos: ["Consultoria de SEO", "SEO técnico", "GEO", "Generative Engine Optimization", "Otimização para buscas com IA"],
      oQueE: [
        "SEO (Search Engine Optimization) é o trabalho para um site ser rastreado, indexado e bem posicionado nos buscadores. GEO (Generative Engine Optimization) é a otimização para mecanismos de busca com IA, que respondem com um texto próprio e citam as fontes que usaram.",
        "Os dois começam pela mesma base: um site acessível aos robôs dos buscadores e das IAs, com conteúdo claro, organizado e confiável. A consultoria encontra o que impede essa base e mostra, em ordem de prioridade, o que corrigir.",
      ],
      entregas: [
        "Auditoria de SEO técnico: rastreamento, indexação, robots.txt, sitemap e URL canônica",
        "Revisão de títulos, descrições e hierarquia do conteúdo",
        "Dados estruturados (schema.org) para empresa, serviços e perguntas frequentes",
        "Preparo para buscas com IA: acesso dos robôs de IA, llms.txt e respostas diretas",
        "Conteúdo de páginas de serviço e perguntas frequentes orientado a palavras-chave",
        "Acompanhamento de posição por palavra-chave, região e dispositivo",
      ],
      paraQuem:
        "Empresas que têm site mas não aparecem nas buscas, que vão lançar ou migrar um site, ou que querem ser citadas nas respostas de assistentes de IA.",
      etapas: [
        { titulo: "Diagnóstico", texto: "Analisamos rastreamento, indexação, conteúdo e dados estruturados das páginas mais importantes do site." },
        { titulo: "Plano de prioridades", texto: "Organizamos as correções pelo impacto e pelo esforço, com a evidência de cada problema." },
        { titulo: "Implementação", texto: "Fazemos as correções no site ou orientamos o seu time, passo a passo." },
        { titulo: "Acompanhamento", texto: "Conferimos as mudanças no site publicado e acompanhamos a posição das palavras-chave escolhidas." },
      ],
      recurso: {
        href: "/ferramentas/seo-geo",
        label: "Fazer análise gratuita",
        texto: "Quer um primeiro retrato do seu site? A análise gratuita de SEO e GEO confere rastreamento, indexação, velocidade de carregamento no celular e no computador e preparo para buscas com IA em uma página.",
      },
      faq: [
        {
          p: "O que é GEO (Generative Engine Optimization)?",
          r: "GEO é a otimização de um site para ser encontrado e citado por mecanismos de busca com IA, como ChatGPT, Gemini, Claude e os resumos com IA do Google. O foco é deixar o conteúdo fácil de ler, entender e citar por esses sistemas.",
        },
        {
          p: "Qual a diferença entre SEO e GEO?",
          r: "SEO trabalha para a página aparecer bem posicionada na lista de resultados dos buscadores. GEO trabalha para o conteúdo ser usado e citado nas respostas geradas por IA. As duas estratégias compartilham a mesma base técnica e se reforçam.",
        },
        {
          p: "Como fazer meu site aparecer no ChatGPT e em outras IAs?",
          r: "Permita o acesso dos robôs de IA no robots.txt, entregue o texto principal no HTML, responda às perguntas do seu público de forma direta, use dados estruturados e mantenha as informações da empresa iguais no site e nos perfis públicos. Nenhuma dessas ações garante a citação, mas todas aumentam a chance.",
        },
        {
          p: "A consultoria garante a primeira posição no Google?",
          r: "Não. Nenhum profissional sério garante posição ou citação, porque quem decide são os buscadores e as plataformas de IA. O que fazemos é remover barreiras técnicas e melhorar o conteúdo para que o site tenha condições reais de competir.",
        },
        {
          p: "Em quanto tempo o SEO traz resultado?",
          r: "Correções técnicas são percebidas depois que os buscadores voltam a rastrear o site, o que pode levar de dias a semanas. Ganhos de posição com conteúdo costumam levar alguns meses, conforme a concorrência da palavra-chave.",
        },
        {
          p: "Posso fazer uma análise antes de contratar?",
          r: "Pode. A ferramenta gratuita de SEO e GEO da Mova Digital analisa uma página, mede a velocidade de carregamento no celular e no computador e mostra o que ajustar, com evidências e instruções. A consultoria aprofunda essa análise para o site inteiro.",
        },
      ],
    },
  },
];

export type Projeto = {
  slug: string;
  nome: string;
  ano: number;
  categoria: string;
  descricao: string;
  setor: string;
  url: string;
  capa: string;
  // Campos do case completo. Onde ainda nao ha informacao, o campo fica vazio
  // e a pagina mostra o bloco sinalizado como pendente.
  video?: string;
  entregas: string[];
  ferramentas: string[];
  desafio?: string;
  solucao?: string;
  resultados?: { valor: string; rotulo: string }[];
  resultadosAviso?: string;
  depoimento?: { texto: string; autor: string; cargo: string };
};

// Descricoes traduzidas do site atual (em ingles).
export const projetos: Projeto[] = [
  {
    slug: "pedro-nomu",
    nome: "Pedro Nomu",
    ano: 2026,
    categoria: "Site institucional",
    setor: "Tatuagem e arte visual",
    descricao:
      "Site de Pedro Nomu, tatuador e artista visual em Brasília. Reúne portfólio autoral, processo criativo, informações do estúdio e canais para agendamento.",
    url: "https://www.pedronomu.com.br/",
    capa: "/capas/pedro-nomu.jpg",
    entregas: ["Design do site", "Desenvolvimento do site"],
    ferramentas: ["Web"],
    desafio:
      "Apresentar o trabalho autoral de Pedro Nomu e ajudar quem chega ao site a explorar as tatuagens, conhecer o processo e encontrar o caminho para agendar.",
    solucao:
      "O site reúne portfólio com filtros por estilo, páginas individuais para os trabalhos, conteúdo sobre o processo de criação, dúvidas frequentes, artigos e canais de contato.",
    resultadosAviso: "Resultados em breve*",
  },
  {
    slug: "aranet-play",
    nome: "Aranet Play",
    ano: 2025,
    categoria: "Site em Framer",
    setor: "Telecomunicações",
    descricao:
      "Internet por fibra óptica para residências, empresas e provedores, líder no mercado do Norte e Nordeste do Brasil.",
    url: "https://aranetplay.com.br/",
    capa: "/capas/aranet-play.jpg",
    entregas: ["Design do site", "Desenvolvimento em Framer"],
    ferramentas: ["Framer"],
  },
  {
    slug: "grupo-santa",
    nome: "Grupo Santa",
    ano: 2025,
    categoria: "Site em Framer",
    setor: "Saúde",
    descricao:
      "Um dos maiores grupos privados de saúde do Centro-Oeste, com mais de 10 hospitais e mais de 1 milhão de pacientes atendidos por ano.",
    url: "https://gruposanta.com.br/",
    capa: "/capas/grupo-santa.jpg",
    entregas: ["Design do site", "Desenvolvimento em Framer"],
    ferramentas: ["Framer"],
  },
  {
    slug: "brasimpex",
    nome: "Brasimpex",
    ano: 2025,
    categoria: "Site em Framer",
    setor: "Segurança",
    descricao:
      "Fundada na França, é uma das maiores representantes de empresas de segurança no Brasil, com equipamentos para áreas militares, indústria e esporte.",
    // O site atual aponta para brasimpex.framer.website; a faixa de clientes usa o dominio oficial.
    url: "https://www.brasimpex.com.br/",
    capa: "/capas/brasimpex.jpg",
    entregas: ["Design do site", "Desenvolvimento em Framer"],
    ferramentas: ["Framer"],
  },
  {
    slug: "abramar",
    nome: "Abramar",
    ano: 2024,
    categoria: "Site em Framer e branding",
    setor: "Sustentabilidade",
    descricao:
      "Uma das primeiras associações de manufatura reversa do mundo, que trabalha pelo reconhecimento da cadeia formal de reciclagem de eletrônicos como um segmento econômico próspero e sustentável.",
    url: "https://abramar.org/",
    capa: "/capas/abramar.jpg",
    video: "/videos/abramar.mp4",
    entregas: ["Branding", "Design do site", "Desenvolvimento em Framer"],
    ferramentas: ["Framer"],
  },
  {
    slug: "invisual",
    nome: "Invisual",
    ano: 2024,
    categoria: "Site em Framer",
    setor: "Health tech",
    descricao:
      "Health tech focada em gestão de saúde, que leva inovação e eficiência para redes hospitalares privadas no Brasil.",
    url: "https://www.invisual.com.br/",
    capa: "/capas/invisual.jpg",
    entregas: ["Design do site", "Desenvolvimento em Framer"],
    ferramentas: ["Framer"],
  },
  {
    slug: "autoinsp",
    nome: "Autoinsp",
    ano: 2024,
    categoria: "Site em Framer",
    setor: "Automotivo",
    // O site atual nao tem descricao para este projeto. Texto pendente.
    descricao: "Descrição do projeto pendente.",
    url: "https://autoinsp.framer.website/",
    capa: "/capas/autoinsp.jpg",
    entregas: ["Design do site", "Desenvolvimento em Framer"],
    ferramentas: ["Framer"],
  },
];

// Logos dos clientes (pasta "Logo de clientes"). O card mostra somente a imagem.
// url e opcional: quando existir, a logo vira link para o site do cliente.
export const clientes: { nome: string; logo: string; url?: string }[] = [
  { nome: "Grupo Santa", logo: "/clientes/grupo-santa.svg", url: "https://gruposanta.com.br/" },
  { nome: "Hospital Santa Lúcia", logo: "/clientes/hospital-santa-lucia.svg" },
  { nome: "Invisual", logo: "/clientes/invisual.svg", url: "https://www.invisual.com.br/" },
  { nome: "Aranet Play", logo: "/clientes/aranet-play.svg", url: "https://aranetplay.com.br/" },
  { nome: "63 Telecom", logo: "/clientes/63-telecom.svg" },
  { nome: "Brasimpex", logo: "/clientes/brasimpex.svg", url: "https://www.brasimpex.com.br/" },
  { nome: "Grupo BGS", logo: "/clientes/grupo-bgs.png" },
  { nome: "Abramar", logo: "/clientes/abramar.svg", url: "https://abramar.org/" },
  { nome: "Gaia Green Tech", logo: "/clientes/gaia.svg", url: "https://gaiagreentech.com/" },
  { nome: "Simbiótica", logo: "/clientes/simbiotica.svg" },
  { nome: "Instituto Banda Sinfônica de Brasília", logo: "/clientes/banda-sinfonica.svg" },
  { nome: "Bauss", logo: "/clientes/bauss.webp" },
  { nome: "Autoinsp", logo: "/clientes/autoinsp.png" },
];

export const sobre = {
  titulo: "Sua visão, nosso design, seu resultado",
  texto:
    "Criamos soluções para marcas que lideram o seu mercado, unindo design, tecnologia e inovação. Atuamos com transformação digital potencializada com IA, com foco em Brasília e clientes em todo o Brasil, nos EUA e no Canadá.",
  numeros: [
    // icone: nome do icone Lucide mostrado acima do numero (mapeado em components/Sections.tsx).
    { valor: "+8 anos", rotulo: "de história, desde 2018", icone: "calendar-clock" },
    { valor: "Brasil", rotulo: "clientes em todo o país", icone: "map-pin" },
    { valor: String(projetos.length), rotulo: "projetos em destaque", icone: "layout-grid" },
  ],
  // icone: nome do icone Lucide do setor (mapeado em components/Sections.tsx).
  setores: [
    { nome: "Saúde", icone: "heart-pulse" },
    { nome: "Finanças e fintechs", icone: "landmark" },
    { nome: "Logística e comércio exterior", icone: "ship" },
    { nome: "Varejo e e-commerce", icone: "shopping-bag" },
    { nome: "Indústria", icone: "factory" },
    { nome: "Tecnologia e serviços", icone: "cpu" },
  ],
};

export const faq = {
  titulo: "Antes de contratar, entenda como funciona",
  apoio: "Reunimos as perguntas que mais ouvimos de quem está começando um projeto com a gente.",
  // Textos reescritos em 2026-11: mesmo sentido, outras palavras.
  itens: [
    {
      p: "Em quanto tempo meu site ou produto digital fica pronto?",
      r: "Varia conforme o tamanho e a complexidade do projeto. Assim que o escopo fica definido, logo depois da primeira conversa, apresentamos um prazo realista e cada etapa até a entrega.",
    },
    {
      p: "Quais projetos a Mova Digital desenvolve?",
      r: "Criamos sites institucionais, landing pages, one pages, lojas virtuais, blogs, portais e hotsites. Também desenhamos e evoluímos produtos digitais, como SaaS, aplicativos, plataformas, sistemas internos, interfaces de autocompra e totens. E oferecemos consultoria para times de produto e design.",
    },
    {
      p: "Como o trabalho acontece na prática?",
      r: "Trabalhamos junto com você, em etapas. Primeiro definimos objetivo, entregas e prazos. A partir daí o projeto avança fase por fase, e você aprova cada etapa antes de passarmos para a seguinte.",
    },
    {
      p: "Do que eu preciso para começar?",
      r: "Basta um objetivo ou um problema que você quer resolver. No primeiro encontro entendemos o contexto do seu negócio e as suas necessidades. Em seguida enviamos uma proposta objetiva, com escopo, prazo e investimento.",
    },
    {
      // Confirmar com o Joca: promessa comercial.
      p: "O projeto fica comigo depois da entrega?",
      r: "Fica. Após o pagamento, os arquivos finais são seus, junto com a documentação de design e de implementação que o seu time precisa para dar continuidade. Continuar com a Mova Digital depois disso é uma opção, não um compromisso.",
    },
    {
      // Confirmar com o Joca: promessa comercial.
      p: "É possível atender um projeto com prazo apertado?",
      r: "Quando faz sentido, sim. A qualidade da entrega vem primeiro, então em casos urgentes mostramos o que muda no escopo e no resultado, e decidimos juntos o melhor caminho.",
    },
  ],
};

export const chamadaContato = {
  titulo: "Vamos tirar seu próximo projeto do papel",
  texto: "Gostamos de trabalho bem feito e de deixar as coisas melhores. Se você pensa igual, vamos conversar.",
};

export const rodape = {
  assinatura: "Mova Digital desde 2018",
  lema: "Makers gonna make",
  cnpj: "31.249.727/0001-30",
};
