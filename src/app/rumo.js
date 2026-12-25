/* O plano que a pessoa confirmou no cadastro, vivo no Início (widget `plano`): a data da reserva, depois a do sonho dela (ou o que terá em 10 anos), num caminho que o Cifrão sobe,
   e quanto ainda dá para gastar neste mês. A conta é a mesma do cadastro (E.planoInicial), refeita com o patrimônio de hoje:
   guardou mais, a data chega antes. Só aparece com renda e meta de guardar, no ano de hoje. */
const RMO_CURVA = [[[6, 68], [40, 70], [50, 46], [78, 44]], [[78, 44], [104, 42], [112, 24], [134, 22]]];
function rmoPonto(f) { // o ponto do caminho em f (0 a 1), pelo comprimento
  const P = []; RMO_CURVA.forEach(([a, b, c, d]) => { for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t; P.push([0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); } });
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const alvo = f * L[L.length - 1], i = Math.max(1, L.findIndex((x) => x >= alvo)); return P[i];
}
function rmoDados() {
  const p = S.profile, st = S.plan.settings, renda = +p.rendaMensal || 0, meta = +S.C.metaAporteMes[NOW_M] || +st.metaAporte || 0; if (S.year !== NOW_Y || S.pesFiltro || !(renda > 0) || !(meta > 0)) return null;
  const patr = S.C.patrimonio[NOW_M] || 0, P = E.planoInicial({ renda, aporte: meta, patrimonio: patr, retorno: ONB_RET, hoje: { ano: NOW_Y, mes: NOW_M } }), R = P.reserva && P.reserva.meses > 0 ? P.reserva : null, q = ONB_QUERO[(p.focos || [])[0]] || ONB_QUERO.calma;
  const lim = cvtLim() || P.gastar || 0, quando = (d) => `<em>${MES_LONGO[d.mes].toLowerCase()} de ${d.ano}</em>`, g = objFoco(objAnalise()), s = !R && g && g.previsto && g.status !== 'concluido' && g.meses <= 180 ? g : null; // primeiro a reserva, depois o sonho dela, depois os 10 anos
  const A = R ? { t: `Sua reserva fica pronta em ${quando(R)}`, tem: patr, alvo: R.valor, img: 'reserva' } : s ? { t: `${esc(objNomeDe(s))}<br>em ${quando(s.previsto)}`, tem: s.saldo, alvo: s.valor, img: s.tipo, id: s.id } : { t: `<em>${brl0(P.dez)}</em> em ${P.anoDez}, ${q[3]}`, tem: patr, alvo: P.dez, img: q[1] };
  return { A, lim, gasto: S.C.despesas[NOW_M] || 0 };
}
// um cartão baixo (o grande foi recusado pelo Nathan): a data, quanto já tem e o que importa hoje, com o Cifrão subindo do lado
function rmoHtml() {
  const D = rmoDados(); if (!D) return ''; const { A } = D, f = Math.max(.05, Math.min(.74, A.alvo ? A.tem / A.alvo * .74 : 0)), [x, y] = rmoPonto(f), resta = D.lim - D.gasto;
  return `<button type="button" class="rmo" data-glass-skip ${A.id ? basIr('sonho-det', { id: A.id }) : basIr('planejamento')} aria-label="Seu plano. ${esc(A.t.replace(/<[^>]+>/g, ' '))}: ${esc(`${brl0(A.tem)} de ${brl0(A.alvo)}`)}">
    <span class="tx"><h3>${A.t}</h3><small><b>${brl0(A.tem)}</b> de ${brl0(A.alvo)}</small><em class="${resta < 0 ? 'mal' : ''}">${resta >= 0 ? `Dá para gastar ${brl0(resta)}` : `Passou ${brl0(-resta)} do limite`}</em></span>
    <span class="tr" aria-hidden="true"><svg viewBox="0 0 140 78"><defs><linearGradient id="rmo-g"><stop offset="0" stop-color="#7fb2ff"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>${['f', 'v'].map((c) => `<path class="${c}" pathLength="100" d="M6 68C40 70 50 46 78 44S112 24 134 22"${c === 'v' ? ` stroke-dasharray="${(f * 100).toFixed(1)} 200"` : ''}/>`).join('')}</svg>
      <img src="${onbImg(A.img)}" alt=""><span class="cif" style="left:${(x / 1.4).toFixed(1)}%;top:${(y / .78).toFixed(1)}%">${bvCif('cifrao', '#FFFFFF')}</span></span>
    <i class="nt-l keep">Conta a ${ONB_RET}% ao ano, sem promessa de rentabilidade.</i></button>`;
}
// nos primeiros dias o app só conhece parte dos gastos: sem isso, "dá para investir" mostraria a renda inteira
const rmoCedo = () => { const e = +S.profile.gastosMes || +S.plan.settings.orcPadrao || 0; return S.year === NOW_Y && e > 0 && E.diasDeConta(S.profile.criadoEm) < 30 && (S.C.despesas[NOW_M] || 0) < e * .4; };
// Gastos de quem ainda não anotou nada: mostra como é (um exemplo que se repete) e os três jeitos de começar
const rmoSemGasto = () => !Object.values(S.plans || {}).some((p) => (p.lancamentos || []).length);
function rmoGastosHtml() {
  const lim = cvtLim(), portas = [['gasto', 'Anotar um agora', 'Valor e nome. Leva 5 segundos.', basIr('gasto')], ['raio', 'Deixar no automático', 'O aviso do banco já vira gasto', basIr('anotar')], ['importar', 'Trazer o extrato', 'O mês inteiro de uma vez', 'data-act="bas-importar"']];
  return `<section class="card rmo-gv"><div class="ce" aria-hidden="true"><i class="ex">Exemplo</i><div class="nt">${instIcone('nubank')}<span><b>Compra aprovada</b><small>R$ 45,90 em PADARIA REAL</small></span></div><div class="ln"><i>${basCatIc('Alimentação')}</i><span><b>Padaria Real</b><small>Alimentação</small></span><em>R$ 45,90</em></div></div>
    <h3>${lim ? `Você tem ${brl0(lim)} para o mês.<br>Vamos ver para onde vão?` : 'Vamos ver para onde vai o seu dinheiro?'}</h3>
    <div class="po">${portas.map(([ic, t, s, at]) => `<button type="button" ${at}><i>${icn(ic)}</i><span><b>${t}</b><small>${s}</small></span>${I.chev}</button>`).join('')}</div></section>`;
}
