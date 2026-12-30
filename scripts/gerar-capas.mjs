// Gera as capas dos projetos (2400 x 1800) num modelo unico na paleta de outono:
// fundo bege areia com pattern de pontos nos cantos, a tela de desktop do site do cliente
// numa janela de navegador e a tela de celular num aparelho sobreposto.
//
// Uso:
//   node scripts/gerar-capas.mjs           tira prints novos dos sites e monta as capas
//   node scripts/gerar-capas.mjs --montar  so monta, com os prints que ja estao em .capas-fonte/
// Saida: public/capas/<slug>.jpg e, para o mosaico do hero da home, public/capas/hero/<slug>.jpg. As margens laterais deixam a janela e o aparelho inteiros quando
// o mosaico do hero corta a capa para 1 x 0,86, e a faixa livre embaixo fica para o rotulo em pilula.
//
// Usa o Playwright com Chromium, que nao e dependencia do projeto: rode onde ele estiver instalado.
// Os prints ficam em .capas-fonte/ (fora do git). Banners de cookies, botao do WhatsApp e o selo
// do Framer sao escondidos antes do print, porque cobrem o conteudo.

import { chromium } from "playwright";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const raiz = process.cwd();
const fonte = path.join(raiz, ".capas-fonte");
const saida = path.join(raiz, "public/capas");

// rolar: quanto descer antes do print, para tirar o video do hero da frente do titulo.
// slide: quantas vezes avancar o carrossel do hero, para nao usar uma arte sazonal.
const projetos = [
  { slug: "pedro-nomu", url: "https://www.pedronomu.com.br/" },
  { slug: "aranet-play", url: "https://aranetplay.com.br/" },
  { slug: "grupo-santa", url: "https://gruposanta.com.br/", slide: 4 },
  { slug: "brasimpex", url: "https://brasimpex.framer.website/", rolar: 400 },
  { slug: "abramar", url: "https://abramar.org/" },
  { slug: "invisual", url: "https://www.invisual.com.br/" },
  { slug: "autoinsp", url: "https://autoinsp.framer.website/" },
];

const limpar = (pagina) =>
  pagina.evaluate(() => {
    for (const el of document.querySelectorAll("body *")) {
      if (getComputedStyle(el).position === "fixed" && /cookie|privacidade|whatsapp|made in framer/i.test(el.innerText || "")) {
        el.style.display = "none";
      }
    }
    document.querySelectorAll('#__framer-badge-container, a[href*="framer.com"]').forEach((el) => (el.style.display = "none"));
  });

async function fotografar(navegador, p) {
  const telas = [
    { sufixo: "desktop", viewport: { width: 1440, height: 900 }, escala: 2 },
    { sufixo: "celular", viewport: { width: 390, height: 844 }, escala: 3 },
  ];
  for (const t of telas) {
    const pagina = await navegador.newPage({ viewport: t.viewport, deviceScaleFactor: t.escala });
    await pagina.goto(p.url, { waitUntil: "load", timeout: 60000 }).catch(() => {});
    await pagina.waitForTimeout(6000);
    if (t.sufixo === "desktop" && p.rolar) {
      await pagina.mouse.wheel(0, p.rolar);
      await pagina.waitForTimeout(2500);
    }
    if (t.sufixo === "desktop" && p.slide) {
      for (let i = 0; i < p.slide; i++) {
        await pagina.mouse.click(t.viewport.width - 41, 371);
        await pagina.waitForTimeout(3000);
      }
    }
    await limpar(pagina);
    await pagina.waitForTimeout(500);
    await pagina.screenshot({ path: path.join(fonte, `${p.slug}-${t.sufixo}.png`) });
    await pagina.close();
  }
}

const ruido =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Cores da paleta de outono (app/globals.css): bege areia no fundo, marfim na barra do navegador,
// marrom profundo no aparelho e marrom castanha nas sombras.
const modelo = (desktop, celular) => `<!doctype html><html><head><meta charset="utf-8"><style>
html, body { margin: 0; width: 1200px; height: 900px; overflow: hidden; }
body { position: relative; background: ${ruido} 0 0 / 200px 200px, #e5cba9; }
.pontos { position: absolute; width: 560px; height: 560px;
  background-image: radial-gradient(circle, #c9a77c 1.6px, transparent 2.2px); background-size: 22px 22px; }
.pontos.a { left: 0; top: 0; -webkit-mask-image: radial-gradient(circle at 0 0, #000 0%, transparent 70%); }
.pontos.b { right: 0; bottom: 0; -webkit-mask-image: radial-gradient(circle at 100% 100%, #000 0%, transparent 70%); }
.janela { position: absolute; left: 104px; top: 84px; width: 860px; border-radius: 18px; overflow: hidden;
  background: #f8f1e6; box-shadow: 0 2px 0 rgba(112, 69, 54, 0.08), 0 32px 64px -16px rgba(112, 69, 54, 0.38); }
.barra { height: 34px; display: flex; align-items: center; gap: 8px; padding: 0 16px; border-bottom: 1px solid #e5cba9; }
.barra i { width: 11px; height: 11px; border-radius: 50%; background: #e5cba9; }
.janela img { display: block; width: 100%; }
.aparelho { position: absolute; right: 112px; bottom: 176px; width: 222px; padding: 9px; border-radius: 40px;
  background: #30231f; box-shadow: 0 40px 72px -20px rgba(48, 35, 31, 0.55); }
.aparelho img { display: block; width: 100%; border-radius: 31px; }
</style></head><body>
<div class="pontos a"></div><div class="pontos b"></div>
<div class="janela"><div class="barra"><i></i><i></i><i></i></div><img src="data:image/png;base64,${desktop}" alt=""></div>
<div class="aparelho"><img src="data:image/png;base64,${celular}" alt=""></div>
</body></html>`;

// Versao simples para o mosaico do hero: so a tela de desktop, maior e sangrando pela direita,
// sem barra de navegador, sem celular e sem pontos. Ja sai na proporcao do mosaico (1 x 0,86),
// com a faixa de baixo livre para o rotulo em pilula.
const modeloHero = (desktop) => `<!doctype html><html><head><meta charset="utf-8"><style>
html, body { margin: 0; width: 1200px; height: 1032px; overflow: hidden; }
body { position: relative; background: ${ruido} 0 0 / 200px 200px, #e5cba9; }
img { position: absolute; left: 96px; top: 80px; width: 1180px; display: block; border-radius: 22px;
  box-shadow: 0 32px 64px -16px rgba(112, 69, 54, 0.38); }
</style></head><body><img src="data:image/png;base64,${desktop}" alt=""></body></html>`;

const navegador = await chromium.launch();
await mkdir(fonte, { recursive: true });
await mkdir(path.join(saida, "hero"), { recursive: true });

if (!process.argv.includes("--montar")) {
  for (const p of projetos) {
    await fotografar(navegador, p);
    console.log("print", p.slug);
  }
}

const pagina = await navegador.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
for (const p of projetos) {
  const desktop = (await readFile(path.join(fonte, `${p.slug}-desktop.png`))).toString("base64");
  const celular = (await readFile(path.join(fonte, `${p.slug}-celular.png`))).toString("base64");
  await pagina.setContent(modelo(desktop, celular), { waitUntil: "load" });
  const arquivo = path.join(saida, `${p.slug}.jpg`);
  await pagina.screenshot({ path: arquivo, type: "jpeg", quality: 86 });
  console.log(arquivo);
}
const paginaHero = await navegador.newPage({ viewport: { width: 1200, height: 1032 } });
for (const p of projetos) {
  const desktop = (await readFile(path.join(fonte, `${p.slug}-desktop.png`))).toString("base64");
  await paginaHero.setContent(modeloHero(desktop), { waitUntil: "load" });
  const arquivo = path.join(saida, "hero", `${p.slug}.jpg`);
  await paginaHero.screenshot({ path: arquivo, type: "jpeg", quality: 86 });
  console.log(arquivo);
}
await navegador.close();
