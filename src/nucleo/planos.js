/* Planos e permissões por perfil.
   Três planos (Organizador, Investidor, Assessoria) e dois papéis (cliente e consultor).
   A regra fica em E.PLANOS / E.RECURSOS (engine.js, testada); aqui está só a ligação com a tela. */
'use strict';
const PLANOS = E.PLANOS;
const ALIAS_RECURSO = { cart: 'carteira' };
const planoAtual = () => (testePermitido() && testeEstado().plano ? testeEstado().plano : Store.mode === 'local' || S.isAdmin ? 'completo' : S.assinatura && S.assinatura.status === 'ativo' && !(S.assinatura.valido_ate && Date.parse(S.assinatura.valido_ate) < Date.now()) ? E.planoNorm(S.assinatura.plano) : 'gratis');
const planoMinimoDe = (r) => (testePermitido() && testeEstado().recursos[r]) || (CFG.recursos && CFG.recursos[r]) || E.planoMinimo(r);
const temRecurso = (r) => PLANOS[planoAtual()].rank >= PLANOS[E.planoNorm(planoMinimoDe(ALIAS_RECURSO[r] || r))].rank;
const gated = (r) => !temRecurso(r);
const abaLiberada = (k) => temRecurso(E.ABA_RECURSO[k] || 'fluxo');
const visibleTabs = () => (S.profile ? S.profile.abas : ABA_KEYS);
const nomePlano = (id) => PLANOS[E.planoNorm(id)].nome;
const precoPlano = (id) => (id === 'gratis' ? 0 : id === 'organizacao' ? +CFG.precoOrganizacao || 0 : id === 'investidor' ? +CFG.precoInvestidor || 0 : +CFG.precoPor || 0);
const temAnual = (id) => precoPlano(id) > 0; const descAnual = (id) => (id === 'organizacao' ? 0 : +CFG.pacoteDesconto || 0); // o Organizador tem anual, mas sem desconto
const precoAnual = (id) => Math.round(precoPlano(id) * (+CFG.pacoteMeses || 12) * (1 - descAnual(id)) * 100) / 100; // os 12 meses de uma vez
const pmPode = () => +CFG.precoPrimeiroMes > 0 && !CFG.pagamentoAuto && (!naLoja() || !!(CFG.loja || {}).primeiroMes) && !(S.user && planoAtual() !== 'gratis') && !tgAtivo(); // 1º mês do Investidor mais barato: última tela da oferta (ofrUltima)
const precoTxt = (id) => (id === 'gratis' ? 'R$ 0' : naLoja() && lojaPacotes[id] ? lojaPacotes[id].product.priceString : precoPlano(id) > 0 ? brlP(precoPlano(id)) : 'Sob consulta');
const pendente = () => { const ped = S.profile && S.profile.planoSolicitado; return ped && PLANOS[ped].rank > (tgAtivo() ? 0 : PLANOS[planoAtual()].rank) ? ped : null; };
/* Teste grátis do Investidor (migration 017): dias sem cartão, uma vez por conta; o servidor conta o prazo e recusa a segunda vez.
   S.profile.teste = { fim, viu } só guarda até quando vale e qual aviso já apareceu. Nas lojas quem oferece teste é a própria loja. */
const tgAtivo = () => !!S.assinatura && S.assinatura.origem === 'teste' && planoAtual() === 'investidor';
const tgPode = () => +CFG.testeDias > 0 && !naLoja() && !(S.profile && S.profile.teste) && (!S.user || Store.mode === 'local' || (planoAtual() === 'gratis' && !(S.assinatura && S.assinatura.origem === 'teste')));
const tgMostra = () => (naLoja() ? +CFG.testeDias > 0 && !tgAtivo() : tgPode()); // na loja, o teste é a oferta introdutória do produto anual (docs/lojas.md)
const semPlano = () => S.screen === 'app' && !S.isAdmin && planoAtual() === 'gratis'; // tem conta e não assina: o Início aparece travado (oferta.js)
const tgAte = () => { const f = S.profile && S.profile.teste && S.profile.teste.fim; return f ? new Date(f).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) : ''; };
async function tgComeca() {
  let fim = null; try { fim = await Store.comecarTeste(); } catch (e) { return toastAcao('Não deu para começar o teste grátis agora.', 'Tentar de novo', tgComeca); }
  if (!fim) { S.profile.teste = S.profile.teste || { fim: '', viu: 'fim' }; touch('profile'); iniciarCheckout('investidor'); return toast('Esta conta já usou o teste grátis.'); }
  funil('teste'); S.assinatura = Object.assign({}, S.assinatura, { plano: 'investidor', status: 'ativo', origem: 'teste', valido_ate: fim }); S.profile.teste = { fim, viu: '' }; if (S.profile.planoSolicitado === 'investidor') S.profile.planoSolicitado = ''; touch('profile');
  if (S.screen === 'checkout') S.screen = 'app'; render(); flush(); return true;
}
// o próximo aviso do teste, um de cada vez (chegaVez em chega.js): começou, faltam 2 dias, acabou
function tgAviso() {
  const t = S.profile.teste; if (!t || !t.fim) return null; const h = (Date.parse(t.fim) - Date.now()) / 36e5; const n = nomePlano('investidor');
  const k = tgAtivo() ? (h < 49 ? 'quase' : 'comeco') : planoAtual() === 'gratis' && h < 0 ? 'fim' : ''; if (!k || t.viu === k || (k === 'comeco' && t.viu)) return null; t.viu = k; touch('profile');
  return { comeco: { titulo: `Seu teste do ${n} começou`, texto: `Tudo liberado até ${tgAte()}. Toque para ver o que mudou.`, cena: 'teste_comeco', grupo: 'lembrete', ir: () => novidadesAbrir('investidor', '', 'gratis') },
    quase: { titulo: `Seu teste acaba em ${tgAte()}`, texto: `Toque para continuar com o ${n}.`, cena: 'teste_quase', grupo: 'lembrete', ir: () => tstFim() },
    fim: { titulo: 'Seu teste grátis acabou', texto: 'Os seus dados continuam aqui. Toque para escolher um plano.', cena: 'teste_fim', grupo: 'lembrete', ir: () => tstFim() } }[k];
}
function planLabel() {
  if (S.isAdmin) return 'Consultor'; if (Store.mode === 'local') return 'Demonstração';
  if (tgAtivo()) return `Teste grátis até ${tgAte()}`;
  const ped = pendente(); return 'Plano ' + nomePlano(planoAtual()) + (ped ? `, ${nomePlano(ped)} aguardando` : '');
}
function infoPlano(id) {
  const c = primeiroNome(); const ia = CFG.ingestao && CFG.ingestao.iaAtiva;
  return {
    organizacao: { tag: '', resumo: 'Saiba para onde o dinheiro vai, antes de ele ir.', itens: ['Anote por texto ou voz, já com a categoria', 'Limite do mês e de cada área, com aviso', 'Sonhos com data e quanto guardar por mês', 'Pergunte “posso gastar?” e ouça a resposta', 'Cifrão Invest: dúvidas de investimento com fontes oficiais', 'Todos os cartões e o extrato do banco num lugar só'] },
    investidor: { tag: '', resumo: 'Tudo o que você tem, num lugar só, atualizado sozinho.', itens: ['Tudo do plano Organizador', 'Bancos e cartões entram sem digitar', 'Patrimônio, carteira e proventos, mês a mês', 'Quanto pôr em cada parte da carteira a cada aporte', 'O futuro num gráfico, com a data de cada sonho', 'O Cifrão no computador, com planilhas que você edita'] },
    completo: { tag: `Com o ${c}`, resumo: `${CFG.consultor} do seu lado, com os seus números na mão.`, itens: ['Tudo do plano Investidor', `Carteira montada pelo ${c} para você`, `Conversa direta com o ${c}, dentro do app`, 'Relatório em PDF para cada reunião', 'A família junta: quem você convida paga um terço'].concat(ia ? ['Leitura de PDFs e faturas com IA'] : []) },
  }[id];
}
/* A apresentação de cada plano, usada na oferta do computador (anuncio-pc.js) e na do celular (oferta.js): a pergunta que dói, a resposta e o que ele faz,
   cada item com a foto da tela de verdade (assets/img/pc). Só entra o que o plano libera hoje (E.RECURSOS). Saúde financeira, Raio-X e fechamento da semana ficam de fora (pedido do Nathan, 25/12/2026). */
function planoVale(id) {
  const c = primeiroNome();
  return {
    organizacao: { h: 'O mês acabou.<br>Para onde foi o dinheiro?', p: 'O Organizador mostra na hora, avisa antes de passar do limite e diz quanto dá para guardar.', itens: [
      ['Fale o gasto. Ele anota.', '“Gastei 50 no mercado.” O Cifrão entende o valor, escolhe a categoria e você só confirma. No iPhone, dá para ligar o Apple Pay e a compra chegar sozinha.', 'app-fala'],
      ['Pergunte antes de comprar.', '“Posso gastar 300 reais num tênis?” Ele olha o seu limite e o que ainda sobra no mês e responde na hora, por texto ou por voz.', 'app-posso'],
      ['O limite avisa antes.', 'Escolha quanto gastar no mês e em cada área. Perto de passar, chega um aviso, e ainda dá tempo de mudar.', 'app-gastos'],
      ['O sonho ganha uma data.', 'Viagem, casa, reserva. Diga quanto custa e veja quanto guardar por mês e quando você chega lá.', 'app-sonhos'],
      ['Todos os cartões numa carteira.', 'Quanto saiu em cada um, sem abrir o aplicativo de cada banco.', 'app-cartoes'],
      ['Um especialista para as dúvidas.', 'CDB ou LCI? Tesouro ou poupança? O Cifrão Invest explica, faz a conta já com o imposto e mostra a fonte oficial.', 'app-invest']] },
    investidor: { h: 'Quanto você tem,<br>somando tudo?', p: 'Se a resposta demora, este é o seu plano. Bancos, cartões e investimentos juntos, e nada para digitar.', itens: [
      ['Nunca mais digite um gasto.', 'Conecte o banco uma vez pelo Open Finance. Compras, cartões e saldo entram sozinhos, já separados por área.', 'gastos'],
      ['O patrimônio inteiro num número.', 'O que está em cada banco e corretora, somado e comparado mês a mês. Você vê se está crescendo de verdade.', 'inicio'],
      ['Cada aporte com destino.', 'Diga quanto sobrou. O Cifrão compara a carteira com os alvos que você definiu e mostra quanto pôr em cada parte.', 'carteira'],
      ['Os proventos pagando as contas.', 'O calendário de tudo o que caiu e quais contas do mês esse dinheiro já cobre. Primeiro a internet, depois a luz.', 'proventos'],
      ['Cada sonho com data marcada.', 'Quanto já tem, quanto falta e o mês em que ele deve chegar. Mude quanto guarda por mês e veja a data andar.', 'sonho'],
      ['Tela grande para decidir.', 'Planilhas que você edita, o ano inteiro à vista e a mesma conta do celular. O Cifrão no computador começa neste plano.', 'aportes']] },
    completo: { h: 'O dinheiro é seu.<br>A decisão pode ser a dois.', p: `${CFG.consultor}, ${(CFG.consultorCargo || 'consultor de investimentos').toLowerCase()}, acompanha os seus números e diz o próximo passo.`, itens: [
      ['Alguém que conhece os seus números.', `Com a Assessoria ativa, o ${c} vê quanto entra, quanto sobra e o que você quer conquistar. O conselho parte daí.`, 'nathan'],
      ['A carteira montada para você.', `O ${c} define quanto ter em cada investimento. Todo mês, o app mostra quanto pôr em cada um para chegar lá.`, 'app-assessoria'],
      ['Pergunte a uma pessoa.', `A conversa com o ${c} fica dentro do app, com os recados e os relatórios guardados no mesmo lugar.`, 'app-chat'],
      ['Reunião que começa na decisão.', 'Marque o horário na agenda dele. O relatório sai em PDF com patrimônio, gastos e carteira, e ninguém perde tempo juntando número.', 'relatorio'],
      ['A casa inteira junta.', 'Cada gasto com o seu dono. Quem você convida entra com o próprio login e paga um terço do plano.', 'app-familia'],
      ['Tudo do Investidor, incluído.', 'Bancos conectados, patrimônio, proventos, sonhos e o Cifrão para responder a qualquer hora.', 'inicio']] },
  }[id];
}
const UPSELL = {
  investimentos: ['Investimentos e patrimônio', 'Registre o que aplica em cada ativo, acompanhe o patrimônio e veja a evolução ao longo do ano.'],
  proventos: ['Proventos', 'Acompanhe dividendos e rendimentos recebidos de cada ativo, mês a mês.'],
  carteira: ['Carteira e rebalanceamento', 'Defina o percentual-alvo de cada ativo e veja, a cada aporte, exatamente onde investir para manter a carteira equilibrada.'],
  importar: ['Importação de planilhas', 'Importe seus dados de um arquivo .xlsx, inclusive a carteira montada pelo seu consultor. O modelo pode ser baixado abaixo.'],
  relatorios: ['Relatórios avançados', 'Um relatório mensal pronto para imprimir ou levar à reunião, com resultado do mês, orçamento, carteira e a recomendação do consultor.'],
  carteira_recomendada: ['Carteira recomendada', 'Receba do seu consultor a carteira recomendada e aplique no seu painel com um clique.'],
  ingestao_invest: ['Aportes e proventos pelo extrato', 'Reconheça compras de ativos, aplicações e dividendos no extrato e leve cada um para a aba certa.'],
  open_finance: ['Conectar banco (Open Finance)', 'Conecte banco, cartão e corretora uma vez e traga gastos, aplicações e resgates sem baixar extrato.'],
  ia_pdf: ['Leitura de PDFs com IA', 'Envie faturas e relatórios em PDF e deixe a IA extrair e categorizar os lançamentos.'],
};
function lockedHtml(recurso) {
  const r = ALIAS_RECURSO[recurso] || recurso; const min = E.planoNorm(planoMinimoDe(r)); const t = UPSELL[r] || ['Recurso de plano superior', 'Disponível em um plano acima do seu.'];
  return `<div class="locked"><div class="lock-ic">${I.lock}</div><div><h3>${esc(t[0])}: plano ${esc(nomePlano(min))}</h3><p>${esc(t[1])}</p><div class="btn-row"><button class="btn primary" data-act="upgrade" data-plano="${min}">Conhecer o plano ${esc(nomePlano(min))}</button><button class="btn" data-act="contact">Falar com o ${esc(primeiroNome())}</button></div></div></div>`;
}
function iniciarCheckout(plano) {
  funil('assinar');
  plano = precoPlano(plano) > 0 ? plano : 'completo';
  if (S.profile && (!S.profile.planoSolicitado || PLANOS[plano].rank > PLANOS[S.profile.planoSolicitado].rank)) { S.profile.planoSolicitado = plano; touch('profile'); }
  S.checkoutPlano = plano; closeAdmin(); S.screen = 'checkout'; render(); if (naLoja()) lojaCarregar();
}

// volta do Mercado Pago (?assinatura=ok): o webhook grava o plano em segundos; confere a cada 3 s por até 1 min e avisa na pílula
async function pgVolta() {
  try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* ignora */ }
  const antes = planoAtual(); syncPilula('Confirmando o seu pagamento…', 'Pode usar o painel enquanto isso.');
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    try { const a = await Store.lerAssinatura(S.user); if (a.status === 'ativo' && PLANOS[E.planoNorm(a.plano)].rank > PLANOS[antes].rank) { S.assinatura = a; if (S.screen === 'checkout') S.screen = 'app'; render(); novidadesAbrir(E.planoNorm(a.plano), 'mercadopago', antes); return; } } catch (e) { /* tenta de novo */ }
  }
  syncPilula('Pagamento ainda em análise', 'Pix e boleto podem levar um tempo. O plano é liberado sozinho quando o Mercado Pago aprovar.');
}


/* ---------- painel de teste (só no modo demonstração, localhost, ou para o consultor) ----------
   Troca o plano que a tela usa, a versão (App ou computador) e o plano mínimo de cada recurso, para ver o que cada plano libera.
   Vale só neste navegador (sessionStorage); não muda o plano de ninguém no banco. Para deixar uma mudança de recurso valendo
   para todos, copie o resultado para "recursos" no config.js. */
const TESTE_K = 'fp:teste';
const testePermitido = () => false; // desligado a pedido do Nathan (12/2026): o botão Teste some e nenhuma troca de plano de teste vale
function testeEstado() { if (!testeEstado.v) { try { testeEstado.v = JSON.parse(sessionStorage.getItem(TESTE_K) || 'null'); } catch (e) { /* ignora */ } testeEstado.v = Object.assign({ plano: '', recursos: {}, aberto: false }, testeEstado.v || {}); } return testeEstado.v; }
function testeGravar() { try { sessionStorage.setItem(TESTE_K, JSON.stringify(testeEstado())); } catch (e) { /* ignora */ } }
const TESTE_NOMES = { fluxo: 'Entradas, gastos e Hoje', orcamento: 'Orçamento e limites', ingestao: 'Importar extrato (CSV/OFX)', backup: 'Baixar meus dados', investimentos: 'Aportes e investimentos', proventos: 'Proventos',
  patrimonio: 'Patrimônio e globo', carteira: 'Carteira (onde investir)', ingestao_invest: 'Importar aportes e proventos', importar: 'Importar planilha .xlsx', open_finance: 'Contas conectadas (Open Finance)',
  carteira_recomendada: 'Carteira recomendada do assessor', relatorios: 'Relatório', ia_pdf: 'Ler PDF com IA', visao_consultor: 'Assessor vê o planejamento', aporte_simples: 'Registrar aporte no App', personalizar: 'Personalizar o app e o Cifrão' };
function testeBtn() {
  let b = document.getElementById('teste-btn');
  if (!testePermitido() || S.screen !== 'app') { if (b) b.remove(); document.getElementById('teste-pn')?.remove(); return; }
  if (!b) { b = document.createElement('button'); b.id = 'teste-btn'; b.type = 'button'; b.addEventListener('click', () => { const t = testeEstado(); t.aberto = !t.aberto; testeGravar(); testePainel(); }); document.body.append(b); }
  const t = testeEstado(); b.innerHTML = `<i aria-hidden="true"></i>Teste · ${esc(nomePlano(planoAtual()))} · ${modoBasico() ? 'App' : 'Computador'}`; b.setAttribute('aria-expanded', t.aberto);
  testePainel();
}
function testePainel() {
  const t = testeEstado(); let p = document.getElementById('teste-pn');
  if (!t.aberto) { if (p) p.remove(); return; }
  if (!p) { p = document.createElement('section'); p.id = 'teste-pn'; p.setAttribute('aria-label', 'Painel de teste'); document.body.append(p);
    p.addEventListener('click', (e) => { const x = e.target.closest('[data-t]'); if (!x) return; const k = x.dataset.t, v = x.dataset.v;
      if (k === 'plano') t.plano = v;
      else if (k === 'ui') { try { localStorage.setItem('fp:interface', v); } catch (er) { /* ignora */ } if (typeof S !== 'undefined' && S.profile) S.profile.interface = v; }
      else if (k === 'rec') { if (v === E.planoMinimo(x.dataset.r) && !(CFG.recursos || {})[x.dataset.r]) delete t.recursos[x.dataset.r]; else t.recursos[x.dataset.r] = v; }
      else if (k === 'zera') { t.plano = ''; t.recursos = {}; }
      else if (k === 'copia') { const r = Object.assign({}, CFG.recursos || {}, t.recursos); try { navigator.clipboard.writeText(`recursos: ${JSON.stringify(r).replace(/"(\w+)":/g, '$1: ').replace(/"/g, "'")},`); toast('Copiado. Cole em "recursos" no config.js.'); } catch (er) { toast('Não foi possível copiar.'); } return; }
      else if (k === 'nv') { const [de, para] = v.split('>'); t.aberto = false; testeGravar(); testePainel(); return novidadesAbrir(para, 'mercadopago', de); }
      else if (k === 'fecha') t.aberto = false;
      testeGravar(); render(); }); }
  const pl = planoAtual(); const ui = modoBasico() ? 'basico' : 'completo'; const seg = (k, v, nome, on, dis) => `<button type="button" data-t="${k}" data-v="${v}" class="${on ? 'on' : ''}"${dis ? ' disabled title="' + esc(dis) + '"' : ''}>${esc(nome)}</button>`;
  const pc = !basSaasLiberado() ? 'O computador (SaaS) é do Investidor para cima' : basTelaPequena() ? 'Tela estreita: abra numa janela larga' : '';
  const linhas = Object.keys(E.RECURSOS).map((r) => { const min = E.planoNorm(planoMinimoDe(r)); const mudou = t.recursos[r];
    return `<li class="${temRecurso(r) ? 'lib' : ''}"><span><b>${esc(TESTE_NOMES[r] || r)}</b><small>${temRecurso(r) ? 'Liberado' : 'Bloqueado'} no ${esc(nomePlano(pl))}${mudou ? ' · alterado' : ''}</small></span>
      <span class="teste-seg mini">${['organizacao', 'investidor', 'completo'].map((v) => seg('rec', v, nomePlano(v), v === min).replace('data-v', `data-r="${r}" data-v`)).join('')}</span></li>`; }).join('');
  p.innerHTML = `<header><b>Painel de teste</b><small>Só neste navegador. Não muda nenhuma conta.</small><button type="button" data-t="fecha" aria-label="Fechar">×</button></header>
    <h4>Plano</h4><div class="teste-seg">${['gratis', 'organizacao', 'investidor', 'completo'].map((v) => seg('plano', v, nomePlano(v), v === pl)).join('')}</div>
    <h4>Versão</h4><div class="teste-seg">${seg('ui', 'basico', 'App (celular)', ui === 'basico')}${seg('ui', 'completo', 'Computador', ui === 'completo', pc)}</div>${pc ? `<p class="teste-n">${esc(pc)}.</p>` : ''}
    <h4>Telas de compra <small>(simula a compra)</small></h4><div class="teste-seg mini">${[['nenhum>gratis', 'Nada → Organizador'], ['nenhum>investidor', 'Nada → Investidor'], ['nenhum>completo', 'Nada → Assessoria'], ['gratis>investidor', 'Organizador → Investidor'], ['investidor>completo', 'Investidor → Assessoria']].map(([v, n]) => seg('nv', v, n)).join('')}</div>
    <h4>O que cada plano libera <small>(plano mínimo de cada recurso)</small></h4><ul>${linhas}</ul>
    <div class="teste-ac"><button type="button" data-t="copia">Copiar para o config.js</button><button type="button" data-t="zera">Voltar ao padrão</button></div>`;
}
