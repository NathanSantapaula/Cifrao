/* A luz acompanha a mão (02/01/2027, pedido do Nathan): inclinou o celular, a luz da tela muda de lado, as sombras correm para o lado oposto e os ícones pequenos andam
   um nada dentro do círculo deles. **Nenhuma figura, objeto, foto ou cartão sai do lugar**: a versão em que eles andavam foi recusada ("não é para eles se mexerem").
   Um sensor só para o app inteiro; os cartões de banco e o Prisma leem daqui também (basGiroCartoes, prsInclina). Lugar novo: uma linha numa das listas.
   Nada escreve estilo a cada quadro: cada peça tem animações paradas, somadas ao que ela já faz, e só o relógio delas anda (o iPhone sente a diferença) */
// [seletor, px de lado, px de altura, parte (::before ou ::after)]. A luz vai para o lado inclinado; a sombra, para o outro (negativo)
const INC_CAMADAS = [
  ['.bas-vivo > b', 110, 46], // o clarão do topo colorido (.bas-vivo, app.js)
  ['.lz', 20, 11], ['.cif-tv-luz', 18, 9], ['.cx-aura', 26, 14], ['.pc-halo', 22, 12], ['.bas-iax-brilho', 34, 18], ['.bas-rl-luz', 22, 10], ['.bas-lan-luz', 16, 9], // halos atrás dos personagens e das cenas
  ['.ccr-brilho', 70, 40], ['.ccr-risco canvas', 34, 0], // o brilho do cartão grande; o cartão fica parado
  ['.pln .fig', -9, 2, '::before'], ['.sqc-cif', -12, 2, '::after'], ['.pc-chao', -14, 2], // sombras no chão
  ['.bas-fr-b', 3, 2], ['.bas-ev-pts', -4, -3], ['.apz-ceu .est', -7, -4], // desenhos da frase, pontos do Patrimônio e estrelas
  ['.wd-bo svg', 2, 1], ['.wd-moedas > *', 2, 1], ['.pp-cx-apps > i', 2, 1], // ícones pequenos
  ['.pp-ic svg', 1.5, 0], ['.bas-catic-i svg', 1.5, 0]
];
// os reflexos (classes em base.css). Cada um usa só ::before e ::after que estejam livres: a peça que já desenha algo ali fica como está
const INC_FIO = '#view .card, #view .wd, .pp-az, .ppgp, .pln, .pln .cai, .ind, #tabbar, .bas-iax-f, .bas-iax-ch, .bas-gt-c, .bas-sn2-arte.hero, .bas-sn2-t, .bas-sn2-nv, .bas-sdn-t, .sqc-ceu, .asn-pd, .asn-vej, .asn-ms .cp, .asn-pal .fala, .cx-op, .aju-nt, .pc-palco, .bas-pj-i, .cif-tc-k, .chega-c, .bas-iax-pl'; // fio de luz na borda: acende no canto do lado inclinado
const INC_GUME = '.bas-gt-folha, .bas[data-aba="inicio"] .bas-secs, .bas-gp-f'; // a curva do alto das folhas
const INC_VARRE = '.btn.primary, .wd-ml, .sqc-bt, .ind .go, .pln .ok, .pln .cai .ok, .bas-dp-bt, .ofr-ok, .tst-ok, .onb-cta, .bvm-ok, .bas-cta, .asn-pal a.vd, .aju-nt .w, .bas-cf-modo, .bas-cr-in, .bas-onde-t > i, .bas-dp-b > i, .bas-sn2-hb > i, .bas-sn2-pb > i, .wd-bat > i.on, .bas-pf-foto > .av'; // reflexo de vidro que atravessa: botões, cartões de banco, barras e a foto
const INC_BOLA = '.wd-bo > i, .wd-globo, .bas-catic-i, .bas-ren-ic, .wd .d-sel, .fam-mais, .bas-iax-voz, .bas-ev-p, .cx-op-ic'; // o que é redondo: o ponto de luz anda por cima
const INC_MAX = 18; // graus de inclinação que levam ao fim do caminho
const INC = { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, g: null, raf: 0, t: 0, leu: 0, dedo: false, L: new Map(), fila: [], io: null };

// para que lado o celular pende, pela gravidade: [lado, frente] em graus. beta e gamma crus dão um salto quando ele fica em pé
function incAngulo(b, g) { const r = Math.PI / 180, x = Math.cos(b * r) * Math.sin(g * r); return [Math.asin(Math.max(-1, Math.min(1, x))) / r, Math.atan2(Math.sin(b * r), Math.cos(b * r) * Math.cos(g * r)) / r]; }
// a primeira posição é o repouso, que vai atrás do jeito de a pessoa segurar. Devolve o quanto ela inclinou a partir dele, de -1 a 1
function incMede(G, b, g) { const [l, f] = incAngulo(b, g), lim = (v) => Math.max(-1, Math.min(1, v / INC_MAX)); if (!G.r) G.r = [l, f]; const dl = l - G.r[0], df = ((f - G.r[1] + 540) % 360) - 180; G.r[0] += Math.max(-INC_MAX, Math.min(INC_MAX, dl)) * .01; G.r[1] += Math.max(-INC_MAX, Math.min(INC_MAX, df)) * .01; return [lim(dl), lim(df)]; }

const incQuer = () => !(S.profile && S.profile.prefs && S.profile.prefs.cf && S.profile.prefs.cf.giro === false) && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const incFaz = (el, a, b, parte) => { const n = el.animate([].concat(a, b), { duration: 1000, fill: 'both', composite: a[0] && a[0].backgroundPosition ? 'replace' : 'add', pseudoElement: parte || null }); n.pause(); n.currentTime = 500; return n; };
const incPoe = (el, [, x, y, parte]) => ({ v: false, X: [incFaz(el, { translate: `${-x}px 0` }, { translate: `${x}px 0` }, parte)], Y: y ? [incFaz(el, { translate: `0 ${-y}px` }, { translate: `0 ${y}px` }, parte)] : [] });
const INC_LV = new WeakMap(), incLe = (el) => { const u = (p) => /^(none|normal)$/.test(getComputedStyle(el, p).content); INC_LV.set(el, { '::before': u('::before'), '::after': u('::after'), r: parseFloat(getComputedStyle(el).borderTopLeftRadius), w: el.offsetWidth }); }; // lido de todas antes de escrever em qualquer uma: alternar refaz o estilo da página a cada peça
const incLivre = (el, p) => INC_LV.get(el)[p]; // a peça que já desenha algo ali fica como está
const incNada = { v: false, X: [], Y: [] }, incO = (v) => v.map((n) => ({ opacity: n }));
const incDois = (classe) => (el) => { if (!incLivre(el, '::before') || !incLivre(el, '::after')) return { ...incNada }; el.classList.add(classe); return { v: false, X: [incFaz(el, incO([1, .22, 0]), [], '::before'), incFaz(el, incO([0, .22, 1]), [], '::after')], Y: [] }; };
const incUm = (classe, faz) => (el) => { const p = incLivre(el, '::after') ? '::after' : incLivre(el, '::before') ? '::before' : ''; if (!p) return { ...incNada }; el.classList.add(classe, p === '::after' ? 'inc-a' : 'inc-b'); if (INC_LV.get(el).w <= 76) el.classList.add('inc-mini'); return { v: false, ...faz(el, p) }; };
const incBola = incUm('inc-bola', (el, p) => ({ X: [incFaz(el, { translate: '-20% 0' }, { translate: '20% 0' }, p)], Y: [incFaz(el, { translate: '0 -14%' }, { translate: '0 14%' }, p)] }));
// parado, o reflexo descansa no terço da esquerda; inclinando, sai por um lado ou atravessa até o outro
const incVarre = incUm('inc-varre', (el, p) => ({ X: [incFaz(el, ['88%', '64%', '12%'].map((v) => ({ backgroundPosition: `${v} 0` })), [], p)], Y: [] }));
const INC_FAZ = { fio: incDois('inc-fio'), varre: incVarre, bola: incBola };
/* o resto do app: toda superfície que não está nas listas é reconhecida pela forma, então tela nova já nasce com a luz. Devolve o tipo de reflexo, ou '' para deixar como está.
   d = { w, h, r (raio do canto), fundo (tem cor), cheio (quase opaco), corta (o pai corta), botao } */
function incTipo(d) {
  if (!d.fundo || d.w < 26 || d.h < 4) return '';
  if (d.h <= 14) return d.w >= 30 && d.r >= 2 && d.corta ? 'varre' : ''; // barra de progresso
  if (d.r < 7 || d.h < 24) return '';
  if (Math.abs(d.w - d.h) <= 3 && d.w <= 76) return d.r >= d.w / 2 - 2 ? 'bola' : d.w >= 28 ? 'varre' : ''; // ícone redondo ou em plaquinha
  if (d.h <= 68 && d.botao && d.cheio) return 'varre'; // botão
  return d.w >= 70 && d.h >= 32 ? 'fio' : ''; // cartão, campo, pílula de vidro
}
const INC_FORA = '#toast, svg, .cifrao, .bas-vivo, .abc, .bas-ia-fab, .avc, [data-glass-ready], [data-glass-tema], .bas-cf-sw, .wg-sw, .bas-fr-b, .bas-mxw, .ccr-pn, .bas-wr, .ofr-pc'; // lentes de vidro, medalhas e cenas já têm a própria luz
const INC_VISTO = new WeakSet();
function incResto() {
  if (document.body.dataset.ui === 'completo') return 0; let n = 0;
  for (const el of document.body.querySelectorAll('button, a, label, form, section, article, div, span, i, li, ul, em, b, p')) {
    if (INC_VISTO.has(el)) continue; if (n++ > 28) return 1; INC_VISTO.add(el); if (INC.L.has(el) || el.closest(INC_FORA)) continue; // em fatias: ler o estilo de todas de uma vez travaria um quadro
    const c = getComputedStyle(el), cor = c.backgroundColor.match(/[\d.]+/g) || [], a = cor.length > 3 ? +cor[3] : 1, img = c.backgroundImage !== 'none'; if (!(a > .03 || img)) continue;
    const w = el.offsetWidth, h = el.offsetHeight, r = parseFloat(c.borderTopLeftRadius) * (/%/.test(c.borderTopLeftRadius) ? w / 100 : 1), k = incTipo({ w, h, r, fundo: true, cheio: a > .55 || img, corta: getComputedStyle(el.parentNode).overflowX !== 'visible', botao: !!el.closest('button, a, label') }); if (!k) continue;
    if (c.position === 'static' && [...el.querySelectorAll('*')].some((f) => f.offsetParent && !el.contains(f.offsetParent))) continue; // tem peça presa a alguém de fora: virar referência tiraria ela do lugar
    incLe(el); INC.fila.push([el, INC_FAZ[k]]); INC.L.set(el, null);
  }
  return 0;
}
// acha as peças da tela de agora; quem saiu da página é esquecido. Só roda com o celular se mexendo
function incAcha() {
  if (!INC.io) INC.io = new IntersectionObserver((L) => L.forEach((e) => { const o = INC.L.get(e.target); if (o) { o.v = e.isIntersecting; incLeva(o); } }));
  INC.L.forEach((_, el) => { if (!el.isConnected) { INC.io.unobserve(el); INC.L.delete(el); } });
  const novo = (sel, faz, le) => document.querySelectorAll(sel).forEach((el) => { if (INC.L.has(el)) return; INC.L.set(el, null); if (le) incLe(el); INC.fila.push([el, faz]); });
  INC_CAMADAS.forEach((c) => novo(c[0], (el) => incPoe(el, c))); novo(INC_BOLA, incBola, 1); novo(INC_VARRE, incVarre, 1); novo(INC_GUME, (el) => (INC_LV.get(el).r > 8 ? incDois('inc-gume')(el) : { ...incNada }), 1); /* folha sem curva não tem onde a luz pegar */ novo(INC_FIO, INC_FAZ.fio, 1);
  if (incResto()) return 1; // ainda lendo: aplicar aos pedaços rearranjaria a página a cada vez
  INC.fila.forEach(([el, faz]) => { if (!el.isConnected) return; INC.L.set(el, faz(el)); INC.io.observe(el); }); INC.fila = []; return 0;
}
const incT = (v) => 500 + 500 * Math.max(-1, Math.min(1, v));
const incLeva = (o) => { if (!o || !o.v) return; o.X.forEach((n) => { n.currentTime = incT(INC.x); }); o.Y.forEach((n) => { n.currentTime = incT(INC.y); }); };
function incAnda(t) {
  INC.raf = 0; if (document.hidden) return; const dt = Math.min(.034, (t - INC.t) / 1000 || .016); INC.t = t;
  for (const [p, v, a] of [['x', 'vx', 'ax'], ['y', 'vy', 'ay']]) { INC[v] += ((INC[a] - INC[p]) * 70 - INC[v] * 13) * dt; INC[p] += INC[v] * dt; } // mola: passa um nada do ponto e assenta
  if (t - INC.leu > (INC.mais ? 60 : 500)) { INC.leu = t; INC.mais = incAcha(); }
  INC.q = !INC.q; if (INC.q || INC.L.size < 16) // com muita peça na tela, a luz anda em metade dos quadros: ninguém vê, e o celular agradece
  INC.L.forEach(incLeva);
  if (typeof basGiroCartoes === 'function') basGiroCartoes(INC.x, INC.y); if (typeof prsInclina === 'function' && Math.abs(INC.x) + Math.abs(INC.y) > .1) prsInclina(INC.x / 2, INC.y / 2);
  if (Math.abs(INC.ax - INC.x) + Math.abs(INC.ay - INC.y) + (Math.abs(INC.vx) + Math.abs(INC.vy)) * .1 > .004) INC.raf = requestAnimationFrame(incAnda);
}
function incVai(x, y) { if (Math.abs(x - INC.ax) + Math.abs(y - INC.ay) < .012) return; INC.ax = x; INC.ay = y; document.documentElement.classList.add('inc-on'); if (!INC.raf) INC.raf = requestAnimationFrame(incAnda); } // tremida da mão não acorda ninguém

/* o iPhone só libera o sensor depois de um toque. No app das lojas a resposta vem sem pergunta (WebViewDelegationHandler); no site aparece um aviso do celular,
   então só ao tocar no que já se mexe (cartão, medalha), uma vez por visita, e nunca mais depois de um "não" (volta pela chave em Acessibilidade) */
const incApp = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
function incPede() { const D = window.DeviceOrientationEvent; if (!D || typeof D.requestPermission !== 'function') return; INC.pediu = true; D.requestPermission().then((r) => { try { localStorage.setItem('fp:giro', r === 'denied' ? '0' : '1'); } catch (e) { /* sem armazenamento */ } }).catch(() => { INC.pediu = false; }); }
if (typeof window !== 'undefined' && window.KeyframeEffect && 'composite' in KeyframeEffect.prototype) {
  addEventListener('deviceorientation', (e) => {
    if (e.gamma == null || e.beta == null || document.hidden) return; if (INC.dedo || window.soCena || performance.now() < (window.calmaVidro || 0)) return; // gesto, abertura ou entrada de tela: a vez é deles
    if (!incQuer()) { incVai(0, 0); return; } const [x, y] = incMede(INC.g || (INC.g = {}), e.beta, e.gamma); incVai(x, y);
  }, { passive: true });
  addEventListener('pointerdown', () => { INC.dedo = true; }, { passive: true, capture: true }); ['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => { INC.dedo = false; }, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { INC.g = null; }); // voltou ao app: a mão pode estar noutra posição
  document.addEventListener('pointerup', (e) => { if (INC.pediu || !incQuer() || !e.target.closest) return; let nao = false; try { nao = localStorage.getItem('fp:giro') === '0'; } catch (x) { /* sem armazenamento */ } if (incApp() || (!nao && e.target.closest('.bas-cc-c, [data-ccr-palco], .bas-ct2-bar, .bas-membro, .bas-mx'))) incPede(); });
}
if (typeof module !== 'undefined') module.exports = { INC_CAMADAS, INC_FIO, INC_GUME, INC_VARRE, INC_BOLA, incTipo, incAngulo, incMede };
