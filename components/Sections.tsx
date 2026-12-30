import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  ChartLine,
  Code,
  Compass,
  Cpu,
  Factory,
  HeartPulse,
  Landmark,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  MonitorSmartphone,
  Phone,
  SearchCheck,
  Ship,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import ServiceArt from "@/components/ServiceArt";
import PausaForaDaTela from "@/components/PausaForaDaTela";
import FaqList from "@/components/FaqList";
import CopyEmail from "@/components/CopyEmail";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  chamadaContato,
  clientes,
  contato,
  ctaProjeto,
  faq,
  ferramentaSeoGeo,
  ferramentaSerp,
  hero,
  projetos,
  servicos,
  sobre,
} from "@/content/site";


// Icones dos setores atendidos, um para cada setor.
const iconesSetores: Record<string, LucideIcon> = {
  "heart-pulse": HeartPulse,
  landmark: Landmark,
  ship: Ship,
  "shopping-bag": ShoppingBag,
  factory: Factory,
  cpu: Cpu,
};

// Icones dos numeros da secao Sobre, como nos cards de "Quem somos" da proposta comercial.
const iconesNumeros: Record<string, LucideIcon> = {
  "calendar-clock": CalendarClock,
  "map-pin": MapPin,
  "layout-grid": LayoutGrid,
};

// Nas paginas proprias (/servicos, /sobre, /projetos, /contato) o titulo vira H1 no PageHero,
// e a secao e renderizada com cabecalho={false} para nao repetir o titulo.
type SecaoProps = { cabecalho?: boolean };

function SectionHead({ tag, id, titulo, apoio }: { tag: string; id: string; titulo: string; apoio?: string }) {
  return (
    <RevealGroup className="section-head">
      <RevealItem>
        <p className="tag">{tag}</p>
      </RevealItem>
      <RevealItem>
        <h2 className="h2" id={id}>
          {titulo}
        </h2>
      </RevealItem>
      {apoio && (
        <RevealItem>
          <p className="lead">{apoio}</p>
        </RevealItem>
      )}
    </RevealGroup>
  );
}

// Icones dos servicos nos atalhos do hero, pelo mesmo nome usado em content/site.ts.
const iconesServicos: Record<string, LucideIcon> = {
  "monitor-smartphone": MonitorSmartphone,
  compass: Compass,
  layers: Layers,
  code: Code,
  users: Users,
};

// Atalhos do hero, como a fileira de acoes rapidas de um app: os servicos e as ferramentas gratuitas.
const atalhos = [
  ...servicos.map((s) => ({ href: `/servicos/${s.id}`, label: s.titulo, Icone: iconesServicos[s.icone] ?? LayoutGrid })),
  { href: ferramentaSeoGeo.href, label: "Análise de SEO e GEO", Icone: SearchCheck },
  { href: ferramentaSerp.href, label: "Analisador de SERP", Icone: ChartLine },
];

// Mosaico de capas ao lado do titulo: os quatro projetos mais recentes, cada um com rotulo em pilula.
// Usa a versao simples da capa (public/capas/hero, gerada por scripts/gerar-capas.mjs).
const destaques = projetos.slice(0, 4);

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <RevealGroup className="hero-text">
          <RevealItem>
            <p className="hero-aviso">
              {hero.aviso.texto} <strong>{hero.aviso.destaque}</strong>
            </p>
          </RevealItem>
          <RevealItem>
            <h1 className="hero-title" id="hero-title">
              {hero.titulo}
            </h1>
          </RevealItem>
          <RevealItem className="hero-bottom">
            <p className="lead">{hero.apoio}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href={ctaProjeto.href}>
                {ctaProjeto.label}
                <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
              </Link>
              <Link className="btn" href="/projetos">
                Projetos
                <ArrowRight className="btn-icon icon-right" size={18} aria-hidden="true" />
              </Link>
            </div>
          </RevealItem>
        </RevealGroup>

        <RevealGroup as="ul" className="hero-mosaico" aria-label="Projetos recentes">
          {destaques.map((p) => (
            <RevealItem as="li" key={p.slug} className="hero-peca">
              <Link href={`/projetos/${p.slug}`} className="hero-peca-link">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/capas/hero/${p.slug}.jpg`} alt="" />
                <span className="hero-pilula">
                  {p.nome}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <nav className="container atalhos-wrap" aria-label="Atalhos">
        <RevealGroup as="ul" className="atalhos">
          {atalhos.map(({ href, label, Icone }) => (
            <RevealItem as="li" key={href}>
              <Link href={href} className="atalho">
                <span className="atalho-icone" aria-hidden="true">
                  <Icone size={26} strokeWidth={1.75} />
                </span>
                <span className="atalho-label">{label}</span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </nav>
    </section>
  );
}

export const servicosTitulo = "Serviços para criar e evoluir sua presença digital";

export function Servicos({ cabecalho = true }: SecaoProps) {
  return (
    <section className={cabecalho ? "section" : "section section-page"} id="servicos" aria-labelledby="servicos-title">
      <div className="container">
        {cabecalho ? (
          <RevealGroup className="section-head">
            <RevealItem><h2 className="h2" id="servicos-title">{servicosTitulo}</h2></RevealItem>
          </RevealGroup>
        ) : (
          // Na pagina propria o titulo visivel e o H1; este H2 so mantem a ordem dos titulos para leitores de tela.
          <h2 className="sr-only" id="servicos-title">Lista de serviços</h2>
        )}
        <RevealGroup as="ul" className="services-list">
          {servicos.map((servico) => (
            <RevealItem as="li" key={servico.id}>
              <article className="service" id={servico.id}>
                <Link className="service-link" href={`/servicos/${servico.id}`}>
                  <PausaForaDaTela className="service-visual">
                    <ServiceArt tipo={servico.icone} />
                  </PausaForaDaTela>
                  <div className="service-copy">
                    <h3>{servico.titulo}</h3>
                    <p>{servico.texto}</p>
                    <span className="service-action">
                      Ver serviço
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function Projetos({ cabecalho = true }: SecaoProps) {
  return (
    <section className={cabecalho ? "section" : "section section-page"} id="projetos" aria-labelledby="projetos-title">
      <div className="container">
        {cabecalho ? (
          <SectionHead tag="Projetos 2024 a 2026" id="projetos-title" titulo="Trabalhos selecionados" />
        ) : (
          // Na pagina propria o titulo visivel e o H1; este H2 so mantem a ordem dos titulos para leitores de tela.
          <h2 className="sr-only" id="projetos-title">Lista de projetos</h2>
        )}
        <RevealGroup as="ul" className="works-grid">
          {projetos.map((p) => (
            <RevealItem as="li" key={p.slug}>
              <WorkCard projeto={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function Clientes() {
  return (
    <section className="section section-band" id="clientes" aria-labelledby="clientes-title">
      <div className="container">
        <SectionHead tag="Clientes" id="clientes-title" titulo="Marcas que confiam no nosso trabalho" />
        <RevealGroup as="ul" className="clients-grid">
          {clientes.map((c) => (
            // O RevealItem cuida so da entrada; o hover fica no .client interno,
            // para a transicao de CSS nao disputar o transform com o Motion.
            <RevealItem as="li" key={c.nome}>
              <div className="client">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" aria-label={`${c.nome}, abre o site em nova aba`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo} alt="" loading="lazy" />
                  </a>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt={c.nome} loading="lazy" />
                )}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function Sobre({ cabecalho = true }: SecaoProps) {
  return (
    <section className={cabecalho ? "section" : "section section-page"} id="sobre" aria-labelledby={cabecalho ? "sobre-title" : undefined} aria-label={cabecalho ? undefined : "Números e setores"}>
      <div className="container about-grid">
        <div>
          {cabecalho && <SectionHead tag="Sobre" id="sobre-title" titulo={sobre.titulo} apoio={sobre.texto} />}
          <RevealGroup className="stats">
            {sobre.numeros.map((n) => {
              const Icone = iconesNumeros[n.icone];
              return (
                <RevealItem key={n.rotulo} className="stat card-raised">
                  {Icone && <Icone className="stat-icon" size={32} strokeWidth={1.75} aria-hidden="true" />}
                  <p className="stat-value">{n.valor}</p>
                  <p className="stat-label">{n.rotulo}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
        <div>
          <p className="sectors-label label">Setores que atendemos</p>
          <RevealGroup as="ul" className="sectors">
            {sobre.setores.map((s) => {
              const Icone = iconesSetores[s.icone];
              return (
                <RevealItem as="li" key={s.nome}>
                  {Icone && <Icone className="sector-icon" size={24} strokeWidth={1.75} aria-hidden="true" />}
                  <span>{s.nome}</span>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section section-band" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <SectionHead tag="FAQ" id="faq-title" titulo={faq.titulo} apoio={faq.apoio} />
        <FaqList itens={faq.itens} />
      </div>
    </section>
  );
}

export function Contato({ cabecalho = true }: SecaoProps) {
  return (
    <section className={cabecalho ? "section" : "section section-page"} id="contato" aria-labelledby={cabecalho ? "contato-title" : undefined} aria-label={cabecalho ? undefined : "Canais de contato"}>
      <div className="container">
        {cabecalho && (
        <RevealGroup className="section-head">
          <RevealItem>
            <p className="tag">Contato</p>
          </RevealItem>
          <RevealItem>
            <h2 className="contact-title" id="contato-title">
              {chamadaContato.titulo}
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="lead">{chamadaContato.texto}</p>
          </RevealItem>
        </RevealGroup>
        )}

        <RevealGroup className="contact-grid">
          <RevealItem className="contact-item card-raised">
            <WhatsAppIcon className="contact-icon" size={30} />
            <p className="contact-label">WhatsApp</p>
            <a className="btn btn-primary" href={contato.whatsapp} target="_blank" rel="noreferrer" style={{ width: "fit-content" }}>
              <WhatsAppIcon size={18} />
              Falar com João Cláudio
            </a>
          </RevealItem>
          <RevealItem className="contact-item">
            <Mail className="contact-icon" size={32} strokeWidth={1.75} aria-hidden="true" />
            <p className="contact-label">E-mail</p>
            <a className="contact-value" href={`mailto:${contato.email}`}>
              {contato.email}
            </a>
            <CopyEmail email={contato.email} />
          </RevealItem>
          <RevealItem className="contact-item">
            <Phone className="contact-icon" size={32} strokeWidth={1.75} aria-hidden="true" />
            <p className="contact-label">Telefone</p>
            <a className="contact-value" href={`tel:${contato.telefone.replace(/[^+\d]/g, "")}`}>
              {contato.telefone}
            </a>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
