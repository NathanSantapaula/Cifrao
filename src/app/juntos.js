/* "Juntos": o que o plano já fez pela pessoa, com os números dela (E.balanco, testado). Vem antes do cancelamento e alimenta a tela Plano (andares, linha do tempo e os três lado a lado).
   Regra: só entra número que saiu dos dados dela; sem história ainda, a tela convida a continuar os primeiros passos.
   Cancelar segue sempre à vista e funcionando: a cada motivo, uma saída de verdade (plano menor, ligar o automático, levar os dados), nunca um obstáculo. */
const jntDados = () => E.balanco(S.plans, { ano: NOW_Y, mes: new Date().getMonth() });
function jntBlocos(b) {
  const L = [b.investido >= 1 && temRecurso('investimentos') && ['barras', brl0(b.investido), 'que você investiu'], b.economia >= 1 && ['medidor', brl0(b.economia), 'a menos de gasto por mês, do começo até aqui'], b.auto >= 3 && ['raio', String(b.auto), 'gastos que eu anotei sozinho'], b.gastos >= 1 && ['gasto', String(b.gastos), b.gastos === 1 ? 'gasto no lugar certo' : 'gastos no lugar certo'], b.proventos >= 1 && temRecurso('proventos') && ['moeda', brl0(b.proventos), 'de proventos que caíram'], (S.profile.objetivos || []).length && ['estrela', String(S.profile.objetivos.length), S.profile.objetivos.length === 1 ? 'sonho com data' : 'sonhos com data']].filter(Boolean).slice(0, 4);
  return L.length < 2 ? '' : `<ul class="jnt-g${L.length === 3 ? ' tres' : ''}">${L.map(([ic, v, t], i) => `<li style="--i:${i}">${icn(ic)}<b${v.length > 8 ? ' class="p"' : ''}>${esc(v)}</b><span>${t}</span></li>`).join('')}</ul>`;
}
const jntMeses = (n) => (n >= 24 ? `${Math.floor(n / 12)} anos` : n === 12 ? '1 ano' : `${n} meses`);
function jntHero() { // antes de cancelar: o que é dela, com os números dela
  const g = jntBlocos(jntDados()), nome = asnEu();
  return `<section class="jnt sai" data-glass-skip><span class="cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><h2>${g ? `${nome ? `${esc(nome)}, t` : 'T'}udo isto<br>é seu.` : 'Antes de ir,<br>um minuto.'}</h2>${g || '<p class="so">Se cancelar, tudo continua liberado até o fim do período pago.</p>'}</section>`;
}
// escolheu um plano e não terminou (ou o pagamento ainda não foi confirmado): diz a verdade e deixa terminar
const jntPend = () => { const id = pendente(); return id ? `<section class="jnt-pd card"><b>Falta pouco para o ${esc(nomePlano(id))}</b><p>${naLoja() ? 'É só concluir a assinatura.' : `Já pagou? Abre sozinho quando o ${esc(primeiroNome())} confirmar.`}</p><button type="button" data-jnt="pend">${naLoja() ? 'Concluir' : 'Ainda não paguei'}${icn('seta_d')}</button></section>` : ''; };
/* ---------- a tela Plano ----------
   Desenho do Nathan (26/12/2026): os três planos são andares, com o Cifrão em pé no dela; tocar noutro o faz pular para lá e diz o que muda. Depois, a linha do tempo de como funciona.
   "Mais detalhes" abre os três lado a lado, e no fim da página ficam a cobrança e o cancelamento.
   Só diz data que o banco guarda (assinaturas.valido_ate): a mensalidade automática e a loja não guardam o dia, então a tela não inventa um. */
const PLN_IDS = ['organizacao', 'investidor', 'completo'];
const plnNo = (id) => (id === 'completo' ? 'na' : 'no'), plnO = (id) => (id === 'completo' ? 'a' : 'o');
const plnDia = (t, longo) => new Date(t).toLocaleDateString('pt-BR', Object.assign({ day: 'numeric', month: longo ? 'long' : 'short' }, longo && new Date(t).getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}));
// a situação dela, num lugar só: plano, de onde vem a cobrança e o que dá para afirmar
function plnSit() {
  const id = planoAtual(), a = S.assinatura || {}, o = String(a.origem || ''), livre = Store.mode === 'local' ? 'Demonstração' : S.isAdmin ? 'Acesso total' : '', tg = !livre && tgAtivo(), fam = !livre && famMinhaFam(), nat = primeiroNome();
  const tipo = livre ? 'livre' : tg ? 'teste' : id === 'gratis' ? (fam ? 'familia' : 'sem') : /familia$/.test(o) ? 'familia' : /^mp/.test(o) ? 'mp' : /^loja/.test(o) || naLoja() ? 'loja' : 'manual';
  const ate = id !== 'gratis' && a.valido_ate ? Date.parse(a.valido_ate) : 0, loja = naLoja() && window.Capacitor.getPlatform() !== 'ios' ? 'Google Play' : 'App Store';
  return { id, tipo, ate, livre, uma: o === 'mp_pacote', fam, dono: fam ? famPrim(fam.m) : '', donoPl: fam ? (S.famEstado || {}).plano_dono || 'gratis' : '', pago: id !== 'gratis' && !livre && !tg, nat, loja: !naLoja() ? 'na loja do celular' : loja === 'App Store' ? 'na App Store' : 'no Google Play' };
}
const PLN_SOMA = { organizacao: () => 'Os gastos, o limite do mês, os cartões e uma data para cada sonho.', investidor: () => 'Os bancos entram sozinhos. Mais a carteira, os proventos e a tela do computador.', completo: () => `O ${esc(primeiroNome())} monta a carteira, responde no app e a família entra junto.` };
function plnStatus(s) {
  if (s.livre) return s.livre; if (s.tipo === 'teste') return `Teste grátis até ${plnDia(s.ate, true)}`; if (s.tipo === 'sem') return tstUsou() ? 'O teste acabou. Os seus dados seguem guardados.' : 'Você ainda não tem um plano';
  if (s.tipo === 'familia') return s.id === 'gratis' ? (s.donoPl === 'gratis' ? `Pausado junto com o plano de ${esc(s.dono)}` : `Falta ativar a sua parte`) : `Na família${s.dono ? ` de ${esc(s.dono)}` : ''}`;
  if (s.ate) return `Vale até ${plnDia(s.ate, true)}`; return s.tipo === 'mp' ? `${esc(precoTxt(s.id))} por mês` : s.tipo === 'loja' ? `Assinado ${s.loja}` : `Combinado com o ${esc(s.nat)}`;
}
// o cartão embaixo dos andares: o próximo degrau, ou o que muda no andar tocado
function plnCaixa(s, k) {
  const id = PLN_IDS[k], meu = PLN_IDS.indexOf(s.id), nome = esc(nomePlano(id)), preco = precoPlano(id) > 0 || (naLoja() && lojaPacotes[id]) ? ` por ${esc(precoTxt(id))} por mês` : '', vai = (t, id2) => `<button type="button" class="ok" data-act="bas-plano" data-plano="${id2 || id}">${t}</button>`;
  if (s.tipo === 'familia' && s.id === 'gratis') return s.donoPl === 'gratis' ? `<h3>Nada se perdeu</h3><p>Volta a abrir quando ${esc(s.dono)} renovar. Ou siga com um plano só seu.</p>${vai('Assinar o meu plano', 'completo')}` : `<h3>A sua parte é um terço</h3><p>Você já está na família de ${esc(s.dono)}. Falta ativar ${plnO(s.donoPl)} ${esc(nomePlano(s.donoPl))}.</p>${famPagarBtn(s.donoPl)}`;
  if (s.tipo === 'teste' && k === meu) return `<h3>Fique no ${nome}</h3><p>Tudo o que você já montou continua aberto. Se não quiser, nada é cobrado.</p><button type="button" class="ok" data-jnt="fim">Continuar com tudo</button>`;
  if (s.id === 'gratis') { const t = tgPode() && id === 'investidor'; return `<h3>${nome}</h3><p>${PLN_SOMA[id]()}</p>${t ? `<button type="button" class="ok" data-jnt="teste">Abrir por ${+CFG.testeDias} dias grátis</button><small>Sem cartão. No fim, nada é cobrado sozinho.</small>` : id === 'investidor' && tstUsou() ? '<button type="button" class="ok" data-jnt="fim">Voltar para o Investidor</button>' : vai(`Subir${preco}`)}`; }
  if (k > meu) return `<h3>Mais um andar: ${nome}</h3><p>${PLN_SOMA[id]()}</p>${vai(`Subir${preco}`)}`;
  if (k === meu) return `<h3>${id === 'completo' ? 'O andar mais alto' : `O seu andar: ${nome}`}</h3><p>${PLN_SOMA[id]()}</p>${id === 'completo' ? `<button type="button" class="ok" ${basIr('assessoria')}>Abrir a minha assessoria</button>` : `<button type="button" class="ok sec" data-pln="${k + 1}">Ver o andar de cima</button>`}`;
  return `<h3>${nome}</h3><p>${PLN_SOMA[id]()} ${id === 'investidor' ? `O ${esc(s.nat)} e a família ficam ${plnNo('completo')} ${esc(nomePlano('completo'))}.` : 'Bancos, carteira e computador ficam no Investidor.'}</p>${s.livre ? '' : `<button type="button" class="ok sec" data-act="bas-plano" data-plano="${id}">Mudar${preco}</button>`}`;
}
const plnPe = (s) => { const m = PLN_IDS.indexOf(s.id); return m < 0 ? (PLN_IDS.includes(s.donoPl) ? PLN_IDS.indexOf(s.donoPl) : 1) : m; }; // sem plano, ele espera no Investidor (ou no andar de quem o convidou)
const plnMostra = (s) => (s.id === 'gratis' || s.tipo === 'teste' ? plnPe(s) : Math.min(2, plnPe(s) + 1)); // o cartão começa no próximo andar
function plnAndares(s) {
  const m = PLN_IDS.indexOf(s.id), pe = plnPe(s);
  return `<section class="pln" data-glass-skip><h2>${m < 0 ? (s.donoPl === 'gratis' || (!s.fam && tstUsou()) ? 'O seu lugar<br>está guardado' : s.fam ? 'O seu andar<br>está pronto' : 'Escolha<br>o seu andar') : `Você está<br>${plnNo(s.id)} ${esc(nomePlano(s.id))}`}</h2><p class="st">${plnStatus(s)}</p>
    <div class="pred" style="--pe:${pe}">${PLN_IDS.map((id, i) => `<button type="button" class="and${i === m ? ' meu' : ''}${m >= 0 && i < m ? ' tem' : ''}${i > pe ? ' pln-ar' : ''}" style="--i:${i}" data-pln="${i}" aria-pressed="${i === pe}"><b>${esc(nomePlano(id))}</b></button>`).join('')}<span class="fig" aria-hidden="true"><i>${bvCif('cifrao', '#FFFFFF')}</i></span></div>
    <div class="cai" aria-live="polite">${plnCaixa(s, plnMostra(s))}</div></section>`;
}
// tocar num andar: o Cifrão agacha, pula, e o cartão conta o que muda
function plnVai(b) {
  const d = b.closest('.pln'), p = d.querySelector('.pred'), k = +b.dataset.pln, de = +p.style.getPropertyValue('--pe'), s = plnSit(), cai = d.querySelector('.cai'), calmo = onbCalmo(); onbVibra(8); basSom('vidrinho', 0, { h: .3 + k * .3 });
  p.style.setProperty('--pe', k); p.querySelectorAll('.and').forEach((x, i) => { x.classList.toggle('pln-ar', i > k); x.setAttribute('aria-pressed', i === k); }); cai.innerHTML = plnCaixa(s, k); if (calmo) return;
  const h = k === de ? 9 : 20; p.querySelector('.fig i').animate([{ transform: 'none' }, { transform: 'scale(1.08, .88)', offset: .16, easing: 'cubic-bezier(.2, .7, .3, 1)' }, { transform: `translateY(-${h}cqw) scale(.95, 1.06)`, offset: .5, easing: 'cubic-bezier(.6, 0, .9, .5)' }, { transform: 'scale(1.09, .88)', offset: .8 }, { transform: 'scale(.98, 1.03)', offset: .91 }, { transform: 'none' }], { duration: 760 });
  cai.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: ONB_CURVA });
}
// [três pontos da linha, quanto dela está acesa, a linha de quem cobra]
function plnTempo(s) {
  const hoje = ['Hoje', 'tudo aberto'], fim = ['Quando quiser', 'troca ou cancela'], preco = precoPlano(s.id) > 0 ? precoTxt(s.id) : '';
  if (s.livre) return [[hoje, ['Todo mês', 'nada é cobrado'], ['Quando quiser', 'veja cada andar']], s.livre === 'Demonstração' ? 'Demonstração, sem cobrança' : 'Acesso total, sem cobrança'];
  if (s.tipo === 'teste') return [[hoje, [plnDia(s.ate), 'o teste acaba'], ['Depois', 'nada é cobrado']], 'Teste sem cartão'];
  if (s.tipo === 'sem') return tgPode() ? [[['Hoje', 'tudo aberto'], [`Em ${+CFG.testeDias} dias`, 'o teste acaba'], ['Depois', 'só se você quiser']], 'O teste não pede cartão'] : [[['Hoje', 'dados guardados'], ['Ao assinar', 'tudo volta'], fim], 'Nada é cobrado agora'];
  if (s.tipo === 'familia') return s.id === 'gratis' ? [[['Hoje', 'dados guardados'], s.donoPl === 'gratis' ? [`${s.dono} renova`, 'o seu volta'] : ['Ao ativar', 'tudo aberto'], fim], 'Nada é cobrado agora'] : [[hoje, ['Todo mês', famPrecoTxt(s.id)], fim], s.dono ? `Vale com o plano de ${s.dono}` : 'Plano de família'];
  const quem = s.tipo === 'mp' ? 'Cobrado no Mercado Pago' : s.tipo === 'loja' ? `Cobrado ${s.loja}` : `Combinado com o ${s.nat}`;
  if (s.ate) return [[hoje, [plnDia(s.ate), 'vale até aqui'], s.uma ? ['Depois', 'só se você renovar'] : fim], quem];
  return [[hoje, s.tipo === 'mp' ? ['Todo mês', preco || 'renova sozinho'] : s.tipo === 'loja' ? ['Renova sozinho', 'no dia da loja'] : ['A renovação', `com o ${s.nat}`], fim], quem];
}
const plnLoja = () => (naLoja() ? '<button type="button" data-act="loja-restaurar"><b>Restaurar compras</b></button>' : '');
function plnComo(s) {
  const [P, quem] = plnTempo(s);
  return `<h2 class="pln-h">Como funciona</h2><div class="pln-tp card"><ol>${P.map(([a, b], i) => `<li><i></i>${i === 2 && s.pago ? `<button type="button" ${basIr('pf-cancelar')}><b>${esc(a)}</b><small>${esc(b)}</small></button>` : `<b>${esc(a)}</b><small>${esc(b)}</small>`}</li>`).join('')}</ol>
    ${s.pago ? `<button type="button" data-act="pf-gerenciar"><b>${esc(quem)}</b><span>Gerenciar</span>${icn('seta_d')}</button>` : `<p><b>${esc(quem)}</b></p>`}${s.id === 'gratis' ? plnLoja() : ''}<button type="button" ${basIr('pf-planos')}><b>Mais detalhes</b><span>Os três lado a lado</span>${icn('seta_d')}</button></div>`;
}
function basTelaPlanoPf() { const s = plnSit(); return pfDet('Plano', `${jntPend()}${plnAndares(s)}${plnComo(s)}`); }

// [linha, recurso do engine]: quem tem o quê sai de E.RECURSOS, nunca escrito à mão. No computador = a mesma regra de basSaasLiberado
const PLN_LINHAS = () => [['Gastos, limite e sonhos', 'orcamento'], ['Bancos entram sozinhos', 'open_finance'], ['Carteira e proventos', 'carteira'], ['O app do seu jeito', 'personalizar'], ['No computador', null], [`O ${primeiroNome()} com você`, 'carteira_recomendada'], ['A família junta', 'familia']];
const plnTem = (id, r) => (r ? E.planoPermite(id, r) : PLANOS[id].rank >= PLANOS.investidor.rank);
function basTelaPlanos() {
  const s = plnSit(), m = PLN_IDS.indexOf(s.id), b = jntDados(), nome = esc(nomePlano(s.id)), F = [bvCif('moeda', '#FFFFFF'), bvCif('cifrao', '#FFFFFF'), ofrRosto()], num = (id) => (naLoja() && lojaPacotes[id] ? esc(precoTxt(id).replace(/^R\$\s*/, '')) : precoPlano(id) > 0 ? precoPlano(id).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : 'a combinar');
  const J = [temRecurso('investimentos') && b.investido >= 1 && `<b>${brl0(b.investido)}</b> investidos`, b.auto >= 3 ? `<b>${b.auto}</b> gastos que você não digitou` : b.gastos >= 2 && `<b>${b.gastos}</b> gastos no lugar certo`].filter(Boolean);
  const sim = '<svg viewBox="0 0 24 24" role="img" aria-label="Tem"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg>', nao = '<span role="img" aria-label="Não tem">–</span>', cel = (i, x) => `<td${i === m ? ' class="meu"' : ''}>${x}</td>`, sobe = m < 0 ? 'investidor' : PLN_IDS[m + 1];
  const seu = (id) => (s.tipo === 'familia' && id === s.id ? esc(famPrecoTxt(id).replace(/^R\$\s*/, '')) : num(id)), Q = plnTempo(s)[1], preco = s.tipo === 'familia' ? famPrecoTxt(s.id) : s.tipo === 'mp' && !s.uma && precoPlano(s.id) > 0 ? precoTxt(s.id) : '', seta = icn('seta_d'), L = s.pago
    ? [`<p><b>${s.ate ? `Vale até ${plnDia(s.ate, true)}` : s.tipo === 'manual' ? `Renova com o ${esc(s.nat)}` : 'Renova todo mês, sozinho'}</b>${preco ? `<span>${esc(preco)}</span>` : ''}</p>`, `<button type="button" data-act="pf-gerenciar"><b>${esc(Q)}</b><span>Gerenciar</span>${seta}</button>`, `<p><b>Se cancelar, vale até ${s.ate ? plnDia(s.ate, true) : 'o fim do período pago'}</b></p>`]
    : s.tipo === 'teste' ? [`<p><b>Teste até ${plnDia(s.ate, true)}</b><span>R$ 0</span></p>`, '<p><b>No fim, nada é cobrado</b></p>'] : [`<p><b>${esc(Q)}</b></p>`, ...(s.livre ? [] : ['<p><b>Os seus dados continuam guardados</b></p>'])];
  if (s.tipo === 'loja' && !s.ate && L[0]) L[0] = '<p><b>Renova sozinho, no dia da loja</b></p>';
  return pfDet(s.pago && b.meses >= 2 ? `${jntMeses(b.meses)} com o Cifrão` : m < 0 ? 'Três planos, lado a lado' : `O seu é ${plnO(s.id)} ${nome}`, `${J.length ? `<p class="pln-j keep">Já são ${J.join(' e ')}.</p>` : ''}
    <div class="pln-cp"${m < 0 ? '' : ` style="--m:${m}"`}>${m < 0 ? '' : '<i class="col" aria-hidden="true"></i>'}<table><thead><tr><td></td>${PLN_IDS.map((id, i) => `<th scope="col"${i === m ? ' class="meu"' : ''}><span class="f" aria-hidden="true">${F[i]}</span>${esc(nomePlano(id))}</th>`).join('')}</tr></thead>
      <tbody><tr class="pln-pr"><th scope="row">Por mês (R$)</th>${PLN_IDS.map((id, i) => cel(i, seu(id))).join('')}</tr>${PLN_LINHAS().map(([t, r]) => `<tr><th scope="row">${esc(t)}</th>${PLN_IDS.map((id, i) => cel(i, plnTem(id, r) ? sim : nao)).join('')}</tr>`).join('')}
      <tr class="pln-mu"><td></td>${PLN_IDS.map((id, i) => cel(i, i === m ? (s.tipo === 'teste' ? 'No teste' : 'O seu') : s.livre ? '' : `<button type="button" data-act="bas-plano" data-plano="${id}" aria-label="${m < 0 ? 'Assinar' : 'Mudar para'} ${plnO(id)} ${esc(nomePlano(id))}">${m < 0 ? 'Assinar' : 'Mudar'}</button>`)).join('')}</tr></tbody></table></div>
    ${sobe ? `<button type="button" class="pp-bt" data-act="bas-plano" data-plano="${sobe}">Conhecer ${plnO(sobe)} ${esc(nomePlano(sobe))}</button>` : `<button type="button" class="pp-bt" ${basIr('assessoria')}>Abrir a minha assessoria</button>`}
    <h2 class="pln-h">Como funciona</h2><div class="pln-tp card">${L.join('')}<button type="button" data-act="contact"><b>Falar com o ${esc(s.nat)}</b>${seta}</button>${plnLoja()}${s.pago ? `<button type="button" ${basIr('pf-cancelar')}><b>Cancelar assinatura</b>${seta}</button>` : ''}</div>`);
}
// motivo -> [a saída, o botão, o que ele faz]
const JNT_SAIDAS = {
  'Está caro para mim': () => (PLANOS[planoAtual()].rank > PLANOS.organizacao.rank ? [`Dá para ficar no ${nomePlano('organizacao')} por ${brlP(precoPlano('organizacao'))} por mês e não perder os gastos, o limite e os sonhos.`, `Ver o ${nomePlano('organizacao')}`, () => ofrAbrir('organizacao')] : [`O ${nomePlano('organizacao')} já é o plano mais barato. Se for só este mês, fale com o ${primeiroNome()}.`, `Falar com o ${primeiroNome()}`, () => pfAbrirUrl(waLink(baseMsg('Queria falar sobre o valor do meu plano.')))]),
  'Não uso o bastante': () => ['Então deixe comigo: ligue uma vez e os gastos entram sozinhos, sem você abrir o app.', 'Ligar o automático', () => basAbrir('anotar')],
  'Faltou algo que eu precisava': () => ['Me conte o que faltou. É assim que a próxima versão nasce.', 'Contar o que faltou', () => basAbrir('pf-feedback')],
  'Achei difícil de usar': () => ['Eu mostro passo a passo, na sua tela, uma coisa por vez.', 'Me mostre como', () => basAbrir('duvidas')],
  'Vou usar outro app': () => ['Os seus dados são seus. Leve tudo em PDF ou Excel antes de ir.', 'Levar os meus dados', () => basAbrir('pf-exportar')],
  'Outro motivo': () => [`Se quiser, conte para o ${primeiroNome()}. Quem responde é ele.`, `Falar com o ${primeiroNome()}`, () => pfAbrirUrl(waLink(baseMsg('Estou pensando em cancelar o Cifrão. Queria conversar antes.')))],
};
function basTelaCancelar() {
  const m = S.pfMotivo || '', x = JNT_SAIDAS[m] && JNT_SAIDAS[m]();
  return pfDet('Cancelar assinatura', `${jntHero()}<section class="pp-g"><h2 class="pp-gh">O que aconteceu? <span>(opcional)</span></h2><div class="pp-chips" role="radiogroup" aria-label="Motivo">${PF_MOTIVOS.map((k) => `<button type="button" role="radio" aria-checked="${m === k}" data-act="pf-motivo" data-v="${esc(k)}">${esc(k)}</button>`).join('')}</div>${x ? `<div class="jnt-sd" role="status"><p>${esc(x[0])}</p><button type="button" data-jnt="saida">${esc(x[1])}${icn('seta_d')}</button></div>` : ''}</section>
    <div class="pp-pe"><button type="button" class="pp-bt" data-act="bas-voltar">Ficar com o Cifrão</button><button type="button" class="pp-bt sec" data-act="pf-cancelar-ok">${naLoja() ? 'Cancelar na loja' : 'Cancelar assinatura'}</button></div><p class="jnt-av">Cancelando, tudo continua liberado até o fim do período pago. Depois o app fica travado, e os seus dados seguem guardados.</p>`);
}
document.addEventListener('click', (e) => { const an = e.target.closest('[data-pln]'); if (an) return plnVai(an.closest('.cai') ? document.querySelector(`.pln .and[data-pln="${an.dataset.pln}"]`) : an); const b = e.target.closest('[data-jnt]'); if (!b) return; const faz = { fim: tstFim, teste: () => tstAbre({ k: 'geral' }), pend: () => { const id = pendente(); if (id) iniciarCheckout(id); } }[b.dataset.jnt]; if (faz) return faz(); const x = JNT_SAIDAS[S.pfMotivo]; if (x) x()[2](); });
function jntSync() { // fim do render(): na saída ele fica sério, sem drama
  const c = document.querySelector('.jnt.sai .cifrao'); if (c && !c.dataset.tri) { c.dataset.tri = '1'; setTimeout(() => { try { Cifrao.tristeza(c, .45); } catch (e) { /* sem mascote */ } }, 500); }
}
