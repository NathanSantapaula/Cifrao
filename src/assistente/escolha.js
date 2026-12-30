/* As escolhas da conversa (prefixo `esl`): as opções que o cartão de uma ação ou de uma decisão oferece, com a marca que viaja até a tocada.
   - VV.limite: "Passei R$ 300 do limite de Lazer. E agora?". O gasto numa barra e o limite numa marca; cada saída mostra na hora aonde a marca iria, e só vale no botão.
   - eslFichas: a fileira de fichas dos cartões de confirmar (acoes.js), para trocar categoria, valor ou ativo sem abrir o formulário.
   As contas são de E.saidasLimite (testado). Só o botão grava, e a troca de limite tem Desfazer. */
'use strict';
vvVoz({
  consultivo: { ia_vv_limite: 'Em {mes}, {area} foi a {gasto} e passou do limite. Escolha uma saída e veja como fica.', ia_vv_limite_perto: 'Ainda cabem {falta} em {area} neste mês. Veja o que dá para fazer.' },
  direto: { ia_vv_limite: '{area} foi a {gasto} em {mes}, acima do limite. As saídas:', ia_vv_limite_perto: 'Restam {falta} em {area}. As saídas:' },
  parceiro: { ia_vv_limite: '{area} foi a {gasto} em {mes} e passou do limite. Bora resolver? Escolhe uma saída.', ia_vv_limite_perto: 'Ainda tem {falta} em {area} neste mês. Dá para ajeitar assim:' },
  acolhedor: { ia_vv_limite: '{area} foi a {gasto} em {mes} e passou do limite. Acontece! Escolha uma saída e veja como fica.', ia_vv_limite_perto: 'Ainda cabem {falta} em {area} neste mês. Dá para ajustar com calma:' },
});
IA_NUM.add('limite');

const eslFichas = (rot, L, sel, dados) => `<div class="esl-fi" role="radiogroup" aria-label="${esc(rot)}"><small>${rot}</small><div class="esl-fr">${L.map((x) => `<button type="button" role="radio" class="esl-f" ${dados} data-v="${esc(String(x.v))}" aria-checked="${String(x.v) === String(sel)}">${x.ic || ''}<span>${x.t}${x.s ? `<em>${x.s}</em>` : ''}</span></button>`).join('')}</div></div>`;
const eslMarca = (g, v) => g.querySelectorAll('[role="radio"]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.v === String(v))));
const eslSom = () => { basSom('carta'); basVibra(6); };

const ESL_K = { mes: 'cobre este mês', folga: 'com mais folga', media: 'o seu costume' };
VV.limite = {
  nome: 'O que fazer com o limite', rot: 'Saída', de: 'limite',
  entende(x) {
    if (S.year !== NOW_Y) return null; const c = this.conta({ a: x.area }); if (!c || c.sit === 'ok') return null; const s = { a: c.area }; s.o = this.ops(s, c).find((y) => y.k === (c.doa ? 'doa' : c.gasto > c.limite * 2 ? 'ver' : 'sobe')).k;
    return { r: { id: 'limite', chave: c.falta < 0 ? 'ia_vv_limite' : 'ia_vv_limite_perto', vars: { area: c.area, gasto: c.gasto, falta: c.falta, mes: MES_LONGO[NOW_M] }, sug: ['gastos', 'orcamento'] }, viva: s };
  },
  conta(s) { IAQ_C = {}; const h = iaqHoje(); return E.saidasLimite(S.plan.settings.limites || {}, E.gastosAreaMes(S.plan, E.carryItems(S.plans, S.year), NOW_M), s.a, vvMedia([1, 2, 3].map((k) => vvValor({ a: s.a }, h - k)))); },
  ops(s, c) {
    const novo = s.v || c.novos[0].v, M = (S.plan.lancamentos || []).filter((l) => { const d = E.parseDataISO(l.data); return d && d.mes === NOW_M && d.ano === NOW_Y && E.norm(l.area) === E.norm(c.area); }).sort((a, b) => b.valor - a.valor)[0];
    return [c.doa && { k: 'doa', ic: 'sync', t: `Usar a folga de ${esc(c.doa.area)}`, d: `${brl0(c.doa.valor)} do limite de lá vêm para cá`, b: `Passar ${brl0(c.doa.valor)} para cá`, l: E.r2(c.limite + c.doa.valor) },
      { k: 'sobe', ic: 'up', t: 'Subir o limite', d: `De ${brl0(c.limite)} para ${brl0(novo)} por mês`, b: `Subir para ${brl0(novo)}`, l: novo },
      { k: 'ver', ic: 'lupa', t: 'Ver o que pesou', d: /transfer|pix/.test(E.norm(c.area)) ? 'Pode ter dinheiro que só trocou de conta' : M && c.gasto > 0 ? `${esc(M.desc || c.area)}: ${brl0(M.valor)}, ${vvPct(M.valor / c.gasto)} do total` : 'Os gastos do mês, um a um', b: `Ver ${esc(c.area)}`, l: c.limite }].filter(Boolean);
  },
  html(m, i) {
    const s = m.viva, c = this.conta(s); if (!c) return ''; const L = this.ops(s, c), o = L.find((x) => x.k === s.o) || L[0], top = Math.max(c.gasto, c.limite, ...L.map((x) => x.l), ...c.novos.map((x) => x.v)) * 1.03; s.o = o.k; const l = s.feito ? c.limite : o.l, passa = c.gasto > c.limite;
    return `<section class="vv vv-limite" data-esl="${i}" aria-label="${this.nome}" style="--g:${(c.gasto / top).toFixed(4)};--l:${(l / top).toFixed(4)}"><div class="vv-vt"><b class="vv-v">${brl0(Math.abs(c.falta))}</b><span class="vm-n">${basCatIc(c.area)}<b translate="no">${esc(c.area)}</b></span></div>
      <p class="vv-t keep">${passa ? `acima do limite de ${brl0(c.limite)}` : `ainda ${c.falta >= 2 ? 'cabem' : 'cabe'} no limite de ${brl0(c.limite)}`}</p>
      <div class="esl-b" aria-hidden="true"><span class="esl-t"><i class="p"></i><i class="d"><i></i></i></span><span class="esl-l"><i></i></span></div><div class="esl-y" aria-hidden="true"><span><i></i>Limite <b data-esl-l>${brl0(l)}</b></span><span>Gasto <b>${brl0(c.gasto)}</b></span></div>
      ${s.feito ? `<div class="esl-fim">${icn('check')}<span>${s.feito.t}</span><button type="button" data-act="iax-lu" data-i="${i}">Desfazer</button></div>`
        : `<div class="esl-o" role="radiogroup" aria-label="Escolha uma saída" style="--k:${L.indexOf(o)}"><i class="esl-m" aria-hidden="true"></i>${L.map((x) => `<button type="button" role="radio" data-act="iax-lo" data-i="${i}" data-v="${x.k}" aria-checked="${x === o}"><span class="esl-ic">${icn(x.ic)}</span><span class="esl-x"><b>${x.t}</b><small>${x.d}</small></span><i class="esl-r">${icn('check')}</i></button>`).join('')}</div>
      ${c.novos.length > 1 ? `<div data-esl-v${o.k === 'sobe' ? '' : ' hidden'}>${eslFichas('Para quanto', c.novos.map((x) => ({ v: x.v, t: brl0(x.v), s: ESL_K[x.k] })), s.v || c.novos[0].v, `data-act="iax-lv" data-i="${i}"`)}</div>` : ''}
      <button type="button" class="vv-b" data-act="iax-lk" data-i="${i}"><span>${o.b}</span>${icn('seta_d')}</button>`}</section>`;
  },
  segue: (s) => (s.feito ? ['Quanto posso gastar hoje?'] : [`E se eu cortar 10% de ${s.a}?`]),
};
// troca só o que mudou: a marca anda, o limite do desenho vai para o lugar novo e o botão diz o que vai acontecer
function eslPinta(sec, m) {
  const s = m.viva, K = VV.limite, c = K.conta(s), L = K.ops(s, c), o = L.find((x) => x.k === s.o), top = c.gasto / +sec.style.getPropertyValue('--g'); const g = sec.querySelector('.esl-o'); g.style.setProperty('--k', L.indexOf(o)); eslMarca(g, o.k);
  sec.style.setProperty('--l', (o.l / top).toFixed(4)); numRola(sec.querySelector('[data-esl-l]'), brl0(o.l)); sec.querySelector('.vv-b span').textContent = new DOMParser().parseFromString(o.b, 'text/html').body.textContent; g.querySelector('[data-v="sobe"] small').textContent = L.find((x) => x.k === 'sobe').d;
  const v = sec.querySelector('[data-esl-v]'); if (v) { const abre = v.hidden && o.k === 'sobe'; v.hidden = o.k !== 'sobe'; eslMarca(v, s.v || c.novos[0].v); if (abre) { if (!vvCalmo()) v.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3, 1.3, .5, 1)' }); if (m === iaEstado().msgs[iaEstado().msgs.length - 1]) v.closest('.vv').querySelector('.vv-b').scrollIntoView({ block: 'nearest' }); } }
}
// grava os limites { categoria: valor } e devolve como estavam, para o Desfazer
function eslGrava(novos) {
  const st = S.plan.settings, lim = (st.limites = st.limites || {}), antes = {}; Object.keys(novos).forEach((a) => { const k = Object.keys(lim).find((x) => E.norm(x) === E.norm(a)) || a; antes[k] = lim[k] || 0; if (novos[a] > 0) lim[k] = E.r2(novos[a]); else delete lim[k]; }); touch('plan'); return antes;
}
function eslAcao(act, ds) {
  const m = iaEstado().msgs[+ds.i], s = m && m.viva; if (!s || s.k !== 'limite') return; const secs = [...document.querySelectorAll(`[data-esl="${+ds.i}"]`)], K = VV.limite;
  if (act === 'iax-lo' || act === 'iax-lv') { if (s.feito) return; if (act === 'iax-lo') { if (s.o === ds.v) return; s.o = ds.v; } else s.v = +ds.v; eslSom(); secs.forEach((x) => eslPinta(x, m)); vvGuarda(); return; }
  const refaz = () => { secs.forEach((x) => { const t = document.createElement('template'); t.innerHTML = K.html(m, +ds.i); const n = t.content.firstElementChild, l = n.style.getPropertyValue('--l'), g = n.style.getPropertyValue('--g'); n.style.animation = 'none'; ['--l', '--g'].forEach((k) => n.style.setProperty(k, x.style.getPropertyValue(k))); x.replaceWith(n); requestAnimationFrame(() => { n.offsetWidth; n.style.setProperty('--l', l); n.style.setProperty('--g', g); }); }); vvGuarda(); };
  if (act === 'iax-lu') { if (!s.feito) return; eslGrava(s.feito.antes); delete s.feito; basSom('volta'); basVibra(6); refaz(); return; }
  if (s.feito) return; const c = K.conta(s), o = K.ops(s, c).find((x) => x.k === s.o); if (s.o === 'ver') { vvAbre('categoria', { area: c.area, mes: NOW_M }); return; }
  const antes = eslGrava(s.o === 'doa' ? { [c.area]: o.l, [c.doa.area]: c.doa.limite - c.doa.valor } : { [c.area]: o.l });
  s.feito = { antes, t: s.o === 'doa' ? `${esc(c.area)} e ${esc(c.doa.area)} com o limite novo` : `Limite de ${esc(c.area)} mudado` }; basSom('ok'); basVibra(12); if (typeof basCifFaz === 'function') basCifFaz('sim'); refaz();
}
