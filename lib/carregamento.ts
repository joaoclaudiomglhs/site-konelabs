// Tela de carregamento: o simbolo da Mova Digital com um anel vermelho girando em volta.
// O mesmo HTML e CSS servem a home (components/PageLoader.tsx) e as propostas, que chegam como HTML
// pronto pelas rotas em app/propostas e recebem a tela injetada logo depois do <body>.
// Some com fade quando a pagina termina de carregar (evento load); se o script nao rodar, some sozinha em 10 s.

const icone = `<svg xmlns="http://www.w3.org/2000/svg" class="kl-carregando-icone" aria-hidden="true" focusable="false" viewBox="179 162 642 675"><defs><linearGradient id="kl-mova-dobra" x1="500" y1="0" x2="773" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e5cba9"/><stop offset="0.13" stop-color="#ecd8bd"/><stop offset="0.24" stop-color="#f2e5d3"/><stop offset="0.36" stop-color="#f8f1e6"/><stop offset="0.5" stop-color="#ffffff"/></linearGradient></defs><path fill="#ffffff" d="M227 237H500V789H227Z"/><path fill="url(#kl-mova-dobra)" d="M500 211H773V763H500Z"/><path fill="#bf212f" fill-rule="evenodd" d="M179 189H500V162H821V811H500V837H179ZM227 237V789H500V763H773V211H500V237Z"/><g fill="#bf212f"><path d="M264 288.5H318.2L363.5 360.8L408.8 288.5H463V475.5H412V369L363.5 441.8L315.2 369V475.5H264Z"/><path fill-rule="evenodd" d="M636.4 259A101.4 97.75 0 1 1 636.4 454.5A101.4 97.75 0 1 1 636.4 259ZM636.4 305.6A48.6 51.1 0 1 0 636.4 407.8A48.6 51.1 0 1 0 636.4 305.6Z"/><path d="M263.5 548.2H321.5L364.2 666.2L406.8 548.2H463.8L387.5 737H339Z"/><path fill-rule="evenodd" d="M611.5 522.5H661.5L740.5 711.5H686.2L671.2 677.8H600L585.5 711.5H531.8ZM635.5 585.3L614.8 637.7H656.2Z"/></g></svg>`;

export const cssCarregamento = `
.kl-carregando {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E") 0 0 / 200px 200px, #0f0f0f;
  transition: opacity 0.4s ease, visibility 0.4s ease;
  animation: kl-sumir 0.4s ease 10s forwards;
}
.kl-carregando.kl-saindo {
  opacity: 0;
  visibility: hidden;
}
.kl-carregando-marca {
  position: relative;
  width: 88px;
  height: 88px;
  display: grid;
  place-items: center;
}
.kl-carregando-icone {
  width: 40px;
  height: auto;
}
.kl-carregando-anel {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: kl-girar 1s linear infinite;
}
.kl-carregando-anel circle {
  fill: none;
  stroke-width: 3;
}
.kl-carregando-trilho {
  stroke: #2b2b2b;
}
.kl-carregando-arco {
  stroke: #bf212f;
  stroke-linecap: round;
  stroke-dasharray: 64 225;
}
.kl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
@keyframes kl-girar {
  to {
    transform: rotate(360deg);
  }
}
@keyframes kl-sumir {
  to {
    opacity: 0;
    visibility: hidden;
  }
}
@media (prefers-reduced-motion: reduce) {
  .kl-carregando,
  .kl-carregando-anel {
    transition: none;
    animation: none;
  }
}
`;

// Conteudo da tela (icone, anel e texto para leitores de tela).
export const marcaCarregamento = `
<div class="kl-carregando-marca">
  <svg class="kl-carregando-anel" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <circle class="kl-carregando-trilho" cx="50" cy="50" r="46" />
    <circle class="kl-carregando-arco" cx="50" cy="50" r="46" />
  </svg>
  ${icone}
</div>
<span class="kl-sr">Carregando</span>
`;

// Versao completa para paginas em HTML puro (propostas).
export const htmlCarregamento = `
<style>${cssCarregamento}</style>
<div id="kl-carregando" class="kl-carregando" role="status">${marcaCarregamento}</div>
<noscript><style>#kl-carregando{display:none}</style></noscript>
<script>
(function () {
  var tela = document.getElementById("kl-carregando");
  if (!tela) return;
  function sair() {
    tela.classList.add("kl-saindo");
    setTimeout(function () { tela.remove(); }, 450);
  }
  if (document.readyState === "complete") sair();
  else window.addEventListener("load", sair, { once: true });
})();
</script>
`;

// Insere a tela logo depois da abertura do <body> do HTML recebido.
export function comCarregamento(html: string) {
  return html.replace(/<body[^>]*>/i, (abertura) => abertura + htmlCarregamento);
}
