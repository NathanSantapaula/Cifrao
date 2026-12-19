// Vidro (vidro.css): passa o reflexo leve por cada peça conforme a tela rola (--r: 130 no alto da tela, -30 embaixo).
(function () {
  const SEL = '.cot-or, .org-p, .fam-fsel-t, .bas-ctw-tx em, .bas-ph-d b, .bas-ph-ir, .bas-ph-c, .bas-dp-tag, .bas-qa-o > span, .bas-qa-t em, .bas-mais, .bas-addw, .obj-ic, .bas-ev-pct, .bas-mvp-b, .card, .stat, .kpi, .popover, .sheet, dialog, .toast, .sa-c, .sa-lk, .sa-seg, .bas-catic-i, .bas-ap3-seta, .bas-ult-ic, .bas-gp-x, .bas-ini, .ent-st, .bas-ap3-gr, .btn:not(.primary), .seg, .chip, .np-chip, .bas-gp-f, .bas-pop-f, .bas-pp-f, .bas-gp-as button, .bas-gp-ic, .bas-ap3-ch > span, .bas-ap3-anos, .bas-ct-lupa, .bas-gt-folha .bas-pg-per .bas-circ, .bas-gt-folha .bas-pg-per .bas-inv-pl';
  const parado = matchMedia('(prefers-reduced-motion: reduce)');

  // onde o navegador liga a animação à rolagem (vidro.css, animation-timeline: view()), ele mesmo faz, sem atraso
  if (window.CSS && CSS.supports('animation-timeline: view()')) return;
  function reflexo() {
    const h = innerHeight;
    for (const el of document.querySelectorAll(SEL)) {
      const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > h) continue;
      el.style.setProperty('--r', (130 - ((r.top + r.height / 2) / h) * 160).toFixed(1));
    }
  }
  let pend = false;
  const quadro = () => { pend = false; if (!parado.matches) reflexo(); };
  const pede = () => { if (!pend) { pend = true; requestAnimationFrame(quadro); } };
  addEventListener('scroll', pede, { passive: true, capture: true }); // capture: pega a rolagem de qualquer caixa da tela
  addEventListener('resize', pede);
  addEventListener('DOMContentLoaded', () => { new MutationObserver(pede).observe(document.body, { childList: true, subtree: true }); pede(); });
})();
