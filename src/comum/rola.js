/* Números que rolam. Só o algarismo que mudou gira, como num tambor: o antigo sai, o novo entra, com o borrão da velocidade.
   - numRola(el, html): troca o conteúdo de `el` por `html` rolando os algarismos (arrastar no gráfico, simuladores).
   - numTroca(raiz, html): refaz um bloco inteiro e rola os valores dele.
   - numSync(): no fim de cada render(). Compara cada valor da tela com o que a pessoa viu nela por último e rola o que mudou,
     mesmo que ela tenha ido a outra tela no meio (anotou um gasto, voltou: o total desce).
   O sentido diz algo: o valor que cresce sobe e pousa macio; o que diminui cai e quica, como massinha. Um giro interrompido segue
   de onde está, com a velocidade que tem. O texto de verdade nunca sai do lugar (o leitor de tela e textContent leem o valor final):
   os algarismos que giram são enfeite por cima, e no fim o HTML volta a ser só o texto. */
const NR_NUM = /\d/;
const nrCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const nrValor = (t) => { const m = String(t).match(/([−-]?)[^\d−-]*([\d.]+)(?:,(\d+))?\s*(mil|mi|bi)?/); if (!m) return 0; const e = { mil: 1e3, mi: 1e6, bi: 1e9 }[m[4]] || 1; return (m[1] ? -1 : 1) * +(m[2].replace(/\./g, '') + '.' + (m[3] || 0)) * e; };
// a mola, calculada de uma vez: posição e velocidade a cada 1/60 s, até assentar
function nrMola(x, v, n, sobe, espera) {
  const k = sobe ? 250 : 300; const c = sobe ? 24.5 : 21; const h = 1 / 240; const X = []; const V = [];
  for (let i = 0; i < Math.round(espera / 16.7); i++) { X.push(x); V.push(0); }
  for (let q = 0; q < 90; q++) { X.push(x); V.push(v); for (let i = 0; i < 4; i++) { v += (k * (n - x) - c * v) * h; x += v * h; } if (Math.abs(n - x) < 0.004 && Math.abs(v) < 0.06) break; }
  X.push(n); V.push(0); return { X, V, t0: performance.now(), dur: (X.length - 1) * 16.7 };
}
// um quadro a cada `p`, sem perder o último (o navegador liga os pontos)
const nrPasso = (L, p) => { const n = Math.max(1, Math.ceil((L.length - 1) / p)); return Array.from({ length: n + 1 }, (_, i) => { const q = (i / n) * (L.length - 1); const a = Math.floor(q); const b = Math.min(L.length - 1, a + 1); return L[a] + (L[b] - L[a]) * (q - a); }); };
// onde o algarismo está agora: { x, v, g } (g: qual algarismo mora em cada posição do tambor)
function nrAgora(c) { if (!c.m) return { x: c.n, v: 0, g: c.g }; const q = Math.max(0, (performance.now() - c.m.t0) / 16.7); const i = Math.min(c.m.X.length - 1, Math.floor(q)); return { x: c.m.X[i], v: i === c.m.X.length - 1 ? 0 : c.m.V[i], g: c.g }; }
// põe a célula para girar até `d`
function nrGira(c, d, sobe, espera, cheio) {
  const a = nrAgora(c); const parado = Math.abs(a.v) < 0.5 && Math.abs(a.x - Math.round(a.x)) < 0.02; let n; const g = {};
  if (cheio) { n = 3; [3, 2, 1].forEach((q) => { g[n - q] = String((+d + 10 - q) % 10); }); a.x = 0; a.v = 0; g[0] = ''; }
  else { const b = Math.floor(a.x + 1e-3); g[b] = a.g[b] ?? ''; g[b + 1] = a.g[b + 1] ?? ''; n = parado ? Math.round(a.x) + (sobe ? 1 : -1) : sobe ? b + 1 : b; if (!parado && g[n] !== d && Math.abs(a.x - n) < 0.4) n += sobe ? 1 : -1; }
  g[n] = d; c.g = g; c.n = n; c.m = nrMola(a.x, a.v, n, sobe, parado ? espera : 0); c.d = d;
  c.el.setAttribute('data-gira', ''); const F = c.el._f || (c.el._f = []); F.forEach((f) => { f.an.forEach((q) => q.cancel()); f.an = []; });
  const { X, V, dur } = c.m; const op = { duration: dur, easing: 'linear', fill: 'both' }; const vel = nrPasso(V, 4).map((v) => Math.min(1, Math.abs(v) / 8)); const XX = nrPasso(X, 2); const nit = { opacity: vel.map((s) => (1 - 0.72 * s).toFixed(2)) }; const bor = { opacity: vel.map((s) => s.toFixed(2)) };
  const lo = Math.floor(Math.min(...X)); const hi = Math.ceil(Math.max(...X)); let q0 = 0;
  for (let j = lo; j <= hi; j++) { if (!g[j]) continue; const f = F[q0] || nrFace(c.el); q0++; f.p.forEach((e) => e.setAttribute('data-d', g[j]));
    // a face no tambor: longe do meio ela deita (achata), se afasta e apaga
    const tr = []; const ap = []; XX.forEach((x) => { const q = Math.max(-1, Math.min(1, x - j)); const r = q * 1.12; tr.push(`translateY(${(-Math.sin(r) * 0.78).toFixed(3)}em) scaleY(${Math.max(0.2, Math.cos(r)).toFixed(3)})`); ap.push(Math.max(0, 1 - Math.abs(q) ** 1.5).toFixed(3)); });
    f.an = [f.e.animate({ transform: tr, opacity: ap }, op), f.p[0].animate(nit, op), f.p[1].animate(bor, op)]; }
}
/* Pôr ou tirar elementos refaz o estilo da página inteira (~50 ms); trocar atributo e animar quase não custa. Por isso cada célula já nasce com
   duas faces (o algarismo que sai e o que entra) e elas são reaproveitadas a cada mês que passa sob o dedo */
function nrFace(el) { const e = document.createElement('nr-f'); e.setAttribute('aria-hidden', 'true'); const p = ['nr-d', 'nr-b'].map((t) => { const x = document.createElement(t); x.setAttribute('data-d', ''); e.append(x); return x; }); el.append(e); const f = { e, p, an: [] }; (el._f || (el._f = [])).push(f); return f; }
// os algarismos de `el` viram células; os que já giravam (`antes`) entregam posição e velocidade
function nrMonta(el, html, antes, tudo) {
  el.innerHTML = html; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const ns = []; while (w.nextNode()) ns.push(w.currentNode); const cel = []; const let0 = [];
  ns.forEach((no) => { const f = document.createDocumentFragment(); let t = ''; const solta = () => { if (t) { f.append(t); t = ''; } };
    for (const ch of no.data) { const num = NR_NUM.test(ch); if (!num && !(tudo && ch.trim())) { t += ch; continue; } solta(); const e = document.createElement('nr-c'); e.textContent = ch; f.append(e); let0.push(e); if (num) { nrFace(e); nrFace(e); } if (num) cel.push({ el: e, d: ch, n: 0, g: { 0: ch } }); }
    solta(); no.replaceWith(f); });
  const N = { html, txt: el.textContent, esq: html.replace(/\d/g, '0'), cel, letras: let0 }; el._nr = N; return N;
}
const nrVivo = (el) => { const N = el && el._nr; return N && N.cel[0] && N.cel[0].el.isConnected && el.contains(N.cel[0].el) && el.textContent === N.txt ? N : null; };
function nrFim(el) { const N = el._nr; if (!N) return; clearTimeout(N.t); const resta = Math.max(0, ...N.cel.map((c) => (c.m ? c.m.t0 + c.m.dur - performance.now() : 0)));
  N.t = setTimeout(() => { if (el._nr !== N) return; const vivo = nrVivo(el); el._nr = null; if (vivo) el.innerHTML = N.html; }, resta + (N.corre ? 900 : 60)); } // com o dedo no gráfico as células esperam o próximo mês
// de onde sair, quando o elemento antigo já foi trocado por outro: o que ele mostrava (ou por onde andava)
const nrDe = (el, txt) => { const N = el && el._nr; return N && N.txt === txt ? N.cel : [...String(txt)].filter((c) => NR_NUM.test(c)).map((d) => ({ d, n: 0, g: { 0: d } })); };
/* op.de: células de antes (nrDe) quando `el` é novo; op.txt: o texto de antes; op.espera: ms parado no valor antigo; op.cheio: entrada (todos giram) */
function numRola(el, html, op) {
  if (!el) return; op = op || {}; html = String(html); let N = nrVivo(el); const txt0 = op.txt != null ? op.txt : N ? N.txt : el.textContent;
  if (!op.de && !op.cheio && (N ? N.html : el.innerHTML) === html) return;
  const seco = () => { if (N) clearTimeout(N.t); el._nr = null; if (el.innerHTML !== html) el.innerHTML = html; };
  if (nrCalmo() || document.hidden || !el.animate || typeof MASCARA === 'string' && (html.includes(MASCARA) || txt0.includes(MASCARA)) || !NR_NUM.test(html)) return seco();
  if (N && N.esq === html.replace(/\d/g, '0') && !op.de && !op.cheio) { // mesmo desenho: troca só os algarismos (o dedo correndo pelo gráfico)
    const ds = html.replace(/<[^>]*>/g, '').match(/\d/g) || []; if (ds.length === N.cel.length) { const novo = ds.length ? nrValor(html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ')) : 0; const sobe = novo >= nrValor(N.txt);
      N.cel.forEach((c, i) => { if (c.d === ds[i]) return; c.el.firstChild.data = ds[i]; nrGira(c, ds[i], sobe, 0); }); N.html = html; N.txt = el.textContent; N.corre = true; return nrFim(el); } }
  const de = op.de || (N ? N.cel : nrDe(null, txt0)); if (N) clearTimeout(N.t);
  const est = getComputedStyle(el); if (est.webkitTextFillColor === 'rgba(0, 0, 0, 0)' || est.display === 'none') return seco(); // letra em degradê: a célula sairia sem cor
  const conta = (h) => (h.match(/\d/g) || []).length; const nNovo = conta(html.replace(/<[^>]*>/g, '').replace(/&#?\w+;/g, '')); const cresce = !op.cheio && !op.de && nNovo !== de.length;
  // ganhou ou perdeu uma casa: o que fica escorrega para o lugar novo em vez de pular
  const antesX = cresce ? nrLetras(el) : null;
  N = nrMonta(el, html, de, !!antesX); const sobe = op.cheio || nrValor(N.txt) >= nrValor(txt0); const M = N.cel.length; let k = 0;
  if (!op.cheio) N.cel.forEach((c, i) => { const v = de[de.length - (M - i)]; if (v) { const a = nrAgora(v); c.g = v.g; c.n = v.n; c.m = v.m; c.x0 = a.x; } else { c.g = { 0: '' }; c.n = 0; } });
  N.cel.forEach((c) => { const v = c.d; const era = c.g[c.n]; const anda = c.m && nrAgora(c).v; if (!op.cheio && era === v && !anda) { c.m = null; return; } nrGira(c, v, sobe, (op.espera || 0) + k++ * (op.cheio ? 34 : 16), op.cheio); });
  if (antesX) { const agora = N.letras.map((e) => e.getBoundingClientRect().left); const n0 = antesX.length; const n1 = agora.length; let pre = 0; while (pre < Math.min(n0, n1) && !NR_NUM.test(antesX[pre][0]) && antesX[pre][0] === N.letras[pre].textContent) pre++;
    N.letras.forEach((e, i) => { const v = i < pre ? antesX[i] : antesX[n0 - (n1 - i)]; const dx = v && (i < pre || n0 - (n1 - i) >= pre) ? v[1] - agora[i] : 0; if (Math.abs(dx) > 0.5) e.animate([{ translate: `${dx.toFixed(1)}px 0` }, { translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.2, .9, .25, 1)' }); });
    // perdeu uma casa: o algarismo que sobra sai girando de onde estava, preso à primeira letra (que não se mexe)
    const vao = antesX.filter((q) => NR_NUM.test(q[0])).slice(0, Math.max(0, de.length - M)); vao.forEach(([d, x], i) => { const f = document.createElement('nr-f'); f.setAttribute('aria-hidden', 'true'); f.style.cssText = `left:${(x - agora[0]).toFixed(1)}px;right:auto`; const e = document.createElement('nr-d'); e.setAttribute('data-d', d); f.append(e); N.letras[0].append(f);
      f.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${sobe ? -0.7 : 0.7}em) scaleY(.4)`, opacity: 0 }], { duration: 220, delay: i * 16, easing: 'cubic-bezier(.5, 0, .9, .6)', fill: 'both' }); }); }
  nrFim(el);
}
// cada letra visível e onde ela começa
function nrLetras(el) { const r = document.createRange(); const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const L = []; while (w.nextNode()) { const no = w.currentNode; for (let i = 0; i < no.data.length; i++) if (no.data[i].trim()) { r.setStart(no, i); r.setEnd(no, i + 1); L.push([no.data[i], r.getBoundingClientRect().left]); } } return L; }

/* O que a pessoa viu em cada tela. A chave de um valor é o texto em volta dele (o rótulo) sem os números: se o rótulo mudou, é outra coisa e não rola. */
const NR_TELAS = new Map(); let nrTela0 = '';
const NR_GRANDES = '.bas-noite-v, .bas-gt-v, .bas-ev-v, .bas-pv2-t, .bas-roda-v, .hero-card .c-big';
const nrTelaId = () => { if (S.screen !== 'app') return S.screen; if (!modoBasico()) return S.view; const t = (S.basPilha || [])[(S.basPilha || []).length - 1]; return `${basAba()}|${t ? `${t.t}:${t.id || t.area || t.inst || ''}` : ''}`; };
const nrDinheiro = () => new RegExp(`^[+−↑↓-]?\\s*(?:${mSim.replace(/[$.*+?^()|[\]{}\\]/g, '\\$&')}\\s*[\\d.,]+(?:\\s(?:mil|mi|bi))?|[\\d.,]+%)$`);
function nrValores(raiz) {
  const L = []; const visto = new Map(); const RE = nrDinheiro(); const poe = (el, ch) => { const n = visto.get(ch) || 0; visto.set(ch, n + 1); L.push([`${ch}#${n}`, el]); };
  raiz.querySelectorAll(NR_GRANDES).forEach((el) => { if (NR_NUM.test(el.textContent)) poe(el, el.className.split(' ')[0]); });
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const no = w.currentNode; if (!NR_NUM.test(no.data) || !(no.data.includes(mSim) || no.data.includes('%'))) continue; const el = no.parentElement; if (el.matches('nr-c, nr-c *')) continue;
    if (!RE.test(el.textContent.trim()) || el.closest(`${NR_GRANDES}, li, table, svg, .ed, button, input, [contenteditable], [data-nr-nao]`)) continue;
    let rot = ''; for (let p = el.parentElement, q = 0; p && q < 4 && p !== raiz; p = p.parentElement, q++) { rot = p.textContent.slice(0, 160).replace(/[\d.,%+−•-]+/g, '').replace(mSim, '').trim(); if (/\p{L}{3}/u.test(rot)) break; }
    if (rot) poe(el, `${el.tagName}.${el.className}|${rot}`); }
  return L;
}
function numSync() {
  const raiz = document.getElementById('view'); if (!raiz || S.screen !== 'app' || typeof mSim !== 'string') return;
  const id = nrTelaId(); const M = NR_TELAS.get(id); const L = nrValores(raiz); const novo = new Map(); const voltou = nrTela0 !== id; nrTela0 = id; const vai = [];
  L.forEach(([ch, el]) => { const txt = el.textContent; const v = M && M.get(ch); novo.set(ch, { txt, el }); if (!v || el.classList.contains('counting')) return;
    const rolando = v.txt === txt && v.el !== el && v.el._nr; if ((v.txt === txt && !rolando) || v.txt.includes(MASCARA)) return; vai.push([el, v]); });
  NR_TELAS.set(id, novo); if (NR_TELAS.size > 40) NR_TELAS.delete(NR_TELAS.keys().next().value);
  const pos = vai.map(([el]) => el.getBoundingClientRect()); // lê tudo antes de escrever
  vai.forEach(([el, v], i) => { const r = pos[i]; if (!r.width || r.bottom < 0 || r.top > innerHeight) return; delete el.dataset.sobe; numRola(el, el.innerHTML, { de: nrDe(v.el, v.txt), txt: v.txt, espera: voltou ? 320 : 0 }); });
  raiz.querySelectorAll('[data-sobe]').forEach((el) => { delete el.dataset.sobe; if (!oculto()) numRola(el, el.innerHTML, { cheio: true, espera: 60 }); }); // entrada da aba: o tambor inteiro gira e pousa casa a casa
}
// troca o conteúdo de `b` pelo de `a` sem refazer os elementos (só textos e atributos). false = o desenho é outro
function nrMorfa(b, a, RE) {
  const B = b.childNodes; const A = a.childNodes; if (nrVivo(b)) { if (!RE) return false; numRola(b, a.innerHTML); return true; }
  if (RE && NR_NUM.test(a.textContent) && RE.test(a.textContent.trim()) && b.textContent !== a.textContent && !b.closest('[data-nr-nao]')) { numRola(b, a.innerHTML); return true; }
  if (B.length !== A.length || [...B].some((x, i) => x.nodeName !== A[i].nodeName)) return false;
  [...B].forEach((x, i) => { const y = A[i]; if (x.nodeType !== 1) { if (x.data !== y.data) x.data = y.data; return; } for (const q of [...x.attributes]) if (!y.hasAttribute(q.name)) x.removeAttribute(q.name); for (const q of y.attributes) if (x.getAttribute(q.name) !== q.value) x.setAttribute(q.name, q.value); if (!nrMorfa(x, y, RE)) x.innerHTML = y.innerHTML; });
  return true;
}
const nrLimpo = (el) => { const c = el.cloneNode(true); c.querySelectorAll('nr-c').forEach((e) => e.replaceWith(e.textContent)); return c.innerHTML; }; // o HTML de um bloco sem as células
const nrMolde = (html) => { const m = document.createElement('template'); m.innerHTML = html; return m.content; };
const numPoe = (el, html) => { if (!nrMorfa(el, nrMolde(html))) { if (el._nr) { clearTimeout(el._nr.t); el._nr = null; } el.innerHTML = html; } }; // troca seca, para o que muda junto com o dedo (rótulos)
// refaz um bloco e rola o que mudou dentro dele
function numTroca(raiz, html) { const novo = nrMolde(html); const C = document.createElement(raiz.tagName); C.append(novo); if (nrMorfa(raiz, C, nrDinheiro())) return; const M = new Map(nrValores(raiz).map(([ch, el]) => [ch, { txt: el.textContent, el }])); raiz.innerHTML = html;
  nrValores(raiz).forEach(([ch, el]) => { const v = M.get(ch); const txt = el.textContent; if (v && (v.txt !== txt || v.el._nr)) numRola(el, el.innerHTML, { de: nrDe(v.el, v.txt), txt: v.txt }); }); }
