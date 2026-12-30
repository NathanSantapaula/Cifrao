/* As outras respostas vivas da conversa (o comum está em viva.js). Cada pergunta tem a sua forma:
   - meses: quanto foi, mês a mês. Colunas de pontos e uma lente que segue o dedo; tocar noutra categoria refaz os pontos.
   - cortar: "e se eu cortar 20% de Alimentação?". O gasto é uma barra só, e a alça é o corte: o que volta e o que continua.
   - compra: "posso comprar algo de R$ 2.000?". Os próximos meses como copos: cada um mostra quanto da sobra a parcela toma.
   - dividir: "dividir 180 por 4". O disco repartido entre as pessoas, com a sua fatia para fora.
   - ritmo: "quanto posso gastar hoje?". O dinheiro do mês descendo dia a dia até sobrar ou acabar.
   Nada é gravado aqui: os botões levam às telas de verdade ou à próxima pergunta. */
'use strict';
vvVoz({
  consultivo: { ia_vv_gasto: 'Com {area}, foram {gasto} em {quando}. Sua média é de {media} por mês.', ia_vv_gasto_zero: 'Não encontrei gastos com {area} em {quando}.', ia_vv_cortar: 'Cortando {pct} de {area}, voltam {valor} por mês. Arraste para testar outros cortes.', ia_vv_cortar_nada: 'Ainda não há gastos registrados para eu sugerir um corte.', ia_vv_dividir: 'Dá {cada} para cada pessoa. Mude quantas são e veja a sua parte.' },
  direto: { ia_vv_gasto: '{area}: {gasto} em {quando}. Média: {media} por mês.', ia_vv_gasto_zero: 'Nada com {area} em {quando}.', ia_vv_cortar: '{pct} a menos em {area}: {valor} por mês de volta.', ia_vv_cortar_nada: 'Sem gastos registrados ainda.', ia_vv_dividir: '{cada} para cada um.' },
  parceiro: { ia_vv_gasto: 'Com {area} foram {gasto} em {quando}. Normalmente dá {media} por mês.', ia_vv_gasto_zero: 'Nada com {area} em {quando}, viu.', ia_vv_cortar: 'Tirando {pct} de {area}, voltam {valor} todo mês. Arrasta aí!', ia_vv_cortar_nada: 'Anota uns gastos aí que eu te mostro onde cortar.', ia_vv_dividir: 'Fica {cada} pra cada um. Muda a galera e vê a sua parte.' },
  acolhedor: { ia_vv_gasto: 'Com {area}, foram {gasto} em {quando}. Em geral ficam {media} por mês.', ia_vv_gasto_zero: 'Não achei nenhum gasto com {area} em {quando}!', ia_vv_cortar: 'Cortando {pct} de {area}, voltam {valor} todo mês. Arraste e veja!', ia_vv_cortar_nada: 'Anote alguns gastos e eu mostro onde dá para aliviar!', ia_vv_dividir: 'Fica {cada} para cada um! Mude as pessoas e veja a sua parte.' },
});
['cortar', 'gasto_em', 'dividir', 'juntar'].forEach((k) => IA_NUM.add(k));
const VV_FICHAS = { dividir: 'Dividir R$ 180 por 4', cortar: 'O que eu posso cortar?', juntar: 'Quando chego a R$ 100 mil?' }; // sugestões da tela inicial

// gastos de um mês (índice ano × 12 + mês) de uma categoria, de uma loja ou de tudo; ou entradas e proventos
function vvValor(s, i) {
  if (s.met) return iaqVal(s.met, i) || 0; if (s.lj) { const p = S.plans[Math.floor(i / 12)]; return p ? E.r2((p.lancamentos || []).reduce((t, l) => { const d = E.parseDataISO(l.data); return t + (d && d.mes === i % 12 && E.norm(l.desc) === E.norm(s.lj) ? +l.valor || 0 : 0); }, 0)) : 0; }
  const g = iaqCats({ a: i, b: i }); return s.a ? g[s.a] || 0 : E.r2(Object.values(g).reduce((t, x) => t + x, 0));
}
const vvMedia = (V) => { const L = V.filter((x) => x > 0); return L.length ? L.reduce((t, x) => t + x, 0) / L.length : 0; };
const vvPct = (x) => `${Math.round(Math.abs(x) * 100)}%`;

VV.meses = {
  nome: 'Mês a mês', rot: 'Mês', trilho: false, de: 'gasto_em', dur: 1100,
  leva: (r) => (r.chave === 'ia_gastos' ? { a: r.vars.area, m: 11 } : r.chave === 'ia_renda' ? { met: 'entradas', m: 11 } : r.chave === 'ia_prov' ? { met: 'dividendos', m: 11 } : null),
  entende(x, d, q) {
    IAQ_C = {}; const s = { a: x.area || null, lj: x.loja || null }, P = iarPeriodo(E.norm(q)), h = iaqHoje(); let t = 0; for (let i = P.a; i <= P.b; i++) t += vvValor(s, i); s.m = P.b > h - 12 && P.b <= h ? P.b - h + 11 : 11;
    const V = this.conta(s), nome = x.area || x.loja; return { r: { id: 'gasto_em', chave: t > 0 ? 'ia_vv_gasto' : 'ia_vv_gasto_zero', vars: { area: nome, gasto: E.r2(t), quando: P.rot, media: V.media }, sug: ['gastos', 'orcamento'] }, viva: V.top > 1 ? s : null };
  },
  conta(s) {
    IAQ_C = {}; const h = iaqHoje(), V = Array.from({ length: 12 }, (_, i) => vvValor(s, h - 11 + i)), top = Math.max(1, ...V);
    const g = s.met || s.lj ? null : iaqCats({ a: h - 2, b: h }); return { z: 0, n: 11, meia: true, g: 3, V, top, h, media: vvMedia(V.slice(0, 11)) || V[11], cats: g ? Object.keys(g).filter((k) => g[k] > 0).sort((a, b) => g[b] - g[a]).slice(0, 4) : [] };
  },
  textos(s, c) {
    const i = c.h - 11 + s.m, x = c.V[s.m], d = c.media ? x / c.media - 1 : 0, mes = MES_LONGO[i % 12], ano = Math.floor(i / 12) !== NOW_Y ? ` de ${Math.floor(i / 12)}` : '', v = brl0(x);
    const t = `em ${mes}${ano}${s.m === 11 ? ', até hoje' : !x || Math.abs(d) < 0.03 ? '' : ` · ${vvPct(d)} ${d > 0 ? 'acima' : 'abaixo'} da média`}`; return { v, t, a: `${t}: ${v}` };
  },
  topo: (s) => `<span class="vm-n">${s.met ? icn(s.met === 'entradas' ? 'carteira' : 'moeda') : s.lj ? icn('carteira') : s.a ? basCatIc(s.a) : icn('carteira')}<b data-vm-n translate="no">${esc(s.met ? (s.met === 'entradas' ? 'Entradas' : 'Proventos') : s.lj || s.a || 'Tudo')}</b></span>`,
  graf: (s, c) => `<div class="vm-p">${c.V.map((x, j) => `<i class="${j === s.m ? 'sel' : ''}" style="--l:${x > 0 ? Math.max(1, Math.round((x / c.top) * 9)) : 0}"><s></s><em>${E.MES[(c.h - 11 + j) % 12]}</em></i>`).join('')}</div>`,
  pe: (s, c) => (c.cats.length > 1 ? `<div class="vm-ch" role="group" aria-label="Trocar de categoria">${c.cats.concat(c.cats.includes(s.a) || !s.a ? [] : [s.a]).map((a) => `<button type="button" data-vv-bt="area" data-v="${esc(a)}" aria-pressed="${a === s.a}">${basCatIc(a)}<span>${esc(a)}</span></button>`).join('')}</div>` : ''),
  bt(s, c) { const i = c.h - 11 + s.m, ok = Math.floor(i / 12) === S.year; return s.met ? { t: s.met === 'entradas' ? 'Ver as entradas' : 'Ver os proventos', ir: () => iaxIr(s.met === 'entradas' ? 'entradas' : 'proventos') } : s.a ? { t: `Ver ${s.a}`, ir: () => vvAbre('categoria', ok ? { area: s.a, mes: i % 12 } : { area: s.a }) } : { t: 'Ver os gastos', ir: () => iaxIr('gastos') }; },
  segue: (s) => (s.met ? [] : s.a ? [`E se eu cortar 10% de ${s.a}?`] : ['O que eu posso cortar?']),
  move(o, m, antes, seco) { const L = o.cs || (o.cs = [...o.el.g.querySelectorAll('.vm-p > i')]); L[antes].classList.remove('sel'); L[m].classList.add('sel'); if (!seco) vvToque(o, false, o.c.V[m] / o.c.top); },
  botao(o, _, a) {
    if (o.s.a === a) return; o.s.a = a; basSom('carta'); basVibra(6); const c = this.conta(o.s); o.cs = null; o.el.g.querySelector('.vm-p').outerHTML = this.graf(o.s, c); o.sec.querySelector('.vm-n').outerHTML = this.topo(o.s); o.sec.querySelectorAll('.vm-ch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === a)));
    if (!vvCalmo()) o.el.g.querySelectorAll('.vm-p > i > s').forEach((x, j) => x.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: j * 22, easing: 'cubic-bezier(.3, 1.4, .5, 1)', fill: 'backwards' })); vvRefaz(o);
  },
};

VV.cortar = {
  nome: 'E se eu cortar?', rot: 'Quanto cortar', de: 'cortar',
  entende(x, d) {
    IAQ_C = {}; const h = iaqHoje(), g = iaqCats({ a: h - 3, b: h - 1 }), g0 = iaqCats({ a: h, b: h }), a = x.area || Object.keys(g).filter((k) => !/morad|aluguel|saude|educa/.test(E.norm(k))).sort((p, q) => g[q] - g[p])[0] || Object.keys(g0).sort((p, q) => g0[q] - g0[p])[0]; // sem dizer qual, a maior que dá para mexer
    const V = a ? [h - 3, h - 2, h - 1].map((i) => vvValor({ a }, i)) : [], base = Math.round(vvMedia(V) || g0[a] || 0); if (!(base > 0)) return { r: { id: 'cortar', chave: 'ia_vv_cortar_nada', sug: ['importar', 'gastos'] }, viva: null };
    return { r: { id: 'cortar', chave: 'ia_vv_cortar', vars: { area: a, pct: x.pct / 100, valor: (base * x.pct) / 100 }, sug: ['gastos', 'orcamento'] }, viva: { a, base, m: x.pct / 5 } };
  },
  conta: () => ({ z: 1, z0: 0, n: 20, A: 20, g: 2 }), volta: (s) => (s.base * s.m) / 20,
  textos(s) { const x = this.volta(s), v = brl0(x * 12), t = 'de volta em um ano'; return { v, t, l: `<span><i class="j"></i>${brl0(x)} voltam por mês</span><span><i class="a"></i>${brl0(s.base - x)} continuam</span>`, a: `${s.m * 5}% a menos: ${v} ${t}` }; },
  topo: (s) => `<span class="vm-n">${basCatIc(s.a)}<b data-vc-p>−${s.m * 5}%</b></span>`, graf: () => '',
  extra(o) { o.sec.querySelector('[data-vc-p]').textContent = `−${o.s.m * 5}%`; },
  bt(s) { const x = Math.max(10, Math.round(this.volta(s) / 10) * 10); return oculto() ? { t: `Limite de ${s.a}`, ir: () => vvAbre('limite', { area: s.a }) } : { t: `E se eu guardar ${brl0(x)} por mês?`, q: `E se eu guardar ${brl0(x)} por mês?` }; }, // a resposta puxa a próxima: o que voltou vira simulação
  nota: (s) => `Conta feita com a sua média em ${esc(s.a)} nos últimos três meses.`,
  segue(s) { return [`Muda o limite de ${s.a} para ${brl0(Math.round((s.base - this.volta(s)) / 10) * 10)}`]; },
  move(o, m, _, seco) { if (!seco) vvToque(o, m % 5 === 0, m / 20); if (!seco && m >= 10 && _ < 10) vvReage(o, ['uau', 'determinado']); },
};

// o que costuma sobrar no mês: a média dos três últimos com entrada (sem eles, este mês)
const vvSobra = (d) => { const C = d.C, S3 = [1, 2, 3].map((k) => d.mes - k).filter((i) => i >= 0 && +C.receita[i] > 0).map((i) => C.receita[i] - C.despesas[i]); return E.r2(Math.max(0, S3.length ? S3.reduce((t, x) => t + x, 0) / S3.length : C.receita[d.mes] - C.despesas[d.mes])); };
VV.compra = {
  nome: 'Em quantas vezes?', rot: 'Número de parcelas', trilho: false,
  leva(r, q, d) {
    if (r.id !== 'compra' || !(r.vars.valor > 0) || !d.C) return null; const livre = vvSobra(d);
    return { val: r.vars.valor, livre, m: Math.max(1, Math.min(12, r.vars.n || (livre > 0 ? Math.ceil((r.vars.valor / livre) * 2) : 1))) };
  },
  conta: (s) => ({ z: 1, n: 12, meia: true, g: 3, bom: s.livre > 0 && s.val / s.livre <= 6 ? Math.max(1, Math.ceil((s.val / s.livre) * 2)) : null }),
  textos(s) {
    const x = s.val / s.m, u = s.livre > 0 ? x / s.livre : null, v = s.m === 1 ? brl0(s.val) : `${s.m}× ${brl0(x)}`, t = `${s.m === 1 ? 'à vista, ' : ''}${u == null ? 'e não tem sobrado no mês' : u > 1 ? 'passa do que costuma sobrar no mês' : `toma ${vvPct(u)} do que costuma sobrar`}`;
    const c = this.conta(s); return { v, t, a: `${v}, ${t}`, s: c.bom ? `${c.bom === 1 ? 'À vista já' : `Em <b>${c.bom}×</b>`} toma até metade da sua sobra.` : '' };
  },
  topo: () => '', graf(s) { const u = s.livre > 0 ? s.val / s.m / s.livre : 1; return `<div class="vp-c${u > 1 ? ' passa' : ''}" style="--u:${Math.min(1, u).toFixed(3)}">${Array.from({ length: 12 }, (_, j) => `<i class="${j < s.m ? 'on' : ''}"><s></s><em>${E.MES[(NOW_M + j) % 12]}</em></i>`).join('')}</div>`; },
  bt: (s) => ({ t: s.m === 1 ? 'Anotar esta compra' : 'Anotar o parcelamento', ir: () => vvAbre('gasto', { valor: s.val, modo: s.m === 1 ? 'uma' : 'parc' }) }),
  nota: () => 'Sem contar juros: veja se a loja cobra no parcelado.',
  segue: (s) => [`E se eu guardar ${brl0(Math.max(50, Math.ceil(s.val / 6 / 50) * 50))} por mês?`, 'Quanto posso gastar hoje?'],
  move(o, m, antes, seco) {
    const u = o.s.livre > 0 ? o.s.val / m / o.s.livre : 2, p = o.pc || (o.pc = o.el.g.querySelector('.vp-c')), L = o.cs || (o.cs = [...p.children]); p.classList.toggle('passa', u > 1); L.forEach((x, j) => x.classList.toggle('on', j < m)); p.style.setProperty('--u', Math.min(1, u).toFixed(3)); if (seco) return;
    vvToque(o, false, m / 12); const c = o.c; if (c.bom && antes < c.bom && m >= c.bom) vvReage(o, ['sim', 'feliz', 've-ideia']); else if (u > 1 && o.s.val / antes / (o.s.livre || 1) <= 1) vvReage(o, ['opa', 'calculando']);
  },
};

/* o anel da conta em perspectiva, com espessura: cortes retos e vão igual (o desenho do anel da carteira); a sua fatia fica na frente e sobe */
function vdAnel(n) {
  const RX = 74, RY = 41, r0 = 0.44, D = 17, T = 6.28319, f = (x) => x.toFixed(1); const L = Array.from({ length: n }, (_, k) => { const m = T / 4 + (k * T) / n; return { k, m, a: m - T / n / 2, b: m + T / n / 2 }; }).sort((p, q) => Math.sin(p.m) - Math.sin(q.m) || q.k - p.k);
  return `<svg class="vd-g" viewBox="-92 -62 184 128" aria-hidden="true"><defs><linearGradient id="vd-t1" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" class="c1"/><stop offset="1" class="c2"/></linearGradient><linearGradient id="vd-t2" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" class="e1"/><stop offset="1" class="e2"/></linearGradient></defs><ellipse class="so" cx="0" cy="${D + 9}" rx="${RX + 6}" ry="${RY + 5}"/>${L.map(({ k, m, a, b }) => {
    const eu = k === 0, off = n === 2 ? 2.4 : 2 / Math.sin(T / n / 2) * 0.9, ox = Math.cos(m) * Math.min(7, off + (eu ? 2 : 0)), oy = Math.sin(m) * Math.min(7, off + (eu ? 2 : 0)) * (RY / RX) - (eu ? 14 : 0), P = (r, t, z) => `${f(ox + r * RX * Math.cos(t))} ${f(oy + r * RY * Math.sin(t) + z)}`, arco = (r, t, z, s) => `A${f(r * RX)} ${f(r * RY)} 0 ${b - a > T / 2 + 0.01 ? 1 : 0} ${s} ${P(r, t, z)}`;
    const quina = (t) => `<path class="q" d="M${P(r0, t, 0)} L${P(1, t, 0)} L${P(1, t, D)} L${P(r0, t, D)} Z"/>`, fora = [Math.max(a, 0), Math.min(b, T / 2)], fora2 = [Math.max(a, T), Math.min(b, T * 1.5)], par = ([p, q], r, cl) => (q > p + 0.01 ? `<path class="${cl}" d="M${P(r, p, 0)} A${f(r * RX)} ${f(r * RY)} 0 0 1 ${P(r, q, 0)} L${P(r, q, D)} A${f(r * RX)} ${f(r * RY)} 0 0 0 ${P(r, p, D)} Z"/>` : '');
    return `<g class="${eu ? 'eu' : ''}">${par([Math.max(a, T / 2), Math.min(b, T)], r0, 'n')}${Math.cos(a) < 0 ? quina(a) : ''}${Math.cos(b) > 0 ? quina(b) : ''}${par(fora, 1, 'p')}${par(fora2, 1, 'p')}<path class="t" d="M${P(1, a, 0)} ${arco(1, b, 0, 1)} L${P(r0, b, 0)} ${arco(r0, a, 0, 0)} Z"/><path class="l" d="M${P(0.985, a, 0.6)} ${arco(0.985, b, 0.6, 1)}"/></g>`; }).join('')}</svg>`;
}
VV.dividir = {
  nome: 'Dividir a conta', rot: 'Quantas pessoas', de: 'dividir',
  entende: (x) => ({ r: { id: 'dividir', chave: 'ia_vv_dividir', vars: { cada: E.r2((x.valor * (x.taxa ? 1.1 : 1)) / x.n) }, sug: ['posso_gastar', 'orcamento'] }, viva: { val: x.valor, taxa: x.taxa, m: x.n } }),
  conta: () => ({ z: 2, z0: 1, n: 12, A: 11, g: 2 }), cada: (s) => E.r2((s.val * (s.taxa ? 1.1 : 1)) / s.m),
  textos(s) { const v = brl(this.cada(s)), t = `para cada uma das ${s.m} pessoas`; return { v, t, a: `${s.m} pessoas: ${v} cada`, l: `<span>Conta de ${brl(s.val)}${s.taxa ? ` + ${brl(E.r2(s.val * 0.1))} de serviço` : ''}</span>` }; },
  topo: (s) => `<button type="button" class="vd-t" data-vv-bt="taxa" aria-pressed="${!!s.taxa}">+10%</button>`,
  graf: (s) => vdAnel(s.m),
  bt(s) { const x = this.cada(s); return { t: 'Anotar a minha parte', ir: () => vvAbre('gasto', { valor: x, modo: 'uma' }) }; },
  segue: () => ['Quanto posso gastar hoje?'],
  move(o, m, antes, seco) { o.el.g.innerHTML = this.graf(o.s); if (seco) return; vvToque(o, false, 1 - m / 14); if (vvCalmo()) return; o.el.g.querySelectorAll('.vd-g > g').forEach((g, j) => g.animate([{ transform: `translateY(${g.classList.contains('eu') ? 12 : m > antes ? -9 : 5}px)` }, { transform: 'none' }], { duration: 420, delay: j * 12, easing: 'cubic-bezier(.3, 1.7, .5, 1)', fill: 'backwards' })); },
  botao(o, _, __, b) { o.s.taxa = !o.s.taxa; b.setAttribute('aria-pressed', String(o.s.taxa)); basSom('dente'); basVibra(6); vvRefaz(o); },
};

// quantos anos a pessoa tem: perguntado antes da conta que depende disso (anResp, em modos.js). Cada traço do arco é um ano, dos 18 aos 90; os acesos já foram e a marca é a aposentadoria
VV.idade = {
  nome: 'A sua idade', rot: 'Quantos anos você tem', conta: () => ({ z: 18, n: 90, A: 73, g: 5 }), topo: () => '<button type="button" class="vd-t" data-vv-bt="depois">Agora não</button>',
  textos(s) { const f = 65 - s.m; return { v: `${s.m} anos`, t: f > 0 ? `${f === 1 ? 'Falta 1 ano' : `Faltam ${f} anos`} até os 65` : 'Hora de aproveitar o que construiu', a: `${s.m} anos` }; },
  graf(s) { let h = ''; for (let i = 18; i <= 90; i++) { const g = -90 + ((i - 18) / 72) * 180, m = i === 65; h += `<i class="${i <= s.m ? 'on' : ''}${i === s.m ? ' eu' : ''}${m ? ' ap' : ''}" style="transform:rotate(${g.toFixed(1)}deg) translateY(-112px)"></i>`; } return `<div class="vi">${h}<span class="vi-c"><b></b>65, a aposentadoria</span></div>`; },
  move(o, m, antes, seco) { const L = o.el.g.querySelectorAll('.vi > i'); L.forEach((e, k) => { const i = k + 18; e.classList.toggle('on', i <= m); e.classList.toggle('eu', i === m); }); if (!seco) vvToque(o, m % 10 === 0, (m - 18) / 72); },
  bt: (s) => (s.feito ? null : { t: `Tenho ${s.m} anos`, ir: () => iaEnviar(`Tenho ${s.m} anos`) }), botao: () => iaEnviar('Agora não'), nota: () => 'Fica na sua conta e não vai para a IA do Google. Você muda quando quiser em Dados pessoais.',
};

VV.ritmo = {
  nome: 'Como o mês termina', rot: 'Gasto por dia',
  leva(r, q, d) { if (!['ia_livre_hoje', 'ia_orc_ok', 'ia_prev_azul'].includes(r.chave) || !d.C) return null; const L = E.livreHoje({ C: d.C, hoje: { ano: d.ano, mes: d.mes, dia: d.dia } }); if (!(L.restante > 0)) return null;
    const p = L.restante / L.diasRestantes, q0 = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((x) => p / x <= 12) || 2000; return { rest: L.restante, dias: L.diasRestantes, dia: d.dia, mes: d.mes, u: q0, m: Math.max(1, Math.floor(p / q0)) }; },
  conta: (s) => ({ z: 0, n: Math.max(4, Math.ceil(((s.rest / s.dias) * 2) / s.u)), A: 0 }),
  fim(s) { const v = s.m * s.u, f = E.r2(s.rest - v * s.dias); return { v, f, acaba: f < 0 ? Math.min(s.dias, Math.ceil(s.rest / v)) : null }; },
  textos(s) { const x = this.fim(s), v = brl0(x.v), ult = s.dia + s.dias - 1; const fim = x.acaba ? `O dinheiro do mês acaba no dia <b>${s.dia + x.acaba - 1}</b>.` : x.f < 1 ? `Chega certinho ao dia <b>${ult}</b>.` : `Sobram <b>${brl0(x.f)}</b> no dia ${ult}.`; return { v, t: `por dia até o fim de ${MES_LONGO[s.mes]}`, s: fim, a: `${v} por dia. ${fim.replace(/<[^>]+>/g, '')}` }; },
  // a descida: um caminho só, cortado em dias por uma máscara (um atributo por passo, sem mexer em 31 colunas)
  ponta(s) { const x = this.fim(s); return x.f < 0 ? [(s.rest / (x.v * s.dias)) * 100, 100] : [100, 100 - (x.f / s.rest) * 100]; }, corda(s) { const [x, y] = this.ponta(s); return `M0 0 L${x.toFixed(1)} ${y.toFixed(1)}`; }, bola(s) { const [x, y] = this.ponta(s); return `left:${x.toFixed(1)}%;top:${(y * 0.76).toFixed(1)}px`; },
  linha(s) { const x = this.fim(s), fy = 100 - Math.max(0, x.f / s.rest) * 100, fx = x.f < 0 ? (s.rest / (x.v * s.dias)) * 100 : 100; return `M0 100 L0 0 L${fx.toFixed(1)} ${fy.toFixed(1)}${x.f < 0 ? '' : ' L100 100'} Z`; },
  topo: () => '', graf(s) { return `<div class="vr-g${this.fim(s).acaba ? ' acaba' : ''}" style="--n:${s.dias * Math.ceil(18 / s.dias)}"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="vr-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="c1"/><stop offset="1" class="c2"/></linearGradient></defs><rect width="100" height="100"/><path d="${this.linha(s)}"/></svg></div><svg class="smc-cd viva vr-c" viewBox="0 0 100 100" preserveAspectRatio="none">${['h', 'f', 'b'].map((k) => `<path class="${k}" d="${this.corda(s)}"/>`).join('')}</svg><i class="vr-b" style="${this.bola(s)}"></i><div class="vr-e"><span>hoje</span><span>dia ${s.dia + s.dias - 1}</span></div>`; },
  bt: () => ({ t: 'Anotar um gasto', ir: () => vvAbre('gasto', {}) }),
  segue: () => ['Onde mais gastei?', 'O que eu posso cortar?'],
  move(o, m, _, seco) { const g = o.gr || (o.gr = o.el.g.querySelector('.vr-g')), x = this.fim(o.s), antes = g.classList.contains('acaba'); g.querySelector('path').setAttribute('d', this.linha(o.s)); g.classList.toggle('acaba', !!x.acaba); const d = this.corda(o.s); o.el.g.querySelectorAll('.vr-c path').forEach((p) => p.setAttribute('d', d)); o.el.g.querySelector('.vr-b').style.cssText = this.bola(o.s); if (seco) return; vvToque(o, false, 1 - m / o.c.n); if (x.acaba && !antes) { if (o.dedo) basVibra([12, 40, 12]); vvReage(o, ['opa', 'chat-alerta', 'calculando']); } else if (!x.acaba && antes) vvReage(o, ['sim', 'feliz']); },
};
