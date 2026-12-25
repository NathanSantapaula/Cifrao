/* Widgets do Início em cartões próprios (.wd, widgets-inicio.css), refeitos em 25/12/2026: cada pergunta tem a sua forma, nada sai para fora do cartão
   e o vão entre eles é um só (a grade em organizar.css). Tamanhos: p (metade), m (largura toda) e g (alto). Os três do fim se ganham com metas (premios.js).
   Entram em basSecsInicio por basWidgetsNovos(secs); nomes, grupos e tamanhos ficam em BAS_SECS e BAS_WG (app.js). */
'use strict';

const wdVal = (v) => (Math.abs(v) >= 1e6 ? brl0(v) : basCent(v));
const wdTopo = (k, v, sub) => `<span class="wd-t"><small>${k}</small><b>${v}</b>${sub ? `<em>${sub}</em>` : ''}</span>`;
const wdBarra = (f, cls) => `<i class="wd-b${cls ? ` ${cls}` : ''}" aria-hidden="true"><i style="width:${(Math.max(0, Math.min(1, f || 0)) * 100).toFixed(1)}%"></i></i>`;
// quanto guardou: meio arco com a marca dos 20%, a referência de guardar bem
function wdArco(f) {
  const v = Math.max(0, Math.min(1, f || 0)), R = 44, C = Math.PI * R, a = Math.PI * (1 - .2), p = (r) => `${(56 + Math.cos(a) * r).toFixed(1)} ${(54 - Math.sin(a) * r).toFixed(1)}`;
  return `<span class="wd-arco${f == null ? '' : f >= .2 ? ' ok' : f >= 0 ? ' meio' : ' ruim'}" aria-hidden="true"><svg viewBox="0 0 112 62"><path class="f" d="M12 54a44 44 0 0 1 88 0"/>${v > 0 ? `<path class="v" d="M12 54a44 44 0 0 1 88 0" style="stroke-dasharray:${(C * v).toFixed(1)}px 400px"/>` : ''}<path class="m" d="M${p(35)} L${p(53)}"/></svg><b>${f == null ? '–' : `${Math.round(f * 100)}%`}</b></span>`;
}

function basWidgetsNovos(secs) {
  const C = S.C, j = basJan(), m = j.ate, tam = (id) => basTamDe('inicio', id), P = (id) => tam(id) === 'p', agora = S.year === NOW_Y && m === NOW_M, mes = MES_LONGO[m], sai = +C.despesas[m] || 0, en = +C.receita[m] || 0, orc = +C.orcamento[m] || 0, L = basAnalise(m);
  const wd = (id, cls, attrs, html, rot) => `<button type="button" class="wd wd-${tam(id)}${cls ? ` ${cls}` : ''}" ${attrs}${rot ? ` aria-label="${esc(rot)}"` : ''}>${html}</button>`, gastos = 'data-act="bas-aba" data-v="gastos"', mais = `<i class="wd-mais" aria-hidden="true">${I.plus}</i>`;

  // Gasto este mês: o acumulado dia a dia
  const R = L.ritmo, acum = R ? (R.diaAtual ? R.acum.slice(0, R.diaAtual) : R.acum) : [];
  secs.gastomes = wd('gastomes', 'gm', gastos, `${wdTopo(agora ? 'Gasto este mês' : `Gasto em ${mes}`, wdVal(sai), P('gastomes') ? '' : orc > 0 ? (sai <= orc ? `Cabem ${brl0(orc - sai)} até o limite` : `<span class="neg">${brl0(sai - orc)} acima do limite</span>`) : '')}<span class="wd-gr">${basSpark(acum)}</span>${tam('gastomes') === 'g' && R && R.projecao != null ? `<span class="wd-r">No ritmo de hoje, fecha em <b>${brl0(R.projecao)}</b></span>` : ''}`);
  // Entrou este mês: os últimos meses em colunas, a deste acesa
  const vaE = m > 0 ? E.variacao(en, C.receita[m - 1]) : null, Ls = C.receita.slice(Math.max(0, m - (P('entrou') ? 5 : 11)), m + 1), mxE = Math.max(1, ...Ls);
  secs.entrou = wd('entrou', 'en', basIr('entradas'), `${wdTopo(agora ? 'Entrou este mês' : `Entrou em ${mes}`, wdVal(en), vaE == null || P('entrou') ? '' : `<span class="${vaE >= 0 ? 'pos' : 'neg'}">${vaE >= 0 ? '↑' : '↓'} ${pct(Math.abs(vaE))}</span> que em ${MES_LONGO[m - 1]}`)}<span class="wd-col" aria-hidden="true">${Ls.map((v, i) => `<i${i === Ls.length - 1 ? ' class="on"' : ''} style="--h:${Math.max(8, v / mxE * 100).toFixed(0)}%"></i>`).join('')}</span>`);
  // Próximas contas (o médio é a lista de sempre)
  const K = basContas(m), falta = K.itens.filter((x) => !x.pago);
  secs.proximas = P('proximas') ? wd('proximas', 'px', gastos, `${wdTopo('Próximas contas', falta.length ? wdVal(K.falta) : K.itens.length ? 'Tudo pago' : 'Nenhuma', falta.length ? `${falta.length} ${falta.length === 1 ? 'conta falta' : 'contas faltam'}` : '')}${falta.length ? `<span class="wd-px">${falta.slice(0, 2).map((x) => `<span><i></i>${esc(x.nome)}</span>`).join('')}</span>` : `<span class="wd-ok" aria-hidden="true">${I.check}</span>`}`)
    : basSecao('Próximas contas', `<small class="bas-raio-t">${falta.length ? `Faltam ${brl0(K.falta)}` : ''}</small>`, falta.length ? `<ul class="bas-ativ">${falta.slice(0, 3).map(basContaLinha).join('')}</ul>` : basCard(basVazio(K.itens.length ? 'Tudo pago neste mês.' : 'Nenhuma conta do mês anotada.')));

  // Cartão: a face de verdade, inteira dentro do widget
  const INS = basGastoInsts(), ci = INS[0], tot = basSomaJ(C.despesas);
  if (ci) { const i = instDe(ci.k), f = ((S.profile.cartaoEstilo || {})[ci.k] || {}).f;
    secs.cartao = wd('cartao', 'ct', basIr('cartao', { id: ci.k }), `<span class="bas-wg-cf" aria-hidden="true">${basCartaoFace(ci.k)}</span>${wdTopo(`${esc(i[1])}${f ? ` ·· ${esc(f)}` : ''}`, wdVal(ci.v), P('cartao') || !(tot > 0) ? '' : `${pct(ci.v / tot)} dos gastos ${esc(basJanFrase())}`)}`, `${i[1]}: ver os gastos`); }
  else secs.cartao = wd('cartao', 'cv', basIr('cartao-novo'), `${mais}${wdTopo('Cartão', 'Adicionar', P('cartao') ? '' : 'Veja quanto sai em cada um')}`);
  // Seus cartões: uma linha por banco, com a parte de cada um
  const comV = INS.filter((x) => x.v > 0).slice(0, 4), mxC = comV.length ? comV[0].v : 1;
  secs.cartoes = comV.length ? `<section class="wd wd-m cs"><header><small>Seus cartões</small><b>${brl0(comV.reduce((t, x) => t + x.v, 0))}</b></header>${comV.map((x) => { const i = instDe(x.k); return `<button type="button" class="wd-l" ${basIr('cartao', { id: x.k })} aria-label="${esc(i[1])}: ver os gastos">${instIcone(x.k)}<span><b>${esc(i[1])}</b><i class="wd-b"><i style="width:${(x.v / mxC * 100).toFixed(1)}%;background:${esc(i[2] || '')}"></i></i></span><em>${brl0(x.v)}<small>${pct(x.v / (tot || 1))}</small></em></button>`; }).join('')}</section>` : '';

  // Investindo sem parar: os últimos 12 meses, cada um com a sua inicial
  const SQ = basSeqDados(), ultM = SQ.meses.slice(P('seqinv') ? -6 : -12);
  secs.seqinv = wd('seqinv', 'sq', basIr('sequencia'), `${wdTopo(P('seqinv') ? 'Sem parar' : 'Investindo sem parar', `${SQ.Q.atual} ${SQ.Q.atual === 1 ? 'mês' : 'meses'}`, P('seqinv') ? '' : SQ.Q.atual > 0 && SQ.Q.atual >= SQ.Q.maior ? 'É o seu recorde' : SQ.Q.maior > 0 ? `Seu recorde é ${SQ.Q.maior}` : 'Comece com qualquer valor')}<span class="wd-sq" style="--n:${ultM.length}" aria-hidden="true">${ultM.map((x) => `<span class="${x.v > 0 ? 'on' : ''}"><i></i>${MES[x.mes][0]}</span>`).join('')}</span>${SQ.Q.atual > 0 ? basSai('fogo') : ''}`);
  // Guardou: a parte da renda que ficou
  const gu = en > 0 ? (en - sai) / en : null;
  secs.poupanca = wd('poupanca', 'gu', gastos, `${wdArco(gu)}${wdTopo(agora ? 'Guardou este mês' : `Guardou em ${mes}`, wdVal(Math.max(0, en - sai)), P('poupanca') ? '' : gu == null ? 'Sem entradas no mês' : gu >= .2 ? 'Acima dos 20% que fazem diferença' : gu >= 0 ? 'A marca mostra os 20%' : 'Saiu mais do que entrou')}`);
  // Limite usado: uma bateria de 10 cargas; passou do limite, ela fica vermelha e diz quanto
  const uso = orc > 0 ? sai / orc : 0, passou = uso > 1;
  secs.limiteuso = orc > 0 ? wd('limiteuso', `lu${passou ? ' ruim' : uso > .85 ? ' meio' : ''}`, basIr('limite'), `${wdTopo(passou ? 'Passou do limite' : 'Ainda cabem', wdVal(Math.abs(orc - sai)), P('limiteuso') ? '' : `${brl0(sai)} de ${brl0(orc)}`)}<span class="wd-bat" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<i class="${passou || uso * 10 > k + .02 ? 'on' : ''}" style="--k:${k}"></i>`).join('')}</span>${P('limiteuso') ? `<span class="wd-pe"><span>${passou ? 'Limite' : `${Math.round(uso * 100)}% usado`}</span><span>${brl0(orc)}</span></span>` : ''}`)
    : wd('limiteuso', 'cv', basIr('limite'), `${mais}${wdTopo('Limite do mês', 'Definir', P('limiteuso') ? '' : 'Quanto gastar no máximo')}`);
  // Fluxo do mês: entrou e saiu lado a lado, e o saldo
  const mx = Math.max(1, en, sai), sd = en - sai;
  secs.fluxo = wd('fluxo', 'fx', gastos, `${wdTopo(agora ? 'Fluxo do mês' : `Fluxo de ${mes}`, `<span class="${sd >= 0 ? 'pos' : 'neg'}">${sd >= 0 ? '+' : '−'}${wdVal(Math.abs(sd))}</span>`)}<span class="wd-fx">${[['e', 'Entrou', en], ['s', 'Saiu', sai]].map(([c, n, v]) => `<span><span>${n}<b>${brl0(v)}</b></span><i class="${c}"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></i></span>`).join('')}</span>`);
  // Onde mais gastou: a barra repartida e cada área na sua linha
  const cats = (L.porCat || []).slice(0, 4), CORES = ['#3B6CFF', '#FF7A59', '#F5B83D', '#B57BFF'];
  secs.categorias = cats.length ? wd('categorias', 'ca', gastos, `${wdTopo('Onde mais gastou', esc(cats[0].nome), `${pct(cats[0].pct)} dos gastos`)}<span class="wd-ca" aria-hidden="true">${cats.map((c, i) => `<i style="flex:${Math.max(.03, c.pct).toFixed(3)};background:${CORES[i]}"></i>`).join('')}</span>${P('categorias') ? '' : `<span class="wd-cl">${cats.map((c, i) => `<span><i style="background:${CORES[i]}"></i>${esc(c.nome)}<b>${brl0(c.total)}</b></span>`).join('')}</span>`}`) : '';

  // Dá para investir e o sonho, pequenos (os médios nascem em basSecsInicio)
  const D = E.disponivelAporte({ C, mes: j.de, ate: j.ate, metaMes: C.metaAporteMes }), fm = D.meta > 0 ? Math.min(1, (D.aportado || 0) / D.meta) : null;
  if (P('disp') && !rmoCedo()) secs.disp = wd('disp', D.disponivel > .005 ? 'dp' : 'dp ok', basIrInv(), `<i class="wd-ir" aria-hidden="true">${D.disponivel > .005 ? I.up : I.check}</i>${wdTopo('Dá para investir', D.disponivel > .005 ? wdVal(D.disponivel) : D.sobra > .005 ? 'Tudo investido' : 'Sem sobra')}${fm == null ? (D.disponivel > .005 ? `<span class="wd-cta">Investir</span>` : '') : `<span class="wd-mt"><span>Meta do mês<b>${Math.round(fm * 100)}%</b></span>${wdBarra(fm)}</span>`}`);
  if (P('sonho')) { const g = objFoco(objAnalise());
    secs.sonho = g ? wd('sonho', 'sn', basIr('sonhos'), `<img src="assets/img/o3/${esc(obj3dDe(g))}.png?v=4" alt="" width="104" height="104" decoding="async"><span class="wd-t"><b>${esc(objNomeDe(g))}</b><em>${brl0(g.saldo)}</em></span><span class="wd-sb">${wdBarra(g.progresso)}<b>${Math.floor(g.progresso * 100)}%</b></span>`, `${objNomeDe(g)}: ${pct(g.progresso)}`) : wd('sonho', 'sn cv', basIr('sonho-novo'), `${mais}${wdTopo('Seu sonho', 'Criar')}`); }

  // O que o assistente notou, quando não há nada: o Cifrão tranquilo (com aviso, é a cena de avCartao)
  if (/bas-w-aviso ok/.test(secs.aviso || '')) secs.aviso = `<button type="button" class="wd wd-m av" data-act="bas-ia-avisos"><span class="cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><span class="wd-t"><b>Tudo em dia</b><em>Nada precisa de você agora.</em></span>${I.chev}</button>`;
  // Seu universo: o globo à noite
  if (secs.globo) secs.globo = `<button type="button" class="wd wd-m gl" data-act="bas-globo"><span class="wd-ceu" aria-hidden="true"></span><span class="wd-globo" aria-hidden="true"><i></i></span><span class="wd-t"><small>Seu universo</small><b>${wdVal(C.patrimonio[m] || 0)}</b><em>Toque para entrar</em></span></button>`;

  // Convite. O prêmio só aparece com CFG.indicacao = { amigos, meses } ligada; sem ela, convida sem prometer nada
  const PR = CFG.indicacao && +CFG.indicacao.amigos > 0 ? CFG.indicacao : null, nT = PR ? +PR.amigos : 0, nI = Math.min(nT, (S.profile.indicacoes || []).length), cod = basIndCodigo(), faltaI = nT - nI, gInd = tam('indique') === 'g';
  secs.indique = `<section class="wd wd-${tam('indique')} id"><div class="wd-t"><small>${PR ? 'Indique e ganhe' : 'Seu convite'}</small><b>${PR ? `${+PR.meses} ${+PR.meses === 1 ? 'mês grátis' : 'meses grátis'}` : 'Chame um amigo'}</b><em>${!PR ? 'Dinheiro em ordem é melhor com companhia.' : faltaI ? `Quando ${faltaI === nT ? nT : `mais ${faltaI}`} ${faltaI === 1 ? 'amigo assinar' : 'amigos assinarem'} com o seu código` : 'Você conseguiu!'}</em></div>${PR ? `<span class="wd-moedas" role="img" aria-label="${nI} de ${nT} amigos">${Array.from({ length: nT }, (_, k) => (k < nI ? '<img src="assets/img/emoji/moeda.png" alt="" width="34" height="34">' : `<i>${k + 1}</i>`)).join('')}</span>` : ''}<div class="wd-ip">${gInd || !PR ? `<span aria-label="Seu código: ${cod}" translate="no">${cod}</span>` : ''}<button type="button" data-act="bas-indicar">Convidar${gInd ? ' amigos' : ''}</button></div></section>`;

  /* ---- os que se ganham ---- */
  const CE = basCeuDe(SQ.meses), G = CE.atual.acesas || !CE.completas.length ? CE.atual : CE.completas[CE.completas.length - 1], nv = basNivel(SQ.Q.atual);
  secs.ceu = `<button type="button" class="wd wd-${tam('ceu')} ceu" ${basIr('sequencia')} style="--jx-c:${(BAS_GEMAS[nv] || BAS_GEMAS.base)[3]}"><span class="wd-svg">${basCeuSvg(G, nv, 'w', true)}</span><span class="wd-t"><small>Seu céu</small><b>${esc(G.c.n)}</b>${P('ceu') ? '' : `<em>${G.acesas === G.c.e.length ? `Completa, com ${G.acesas} estrelas` : `${G.acesas} de ${G.c.e.length} estrelas acesas`}</em>`}</span></button>`;
  const med = BAS_SEQ_MARCOS.filter((x) => SQ.Q.maior >= x[0]), prox = BAS_SEQ_MARCOS.find((x) => SQ.Q.maior < x[0]), ultMed = med[med.length - 1];
  secs.medalhas = `<button type="button" class="wd wd-${tam('medalhas')} md" ${basIr('sequencia')}>${P('medalhas') ? `<span class="wd-m1">${ultMed ? basBrasao(ultMed[0], ultMed[3], true) : ''}</span>${wdTopo('Última medalha', ultMed ? esc(ultMed[1]) : 'A caminho')}` : `${wdTopo('Suas medalhas', `${med.length} de ${BAS_SEQ_MARCOS.length}`, prox ? `Faltam ${prox[0] - SQ.Q.atual} meses seguidos para ${esc(prox[1])}` : 'Coleção completa')}<span class="wd-ms">${BAS_SEQ_MARCOS.map((x) => `<span class="${SQ.Q.maior >= x[0] ? '' : 'fora'}">${basBrasao(x[0], x[3], SQ.Q.maior >= x[0])}</span>`).join('')}</span>`}</button>`;
  const mk = E.marcoPatrimonio(C.patrimonio[m]);
  secs.marco = wd('marco', 'mk', 'data-act="bas-aba" data-v="investir"', `${wdTopo('Próximo marco', brl0(mk.ate), P('marco') ? '' : `Faltam ${brl0(mk.falta)}`)}<span class="wd-mk" aria-hidden="true"><i style="--p:${(mk.pct * 100).toFixed(1)}%"></i><b style="left:${Math.min(92, Math.max(8, mk.pct * 100)).toFixed(1)}%">${Math.floor(mk.pct * 100)}%</b></span><span class="wd-pe"><span>${brl0(mk.de)}</span><span>${brl0(mk.ate)}</span></span>`);
}
