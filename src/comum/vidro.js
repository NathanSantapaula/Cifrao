// Vidro (vidro.css): passa o reflexo leve por cada peça conforme a tela rola (--r: 130 no alto da tela, -30 embaixo).
(function () {
  const SEL = '.cot-or, .org-p, .fam-fsel-t, .bas-ctw-tx em, .bas-ph-d b, .bas-ph-ir, .bas-ph-c, .bas-dp-tag, .bas-qa-o > span, .bas-qa-t em, .bas-mais, .bas-addw, .obj-ic, .bas-ev-pct, .bas-mvp-b, .card, .stat, .kpi, .popover, .sheet, dialog, .toast, .sa-c, .sa-lk, .sa-seg, .bas-catic-i, .bas-ap3-seta, .bas-ult-ic, .bas-gp-x, .bas-ini, .ent-st, .bas-ap3-gr, .btn:not(.primary), .seg, .chip, .np-chip, .bas-gp-f, .bas-pop-f, .bas-pp-f, .bas-gp-as button, .bas-gp-ic, .bas-ap3-ch > span, .bas-ap3-anos, .bas-ct-lupa, .bas-gt-folha .bas-pg-per .bas-circ, .bas-gt-folha .bas-pg-per .bas-inv-pl';
  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  // Liquid Glass (liquid-glass.js): tudo que tem vidro no CSS (regras com backdrop-filter) vira a lente em WebGL;
  // sem WebGL2, ou até o primeiro quadro, fica o vidro do CSS
  function vidroSel() {
    const sels = [];
    const ler = (regras) => { for (const r of regras) {
      if (r.cssRules && !r.selectorText) { if (!(r.media && /reduce|contrast/.test(r.media.mediaText))) ler(r.cssRules); continue; }
      if (r.selectorText && /blur|var\(/.test(r.style.getPropertyValue('backdrop-filter')) && !/::|\[data-glass/.test(r.selectorText)) sels.push(r.selectorText.replace(/^:root(:root)*\s+body\s+/, ''));
    } };
    for (const f of document.styleSheets) { try { ler(f.cssRules); } catch (e) {} }
    return sels.join(', ');
  }
  const SEM_FILHOS = /^(INPUT|SELECT|TEXTAREA|IMG|svg|CANVAS|VIDEO|HR|BR)$/;
  // cor com saturação e quase opaca (não os cinzas do vidro): devolve a própria cor
  function corViva(c) {
    const n = (c.match(/[\d.]+/g) || []).map(Number);
    if (n.length < 3) return '';
    const k = c.startsWith('color(') ? 255 : 1, [r, g, b] = n.map((v) => v * k), a = n[3] === undefined ? 1 : n[3];
    return a >= 0.5 && Math.max(r, g, b) - Math.min(r, g, b) > 60 ? c : '';
  }
  // Como a Apple: o Liquid Glass é da camada que flutua sobre o conteúdo (barra de abas, botões do topo e
  // flutuantes, folhas, menus, avisos, barras de ação). Cartões, listas e calendário são conteúdo: ficam no vidro do CSS.
  const PAINEIS = '.tabbar, .bas-gp-f, .bas-pop-f, .bas-pp-f, .bas-pg2-f, .bas-ef-shf, .popover, .sheet, dialog, .npop, .toast, #infotip, .pcal-tip, .bas-sel-bar, .bas-at-bar, .bas-ig-bar, .bas-salvar';
  const FOLHAS = '.bas-gp, .bas-pp, .bas-pop, .bas-ef-sh, .bas-pg2, .bas-wr, dialog, .modal';
  const FECHAR = '.bas-gp-x, .bas-pp-x, .bas-wr-x, .bas-voltar, .bas-av3-volta, [aria-label="Fechar"], [aria-label="Voltar"]';
  const recusados = new WeakSet();
  function flutua(el) {
    for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return e; }
    return null;
  }
  function opcoes(el) {
    if (recusados.has(el) || SEM_FILHOS.test(el.tagName)) return null;
    const painel = el.matches(PAINEIS), base = flutua(el);
    const r = el.getBoundingClientRect(), grande = r.width > 140 && r.height > 90;
    // dentro de uma folha, o que ela mostra é conteúdo: só a folha e o fechar/voltar ganham a lente
    const naFolha = !!base && (base.matches(FOLHAS) || !!base.closest(FOLHAS));
    if (!painel && (!base || grande || !el.matches('button, a, label, [data-act], [role="button"]') || (naFolha && !el.matches(FECHAR)))) { recusados.add(el); return null; }
      // preso à tela com a página rolando por baixo (barra de abas, topo): a cópia do fundo acompanha a rolagem
    if (el.matches('.tabbar') || (!!base && !naFolha)) el.setAttribute('data-glass-preso', '');
    // fundo de cor própria (botão principal, escolhido): o vidro é tingido na cor dele
    const cor = el.matches('.btn.primary, .bas-sn-bt.prim') ? 'var(--accent)' : corViva(getComputedStyle(el).backgroundColor);
    if (cor) { el.style.setProperty('--glass-tint', cor); return { tint: 0.8, }; }
    if (grande) return { tint: 0.06, blur: r.height > 300 ? 24 : 10, swell: false, pull: false };
    return { tint: 0.14, };
  }
  if (window.LiquidGlass) addEventListener('DOMContentLoaded', () => { const sel = vidroSel(); LiquidGlass.iniciar(sel ? sel + ', ' + PAINEIS : PAINEIS, opcoes); });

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
