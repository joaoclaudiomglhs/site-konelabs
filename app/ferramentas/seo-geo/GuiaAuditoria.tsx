import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./seo-geo.module.css";

const perguntas = [
  {
    pergunta: "Como funciona o analisador de SEO e GEO?",
    resposta: "Informe a URL de uma página pública. O analisador lê o HTML inicial, os cabeçalhos HTTP da resposta final e o robots.txt do domínio. Você recebe um diagnóstico técnico com orientações para corrigir ou validar cada achado.",
  },
  {
    pergunta: "O que significam as notas do relatório?",
    resposta: "As notas indicam a proporção de verificações automáticas atendidas em SEO, GEO e AEO. Cada item traz o estado, a evidência encontrada e os passos seguintes. As revisões manuais ficam fora da nota.",
  },
  {
    pergunta: "Preciso ter acesso ao CMS, à hospedagem ou ao Google Search Console?",
    resposta: "Basta uma URL pública para iniciar a análise. O acesso administrativo ajuda na etapa seguinte, quando você precisa corrigir o site ou consultar informações privadas, como a situação de indexação no Search Console.",
  },
  {
    pergunta: "Quanto tempo demora a análise?",
    resposta: "O tempo varia conforme a resposta da página e do robots.txt. Você acompanha o status no formulário e vê o relatório assim que a consulta termina. Se houver um erro de conexão, confira se a URL abre sem login e tente novamente.",
  },
  {
    pergunta: "A auditoria explica por que meu site não aparece no Google?",
    resposta: "Ela aponta obstáculos que podem dificultar a descoberta ou a indexação, como bloqueios de rastreamento, diretivas noindex e declarações canônicas inconsistentes que merecem revisão. A inspeção de URL no Google Search Console confirma a situação conhecida pelo buscador.",
  },
  {
    pergunta: "Como saber se minha empresa aparece no ChatGPT, Gemini ou Claude?",
    resposta: "Depois da análise, use o teste real nas IAs: escreva uma pergunta que um possível cliente faria e a ferramenta consulta ChatGPT, Gemini, Perplexity e Claude com busca na web ativada. O relatório mostra se o site foi citado como fonte, se a marca apareceu no texto e quais páginas cada IA usou. As respostas mudam com o tempo, então repita o teste depois das melhorias.",
  },
  {
    pergunta: "Qual a diferença entre a auditoria e o PageSpeed Insights?",
    resposta: "O PageSpeed Insights é voltado a desempenho e experiência de carregamento. O analisador da Konelabs já mede a velocidade de carregamento no celular e no computador com o PageSpeed Insights e mostra as notas junto com as verificações técnicas e de conteúdo. Para ver os Core Web Vitals em detalhe, abra o relatório completo no PageSpeed Insights.",
  },
  {
    pergunta: "A ferramenta avalia o design e a usabilidade do site?",
    resposta: "A auditoria encontra sinais que afetam a experiência, como ausência de texto alternativo e configuração de viewport. Para avaliar clareza visual, navegação e conversão, complemente com uma revisão de UX e testes nas páginas mais importantes.",
  },
];

export default function GuiaAuditoria() {
  return (
    <div className={`container ${styles.guia}`}>
      <section aria-labelledby="auditoria-diferenca">
        <h2 id="auditoria-diferenca">Qual a diferença entre SEO, GEO e AEO?</h2>
        <p>SEO ajuda o Google e outros buscadores a encontrar, entender e classificar suas páginas. GEO aplica esses fundamentos às buscas com IA e prepara o conteúdo para servir de fonte em respostas do ChatGPT, Perplexity e dos recursos de IA do Google.</p>
        <p>AEO, ou otimização para mecanismos de resposta, cuida do formato: perguntas claras, respostas diretas logo abaixo, listas e tabelas. É o que facilita a extração de um trecho preciso para um resultado em destaque, um assistente de voz ou uma resposta de IA.</p>
        <p>SEO é a base. Se o conteúdo está bloqueado ou difícil de ler, buscadores e assistentes podem ter dificuldade para acessá-lo. O relatório mostra os dois ângulos para facilitar o diagnóstico. Na prática, cuide do conjunto: acesso, conteúdo claro e evidências que sustentem o que a página afirma.</p>
      </section>

      <section aria-labelledby="auditoria-relatorio">
        <h2 id="auditoria-relatorio">O que você recebe no relatório</h2>
        <p>O diagnóstico reúne acesso por buscadores e IA, SEO técnico, velocidade de carregamento no celular e no computador preparo do conteúdo para respostas geradas por assistentes e formato de respostas diretas (AEO). As orientações citam a documentação oficial do Google, da OpenAI, da Perplexity, da Anthropic e do Bing. Cada item mostra a evidência, explica por que ela importa e orienta a correção ou a validação. Quando o problema está em elementos da página, como títulos ou imagens, o relatório mostra uma captura com cada elemento destacado e o trecho do código correspondente. Abra os detalhes para entender o que fazer no código, no CMS ou na hospedagem.</p>
        <div className={styles.exemplo}>
          <h3>Exemplo de diagnóstico</h3>
          <dl>
            <dt>Indexação · Ajustar</dt>
            <dd>A página envia uma diretiva noindex. Se ela deve aparecer nas buscas, revise a origem da regra no CMS, no código ou no cabeçalho HTTP.</dd>
            <dt>Dados estruturados · Verificado</dt>
            <dd>Foi encontrado JSON-LD com um tipo declarado. Confira se os dados representam a organização e correspondem ao conteúdo visível.</dd>
            <dt>Core Web Vitals · Revisão manual</dt>
            <dd>As notas de velocidade aparecem no topo do relatório. Para ver LCP, INP e CLS em detalhe, abra a URL no PageSpeed Insights.</dd>
          </dl>
        </div>
      </section>

      <section aria-labelledby="auditoria-criterios">
        <h2 id="auditoria-criterios">O que a auditoria de SEO, GEO e AEO verifica</h2>
        <h3>Rastreamento, indexação e organização da página</h3>
        <p>A ferramenta verifica HTTPS, título, descrição, H1, URL canônica, idioma, viewport, texto alternativo e links internos. Também lê o robots.txt para identificar as regras aplicáveis à URL, procura referências ao sitemap e sinaliza diretivas que podem limitar a indexação ou a exibição de trechos. A velocidade de carregamento é medida no celular e no computador pelo PageSpeed Insights do Google.</p>
        <h3>Conteúdo e identidade da empresa nas buscas com IA</h3>
        <p>GEO, sigla para Generative Engine Optimization, envolve tornar o conteúdo fácil de encontrar, entender e consultar como fonte em respostas geradas por IA. A auditoria observa se as informações essenciais aparecem no HTML inicial, se a área principal tem uma hierarquia de títulos e se existem sinais de identidade, autoria, atualização, referências e dados estruturados.</p>
        <p>Na revisão editorial, use a página inicial, as páginas de serviço, os perfis profissionais e os estudos de caso para confirmar se a empresa explica o que faz, para quem e com quais evidências. Se o site oferecer um arquivo llms.txt, confira se ele aponta para conteúdo público e atual. A publicação desse arquivo é opcional, e o Google informa que a Pesquisa não usa llms.txt.</p>
        <h3>Respostas diretas para buscadores e assistentes (AEO)</h3>
        <p>A auditoria procura subtítulos escritos como pergunta, confere se cada pergunta tem logo abaixo uma resposta curta e completa, mede o resumo do primeiro parágrafo, aponta parágrafos longos demais e verifica listas, tabelas e marcação de perguntas frequentes. Também sinaliza diretivas noarchive e nocache, que o Bing usa para limitar o uso do conteúdo no Copilot.</p>
        <h3>Velocidade no celular e no computador</h3>
        <p>O diagnóstico indica como complementar a análise com o <a href="https://pagespeed.web.dev/">PageSpeed Insights</a>. Teste a mesma URL nos dois modos e use os dados de campo, quando disponíveis, para avaliar LCP, INP e CLS. Compare os resultados para localizar problemas de carregamento, resposta a interações e estabilidade visual.</p>
      </section>

      <section aria-labelledby="auditoria-ia">
        <h2 id="auditoria-ia">Como conferir a presença da sua empresa em respostas de IA</h2>
        <p>O analisador verifica regras de rastreamento declaradas para agentes de busca, incluindo OAI-SearchBot, Googlebot, Bingbot, PerplexityBot e Claude-SearchBot. Para observar menções e citações, use o teste real nas IAs no fim do relatório: a mesma pergunta vai para ChatGPT, Gemini, Perplexity e Claude, e o resultado mostra as fontes usadas por cada um. Copie o relatório para registrar a data, a pergunta e as URLs citadas.</p>
        <p>Use uma pergunta que um cliente faria antes de conhecer a empresa, como “Quais estúdios criam sites para clínicas em Brasília?”. Depois, compare as fontes e veja se suas páginas descrevem o serviço, a região e a experiência que sustentam uma recomendação.</p>
      </section>

      <section aria-labelledby="auditoria-como-usar">
        <h2 id="auditoria-como-usar">Como analisar uma página do seu site</h2>
        <ol>
          <li>Cole a URL da página que quer avaliar. Comece pela home ou por uma página de serviço.</li>
          <li>Inicie a análise e aguarde a consulta ao HTML e ao robots.txt.</li>
          <li>Abra os itens sinalizados para ver o achado e os passos de correção. Consulte também os itens marcados para revisão manual.</li>
          <li>No fim do relatório, faça uma pergunta real de cliente no teste nas IAs e veja se o site aparece como fonte.</li>
          <li>Depois das mudanças, rode o teste na mesma URL e repita nas outras páginas que trazem clientes.</li>
        </ol>
        <a href="#url-auditoria" className="link-arrow">Analisar uma página <ArrowRight size={18} aria-hidden="true" /></a>
      </section>

      <section aria-labelledby="auditoria-prioridades">
        <h2 id="auditoria-prioridades">Como priorizar as melhorias depois da auditoria</h2>
        <p>Comece pelos problemas que impedem a descoberta ou a leitura de uma página que deveria ser pública. Em seguida, alinhe títulos, URLs canônicas e links internos. Nas páginas importantes, reforce as respostas às dúvidas do público com exemplos próprios, fontes e informações claras sobre a empresa.</p>
        <p>Depois de implementar as mudanças, acompanhe indexação e consultas no <a href="https://search.google.com/search-console">Google Search Console</a>. Use medições de velocidade e testes com perguntas reais para acompanhar o que mudou na experiência e na visibilidade.</p>
      </section>

      <section aria-labelledby="auditoria-duvidas">
        <h2 id="auditoria-duvidas">Perguntas frequentes sobre análise de SEO e GEO</h2>
        <div className={styles.perguntas}>
          {perguntas.map(({ pergunta, resposta }) => (
            <div key={pergunta}>
              <h3>{pergunta}</h3>
              <p>{resposta}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="auditoria-contato">
        <h2 id="auditoria-contato">Quer ajuda para melhorar seu site?</h2>
        <p>A Konelabs pode ajudar a priorizar os ajustes da auditoria e implementar melhorias de estrutura, conteúdo e experiência.</p>
        <Link href="/contato" className="btn">Conversar sobre meu site <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
