/* Respostas vivas da conversa: a resposta traz um cartão que a pessoa mexe com o dedo, e o número, a frase e o Cifrão acompanham.
   Aqui mora o que é comum a todas (a mola, a alça de vidro, o encaixe, o teclado, os botões); cada pergunta tem a sua forma em VV.<nome> (simula.js e vivas.js).
   A mensagem guarda só o ponto de partida em `m.viva` = { k: 'nome', m: onde está o dedo, ... }: as contas e o dinheiro em texto são feitos na hora de desenhar,
   então o olho fechado vale também no histórico. O gesto não escreve estilo a cada quadro: anda o `currentTime` de animações paradas.
   Cada forma traz: conta(s) → { z, n, meia, A } (primeiro e último passo; meia = o passo fica no meio da coluna; A = quantas marcas puxam a alça),
   topo/graf (HTML), textos(s, c) → { v, t, l, s, a }, bt(s, c) → { t, q | ir }, e, se precisar, move(o, m, antes, seco) e botao(o, nome, valor). */
'use strict';
const VV = {}, VV_VOZ = {}; // VV_VOZ[tom][chave]: as frases do balão, nas três vozes
const vvVoz = (v) => Object.keys(v).forEach((t) => { if (VOZ[t]) Object.assign(VOZ[t], v[t]); });
const vvPos = (c, m) => (c.meia ? (m - c.z + 0.5) / (c.n - c.z + 1) : (m - (c.z0 || 0)) / Math.max(1, c.n - (c.z0 || 0)));
const vvMes = (c, p) => Math.max(c.z, Math.min(c.n, c.meia ? Math.floor(p * (c.n - c.z + 1)) + c.z : Math.round(p * (c.n - (c.z0 || 0))) + (c.z0 || 0)));
const vvCalmo = () => iaRapido();
const vvRola = (el, h) => { if (typeof numRola === 'function') numRola(el, h); else el.innerHTML = h; };
const vvTrilho = () => '<span class="vv-tr"><i class="vv-f vv-enche"></i></span><span class="vv-x vv-vai"><span class="vv-x0"><span class="vv-x1"></span></span></span>';
function vvHtml(m, i) {
  const s = m.viva, K = VV[s.k]; if (!K) return ''; if (K.html) return K.html(m, i); /* decisão, sem controle que desliza (escolha.js) */ const c = K.conta(s); s.m = Math.max(c.z, Math.min(c.n, s.m == null ? c.n : s.m)); const t = K.textos(s, c), b = K.bt(s, c), topo = K.topo(s, c, t);
  const slider = (cls, h) => `<div class="${cls}" role="slider" tabindex="0" aria-label="${esc(K.rot)}" aria-valuemin="${c.z}" aria-valuemax="${c.n}" aria-valuenow="${s.m}" aria-valuetext="${esc(t.a)}">${h}</div>`;
  return `<section class="vv vv-${s.k}" data-vv="${i}" aria-label="${esc(K.nome)}" style="--p:${vvPos(c, s.m).toFixed(4)}"><div class="vv-vt"><b class="vv-v" data-vv-v>${t.v}</b>${topo || ''}</div>
    <p class="vv-t keep" data-vv-t>${t.t}</p>${t.l != null ? `<p class="vv-l keep" data-vv-l>${t.l}</p>` : ''}
    <div class="vv-d">${K.trilho === false ? slider('vv-r vv-g', K.graf(s, c) + vvTrilho()) : `<div class="vv-g" aria-hidden="true">${K.graf(s, c)}</div>${slider('vv-r', vvTrilho())}${K.regua ? `<div class="vv-y" aria-hidden="true">${K.regua(c)}</div>` : ''}`}</div>
    ${K.pe ? K.pe(s, c) : ''}<p class="vv-s keep" data-vv-s${t.s ? '' : ' hidden'}>${t.s || ''}</p>
    ${b ? `<button type="button" class="vv-b" ${b.q ? `data-act="ia-perg" data-q="${esc(b.q)}"` : 'data-vv-ir'}><span>${b.t}</span>${icn('seta_d')}</button>` : ''}${K.nota ? `<p class="vv-n keep">${K.nota(s, c)}</p>` : ''}</section>`;
}
// a mensagem inteira: a frase no balão, o cartão embaixo e, recolhido, o detalhe que a resposta já tinha (as fontes ficam à vista)
function vvMsgHtml(m, i, frase) {
  const b = m.base || {}; const mais = (b.p && b.p.length) || b.passo ? `<details class="vv-m"><summary>Ver os detalhes</summary>${iaBcHtml({ base: Object.assign({}, b, { f: [], rel: [] }) })}</details>` : '';
  return `<div class="ia-m ia"><p>${frase}</p>${mais}${b.f && b.f.length ? iaBcHtml({ base: { f: b.f, assunto: b.assunto } }) : ''}</div>${vvHtml(m, i)}${typeof iaAcsHtml === 'function' ? iaAcsHtml(i, m.nota) : ''}`;
}

/* ---------- na tela: uma mola leva a alça até onde o dedo está ---------- */
function vvDe(sec) {
  if (sec._o) return sec._o; const m = iaEstado().msgs[+sec.dataset.vv]; if (!m || !m.viva) return null;
  const s = m.viva, K = VV[s.k]; if (K.html) return null; const c = K.conta(s), q = (k) => sec.querySelector(k);
  const p = vvPos(c, s.m), o = { sec, msg: m, s, c, K, x: p, v: 0, alvo: p, m: s.m, raf: 0, t: 0, el: { v: q('[data-vv-v]'), t: q('[data-vv-t]'), l: q('[data-vv-l]'), s: q('[data-vv-s]'), r: q('.vv-r'), g: q('.vv-g') } };
  sec._o = o; vvTrilhos(o); vvPinta(o); return o;
}
// tudo o que anda com o dedo é uma animação parada: `.vv-vai` cruza a largura, `.vv-enche` descobre da esquerda, `.vv-segura` fica no lugar dentro dela e `.vv-sobe` segue as alturas do gráfico (c.altos)
function vvTrilhos(o) {
  if (typeof o.sec.animate !== 'function') return; (o.tr || []).forEach((a) => a.cancel()); const P = (el, kf) => { const a = el.animate(kf, { duration: 1000, fill: 'both' }); a.pause(); return a; }, X = (a, b) => [{ transform: `translateX(${a})` }, { transform: `translateX(${b})` }];
  const L = (k, kf) => [...o.sec.querySelectorAll(k)].map((el) => P(el, kf)); o.tr = [...L('.vv-vai', X('0', '100%')), ...L('.vv-enche', X('-100%', '0')), ...L('.vv-segura', X('100%', '0')), ...[...o.sec.querySelectorAll('[data-vv-kf]')].map((el) => P(el, JSON.parse(el.dataset.vvKf).map((t) => ({ transform: t })))), /* o caminho de uma peça da forma, do primeiro ao último passo */ ...(o.c.altos ? L('.vv-sobe', o.c.altos.map((h) => ({ transform: `translateY(${(-h * 100).toFixed(2)}%)` }))) : [])];
  if (!o.an) o.an = P(o.sec.querySelector('.vv-x1'), [{ transform: 'scale(1.3, .82)' }, { transform: 'none' }, { transform: 'scale(1.3, .82)' }]);
}
function vvPinta(o) { if (!o.an) return; const y = Math.max(0, Math.min(1, o.x)) * 1000; for (const a of o.tr) a.currentTime = y; o.an.currentTime = Math.max(0, Math.min(1000, 500 + o.v * 150)); }
// a alça chegou a outro passo: som, vibração, a forma e os textos (no máximo um a cada 55 ms)
function vvMostra(o, m, seco) {
  const antes = o.m; o.s.m = m; o.m = m; if (o.K.move) o.K.move(o, m, antes, seco);
  const agora = performance.now(); clearTimeout(o.tarde); if (agora - (o.tx || 0) > 55 || vvCalmo()) { o.tx = agora; vvEscreve(o); } else o.tarde = setTimeout(() => vvEscreve(o), 60);
}
const vvToque = (o, forte, h) => { basSom('vidrinho', 0, { h }); if (o.dedo) basVibra(forte ? 9 : 4); };
function vvEscreve(o) {
  const t = o.K.textos(o.s, o.c), e = o.el, poe = (el, k, h) => { if (el && o['_' + k] !== h) { o['_' + k] = h; el.innerHTML = h; } }; if (o._v !== t.v) { o._v = t.v; vvRola(e.v, t.v); }
  poe(e.t, 't', t.t); poe(e.l, 'l', t.l); poe(e.s, 's', t.s || ''); e.s.hidden = !t.s; e.r.setAttribute('aria-valuenow', o.s.m); e.r.setAttribute('aria-valuetext', t.a); if (o.K.extra) o.K.extra(o, t); vvBotao(o);
}
function vvBotao(o) { const b = o.sec.querySelector('.vv-b'), t = b && o.K.bt(o.s, o.c); if (!t) return; if (b.firstElementChild.textContent !== t.t) b.firstElementChild.textContent = t.t; if (t.q) b.dataset.q = t.q; }
function vvAnda(o) {
  if (vvCalmo() || !o.an) { o.x = o.alvo; o.v = 0; vvPinta(o); vvMostra(o, vvMes(o.c, o.x)); if (!o.dedo) vvGuarda(); return; }
  if (o.raf) return; o.t = performance.now();
  const passo = (t) => { if (!o.sec.isConnected) { o.raf = 0; return; } let dt = Math.min(0.12, Math.max(0, (t - o.t) / 1000)); o.t = t; if (o.roteiro) o.roteiro(t);
    const [k, a] = o.dedo ? [900, 52] : o.roteiro ? [420, 40] : [260, 23]; for (; dt > 0; dt -= 0.004) { const h = Math.min(0.004, dt); o.v += ((o.alvo - o.x) * k - o.v * a) * h; o.x += o.v * h; }
    const fim = !o.dedo && !o.roteiro && Math.abs(o.alvo - o.x) < 0.0006 && Math.abs(o.v) < 0.01; if (fim) { o.x = o.alvo; o.v = 0; }
    vvPinta(o); const m = vvMes(o.c, o.x); if (m !== o.m) vvMostra(o, m); vvOlha(o, t);
    if (fim) { o.raf = 0; clearTimeout(o.tarde); vvEscreve(o); vvGuarda(); } else o.raf = requestAnimationFrame(passo); };
  o.raf = requestAnimationFrame(passo);
}
const vvGuarda = () => { if (iaEstado().id) iaHistGuardar(); };
// o Cifrão acompanha a alça com os olhos (medida lida uma vez, no começo do gesto) e comemora com folga
function vvOlha(o, t) { if (t - (o.to || 0) < 110 || !o.r || typeof basCifOlha !== 'function') return; o.to = t; basCifOlha({ left: o.r.x + o.x * o.r.w, top: o.r.y, width: 0, height: 0 }, 0.45); }
function vvReage(o, L) { const agora = performance.now(); if (agora - (o.reagiu || -1e9) < 2600 || typeof basCifFaz !== 'function') return; o.reagiu = agora; o.nr = ((o.nr == null ? -1 : o.nr) + 1) % L.length; basCifFaz(L[o.nr]); }
const vvMede = (o) => { const r = o.el.r.getBoundingClientRect(); o.r = { x: r.left, w: r.width || 1, y: r.top + r.height / 2 }; };
// encaixe leve: perto de cada marca a alça se deixa puxar para ela
function vvIma(o, p) { const A = o.c.A; if (!A) return p; const a = Math.round(p * A) / A, d = p - a, R = 0.2 / A; return Math.abs(d) < R ? a + (Math.sign(d) * d * d) / R : p; }
// chegou agora: a alça anda sozinha do começo até o ponto da resposta
function vvToca(sec) {
  const o = sec.isConnected && vvDe(sec); if (!o || vvCalmo() || !o.an || o.dedo) return; const fim = o.alvo, t0 = performance.now(), dur = o.K.dur || 1300; vvMede(o); o.x = vvPos(o.c, o.c.z); if (Math.abs(o.x - fim) < 0.01) { o.x = fim; return; }
  const ini = o.x; o.v = 0; o.alvo = ini; vvMostra(o, o.c.z, true); o.roteiro = (t) => { const k = Math.min(1, (t - t0) / dur); o.alvo = ini + (fim - ini) * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); if (k === 1) o.roteiro = null; }; vvAnda(o);
}
// refaz a conta depois de um botão (mais, menos, outra categoria) e leva a alça ao novo lugar
function vvRefaz(o, conserva) { const c0 = o.c; o.roteiro = null; o.c = o.K.conta(o.s); if (!conserva) o.s.m = Math.max(o.c.z, Math.min(o.c.n, o.s.m)); o.m = o.s.m; if (c0.n !== o.c.n) o.x = Math.min(1, vvPos(o.c, vvMes(c0, o.x)));
  o.alvo = vvPos(o.c, o.s.m); vvTrilhos(o); vvPinta(o); o.el.r.setAttribute('aria-valuemax', o.c.n); vvEscreve(o); vvMede(o); vvAnda(o); vvGuarda(); }
document.addEventListener('pointerdown', (e) => {
  const d = e.target.closest && e.target.closest('.vv-d'); if (!d || e.button > 0) return; const o = vvDe(d.closest('.vv')); if (!o || o.s.feito) return;
  vvMede(o); o.roteiro = null; const trilho = o.K.trilho !== false && !!e.target.closest('.vv-r'), x0 = e.clientX, y0 = e.clientY, dx = e.target.closest('.vv-x0') ? o.x * o.r.w - (x0 - o.r.x) : 0; let vai = false;
  const p = (ev) => vvIma(o, Math.max(0, Math.min(1, (ev.clientX - o.r.x + dx) / o.r.w)));
  const pega = (ev) => { vai = true; o.dedo = true; o.sec.classList.add('pega'); try { d.setPointerCapture(e.pointerId); } catch (x) { /* o dedo já saiu */ } o.alvo = p(ev); vvAnda(o); };
  const move = (ev) => { if (ev.pointerId !== e.pointerId) return; if (!vai) { if (Math.abs(ev.clientX - x0) > 5 && Math.abs(ev.clientX - x0) > Math.abs(ev.clientY - y0)) pega(ev); return; } o.alvo = p(ev); vvAnda(o); };
  const solta = (ev) => { if (ev.pointerId !== e.pointerId) return; d.removeEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach((n) => d.removeEventListener(n, solta)); if (!vai) { if (ev.type !== 'pointerup' || Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) return; o.alvo = p(ev); }
    o.dedo = false; o.sec.classList.remove('pega'); o.alvo = vvPos(o.c, vvMes(o.c, o.alvo)); vvAnda(o); };
  d.addEventListener('pointermove', move); d.addEventListener('pointerup', solta); d.addEventListener('pointercancel', solta); if (trilho) pega(e);
});
document.addEventListener('keydown', (e) => {
  const r = e.target.closest && e.target.closest('.vv-r'); if (!r) return; const o = vvDe(r.closest('.vv')); if (!o || o.s.feito) return; const c = o.c, q = c.q || 1, m = vvMes(c, o.alvo), g = c.g || q * 4;
  const v = { ArrowRight: m + q, ArrowUp: m + q, ArrowLeft: m - q, ArrowDown: m - q, PageUp: m + g, PageDown: m - g, Home: c.z, End: c.n }[e.key]; if (v == null) return; e.preventDefault(); e.stopPropagation(); o.roteiro = null; vvMede(o); o.alvo = vvPos(c, Math.max(c.z, Math.min(c.n, v))); vvAnda(o);
});
document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('[data-vv-bt], [data-vv-ir]'); if (!t) return; const o = vvDe(t.closest('.vv')); if (!o) return;
  if (t.dataset.vvBt) { o.K.botao(o, t.dataset.vvBt, t.dataset.v, t); return; } vvGuarda(); o.K.bt(o.s, o.c).ir(o);
});
// abrir o próximo passo de verdade; sem o recurso no plano, o convite de sempre
function vvAbre(tela, op, recurso) { if (recurso && !temRecurso(recurso)) { const p = planoMinimoDe(recurso); if (modoBasico()) ofrAbrir(p); else iniciarCheckout(p); return; } basAbrir(tela, op); }

/* ---------- que resposta a pergunta ganha ---------- */
// a mesma pergunta não traz duas vezes o mesmo desenho: entre os que servem, vem o que a pessoa viu há mais tempo (o empate fica com o mais novo no código)
const vvUsos = () => { try { return JSON.parse(localStorage.getItem('fp:iaUso')) || {}; } catch (e) { return {}; } };
const vvVez = (L) => { const u = vvUsos(), ks = Object.keys(VV); return L.slice().sort((a, b) => (u[a] || 0) - (u[b] || 0) || ks.indexOf(b) - ks.indexOf(a)); };
const vvUsou = (k) => { const u = vvUsos(); u[k] = Math.max(0, ...Object.values(u)) + 1; try { localStorage.setItem('fp:iaUso', JSON.stringify(u)); } catch (e) { /* sem espaço: só não lembra a vez */ } };
// perguntas que só as respostas vivas entendem (dividir, cortar, quanto foi para..., em quanto tempo junto...): devolve a resposta pronta ou null
function vvEntende(q, d, sug) {
  if (!S.plan) return null; const lojas = [...new Set((S.plan.lancamentos || []).map((l) => l.desc).filter(Boolean))].slice(-300), x = E.iaViva(q, iaxAreas(), lojas, Object.keys((S.plan.settings && S.plan.settings.limites) || {})), L = x ? vvVez(Object.keys(VV).filter((k) => [].concat(VV[k].de || k).includes(x.tipo))) : []; if (!L.length || (sug && !['limite', 'deficit'].includes(x.tipo)) /* as sugestões prontas têm a sua resposta; a destas é aqui */ || (iaModo() === 'invest' && !['juntar', 'prazo'].includes(x.tipo))) return null;
  let r = null, K = ''; for (const k of L) { let y = null; try { y = VV[k].entende(x, d, q); } catch (e) { y = null; } if (y && (y.viva || !r)) { r = y; K = k; } if (y && y.viva) break; } return r ? Object.assign({ cta: null, sug: [], vars: {} }, r.r, { viva: r.viva ? Object.assign({ k: K }, r.viva) : null, v: Math.random(), dito: true }) : null;
}
// chamada em `iaEnviar`, antes de a resposta entrar na conversa: ganha o cartão que combina com ela
function vvPoe(m, q, d) {
  if (m.de !== 'ia' || !m.r || m.acoes || m.rel || m.viva) return m; /* `iaEnviar` passa por aqui de novo depois da pausa: o desenho já foi escolhido */ if (m.r.viva) { m.viva = m.r.viva; delete m.r.viva; vvUsou(m.viva.k); return m; } if (m.ai && m.r.id !== 'simular') return m;
  for (const k of vvVez(Object.keys(VV))) { let s = null; try { s = VV[k].leva && VV[k].leva(m.r, q, d); } catch (e) { s = null; } if (s) { m.viva = Object.assign({ k }, s); vvUsou(k); return m; } }
  return m;
}
// as próximas perguntas que nascem da resposta (com os números dela), na frente das sugestões de sempre
function vvSegue(m) { if (!m || !m.viva || oculto()) return []; const K = VV[m.viva.k]; try { return (K && K.segue ? K.segue(m.viva, K.conta(m.viva)) : []).filter(Boolean); } catch (e) { return []; } }
