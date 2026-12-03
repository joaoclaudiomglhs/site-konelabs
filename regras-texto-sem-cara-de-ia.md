# Regras de texto: sem cara de IA

Regras para escrever e revisar qualquer texto da Konelabs: páginas do site (`content/site.ts`), posts do blog (`content/blog.ts`), microcopy, propostas, posts de redes sociais e documentação. O objetivo é um texto claro, específico e com a voz da Konelabs, sem os padrões que fazem um texto soar como gerado por IA.

Adaptado para o português do skill [no-ai-slop](https://github.com/petergyang/no-ai-slop), de Peter Yang (licença MIT, copyright 2026 Peter Yang). As regras de `regras-ux-ui.md` (seção 2) e de `regras-blog-seo-geo.md` continuam valendo. Quando houver conflito, vale a regra mais restritiva.

## 1. Dois usos

- **Revisar (padrão).** Fazer a menor edição que resolve: tirar os padrões abaixo, corrigir erros e repetições, destravar frases confusas. Entregar o texto revisado e uma lista curta do que mudou.
- **Apontar.** Quando o pedido é só avaliar ("isso está com cara de IA?"), citar cada trecho com o padrão encontrado e a correção em poucas palavras. Não reescrever, não dar nota e não tentar adivinhar se uma IA escreveu o texto. Padrões citados são evidência que a pessoa pode conferir; detectores de IA só chutam.

## 2. Princípios de edição

- **Manter a voz.** Antes de editar, notar o vocabulário, o ritmo, o humor e o grau de formalidade do texto. A Konelabs fala em primeira pessoa do plural ("criamos", "atendemos"), de forma direta e profissional. Não deixar todo parágrafo igualmente polido.
- **Menor edição eficaz.** Corrigir o que tem padrão de IA, erro ou repetição. Deixar em paz as frases boas.
- **Não inventar.** Nenhum fato, número, cliente, exemplo, prazo, preço ou opinião novos. Se uma frase só fica concreta com um dado que não existe, cortar a frase ou marcar a pendência para o Joca confirmar (comentário no código ou pergunta no PR).
- **Ir direto ao ponto.** Cortar a introdução que não acrescenta nada. Pôr a conclusão no começo quando isso ajuda o leitor, sem forçar todo parágrafo no mesmo molde.
- **Voz ativa, com sujeito real.** "A equipe publicou o site na terça" em vez de "a publicação foi realizada". Coisas não fazem ações de gente ("o site conversa com o cliente").
- **Concreto e específico.** Nomes, números, datas, mecanismos e exemplos valem mais do que abstrações. "Melhora a eficiência" vira o que de fato muda, desde que o fato exista.
- **Teste da portabilidade.** Se a frase pudesse ir sem mudança para o site de outra agência, ela provavelmente é enchimento. Cortar ou trocar por algo que só vale para a Konelabs, para o serviço ou para o tema.
- **Mostrar em vez de rotular.** Deixar fatos, ações e consequências darem a ênfase. Cortar comentários que dizem ao leitor que algo é importante, surpreendente ou óbvio.
- **Verbos diretos.** "Tomar uma decisão" vira "decidir". "Ter a capacidade de" vira "poder". "Realizar a análise" vira "analisar".
- **Simplificar sem empobrecer.** Manter a precisão técnica. Tirar só o que dificulta a leitura: jargão sem necessidade, frase longa demais, substantivo abstrato, estrutura enrolada.
- **Manter a estrutura** quando ela funciona. Se reorganizar, dizer por quê.

## 3. Palavras e expressões a cortar

Proibidas (salvo quando citadas como exemplo): potencializar, alavancar, robusto, de ponta, disruptivo, revolucionário, inovador (como adjetivo vazio), sinergia, ecossistema (fora do sentido técnico), jornada (fora de "jornada do cliente" como termo técnico), elevar (a outro patamar), mergulhar (no tema), desbloquear, desvendar, transformação digital (como slogan), soluções (no lugar de dizer o que é), "mudar o jogo", "virada de chave", "isso muda tudo".

Advérbios que costumam ser vazios: realmente, simplesmente, literalmente, basicamente, exatamente, fundamentalmente, extremamente, totalmente, certamente, inclusive. Cortar quando não acrescentam nada. Manter quando marcam contraste, dúvida ou ênfase necessária.

Expressões que atrasam o ponto: vale destacar, vale ressaltar, é importante notar, é importante lembrar, no mundo atual, nos dias de hoje, na era digital, cada vez mais, quando se trata de, no que diz respeito a, nesse sentido, sendo assim, a verdade é que, o fato é que, no fim das contas, neste artigo, vamos lá, sem mais delongas.

## 4. Padrões a cortar

**Contraste binário.** "Não é X, é Y." / "Mais do que X, é Y." / "Não se trata de X, e sim de Y." / "Não apenas X, mas Y." Dizer Y direto. "Não é sobre ter um site, é sobre converter" vira "O site precisa converter visitantes em contatos."

**Abertura de pigarro.** "Vamos ser sinceros", "Deixa eu explicar", "A verdade incômoda é". Cortar e dizer o ponto.

**Falsa revelação.** "O que ninguém te conta", "O erro que quase todo mundo comete", "A parte que todo mundo ignora". Cortar a preparação e deixar a afirmação se sustentar.

**Revelação com dois-pontos.** Uma expressão, dois-pontos e uma frase de efeito: "O melhor de tudo: ele aprende sozinho." "O segredo: consistência." Reescrever como frase comum. Dois-pontos servem para listas, rótulos, exemplos e citações. Em português, depois de dois-pontos usa-se minúscula, salvo nome próprio, citação ou início de lista de frases.

**Análise superficial com gerúndio.** Oração no fim da frase que finge explicar: "destacando o compromisso com a inovação", "reforçando a importância", "evidenciando", "garantindo", "refletindo". Trocar pelo efeito concreto ou cortar.

**Exagero de importância.** "É um marco", "desempenha um papel fundamental", "consolida sua posição", "é a prova de que". Dizer o fato e deixar o leitor julgar.

**Metadiscurso.** Frases que saem do assunto para dizer ao leitor o que notar: "Isso é mais importante do que parece", "O ponto-chave é", "Como você pode ver", "Ou seja" redundante. Se o ponto está claro, cortar. Se não está, trazer o fato que falta.

**Atribuição vaga.** "Especialistas afirmam", "estudos mostram", "segundo o mercado", "muitos acreditam". Citar a fonte pelo nome (e na lista de fontes, no blog) ou cortar. Se não houver fonte, perguntar ao Joca em vez de inventar.

**Verbo falso-forte.** "Atua como um hub centralizado" vira "reúne X, Y e Z em um lugar". Preferir "é" e "tem" quando forem mais claros.

**Rodízio de sinônimos.** Se a palavra certa é "site", repetir "site". Não alternar "site", "plataforma", "portal" e "presença digital" só para variar. Para nomes de serviço, usar sempre o nome exato de `content/site.ts`.

**Lista negativa.** "Não é um X. Não é um Y. É um Z." Dizer Z.

**Fragmentação dramática.** "Simples assim." "Ponto." "E é isso." "Rápido. Bonito. Eficiente." Usar frases completas.

**Ritmo robótico.** Frases com o mesmo formato em sequência, parágrafos idênticos, trios de adjetivos em todo lugar ("claro, rápido e eficiente"). Variar o formato só quando ajuda o ponto.

**Pergunta retórica.** "E se eu te dissesse que...?", "Pense nisso:", "Resultado?" seguido da resposta. Cortar e afirmar. Exceção: títulos de seção e perguntas frequentes do blog, que usam a pergunta real que a pessoa faz na busca (regra de `regras-blog-seo-geo.md`).

**Frase de efeito no fim.** A última linha "profunda" que vira metáfora ou aforismo ("No fim, o melhor site é aquele que trabalha por você."). Apagar, sem reescrever em outra metáfora. Terminar na frase concreta mais clara que já existe ou em uma próxima ação.

**Resumo no fim.** "Em resumo", "Em suma", "Concluindo", ou um último parágrafo que repete o texto. Terminar no último ponto concreto, numa recomendação ou na chamada para o serviço.

**Formatação de enfeite.** Emoji em qualquer lugar, negrito espalhado no meio da frase, lista onde duas frases resolveriam, título em cima de seção de duas frases. O formato segue o conteúdo.

**Travessão longo.** Proibido em todo texto da Konelabs (regra de `regras-ux-ui.md`). Usar vírgula, ponto ou parênteses.

## 5. Como revisar

1. Ler o texto inteiro antes de mexer.
2. Identificar o ponto principal e os traços de voz a manter. Se o ponto não estiver claro, perguntar.
3. Para um pedido de avaliação, listar os trechos com o padrão e a correção, e parar aí.
4. Para uma revisão, fazer as mudanças mínimas e passar o texto pelo checklist abaixo.
5. Se algum item falhar, corrigir e conferir de novo.
6. Entregar o texto revisado e uma lista curta do que mudou (no PR, isso vai na descrição).

## 6. Checklist

Princípios

- [ ] O texto mantém o ponto e a voz, sem fato, número, exemplo ou opinião novos.
- [ ] Frases boas ficaram como estavam. O corte foi proporcional ao problema.
- [ ] O texto começa pelo que o leitor precisa.
- [ ] Toda frase genérica passou no teste da portabilidade ou foi cortada.
- [ ] Voz ativa, com sujeito real, sempre que possível.

Palavras e padrões

- [ ] Sem palavras proibidas, advérbios vazios e expressões que atrasam o ponto.
- [ ] Sem contraste binário, lista negativa, pergunta retórica e abertura de pigarro.
- [ ] Sem falsa revelação, revelação com dois-pontos, gerúndio de análise superficial, verbo falso-forte, rodízio de sinônimos e fragmentação dramática.
- [ ] Exagero de importância e atribuição vaga trocados por fato com fonte, ou sinalizados ao Joca.
- [ ] Sem metadiscurso, frase de efeito no fim e resumo no fim.
- [ ] Sem emoji, negrito de enfeite, travessão longo e listas que deveriam ser prosa.

Leitura final

- [ ] Sem simetria robótica nem frases com o mesmo formato em sequência.
- [ ] O Joca reconheceria o texto como da Konelabs.
- [ ] O texto soaria natural lido em voz alta para um colega exigente.
