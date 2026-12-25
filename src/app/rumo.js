/* O plano que a pessoa confirmou no cadastro, vivo no Início (widget `plano`): a data da reserva, depois a do sonho dela (ou o que terá em 10 anos), num caminho que o Cifrão sobe,
   quanto ainda dá para gastar e quanto falta guardar neste mês. A conta é a mesma do cadastro (E.planoInicial), refeita com o patrimônio de hoje:
   guardou mais, a data chega antes. Só aparece com renda e meta de guardar, no ano de hoje. */
const RMO_CURVA = [[[8, 82], [86, 88], [112, 44], [178, 46]], [[178, 46], [240, 48], [262, 20], [300, 18]]];
function rmoPonto(f) { // o ponto do caminho em f (0 a 1), pelo comprimento
  const P = []; RMO_CURVA.forEach(([a, b, c, d]) => { for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t; P.push([0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); } });
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const alvo = f * L[L.length - 1], i = Math.max(1, L.findIndex((x) => x >= alvo)); return P[i];
}
function rmoDados() {
  const p = S.profile, st = S.plan.settings, renda = +p.rendaMensal || 0, meta = +S.C.metaAporteMes[NOW_M] || +st.metaAporte || 0; if (S.year !== NOW_Y || S.pesFiltro || !(renda > 0) || !(meta > 0)) return null;
  const patr = S.C.patrimonio[NOW_M] || 0, P = E.planoInicial({ renda, aporte: meta, patrimonio: patr, retorno: ONB_RET, hoje: { ano: NOW_Y, mes: NOW_M } }), R = P.reserva && P.reserva.meses > 0 ? P.reserva : null, q = ONB_QUERO[(p.focos || [])[0]] || ONB_QUERO.calma;
  const lim = cvtLim() || P.gastar || 0, quando = (d) => `<em>${MES_LONGO[d.mes].toLowerCase()} de ${d.ano}</em>`, g = objFoco(objAnalise()), s = !R && g && g.previsto && g.status !== 'concluido' && g.meses <= 180 ? g : null; // primeiro a reserva, depois o sonho dela, depois os 10 anos
  const A = R ? { t: `Sua reserva fica pronta em ${quando(R)}`, tem: patr, alvo: R.valor, img: 'reserva' } : s ? { t: `${esc(objNomeDe(s))}<br>em ${quando(s.previsto)}`, tem: s.saldo, alvo: s.valor, img: s.tipo, id: s.id } : { t: `<em>${brl0(P.dez)}</em> em ${P.anoDez}, ${q[3]}`, tem: patr, alvo: P.dez, img: q[1] };
  return { A, meta, lim, gasto: S.C.despesas[NOW_M] || 0, guardou: S.C.aplicado[NOW_M] || 0 };
}
function rmoHtml() {
  const D = rmoDados(); if (!D) return ''; const { A } = D, f = Math.max(.04, Math.min(.86, A.alvo ? A.tem / A.alvo : 0)), [x, y] = rmoPonto(f), resta = D.lim - D.gasto, falta = D.meta - D.guardou;
  const bloco = (at, ic, t, v, u, cls) => `<button type="button" class="${cls}" ${at}><small>${icn(ic)}${t}</small><b>${v}</b><i style="--u:${Math.max(0, Math.min(100, u * 100)).toFixed(1)}%"></i></button>`;
  return `<section class="rmo" data-glass-skip><button type="button" class="ir" ${A.id ? basIr('sonho-det', { id: A.id }) : basIr('planejamento')} aria-label="${A.id ? 'Ver o meu sonho' : 'Ver o meu planejamento'}"><small>Seu plano</small>${I.chev}</button>
    <h3>${A.t}</h3>
    <div class="tr" role="img" aria-label="${esc(`${brl0(A.tem)} de ${brl0(A.alvo)}`)}"><svg viewBox="0 0 320 100" aria-hidden="true"><defs><linearGradient id="rmo-g"><stop offset="0" stop-color="#7fb2ff"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>${['f', 'v'].map((c) => `<path class="${c}" pathLength="100" d="M8 82C86 88 112 44 178 46S262 20 300 18"${c === 'v' ? ` stroke-dasharray="${(f * 100).toFixed(1)} 200"` : ''}/>`).join('')}</svg>
      <img src="${onbImg(A.img)}" alt=""><span class="cif" aria-hidden="true" style="left:${(x / 3.2).toFixed(1)}%;top:${y.toFixed(1)}%">${bvCif('cifrao', '#FFFFFF')}</span><p><b>${brl0(A.tem)}</b> de ${brl0(A.alvo)}</p></div>
    <div class="dois">${bloco('data-act="bas-aba" data-v="gastos"', 'cartao', resta >= 0 ? 'Dá para gastar' : 'Passou do limite', brl0(Math.abs(resta)), D.lim ? D.gasto / D.lim : 0, resta < 0 ? 'mal' : '')}${bloco(falta > .5 ? basIrInv() : 'data-act="bas-aba" data-v="investir"', falta > .5 ? 'moeda' : 'check', falta > .5 ? 'Falta guardar' : 'Guardado', brl0(falta > .5 ? falta : D.guardou), D.meta ? D.guardou / D.meta : 0, falta > .5 ? '' : 'bom')}</div>
    <p class="nt-l keep">Conta a ${ONB_RET}% ao ano. Não é promessa de rentabilidade.</p></section>`;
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
