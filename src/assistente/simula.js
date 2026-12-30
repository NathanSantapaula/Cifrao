/* Simulador na conversa (resposta viva, veja viva.js): a pessoa arrasta o tempo, as colunas se acendem uma a uma, o total acompanha e o sonho aparece no gráfico,
   no mês em que é alcançado. De onde parte: `E.simulaDe`; as contas: `E.jurosCompostos` com o CDI que o app já lê. É simulação: sem promessa e sem indicar ativo. */
'use strict';
vvVoz({
  consultivo: { ia_simula: 'Com {valor} por mês, em {prazo} você teria cerca de {total}.', ia_simula_ini: 'Partindo de {valor}, em {prazo} você teria cerca de {total}.', ia_vv_juntar: 'Guardando {valor} por mês, você chega a {alvo} em {prazo}.', ia_vv_juntar_nao: 'Com {valor} por mês, {alvo} levaria mais de 30 anos. Aumente o valor e veja o prazo cair.' },
  direto: { ia_simula: '{valor} por mês, em {prazo}: cerca de {total}.', ia_simula_ini: '{valor} hoje, em {prazo}: cerca de {total}.', ia_vv_juntar: '{alvo}: {prazo}, com {valor} por mês.', ia_vv_juntar_nao: '{alvo}: mais de 30 anos com {valor} por mês. Aumente o valor.' },
  parceiro: { ia_simula: 'Com {valor} por mês, em {prazo} dá uns {total}.', ia_simula_ini: 'Começando com {valor}, em {prazo} dá uns {total}.', ia_vv_juntar: 'Com {valor} por mês, {alvo} chega em {prazo}. Bora!', ia_vv_juntar_nao: 'Com {valor} por mês, {alvo} demora mais de 30 anos. Aumenta aí e vê encurtar.' },
  acolhedor: { ia_simula: 'Guardando {valor} por mês, em {prazo} você teria perto de {total}!', ia_simula_ini: 'Começando com {valor}, em {prazo} você teria perto de {total}!', ia_vv_juntar: 'Guardando {valor} por mês, você chega a {alvo} em {prazo}. Dá para acelerar!', ia_vv_juntar_nao: 'Com {valor} por mês, {alvo} ainda fica longe. Aumente o valor e veja chegar mais perto!' },
});
IA_MOEDA.push('total'); IA_NUM.add('simular'); IA_PENSA_T.simular = 'Fazendo as contas…'; // respondida com os números do cliente, também no Invest
const SMC_LEVA = /^ia_(simula|disp$|disp_tudo$|inv_geral$|inv_cabe$|guardar|reserva$|obj_(prazo|atraso|quando|geral)$)/; // nas outras (sem sobra, sem dados, fora do plano) um simulador não faz sentido
const smcIni = (s) => { const c = VV.simula.conta(s); return s.pz || (c.k ? Math.min(c.n, (Math.floor(c.k / 12) + 1) * 12) : Math.min(60, c.n)); }; // um passo além do sonho, para ele acender
const smcOnde = (c, m) => Math.max(0, Math.min(c.N, Math.floor((m / c.n) * c.N + 0.02))); // quantas colunas estão acesas
const smcPasso = (v, sinal) => { const x = sinal < 0 ? v - 1 : v; return x < 500 ? 50 : x < 2000 ? 100 : x < 10000 ? 500 : 1000; };
VV.simula = {
  nome: 'Simulador', rot: 'Tempo guardando', dur: 1500, de: 'juntar',
  leva(r, q, d) {
    if (!SMC_LEVA.test(r.chave)) return null; const s = E.simulaDe(r.id, Object.assign({}, d, { texto: q })); if (!s) return null;
    if (s.alvo && s.alvo.id) { const g = objLista().find((x) => x.id === s.alvo.id); if (g) { s.alvo.nome = objNomeDe(g); s.alvo.o3 = obj3dDe(g); } } else if (s.alvo) { s.alvo.nome = 'Reserva de 6 meses'; s.alvo.o3 = 'reserva'; }
    s.id = r.id; s.pz = s.meses; delete s.meses; s.m = smcIni(s); if (r.id === 'simular') Object.assign(r.vars, { prazo: basPrazoTxt(s.m), total: this.conta(s).J[s.m - 1].total }); return s; // a frase já responde: quem ouve não vê o cartão
  },
  // "quando chego a 100 mil?": o alvo é o valor, partindo do que a pessoa já tem investido
  entende(x, d) {
    const C = d.C, b = E.simulaDe('simular', Object.assign({}, d, { texto: '' })), ini = Math.round(C ? +C.patrimonio[d.mes] || 0 : 0), s = { id: 'juntar', ap: b.ap, ini: ini < x.valor ? ini : 0, pz: null, alvo: { id: null, nome: '', valor: x.valor, saldo: ini < x.valor ? ini : 0, o3: 'trofeu' } }, c = this.conta(s); s.m = smcIni(s);
    return { r: { id: 'juntar', chave: c.k ? 'ia_vv_juntar' : 'ia_vv_juntar_nao', vars: { valor: s.ap, alvo: x.valor, prazo: c.k ? basPrazoTxt(c.k) : '' }, sug: ['aporte', 'objetivos'] }, viva: s };
  },
  conta(s) {
    const tx = iaCdi().v * 100, a = s.alvo, k0 = a ? E.jurosCompostos({ inicial: a.saldo, aporte: s.ap, taxa: tx, meses: 1, metas: [a] }).metas[0].meses : null, k = k0 && k0 <= 360 ? k0 : null;
    const A = E.simulaAnos(s.pz, k), n = A * 12, N = A === 30 ? 30 : 20, J = E.jurosCompostos({ inicial: s.ini, aporte: s.ap, taxa: tx, meses: n }).serie, top = Math.max(1, J[n - 1].total);
    const altos = Array.from({ length: 41 }, (_, i) => (i ? J[Math.max(0, Math.round((i * n) / 40) - 1)].total : s.ini) / top); // a corda, em 40 trechos
    return { z: 1, z0: 0, n, A, q: n / N, g: 12, N, k, J, top, altos, cols: Array.from({ length: N }, (_, j) => { const p = J[Math.round(((j + 1) * n) / N) - 1]; return { h: p.total / top, b: p.total > 0 ? p.aportado / p.total : 1 }; }) };
  },
  textos(s, c) {
    const p = c.J[s.m - 1], a = s.alvo, nome = a && (a.nome ? `<b translate="no">${esc(a.nome)}</b>` : `<b>${brl0(a.valor)}</b>`), v = brl0(p.total), t = `em ${basPrazoTxt(s.m)}`;
    return { v, t, l: `<span><i class="a"></i>${brl0(p.aportado)} ${s.ini ? 'seus' : 'guardados'}</span><span><i class="j"></i>${brl0(p.total - p.aportado)} de rendimento</span>`, a: `${t}: ${v}`,
      s: !a ? '' : !c.k ? `${nome} não chega em 30 anos com esse valor. Aumente quanto você guarda.` : `${nome} em ${basPrazoTxt(c.k)}${a.saldo > 0 && !s.ini ? ', com o que já tem' : ''}.` }; // não muda com o dedo, para o cartão não pular
  },
  topo: (s) => `<span class="vv-ap" role="group" aria-label="Quanto guardar por mês"><button type="button" data-vv-bt="ap" data-v="-1" aria-label="Guardar menos por mês">−</button><span><b data-smc-ap aria-live="polite">${brl0(s.ap)}</b><small>por mês</small></span><button type="button" data-vv-bt="ap" data-v="1" aria-label="Guardar mais por mês">+</button></span>`,
  graf(s, c) {
    const on = smcOnde(c, s.m), a = s.alvo, H = c.k ? c.J[c.k - 1].total / c.top : 0;
    const d = c.altos.map((h, i) => `${i ? 'L' : 'M'}${(i * 2.5).toFixed(1)} ${(100 - h * 100).toFixed(2)}`).join(' '), corda = (k) => `<svg class="smc-cd ${k}" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="h" d="${d}"/><path class="f" d="${d}"/><path class="b" d="${d}"/></svg>`;
    return `<div class="vv-c" style="--n:${c.N}">${c.cols.map((x, j) => `<i class="${j < on ? 'on' : ''}" style="height:${(x.h * 100).toFixed(1)}%;--b:${(x.b * 100).toFixed(1)}%"><s></s></i>`).join('')}</div>${corda('fria')}<span class="smc-jn"><span class="vv-enche"><span class="vv-segura">${corda('viva')}</span></span></span><span class="smc-bl vv-vai"><span class="vv-sobe"><i></i></span></span>${c.k ? `<span class="smc-al${s.m >= c.k ? ' on' : ''}" style="left:${((c.k / c.n) * 100).toFixed(2)}%;bottom:${(H * 100).toFixed(1)}%"><img src="assets/img/o3/${esc(a.o3 || 'outro')}.webp?v=7" alt="" width="40" height="40" draggable="false"></span>` : ''}`;
  },
  regua: (c) => { const q = c.A === 5 ? 1 : c.A === 10 ? 2 : c.A === 20 ? 5 : 10; return Array.from({ length: c.A / q }, (_, i) => (i + 1) * q).map((x) => `<span style="left:${(x / c.A) * 100}%">${x}${x === c.A ? ' anos' : ''}</span>`).join(''); },
  bt: (s) => (s.id === 'objetivos' && s.alvo ? { t: 'Planejar este sonho', ir: () => vvAbre('simular', { id: s.alvo.id }) } : { t: `Investir ${brl0(s.ap || s.ini)}`, ir: () => vvAbre('aporte', { valor: s.ap || s.ini }, 'aporte_simples') }),
  nota: () => `Simulação com CDI de ${iaPc(iaCdi().v, 2)} ao ano, bruto. Não é promessa.`,
  segue: (s) => [s.id !== 'reserva' && 'Qual a reserva de emergência ideal?', s.ap && s.id === 'simular' && `E se eu guardar ${brl0(s.ap * 2)} por mês?`],
  move(o, m, antes, seco) {
    const c = o.c, on = smcOnde(c, m), de = o.on == null ? smcOnde(c, antes) : o.on; if (on !== de) { const L = o.cs || (o.cs = [...o.el.g.querySelectorAll('.vv-c > i')]); for (let j = Math.min(on, de); j < Math.max(on, de); j++) if (L[j]) L[j].classList.toggle('on', j < on); if (!seco) vvToque(o, m % 12 === 0, on / c.N); } o.on = on;
    if (c.k && (antes >= c.k) !== (m >= c.k)) { const a = o.el.g.querySelector('.smc-al'), vai = m >= c.k; if (a) { a.classList.toggle('on', vai); if (vai && !vvCalmo() && !seco) a.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-9px) scale(1.28) rotate(-6deg)', offset: 0.35 }, { transform: 'translateY(0) scale(.95) rotate(2deg)', offset: 0.7 }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3, 0, .3, 1)' }); }
      if (vai && !seco) { if (o.dedo) { basVibra([10, 30, 14]); if (!o.tocou) { o.tocou = 1; basSom('sonho'); } } vvReage(o, ['ve-conquista', 'festa', 'comemorando']); } } // passou pelo sonho
  },
  // mais ou menos por mês: as colunas dão um pulo curto e o sonho anda no gráfico
  botao(o, _, v) {
    const s = o.s, sinal = +v, q = smcPasso(s.ap, sinal), ap = Math.max(s.ini ? 0 : 50, Math.min(1e6, sinal > 0 ? (Math.floor(s.ap / q) + 1) * q : (Math.ceil(s.ap / q) - 1) * q)); if (ap === s.ap) return;
    const c0 = o.c, larg = o.el.g.offsetWidth; s.ap = ap; o.cs = null; o.on = null; basSom('dente'); basVibra(6); const c = this.conta(s); s.m = Math.min(c.n, s.m); o.el.g.innerHTML = this.graf(s, c); if (c.n !== c0.n) o.sec.querySelector('.vv-y').innerHTML = this.regua(c); o.sec.querySelector('[data-smc-ap]').innerHTML = brl0(ap);
    if (!vvCalmo() && o.an) { o.el.g.querySelectorAll('.vv-c > i').forEach((x, j) => x.animate([{ transform: `scaleY(${sinal > 0 ? 0.88 : 1.1})` }, { transform: 'none' }], { duration: 420, delay: j * 9, easing: 'cubic-bezier(.3, 1.6, .5, 1)', fill: 'backwards' }));
      const al = o.el.g.querySelector('.smc-al'); if (al && c0.k) al.animate([{ translate: `${(c0.k / c0.n - c.k / c.n) * larg}px 0` }, { translate: '0 0' }], { duration: 460, easing: 'cubic-bezier(.3, 1.3, .5, 1)' }); }
    vvRefaz(o);
  },
};
