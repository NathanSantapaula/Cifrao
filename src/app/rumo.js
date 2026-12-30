/* Começo de quem acabou de chegar: a aba Gastos ainda sem nada e o "dá para investir" dos primeiros dias.
   O cartão do plano no Início (a data da reserva) foi apagado a pedido do Nathan em 30/12/2026: não refazer. */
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
