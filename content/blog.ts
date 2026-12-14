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
  // Titulo da aba e do resultado de busca, ate cerca de 60 caracteres (o layout acrescenta "| Mova Digital").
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
  // Servico da Mova Digital ligado ao tema (id em content/site.ts). Todo post tem um.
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
  h1: "Blog da Mova Digital",
  descricao:
    "Artigos da Mova Digital sobre sites, software sob medida, UX, SEO e GEO, escritos em Brasília para empresas de todo o Brasil.",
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
              "A Mova Digital, em Brasília, faz diagnóstico e evolução de sistemas, aplicativos e plataformas com foco em usabilidade, no serviço de [software sob medida](/servicos/software-sob-medida). Quando o esforço está no site, o [desenvolvimento de sites](/servicos/desenvolvimento-de-sites) reorganiza estrutura, conteúdo e interface com foco no objetivo do negócio. Atendemos empresas em todo o Brasil, nos EUA e no Canadá.",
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
];

// Mais recentes primeiro.
export const postsOrdenados = [...posts].sort((a, b) => b.publicadoEm.localeCompare(a.publicadoEm));
