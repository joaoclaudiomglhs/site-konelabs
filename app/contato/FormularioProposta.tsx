"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { contato, servicos } from "@/content/site";
import styles from "./proposta.module.css";

const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export default function FormularioProposta() {
  const [orcamento, setOrcamento] = useState(10000);
  const [orcamentoDefinido, setOrcamentoDefinido] = useState(false);

  function abrirSolicitacao(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    const valor = (nome: string) => String(campos.get(nome) ?? "").trim();
    const detalhes = [
      ["Nome", valor("nome")],
      ["Telefone", valor("telefone")],
      ["E-mail", valor("email")],
      ["Empresa", valor("empresa")],
      ["Site", valor("site")],
      ["Serviço", valor("servico")],
      ["Investimento estimado", orcamentoDefinido ? reais.format(orcamento) : "A definir"],
      ["Previsão de início", valor("prazo")],
      ["Sobre o projeto", valor("descricao")],
    ];
    const mensagem = ["Olá! Gostaria de solicitar uma proposta da Mova Digital.", "",
      ...detalhes.filter(([, dado]) => dado).map(([campo, dado]) => `${campo}: ${dado}`),
    ].join("\n");
    const destino = new URL(contato.whatsapp);
    destino.searchParams.set("text", mensagem);
    window.location.assign(destino.href);
  }

  return (
    <section className={`container ${styles.secao}`} aria-labelledby="proposta-titulo">
      <div className={styles.introducao}>
        <h2 id="proposta-titulo">Solicitar proposta</h2>
        <p>Conte o que você quer criar ou melhorar para a Mova Digital entender o escopo do projeto.</p>
      </div>
      <form onSubmit={abrirSolicitacao} className={styles.formulario} data-clarity-mask="true">
        <fieldset>
          <legend>Seus dados</legend>
          <div className={styles.campos}>
            <label>
              Nome <span>(obrigatório)</span>
              <input name="nome" autoComplete="name" required maxLength={100} placeholder="Seu nome" />
            </label>
            <label>
              Telefone ou WhatsApp <span>(obrigatório)</span>
              <input name="telefone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+55 (61) 90000-0000" />
            </label>
            <label>
              E-mail de trabalho <span>(obrigatório)</span>
              <input name="email" type="email" autoComplete="email" required maxLength={150} placeholder="voce@empresa.com.br" />
            </label>
            <label>
              Empresa
              <input name="empresa" autoComplete="organization" maxLength={100} placeholder="Nome da empresa" />
            </label>
            <label className={styles.larguraTotal}>
              Site da empresa
              <input name="site" inputMode="url" autoComplete="url" maxLength={200} placeholder="empresa.com.br" />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Sobre o projeto</legend>
          <div className={styles.campos}>
            <label>
              Tipo de projeto <span>(obrigatório)</span>
              <select name="servico" defaultValue="" required>
                <option value="" disabled>Selecione um serviço</option>
                {servicos.map(({ id, titulo }) => <option key={id} value={titulo}>{titulo}</option>)}
                <option value="Quero ajuda para definir">Quero ajuda para definir</option>
              </select>
            </label>
            <label>
              Quando pretende começar?
              <select name="prazo" defaultValue="">
                <option value="">Selecione um prazo</option>
                <option>Assim que possível</option>
                <option>Em até 30 dias</option>
                <option>Em 1 a 3 meses</option>
                <option>Daqui a mais de 3 meses</option>
                <option>A definir</option>
              </select>
            </label>
            <div className={`${styles.investimento} ${styles.larguraTotal}`}>
              <div className={styles.investimentoTopo}>
                {orcamentoDefinido
                  ? <label htmlFor="orcamento-proposta">Investimento estimado</label>
                  : <strong>Investimento estimado</strong>}
                {orcamentoDefinido && <output htmlFor="orcamento-proposta">{reais.format(orcamento)}</output>}
              </div>
              {orcamentoDefinido && (
                <input id="orcamento-proposta" type="range" min={2000} max={100000} step={1000}
                  value={orcamento} aria-valuetext={reais.format(orcamento)}
                  onChange={(evento) => setOrcamento(Number(evento.target.value))} />
              )}
              <label className={styles.opcaoOrcamento}>
                <input type="checkbox" checked={!orcamentoDefinido}
                  onChange={(evento) => setOrcamentoDefinido(!evento.target.checked)} />
                Ainda estou definindo o orçamento
              </label>
            </div>
            <label className={styles.larguraTotal}>
              O que você quer resolver com o projeto?
              <textarea name="descricao" rows={4} maxLength={1200} placeholder="Descreva o objetivo, o público ou o que precisa ser entregue." />
            </label>
          </div>
        </fieldset>

        <div className={styles.rodape}>
          <p>Você vai revisar a mensagem no WhatsApp antes de enviá-la.</p>
          <button type="submit" className="btn btn-primary">
            Continuar no WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}
