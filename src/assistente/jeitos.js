/* Mais jeitos de responder na conversa (prefixo `jt`; o comum está em viva.js). Cada situação tem mais de um desenho, e o rodízio de `vvVez` nunca traz o mesmo duas vezes seguidas.
   Com a alça (arrastar):
   - vasos: passou do limite. A folga de uma categoria escorre por um cano e enche a que faltou; o botão muda os dois limites, com Desfazer.
   - vela: "se eu perder o emprego?". A vela é o dinheiro guardado: gastar menos por mês a deixa mais alta.
   - trabalho: "posso comprar?". O preço em dias de trabalho, um quadradinho por dia.
   - cortina: contra o mês passado. A cortina corre sobre as categorias: de um lado, este mês; do outro, o anterior.
   - degraus: quanto guardar por mês para um alvo. Mais tempo, mais degraus e cada um mais baixo.
   Com o toque ou outro gesto:
   - separa: passou do limite por causa de Pix e transferências. Dois espaços, o que é gasto e o que só trocou de conta; tocar passa de um para o outro, e o botão tira dos gastos, com Desfazer.
   - balanca: saiu mais do que entrou. Cada toque num peso corta um pouco daquela categoria, e a balança responde.
   - roda: para onde foi. Uma roda que se gira com o dedo, com peso e estalo.
   - varal: contas fixas penduradas; puxar uma para baixo mostra quanto volta por ano.
   - pote: quanto dá para gastar hoje. Os gastos de costume caem no pote até ele encher.
   Só os botões dos vasos e do separa gravam; o resto é ensaio. */
'use strict';
vvVoz({
  consultivo: { ia_jt_separa: 'Boa parte de {area} em {mes} saiu por Pix ou transferência. O que foi para uma conta sua não é gasto: toque para separar.', ia_jt_vasos: '{area} foi a {gasto} em {mes}, mas {doa} tem folga. Arraste para passar um pouco de lá para cá.', ia_jt_vela: 'Sem nenhuma renda, o que você tem hoje manteria o seu padrão por {prazo}. Arraste e veja o que muda se gastar menos.', ia_jt_trab: '{valor} são {prazo} do seu trabalho. Arraste para testar outros preços.', ia_jt_comp: 'Foram {gasto} até aqui, {dif} {lado} que em {antes}. Corra a cortina sobre cada categoria.', ia_jt_prazo: 'Para chegar a {alvo} em {prazo}, são cerca de {valor} por mês. Mais tempo deixa cada degrau mais baixo.', ia_jt_def: 'Em {mes} saíram {falta} a mais do que entraram. Toque nos pesos para cortar e equilibrar.', ia_jt_prazo_so: 'Em {prazo}, o que você já tem chega a {alvo} só com o rendimento. Guardando {valor} por mês, chega em {antes}.' },
  direto: { ia_jt_separa: '{area} tem Pix e transferências. O que foi para uma conta sua não é gasto. Toque para separar.', ia_jt_vasos: '{area}: {gasto} em {mes}. {doa} tem folga. Arraste para passar.', ia_jt_vela: 'Sem renda, dura {prazo}. Arraste e veja gastando menos.', ia_jt_trab: '{valor}: {prazo} de trabalho.', ia_jt_comp: '{gasto} até aqui: {dif} {lado} que em {antes}.', ia_jt_prazo: '{alvo} em {prazo}: {valor} por mês.', ia_jt_def: '{falta} a mais do que entrou em {mes}. Toque nos pesos para cortar.', ia_jt_prazo_so: '{alvo}: em {prazo} chega sozinho. Com {valor} por mês, em {antes}.' },
  parceiro: { ia_jt_separa: 'Tem Pix e transferência em {area}. O que foi para uma conta sua nem é gasto: toca para separar.', ia_jt_vasos: '{area} foi a {gasto} em {mes}, mas {doa} tem folga. Puxa um pouco de lá pra cá!', ia_jt_vela: 'Se a renda parar, dá para segurar {prazo}. Arrasta aí e vê gastando menos.', ia_jt_trab: '{valor} dá {prazo} do seu trabalho. Vale?', ia_jt_comp: 'Já foram {gasto}: {dif} {lado} que em {antes}. Corre a cortina e vê onde mudou.', ia_jt_prazo: 'Pra chegar a {alvo} em {prazo}, dá uns {valor} por mês. Com mais tempo fica mais leve.', ia_jt_def: 'Em {mes} saíram {falta} a mais do que entraram. Vai tocando nos pesos até equilibrar!', ia_jt_prazo_so: 'Em {prazo} o que você já tem chega a {alvo} sozinho. Com {valor} por mês, chega em {antes}!' },
  acolhedor: { ia_jt_separa: 'Calma! Parte de {area} saiu por Pix ou transferência, e o que foi para uma conta sua não é gasto. Toque para separar.', ia_jt_vasos: '{area} foi a {gasto} em {mes}, mas {doa} tem folga! Arraste e passe um pouco de lá para cá.', ia_jt_vela: 'Se a renda parasse hoje, você teria {prazo} de tranquilidade. Arraste e veja como aumentar!', ia_jt_trab: '{valor} são {prazo} do seu trabalho. Pense com carinho e teste outros preços!', ia_jt_comp: 'Foram {gasto} até aqui, {dif} {lado} que em {antes}. Corra a cortina e veja onde mudou!', ia_jt_prazo: 'Para chegar a {alvo} em {prazo}, são uns {valor} por mês. Com mais tempo, cada degrau fica mais leve!', ia_jt_def: 'Em {mes} saíram {falta} a mais do que entraram. Vamos equilibrar? Toque nos pesos!', ia_jt_prazo_so: 'Boa notícia: em {prazo} o que você já tem chega a {alvo} sozinho! Com {valor} por mês, chega em {antes}.' },
});
IA_MOEDA.push('dif'); ['comparar', 'folego', 'trabalho', 'deficit', 'prazo'].forEach((k) => IA_NUM.add(k));

const jtKf = (L) => `data-vv-kf='${JSON.stringify(L)}'`, jtY = (h) => `translateY(${((1 - Math.max(0, Math.min(1, h))) * 100).toFixed(1)}%)`;
const jtMeses = (x) => { if (x < 1) return `${Math.max(1, Math.round(x * 30))} dias`; const m = Math.round(x * 2) / 2, n = Math.floor(m); return `${n} ${n === 1 ? 'mês' : 'meses'}${m > n ? ' e meio' : ''}`; };
const jtDias = (x) => { const h = Math.max(1, Math.round(x * 8)), d = Math.floor(h / 8), r = h % 8; return d ? `${d} ${d === 1 ? 'dia' : 'dias'}${r ? ` e ${r} h` : ''}` : `${h} ${h === 1 ? 'hora' : 'horas'}`; };
const jtMesAno = (n) => { const i = iaqHoje() + n; return `${MES_LONGO[i % 12]} de ${Math.floor(i / 12)}`; };
const jtSoma = (L) => E.r2(L.reduce((t, x) => t + x, 0));
const jtNome = (a) => `<b translate="no">${esc(a)}</b>`;
const jtGasto3 = () => { const h = iaqHoje(); return vvMedia([1, 2, 3].map((k) => vvValor({}, h - k))) || vvValor({}, h); };

/* ---------- com a alça ---------- */
VV.vasos = {
  nome: 'Passar a folga', rot: 'Quanto passar', trilho: false, de: 'limite',
  entende(x, d, q) {
    const b = VV.limite.entende(x, d, q), c = b && VV.limite.conta(b.viva); if (!c || !c.doa || c.falta >= 0) return null; const G = E.analiseLimites(S.plan.settings.limites || {}, E.gastosAreaMes(S.plan, E.carryItems(S.plans, S.year), NOW_M)).find((l) => l.area === c.doa.area).falta;
    const s = { a: c.area, b: c.doa.area, F: Math.ceil(-c.falta), G: Math.floor(G), la: c.limite, lb: c.doa.limite }; s.m = this.conta(s).ok; return { r: Object.assign(b.r, { chave: 'ia_jt_vasos', vars: Object.assign(b.r.vars, { doa: s.b }) }), viva: s };
  },
  conta(s) { const u = s.G >= s.F ? s.F / 16 : s.G / 20, n = s.G >= s.F ? Math.max(16, Math.min(20, Math.floor(s.G / u))) : 20; return { z: 0, n, g: 4, u, ok: s.G >= s.F ? 16 : 20 }; },
  val(s) { const c = this.conta(s); return s.m === 16 && s.G >= s.F ? s.F : Math.min(s.G, Math.round(s.m * c.u)); },
  textos(s) { const x = this.val(s), v = brl0(x), t = `de ${esc(s.b)} para ${esc(s.a)}`; return { v, t, a: `${v} ${t}`, s: x >= s.F ? `<b>Coberto.</b> ${esc(s.b)} ainda fica com ${brl0(s.G - x)} livres.` : `Ainda faltam <b>${brl0(s.F - x)}</b> para cobrir.` }; },
  topo: () => '',
  graf(s, c) {
    const T = Math.min(s.G, c.n * c.u), onda = '<svg viewBox="0 0 120 8" preserveAspectRatio="none"><path d="M0 4 Q7.5 0 15 4 T30 4 T45 4 T60 4 T75 4 T90 4 T105 4 T120 4 V8 H0 Z"/></svg>', li = (a, b) => `<span class="jv-li" ${jtKf([jtY(a), jtY(b)])}>${onda}<i></i></span>`;
    return `<div class="jv"><span class="jv-p b">${li(0.88, Math.max(0.05, 0.88 * (1 - T / s.G)))}<u></u></span><span class="jv-c"><i></i><b>›››</b></span><span class="jv-p a">${li(0.05, 0.05 + (0.67 * T) / s.F)}<em></em><u></u></span></div><div class="jv-r"><span>${jtNome(s.b)}<small data-jv-b>${brl0(s.G - this.val(s))} livres</small></span><span>${jtNome(s.a)}<small>precisa de ${brl0(s.F)}</small></span></div>`;
  },
  extra(o) { o.sec.querySelector('[data-jv-b]').textContent = `${brl0(o.s.G - this.val(o.s))} livres`; },
  pe: (s) => (s.feito ? `<div class="esl-fim">${icn('check')}<span>Os dois limites mudaram</span><button type="button" data-vv-bt="volta">Desfazer</button></div>` : ''),
  bt(s) { const x = this.val(s); return s.feito ? null : { t: x ? `Passar ${brl0(x)} para cá` : 'Arraste para escolher', ir: (o) => { if (!x) return; s.feito = { antes: eslGrava({ [s.a]: s.la + x, [s.b]: s.lb - x }) }; basSom('ok'); basVibra(12); if (typeof basCifFaz === 'function') basCifFaz('sim'); jtRefaz(o); } }; },
  botao(o) { if (!o.s.feito) return; eslGrava(o.s.feito.antes); delete o.s.feito; basSom('volta'); basVibra(6); jtRefaz(o); },
  segue: (s) => (s.feito ? ['Quanto posso gastar hoje?'] : [`E se eu cortar 10% de ${s.a}?`]),
  move(o, m, antes, seco) { if (seco) return; vvToque(o, m === o.c.ok, m / o.c.n); if (m >= o.c.ok && antes < o.c.ok && o.s.G >= o.s.F) vvReage(o, ['sim', 'feliz', 'comemorando']); },
};
// desenha de novo o cartão inteiro no mesmo lugar, sem entrar outra vez
function jtRefaz(o) { const t = document.createElement('template'); t.innerHTML = vvHtml(o.msg, +(o.sec.dataset.vv || o.sec.dataset.jt)); const n = t.content.firstElementChild; n.style.animation = 'none'; o.sec.replaceWith(n); if (n.dataset.vv) vvDe(n); vvGuarda(); }

VV.vela = {
  nome: 'Quanto tempo dura', rot: 'Gasto por mês', de: 'folego',
  dados(d) { const p = d.C ? +d.C.patrimonio[d.mes] || 0 : 0; IAQ_C = {}; const g = Math.round(jtGasto3()); return p > 0 && g > 0 && p / g < 36 && p / g > 0.3 ? { p: Math.round(p), g, m: 10 } : null; },
  leva(r, q, d) { return r.chave === 'ia_reserva' ? this.dados(d) : null; },
  entende(x, d) { const s = this.dados(d); return s ? { r: { id: 'folego', chave: 'ia_jt_vela', vars: { prazo: jtMeses(s.p / s.g) }, sug: ['reserva', 'gastos'] }, viva: s } : null; },
  conta(s) { const top = Math.max(7, s.p / (s.g * 0.4)); return { z: 4, z0: 4, n: 16, g: 3, top }; }, gm: (s) => (s.g * s.m) / 10,
  textos(s) { const g = this.gm(s), x = s.p / g, f = E.r2(g * 6 - s.p), v = jtMeses(x), t = `gastando ${brl0(g)} por mês, sem renda`; return { v, t, a: `${v} ${t}`, s: f > 0 ? `Para durar 6 meses, faltam <b>${brl0(f)}</b>.` : 'Passa dos 6 meses de reserva.' }; },
  topo: () => '',
  graf(s, c) { const H = Array.from({ length: 13 }, (_, j) => jtY(s.p / ((s.g * (j + 4)) / 10) / c.top)); return `<div class="jl"><span class="jl-6" style="bottom:${((6 / c.top) * 100).toFixed(1)}%"><i></i>6 meses</span><span class="jl-x"><span class="jl-v" ${jtKf(H)}><i class="jl-h"></i><i class="jl-f"></i><i class="jl-c"></i></span></span><i class="jl-p"></i></div>`; },
  regua: () => '<span style="left:0;translate:0 0">gastar menos</span><span style="left:100%;translate:-100% 0">gastar mais</span>',
  bt(s) { const f = this.gm(s) * 6 - s.p, x = Math.max(50, Math.ceil(f / 12 / 50) * 50), q = f > 0 && !oculto() ? `E se eu guardar ${brl0(x)} por mês?` : 'Quanto posso investir?'; return { t: q, q }; },
  nota: () => 'Conta com todo o seu patrimônio de hoje, mesmo o que não dá para sacar na hora.', segue: () => ['O que eu posso cortar?'],
  move(o, m, antes, seco) { if (seco) return; vvToque(o, m === 10, 1 - (m - 4) / 13); const s = o.s, k = (x) => s.p / ((s.g * x) / 10) >= 6; if (k(m) && !k(antes)) vvReage(o, ['sim', 'feliz', 've-ideia']); else if (!k(m) && k(antes)) vvReage(o, ['opa', 'calculando']); },
};

VV.trabalho = {
  nome: 'Quanto custa em trabalho', rot: 'Preço', de: 'trabalho',
  dados(v, d) { if (!d.C || !(v > 0)) return null; const h = iaqHoje(); IAQ_C = {}; const renda = vvMedia([1, 2, 3].map((k) => iaqVal('entradas', h - k) || 0)) || +d.C.receita[d.mes] || 0, x = renda > 0 ? v / (renda / 22) : 0; return x > 0.24 && x <= 22 ? { val: v, dia: E.r2(renda / 22), livre: vvSobra(d), m: 10 } : null; },
  leva(r, q, d) { return r.id === 'compra' && !r.vars.n ? this.dados(r.vars.valor, d) : null; },
  entende(x, d) { const s = this.dados(x.valor, d); return s ? { r: { id: 'trabalho', chave: 'ia_jt_trab', vars: { valor: x.valor, prazo: jtDias(x.valor / s.dia) }, sug: ['posso_gastar', 'orcamento'] }, viva: s } : null; },
  conta: (s) => ({ z: 1, z0: 0, n: 20, A: 2, g: 5, N: (s.val * 2) / s.dia > 22 ? 44 : 22 }), v: (s, m) => (s.val * m) / 10,
  textos(s) { const p = this.v(s, s.m), v = jtDias(p / s.dia), t = `de trabalho para pagar ${brl0(p)}`; return { v, t, a: `${v} ${t}`, s: s.livre > 0 ? (p <= s.livre ? 'Cabe no que costuma sobrar em um mês.' : `Com o que costuma sobrar, são <b>${Math.ceil(p / s.livre - 0.02)} meses</b> juntando.`) : '' }; },
  topo: () => '', cheio(s, j, m) { return Math.max(0, Math.min(1, this.v(s, m) / s.dia - j)); },
  graf(s, c) { return `<div class="jd">${Array.from({ length: c.N }, (_, j) => `<i style="--f:${this.cheio(s, j, s.m).toFixed(2)}"><s></s></i>`).join('')}</div>`; },
  bt(s) { return { t: 'Anotar esta compra', ir: () => vvAbre('gasto', { valor: E.r2(this.v(s, s.m)), modo: 'uma' }) }; },
  nota: (s) => `Conta com 22 dias de trabalho por mês: cada um vale ${brl0(s.dia)} do que você recebe.`, segue: () => ['Quanto posso gastar hoje?'],
  move(o, m, antes, seco) { const L = o.cs || (o.cs = [...o.el.g.querySelectorAll('.jd > i')]), a = Math.floor(this.v(o.s, Math.min(m, antes)) / o.s.dia), b = Math.ceil(this.v(o.s, Math.max(m, antes)) / o.s.dia); for (let j = a; j < Math.min(b, L.length); j++) L[j].style.setProperty('--f', this.cheio(o.s, j, m).toFixed(2)); if (!seco) { vvToque(o, m === 10, 1 - m / 22); if (m > 16 && antes <= 16) vvReage(o, ['opa', 'calculando']); } },
};

VV.cortina = {
  nome: 'Contra o mês passado', rot: 'Categoria', trilho: false, de: 'comparar',
  leva(r) { return /^ia_(mes_ant|mes_ant_neg|resumo|resumo_neg|ano|gastos)$/.test(r.chave) ? this.dados(/mes_ant/.test(r.chave)) : null; },
  dados(passado) { const h = iaqHoje() - (passado || HOJE_DIA() < 8 ? 1 : 0), s = { h, m: 0 }, c = this.conta(s); if (c.L.length < 3 || !(c.t0 > 0) || !(c.t1 > 0)) return null; s.m = c.L.reduce((k, x, j) => (Math.abs(x.a - x.b) > Math.abs(c.L[k].a - c.L[k].b) ? j : k), 0); return s; },
  entende() { const s = this.dados(false); if (!s) return null; const c = this.conta(s), d = c.t1 - c.t0; return { r: { id: 'comparar', chave: 'ia_jt_comp', vars: { gasto: c.t1, dif: Math.abs(d), lado: d > 0 ? 'a mais' : 'a menos', antes: MES_LONGO[(s.h - 1) % 12] }, sug: ['gastos', 'orcamento'] }, viva: s }; },
  conta(s) { IAQ_C = {}; const a = iaqCats({ a: s.h, b: s.h }), b = iaqCats({ a: s.h - 1, b: s.h - 1 }), L = [...new Set(Object.keys(a).concat(Object.keys(b)))].map((k) => ({ k, a: a[k] || 0, b: b[k] || 0 })).filter((x) => x.a > 0 || x.b > 0).sort((x, y) => Math.max(y.a, y.b) - Math.max(x.a, x.b)).slice(0, 5); return { z: 0, n: Math.max(0, L.length - 1), meia: true, g: 2, L, top: Math.max(1, ...L.map((x) => Math.max(x.a, x.b))), t1: jtSoma(Object.values(a)), t0: jtSoma(Object.values(b)) }; },
  textos(s, c) { const x = c.L[s.m], d = x.a - x.b, T = c.t1 - c.t0, ma = MES_LONGO[(s.h - 1) % 12], igual = (y) => Math.abs(y) < 1, v = brl0(x.a), t = `em ${esc(x.k)} · ${igual(d) ? 'igual' : `${brl0(Math.abs(d))} a ${d > 0 ? 'mais' : 'menos'}`}`; return { v, t, a: `${v} ${t}`, l: `<span><i class="a"></i>${MES_LONGO[s.h % 12]}${s.h === iaqHoje() ? ', até hoje' : ''}</span><span><i class="jc-o"></i>${ma}</span>`, s: igual(T) ? 'No total, os dois meses empatam.' : `No total, <b>${brl0(Math.abs(T))} a ${T > 0 ? 'mais' : 'menos'}</b> que em ${ma}.` }; },
  topo: () => '',
  graf(s, c) { const col = (k) => `<span class="jc-l ${k}">${c.L.map((x) => `<i style="height:${Math.max(4, (x[k] / c.top) * 100).toFixed(1)}%"></i>`).join('')}</span>`; return `<div class="jc" style="--n:${c.L.length}">${col('b')}<span class="jc-j vv-enche"><span class="vv-segura">${col('a')}</span></span></div><div class="jc-e" style="--n:${c.L.length}">${c.L.map((x, j) => `<span class="${j === s.m ? 'sel' : ''}">${basCatIc(x.k)}</span>`).join('')}</div>`; },
  bt(s, c) { const a = c.L[s.m].k; return { t: `Ver ${esc(a)}`, ir: () => vvAbre('categoria', Math.floor(s.h / 12) === S.year ? { area: a, mes: s.h % 12 } : { area: a }) }; },
  segue: (s, c) => [`E se eu cortar 10% de ${c.L[s.m].k}?`],
  move(o, m, antes, seco) { const L = o.cs || (o.cs = [...o.el.g.querySelectorAll('.jc-e > span')]); L[antes].classList.remove('sel'); L[m].classList.add('sel'); if (!seco) vvToque(o, false, o.c.L[m].a / o.c.top); },
};
const HOJE_DIA = () => new Date().getDate();

VV.degraus = {
  nome: 'Quanto por mês', rot: 'Prazo', de: ['prazo', 'juntar'],
  dados(alvo, meses, d) { const s = { alvo, livre: vvSobra(d) }, k = s.livre > 0 ? E.mesesAteMeta(alvo.saldo, s.livre, iaCdi().v * 100, alvo.valor, 360) : null, b = Math.max(3, Math.min(300, meses || k || 36)); s.q = Math.max(1, Math.round((b * 2) / 20)); s.m = Math.max(1, Math.min(20, Math.round(b / s.q))); if (meses) { s.q = meses / Math.max(1, Math.min(20, Math.round(meses / s.q))); s.m = Math.round(meses / s.q); } return s; },
  leva(r, q, d) { if (!/^ia_obj_(prazo|atraso|quando|geral)$/.test(r.chave) || !d.C) return null; const b = E.simulaDe('objetivos', d), a = b && b.alvo; if (!a || a.saldo >= a.valor) return null; const g = objLista().find((x) => x.id === a.id); return this.dados({ id: a.id, nome: g ? objNomeDe(g) : a.nome, valor: a.valor, saldo: a.saldo, o3: g ? obj3dDe(g) : 'outro' }, null, d); },
  entende(x, d) { if (!d.C) return null; const p = Math.round(+d.C.patrimonio[d.mes] || 0), s = this.dados({ id: null, nome: '', valor: x.valor, saldo: p < x.valor ? p : 0, o3: 'trofeu' }, x.meses, d), so = this.ap(s) <= 0; if (so) while (s.m > 1 && this.ap(s) <= 0) s.m--; /* chega sozinho: a alça já começa onde guardar adianta o prazo */ return { r: { id: 'prazo', chave: so ? 'ia_jt_prazo_so' : 'ia_jt_prazo', vars: { valor: Math.round(this.ap(s)), alvo: x.valor, prazo: basPrazoTxt(so ? x.meses || this.pz(s) : this.pz(s)), antes: basPrazoTxt(this.pz(s)) }, sug: ['aporte', 'objetivos'] }, viva: s }; },
  conta: () => ({ z: 1, z0: 0, n: 20, g: 4 }), regua: () => '<span style="left:0;translate:0 0">antes</span><span style="left:100%;translate:-100% 0">depois</span>', pz: (s) => Math.round(s.m * s.q), ap(s) { return E.aportePara(s.alvo.saldo, s.alvo.valor, this.pz(s), iaCdi().v * 100); },
  textos(s) { const x = this.ap(s), v = brl0(x), t = `por mês, até ${jtMesAno(this.pz(s))}`; return { v, t, a: `${v} ${t}`, s: `${s.alvo.nome ? jtNome(s.alvo.nome) : `<b>${brl0(s.alvo.valor)}</b>`} em ${basPrazoTxt(this.pz(s))}. ${x <= 0 ? 'O que você já tem chega lá sozinho.' : s.livre > 0 ? (x <= s.livre ? 'Cabe no que costuma sobrar.' : `Costuma sobrar ${brl0(s.livre)} por mês.`) : ''}` }; },
  topo: () => '',
  escada(s) { const n = s.m, L = (n / 20) * 100; let d = 'M0 100'; for (let i = 0; i < n; i++) d += ` V${(100 - ((i + 1) / n) * 100).toFixed(1)} H${(((i + 1) / n) * L).toFixed(1)}`; return d; },
  graf(s) { const d = this.escada(s); return `<div class="je"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="je-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="c1"/><stop offset="1" class="c2"/></linearGradient></defs><path class="ar" d="${d} V100 Z"/><path class="li" d="${d}"/></svg><span class="vv-vai je-o"><img src="assets/img/o3/${esc(s.alvo.o3 || 'outro')}.webp?v=7" alt="" width="46" height="46" draggable="false"></span></div>`; },
  bt(s) { const x = Math.ceil(this.ap(s) / 10) * 10, q = x > 0 ? `E se eu guardar ${brl0(x)} por mês?` : 'Quanto posso investir?'; return oculto() ? { t: 'Simular', ir: () => vvAbre('simular', s.alvo.id ? { id: s.alvo.id } : {}) } : { t: q, q }; },
  nota: () => `Conta com rendimento pelo CDI de ${iaPc(iaCdi().v, 2)} ao ano, bruto. Não é promessa.`, segue: () => ['O que eu posso cortar?'],
  move(o, m, antes, seco) { const P = o.ps || (o.ps = [...o.el.g.querySelectorAll('.je path')]), d = this.escada(o.s); P[0].setAttribute('d', `${d} V100 Z`); P[1].setAttribute('d', d); if (seco) return; vvToque(o, false, m / 20); const L = o.s.livre, x = this.ap(o.s), y = this.ap(Object.assign({}, o.s, { m: antes })); if (L > 0 && x <= L && y > L) vvReage(o, ['sim', 'feliz', 'comemorando']); },
};

/* ---------- com o toque ou outro gesto ---------- */
const jtBotao = (b) => (b ? `<button type="button" class="vv-b" ${b.q ? `data-act="ia-perg" data-q="${esc(b.q)}"` : 'data-jt-ir'}><span>${b.t}</span>${icn('seta_d')}</button>` : '');
function jtCasca(K, m, i, corpo) { const s = m.viva, t = K.textos(s); return `<section class="vv vv-${s.k} jt" data-jt="${i}" aria-label="${esc(K.nome)}"><div class="vv-vt"><b class="vv-v" data-jt-v>${t.v}</b>${K.topo ? K.topo(s) : ''}</div><p class="vv-t keep" data-jt-t aria-live="polite">${t.t}</p>${corpo}<p class="vv-s keep" data-jt-s${t.s ? '' : ' hidden'}>${t.s || ''}</p><div data-jt-b0>${jtBotao(K.bt(s))}</div></section>`; }
const jtDe = (el) => { const sec = el.closest('.jt'), m = sec && iaEstado().msgs[+sec.dataset.jt], s = m && m.viva, K = s && VV[s.k]; return K && K.html ? { sec, msg: m, s, K, i: +sec.dataset.jt } : null; };
function jtEscreve(o) { const t = o.K.textos(o.s), q = (k) => o.sec.querySelector(`[data-jt-${k}]`), s = q('s'), b = q('b0'), h = jtBotao(o.K.bt(o.s)); vvRola(q('v'), t.v); q('t').innerHTML = t.t; s.innerHTML = t.s || ''; s.hidden = !t.s; if (b.innerHTML !== h) b.innerHTML = h; vvGuarda(); }
const jtFichas = (s, rot) => (s.f.length ? `<div class="vm-ch" role="group" aria-label="${rot}">${s.f.map((j) => `<button type="button" data-jt-volta="${j}"><span>＋ ${esc(s.its[j][0])}</span></button>`).join('')}</div>` : '');
document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('[data-jt-toca], [data-jt-volta], [data-jt-ir]'); if (!t) return; const o = jtDe(t); if (!o) return;
  if (t.dataset.jtToca != null) o.K.toca(o, +t.dataset.jtToca, t); else if (t.dataset.jtVolta != null) o.K.volta(o, +t.dataset.jtVolta); else { vvGuarda(); o.K.bt(o.s).ir(o); }
});
const jtReage = (o, L) => vvReage(o.sec._r || (o.sec._r = {}), L);

VV.separa = {
  nome: 'O que é gasto mesmo', de: 'limite',
  entende(x, d, q) {
    const b = VV.limite.entende(x, d, q), c = b && VV.limite.conta(b.viva); if (!c || c.falta >= 0) return null;
    const L = S.plan.lancamentos.filter((l) => { const y = E.parseDataISO(l.data); return y && y.mes === NOW_M && y.ano === NOW_Y && +l.valor > 0 && !l.itemId && E.norm(l.area) === E.norm(c.area); }).map((l) => { const y = E.transferencia(l.desc, S.profile.nome); return { id: l.id, n: y ? y.n : l.desc || c.area, v: E.r2(+l.valor), t: !!y, eu: !!(y && y.eu) }; }).sort((p, r) => r.t - p.t || r.v - p.v);
    const T = L.filter((y) => y.t); if (!T.some((y) => y.eu) && jtSoma(T.map((y) => y.v)) < c.gasto / 2) return null;
    const its = L.slice(0, 6); return { r: Object.assign(b.r, { chave: 'ia_jt_separa' }), viva: { a: c.area, lim: c.limite, its, r: Math.max(0, E.r2(c.gasto - jtSoma(its.map((y) => y.v)))), f: its.map((y, j) => (y.eu ? j : -1)).filter((j) => j >= 0) } };
  },
  fora: (s) => jtSoma(s.f.map((j) => s.its[j].v)), fica(s) { return E.r2(jtSoma(s.its.map((x) => x.v)) + s.r - this.fora(s)); },
  textos(s) { const x = this.fica(s), d = E.r2(x - s.lim); return { v: brl0(x), t: s.f.length ? 'foi gasto de verdade' : 'contados como gasto', s: d > 0 ? `Passa <b>${brl0(d)}</b> do limite de ${brl0(s.lim)}.` : `<b>Cabe</b> no limite de ${brl0(s.lim)}.` }; },
  topo: (s) => `<span class="vm-n">${basCatIc(s.a)}<b translate="no">${esc(s.a)}</b></span>`,
  item: (x, j, foi, fim) => `<button type="button" data-jt-toca="${j}" aria-pressed="${foi}"${fim ? ' disabled' : ''} aria-label="${esc(x.n)}, ${brl0(x.v)}. ${foi ? 'Só trocou de conta' : 'É gasto'}"><b translate="no">${esc(x.n)}</b><span>${brl0(x.v)}</span></button>`,
  html(m, i) {
    const s = m.viva, L = (foi) => s.its.map((x, j) => (s.f.includes(j) === foi ? this.item(x, j, foi, !!s.feito) : '')).join('');
    return jtCasca(this, m, i, `<div class="jw"><div class="jw-g"><small>É gasto</small><div data-jw="0">${L(false)}${s.r > 1 ? `<em>e mais ${brl0(s.r)}</em>` : ''}</div></div><div class="jw-n"><small>${icn('sync')}Só trocou de conta<b data-jw-t>${s.f.length ? brl0(this.fora(s)) : ''}</b></small><div data-jw="1">${L(true)}</div></div></div>${s.feito ? `<div class="esl-fim">${icn('check')}<span>${s.feito.length === 1 ? 'Saiu' : 'Saíram'} dos seus gastos</span><button type="button" data-jt-volta="0">Desfazer</button></div>` : ''}`);
  },
  // a peça salta de um espaço para o outro; as que ficam abrem ou fecham lugar
  toca(o, j, b) {
    const s = o.s, w = o.sec.querySelector('.jw'); if (s.feito) return; const foi = !s.f.includes(j), P = [...w.querySelectorAll('button, .jw-n')], cx = (e) => e.getBoundingClientRect(), A = P.map(cx), coube = this.fica(s) <= s.lim;
    s.f = foi ? s.f.concat(j) : s.f.filter((x) => x !== j); const cai = w.querySelector(`[data-jw="${+foi}"]`), em = cai.querySelector('em'); cai.insertBefore(b, em); b.setAttribute('aria-pressed', String(foi)); b.setAttribute('aria-label', `${s.its[j].n}, ${brl0(s.its[j].v)}. ${foi ? 'Só trocou de conta' : 'É gasto'}`); numPoe(w.querySelector('[data-jw-t]'), s.f.length ? brl0(this.fora(s)) : '');
    basSom('carta'); basVibra(8); const B = P.map(cx), N = P.indexOf(w.querySelector('.jw-n')), T = { duration: 460, easing: 'cubic-bezier(.35, 1.2, .5, 1)' }; // o mesmo tempo para todas: o espaço de baixo anda com as peças dentro
    if (!vvCalmo()) P.forEach((e, k) => { let x = A[k].left - B[k].left, y = A[k].top - B[k].top; if (e !== b && k !== N && w.querySelector('.jw-n').contains(e)) y -= A[N].top - B[N].top; if (e === b) { if (foi) y -= A[N].top - B[N].top; e.animate([{ transform: `translate(${x}px, ${y}px)`, zIndex: 3 }, { transform: `translate(${x * 0.55}px, ${y * 0.55 - 14}px) scale(1.09) rotate(${foi ? 3 : -3}deg)`, zIndex: 3, offset: 0.45 }, { transform: 'none', zIndex: 3 }], T); } else if (Math.abs(x) + Math.abs(y) > 1) e.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], T); });
    if (!coube && this.fica(s) <= s.lim) jtReage(o, ['sim', 'feliz', 'comemorando']); jtEscreve(o); vvGuarda();
  },
  bt(s) { const n = s.f.length; return s.feito ? null : n ? { t: `Tirar ${brl0(this.fora(s))} dos gastos`, ir: (o) => { const ids = s.f.map((j) => s.its[j].id); s.feito = S.plan.lancamentos.filter((l) => ids.includes(l.id)); S.plan.lancamentos = S.plan.lancamentos.filter((l) => !ids.includes(l.id)); touch('plan'); basSom('ok'); basVibra(12); if (typeof basCifFaz === 'function') basCifFaz('sim'); jtRefaz(o); } } : { t: `Ver ${esc(s.a)}`, ir: () => vvAbre('categoria', { area: s.a, mes: NOW_M }) }; },
  volta(o) { const s = o.s; if (!s.feito) return; const tem = new Set(S.plan.lancamentos.map((l) => l.id)); S.plan.lancamentos = S.plan.lancamentos.concat(s.feito.filter((l) => !tem.has(l.id))); delete s.feito; touch('plan'); basSom('volta'); basVibra(6); jtRefaz(o); },
  segue: () => ['Quanto posso gastar hoje?'],
};

const JB_C = [0, 0.1, 0.25, 0.5];
VV.balanca = {
  nome: 'Entrou e saiu', de: 'deficit',
  dados(d) { const e = d.C ? E.r2(+d.C.receita[d.mes] || 0) : 0, L = Object.entries(d.areas || {}).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]); if (!(e > 0) || L.length < 3) return null; const its = L.slice(0, 5).map((x) => [x[0], E.r2(x[1])]), g = E.r2(+d.C.despesas[d.mes] || 0), r = E.r2(g - jtSoma(its.map((x) => x[1]))); return { e, r: Math.max(0, r), its, c: its.map(() => 0) }; },
  leva(r, q, d) { return /^ia_(deficit|resumo|resumo_neg|sobra|prev_vermelho|livre_zero|orc_passou)$/.test(r.chave) ? this.dados(d) : null; },
  entende(x, d) { const s = this.dados(d); if (!s || this.saiu(s) <= s.e) return null; return { r: { id: 'deficit', chave: 'ia_jt_def', vars: { falta: E.r2(this.saiu(s) - s.e), mes: MES_LONGO[d.mes] }, sug: ['gastos', 'orcamento'] }, viva: s }; },
  saiu: (s) => E.r2(s.r + s.its.reduce((t, x, j) => t + x[1] * (1 - JB_C[s.c[j]]), 0)),
  textos(s) { const d = E.r2(s.e - this.saiu(s)), L = s.its.map((x, j) => (s.c[j] ? `−${Math.round(JB_C[s.c[j]] * 100)}% em ${jtNome(x[0])}` : '')).filter(Boolean); return { v: brl0(Math.abs(d)), t: d < -0.5 ? 'saíram a mais do que entrou' : 'sobram no mês', s: L.length ? `Com ${L.join(', ')}.` : 'Toque num peso para cortar um pouco.' }; },
  ang(s) { const d = (this.saiu(s) - s.e) / s.e; return Math.sign(d) * Math.min(11, 2 + Math.abs(d) * 34) * (Math.abs(d) < 0.004 ? 0 : 1); },
  html(m, i) {
    const s = m.viva, T = Math.max(...s.its.map((x) => x[1])), D = s.its.map((x) => Math.round(38 + 22 * Math.sqrt(x[1] / T))), P = [[50, 0], [18, 0], [82, 0], [34, 1], [66, 1]];
    return jtCasca(this, m, i, `<div class="jb" style="--g:${this.ang(s).toFixed(2)}deg"><i class="jb-h"></i><div class="jb-t"><i class="jb-v"></i><span class="jb-p e"><i class="jb-f"></i><span class="jb-m" aria-hidden="true">${'<i></i>'.repeat(4)}</span><i class="jb-r"></i><small>Entrou<b>${brl0(s.e)}</b></small></span><span class="jb-p d"><i class="jb-f"></i>${s.its.map((x, j) => `<button type="button" data-jt-toca="${j}" aria-label="${esc(x[0])}, ${brl0(x[1])}. Cortar" style="--d:${D[j]}px;--k:${Math.sqrt(1 - JB_C[s.c[j]]).toFixed(3)};left:${P[j][0]}%;bottom:${P[j][1] ? 43 : 8}px;z-index:${P[j][1] ? 1 : 2}"><i>${basCatIc(x[0])}</i><em${s.c[j] ? '' : ' hidden'}>−${Math.round(JB_C[s.c[j]] * 100)}%</em></button>`).join('')}<i class="jb-r"></i><small>Saiu<b data-jb-s>${brl0(this.saiu(s))}</b></small></span></div></div>`);
  },
  toca(o, j, b) {
    const s = o.s, antes = this.saiu(s) <= s.e; s.c[j] = (s.c[j] + 1) % JB_C.length; const k = JB_C[s.c[j]], em = b.querySelector('em'); b.style.setProperty('--k', Math.sqrt(1 - k).toFixed(3)); em.textContent = `−${Math.round(k * 100)}%`; em.hidden = !k; o.sec.querySelector('.jb').style.setProperty('--g', `${this.ang(s).toFixed(2)}deg`); numPoe(o.sec.querySelector('[data-jb-s]'), brl0(this.saiu(s)));
    basSom('vidrinho', 0, { h: 1 - k }); basVibra(8); if (this.saiu(s) <= s.e && !antes) { basVibra([10, 30, 14]); jtReage(o, ['comemorando', 'sim', 'feliz']); } jtEscreve(o);
  },
  bt(s) { const j = s.c.reduce((k, x, i) => (x > s.c[k] ? i : k), 0), q = s.c[j] ? `E se eu cortar ${Math.round(JB_C[s.c[j]] * 100)}% de ${s.its[j][0]}?` : ''; return q ? { t: esc(q), q } : { t: 'Ver os gastos', ir: () => iaxIr('gastos') }; },
  segue: () => ['O que eu posso cortar?'],
};

VV.roda = {
  nome: 'Para onde foi', leva(r) { if (!/^ia_gastos(_sem_area)?$/.test(r.chave)) return null; const s = { j: 0, h: iaqHoje() }; return this.partes(s).length >= 3 ? s : null; },
  partes(s) { IAQ_C = {}; const g = iaqCats({ a: s.h, b: s.h }), a = iaqCats({ a: s.h - 1, b: s.h - 1 }), L = Object.keys(g).filter((k) => g[k] > 0).sort((x, y) => g[y] - g[x]), T = jtSoma(L.map((k) => g[k])), P = L.slice(0, L.length > 7 ? 6 : 7).map((k) => ({ k, v: g[k], a: a[k] || 0 })); if (L.length > 7) P.push({ k: 'Outras', v: jtSoma(L.slice(6).map((k) => g[k])), a: 0, x: 1 }); const w = P.map((p) => Math.max(0.09, Math.pow(p.v / T, 0.4))), /* a fatia cresce com o valor, mas a maior não toma a roda toda; a parte certa está escrita */ W = w.reduce((t, x) => t + x, 0); let y = 0; P.forEach((p, i) => { p.p = p.v / T; p.i = y; y += w[i] / W; p.f = y; p.c = (p.i + p.f) / 2; }); return P; },
  textos(s) { const p = this.partes(s)[s.j] || this.partes(s)[0], d = p.a > 0 ? p.v / p.a - 1 : null; return { v: brl0(p.v), t: `em ${esc(p.k)} · ${vvPct(p.p)} do que saiu`, s: d == null || Math.abs(d) < 0.03 ? `De cada R$ 100, ${brl0(p.p * 100)} foram para cá.` : `${d > 0 ? 'Subiu' : 'Caiu'} <b>${vvPct(d)}</b> contra ${MES_LONGO[(s.h - 1) % 12]}.` }; },
  html(m, i) {
    const s = m.viva, P = this.partes(s); s.j = Math.min(s.j, P.length - 1); const R = 140, C = 2 * Math.PI * R, tom = (j) => `color-mix(in srgb, var(--s2) ${Math.round((j / Math.max(1, P.length - 1)) * 100)}%, var(--s1))`;
    return jtCasca(this, m, i, `<div class="jr" role="slider" tabindex="0" aria-label="Categoria" aria-valuemin="1" aria-valuemax="${P.length}" aria-valuenow="${s.j + 1}" aria-valuetext="${esc(P[s.j].k)}"><div class="jr-g" style="transform:rotate(${-P[s.j].c * 360}deg)"><svg viewBox="-180 -180 360 360" aria-hidden="true"><circle class="jr-b" r="${R}"/>${P.map((p, j) => `<circle r="${R}" style="stroke:${tom(j)}" stroke-dasharray="${((p.f - p.i) * C - 5).toFixed(1)} ${C.toFixed(1)}" transform="rotate(${(p.i * 360 - 90 + 1.3).toFixed(2)})"/>`).join('')}<circle class="jr-z" r="${R + 17}"/><circle class="jr-n" r="${R - 20}"/></svg>${P.map((p, j) => `<span class="${j === s.j ? 'sel' : ''}" style="transform:rotate(${(p.c * 360).toFixed(2)}deg) translateY(-${R}px)">${p.x ? icn('pontos') : basCatIc(p.k)}</span>`).join('')}</div><i class="jr-l" aria-hidden="true"></i></div>`);
  },
  // gira: a roda é uma animação parada (0 a 360°); o dedo, a inércia e o encaixe só andam o tempo dela
  liga(el) { const o = jtDe(el); if (!o) return null; if (el._o) return Object.assign(el._o, o); const g = el.querySelector('.jr-g'), P = this.partes(o.s), a = g.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 1000, fill: 'both' }); a.pause(); const r = Object.assign(o, { el, P, a, x: -P[o.s.j].c, v: 0, raf: 0, ic: [...g.querySelectorAll('span')] }); a.currentTime = (((r.x % 1) + 1) % 1) * 1000; el._o = r; return r; },
  perto(r, x) { const t = (((-x) % 1) + 1) % 1; return r.P.findIndex((p) => t >= p.i && t < p.f + 1e-9); },
  poe(r) { r.a.currentTime = (((r.x % 1) + 1) % 1) * 1000; const j = Math.max(0, this.perto(r, r.x)); if (j === r.s.j) return; r.ic[r.s.j].classList.remove('sel'); r.ic[j].classList.add('sel'); r.s.j = j; basSom('vidrinho', 0, { h: 1 - j / r.P.length }); basVibra(5); r.el.setAttribute('aria-valuenow', j + 1); r.el.setAttribute('aria-valuetext', r.P[j].k); const n = performance.now(); clearTimeout(r.tarde); if (n - (r.tx || 0) > 70) { r.tx = n; jtEscreve(r); } else r.tarde = setTimeout(() => jtEscreve(r), 70); },
  solta(r, j) { // embalo com atrito e, no fim, a mola que centra a fatia
    if (vvCalmo()) { r.x = Math.round(r.x + r.P[j == null ? r.s.j : j].c) - r.P[j == null ? r.s.j : j].c; r.v = 0; this.poe(r); return; } let t0 = performance.now(), alvo = null; const mira = (k) => { const c = -r.P[k].c; return c + Math.round(r.x - c); }; if (j != null) alvo = mira(j);
    const q = (t) => { if (!r.el.isConnected || r.dedo) { r.raf = 0; return; } let dt = Math.min(0.05, (t - t0) / 1000); t0 = t; if (alvo == null && Math.abs(r.v) < 0.16) alvo = mira(Math.max(0, this.perto(r, r.x + r.v * 0.08))); for (; dt > 0; dt -= 0.004) { const h = Math.min(0.004, dt); r.v += (alvo == null ? -r.v * 2.6 : (alvo - r.x) * 130 - r.v * 17) * h; r.x += r.v * h; } if (alvo != null && Math.abs(alvo - r.x) < 0.0004 && Math.abs(r.v) < 0.004) { r.x = alvo; this.poe(r); r.raf = 0; return; } this.poe(r); r.raf = requestAnimationFrame(q); }; cancelAnimationFrame(r.raf); r.raf = requestAnimationFrame(q);
  },
  bt(s) { const p = this.partes(s)[s.j]; return p.x ? { t: 'Ver os gastos', ir: () => iaxIr('gastos') } : { t: `Ver ${esc(p.k)}`, ir: () => vvAbre('categoria', { area: p.k, mes: s.h % 12 }) }; },
  segue(s) { const p = this.partes(s)[s.j]; return [p && !p.x ? `E se eu cortar 10% de ${p.k}?` : 'O que eu posso cortar?', 'Compare com o mês passado']; },
};
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest && e.target.closest('.jr'); if (!el || e.button > 0) return; const K = VV.roda, r = K.liga(el); if (!r) return; const b = el.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + 186, ang = (ev) => Math.atan2(ev.clientX - cx, cy - ev.clientY) / 6.28319; // 186: do alto até o centro da roda (.jr-g)
  let a0 = ang(e), t0 = performance.now(), vai = false; const x0 = e.clientX, y0 = e.clientY, parou = Math.abs(r.v) > 0.05; cancelAnimationFrame(r.raf); r.raf = 0; r.v = 0; r.dedo = true;
  const move = (ev) => { if (ev.pointerId !== e.pointerId) return; if (!vai) { if (Math.abs(ev.clientX - x0) < 5) return; vai = true; try { el.setPointerCapture(e.pointerId); } catch (x) { /* o dedo já saiu */ } el.classList.add('pega'); } const a = ang(ev), n = performance.now(); let d = a - a0; if (d > 0.5) d -= 1; if (d < -0.5) d += 1; a0 = a; r.x += d; r.v = r.v * 0.4 + (d / Math.max(0.004, (n - t0) / 1000)) * 0.6; t0 = n; K.poe(r); };
  const fim = (ev) => { if (ev.pointerId !== e.pointerId) return; el.removeEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach((k) => el.removeEventListener(k, fim)); r.dedo = false; el.classList.remove('pega'); if (performance.now() - t0 > 90) r.v = 0; r.v = Math.max(-4, Math.min(4, r.v)); if (!vai && ev.type === 'pointerup' && !parou) { const j = K.perto(r, r.x - ang(ev)); K.solta(r, Math.max(0, j)); } else K.solta(r); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', fim); el.addEventListener('pointercancel', fim);
});
document.addEventListener('keydown', (e) => { const el = e.target.closest && e.target.closest('.jr'), d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!el || !d) return; e.preventDefault(); e.stopPropagation(); const r = VV.roda.liga(el), n = r.P.length; VV.roda.solta(r, (r.s.j + d + n) % n); });

VV.varal = {
  nome: 'Contas fixas', leva(r) { if (r.chave !== 'ia_fixos' || !S.plan) return null; const L = E.contasMes({ ano: S.year, mes: NOW_M, despesas: S.plan.despesas, carry: E.carryItems(S.plans, S.year) }).itens.filter((x) => !x.parcela).sort((a, b) => b.valor - a.valor); if (L.length < 2) return null; return { its: L.slice(0, 8).map((x) => [x.nome || x.area, x.valor, x.area]), r: jtSoma(L.slice(8).map((x) => x.valor)), f: [] }; },
  textos(s) { const F = jtSoma(s.f.map((j) => s.its[j][1])), T = E.r2(jtSoma(s.its.map((x) => x[1])) + s.r); return s.f.length ? { v: brl0(F * 12), t: 'de volta em um ano', s: `Sem ${s.f.map((j) => jtNome(s.its[j][0])).join(' e ')}. As contas ficam em ${brl0(T - F)} por mês.` } : { v: brl0(T), t: 'por mês em contas que se repetem', s: 'Puxe uma conta para baixo e veja quanto ela custa por ano.' }; },
  html(m, i) { const s = m.viva, n = s.its.length, W = Math.max(294, n * 84), y = (j) => 10 + 26 * Math.sin((Math.PI * (j + 0.5)) / n); return jtCasca(this, m, i, `<div class="jf" tabindex="-1"><div class="jf-x" style="width:${W}px"><svg viewBox="0 0 ${W} 50" width="${W}" height="50" aria-hidden="true"><path d="M-4 8 Q${W / 2} 62 ${W + 4} 8"/></svg>${s.its.map((x, j) => `<button type="button" data-jt-toca="${j}" class="${s.f.includes(j) ? 'fora' : ''}" aria-label="Tirar ${esc(x[0])}, ${brl0(x[1])} por mês" style="left:${(((j + 0.5) / n) * 100).toFixed(1)}%;top:${y(j).toFixed(0)}px;--r:${(j % 2 ? 1.6 : -1.8) + (j % 3) * 0.7}deg;--a:${-(j * 0.7).toFixed(1)}s"><i>${basCatIc(x[2])}</i><b translate="no">${esc(x[0])}</b><span>${brl0(x[1])}</span></button>`).join('')}</div></div><div data-jw-f>${jtFichas(s, 'Contas tiradas')}</div>`); },
  toca(o, j, b) { if (b._puxou) { b._puxou = false; return; } if (o.s.f.includes(j)) return; o.s.f.push(j); basSom('carta'); basVibra([8, 20, 10]); if (!vvCalmo()) { const s = b.closest('.jf').querySelector('svg'); s.animate([{ transform: 'none' }, { transform: 'scaleY(.72)' }, { transform: 'scaleY(1.12)' }, { transform: 'scaleY(.95)' }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); } b.classList.add('fora'); jtReage(o, ['uau', 'determinado', 'feliz']); this.fecha(o); },
  volta(o, j) { o.s.f = o.s.f.filter((x) => x !== j); o.sec.querySelector(`[data-jt-toca="${j}"]`).classList.remove('fora'); basSom('dente'); basVibra(6); this.fecha(o); },
  fecha(o) { o.sec.querySelector('[data-jw-f]').innerHTML = jtFichas(o.s, 'Contas tiradas'); jtEscreve(o); },
  bt(s) { const F = jtSoma(s.f.map((j) => s.its[j][1])), x = Math.max(10, Math.round(F / 10) * 10), q = `E se eu guardar ${brl0(x)} por mês?`; return F && !oculto() ? { t: q, q } : { t: 'Ver os gastos', ir: () => iaxIr('gastos') }; }, segue: () => ['O que eu posso cortar?'],
};
// puxar a conta: ela vem com o dedo, cada vez mais pesada; passou do ponto, solta do varal
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest && e.target.closest('.jf button'); if (!b || e.button > 0 || vvCalmo() || b.classList.contains('fora')) return; const x0 = e.clientX, y0 = e.clientY; let a = null, y = 0;
  const move = (ev) => { if (ev.pointerId !== e.pointerId) return; const dy = ev.clientY - y0; if (!a) { if (Math.abs(ev.clientX - x0) > 8 && Math.abs(ev.clientX - x0) > Math.abs(dy)) { fim(ev); return; } if (dy < 6) return; try { b.setPointerCapture(e.pointerId); } catch (x) { /* o dedo já saiu */ } a = b.animate([{ translate: '0 0' }, { translate: '0 80px' }], { duration: 1000, fill: 'both' }); a.pause(); } y = Math.max(0, dy); a.currentTime = 1000 * (1 - Math.exp(-y / 70)); };
  const fim = (ev) => { if (ev.pointerId !== e.pointerId) return; b.removeEventListener('pointermove', move); ['pointerup', 'pointercancel'].forEach((k) => b.removeEventListener(k, fim)); if (!a) return; const onde = getComputedStyle(b).translate, solta = ev.type === 'pointerup' && y > 44; a.cancel(); b._puxou = true; setTimeout(() => { b._puxou = false; }, 60); if (solta) { const o = jtDe(b), j = +b.dataset.jtToca; b._puxou = false; if (o) { o.K.toca(o, j, b); b._puxou = true; } } else b.animate([{ translate: onde }, { translate: '0 -7px' }, { translate: '0 2px' }, { translate: '0 0' }], { duration: 460, easing: 'cubic-bezier(.3, .6, .4, 1)' }); };
  b.addEventListener('pointermove', move); b.addEventListener('pointerup', fim); b.addEventListener('pointercancel', fim);
});

VV.pote = {
  nome: 'O pote de hoje',
  leva(r, q, d) {
    if (!['ia_livre_hoje', 'ia_orc_ok'].includes(r.chave) || !d.C) return null; const L = E.livreHoje({ C: d.C, hoje: { ano: d.ano, mes: d.mes, dia: d.dia } }), cap = Math.floor(d.cabeHoje ? d.cabeHoje.resta : L.porDia); if (!(cap >= 10)) return null; const G = {}, h = Date.now();
    Object.values(S.plans || {}).forEach((p) => (p.lancamentos || []).forEach((l) => { const t = Date.parse(l.data); if (!l.desc || !(+l.valor > 0) || !(h - t < 120 * 864e5)) return; const k = E.norm(l.desc), g = G[k] || (G[k] = { n: l.desc, q: 0, t: 0, a: l.area }); g.q++; g.t += +l.valor; })); // o que a pessoa costuma gastar, com o valor médio dela
    const op = Object.values(G).map((g) => [g.n, Math.round(g.t / g.q), g.a || '', g.q]).filter((x) => x[1] >= cap * 0.05 && x[1] <= cap * 0.8).sort((a, b) => b[3] - a[3]).slice(0, 5).map((x) => x.slice(0, 3)); return op.length < 3 ? null : { cap, op, d: [] };
  },
  tot: (s) => s.d.reduce((t, j) => t + s.op[j][1], 0),
  textos(s) { const x = s.cap - this.tot(s), C = {}; s.d.forEach((j) => { C[j] = (C[j] || 0) + 1; }); const L = Object.keys(C).map((j) => `${C[j]}× ${jtNome(s.op[j][0])}`); return { v: brl0(Math.abs(x)), t: x >= 0 ? (s.d.length ? 'ainda cabem hoje' : 'cabem hoje') : 'passam do dia de hoje', s: L.length ? L.join(' · ') : 'Toque no que você costuma gastar e veja o pote encher.' }; },
  topo: (s) => `<button type="button" class="vd-t" data-jt-volta="0"${s.d.length ? '' : ' hidden'}>Esvaziar</button>`,
  // cada gasto cai no ponto mais baixo em que cabe; a área da bola segue o valor, e o pote cheio é o dia inteiro
  bolas(s) { const W = 168, H = 118, B = []; s.d.forEach((j) => { const r = Math.max(9, Math.sqrt(((s.op[j][1] / s.cap) * W * H * 0.74) / Math.PI)); let m = null; for (let x = r + 3; x <= W - r - 3; x += 2) { let y = r + 4; B.forEach((b) => { const dx = Math.abs(b.x - x), R = b.r + r; if (dx < R) y = Math.max(y, b.y + Math.sqrt(R * R - dx * dx)); }); if (!m || y < m.y - 0.5) m = { x, y }; } B.push({ x: m.x, y: m.y, r, j }); }); return B; },
  bola: (b, s, k) => `<button type="button" class="jp-b" data-jt-toca="${-1 - k}" aria-label="Tirar ${esc(s.op[b.j][0])}" style="width:${(b.r * 2).toFixed(1)}px;height:${(b.r * 2).toFixed(1)}px;left:${(b.x - b.r).toFixed(1)}px;bottom:${(b.y - b.r).toFixed(1)}px;--t:${(b.j * 25) % 101}%">${b.r > 13 ? basCatIc(s.op[b.j][2]) : ''}</button>`,
  html(m, i) { const s = m.viva; return jtCasca(this, m, i, `<div class="jp${this.tot(s) > s.cap ? ' passa' : ''}"><i class="jp-f"></i><span class="jp-d">${this.bolas(s).map((b, k) => this.bola(b, s, k)).join('')}</span><i class="jp-v"></i></div><div class="vm-ch jp-o" role="group" aria-label="O que você costuma gastar">${s.op.map((x, j) => `<button type="button" data-jt-toca="${j}">${basCatIc(x[2])}<span translate="no">${esc(x[0])}</span><small>${brl0(x[1])}</small></button>`).join('')}</div>`); },
  toca(o, j) { const s = o.s, foi = this.tot(s) > s.cap; if (j < 0) s.d.splice(-1 - j, 1); else { if (this.tot(s) > s.cap * 1.25 || s.d.length > 13) { basVibra([8, 30, 8]); jtReage(o, ['opa', 'calculando']); return; } s.d.push(j); } const n = this.desenha(o); if (j >= 0) { const b = n[n.length - 1]; basVibra(8); if (!vvCalmo()) b.animate([{ transform: 'translateY(-190px) scale(.8)' }, { transform: 'translateY(0) scale(1.12, .86)', offset: 0.62, easing: 'ease-out' }, { transform: 'translateY(-7px) scale(.97, 1.03)', offset: 0.8 }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.5, 0, .9, .6)' }); } basSom(j < 0 ? 'dente' : 'moeda'); if (!foi && this.tot(s) > s.cap) jtReage(o, ['opa', 'calculando']); },
  volta(o) { o.s.d = []; basSom('volta'); this.desenha(o); },
  desenha(o) { const s = o.s, d = o.sec.querySelector('.jp-d'); d.innerHTML = this.bolas(s).map((b, k) => this.bola(b, s, k)).join(''); o.sec.querySelector('.jp').classList.toggle('passa', this.tot(s) > s.cap); o.sec.querySelector('.vd-t').hidden = !s.d.length; jtEscreve(o); return d.children; },
  bt: () => ({ t: 'Anotar um gasto', ir: () => vvAbre('gasto', {}) }), segue: () => ['Onde mais gastei?', 'Compare com o mês passado'],
};
