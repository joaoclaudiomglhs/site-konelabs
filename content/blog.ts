// Artigos do blog. Antes de escrever ou revisar um post, leia regras-blog-seo-geo.md na raiz do projeto.
// Regras de texto do site valem aqui: sem emojis, sem travessao longo, frases curtas e diretas.
//
// Links no meio do texto: use [texto do link](/caminho). So links internos ou fontes confiaveis.

import type { PerguntaFaq } from "@/content/site";

export type BlocoPost =
  | { tipo: "p"; texto: string }
  // H3 dentro da secao, para dividir um H2 longo.
  | { tipo: "subtitulo"; texto: string }
  // ordenada: use so quando a ordem dos itens importa (passos de um calculo, por exemplo). O numero nao aparece.
  | { tipo: "lista"; itens: string[]; ordenada?: boolean }
  // Tabela curta, com no maximo 3 ou 4 colunas para caber no celular.
  | { tipo: "tabela"; legenda: string; cabecalho: string[]; linhas: string[][] }
  // Exemplo de calculo ou caso pratico, em destaque discreto.
  | { tipo: "exemplo"; titulo: string; itens: string[] };

export type SecaoPost = {
  // Ancora da secao (#id), em minusculas e com hifens.
  id: string;
  // H2. De preferencia, a pergunta que a pessoa faria ao buscador ou a IA.
  titulo: string;
  blocos: BlocoPost[];
};

export type Post = {
  slug: string;
  // Titulo da aba e do resultado de busca, ate cerca de 60 caracteres (o layout acrescenta "| Konelabs").
  tituloSeo: string;
  // H1 do artigo, com o termo principal.
  titulo: string;
  // Meta description, entre 140 e 160 caracteres.
  descricaoSeo: string;
  // Resposta direta no topo do artigo, de 40 a 60 palavras, que se sustenta sozinha.
  resumo: string;
  // Datas no formato AAAA-MM-DD.
  publicadoEm: string;
  atualizadoEm: string;
  autor: { nome: string; url?: string };
  // Servico da Konelabs ligado ao tema (id em content/site.ts). Todo post tem um.
  servico: string;
  // Assunto principal e variacoes, usados nos dados estruturados (keywords).
  palavrasChave: string[];
  // Resumo em topicos, logo abaixo da resposta direta.
  pontosPrincipais: string[];
  secoes: SecaoPost[];
  faq: PerguntaFaq[];
  // Fontes citadas no texto, pelo nome. Numeros e estatisticas sempre com fonte.
  fontes?: string[];
};

export const blog = {
  titulo: "Blog",
  h1: "Blog da Konelabs",
  descricao:
    "Artigos da Konelabs sobre sites, software sob medida, UX, SEO e GEO, escritos em Brasília para empresas de todo o Brasil.",
};

export const posts: Post[] = [
  {
    // Traducao e adaptacao de um artigo da Pollfish, pedida pelo Joca em 2026-12-03.
    // Confirmar com o Joca antes de publicar:
    // - autor do post (ficou João Cláudio Magalhães);
    // - se mantem o credito ao artigo original em "Fontes";
    // - os numeros da Gartner (4 vezes, 96% e 9%, 37%), que vieram do artigo original sem o link.
    slug: "customer-effort-score-ces",
    tituloSeo: "Customer Effort Score (CES): o que é e como calcular",
    titulo: "Customer Effort Score (CES): o que é, como calcular e quando usar a pesquisa de esforço do cliente",
    descricaoSeo:
      "Entenda o Customer Effort Score (CES), as escalas da pesquisa, três formas de calcular a nota com exemplos e os melhores momentos para aplicar na jornada.",
    resumo:
      "O Customer Effort Score (CES) é uma métrica de experiência do cliente que mede quanto esforço uma pessoa precisa fazer para concluir uma ação com a sua empresa, como resolver um problema, encontrar um produto ou finalizar uma compra. A pesquisa CES faz uma pergunta logo depois dessa ação e transforma as respostas em uma nota.",
    publicadoEm: "2026-12-03",
    atualizadoEm: "2026-12-03",
    autor: { nome: "João Cláudio Magalhães", url: "https://joaoclaudiomagalhaes.com/" },
    servico: "software-sob-medida",
    palavrasChave: [
      "Customer Effort Score",
      "CES",
      "pesquisa CES",
      "esforço do cliente",
      "como calcular o CES",
      "experiência do cliente",
      "CX",
    ],
    pontosPrincipais: [
      "O CES mede a facilidade de uma interação específica, não a satisfação geral com a marca.",
      "A versão mais usada pergunta se a empresa facilitou a resolução, numa escala de concordância de 1 a 5 ou de 1 a 7.",
      "A nota pode ser calculada pela média, pela diferença entre respostas positivas e negativas ou pela porcentagem de respostas positivas.",
      "Os melhores momentos para aplicar a pesquisa são logo depois do atendimento, da busca no site, da compra e do retorno de quem não comprou.",
      "Uma nota ruim aponta onde o esforço está. O próximo passo é corrigir a experiência nesse ponto.",
    ],
    secoes: [
      {
        id: "o-que-e-ces",
        titulo: "O que é a pesquisa CES",
        blocos: [
          {
            tipo: "p",
            texto:
              "A pesquisa CES (Customer Effort Score, ou índice de esforço do cliente) é um tipo de pesquisa de satisfação que olha para um ângulo específico: o esforço que o cliente fez para conseguir o que queria com a empresa. O resultado é uma nota, o próprio Customer Effort Score.",
          },
          {
            tipo: "p",
            texto:
              "Medir satisfação importa porque cliente satisfeito volta. A satisfação sustenta a fidelidade, que mantém o cliente comprando em vez de fazer uma compra única, e aumenta o valor que cada cliente gera ao longo do relacionamento, o chamado Customer Lifetime Value (CLV).",
          },
          {
            tipo: "p",
            texto:
              "Clientes também esperam que a opinião deles seja ouvida e gere mudança. A pesquisa CES dá um caminho prático para isso: pergunta sobre uma interação concreta e mostra exatamente em que ponto a experiência ficou difícil.",
          },
        ],
      },
      {
        id: "esforco-do-cliente",
        titulo: "O que é esforço do cliente",
        blocos: [
          {
            tipo: "p",
            texto:
              "Esforço do cliente é o grau de dificuldade que uma pessoa enfrenta para resolver um problema ou concluir uma ação com a empresa. Em sentido mais amplo, é a facilidade ou a dificuldade de usar um serviço, um site, um aplicativo ou um canal de atendimento.",
          },
          {
            tipo: "p",
            texto:
              "Repetir a mesma informação para atendentes diferentes, não achar um produto na busca do site ou travar num formulário de pagamento são exemplos de esforço alto. Cada um deles aumenta a chance de o cliente desistir.",
          },
        ],
      },
      {
        id: "escala-ces",
        titulo: "Como funciona a escala do Customer Effort Score",
        blocos: [
          {
            tipo: "p",
            texto:
              "O CES pede ao cliente que avalie a facilidade de concluir uma ação, numa escala que vai de muito difícil a muito fácil. A escala é flexível: pode ter 5, 7 ou 10 pontos e usar números ou rótulos em texto. Existem duas versões da pergunta.",
          },
          {
            tipo: "tabela",
            legenda: "As duas versões da pergunta do CES",
            cabecalho: ["Versão", "Pergunta", "Como ler a nota"],
            linhas: [
              [
                "Original",
                "Quanto esforço você precisou fazer para concluir esta tarefa? (escala de 1 a 5)",
                "1 é esforço muito baixo e 5 é esforço muito alto. Quanto menor a nota, melhor.",
              ],
              [
                "Atual",
                "Quanto você concorda com a frase: a empresa facilitou a resolução do meu problema? (escala de 1 a 5, 1 a 7 ou 1 a 10)",
                "1 é discordo totalmente e o maior número é concordo totalmente. Quanto maior a nota, melhor.",
              ],
            ],
          },
          {
            tipo: "p",
            texto:
              "A versão atual, com escala de concordância, é a mais usada hoje porque a pergunta é mais fácil de entender e a leitura segue a mesma lógica de outras métricas: nota alta é bom sinal. Antes de comparar resultados, confira sempre qual versão foi usada.",
          },
        ],
      },
      {
        id: "como-calcular-ces",
        titulo: "Como calcular o Customer Effort Score",
        blocos: [
          {
            tipo: "p",
            texto:
              "Com as respostas em mãos, existem três formas comuns de calcular a nota. Escolha uma e mantenha o mesmo método ao longo do tempo, para que os resultados possam ser comparados.",
          },
          {
            tipo: "exemplo",
            titulo: "Média simples (escala de 1 a 10)",
            itens: [
              "Some todas as notas e divida pelo número de respostas.",
              "Exemplo: 100 respostas que somam 600 pontos.",
              "600 ÷ 100 = 6. O CES é 6 de 10.",
            ],
          },
          {
            tipo: "exemplo",
            titulo: "Positivas menos negativas (escalas de 1 a 5 ou de 1 a 7)",
            itens: [
              "Calcule a porcentagem de respostas positivas e a de respostas negativas. Subtraia a porcentagem de negativas da de positivas. As respostas neutras não entram na conta.",
              "Exemplo: 300 respostas, sendo 250 positivas e 50 negativas.",
              "Positivas: 250 ÷ 300 = 83,3%. Negativas: 50 ÷ 300 = 16,7%.",
              "83,3% menos 16,7% = 66,7%. O CES é 66,7%.",
            ],
          },
          {
            tipo: "exemplo",
            titulo: "Porcentagem de respostas positivas (escala de 1 a 7)",
            itens: [
              "Divida o número de respostas de 5 a 7 (concordo parcialmente, concordo e concordo totalmente) pelo total de respostas. Multiplique por 10 para ter uma nota ou por 100 para ter uma porcentagem.",
              "Exemplo: 200 respostas, sendo 95 positivas.",
              "95 ÷ 200 = 0,475.",
              "0,475 × 10 = 4,75 ou 0,475 × 100 = 47,5%.",
            ],
          },
          {
            tipo: "p",
            texto:
              "Na escala de concordância, quanto maior o resultado, menor o esforço e melhor a experiência. Para fazer as contas, é preciso saber quais respostas são positivas, neutras e negativas em cada escala.",
          },
          {
            tipo: "tabela",
            legenda: "Respostas positivas, neutras e negativas em cada escala do CES",
            cabecalho: ["Escala", "Positivas", "Neutras", "Negativas"],
            linhas: [
              ["1 a 5", "4 e 5", "3", "1 e 2"],
              ["1 a 7", "5 a 7", "4", "1 a 3"],
              ["1 a 10", "8 a 10", "6 e 7", "1 a 5"],
            ],
          },
        ],
      },
      {
        id: "por-que-medir",
        titulo: "Por que medir o esforço do cliente",
        blocos: [
          {
            tipo: "p",
            texto:
              "Uma nota de CES alta mostra que a empresa facilita a vida do cliente. Uma nota baixa mostra que interagir com ela, mesmo em um único ponto da jornada, exige esforço demais. Medir com regularidade permite acompanhar se as melhorias estão funcionando.",
          },
          {
            tipo: "p",
            texto:
              "O esforço pesa na fidelidade. Segundo a Gartner, interações de atendimento têm quatro vezes mais chance de gerar deslealdade do que lealdade. A mesma pesquisa aponta que 96% dos clientes que passam por uma interação de alto esforço ficam mais desleais, contra 9% dos que têm uma interação de baixo esforço. Cliente insatisfeito também espalha a experiência ruim em redes sociais, avaliações online e conversas.",
          },
          {
            tipo: "p",
            texto:
              "Por isso a experiência precisa ser o mais fluida possível, a ponto de o cliente quase não perceber o esforço. A pesquisa CES ajuda porque pode ser aplicada em vários pontos da jornada e aceita perguntas de acompanhamento, em que o cliente explica a nota que deu para aquela interação.",
          },
        ],
      },
      {
        id: "quando-usar",
        titulo: "Quando aplicar a pesquisa CES",
        blocos: [
          {
            tipo: "p",
            texto:
              "O melhor momento é logo depois da interação que você quer avaliar, enquanto ela ainda está fresca na memória do cliente. Estes são os pontos mais importantes da jornada:",
          },
          {
            tipo: "lista",
            itens: [
              "Depois de um atendimento, por telefone, e-mail, chat ou na loja. São interações críticas, que precisam exigir o mínimo de esforço.",
              "Depois de uma sessão de navegação, quando o cliente visitou várias páginas de produto. A pesquisa mostra se foi fácil encontrar o que ele procurava.",
              "Depois de uma busca ou da navegação pelo menu do site, para saber se as pessoas chegam às páginas de que precisam.",
              "Depois de uma compra, para avaliar a facilidade do checkout e das etapas que levaram até ele.",
              "Quando alguém volta ao site depois de sair sem comprar. O retorno é uma boa notícia, e a pesquisa ajuda a entender o que fez a pessoa desistir da primeira vez.",
            ],
          },
        ],
      },
      {
        id: "vantagens-e-limitacoes",
        titulo: "Vantagens e limitações do CES",
        blocos: [
          { tipo: "p", texto: "A pesquisa CES traz benefícios claros, mas tem limitações que vale conhecer antes de começar." },
          { tipo: "subtitulo", texto: "Vantagens da pesquisa CES" },
          {
            tipo: "lista",
            itens: [
              "Mede ações e momentos específicos da jornada, o que mostra onde a melhoria é mais urgente.",
              "Ajuda a entender como melhorar a experiência do cliente como um todo.",
              "Mostra ao cliente que a empresa se importa com a facilidade de uso.",
              "Ajuda a reter clientes, porque quem tem experiências de baixo esforço tende a comprar de novo.",
              "Reduz custos. Segundo a Gartner, interações de baixo esforço custam 37% menos do que as de alto esforço.",
              "Complementa outras métricas de satisfação, como o NPS (Net Promoter Score).",
            ],
          },
          { tipo: "subtitulo", texto: "Limitações da pesquisa CES" },
          {
            tipo: "lista",
            itens: [
              "É menos adotada do que o CSAT e o NPS.",
              "Por ser menos usada, há poucos dados de referência para saber qual nota é boa em cada mercado.",
              "Avalia experiências específicas, não a relação inteira com a marca.",
              "Nem todo cliente quer responder a uma pesquisa em cada ponto de contato.",
            ],
          },
        ],
      },
      {
        id: "reduzir-esforco",
        titulo: "Como reduzir o esforço do cliente no seu site ou sistema",
        blocos: [
          {
            tipo: "p",
            texto:
              "O CES é a única pesquisa de satisfação dedicada a medir esforço, e esforço é um dos maiores obstáculos à satisfação. Mas a nota sozinha não resolve nada: ela aponta onde está o problema. Reduzir o esforço depende de mudar a experiência nesse ponto.",
          },
          {
            tipo: "p",
            texto:
              "Quando o esforço aparece em uma tela, como a busca, o cadastro, o formulário de contato ou o checkout, a solução costuma estar em usabilidade: menos etapas, textos mais claros, informações na ordem certa e uma interface que funcione bem no celular. Quem aplica o CES ganha um mapa do que corrigir primeiro.",
          },
          {
            tipo: "p",
            texto:
              "A Konelabs, em Brasília, faz diagnóstico e evolução de sistemas, aplicativos e plataformas com foco em usabilidade, no serviço de [software sob medida](/servicos/software-sob-medida). Quando o esforço está no site, o [desenvolvimento de sites](/servicos/desenvolvimento-de-sites) reorganiza estrutura, conteúdo e interface com foco no objetivo do negócio. Atendemos empresas em todo o Brasil, nos EUA e no Canadá.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "Qual a diferença entre CES, CSAT e NPS?",
        r: "O CES mede o esforço para concluir uma interação específica. O CSAT (Customer Satisfaction Score) mede a satisfação com uma interação ou produto. O NPS (Net Promoter Score) mede a probabilidade de o cliente recomendar a empresa, numa escala de 0 a 10. As três se complementam.",
      },
      {
        p: "Qual é uma boa nota de Customer Effort Score?",
        r: "Não existe uma nota de referência única, porque o CES é menos adotado do que o NPS e o CSAT e há poucos dados comparativos. O mais útil é comparar a nota com a sua própria história, usando sempre a mesma escala e o mesmo método de cálculo.",
      },
      {
        p: "CES alto é bom ou ruim?",
        r: "Depende da versão da pergunta. Na versão atual, com escala de concordância, nota alta é bom sinal: o cliente achou fácil. Na versão original, que pergunta quanto esforço foi preciso, nota alta indica esforço alto e, portanto, um resultado ruim.",
      },
      {
        p: "Quantas perguntas tem uma pesquisa CES?",
        r: "A pesquisa tem uma pergunta principal, sobre a facilidade da interação. Ela pode vir acompanhada de uma pergunta aberta para o cliente explicar a nota, o que ajuda a descobrir a causa do esforço.",
      },
      {
        p: "Quando enviar a pesquisa CES?",
        r: "Logo depois da interação avaliada: um atendimento, uma busca no site, uma compra ou o retorno de um cliente que saiu sem comprar. Quanto mais perto do momento, mais precisa é a resposta.",
      },
    ],
    fontes: [
      "Gartner, pesquisa sobre o Customer Effort Score e o impacto do esforço na lealdade dos clientes.",
      "Pollfish, artigo \"Diving Into the Customer Effort Score (CES) Survey\", que serviu de base para esta tradução e adaptação.",
    ],
  },
  {
    // Post pedido pelo Joca em 2026-12-03.
    // Confirmar com o Joca antes de publicar:
    // - se a Konelabs quer divulgar uma faixa de preço ou um valor "a partir de". Hoje o texto não traz números,
    //   porque o site não publica preços e as faixas encontradas vêm de blogs de outras agências, sem metodologia.
    //   Uma faixa real da Konelabs, com o que entra nela, aumentaria muito a chance de o post ser citado por IA.
    slug: "quanto-custa-um-site-em-brasilia",
    tituloSeo: "Quanto custa um site em Brasília: o que define o preço",
    titulo: "Quanto custa um site em Brasília: o que define o preço e como comparar propostas",
    descricaoSeo:
      "Entenda o que define o preço de um site em Brasília: tipo de site, páginas, design, conteúdo, funcionalidades e custos recorrentes, e como comparar propostas.",
    resumo:
      "O preço de um site em Brasília depende de seis fatores: o tipo de site, a quantidade de páginas, o design (próprio ou de modelo pronto), quem produz o conteúdo, as funcionalidades e integrações e os custos recorrentes, como domínio, hospedagem e manutenção. Por isso o valor só fica claro depois de definir o escopo.",
    publicadoEm: "2026-12-03",
    atualizadoEm: "2026-12-03",
    autor: { nome: "João Cláudio Magalhães", url: "https://joaoclaudiomagalhaes.com/" },
    servico: "desenvolvimento-de-sites",
    palavrasChave: [
      "quanto custa um site",
      "quanto custa um site em Brasília",
      "preço de site institucional",
      "orçamento de site",
      "criação de sites em Brasília",
      "quanto custa uma landing page",
    ],
    pontosPrincipais: [
      "Não existe preço único de site: o valor sai do escopo, e escopos diferentes geram propostas muito diferentes.",
      "Landing page, site institucional e loja virtual têm complexidades distintas e, por isso, faixas de investimento distintas.",
      "Design próprio, produção de conteúdo e integrações são os itens que mais mudam o valor final.",
      "Domínio, hospedagem, plataforma e manutenção são custos recorrentes, separados do desenvolvimento.",
      "Para comparar propostas, compare o que cada uma entrega, não só o preço.",
    ],
    secoes: [
      {
        id: "preco-depende-do-escopo",
        titulo: "Por que não existe um preço único de site",
        blocos: [
          {
            tipo: "p",
            texto:
              "Não existe um preço único porque \"site\" pode significar uma página de campanha com um formulário ou um portal com dezenas de páginas, área restrita e integração com outros sistemas. O que define o valor é o escopo: o que o site precisa fazer, quantas páginas tem, quem produz o conteúdo e o nível de personalização do design.",
          },
          {
            tipo: "p",
            texto:
              "Por isso tabelas genéricas de preço servem como referência distante. Dois orçamentos para \"um site institucional\" podem estar falando de entregas completamente diferentes. O passo mais útil antes de pedir preço é escrever o objetivo do site e a lista do que ele precisa ter.",
          },
        ],
      },
      {
        id: "tipos-de-site",
        titulo: "Quanto custa cada tipo de site",
        blocos: [
          {
            tipo: "p",
            texto:
              "O tipo de site é o primeiro fator de preço, porque muda a quantidade de páginas, de conteúdo e de funcionalidades. Em ordem crescente de complexidade, os tipos mais comuns são estes:",
          },
          {
            tipo: "tabela",
            legenda: "Tipos de site e o que pesa no preço de cada um",
            cabecalho: ["Tipo", "Para que serve", "O que pesa no preço"],
            linhas: [
              ["Landing page", "Uma página para uma campanha, um produto ou a captação de contatos.", "Texto persuasivo, design da página e integração do formulário."],
              ["One page", "Apresentação curta da empresa em uma única página com seções.", "Quantidade de seções e de conteúdo."],
              ["Site institucional", "Apresentar a empresa, os serviços, os projetos e os canais de contato.", "Número de páginas, design próprio, conteúdo e base de SEO."],
              ["Blog ou portal", "Publicar conteúdo com frequência.", "Estrutura de categorias, modelo de artigo e ferramenta de publicação."],
              ["Loja virtual", "Vender online com catálogo, carrinho e pagamento.", "Quantidade de produtos, meios de pagamento, frete e integrações."],
            ],
          },
          {
            tipo: "p",
            texto:
              "Um redesign, quando a empresa já tem site, pode custar menos ou mais do que um site novo. Depende de quanto do conteúdo e da estrutura atuais pode ser aproveitado.",
          },
        ],
      },
      {
        id: "fatores-de-preco",
        titulo: "O que mais muda o preço de um site",
        blocos: [
          { tipo: "p", texto: "Além do tipo de site, cinco fatores explicam a maior parte da diferença entre propostas." },
          { tipo: "subtitulo", texto: "Design próprio ou modelo pronto" },
          {
            tipo: "p",
            texto:
              "Um modelo pronto (template) reduz o custo, mas a empresa fica parecida com outras que usam o mesmo modelo. Um design próprio é criado para a marca e para o objetivo do site, com mais horas de trabalho e um resultado exclusivo.",
          },
          { tipo: "subtitulo", texto: "Quantidade de páginas" },
          {
            tipo: "p",
            texto:
              "Cada página precisa de estrutura, conteúdo, design e revisão. Páginas que seguem o mesmo modelo, como as de cada serviço, custam menos do que páginas com layout próprio.",
          },
          { tipo: "subtitulo", texto: "Conteúdo: textos, fotos e vídeos" },
          {
            tipo: "p",
            texto:
              "Quando a empresa já entrega os textos e as imagens, o projeto anda mais rápido. Quando é preciso escrever os textos, produzir fotos ou adaptar materiais, o trabalho aumenta. Conteúdo bem escrito também pesa no resultado de SEO.",
          },
          { tipo: "subtitulo", texto: "Funcionalidades e integrações" },
          {
            tipo: "p",
            texto:
              "Formulários simples são comuns em qualquer site. Área de login, agendamento, busca interna, vários idiomas ou integração com CRM, ERP e meios de pagamento acrescentam desenvolvimento e testes.",
          },
          { tipo: "subtitulo", texto: "Plataforma" },
          {
            tipo: "p",
            texto:
              "Sites em plataformas visuais, como o Framer, costumam ser mais rápidos de publicar e de editar. Sites desenvolvidos em código dão mais liberdade para funcionalidades específicas e integrações. A escolha depende do que o projeto pede.",
          },
        ],
      },
      {
        id: "custos-recorrentes",
        titulo: "Quais custos continuam depois que o site fica pronto",
        blocos: [
          {
            tipo: "p",
            texto:
              "O desenvolvimento é um custo único, mas todo site tem custos recorrentes. Vale perguntar por eles antes de fechar a proposta, para não ter surpresa depois da publicação.",
          },
          {
            tipo: "lista",
            itens: [
              "Domínio: o endereço do site, como empresa.com.br, renovado todo ano no Registro.br.",
              "Hospedagem ou plano da plataforma: onde o site fica no ar, cobrado por mês ou por ano.",
              "Ferramentas pagas: formulários avançados, chat, agendamento ou e-mail profissional, quando usados.",
              "Manutenção e atualizações: ajustes de conteúdo, novas páginas e correções ao longo do tempo.",
              "SEO e conteúdo contínuos: publicar artigos e acompanhar o posicionamento, quando fizer parte da estratégia.",
            ],
          },
        ],
      },
      {
        id: "comparar-propostas",
        titulo: "Como comparar orçamentos de sites",
        blocos: [
          {
            tipo: "p",
            texto:
              "Compare o que cada proposta entrega, não só o valor final. Uma proposta mais barata pode deixar de fora itens que vão custar mais caro depois. Confira se cada orçamento responde a estas perguntas:",
          },
          {
            tipo: "lista",
            itens: [
              "Quantas páginas estão incluídas e quais são elas?",
              "O design é próprio ou parte de um modelo pronto?",
              "Quem escreve os textos e quem fornece as imagens?",
              "O site sai com título e descrição em cada página, sitemap, dados estruturados e versão para celular?",
              "Quantas rodadas de ajuste estão previstas em cada etapa?",
              "Os arquivos e o acesso à plataforma ficam com a sua empresa no fim do projeto?",
              "Quais custos recorrentes existem e quem paga cada um?",
              "Qual é o prazo de cada etapa até a publicação?",
            ],
          },
        ],
      },
      {
        id: "empresa-em-brasilia",
        titulo: "Vale contratar uma empresa de sites em Brasília?",
        blocos: [
          {
            tipo: "p",
            texto:
              "Para empresas do Distrito Federal, uma equipe local facilita reuniões presenciais, conhece o mercado da região e fala a mesma língua do cliente que a empresa quer atrair. Mas o desenvolvimento de um site funciona bem a distância: o que mais importa é um processo claro, com etapas, prazos e aprovações definidos.",
          },
          {
            tipo: "p",
            texto:
              "A Konelabs fica em Brasília e cria sites institucionais, landing pages, lojas virtuais e blogs com design próprio e base técnica de SEO, em Framer ou em código, no serviço de [desenvolvimento de sites](/servicos/desenvolvimento-de-sites). Depois da primeira conversa, enviamos uma proposta com escopo, prazo e valor. Atendemos empresas em todo o Brasil, nos EUA e no Canadá.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "Qual é o site mais barato para uma empresa?",
        r: "Em geral, uma landing page ou um one page, porque têm uma única página e menos conteúdo. Eles funcionam bem para começar ou para uma campanha, mas não substituem um site institucional quando a empresa tem vários serviços para apresentar.",
      },
      {
        p: "Site feito em modelo pronto é uma boa opção?",
        r: "Pode ser, quando o orçamento é curto e a empresa precisa de presença rápida. A desvantagem é a falta de identidade, já que outras empresas usam o mesmo modelo, e a dificuldade de adaptar a estrutura ao objetivo do negócio.",
      },
      {
        p: "O preço do site inclui domínio e hospedagem?",
        r: "Depende da proposta. Domínio e hospedagem são custos recorrentes e costumam ser pagos à parte, no nome da própria empresa. Pergunte sempre como esses itens são tratados no orçamento.",
      },
      {
        p: "Quanto custa manter um site no ar?",
        r: "O custo de manter o site no ar soma a renovação anual do domínio, a hospedagem ou o plano da plataforma e as ferramentas pagas que o site usa. Ajustes de conteúdo e novas páginas entram como manutenção, cobrada à parte ou em um plano mensal.",
      },
      {
        p: "Como pedir um orçamento de site mais preciso?",
        r: "Envie o objetivo do site, a lista de páginas que imagina, exemplos de sites de que gosta, o que já tem de conteúdo e as funcionalidades necessárias. Quanto mais claro o escopo, mais preciso o orçamento.",
      },
    ],
  },
  {
    // Post pedido pelo Joca em 2026-12-03.
    // Confirmar com o Joca antes de publicar: o texto não cita casos nem resultados de clientes.
    // Um exemplo real da Konelabs (o que mudou e o que passou a aparecer em IA) daria a experiência de primeira mão que o Google valoriza.
    slug: "o-que-e-geo-como-aparecer-nas-respostas-de-ia",
    tituloSeo: "O que é GEO e como aparecer nas respostas de IA",
    titulo: "O que é GEO (Generative Engine Optimization) e como fazer sua empresa aparecer nas respostas de IA",
    descricaoSeo:
      "Entenda o que é GEO, como ChatGPT, Gemini, Claude e o Google escolhem as fontes que citam e o que fazer no site para sua empresa aparecer nas respostas.",
    resumo:
      "GEO (Generative Engine Optimization) é a otimização de um site para ser encontrado e citado por mecanismos de busca com IA, como ChatGPT, Gemini, Claude, Perplexity e os AI Overviews do Google. Esses assistentes escrevem a resposta e citam as fontes que usaram. O GEO parte do SEO e soma conteúdo claro, com respostas diretas, fontes e dados.",
    publicadoEm: "2026-12-03",
    atualizadoEm: "2026-12-03",
    autor: { nome: "João Cláudio Magalhães", url: "https://joaoclaudiomagalhaes.com/" },
    servico: "consultoria-seo-geo",
    palavrasChave: [
      "GEO",
      "Generative Engine Optimization",
      "o que é GEO",
      "como aparecer no ChatGPT",
      "otimização para buscas com IA",
      "SEO para IA",
      "AI Overviews",
    ],
    pontosPrincipais: [
      "GEO é a otimização para ser citado por assistentes e buscadores com IA, que respondem com texto próprio e listam fontes.",
      "GEO não substitui o SEO: o Google afirma que as boas práticas de SEO continuam valendo para os recursos de IA da busca.",
      "Um estudo apresentado na KDD 2024 mostrou que o GEO pode aumentar a visibilidade em respostas de IA em até 40%, com destaque para citar fontes, incluir citações e acrescentar estatísticas.",
      "Encher o texto de palavras-chave não trouxe ganho de visibilidade no mesmo estudo.",
      "O site precisa estar liberado para os robôs dos buscadores e das IAs, ser indexado e trazer respostas diretas e confiáveis.",
    ],
    secoes: [
      {
        id: "o-que-e-geo",
        titulo: "O que é GEO",
        blocos: [
          {
            tipo: "p",
            texto:
              "GEO, sigla de Generative Engine Optimization (otimização para mecanismos generativos), é o conjunto de práticas para que o conteúdo de um site seja usado e citado por buscadores com IA. O termo ganhou força com um estudo de pesquisadores da Universidade de Princeton e do Instituto Indiano de Tecnologia de Délhi, apresentado na conferência KDD 2024.",
          },
          {
            tipo: "p",
            texto:
              "Diferente da busca tradicional, que mostra uma lista de links, os mecanismos generativos leem várias páginas, escrevem uma resposta própria e indicam as fontes. Para uma empresa, aparecer como fonte nessa resposta é o equivalente a estar entre os primeiros resultados do Google.",
          },
        ],
      },
      {
        id: "geo-e-seo",
        titulo: "Qual a diferença entre GEO e SEO",
        blocos: [
          {
            tipo: "p",
            texto:
              "SEO (Search Engine Optimization) busca posicionar uma página entre os resultados de um buscador. GEO busca fazer o conteúdo ser escolhido e citado dentro de uma resposta escrita por IA. Na prática, os dois andam juntos: o próprio Google afirma que as boas práticas de SEO continuam relevantes para os recursos de IA da busca, como os AI Overviews e o Modo IA.",
          },
          {
            tipo: "tabela",
            legenda: "SEO e GEO lado a lado",
            cabecalho: ["", "SEO", "GEO"],
            linhas: [
              ["Onde aparece", "Lista de resultados do buscador", "Resposta escrita por IA, com fontes citadas"],
              ["Objetivo", "Posição e cliques", "Ser usado e citado como fonte"],
              ["Unidade que importa", "A página inteira", "Trechos que respondem sozinhos a uma pergunta"],
              ["Base técnica", "Rastreamento, indexação e velocidade", "A mesma, mais acesso dos robôs de IA"],
            ],
          },
        ],
      },
      {
        id: "como-a-ia-escolhe-fontes",
        titulo: "Como os assistentes de IA escolhem as fontes que citam",
        blocos: [
          {
            tipo: "p",
            texto:
              "Os assistentes com busca, como o ChatGPT, o Perplexity e o Modo IA do Google, consultam páginas indexadas, selecionam os trechos mais úteis para a pergunta e montam a resposta. Uma página só entra nesse processo se puder ser acessada e entendida.",
          },
          {
            tipo: "p",
            texto:
              "O estudo da KDD 2024 testou nove formas de reescrever conteúdo e mediu quanto cada uma aumentava a presença da página nas respostas. Os autores concluíram que o GEO pode aumentar a visibilidade em até 40%. As técnicas com melhor resultado foram citar fontes, incluir citações de especialistas e acrescentar estatísticas. Encher o texto de palavras-chave, a técnica clássica do SEO antigo, não trouxe ganho.",
          },
        ],
      },
      {
        id: "como-aparecer",
        titulo: "Como fazer sua empresa aparecer nas respostas de IA",
        blocos: [
          { tipo: "p", texto: "Estas práticas combinam o que o Google recomenda e o que o estudo da KDD 2024 mediu." },
          { tipo: "subtitulo", texto: "Responda primeiro, explique depois" },
          {
            tipo: "p",
            texto:
              "Comece cada página e cada seção com a resposta direta à pergunta do título, em uma ou duas frases que façam sentido sozinhas. Assistentes de IA citam trechos, e um trecho que depende do parágrafo anterior perde a chance de ser usado.",
          },
          { tipo: "subtitulo", texto: "Cite fontes, números e especialistas" },
          {
            tipo: "p",
            texto:
              "Dados com origem clara, como \"segundo o IBGE\" ou \"segundo a Gartner\", e falas de especialistas tornam o conteúdo mais confiável e mais citável. Número sem fonte enfraquece o texto.",
          },
          { tipo: "subtitulo", texto: "Traga o que só a sua empresa sabe" },
          {
            tipo: "p",
            texto:
              "O Google pede conteúdo com ponto de vista próprio e experiência de primeira mão, e não um resumo do que já existe. Casos reais, processos, prazos e aprendizados da sua operação são o que diferencia a sua página de uma resposta genérica.",
          },
          { tipo: "subtitulo", texto: "Organize o conteúdo para leitura e extração" },
          {
            tipo: "p",
            texto:
              "Use títulos que reproduzem as perguntas do público, parágrafos curtos, listas para passos e tabelas para comparações. Perguntas frequentes com respostas objetivas também ajudam.",
          },
          { tipo: "subtitulo", texto: "Mantenha a base técnica em dia" },
          {
            tipo: "lista",
            itens: [
              "Página indexada no Google e apta a mostrar trecho no resultado, que é condição para aparecer nos recursos de IA da busca.",
              "Robôs de IA liberados no robots.txt, como OAI-SearchBot e GPTBot (OpenAI), ClaudeBot (Anthropic) e PerplexityBot.",
              "Dados estruturados (schema.org) para a empresa, os serviços, os artigos e as perguntas frequentes.",
              "Site rápido, que funciona no celular e deixa claro qual é o conteúdo principal da página.",
              "Nome da empresa, endereço e serviços escritos sempre do mesmo jeito no site, no Google Business Profile e nas redes.",
            ],
          },
        ],
      },
      {
        id: "o-que-evitar",
        titulo: "O que não fazer em GEO",
        blocos: [
          {
            tipo: "lista",
            itens: [
              "Repetir palavras-chave de forma artificial, que não ajudou no estudo da KDD 2024.",
              "Criar uma página para cada variação de pergunta. O Google trata isso como conteúdo em escala para manipular resultados.",
              "Publicar texto gerado por IA sem revisão, sem fonte e sem nada próprio.",
              "Bloquear os robôs de IA sem querer, por uma regra antiga no robots.txt ou em um firewall.",
              "Prometer no texto o que a empresa não entrega. Assistentes de IA cruzam informações de várias fontes.",
            ],
          },
        ],
      },
      {
        id: "como-medir",
        titulo: "Como saber se sua empresa aparece nas respostas de IA",
        blocos: [
          {
            tipo: "p",
            texto:
              "O jeito mais direto é perguntar. Faça aos assistentes de IA as perguntas que seus clientes fariam, como \"empresa de desenvolvimento de sites em Brasília\", e anote quem é citado. Repita com frequência, porque as respostas mudam. No Google Search Console, acompanhe as impressões e os cliques das páginas que respondem a essas perguntas.",
          },
          {
            tipo: "p",
            texto:
              "Para um diagnóstico rápido, a [análise de SEO e GEO gratuita](/ferramentas/seo-geo) da Konelabs verifica se uma página está acessível aos robôs de IA, se tem dados estruturados e se o conteúdo está preparado para buscas com IA.",
          },
        ],
      },
      {
        id: "consultoria-geo",
        titulo: "Quando contar com uma consultoria de GEO",
        blocos: [
          {
            tipo: "p",
            texto:
              "Vale buscar ajuda quando a empresa não aparece nas respostas de IA para os serviços que oferece, quando o site tem problemas técnicos que impedem a indexação ou quando falta conteúdo que responda às perguntas dos clientes.",
          },
          {
            tipo: "p",
            texto:
              "A [consultoria SEO e GEO](/servicos/consultoria-seo-geo) da Konelabs, em Brasília, faz a auditoria técnica do site, revisa títulos, descrições e conteúdo, implementa dados estruturados e prepara o site para buscas com IA, com as correções em ordem de prioridade. Atendemos empresas em todo o Brasil, nos EUA e no Canadá.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "GEO substitui o SEO?",
        r: "Não. GEO parte da mesma base do SEO: um site rastreável, indexado e com conteúdo útil. O Google afirma que as boas práticas de SEO continuam valendo para os recursos de IA da busca. O GEO acrescenta cuidados com a forma do conteúdo, como respostas diretas, fontes e dados.",
      },
      {
        p: "Preciso de um arquivo llms.txt para aparecer no ChatGPT?",
        r: "Não é obrigatório. O llms.txt é uma proposta de arquivo em Markdown que resume o site para assistentes de IA. Ele pode ajudar alguns assistentes, mas não substitui conteúdo claro, indexação e acesso liberado aos robôs.",
      },
      {
        p: "Quanto tempo leva para aparecer nas respostas de IA?",
        r: "Não há prazo garantido. A página precisa ser rastreada e indexada, e os assistentes atualizam as fontes em ritmos diferentes. Ajustes técnicos costumam ter efeito mais rápido do que a construção de autoridade com conteúdo.",
      },
      {
        p: "Empresas pequenas conseguem aparecer nas respostas de IA?",
        r: "Sim, principalmente em perguntas específicas, como serviços em uma cidade ou dúvidas de um nicho. Nessas perguntas, uma página clara e confiável de uma empresa pequena pode ser a melhor fonte disponível.",
      },
      {
        p: "Dados estruturados ajudam no GEO?",
        r: "Ajudam os buscadores a entender quem é a empresa, o que ela oferece e do que trata cada página. O Google não exige marcação especial para os recursos de IA, mas recomenda manter os dados estruturados como parte do SEO.",
      },
    ],
    fontes: [
      "Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan e Deshpande, \"GEO: Generative Engine Optimization\", KDD 2024 (Universidade de Princeton e Instituto Indiano de Tecnologia de Délhi).",
      "Google Search Central, guia de otimização do site para recursos de IA generativa na Pesquisa Google.",
    ],
  },
  {
    // Post pedido pelo Joca em 2026-12-03.
    // Confirmar com o Joca antes de publicar: o texto não traz prazos em semanas ou meses, porque a Konelabs
    // não publica prazos e não há fonte neutra confiável. Prazos médios reais da Konelabs por tipo de projeto
    // (por exemplo, MVP de um SaaS ou sistema interno) dariam ao post a resposta numérica que as buscas pedem.
    slug: "quanto-tempo-leva-para-desenvolver-um-sistema-sob-medida",
    tituloSeo: "Quanto tempo leva para desenvolver um sistema sob medida",
    titulo: "Quanto tempo leva para desenvolver um sistema sob medida: etapas, fatores e como reduzir o prazo",
    descricaoSeo:
      "Veja as etapas do desenvolvimento de um sistema sob medida, o que mais influencia o prazo e como lançar mais cedo com um MVP, sem perder qualidade.",
    resumo:
      "O tempo para desenvolver um sistema sob medida depende do escopo, da quantidade de integrações, do tamanho da equipe e da velocidade das decisões do cliente. O caminho mais rápido para colocar um sistema em uso é lançar primeiro uma versão mínima (MVP) com as funções essenciais e evoluir em ciclos, em vez de esperar o sistema completo.",
    publicadoEm: "2026-12-03",
    atualizadoEm: "2026-12-03",
    autor: { nome: "João Cláudio Magalhães", url: "https://joaoclaudiomagalhaes.com/" },
    servico: "software-sob-medida",
    palavrasChave: [
      "quanto tempo leva para desenvolver um sistema",
      "prazo de desenvolvimento de software",
      "sistema sob medida",
      "software sob medida",
      "MVP",
      "desenvolvimento de SaaS",
    ],
    pontosPrincipais: [
      "O prazo de um sistema sob medida sai do escopo: quanto mais funções e integrações, maior o tempo.",
      "Diagnóstico, escopo, UX e design, desenvolvimento, testes e lançamento são as etapas de quase todo projeto.",
      "Decisões e aprovações rápidas do cliente encurtam o prazo tanto quanto o tamanho da equipe.",
      "Um MVP coloca o sistema em uso mais cedo e reduz o risco de construir o que não será usado.",
      "Um prazo confiável vem por etapa, com entregas que você aprova antes de seguir.",
    ],
    secoes: [
      {
        id: "do-que-depende",
        titulo: "Do que depende o prazo de um sistema sob medida",
        blocos: [
          {
            tipo: "p",
            texto:
              "O prazo de um sistema sob medida depende de quanto ele precisa fazer. Um sistema interno com poucas telas e um único tipo de usuário fica pronto bem antes de um SaaS com planos de assinatura, vários perfis de acesso e integração com sistemas de terceiros.",
          },
          {
            tipo: "p",
            texto:
              "Por isso qualquer prazo dado antes de entender o projeto é um chute. O prazo confiável aparece depois do diagnóstico e da definição do escopo, quando fica claro o que entra na primeira versão e o que fica para depois.",
          },
        ],
      },
      {
        id: "etapas",
        titulo: "Quais são as etapas do desenvolvimento de um sistema",
        blocos: [
          { tipo: "p", texto: "Quase todo projeto de software passa por estas etapas, na ordem abaixo. Algumas se sobrepõem quando o trabalho é feito em ciclos." },
          {
            tipo: "lista",
            ordenada: true,
            itens: [
              "Diagnóstico: entender o negócio, os usuários, os processos atuais e o problema que o sistema vai resolver.",
              "Escopo e arquitetura: definir as funções, as integrações, as prioridades de cada fase e a base técnica.",
              "UX e design de interface: desenhar os fluxos e as telas, validados com o cliente e, quando possível, com usuários.",
              "Desenvolvimento: construir o sistema em ciclos curtos, com entregas que podem ser vistas e testadas.",
              "Testes e ajustes: verificar funções, segurança, desempenho e uso em diferentes telas.",
              "Lançamento e evolução: colocar o sistema em uso, acompanhar o que acontece e planejar as próximas versões.",
            ],
          },
        ],
      },
      {
        id: "fatores-de-prazo",
        titulo: "O que mais aumenta o prazo de um projeto de software",
        blocos: [
          {
            tipo: "tabela",
            legenda: "Fatores que influenciam o prazo de um sistema sob medida",
            cabecalho: ["Fator", "Por que pesa no prazo"],
            linhas: [
              ["Quantidade de funções", "Cada função precisa de desenho, desenvolvimento e teste."],
              ["Integrações", "Conectar com ERP, pagamento ou APIs de terceiros depende da documentação e do acesso a esses sistemas."],
              ["Perfis de usuário", "Cada perfil (administrador, cliente, equipe) traz telas e permissões próprias."],
              ["Regras de negócio", "Regras complexas ou pouco definidas geram idas e vindas."],
              ["Decisões e aprovações", "Cada etapa espera a validação do cliente para seguir."],
              ["Mudanças de escopo", "Funções novas no meio do caminho reabrem desenho, desenvolvimento e testes."],
            ],
          },
          {
            tipo: "p",
            texto:
              "Recursos de inteligência artificial também entram nessa conta. Eles exigem testes com dados reais e ajustes até a resposta ficar confiável, por isso faz sentido incluí-los quando resolvem um problema concreto do usuário.",
          },
        ],
      },
      {
        id: "mvp",
        titulo: "O que é um MVP e por que ele encurta o caminho",
        blocos: [
          {
            tipo: "p",
            texto:
              "MVP (Minimum Viable Product, ou produto mínimo viável) é a primeira versão do sistema, com apenas as funções essenciais para resolver o problema principal. Em vez de passar muito tempo construindo tudo, a empresa lança o essencial, aprende com o uso real e decide o que construir em seguida.",
          },
          {
            tipo: "p",
            texto:
              "O MVP reduz dois riscos ao mesmo tempo: o de demorar demais para ter algo em uso e o de investir em funções que os usuários não vão usar. As próximas versões entram em ciclos, com prioridades revistas a cada entrega.",
          },
        ],
      },
      {
        id: "como-reduzir-prazo",
        titulo: "Como reduzir o prazo sem perder qualidade",
        blocos: [
          {
            tipo: "lista",
            itens: [
              "Defina o problema principal antes das funções. Um objetivo claro evita construir o que não precisa.",
              "Separe o essencial do desejável e deixe o desejável para as próximas versões.",
              "Nomeie uma pessoa responsável pelas decisões do lado da empresa, com tempo para validar cada etapa.",
              "Reúna antes do início o acesso a sistemas, documentos e dados que o projeto vai usar.",
              "Aprove o design antes do desenvolvimento. Mudar uma tela desenhada custa menos do que mudar uma tela programada.",
              "Evite incluir funções novas no meio de um ciclo. Anote e priorize para o próximo.",
            ],
          },
        ],
      },
      {
        id: "sistema-existente",
        titulo: "E quando o sistema já existe?",
        blocos: [
          {
            tipo: "p",
            texto:
              "Evoluir um sistema que já está em uso costuma ser mais rápido do que recomeçar do zero. O ponto de partida é um diagnóstico do produto e da interface, que mostra o que trava o usuário e o negócio. A partir dele, as melhorias entram em etapas, sem parar a operação.",
          },
          {
            tipo: "p",
            texto:
              "A Konelabs, em Brasília, cria e evolui sistemas SaaS, aplicativos, plataformas e sistemas internos no serviço de [software sob medida](/servicos/software-sob-medida). Depois da primeira conversa, enviamos uma proposta com escopo, prazo e investimento divididos em etapas, e você aprova cada etapa antes de seguirmos. Atendemos empresas em todo o Brasil, nos EUA e no Canadá.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "É possível desenvolver um sistema em poucas semanas?",
        r: "Depende do escopo. Um sistema simples, com poucas telas e sem integrações, pode ficar pronto rapidamente. Para sistemas maiores, o mais rápido é lançar um MVP com as funções essenciais e evoluir depois.",
      },
      {
        p: "Por que o prazo de um software costuma atrasar?",
        r: "Os motivos mais comuns são escopo pouco definido no início, funções novas no meio do projeto, demora nas aprovações e integrações com sistemas de terceiros mais complexas do que o previsto.",
      },
      {
        p: "Software sob medida demora mais do que um sistema pronto?",
        r: "Sim, porque é construído para os processos da empresa. Um sistema pronto pode ser contratado na hora, mas exige adaptar o processo à ferramenta. O sob medida faz sentido quando os sistemas de mercado não atendem o fluxo do negócio ou quando o software é o próprio produto.",
      },
      {
        p: "Quanto tempo leva para desenvolver um MVP?",
        r: "Depende de quais funções são essenciais. Quanto mais enxuto o MVP, mais cedo o sistema entra em uso. O prazo fica claro depois do diagnóstico, quando o escopo da primeira versão é definido.",
      },
      {
        p: "Como acompanhar o andamento do projeto?",
        r: "Com entregas por etapa e ciclos curtos de desenvolvimento, você vê o sistema evoluir e aprova cada parte antes de seguir. Isso também permite corrigir o rumo cedo, quando a mudança ainda custa pouco.",
      },
    ],
  },
];

// Mais recentes primeiro.
export const postsOrdenados = [...posts].sort((a, b) => b.publicadoEm.localeCompare(a.publicadoEm));
