/* "Juntos": o que o plano já fez pela pessoa, com os números dela (E.balanco, testado). Abre a tela Plano de quem assina e vem antes do cancelamento.
   Regra: só entra número que saiu dos dados dela; sem história ainda, a tela convida a continuar os primeiros passos.
   Cancelar segue sempre à vista e funcionando: a cada motivo, uma saída de verdade (plano menor, ligar o automático, levar os dados), nunca um obstáculo. */
const jntDados = () => E.balanco(S.plans, { ano: NOW_Y, mes: new Date().getMonth() });
function jntBlocos(b) {
  const L = [b.investido >= 1 && temRecurso('investimentos') && ['barras', brl0(b.investido), 'que você investiu'], b.economia >= 1 && ['medidor', brl0(b.economia), 'a menos de gasto por mês, do começo até aqui'], b.auto >= 3 && ['raio', String(b.auto), 'gastos que eu anotei sozinho'], b.gastos >= 1 && ['gasto', String(b.gastos), b.gastos === 1 ? 'gasto no lugar certo' : 'gastos no lugar certo'], b.proventos >= 1 && temRecurso('proventos') && ['moeda', brl0(b.proventos), 'de proventos que caíram'], (S.profile.objetivos || []).length && ['estrela', String(S.profile.objetivos.length), S.profile.objetivos.length === 1 ? 'sonho com data' : 'sonhos com data']].filter(Boolean).slice(0, 4);
  return L.length < 2 ? '' : `<ul class="jnt-g${L.length === 3 ? ' tres' : ''}">${L.map(([ic, v, t], i) => `<li style="--i:${i}">${icn(ic)}<b${v.length > 8 ? ' class="p"' : ''}>${esc(v)}</b><span>${t}</span></li>`).join('')}</ul>`;
}
const jntMeses = (n) => (n >= 24 ? `${Math.floor(n / 12)} anos` : n === 12 ? '1 ano' : `${n} meses`);
function jntHero(sair) {
  const b = jntDados(), g = jntBlocos(b), nome = asnEu(), id = planoAtual(), tg = tgAtivo(), st = Store.mode === 'local' ? 'Demonstração' : S.isAdmin ? 'Acesso total' : tg ? `Teste até ${tgAte()}` : 'Ativo';
  const t = sair ? (g ? `${nome ? `${esc(nome)}, t` : 'T'}udo isto<br>é seu.` : 'Antes de ir,<br>um minuto.') : g && b.meses >= 2 ? `${jntMeses(b.meses)}<br>juntos${nome ? `, ${esc(nome)}` : ''}.` : `A gente está<br>só começando${nome ? `, ${esc(nome)}` : ''}.`;
  return `<section class="jnt${sair ? ' sai' : ''}" data-glass-skip>${sair ? '' : `<p class="pl"><b>${esc(nomePlano(id))}</b><span>${esc(st)}</span></p>`}<span class="cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><h2>${t}</h2>${g || `<p class="so">${sair ? 'Se cancelar, tudo continua liberado até o fim do período pago.' : 'Conte um pouco mais do seu dinheiro, e eu mostro aqui o que já mudou.'}</p>${sair ? '' : '<button type="button" class="go" data-jnt="gui">Continuar os primeiros passos</button>'}`}${tg && !sair ? '<button type="button" class="go" data-jnt="fim">Continuar com tudo</button><p class="mi">Se não quiser, nada é cobrado.</p>' : ''}</section>`;
}
// quem não assina: o cadeado, o que está guardado e os três planos, cada um abrindo a oferta já nele
function jntTranca() {
  const g = jntBlocos(jntDados()), usou = tstUsou(), pode = tgPode();
  return `<section class="jnt" data-glass-skip><p class="pl"><b>${usou ? 'Seu teste acabou' : 'Sem plano'}</b></p><span class="cif" aria-hidden="true">${bvCif('cadeado', '#FFFFFF')}</span><h2>${g ? 'Está tudo aqui.<br>Só que trancado.' : 'O seu Cifrão<br>está trancado.'}</h2>${g}<button type="button" class="go" data-jnt="${usou ? 'fim' : pode ? 'teste' : 'oferta'}">${pode ? `Abrir por ${+CFG.testeDias} dias grátis` : 'Destravar tudo'}</button>${pode ? '<p class="mi">Sem cartão. No fim, nada é cobrado sozinho.</p>' : ''}</section>
    <section class="pp-g"><h2 class="pp-gh">Ou escolha o seu</h2><ul class="jnt-ps">${[['organizacao', 'Gastos, contas e limite do mês'], ['investidor', 'Bancos ao vivo e onde investir'], ['completo', `O ${esc(primeiroNome())} do seu lado`]].map(([id, t]) => `<li><button type="button" class="card" data-act="bas-plano" data-plano="${id}"><span><b>${esc(nomePlano(id))}</b><small>${t}</small></span><em>${esc(precoTxt(id))}<small>por mês</small></em></button></li>`).join('')}</ul></section>`;
}
// escolheu um plano e não terminou (ou o pagamento ainda não foi confirmado): diz a verdade e deixa terminar
const jntPend = () => { const id = pendente(); return id ? `<section class="jnt-pd card"><b>Falta pouco para o ${esc(nomePlano(id))}</b><p>${naLoja() ? 'É só concluir a assinatura.' : `Já pagou? Abre sozinho quando o ${esc(primeiroNome())} confirmar.`}</p><button type="button" data-jnt="pend">${naLoja() ? 'Concluir' : 'Ainda não paguei'}${icn('seta_d')}</button></section>` : ''; };
function basTelaPlanoPf() {
  const id = planoAtual(), tg = tgAtivo(), loja = naLoja() ? pfLi('data-act="loja-restaurar"', PF_IC.ciclo, 'Restaurar compras', 'Já assinou pela loja com esta conta?') : '', fala = pfLi('data-act="contact"', PF_IC.suporte, `Falar com o ${esc(primeiroNome())}`, 'Dúvidas sobre o plano'); if (id === 'gratis') return pfDet('Plano', `${jntPend()}${jntTranca()}${pfG('', [loja, fala])}`);
  const pago = !S.isAdmin && Store.mode !== 'local' && !tg, compara = id !== 'completo' && !S.isAdmin ? pfLi(`data-act="bas-plano" data-plano="${tg || id === 'organizacao' ? 'investidor' : 'completo'}"`, PF_IC.sobe, 'Comparar os planos', 'O que muda em cada um') : '';
  return pfDet('Plano', `${jntHero()}${jntPend()}
    ${id === 'completo' ? `<button type="button" class="pp-bt" ${basIr('assessoria')}>Abrir a minha assessoria</button>` : ''}${tg ? '' : ppgPerfilHtml()}
    ${pfG('Assinatura', [compara, pago ? pfLi('data-act="pf-gerenciar"', PF_IC.ciclo, 'Gerenciar assinatura', pfOndeAssina()) : '', loja, fala, pago ? pfLi(basIr('pf-cancelar'), PF_IC.xcirc, 'Cancelar assinatura', '', null, 'pp-cancela') : ''])}`);
}
// motivo -> [a saída, o botão, o que ele faz]
const JNT_SAIDAS = {
  'Está caro para mim': () => (PLANOS[planoAtual()].rank > PLANOS.organizacao.rank ? [`Dá para ficar no ${nomePlano('organizacao')} por ${brl(precoPlano('organizacao'))} por mês e não perder os gastos, o limite e os sonhos.`, `Ver o ${nomePlano('organizacao')}`, () => ofrAbrir('organizacao')] : [`O ${nomePlano('organizacao')} já é o plano mais barato. Se for só este mês, fale com o ${primeiroNome()}.`, `Falar com o ${primeiroNome()}`, () => pfAbrirUrl(waLink(baseMsg('Queria falar sobre o valor do meu plano.')))]),
  'Não uso o bastante': () => ['Então deixe comigo: ligue uma vez e os gastos entram sozinhos, sem você abrir o app.', 'Ligar o automático', () => basAbrir('anotar')],
  'Faltou algo que eu precisava': () => ['Me conte o que faltou. É assim que a próxima versão nasce.', 'Contar o que faltou', () => basAbrir('pf-feedback')],
  'Achei difícil de usar': () => ['Eu mostro passo a passo, na sua tela, uma coisa por vez.', 'Me mostre como', () => { S.basIaAba = 'duvidas'; basAbrir('ia'); }],
  'Vou usar outro app': () => ['Os seus dados são seus. Leve tudo em PDF ou Excel antes de ir.', 'Levar os meus dados', () => basAbrir('pf-exportar')],
  'Outro motivo': () => [`Se quiser, conte para o ${primeiroNome()}. Quem responde é ele.`, `Falar com o ${primeiroNome()}`, () => pfAbrirUrl(waLink(baseMsg('Estou pensando em cancelar o Cifrão. Queria conversar antes.')))],
};
function basTelaCancelar() {
  const m = S.pfMotivo || '', x = JNT_SAIDAS[m] && JNT_SAIDAS[m]();
  return pfDet('Cancelar assinatura', `${jntHero(true)}<section class="pp-g"><h2 class="pp-gh">O que aconteceu? <span>(opcional)</span></h2><div class="pp-chips" role="radiogroup" aria-label="Motivo">${PF_MOTIVOS.map((k) => `<button type="button" role="radio" aria-checked="${m === k}" data-act="pf-motivo" data-v="${esc(k)}">${esc(k)}</button>`).join('')}</div>${x ? `<div class="jnt-sd" role="status"><p>${esc(x[0])}</p><button type="button" data-jnt="saida">${esc(x[1])}${icn('seta_d')}</button></div>` : ''}</section>
    <div class="pp-pe"><button type="button" class="pp-bt" data-act="bas-voltar">Ficar com o Cifrão</button><button type="button" class="pp-bt sec" data-act="pf-cancelar-ok">${naLoja() ? 'Cancelar na loja' : 'Cancelar assinatura'}</button></div><p class="jnt-av">Cancelando, tudo continua liberado até o fim do período pago. Depois o app fica travado, e os seus dados seguem guardados.</p>`);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-jnt]'); if (!b) return; const faz = { gui: () => guiAbrir(), fim: tstFim, teste: () => tstAbre({ k: 'geral' }), oferta: () => ofrAbrir(), pend: () => { const id = pendente(); if (id) iniciarCheckout(id); } }[b.dataset.jnt]; if (faz) return faz(); const x = JNT_SAIDAS[S.pfMotivo]; if (x) x()[2](); });
function jntSync() { // fim do render(): na saída ele fica sério, sem drama
  const c = document.querySelector('.jnt.sai .cifrao'); if (c && !c.dataset.tri) { c.dataset.tri = '1'; setTimeout(() => { try { Cifrao.tristeza(c, .45); } catch (e) { /* sem mascote */ } }, 500); }
}
