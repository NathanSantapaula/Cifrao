/* Widgets do computador com a forma da pergunta que respondem, para nem tudo virar "nome + barrinha" (pedido do Nathan):
   de onde veio e para onde foi = um rio (wRio); contas do mês = peças que se encaixam ao pagar (contasPecas); para onde foi = bolhas (bolhasHtml);
   limites = um anel por categoria (limitesAneis); continuar no mesmo ritmo = colunas dos anos (wProjecao); proventos = potes que se enchem conta a conta (wPagam).
   Os cálculos são do engine (rioDinheiro, empacotar, seContinuar, proventosPagam), testados. Aqui só o desenho; valor em reais sempre por brl/brl0. */
const fxCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let FX_VISTO = {}; // a entrada animada toca só quando os dados da tela mudam, não a cada redesenho
const fxNovo = (k, v) => { const novo = FX_VISTO[k] !== v; FX_VISTO[k] = v; return novo && !fxCalmo(); };

/* ---------- ver tudo: o cartão mostra o que cabe, e a lista inteira abre numa janela ----------
   VT[id] = () => [título, html, tem busca?]. Botão: vtBotao(id, texto) ou qualquer elemento com data-vt="id". */
const VT = {};
const vtBotao = (id, texto) => `<button type="button" class="vt-b" data-vt="${id}">${texto}${I.chev}</button>`;
const vtLista = (L) => `<ul class="vt-l">${L.map((x) => `<li data-n="${esc(E.norm(`${x.n} ${x.s || ''}`))}"><${x.a ? `button type="button" ${x.a}` : 'div'}><i style="background:${x.cor || 'var(--accent)'}"></i><b>${esc(x.n)}</b><span>${x.v}</span><em>${x.p == null ? '' : fmtPct(x.p * 100)}</em>${x.s ? `<small>${x.s}</small>` : ''}</${x.a ? 'button' : 'div'}></li>`).join('')}</ul>`;
function vtAbre(id) {
  const f = VT[id]; if (!f) return; const [t, html, busca] = f(); let d = document.getElementById('vt');
  if (!d) { d = document.createElement('dialog'); d.id = 'vt'; document.body.append(d); d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-vt-x]')) d.close(); else if (e.target.closest('[data-act]:not([data-act="prov-cel"])')) d.close(); }, true);
    d.addEventListener('input', (e) => { if (!e.target.matches('.vt-q')) return; const q = E.norm(e.target.value); d.querySelectorAll('.vt-l li').forEach((l) => { l.hidden = !!q && !l.dataset.n.includes(q); }); }); }
  d.setAttribute('aria-label', t); d.innerHTML = `<header><h3>${esc(t)}</h3><button type="button" data-vt-x aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>${busca ? '<input class="vt-q" type="search" placeholder="Procurar" aria-label="Procurar na lista">' : ''}<div class="vt-c">${html}</div>`; if (!d.open) d.showModal();
}
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-vt]'); if (b) { e.preventDefault(); e.stopPropagation(); vtAbre(b.dataset.vt); } }, true);

/* ---------- o caminho do dinheiro ---------- */
function rioDados() {
  const C = S.C, [de, ate] = perIntervalo(), noPer = (a) => E.sum((a || []).slice(de, ate + 1));
  return E.rioDinheiro({ maxF: 5, fontes: S.plan.rendas.map((r) => ({ n: r.nome, v: noPer(r.valores) })), proventos: noPer(C.dividendos), gastos: noPer(C.despesas), investido: noPer(C.aplicado),
    areas: areasDe2(S.plan, planCtx().carry, S.year, de, ate).map((a) => ({ n: a.label, v: a.value })) });
}
const rioCem = (v, tot) => { const c = v / tot * 100; return c < 1 ? `menos de ${esc(mSim)} 1` : `${esc(mSim)} ${Math.round(c)}`; }; // proporção ("de cada ${esc(mSim)} 100"), não é valor da pessoa: aparece mesmo com o olho fechado
function rioFrase(R, x, lado) {
  if (!x) { const i = R.destinos.find((d) => d.t === 'investido') || R.destinos.find((d) => d.t === 'parado') || R.destinos[0]; return rioFrase(R, i, 'd'); }
  const q = `<b>${rioCem(x.v, R.total)}</b>`; if (lado === 'f') return x.t === 'reserva' ? `Faltou um pouco: de cada ${esc(mSim)} 100 que saíram, ${q} vieram do que já estava guardado.` : `De cada ${esc(mSim)} 100, ${q} vêm de <b>${esc(x.n)}</b>.`;
  return `De cada ${esc(mSim)} 100, ${q} ${x.t === 'investido' ? 'viraram investimento.' : x.t === 'parado' ? 'ainda estão parados na conta.' : x.resto ? 'foram para outros gastos.' : `foram para <b>${esc(x.n)}</b>.`}`;
}
function wRio() {
  const R = rioDados(); return `<section class="card rio"><div class="c-h"><h3>O caminho do dinheiro</h3><small class="c-note">${perFrase()}</small></div>${R.total > 0 ? `<p class="rio-f keep" aria-live="polite">${rioFrase(R)}</p><div class="rio-c" id="d-rio"></div>`
    : `<div class="vz-c">${sxMolde('curva')}<p class="empty-s">Com uma entrada e um gasto, o caminho já aparece aqui.</p></div>`}</section>`;
}
VT.entradas = () => { const [de, ate] = perIntervalo(); const L = S.plan.rendas.map((r) => ({ n: r.nome, v: E.sum(r.valores.slice(de, ate + 1)), id: r.id, c: r.cat })).filter((r) => r.v > 0).sort((a, b) => b.v - a.v); const t = E.sum(L.map((r) => r.v));
  return ['Entradas ' + perFrase(), vtLista(L.map((r) => ({ n: r.n, v: brl0(r.v), p: r.v / t, cor: r.c === 'fixa' ? 'var(--c1)' : 'var(--c2)', a: `data-act="edit-item" data-kind="renda" data-id="${esc(r.id)}"` }))), L.length > 9]; };
function drawRio() {
  const el = document.getElementById('d-rio'); if (!el) return; const R = rioDados(), W = el.clientWidth; if (!(R.total > 0) || W < 200) return;
  const nd = R.destinos.length, H = Math.max(300, nd * 48, R.fontes.length * 50), LW = W < 760 ? 124 : 204, RW = W < 760 ? 176 : 262, x0 = LW, x1 = W - RW, xm = x0 + (x1 - x0) * 0.34, NO = 14, GD = 12, GF = 26, min = 10;
  let a = 0, b = H / R.total; for (let i = 0; i < 40; i++) { const k = (a + b) / 2, alto = (L, g) => L.reduce((t, d) => t + Math.max(min, d.v * k), 0) + g * (L.length - 1), h = Math.max(alto(R.destinos, GD), alto(R.fontes, GF)); if (h > H) b = k; else a = k; } const k = a;
  const coluna = (L, g) => { const hs = L.map((q) => Math.max(min, q.v * k)), tot = hs.reduce((t, h) => t + h, 0) + g * (L.length - 1); let y = (H - tot) / 2; return L.map((q, i) => { const r = { y, h: hs[i] }; y += hs[i] + g; return r; }); };
  const F = coluna(R.fontes, GF), D = coluna(R.destinos, GD), th = R.total * k, ty = (H - th) / 2;
  const cor = (q, i) => q.t === 'investido' ? 'var(--rio-forte)' : q.t === 'provento' ? 'var(--c3)' : q.t === 'reserva' ? 'color-mix(in oklab, var(--rio-forte) 30%, var(--sx-card))' : q.t === 'parado' ? 'var(--molde-2)' : q.t === 'renda' ? `color-mix(in oklab, var(--rio-forte) ${Math.max(44, 88 - i * 22)}%, var(--sx-card))` : `color-mix(in oklab, var(--rio-forte) ${Math.max(20, 52 - i * 6)}%, var(--sx-card))`;
  const fita = (ax, a0, a1, bx, b0, b1) => { const m = (ax + bx) / 2, f = (n) => n.toFixed(1); return `M${f(ax)} ${f(a0)}C${f(m)} ${f(a0)} ${f(m)} ${f(b0)} ${f(bx)} ${f(b0)}L${f(bx)} ${f(b1)}C${f(m)} ${f(b1)} ${f(m)} ${f(a1)} ${f(ax)} ${f(a1)}Z`; };
  const meio = (ax, a, bx, b) => { const m = (ax + bx) / 2; return `M${ax} ${a}C${m} ${a} ${m} ${b} ${bx} ${b}`; };
  let defs = '', fitas = '', nos = '', y = ty; const tronco = 'color-mix(in oklab, var(--rio-forte) 92%, var(--sx-card))';
  const poe = (id, d, ca, cb, md, c) => { const [i0, i1] = c === 'f' ? [0, 1 - NO / (xm - x0)] : [NO / (x1 - xm), 1]; defs += `<linearGradient id="rg-${id}"><stop offset="${i0.toFixed(3)}" style="stop-color:${ca}"/><stop offset="${i1.toFixed(3)}" style="stop-color:${cb}"/></linearGradient>`; fitas += `<g class="rb ${c}" data-r="${id}"><path d="${d}" fill="url(#rg-${id})"/><path class="rb-m" d="${md}"/></g>`; };
  R.fontes.forEach((q, i) => { const h = q.v * k, m = F[i]; poe('f' + i, fita(x0 + 8, m.y, m.y + m.h, xm, y, y + h), cor(q, i), tronco, meio(x0 + NO, m.y + m.h / 2, xm, y + h / 2), 'f'); nos += `<rect class="rn" data-r="f${i}" x="${x0}" y="${m.y.toFixed(1)}" width="${NO + 4}" height="${m.h.toFixed(1)}" rx="${Math.min(7, m.h / 2)}" style="fill:${cor(q, i)}"/>`; y += h; });
  y = ty; let g = -1; R.destinos.forEach((q, i) => { if (q.t === 'gasto') g++; const h = q.v * k, m = D[i], c = cor(q, Math.max(0, g)); poe('d' + i, fita(xm, y, y + h, x1 + 6, m.y, m.y + m.h), tronco, c, meio(xm, y + h / 2, x1, m.y + m.h / 2), 'd'); nos += `<rect class="rn${q.t === 'parado' ? ' oco' : ''}" data-r="d${i}" x="${x1 - 4}" y="${m.y.toFixed(1)}" width="${NO + 4}" height="${m.h.toFixed(1)}" rx="${Math.min(7, m.h / 2)}" style="fill:${c}"/>`; y += h; });
  // rótulos de 44 px sem se encostar: cada um perto da sua ponta
  const rot = (P, alt) => { const c = P.map((p) => Math.max(0, p.y + p.h / 2 - alt / 2)); for (let i = 1; i < c.length; i++) c[i] = Math.max(c[i], c[i - 1] + alt); const over = c[c.length - 1] + alt - H; if (over > 0) { c[c.length - 1] -= over; for (let i = c.length - 2; i >= 0; i--) c[i] = Math.min(c[i], c[i + 1] - alt); } return c; };
  const yf = rot(F, 46), yd = rot(D, 46), ic = (q) => q.t === 'investido' ? icn('barras') : q.t === 'parado' ? icn('carteira') : basCatIc(q.resto ? 'Outros' : q.n);
  const txt = (q) => `<b>${esc(q.n)}</b><small>${brl0(q.v)}</small>`;
  el.classList.remove('nasce'); el.style.height = H + 'px'; el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="De onde veio e para onde foi o dinheiro ${esc(perFrase())}"><defs>${defs}<clipPath id="rio-cl"><rect x="0" y="-20" width="${W}" height="${H + 40}"/></clipPath></defs>
    <g clip-path="url(#rio-cl)">${fitas}<rect x="${(xm - NO).toFixed(1)}" y="${ty.toFixed(1)}" width="${NO * 2}" height="${th.toFixed(1)}" rx="8" style="fill:${tronco}"/>${nos}</g></svg>
    ${R.fontes.map((q, i) => (q.resto ? `<button type="button" class="rio-l resto" data-vt="entradas" data-r="f${i}" title="Ver todas as entradas" style="top:${yf[i].toFixed(1)}px;width:${LW - 14}px">${txt(q)}</button>` : `<span class="rio-l" data-r="f${i}" style="top:${yf[i].toFixed(1)}px;width:${LW - 14}px">${txt(q)}</span>`)).join('')}${R.destinos.map((q, i) => `<button type="button" class="rio-d ${q.t}" data-r="d${i}" data-act="nav" data-view="${q.t === 'gasto' ? 'despesas' : 'inv'}" style="top:${yd[i].toFixed(1)}px;left:${x1 + NO + 14}px;width:${RW - NO - 14}px"><span class="ar-ic">${ic(q)}</span><span>${txt(q)}</span><em>${pct(q.v / R.total)}</em></button>`).join('')}`;
  if (!fxCalmo()) R.fontes.map((q, i) => ['f' + i, q.v, 'm' + i]).sort((p, q) => q[1] - p[1]).slice(0, 2).concat(R.destinos.map((q, i) => ['d' + i, q.v]).sort((p, q) => q[1] - p[1]).slice(0, 3)).forEach(([id], n) => { const d = el.querySelector(`.rb[data-r="${id}"] .rb-m`).getAttribute('d'); el.insertAdjacentHTML('beforeend', `<i class="rio-g" style="offset-path:path('${d}');--n:${n}"></i>`); }); // o dinheiro anda devagar nas faixas maiores
  const sv = el.firstChild, fr = el.parentElement.querySelector('.rio-f'); let atual = '';
  const foca = (id) => { if (id === atual) return; atual = id; el.classList.toggle('foco', !!id); el.querySelectorAll('[data-r]').forEach((n) => n.classList.toggle('on', n.dataset.r === id)); sv.querySelectorAll('.gota').forEach((n) => n.remove());
    const L = id && (id[0] === 'f' ? R.fontes : R.destinos)[+id.slice(1)]; if (fr) fr.innerHTML = rioFrase(R, L || null, id ? id[0] : '');
    if (id && !fxCalmo()) { const p = sv.querySelector(`.rb[data-r="${id}"] .rb-m`); for (let n = 0; n < 4; n++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('class', 'gota'); c.setAttribute('r', '3'); c.innerHTML = `<animateMotion dur="2.4s" begin="${-n * 0.6}s" repeatCount="indefinite" path="${p.getAttribute('d')}"/>`; sv.append(c); } } };
  el.onpointerover = (e) => { const n = e.target.closest('[data-r]'); foca(n ? n.dataset.r : ''); }; el.onpointerleave = () => foca(''); el.onfocusin = (e) => { const n = e.target.closest('[data-r]'); if (n) foca(n.dataset.r); }; el.onfocusout = () => foca('');
  if (fxNovo('rio', `${S.view}|${S.year}|${perFrase()}|${R.total}`)) { const r = sv.querySelector('#rio-cl rect'), t0 = performance.now(); el.classList.add('nasce'); const q = (t) => { if (!r.isConnected) return; const f = Math.max(0, Math.min(1, (t - t0) / 1100)), e = 1 - Math.pow(1 - f, 3); r.setAttribute('width', (W * e).toFixed(1)); if (f < 1) requestAnimationFrame(q); else el.classList.remove('nasce'); }; requestAnimationFrame(q); }
}

/* ---------- contas do mês: um tabuleiro de peças; por pagar é o molde vazio, paga é a peça encaixada ---------- */
function contasPecas(K) {
  const L = K.itens.slice(0, K.itens.length > 8 ? 7 : 8).map((x) => Object.assign({}, x)), resto = K.itens.slice(L.length); if (resto.length) L.push({ resto: resto.length, valor: E.sum(resto.map((x) => x.valor)), pago: resto.every((x) => x.pago) });
  L.sort((a, b) => b.valor - a.valor);
  return `<div class="pc-t${L.length < 3 ? ' poucas' : ''}">${L.map((x) => { const nm = x.resto ? `Mais ${x.resto} contas` : x.nome; return `<div class="pc-c" data-v="${(Math.max(x.valor, K.total * 0.075) / (K.total || 1)).toFixed(4)}"><button type="button" class="pc${x.pago ? ' ok' : ''}" ${x.resto ? 'data-act="nav" data-view="despesas"' : x.herdado ? `data-act="year-pick" data-year="${x.herdado}"` : `data-act="edit-item" data-kind="desp" data-id="${esc(x.id)}"`} title="${esc(nm)}: ${brl(x.valor)}, ${x.pago ? 'paga' : 'por pagar'}">
    <span class="pc-i">${x.resto ? icn('grade') : instIcone(x.inst)}${x.pago ? `<i class="pc-v">${icn('check')}</i>` : ''}</span><span class="pc-n"><b>${esc(nm)}</b><small>${x.resto ? '' : x.parcela ? `${x.parcela.i} de ${x.parcela.n}` : esc(x.area || 'Todo mês')}</small></span><strong>${brl0(x.valor)}</strong></button></div>`; }).join('')}</div>`;
}
function drawPecas() { // o encaixe depende do formato do cartão: larga na Visão geral, quase quadrada em Gastos
  document.querySelectorAll('.pc-t').forEach((el) => { const W = el.clientWidth, H = el.clientHeight, P = [...el.children]; if (!W || !P.length) return;
    quadros(P.map((p) => +p.dataset.v), W / H).forEach((q, i) => { const p = P[i], w = q.w * W / 100 - 8, h = q.h * H / 100 - 8; p.style.cssText = `left:${q.x.toFixed(2)}%;top:${q.y.toFixed(2)}%;width:${q.w.toFixed(2)}%;height:${q.h.toFixed(2)}%`; p.firstElementChild.dataset.f = h < 104 ? (w >= 224 ? 'linha' : w >= 148 ? 'dupla' : 'mini') : w < 218 ? (h >= 128 ? 'alta' : w >= 148 ? 'dupla' : 'mini') : 'cheia'; }); });
}

/* ---------- para onde foi: bolhas encostadas, área igual ao valor ---------- */
let BH = [];
function bolhasHtml(L, catCor) { // L: [{ nome, total, pct, cat, d }]
  BH = L.map((a) => a.total); const frase = (a, i) => (i ? `<b>${esc(a.nome)}</b> levou ${pct(a.pct)}: ${brl0(a.total)}.` : `<b>${esc(a.nome)}</b> levou ${pct(a.pct)} do que saiu.`); BH_F = L.map(frase);
  return `<p class="rio-f bh-f" aria-live="polite">${BH_F[0]}</p><div class="bh" id="d-bolhas" role="group" aria-label="Gastos por área">${L.map((a, i) => `<button type="button" class="bh-b" data-b="${i}" data-act="g-area" data-area="${esc(a.nome)}" style="--bc:${catCor(a)};--i:${i}" title="Ver os lançamentos de ${esc(a.nome)}"><span>${basCatIc(a.nome)}<b>${esc(a.nome)}</b><small>${pct(a.pct)}</small></span></button>`).join('')}</div>
    <ul class="bh-l">${L.map((a, i) => `<li><button type="button" data-b="${i}" data-act="g-area" data-area="${esc(a.nome)}"><i style="background:${catCor(a)}"></i><b>${esc(a.nome)}</b><span>${brl0(a.total)}</span><small>${a.d ? `<em class="${a.d > 0 ? 'neg' : 'pos'}">${gSinal(a.d)}</em>` : ''}</small></button></li>`).join('')}</ul>`;
}
let BH_F = [];
// as bolas têm peso: a apontada cresce e empurra as vizinhas, dá para arrastar e soltar, e o Cifrão fica em pé na maior
function drawBolhas() {
  const el = document.getElementById('d-bolhas'); if (!el) return; const W = el.clientWidth, H = el.clientHeight, B = [...el.querySelectorAll('.bh-b')]; if (!W || !B.length) return;
  const v = BH; if (v.length !== B.length) return; let r = v.map((x) => Math.sqrt(Math.max(0, x) / v[0])), P, s = 1, cx = 0, cy = 0; const pisoPx = 25;
  // o arranjo é tentado em vários formatos, com as duas maiores lado a lado ou na diagonal, e fica o que enche mais o cartão
  for (let n = 0; n < 4; n++) { s = 0; for (const f of [W / H, W / H * 0.75, W / H * 1.4]) for (const g of [0, 0.3, 0.55, 0.8]) {
      const Q = E.empacotar(r, 0.075, f).map((p) => ({ r: p.r, x: p.x * Math.cos(g) - p.y * Math.sin(g), y: p.x * Math.sin(g) + p.y * Math.cos(g) })), lim = (e) => [Math.min(...Q.map((p) => p[e] - p.r)), Math.max(...Q.map((p) => p[e] + p.r))], [xa, xb] = lim('x'), [ya, yb] = lim('y'), z = Math.min(W / (xb - xa), H / (yb - ya));
      if (z > s) { s = z; P = Q; cx = (xa + xb) / 2; cy = (ya + yb) / 2; } }
    const piso = pisoPx / s; if (r.every((q) => q >= piso - 1e-6)) break; r = r.map((q) => Math.max(q, piso)); }
  const novo = fxNovo('bolhas', `${S.year}|${perFrase()}|${v.join()}`); el.classList.toggle('nasce', novo);
  const N = P.map((p) => ({ x: W / 2 + (p.x - cx) * s, y: H / 2 + (p.y - cy) * s, r: p.r * s, dx: 0, dy: 0, vx: 0, vy: 0, k: 1 }));
  const poe = () => { B.forEach((b, i) => { const p = N[i]; b.style.transform = `translate(${p.dx.toFixed(2)}px, ${p.dy.toFixed(2)}px)`; }); };
  B.forEach((b, i) => { const p = N[i], d = p.r * 2; b.style.width = b.style.height = `${d.toFixed(1)}px`; b.style.left = `${(p.x - p.r).toFixed(1)}px`; b.style.top = `${(p.y - p.r).toFixed(1)}px`; b.style.setProperty('--d', `${d.toFixed(0)}px`); b.style.setProperty('--vo', `${(Math.min(5, 2.6 + 60 / d)).toFixed(1)}px`); b.dataset.t = d > 118 ? 'g' : d > 84 ? 'm' : 'p'; }); poe();
  const letras = () => { const c = B.map((b) => getComputedStyle(b).backgroundColor), k = c.map(corClara), escuro = document.documentElement.dataset.theme === 'oled' && k.filter(Boolean).length > 1; B.forEach((b, i) => b.classList.toggle('clara', escuro || k[i])); }; letras(); setTimeout(letras, 600); // de novo depois da troca de tema: no meio dela a cor lida ainda não é a final
  const w = el.closest('.card'), fr = w.querySelector('.bh-f'); let on = null, mao = null, raf = 0, ant = 0, andou = false;
  const passo = (t) => { raf = 0; if (!el.isConnected) return; const dt = Math.min(0.032, ant ? (t - ant) / 1000 : 0.016); ant = t; let anda = !!mao;
    N.forEach((p, i) => { const alvo = i === on ? 1.07 : 1; p.k += (alvo - p.k) * 0.2; if (Math.abs(alvo - p.k) > 0.002) anda = true; if (mao && mao.i === i) { const nx = mao.x - p.x, ny = mao.y - p.y; p.vx = (nx - p.dx) / dt * 0.5; p.vy = (ny - p.dy) / dt * 0.5; p.dx = nx; p.dy = ny; return; } p.vx += (-90 * p.dx - 11 * p.vx) * dt; p.vy += (-90 * p.dy - 11 * p.vy) * dt; p.dx += p.vx * dt; p.dy += p.vy * dt; });
    for (let z = 0; z < 3; z++) for (let a = 0; a < N.length; a++) for (let b = a + 1; b < N.length; b++) { const p = N[a], q = N[b], x = q.x + q.dx - p.x - p.dx, y = q.y + q.dy - p.y - p.dy, d = Math.hypot(x, y) || 1, falta = p.r * p.k + q.r * q.k + 3 - d; if (falta <= 0) continue; const ma = mao && mao.i === a ? 0 : q.r * q.r, mb = mao && mao.i === b ? 0 : p.r * p.r, m = ma + mb || 1, fa = falta * ma / m, fb = falta * mb / m; p.dx -= x / d * fa; p.dy -= y / d * fa; q.dx += x / d * fb; q.dy += y / d * fb; const j = falta * 6; p.vx -= x / d * j * ma / m; p.vy -= y / d * j * ma / m; q.vx += x / d * j * mb / m; q.vy += y / d * j * mb / m; }
    if (N.some((p) => Math.abs(p.vx) + Math.abs(p.vy) > 1.5 || (Math.abs(p.dx) + Math.abs(p.dy) > 0.2 && on == null))) anda = true; poe(); if (anda) raf = requestAnimationFrame(passo); else ant = 0; };
  const roda = () => { if (!raf && !fxCalmo()) raf = requestAnimationFrame(passo); };
  const liga = (i) => { const k = i == null ? null : +i; if (k === on) return; on = k; w.classList.toggle('foco', i != null); w.querySelectorAll('[data-b]').forEach((x) => x.classList.toggle('on', i != null && x.dataset.b === String(i))); if (fr) fr.innerHTML = BH_F[on || 0]; roda(); };
  w.onpointerover = (e) => { const x = e.target.closest('[data-b]'); if (!mao) liga(x ? x.dataset.b : null); }; w.onpointerleave = () => { if (!mao) liga(null); }; w.onfocusin = (e) => { const x = e.target.closest('[data-b]'); if (x) liga(x.dataset.b); }; w.onfocusout = () => liga(null);
  const aqui = (e) => { const q = el.getBoundingClientRect(); return [e.clientX - q.left, e.clientY - q.top]; };
  el.onpointerdown = (e) => { const x = e.target.closest('.bh-b'); if (!x || e.button || e.pointerType === 'touch' || fxCalmo()) return; const i = +x.dataset.b, [px, py] = aqui(e), p = N[i], ox = p.x + p.dx - px, oy = p.y + p.dy - py; andou = false;
    const move = (m) => { const [mx, my] = aqui(m); if (!mao && Math.hypot(mx - px, my - py) < 6) return; if (!mao) { andou = true; el.classList.add('leva'); } mao = { i, x: Math.max(0, Math.min(W, mx + ox)), y: Math.max(0, Math.min(H, my + oy)) }; roda(); };
    const solta = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', solta); removeEventListener('pointercancel', solta); mao = null; el.classList.remove('leva'); roda(); }; addEventListener('pointermove', move); addEventListener('pointerup', solta); addEventListener('pointercancel', solta); };
  el.addEventListener('click', (e) => { if (andou) { e.preventDefault(); e.stopPropagation(); andou = false; } }, true); el.ondragstart = () => false;
}

/* ---------- limites por área: um anel por categoria, com o ícone dentro ---------- */
function limitesAneis(L) {
  const R = 44, c = 2 * Math.PI * R;
  return `<div class="lr">${L.map((x) => { const u = Math.min(1, x.uso), ex = Math.min(1, Math.max(0, x.uso - 1)); return `<button type="button" class="lr-b ${x.sit}" data-act="g-limite" data-area="${esc(x.area)}" title="Alterar o limite de ${esc(x.area)}"><span class="lr-a"><svg viewBox="0 0 108 108" aria-hidden="true"><circle class="t" cx="54" cy="54" r="${R}"/>${u < 0.004 ? '' : `<circle class="p" cx="54" cy="54" r="${R}" stroke-dasharray="${(u * c).toFixed(1)} ${c.toFixed(1)}"/>`}${ex ? `<circle class="e" cx="54" cy="54" r="${R}" stroke-dasharray="${Math.max(3, ex * c).toFixed(1)} ${c.toFixed(1)}"/>` : ''}</svg>${basCatIc(x.area)}</span>
    <b>${esc(x.area)}</b><strong>${x.sit === 'passou' ? `${brl0(-x.falta)} acima` : `${brl0(x.falta)} livres`}</strong><small>${brl0(x.gasto)} de ${brl0(x.limite)}</small></button>`; }).join('')}</div>`;
}

/* ---------- se você continuar assim ---------- */
const PJ_ANOS = [5, 10, 20, 30]; let PJ = null; // a conta do último desenho, para o mouse não refazer nada
function wProjecao() {
  const A = analiseAtual(), ini = A.carteira.total, ap = A.aporte.mediaMes, tx = +S.profile.retornoAnual || 0; if (!(ini > 0 || ap > 0)) return '';
  const n = S.pjAnos || 10, P = E.seContinuar({ inicial: ini, aporte: ap, taxa: tx, anos: n }), mx = P.final || 1, av = P.vira == null ? null : NOW_Y + Math.floor((NOW_M + P.vira) / 12), kv = P.vira ? Math.ceil(P.vira / 12) : 0;
  PJ = P; const nota = P.vira === 0 ? 'O rendimento já passa o que você investe por mês.' : av && kv <= n ? `Em <b>${av}</b>, o rendimento passa o que você investe por mês.` : av ? `A virada vem em <b>${av}</b>: o rendimento passa o que você investe por mês.` : '';
  return `<section class="card pj" id="pj"><div class="c-h"><h3>Se você continuar assim</h3><div class="seg" role="group" aria-label="Prazo">${PJ_ANOS.map((a) => `<button type="button" data-pj="${a}" class="${a === n ? 'on' : ''}" aria-pressed="${a === n}">${a} anos</button>`).join('')}</div></div>
    <div class="pj-t"><div class="pj-v"><b class="num">${brl0(P.final)}</b><span>${`em ${NOW_Y + n}`}</span></div><ul><li class="a"><i></i>Do seu bolso<b>${brl0(P.bolso)}</b></li><li class="b"><i></i>Rendimento<b>${brl0(P.juros)}</b></li></ul></div>
    <div class="pj-g" style="--n:${P.anos.length}">${P.anos.map((q) => `<span class="pj-c${q.ano === kv ? ' vira' : ''}" data-k="${q.ano - 1}" style="--i:${q.ano}" tabindex="-1"><i style="height:${(q.total / mx * 100).toFixed(2)}%"><u style="height:${(q.juros / q.total * 100).toFixed(2)}%"></u></i><small>${n > 10 && q.ano % 5 ? '' : NOW_Y + q.ano}</small></span>`).join('')}</div>
    <p class="pj-n keep">${nota}</p><p class="cap keep disc">${brl0(ap)} por mês e retorno hipotético de ${fmt1(tx)}% ao ano, sem inflação. Ilustração, sem promessa de resultado.</p></section>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-pj]'); if (!b) return; S.pjAnos = +b.dataset.pj; const c = document.getElementById('pj'); if (c) { c.outerHTML = famComFiltro(wProjecao); const d = document.getElementById('pj'); d.classList.add('nasce'); d.querySelector('[aria-pressed="true"]').focus({ preventScroll: true }); } });
document.addEventListener('pointerover', (e) => { // passar pelos anos mostra o valor daquele ano no próprio cartão
  const c = document.getElementById('pj'); if (!c || !e.target.closest) return; const x = e.target.closest('.pj-c'); if (!x && !c._k) return; if (x && !c.contains(x)) return;
  const q = PJ && PJ.anos[x ? +x.dataset.k : PJ.anos.length - 1]; c._k = !!x; if (!q) return;
  c.classList.toggle('foco', !!x); c.querySelectorAll('.pj-c').forEach((y) => y.classList.toggle('on', y === x)); c.querySelector('.pj-v b').textContent = brl0(q.total); c.querySelector('.pj-v span').textContent = `em ${NOW_Y + q.ano}`; c.querySelector('.pj-t .a b').textContent = brl0(q.bolso); c.querySelector('.pj-t .b b').textContent = brl0(q.juros);
});

/* ---------- o que os proventos já pagam ---------- */
function wPagam(mes) {
  const K = E.contasMes({ despesas: S.plan.despesas, carry: E.carryItems(S.plans, S.year), ano: S.year, mes: mesRef() }), fixas = K.itens.filter((x) => !x.parcela), [pd, pa] = perIntervalo(), ja = new Set(fixas.map((x) => x.area)), areas = fixas.length >= 4 ? [] : areasDe2(S.plan, planCtx().carry, S.year, pd, pa).filter((a) => !ja.has(a.label)).slice(0, 6 - fixas.length).map((a) => ({ nome: a.label, valor: E.r2(a.value / (pa - pd + 1)), deArea: true })), P = E.proventosPagam({ mes, contas: fixas.concat(areas) }), L = P.contas.slice(0, 6),  ok = P.contas.filter((c) => c.p >= 1);
  const mxP = Math.max(1, ...L.map((c) => c.valor)), t = !P.contas.length ? '' : !(mes > 0) ? 'O primeiro provento já começa a encher o primeiro pote.' : ok.length === P.contas.length ? areas.length ? 'Os proventos já pagam tudo isto, todo mês.' : 'Os proventos já pagam todas as suas contas do mês.' : ok.length ? `Os proventos já pagam <b>${esc(ok.length > 2 ? `${ok.length} contas` : ok.map((c) => c.nome).join(' e '))}</b> todo mês.` : `Os proventos já pagam <b>${pct(P.prox.p)}</b> de ${esc(P.prox.nome)}.`;
  return `<section class="card pg"><div class="c-h"><h3>O que os proventos já pagam</h3></div>${L.length ? `<p class="pg-f keep">${t}</p><ul class="pg-l">${L.map((c, i) => `<li class="${c.p >= 1 ? 'ok' : c === P.prox ? 'vez' : ''}" style="--p-n:${c.p.toFixed(3)};--hp:${(0.34 + 0.66 * Math.sqrt(c.valor / mxP)).toFixed(3)};--i:${i}"><span class="pg-p" aria-hidden="true"><i></i>${c.p >= 1 ? icn('check') : ''}</span>${c.deArea ? `<span class="ar-ic">${basCatIc(c.nome)}</span>` : instIcone(c.inst)}<b title="${esc(c.nome)}">${esc(c.nome)}</b><small>${brl0(c.valor)}</small></li>`).join('')}</ul>
    ${P.prox && mes > 0 ? `<p class="kpi-s keep">Com mais <b>${brl0(P.falta)}</b> por mês, ${esc(P.prox.nome)} se paga sozinha.</p>` : ''}` : `<div class="vz-c">${sxMolde('barras')}<p class="empty-s">Cadastre as contas que se repetem em Gastos para ver quais os proventos já pagam.</p></div>`}</section>`;
}
/* ---------- entradas: com quanto dá para contar (o pior mês é o chão) contra o que sai todo mês ---------- */
function chaoRenda(R) {
  if (!(R.max > 0)) return `<div class="vz-c">${sxMolde('barras')}<p class="empty-s">Com a primeira entrada, o seu chão aparece aqui.</p></div>`;
  const g = Math.max(0, R.mediaMes - R.sobraMes), T = Math.max(R.max, g) * 1.02, y = (v) => 100 - v / T * 100, ALT = 250, alt = 44;
  const lado = (L) => { const c = L.map((q) => Math.min(ALT - alt, Math.max(0, y(q.v) / 100 * ALT - alt / 2))); for (let i = 1; i < c.length; i++) c[i] = Math.max(c[i], c[i - 1] + alt); const over = c.length ? c[c.length - 1] + alt - ALT : 0; if (over > 0) { c[c.length - 1] -= over; for (let i = c.length - 2; i >= 0; i--) c[i] = Math.min(c[i], c[i + 1] - alt); } return L.map((q, i) => Object.assign(q, { top: c[i], de: y(q.v) / 100 * ALT })); };
  const ent = lado([{ n: 'Melhor mês', v: R.max }, { n: 'Média', v: R.media }, { n: 'Mês mais fraco', v: R.min, f: 1 }].filter((q, i, a) => !i || q.v < a[i - 1].v - 1 || q.f)), sai = lado([{ n: 'Gastos', v: g }, { n: 'Contas fixas', v: R.fixosMes || 0 }].filter((q) => q.v > 0));
  const fio = (q, e) => { const m = q.top + alt / 2; return `<path d="${e ? `M0 ${m.toFixed(1)}H8L22 ${q.de.toFixed(1)}H30` : `M0 ${q.de.toFixed(1)}H8L22 ${m.toFixed(1)}H30`}"/>`; };
  const col = (L, e) => `<svg class="ch-f" width="30" height="${ALT}" aria-hidden="true">${L.map((q) => fio(q, e)).join('')}</svg>`, rot = (L, e) => `<ul class="ch-r${e ? ' e' : ''}">${L.map((q) => `<li class="${q.f ? 'f' : ''}" style="top:${q.top.toFixed(1)}px"><small>${q.n}</small><b>${brl0(q.v)}</b></li>`).join('')}</ul>`;
  const t = S.C.receita.filter((v) => v > 0).length < 2 ? 'Só um mês tem entrada até agora. Com mais meses, aparece aqui com quanto dá para contar.' : !(R.min > 0) ? `Teve mês sem entrada nenhuma: a reserva é quem segura as contas.` : !(g > 0) ? `Mesmo no mês mais fraco entram <b>${brl0(R.min)}</b>.` : R.min >= g ? `Mesmo no mês mais fraco entram <b>${brl0(R.min)}</b>: cobre os gastos e sobram ${brl0(R.min - g)}.` : R.min >= R.fixosMes ? `O mês mais fraco paga as contas fixas, mas faltam <b>${brl0(g - R.min)}</b> para o resto dos gastos.` : `O mês mais fraco não paga nem as contas fixas: faltam <b>${brl0(R.fixosMes - R.min)}</b>.`;
  return `<p class="pg-f keep">${t}</p><div class="ch" style="height:${ALT}px">${rot(ent, 1)}${col(ent, 1)}<div class="ch-c" role="img" aria-label="Do mês mais fraco ao melhor mês"><i class="v" style="top:${y(R.max).toFixed(2)}%"></i><i class="c" style="top:${y(R.min).toFixed(2)}%"></i>${sai.map((q) => `<u style="top:${y(q.v).toFixed(2)}%"></u>`).join('')}</div>${col(sai)}${rot(sai)}</div>`;
}

/* ---------- para estudar: um número grande, o que ele quer dizer e dez bolinhas para a proporção ---------- */
const ES_TOM = { warn: 'Vale olhar', ok: 'Em dia', info: 'Para saber' };
function estudaHtml(L) { // L: [{ t, n, h, x, p }]
  return `<section class="card study"><div class="c-h"><h3>Para estudar</h3></div><ul class="es" data-n="${L.length}">${L.map((q) => `<li class="${q.t}"><span class="es-t">${ES_TOM[q.t]}</span><b class="es-n">${q.n}</b>${q.p == null ? '' : `<span class="es-d" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i style="--p-n:${Math.max(0, Math.min(1, q.p * 10 - i)).toFixed(2)}"></i>`).join('')}</span>`}<h4>${q.h}</h4><p>${q.x}</p></li>`).join('')}</ul></section>`;
}
/* ---------- carteira: o nível (a bolha no meio está no alvo) e o aporte fatiado ---------- */
const alvoTxt = (v) => (v > 0.004 ? `alvo ${fmtPct(v)}` : 'sem alvo');
function nivelClasses(K, tudo) { // no cartão, as cinco mais longe do alvo
  const T = K.classes, L = tudo ? T : T.slice().sort((a, b) => Math.abs(b.atual - b.alvo) - Math.abs(a.atual - a.alvo)).slice(0, 5); VT.nivel = () => ['O nível da carteira', nivelClasses(K, true)]; const D = Math.max(6, ...L.map((c) => Math.max(Math.abs(c.atual - c.alvo), Math.abs(c.depois - c.alvo)))), x = (v) => (50 + v / D * 41).toFixed(2), pt = (v) => `${fmt1(Math.abs(v))} ${Math.abs(v) < 1.95 && Math.abs(v) >= 0.95 ? 'ponto' : 'pontos'}`;
  const pior = L.slice().sort((a, b) => Math.abs(b.atual - b.alvo) - Math.abs(a.atual - a.alvo))[0], dp = pior ? pior.atual - pior.alvo : 0, tem = L.some((c) => c.sug > 0);
  return `<p class="pg-f keep">${Math.abs(dp) < 0.5 ? 'Tudo no nível: cada classe está no alvo.' : `<b>${esc(pior.classe)}</b> é quem mais saiu do nível: ${pt(dp)} ${dp > 0 ? 'acima' : 'abaixo'} do alvo.`}</p>
    <div class="nv-h" aria-hidden="true"><span>Falta</span><span>No alvo</span><span>Passou</span></div><ul class="nv-l">${L.map((c) => { const d = c.atual - c.alvo, e = c.depois - c.alvo, ok = Math.abs(d) < 0.5; return `<li><div><b>${esc(c.classe)}</b><small>${c.atual > 0.004 ? fmtPct(c.atual) : '0%'} hoje, ${alvoTxt(c.alvo)}</small></div>
      <span class="nv-t${ok ? ' ok' : ''}" role="img" aria-label="${ok ? 'No alvo' : `${pt(d)} ${d > 0 ? 'acima' : 'abaixo'} do alvo`}">${tem && Math.abs(e - d) > 0.3 ? `<i class="nv-r" style="left:${x(e)}%"></i>` : ''}<i class="nv-b" style="left:${x(d)}%;--bc:${corClasse(K, c.classe)}"></i></span></li>`; }).join('')}</ul>${tem ? '<p class="nv-p keep"><i class="nv-r"></i>Onde fica depois deste aporte</p>' : ''}${L.length < T.length ? vtBotao('nivel', `Ver as ${T.length} classes`) : ''}`;
}
function aporteFatias(cm, K) { // cada fatia tem a largura do que vai para o ativo
  const t = E.sum(cm.map((i) => i.sug)); let x = 0; if (!(t > 0)) return '';
  return `<ul class="mapa fatias">${cm.map((i) => { const w = i.sug / t * 100, l = x; x += w; return `<li style="left:${l.toFixed(3)}%;top:0;width:${w.toFixed(3)}%;height:100%"><button class="mp-b" style="--bc:${corClasse(K, i.classe)}" data-act="cot-abrir" data-v="${esc(i.nome)}" aria-label="${esc(i.nome)}: ${brl0(i.sug)}"><span class="mp-n"><b>${esc(i.nome)}</b></span><span class="mp-v"><b>${brl0(i.sug)}</b></span></button></li>`; }).join('')}</ul>`;
}
/* ---------- você contra você: do mês mais barato ao mais caro, acima e abaixo do seu normal ---------- */
function euContraMim(serie, m, F) {
  const O = E.mesesOrdenados(serie, m), n = O.meses.length, dif = F.atual - F.mediana, mx = Math.max(1, ...O.meses.map((x) => Math.abs(x.v - F.mediana))), alto = dif > 0;
  const lugar = O.caro == null ? '' : O.caro === 1 ? 'É o mês mais caro até aqui.' : O.barato === 1 ? 'É o mês mais barato até aqui.' : O.caro <= n / 2 ? `É o ${O.caro}º mais caro entre ${n} meses.` : `É o ${O.barato}º mais barato entre ${n} meses.`;
  const cima = Math.max(0, ...O.meses.map((x) => x.v - F.mediana)) / mx, baixo = Math.max(0, ...O.meses.map((x) => F.mediana - x.v)) / mx, H = 168, up = Math.max(26, H * cima / (cima + baixo || 1)), dn = Math.max(26, H - up);
  return `<div class="eu-t"><p class="eu-n ${alto ? 'warn' : 'pos'}"><b>${Math.abs(dif) < 1 ? 'Igual' : brl0(Math.abs(dif))}</b> ${Math.abs(dif) < 1 ? 'ao seu normal' : alto ? 'acima do seu normal' : 'abaixo do seu normal'}</p><p class="eu-s keep">${cap(MES_LONGO[m])} está em ${brl0(F.atual)}. ${lugar}</p></div>
    <div class="eu${fxNovo('eu', [m, F.atual, n].join()) ? ' nasce' : ''}" style="--n:${n};--up:${up.toFixed(0)}px;--dn:${dn.toFixed(0)}px"><span class="eu-l" aria-hidden="true"></span><ul>${O.meses.map((x, i) => { const d = x.v - F.mediana, h = Math.max(6, Math.abs(d) / mx * (d >= 0 ? up : dn) * (d >= 0 ? 1 / (cima || 1) : 1 / (baixo || 1))); return `<li class="${d >= 0 ? 'c' : 'b'}${x.m === m ? ' eu-h' : ''}" style="--i:${i};--h:${Math.min(h, d >= 0 ? up : dn).toFixed(1)}px" tabindex="0" aria-label="${MES_LONGO[x.m]}: ${brl0(x.v)}"><i></i><em>${brl0(x.v)}</em><small>${MES[x.m]}</small></li>`; }).join('')}</ul></div>
    <p class="eu-p keep"><i></i>Seu normal: <b>${brl0(F.mediana)}</b> por mês</p>`;
}
/* ---------- quanto aportei: cada tijolo é um mês de meta ---------- */
function muroMeta(metas, total) {
  const Q = E.metaCoberta(metas, total); if (!Q.meses.length) { const [de, ate] = perIntervalo(); Q.meses = MES.map((_, m) => ({ m, meta: 0, p: 0 })).slice(de, ate + 1); } /* sem meta, o muro fica no molde */ const nx = Math.min(4, Math.ceil(Q.extra - 0.005)), agora = S.year === NOW_Y ? NOW_M : -1;
  const L = Q.meses.map((x) => ({ n: MES[x.m], p: x.p, t: x.meta > 0 ? `${MES_LONGO[x.m]}: ${pct(x.p)} da meta de ${brl0(x.meta)}` : `${MES_LONGO[x.m]}: sem meta`, a: x.m === agora })).concat(Array.from({ length: Math.max(0, nx) }, (_, i) => ({ n: '+' + (i + 1), p: Math.min(1, Q.extra - i), x: 1, t: 'Além da meta' })));
  const c = Q.meses.length < 4 ? Q.meses.length : 4, fil = []; for (let i = 0; i < L.length; i += c) fil.push(L.slice(i, i + c));
  return `<div class="mu${fxNovo('mu', total + '|' + Q.meses.length) ? ' nasce' : ''}" role="img" aria-label="${Q.meses.filter((x) => x.p >= 1).length} de ${Q.meses.length} meses de meta completos">${fil.map((f, r) => `<div class="mu-f" style="--c:${c}">${f.map((x, k) => `<span class="mu-t${x.x ? ' x' : ''}${x.p > 0.45 ? ' cheio' : x.p > 0.02 ? ' pouco' : ''}${x.a ? ' ag' : ''}" style="--p:${(x.p * 100).toFixed(0)}%;--i:${r * c + k}" title="${esc(x.t)}"><i></i><b>${x.n}</b></span>`).join('')}</div>`).reverse().join('')}</div>`;
}
/* ---------- disponível para aportar: o molde do mês, com o que já é massinha e o que falta encher ---------- */
function moldeSobra(D, redondo) {
  const a = Math.max(0, D.aportado - D.excedente), x = D.excedente >= 0.005 ? D.excedente : 0, d = D.disponivel >= 0.005 ? D.disponivel : 0;
  if (redondo) return `<div class="so"><div class="so-a so-ok"><small>${I.check}Tudo investido</small><b>${cent(brl(D.aportado))}</b></div></div>`;
  return `<div class="so">${a > 0 ? `<div class="so-a" style="flex-grow:${a.toFixed(2)}"><small>Já investido</small><b>${cent(brl(a))}</b></div>` : ''}${x ? `<div class="so-a so-x" style="flex-grow:${x.toFixed(2)}"><small>Passou da sobra</small><b>${cent(brl(x))}</b></div>` : ''}${d || !(a + x) ? `<button class="so-d" data-act="aporte-novo" style="flex-grow:${(d || 1).toFixed(2)}"><small>${d ? 'Ainda disponível' : 'Nada sobrou até aqui'}</small><b>${cent(brl(d))}</b><span>${I.plus}Novo aporte</span></button>` : ''}</div>`;
}

/* ---------- número da independência: o ano em 365 dias, com os que os proventos já pagam acesos ---------- */
function anoPago(cob) {
  const d = Math.max(0, Math.min(365, (cob || 0) * 365)), n = Math.floor(d + 0.05), h = Math.round(d * 24), q = n >= 365 ? 'O ano inteiro' : n >= 1 ? `${n} ${n === 1 ? 'dia' : 'dias'}` : h >= 1 ? `${h} ${h === 1 ? 'hora' : 'horas'}` : 'Quase nada';
  const C = 27, P = 14; let c = ''; for (let i = 0; i < 365; i++) c += `<circle cx="${(i % C) * P + 7}" cy="${Math.floor(i / C) * P + 7}" r="${i < n ? 5.4 : 4.6}"${i < n ? ` class="a" style="--i:${Math.min(i, 60)}"` : ''}/>`;
  return `<p class="ap-n keep"><b>${q}</b> ${n >= 365 ? 'já sai dos proventos' : `do seu ano já ${n === 1 || (n < 1 && h === 1) || q === 'Quase nada' ? 'sai' : 'saem'} dos proventos`}</p><svg class="ap-g${fxNovo('ap', n) ? ' nasce' : ''}" viewBox="0 0 ${C * P} ${Math.ceil(365 / C) * P}" role="img" aria-label="${n} de 365 dias pagos pelos proventos">${c}</svg>`;
}

const formasDesenha = () => { drawRio(); drawBolhas(); drawPecas(); };
