// Vidro (vidro.css): passa o reflexo leve por cada peça conforme a tela rola (--r: 130 no alto da tela, -30 embaixo).
(function () {
  const SEL = '.cot-or, .org-p, .fam-fsel-t, .bas-ctw-tx em, .bas-ph-d b, .bas-ph-ir, .bas-ph-c, .bas-dp-tag, .bas-qa-o > span, .bas-qa-t em, .bas-mais, .bas-addw, .obj-ic, .bas-ev-pct, .bas-mvp-b, .card, .stat, .kpi, .popover, .sheet, dialog, .toast, .sa-c, .sa-lk, .sa-seg, .bas-catic-i, .bas-ap3-seta, .bas-ult-ic, .bas-gp-x, .bas-ini, .ent-st, .bas-ap3-gr, .btn:not(.primary), .seg, .chip, .np-chip, .bas-gp-f, .bas-pop-f, .bas-pp-f, .bas-gp-as button, .bas-gp-ic, .bas-ap3-ch > span, .bas-ap3-anos, .bas-ct-lupa, .bas-gt-folha .bas-pg-per .bas-circ, .bas-gt-folha .bas-pg-per .bas-inv-pl';
  const parado = matchMedia('(prefers-reduced-motion: reduce)');

  // Liquid Glass (liquid-glass.js), como a Apple: só nos controles (botões redondos, Cancelar/Voltar, pílula de ícones e a escolha dos seletores).
  // Todo o resto fica no vidro do CSS;
  // sem WebGL2, ou até o primeiro quadro, o botão também fica no vidro do CSS.
  // pílulas do topo colorido (variação, limite do mês); a da tela do ativo é refeita a cada movimento do dedo no gráfico: fica no CSS
  const TOPO = ':is(.bas-gt-bg, .bas-noite) :is(.bas-ev-pct, .bas-gt-chip, .bas-var-p):not([data-at] *)';
  // os balões e os cartões do Cifrão na conversa: o mesmo vidro dos botões, com a luz colorida nos lados (escolha.css)
  const FALA = '.bas-iax-log > .ia-m.ia:not(.ia-pensa), .bas-iax-log > .vv';
  // o globo: ano, olho e os botões de entrar e de ver o planeta (vidro.css, fim)
  const GLOBO = '.ab :is(.ab-zoom, .ab-vivo, .ab-ano, .ab-olho, .ab-entrar, .ab-capa-entrar, .ab-capa-ver)';
  const BOTAO = FALA + ', .ab-ano, .ab-zoom, .ab-vivo, button, a, label, [role="button"], [data-act], .bas-eu-m .eu-f.vd, .fam-mini-add > .fam-av, .bas-pf-pen, .bas-iax-pl, .bas-rl-knob, ' + TOPO;
  // no computador: os botões do cartão do patrimônio e do assistente, e o principal do título; na página clara, os outros ficam no vidro do CSS (a lente saía cinza)
  const SAAS = '.hero-card .hc-acts button, .sx-ia-s button, #view .page-h .btn.primary';
  const PILULA = SAAS + ', ' + GLOBO + ', .bas-iax-mod, .bas-addw, .bas-voltar, .bas-av3-volta, .bas-iax-pl, .bas-rl-knob, ' + TOPO;
  // seletores cuja escolha viaja como lente (o de Tema, .bas-ap-seg, já tem a sua peça que desliza)
  const ABAS = '.seg:not(.bas-filt .seg), .per-seg, .bas-rl-seg, .bas-at-seg, .bas-gf-seg, .bas-rs-seg';
  // redondos que têm desenho próprio: aba da barra (tem a sua lente, basLenteLigar), o Cifrão, as bolas de arrastar do envio, tirar widget (balança) e amostras de cor
  const FORA = '.bh-b, #topo :is(.topo-m, .topo-eu), .topo-ic button, .sa-fab, .sx-ia-f button, .bas-cf-sw, .wg-sw, .bas-aba, .bas-tabs button, .bas-ia-fab, .bas-lan-bt, .bas-desl-b, .bas-ed-x, .bas-ed-t, [data-act="bas-cor"], [data-act="tema-cor"], [data-act="fam-cor"], .ccr-cores > *';
  function redondo(el) {
    const l = el.offsetWidth, a = el.offsetHeight;
    if (el.matches(PILULA)) return l > 0;
    if (el.closest('.bas-iax-pl') || el.closest(ABAS)) return false;
    if (l < 26 || l > 72 || Math.abs(l - a) > 2 || el.matches(FORA) || el.querySelector('img, .inst-ic, canvas:not([data-glass])')) return false;
    const c = getComputedStyle(el), raio = parseFloat(c.borderTopLeftRadius) * (/%/.test(c.borderTopLeftRadius) ? l / 100 : 1);
    if (raio < l / 2 - 1) return false;
    const fundo = (c.backgroundColor.match(/[\d.]+(?=\)$)/) || [1])[0];
    return c.backgroundImage !== 'none' || !/^rgba|\/ /.test(c.backgroundColor) || +fundo > 0;
  }
  // cor própria (saturada e quase opaca): o vidro é tingido nela
  function corViva(c) {
    const n = (c.match(/[\d.]+/g) || []).map(Number); if (n.length < 3) return '';
    const k = c.startsWith('color(') ? 255 : 1, [r, g, b] = n.map((v) => v * k), a = n[3] === undefined ? 1 : n[3];
    return a >= 0.5 && Math.max(r, g, b) - Math.min(r, g, b) > 60 ? c : '';
  }
  function opcoes(el) {
    // restHeight: a borda entorta como a de um botão, em qualquer altura de balão; o fundo é só a luz da tela, então a cópia sai barata
    if (el.matches(FALA)) { if (!el.offsetWidth) return null; const cl = getComputedStyle(document.body).colorScheme === 'light' || document.documentElement.dataset.theme === 'light'; el.style.setProperty('--glass-tint', cl ? '#fff' : getComputedStyle(el).outlineColor); /* atrás do olhinho há o azul do topo; aqui há preto ou branco: a borda leva a cor do tema (outline-color em escolha.css) */ return { tint: cl ? 0.75 : 0.22, backdrop: '.bas-iax', except: '.bas-iax > :not(.bas-iax-brilho):not(.bas-iax-log), .bas-iax-log > *', /* só a luz: o Cifrão aparece de verdade, pelo canto aberto (escolha.css) */ optics: { mirror: 0 } /* o mesmo vidro do olhinho do Início (pedido do Nathan) */, restHeight: 44, swell: false, pull: false, parado: true }; }
    if (!redondo(el)) return null;
    // no globo, só o céu fica atrás (o planeta se mexe sem parar): a borda leva a cor do tema, que vem em outline-color, e o miolo é aberto
    if (el.matches(GLOBO)) { const cl = document.documentElement.dataset.theme === 'light', azul = el.matches('.ab-entrar, .ab-capa-entrar'); el.style.setProperty('--glass-tint', cl && !azul ? '#fff' : getComputedStyle(el).outlineColor); return { tint: azul ? 0.9 : cl ? 0.75 : 0.4, backdrop: '.ab', except: '.ab > *', optics: { mirror: 0 }, restHeight: 44, swell: false, pull: false, parado: true }; }
    // botão cheio (o de voz do assistente): a cor de destaque também pode vir no fim de um degradê
    const c = getComputedStyle(el), cor = el.matches('.bas-pf-pen') ? c.backgroundColor : corViva(c.backgroundColor) || corViva((c.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g) || []).pop() || '');
    // o + da família no tema claro: metade no azul, metade na folha branca, com o ícone branco; o tom do meio deixa o ícone legível nos dois
    const emenda = el.matches(':root[data-theme="light"] .fam-topo .fam-av');
    if (cor || emenda) el.style.setProperty('--glass-tint', cor || '#6f76a0');
    // ícone escuro = fundo claro: vidro mais branco, senão a lente fica cinza na página clara
    const icone = (c.color.match(/[\d.]+/g) || []).slice(0, 3), escuro = icone.every((v) => +v < 110);
    // página clara fora do topo colorido (ícone na cor de destaque sobre o cartão branco): vidro branco também, senão vira uma bolha cinza apagada
    // ícone branco = tela escura mesmo no tema claro (avisos): em vidro branco ele sumia
    const claro = !icone.every((v) => +v > 230) && !el.closest('.bas-gt-bg, .bas-noite, #topo') && (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || []).slice(0, 3).every((v) => +v > 200);
    // backdrop: no topo azul, só ele fica atrás do botão (não precisa copiar a página inteira); mirror 0: sem refletir os vizinhos; except: o Cifrão se mexe sem parar, a cópia dele no vidro ficaria sempre atrasada; e o gráfico do patrimônio atrapalhava ler a pílula em cima dele
    return { tint: emenda ? 0.6 : cor ? (el.matches('.bas-pf-pen') ? 0.7 : 0.92) : escuro || claro ? 0.75 : el.closest('.bas-gt-bg, .bas-noite, #topo, .hero-card, .sx-ia, .bas-iax-h') ? 0.04 : 0.14, /* no topo colorido, quase sem tinta: a de sempre é cinza e apagava o azul */ backdrop: '.bas-gt-bg, .bas-noite, #topo' + (el.closest('.bas-iax-h') ? ', .bas-iax' : ''), /* assistente: a tela é presa (fixed) e a cópia a partir do <body> não a encontrava, saía preta */ optics: { mirror: 0 }, except: el.closest('#topo') ? '#topo > *' : el.closest('.bas-iax-h') ? '.bas-iax > :not(.bas-iax-brilho)' : el.closest('.bas-topo, .bas-nav') ? '.bas-noite > *, .bas-gt-bg > *' /* só o azul fica atrás destes: a cópia nem percorre o resto do topo */ : '.bas-fr-cif, .bas-cif-solto, .cifrao, .bas-ev-g, ' + (el.closest('#app') ? 'body > :not(#app)' : '.bas-ia-fab') /* a barra de abas, a bolinha e os avisos passam na frente do botão, não atrás: com a página rolando, a cópia deles ficava presa dentro do vidro */ };
  }
  // com WebGL2 os interruptores são de vidro (chave.ts): o desenho do CSS some já, e não só quando o vidro fica pronto; senão ele piscava a cada tela refeita (a troca de tema)
  try { if (window.LiquidGlass && document.createElement('canvas').getContext('webgl2')) document.documentElement.classList.add('lg-chave'); } catch (e) { /* sem WebGL2: fica o CSS */ }
  window.calmaVidro = Math.max(window.calmaVidro || 0, performance.now() + 2500); // montar o motor na hora em que o app abre fazia a abertura engasgar (abertura-cifrao.js)
  if (window.LiquidGlass) addEventListener('DOMContentLoaded', () => LiquidGlass.iniciar(BOTAO, opcoes, ABAS, '.bas-cf-sw, .wg-sw, .bas-cf-modo .bas-cf-ceu'));

  // O Cifrão espia por trás do canto do balão: naquele balão a lente se abre no canto e ele aparece como é, sem distorção (pedido do Nathan)
  let atras = null;
  setInterval(() => {
    const av = document.querySelector('.bas-iax-av'); if (!av || document.hidden || (window.calmaVidro || 0) > performance.now()) return;
    const a = av.getBoundingClientRect(), b = [...document.querySelectorAll('.bas-iax-log > .ia-m.ia[data-glass-ready]')].find((x) => { const r = x.getBoundingClientRect(); return a.width && r.top < a.bottom && r.bottom > a.top && r.top > a.top; }) || null;
      if (b !== atras) { if (atras) atras.removeAttribute('data-cif'); atras = b; if (b) b.setAttribute('data-cif', ''); }
  }, 264);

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
