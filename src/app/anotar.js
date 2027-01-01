/* Anotar gastos sozinho (App): o lugar próprio da captura pelo celular, fora de Contas conectadas.
   Android: lê o aviso de compra dos apps de banco (CapturaService) depois que o cliente libera o Acesso a notificações.
   iPhone: a Apple não deixa ler notificações; o caminho é a automação "Transação" do app Atalhos (Carteira/Apple Pay),
   que abre cifrao://capturar?valor=&loja=&cartao=. Tudo cai na caixa A confirmar (capRegistrar, em importar.js).
   Entradas: Perfil, faixa no topo de Gastos, trilha de primeiros passos, aviso "Gasto para anotar" e Contas conectadas. */
const AN_IC = {
  raio: icn('raio'),
  sino: icn('sino'),
  cadeado: icn('cadeado'),
  ok: icn('check'),
  copiar: icn('copiar'),
};
const AN_BANCOS = ['Nubank', 'Itaú', 'Bradesco', 'Santander', 'Banco do Brasil', 'Caixa', 'Inter', 'C6 Bank', 'PicPay', 'Mercado Pago', 'XP', 'BTG Pactual', 'Neon', 'Next', 'PagBank', 'Sicredi', 'Sicoob', 'Google Carteira', 'Samsung Wallet'];
// android | ios (app instalado) | site no iPhone, no Android ou no computador
const anPlat = () => { const n = capNativo(); if (n) return window.Capacitor.getPlatform(); const u = navigator.userAgent; return /iPhone|iPad|iPod/.test(u) ? 'ios-web' : /Android/.test(u) ? 'android-web' : 'web'; };
const anLigado = () => (anPlat() === 'android' ? !!S.capAtiva : !!(S.profile && S.profile.capAtalho));
// texto exato do endereço do Atalhos: VALOR, LOJA e CARTAO viram as variáveis da transação
const anLink = () => capLinkAtalho();

// tela de celular desenhada (ilustra cada passo); linhas: [texto, 'on' destaque | 'tg' interruptor ligado | 'var' variáveis]
function anCel(titulo, linhas, rodape) {
  return `<div class="an-cel" aria-hidden="true"><div class="an-cel-n"></div><b class="an-cel-h">${titulo}</b>${linhas.map(([t, k]) => `<div class="an-cel-r${k ? ' ' + k : ''}"><span>${t}</span>${k === 'tg' ? '<i class="an-tg"></i>' : k === 'on' ? '<i class="an-dedo"></i>' : ''}</div>`).join('')}${rodape ? `<div class="an-cel-f">${rodape}</div>` : ''}</div>`;
}
const anPasso = (n, titulo, texto, cel) => `<li class="an-p"><span class="an-p-n">${n}</span><div class="an-p-c"><b>${titulo}</b><p>${texto}</p>${cel || ''}</div></li>`;

function anAndroidHtml() {
  const on = anLigado();
  return `<section class="an-sec"><h3 class="an-h">Como ligar no Android</h3><ol class="an-ps">
    ${anPasso(1, 'Toque em Ligar agora', 'O Android abre a tela <b>Acesso a notificações</b>. Se ele perguntar, permita também os avisos do Cifrão: é por eles que você confirma cada gasto sem abrir o app.')}
    ${anPasso(2, 'Ative o Cifrão', 'Ligue a chave ao lado de <b>Cifrão</b> e toque em <b>Permitir</b>.', anCel('Acesso a notificações', [['Cifrão', 'tg'], ['Outros apps', '']]))}
    ${anPasso(3, 'Volte para o app', 'O Cifrão percebe sozinho que ficou ligado. Na próxima compra, chega o aviso <b>Anotar no Cifrão?</b> com o botão Anotar.')}</ol>
    ${on ? '' : '<button type="button" class="btn primary lg an-cta" data-an="ligar">Ligar agora</button>'}</section>
    <section class="an-sec"><h3 class="an-h">Bancos que o app reconhece</h3><p class="an-txt">Avisos de compra destes apps, com valor em reais. Os outros avisos são ignorados.</p><div class="an-chips">${AN_BANCOS.map((b) => `<span>${esc(b)}</span>`).join('')}</div></section>`;
}

function anIphoneHtml() {
  const ilha = S.ilhaCompra; // app da loja no iOS 17 ou depois: a ação "Registrar compra" mostra a compra na Ilha Dinâmica ou na tela bloqueada, sem abrir o app
  const url = ilha ? '' : CFG.capAtalhoUrl; // link do iCloud do atalho pronto "Anotar no Cifrão" (opcional; criado pelo dono, veja docs/captura.md)
  const varsUrl = `cifrao://capturar?valor=<i class="an-v">Quantia</i>&amp;loja=<i class="an-v">Comerciante</i>&amp;cartao=<i class="an-v">Cartão</i>`;
  return `<section class="an-sec"><h3 class="an-h">Como ligar no iPhone</h3><p class="an-txt">A Apple não deixa nenhum app ler os avisos do banco. O jeito é o app <b>Atalhos</b>, que já vem no iPhone: a cada compra com Apple Pay, ele manda o gasto para o Cifrão. Leva uns 2 minutos e é feito uma vez só.</p>
    <ol class="an-ps">
    ${anPasso(1, 'Abra o Atalhos e toque em Automação', 'Na barra de baixo, toque em <b>Automação</b> e depois no <b>+</b> (Nova automação).', anCel('Automação', [['Nova automação  +', 'on']]))}
    ${anPasso(2, 'Escolha Transação', 'Role a lista e toque em <b>Transação</b>. Em <b>Cartão</b>, marque os seus cartões da Carteira. Deixe <b>Executar imediatamente</b> ligado e toque em <b>Seguinte</b>.', anCel('Quando eu tocar em', [['Transação', 'on'], ['Cartão: os seus cartões', ''], ['Executar imediatamente', 'tg']]))}
    ${ilha ? anPasso(3, 'Adicione a ação Registrar compra', 'Toque em <b>Nova automação em branco</b>, depois em <b>Adicionar ação</b>, busque <b>Cifrão</b> e escolha <b translate="no">Registrar compra</b>.', anCel('Cifrão', [['<span translate="no">Registrar compra</span>', 'on'], ['<span translate="no">Anotar gasto</span>', '']]))
      + anPasso(4, 'Preencha os três campos', 'Em <b translate="no">Valor</b>, escolha a variável <b>Quantia</b>; em <b translate="no">Loja</b>, <b>Comerciante</b>; em <b translate="no">Cartão</b>, <b>Cartão</b>. Toque em <b>OK</b>. (O nome das variáveis pode mudar um pouco com a versão do iPhone.)', anCel('<span translate="no">Registrar compra</span>', [['<em translate="no" style="font-style:normal">Valor:</em> <i class="an-v">Quantia</i>', 'var'], ['<em translate="no" style="font-style:normal">Loja:</em> <i class="an-v">Comerciante</i>', 'var'], ['<em translate="no" style="font-style:normal">Cartão:</em> <i class="an-v">Cartão</i>', 'var']]))
      + anPasso(5, 'Pague e confirme ali mesmo', `${S.ilha ? 'Na próxima compra, o valor e quanto ainda cabe hoje aparecem no alto da tela, na Ilha Dinâmica. Toque em' : 'Na próxima compra, o valor e quanto ainda cabe hoje aparecem com o celular bloqueado. Toque em'} <b>Confirmar</b>, sem abrir o app.`) : anPasso(3, url ? 'Use o atalho pronto' : 'Adicione a ação Abrir URLs', url ? 'Toque em <b>Nova automação em branco</b>, adicione a ação <b>Executar atalho</b> e escolha <b>Anotar no Cifrão</b> (baixe abaixo, se ainda não tiver).'
      : 'Toque em <b>Nova automação em branco</b>, depois em <b>Adicionar ação</b>, busque <b>Abrir URLs</b> e cole o endereço abaixo.', anCel(url ? 'Executar atalho' : 'Abrir URLs', [[url ? 'Anotar no Cifrão' : varsUrl, 'var']]))}
    ${url || ilha ? '' : anPasso(4, 'Troque as palavras pelas variáveis', 'No endereço colado, toque em <b>VALOR</b> e escolha a variável <b>Quantia</b>; em <b>LOJA</b>, <b>Comerciante</b>; em <b>CARTAO</b>, <b>Cartão</b>. Toque em <b>OK</b>. (O nome das variáveis pode mudar um pouco com a versão do iPhone.)')}
    </ol>
    ${url || ilha ? '' : `<div class="an-url"><code>${esc(anLink())}</code><button type="button" class="btn sm" data-an="copiar">${AN_IC.copiar}Copiar endereço</button></div>`}
    <div class="an-bts">${url ? `<a class="btn primary lg an-cta" href="${esc(url)}" target="_blank" rel="noopener">Baixar o atalho pronto</a>` : ''}<a class="btn ${url ? '' : 'primary '}lg an-cta" href="shortcuts://">Abrir o Atalhos</a></div>
    ${anLigado() ? '' : '<button type="button" class="an-lnk" data-an="ios-ok">Já criei a automação</button>'}</section>`;
}

function anCaixaHtml() {
  const n = capLista().length;
  return `<section class="an-sec"><h3 class="an-h">A confirmar${n ? ` <span class="of-n">${n}</span>` : ''}</h3>${n ? `<div class="card an-caixa">${capHtml().replace(/<h3 class="of-h">[\s\S]*?<\/h3>/, '')}</div>`
    : `<div class="card an-vz"><b>Nada para confirmar</b><small>Cada compra vista no celular espera aqui o seu OK antes de entrar nos gastos.</small><button type="button" class="an-lnk" data-an="testar">Ver como funciona com um gasto de teste</button></div>`}</section>`;
}

function basTelaAnotar() {
  const pl = anPlat(); const on = anLigado(); const andr = pl === 'android';
  const estado = andr || pl === 'ios' ? (on ? 'Ligado neste celular' : 'Desligado') : on ? 'Atalho criado' : 'Ainda não ligado';
  const hero = `<div class="an-hero${on ? ' on' : ''}"><span class="an-hero-ic">${AN_IC.raio}</span><b>Comprou, anotou.</b><p>Quando chega o aviso do banco, o Cifrão anota o gasto com valor e loja. Você só confirma.</p>
    <span class="an-st"><i></i>${estado}</span></div>`;
  const priv = `<div class="card an-priv"><span>${AN_IC.cadeado}</span><p><b>Nada sai do celular por aqui.</b> O app lê só avisos de compra dos apps de banco. Gasto repetido ou que o banco já mandou pelo Open Finance não entra duas vezes. Dá para desligar quando quiser${andr ? ' em Ajustes › Notificações › Acesso a notificações' : ''}.</p></div>`;
  const guia = andr ? anAndroidHtml() : pl === 'android-web' ? `<section class="an-sec"><p class="an-txt">No Android, a captura funciona no <b>app do Cifrão</b>. Instale o app e volte aqui.</p></section>` : anIphoneHtml();
  return basDet('Anotar gastos sozinho', `<div class="an">${hero}${anCaixaHtml()}${guia}${priv}</div>`, '', !capLista().length);
}
BAS_TELAS.anotar = basTelaAnotar;
function anRepinta() { const t = basPilha()[basPilha().length - 1]; if (t && t.t === 'anotar') render(); }

// faixa no topo de Gastos: gastos esperando ou o convite para ligar (some quando está ligado e a caixa vazia)
function anGastosAtalho() {
  const n = capLista().length; if (!n) return ''; // só aparece com gasto para confirmar; ligar fica no Perfil
  return `<button class="card an-faixa${n ? ' tem' : ''}" ${basIr('anotar')}><span class="an-faixa-ic">${AN_IC.raio}</span><span class="bas-n"><b>${n ? `${n} ${n === 1 ? 'gasto' : 'gastos'} para confirmar` : 'Anotar gastos sozinho'}</b><small>${n ? 'Vistos nos avisos do banco' : 'Comprou, o Cifrão anota. Você só confirma.'}</small></span>${n ? `<span class="of-n">${n}</span>` : I.chev}</button>`;
}
const anPerfilInfo = () => { const n = capLista().length; return `<small>${n ? `${n} a confirmar` : anLigado() ? 'Ligado' : 'Desligado'}</small>`; };

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-an]'); if (!b) return; const a = b.dataset.an;
  if (a === 'abrir') { if (typeof ofFechar === 'function') ofFechar(); basAbrir('anotar'); }
  else if (a === 'ligar') { const p = capPlugin(); if (!p) return; S.anEspera = true; p.abrirAjustes().catch(() => toast('Abra Ajustes › Notificações › Acesso a notificações e ligue o Cifrão.')); }
  else if (a === 'copiar') navigator.clipboard.writeText(anLink()).then(() => toast('Endereço copiado. Cole na ação Abrir URLs.'), () => toast('Não deu para copiar. Toque e segure o endereço para copiar.'));
  else if (a === 'ios-ok') { S.profile.capAtalho = true; touch('profile'); render(); toast('Pronto. Na próxima compra com Apple Pay, o gasto aparece aqui.'); }
  else if (a === 'testar') { if (capRegistrar({ valor: '1,00', loja: 'Gasto de teste', origem: 'teste' })) render(); }
});
// voltou dos Ajustes do Android: confere a permissão e comemora se acabou de ligar
document.addEventListener('visibilitychange', () => {
  const p = capPlugin(); if (document.hidden || !p) return;
  p.estado().then((r) => { const antes = S.capAtiva; S.capAtiva = !!r.ativa;
    if (S.anEspera && r.ativa) { S.anEspera = false; toast('Pronto: os gastos do banco vão ser anotados sozinhos.'); if (typeof basRetorno === 'function') basRetorno('ok'); }
    if (antes !== S.capAtiva) anRepinta(); }).catch(() => {});
});
