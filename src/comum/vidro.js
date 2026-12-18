// Vidro (vidro.css): passa o reflexo leve por cada peça conforme a tela rola (--r: 130 no alto da tela, -30 embaixo).
(function () {
  const SEL = '.card, .stat, .kpi, .popover, .sheet, dialog, .toast, .sa-c, .sa-lk, .sa-seg, .bas-catic-i, .bas-ap3-seta, .bas-ult-ic, .bas-gp-x, .bas-ini, .ent-st, .bas-ap3-gr, .btn:not(.primary), .seg, .chip, .np-chip, .bas-gp-f, .bas-pop-f, .bas-pp-f, .bas-gp-as button, .bas-gp-ic, .bas-ap3-ch > span, .bas-ap3-anos, .bas-ct-lupa, .bas-gt-folha .bas-pg-per .bas-circ, .bas-gt-folha .bas-pg-per .bas-inv-pl';
  const parado = matchMedia('(prefers-reduced-motion: reduce)');

  // o reflexo desliza até a posição nova (mola leve) em vez de pular: no Início a página encaixa sozinha em degraus
  const atual = new WeakMap(); let vivos = [];
  function reflexo() {
    const h = innerHeight; vivos = [];
    for (const el of document.querySelectorAll(SEL)) {
      const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > h) continue;
      const alvo = 130 - ((r.top + r.height / 2) / h) * 160;
      if (!atual.has(el)) { atual.set(el, alvo); el.style.setProperty('--r', alvo.toFixed(1)); }
      vivos.push([el, alvo]);
    }
    return anda();
  }
  function anda() {
    let falta = false;
    for (const [el, alvo] of vivos) {
      const v = atual.get(el), n = Math.abs(alvo - v) < .3 ? alvo : v + (alvo - v) * .12;
      if (n !== v) { atual.set(el, n); el.style.setProperty('--r', n.toFixed(1)); } if (n !== alvo) falta = true;
    }
    return falta;
  }

  let pend = false, mola = false;
  const passo = () => { if (anda()) requestAnimationFrame(passo); else mola = false; };
  const quadro = () => { pend = false; if (parado.matches) return; if (reflexo() && !mola) { mola = true; requestAnimationFrame(passo); } };
  const pede = () => { if (!pend) { pend = true; requestAnimationFrame(quadro); } };
  addEventListener('scroll', pede, { passive: true, capture: true }); // capture: pega a rolagem de qualquer caixa da tela
  addEventListener('resize', pede);
  addEventListener('DOMContentLoaded', () => { new MutationObserver(pede).observe(document.body, { childList: true, subtree: true }); pede(); });
})();
