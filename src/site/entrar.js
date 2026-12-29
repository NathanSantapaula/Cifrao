/* Login, cadastro, onboarding (diagnóstico) e checkout. */
'use strict';
const OBJETIVOS = E.OBJ_TIPOS; // catálogo de tipos de objetivo (engine.js)
const objNome = (t) => (OBJETIVOS.find((o) => o[0] === t) || OBJETIVOS.find((o) => o[0] === 'outro'))[1];

/* ---------- autenticação ---------- */
function authHtml() {
  const m = S.authMode; const demo = Store.mode === 'local';
  // quando o e-mail de confirmação não sai, o cliente ainda pode falar com o assessor (o contato não se perde)
  const ajuda = S.authErrEmail ? `<div class="auth-ajuda">${contactButtons(`Olá, ${primeiroNome()}! Tentei criar minha conta no ${CFG.marca}, mas o e-mail de confirmação não chegou.${S.authDraft && S.authDraft.email ? ` Meu e-mail: ${S.authDraft.email}.` : ''}`, `Cadastro no ${CFG.marca}`, { semXp: true })}</div>` : '';
  const err = S.authErr ? `<div class="merr show" role="alert">${esc(S.authErr)}</div>${ajuda}` : '<div class="merr" role="alert"></div>';
  const note = demo ? '<p class="as-demo">Demonstração: os dados ficam só neste aparelho.</p>' : '';
  const back = `<button class="btn ghost back" data-act="goto-landing"><span class="back-seta" aria-hidden="true">${I.chev}</span>Voltar</button>`;
  let body = '';
  if (m === 'verify') {
    return `<div class="auth">${back}<div class="auth-card"><h2>Confirme seu e-mail</h2><p class="sub">Enviamos um link de confirmação para <b>${esc(S.authMsg)}</b>. Depois de confirmar, volte aqui e entre com seu e-mail e senha.</p><div class="btn-row"><button class="btn primary" data-act="auth-mode" data-mode="login">Já confirmei, quero entrar</button></div></div></div>`;
  }
  if (m === 'mfa' || m === 'mfa-rec') return mfaLoginHtml(m === 'mfa-rec', err);
  if (m === 'reset') {
    body = `<h2>Recuperar senha</h2><p class="sub">Informe seu e-mail e enviaremos um link para criar uma nova senha.</p>${S.authMsg ? `<div class="notice">${esc(S.authMsg)}</div>` : ''}
      <form id="f-auth" novalidate><label class="fld"><span>E-mail</span><input name="email" type="email" autocomplete="email"></label>${err}<button class="btn primary lg" type="submit">Enviar link</button></form>
      <p class="cap"><button class="lnk strong" data-act="auth-mode" data-mode="login">Voltar para o login</button></p>`;
  } else if (m === 'recovery') {
    body = `<h2>Nova senha</h2><p class="sub">Escolha uma nova senha para a sua conta.</p>
      <form id="f-auth" novalidate><label class="fld"><span>Nova senha <small>(mínimo de 8 caracteres)</small></span><input name="password" type="password" autocomplete="new-password"></label>${err}<button class="btn primary lg" type="submit">Salvar nova senha</button></form>`;
  } else if (m === 'signup') {
    // cadastro: à esquerda o assessor (foto, frase, três passos e o vídeo de boas-vindas, se houver); à direita o passo a passo
    // (1 Seus dados, 2 Acesso; o 3 é o diagnóstico, que vem depois de criar a conta)
    const v = (k) => esc(S.authDraft && S.authDraft[k] || ''); const passo = S.asPasso === 2 ? 2 : 1;
    const campo = (rot, inp, ico) => `<label class="fld"><span>${rot}</span><span class="as-in">${inp}${ico}</span></label>`;
    const trilha = [['Seus dados', 'Nome e contato'], ['Acesso', 'E-mail e senha'], ['Diagnóstico', 'Patrimônio, perfil e objetivos']].map(([t, d], k) => `<li class="${k + 1 === passo ? 'on' : k + 1 < passo ? 'ok' : ''}"><i>${k + 1 < passo ? I.check : k + 1}</i><span><b>${t}</b></span></li>`).join('');
    const corpo = passo === 1
      ? `<h2>Como podemos te chamar?</h2>${socialHtml(true)}
        <form id="f-auth" novalidate>${campo('Nome completo', `<input name="nome" autocomplete="name" placeholder="Seu nome" value="${v('nome')}">`, I.user)}
          ${campo('WhatsApp', `<input name="whatsapp" inputmode="tel" autocomplete="tel" placeholder="(11) 99999-9999" value="${v('whatsapp')}">`, I.tel)}
          ${err}<button class="btn primary lg as-cta" type="submit">Continuar ${I.chev}</button></form>${note}`
      : `<h2>Agora, o seu acesso</h2><p class="sub">${S.authPagar ? 'Em seguida você vai direto para o pagamento. O diagnóstico fica para depois.' : ''}</p>${note}
        <form id="f-auth" novalidate><input type="hidden" name="nome" value="${v('nome')}"><input type="hidden" name="whatsapp" value="${v('whatsapp')}">
          ${campo('E-mail', `<input name="email" type="email" autocomplete="email" placeholder="voce@email.com" value="${v('email')}">`, I.mail)}
          ${demo ? '' : campo('Senha <small>(mínimo de 8 caracteres)</small>', '<input name="password" type="password" autocomplete="new-password" placeholder="Crie uma senha">', I.lock)}
          ${S.authPagar && S.authPlano ? `<input type="hidden" name="plano" value="${esc(S.authPlano)}">` : ''}
          <label class="chk"><input type="checkbox" name="termos"><span>Li e aceito os <button type="button" class="lnk strong" data-act="terms">termos e a política de privacidade</button>.</span></label>
          ${err}<div class="cad-bts"><button class="btn lg" type="button" data-act="as-passo" data-p="1">Voltar</button><button class="btn primary lg as-cta" type="submit">Criar conta ${I.chev}</button></div></form>`;
    return `<div class="auth cad"><aside class="cad-ass">${cadAssessorHtml()}</aside>
      <section class="cad-form"><header class="cad-top">${back}</header>${cadFaixaHtml()}
        <div class="cad-meio"><ol class="cad-trilha">${trilha}</ol><div class="cad-prog"><span>Passo ${passo} de 3</span><i><b style="width:${passo * 33.4}%"></b></i></div>${corpo}
          <p class="cap cad-entrar">Já tem conta? <button class="lnk strong" data-act="auth-mode" data-mode="login">Entrar</button></p></div></section></div>`;
  } else {
    body = `<h2>Entrar</h2><p class="sub keep">Acesse o ${esc(CFG.marca)}.</p>${socialHtml(false)}
      <form id="f-auth" novalidate><label class="fld"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${esc(S.authDraft && S.authDraft.email || '')}"></label>
        ${demo ? '' : '<label class="fld"><span>Senha</span><input name="password" type="password" autocomplete="current-password"></label>'}
        ${err}<button class="btn primary lg" type="submit">Entrar</button></form>
      ${demo ? '' : '<p class="cap"><button class="lnk strong" data-act="auth-mode" data-mode="reset">Esqueci minha senha</button></p>'}
      <p class="cap">Ainda não tem conta? <button class="lnk strong" data-act="auth-mode" data-mode="signup">Criar conta</button></p>`;
  }
  return `<div class="auth">${back}<div class="auth-card">${body}</div></div>`;
}

/* computador: à esquerda o título, o vídeo do app numa janela (CFG.cadastroVideo, um .mp4 do próprio site; sem vídeo, a capa
   assets/img/tour-capa.jpg ou CFG.cadastroVideoCapa) e o assessor num bloquinho */
function cadAssessorHtml() {
  const capa = CFG.cadastroVideoCapa || 'assets/img/tour-capa.jpg';
  const tela = CFG.cadastroVideo ? `<video src="${esc(CFG.cadastroVideo)}" poster="${esc(capa)}" controls preload="metadata" playsinline></video>` : `<img src="${esc(capa)}" alt="O painel do ${esc(CFG.marca || 'Cifrão')}">`;
  return `${logoMarca()}<div class="cad-ass-c"><h1>Seu dinheiro inteiro,<br><em>numa tela só.</em></h1><p class="cad-lead">Gastos, investimentos e objetivos se conectando sozinhos.${CFG.cadastroVideo ? ' Dê o play e veja.' : ''}</p>
    <figure class="cad-jan"><header aria-hidden="true"><i></i><i></i><i></i><span>${esc((CFG.marca || 'cifrao').toLowerCase())}.app</span></header>${tela}</figure>
    ${cadBlocoHtml('“Eu acompanho o seu plano com você, mês a mês.”')}</div>`;
}
const cadFoto = () => (CFG.foto ? `<img src="${esc(CFG.foto)}" alt="">` : `<span>${esc(lpIniciais(CFG.consultor))}</span>`);
const cadBlocoHtml = (frase) => `<div class="cad-bloco"><span class="cad-foto">${cadFoto()}</span><div><b>${esc(CFG.consultor)}</b><small>${esc(CFG.consultorCargo || 'Assessor de investimentos')}</small>${frase ? `<p>${frase}</p>` : ''}</div></div>`;
// celular: faixa escura curta com o logo, o assessor e a chamada; o formulário sobe num cartão por cima (sem vídeo)
const cadFaixaHtml = () => `<div class="cad-faixa">${logoMarca()}<div class="cad-faixa-q"><span class="cad-foto">${cadFoto()}</span><span><b>${esc(CFG.consultor)}</b><small>Seu assessor</small></span></div><h2>Seu planejamento financeiro começa aqui.</h2></div>`;

async function submitAuth(f) {
  const d = Object.fromEntries(new FormData(f).entries()); const m = S.authMode; const demo = Store.mode === 'local';
  const fail = (msg, ehEmail) => { S.authErr = msg; S.authErrEmail = !!ehEmail; S.authDraft = Object.assign({}, S.authDraft); ['nome', 'email', 'whatsapp'].forEach((k) => { if (d[k] != null) S.authDraft[k] = d[k]; }); render(); };
  const email = String(d.email || '').trim(); const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  S.authErr = ''; S.authErrEmail = false;
  const btn = $('button[type=submit]', f); if (btn) btn.disabled = true;
  try {
    if (m === 'mfa') {
      const cod = String(d.codigo || '').replace(/\D/g, ''); if (cod.length !== 6) return fail('Digite os 6 números do app autenticador.');
      try { await Store.mfaVerificar(S.mfaFator, cod); } catch (e) { S.mfaTreme = true; throw e; }
      // entrada: as casas acendem em verde, o cadeado abre e a tela se abre para o app
      const tela = document.querySelector('.mfa-tela'); mfaCifrao('destranca'); if (tela) tela.classList.add('ok');
      try { if (typeof basSom === 'function') basSom('cadeado'); if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* sem som */ }
      await new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 900));
      if (tela) document.body.append(tela); // fica por cima enquanto o app desenha embaixo
      const u = S.mfaUser; S.mfaUser = null; S.authMode = 'login'; await entrar(u);
      if (S.authPagar && S.authPlano && !S.isAdmin) { S.authPagar = false; tela?.remove(); iniciarCheckout(S.authPlano); return; } render();
      if (tela) { tela.classList.add('sai'); setTimeout(() => tela.remove(), 700); } return;
    }
    if (m === 'mfa-rec') { // perdeu o celular: senha (já feita) + um código de recuperação desliga o 2FA
      const cod = String(d.codigo || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); if (cod.length !== 10) return fail('O código de recuperação tem 10 letras e números, como ABCDE-12345.');
      await Store.mfaRecuperar(cod); const u = S.mfaUser; S.mfaUser = null; S.authMode = 'login'; await entrar(u);
      S.mfa = null; toast('Pronto, você entrou. A verificação foi desligada: ligue de novo no celular novo, em Segurança.'); render(); return;
    }
    if (m === 'recovery') {
      if (String(d.password || '').length < 8) return fail('Use uma senha com pelo menos 8 caracteres.');
      await Store.updatePassword(d.password); S.authMode = 'login'; toast('Senha atualizada.');
      if (S.recoveryUser) { await entrar(S.recoveryUser); } render(); return;
    }
    if (m === 'signup' && String(d.nome || '').trim().length < 2) return fail('Informe seu nome completo.');
    // cadastro, passo 1: só nome e WhatsApp; guarda e segue para o acesso
    if (m === 'signup' && S.asPasso !== 2) {
      if (!/^\d{10,13}$/.test(String(d.whatsapp || '').replace(/\D/g, ''))) return fail('Informe seu WhatsApp com DDD.');
      S.authDraft = Object.assign({}, S.authDraft, { nome: String(d.nome).trim(), whatsapp: String(d.whatsapp).trim() }); S.asPasso = 2; render();
      const e = document.querySelector('#f-auth input[name="email"]'); if (e) e.focus(); return;
    }
    if (!emailOk) return fail('Informe um e-mail válido.');
    if (m === 'reset') { await Store.resetPassword(email); S.authMsg = 'Se esse e-mail tiver conta, o link já está a caminho.'; render(); return; }
    if (m === 'login') {
      if (!demo && !d.password) return fail('Informe a sua senha.');
      const { user } = await Store.signIn({ email, password: d.password }); S.pfTravaOk = true; if (!(await entrarSeguro(user))) { render(); return; }
      if (S.authPagar && S.authPlano && !S.isAdmin) { S.authPagar = false; iniciarCheckout(S.authPlano); return; } render(); return;
    }
    // signup
    const nome = String(d.nome || '').trim();
    if (nome.length < 2) return fail('Informe seu nome completo.');
    if (!/^\d{10,13}$/.test(String(d.whatsapp || '').replace(/\D/g, ''))) return fail('Informe seu WhatsApp com DDD.');
    if (!demo && String(d.password || '').length < 8) return fail('Use uma senha com pelo menos 8 caracteres.');
    if (!d.termos) return fail('Aceite os termos e a política de privacidade para continuar.');
    const plano = d.plano === 'completo' || d.plano === 'investidor' ? d.plano : null;
    const r = await Store.signUp({ nome, email, whatsapp: String(d.whatsapp || '').trim(), password: d.password });
    const pagar = !!(S.authPagar && plano); S.authPagar = false;
    if (r.needsVerify) { try { if (plano) localStorage.setItem('fp:plano', plano); if (pagar) localStorage.setItem('fp:pagar', '1'); } catch (e) { /* ignora */ } S.authMode = 'verify'; S.authMsg = email; render(); return; }
    await entrar(r.user);
    S.profile.nome = nome; S.profile.whatsapp = String(d.whatsapp || '').trim(); S.profile.consentimento = { versao: POLITICA_VERSAO, em: new Date().toISOString() }; S.profile.politicaVista = POLITICA_VERSAO; S.profile.planoSolicitado = plano; touch('profile');
    if (S.ob) S.ob.nome = nome; if (pagar) { iniciarCheckout(plano); return; } render();
  } catch (e) { fail(e && e.amigavel ? e.message : 'Não foi possível concluir agora. Tente novamente.', !!(e && e.email)); }
}

/* ---------- checkout (Investidor ou Assessoria) ---------- */
// duas formas no Mercado Pago: mensal no cartão (renova sozinha) ou 12 meses de uma vez (Pix, cartão em até 12x ou boleto).
// Preço do pacote só para mostrar; o cobrado vem do servidor (PACOTE_MESES e DESCONTO_PACOTE na função "pagamento")
function pgOpcoesHtml(id, preco) {
  const meses = +CFG.pacoteMeses || 12; const total = Math.round(preco * meses * (1 - (+CFG.pacoteDesconto || 0)) * 100) / 100;
  return `<div class="step pg-op"><h3>Como prefere pagar?</h3>
    <button class="pg-c on" data-act="pg-assinar" data-acao="assinar" data-plano="${id}"><b>Mensal no cartão</b><span>${brlP(preco)}/mês, renova sozinho. Cancele quando quiser.</span></button>
    <button class="pg-c" data-act="pg-assinar" data-acao="pacote" data-plano="${id}"><b>${meses} meses de uma vez</b><span>${brl(total)} no Pix, no boleto ou no cartão em até 12x de ${brl(Math.round(total / 12 * 100) / 100)}.</span>${+CFG.pacoteDesconto > 0 ? `<em>${Math.round(CFG.pacoteDesconto * 100)}% off</em>` : ''}</button>
    <p class="mmsg keep">Pagamento pelo Mercado Pago. O plano é liberado assim que o pagamento for aprovado, sem enviar comprovante (no Pix, em instantes).</p></div>`;
}
function checkoutHtml() {
  const p = S.profile; const id = precoPlano(S.checkoutPlano) > 0 ? S.checkoutPlano : 'completo'; const nome = nomePlano(id); const info = infoPlano(id); const ativo = PLANOS[planoAtual()].rank >= PLANOS[id].rank && !tgAtivo(); // no teste grátis nenhum plano foi pago ainda
  const desce = ativo && Store.mode !== 'local' && !S.isAdmin && planoAtual() !== id;
  const auto = CFG.pagamentoAuto && Store.mode === 'cloud'; const temAno = !auto && temAnual(id) && (!naLoja() || !!lojaPacotesAno[id]); const anual = temAno && !!S.checkoutAnual; const prim = id === 'investidor' && !anual && !!p.primeiroMes && pmPode(); const pk = (prim ? lojaPacotesOferta : anual ? lojaPacotesAno : lojaPacotes)[id]; // na cobrança automática, a escolha é feita lá
  const preco = prim ? +CFG.precoPrimeiroMes : anual ? precoAnual(id) : precoPlano(id); const link = prim ? CFG.paymentUrlPrimeiroMes || '' : anual ? (CFG.paymentUrlAnual || {})[id] || '' : { organizacao: CFG.paymentUrlOrganizacao, investidor: CFG.paymentUrlInvestidor, completo: CFG.paymentUrl }[id] || '';
  const msgPago = baseMsg(`Escolhi o plano ${nome}${anual ? ' anual' : ''} do ${CFG.marca}${preco > 0 ? ` (${brlP(preco)})` : ''} e estou enviando o comprovante. Meu e-mail: ${p.email || '(informar)'}.`);
  const msgLink = baseMsg(`Quero o plano ${nome}${anual ? ' anual' : prim ? ', com o 1º mês da oferta,' : ''} do ${CFG.marca} (${brlP(preco)}). Pode me enviar o link de pagamento? Meu e-mail: ${p.email || '(informar)'}.`);
  const pay = preco <= 0 ? `<p class="mmsg">O valor do plano ${esc(nome)} é combinado diretamente com o ${esc(primeiroNome())}.</p>${contactButtons(baseMsg(`Quero saber sobre o plano ${nome} do ${CFG.marca}.`), 'Plano ' + nome, { semXp: true })}`
    : link ? `<a class="btn primary lg" href="${esc(link)}" ${ext}>Pagar ${brlP(preco)}</a>` : `${waLink(msgLink) ? `<a class="btn primary lg" href="${esc(waLink(msgLink))}" ${ext}>Receber o link no WhatsApp</a>` : contactButtons(msgLink, `Plano ${nome}`, { semXp: true })}`;
  const loja = naLoja() && `<div class="step"><h3>Assinatura ${anual ? 'anual' : 'mensal'}</h3><p class="mmsg">Cobrança pela ${window.Capacitor.getPlatform() === 'ios' ? 'App Store' : 'Google Play'}, renovada todo ${anual ? 'ano' : 'mês'}. Cancele quando quiser nas assinaturas da loja.</p><div class="btn-row"><button class="btn primary lg" data-act="loja-comprar" data-plano="${id}" data-ano="${prim ? 'oferta' : anual ? 1 : 0}"${pk ? '' : ' disabled'}>${pk ? 'Assinar por ' + esc(pk.product.priceString) : 'Carregando preço...'}</button><button class="btn ghost" data-act="loja-restaurar">Restaurar compras</button></div></div>`;
  // um canal só para o comprovante (o WhatsApp, onde a conversa já acontece); sem ele, os canais que houver
  const canal = (msg, rot, assunto, cls = '') => (waLink(msg) ? `<a class="btn${cls} lg" href="${esc(waLink(msg))}" ${ext}>${rot}</a>` : contactButtons(msg, assunto, { semXp: true })), eu = esc(primeiroNome());
  const steps = desce ? `<div class="step"><h3>Trocar para o ${esc(nome)}</h3><p class="mmsg keep">Nada do que você anotou se perde. O ${esc(nomePlano(planoAtual()))} segue aberto até a troca.</p>${naLoja() ? '<button class="btn primary lg" data-act="pf-gerenciar">Trocar na loja</button>' : canal(baseMsg(`Quero mudar do plano ${nomePlano(planoAtual())} para o ${nome} do ${CFG.marca} (${brlP(preco)}${anual ? ' por ano' : ' por mês'}). Meu e-mail: ${p.email || '(informar)'}.`), `Pedir a troca ao ${eu}`, 'Trocar de plano', ' primary')}</div>`
    : ativo
    ? `<div class="step done"><h3>Plano ${esc(nome)} ativo</h3><p class="mmsg">Tudo liberado. Obrigado pela confiança!</p><div class="btn-row"><button class="btn primary" data-act="checkout-back">Voltar ao painel</button></div></div>`
    : loja || (S.assinatura && S.assinatura.origem === 'loja' && PLANOS[planoAtual()].rank > 0 ? `<div class="step"><h3>Sua assinatura é pela loja do celular</h3><p class="mmsg keep">Para mudar de plano, use a App Store ou o Google Play no celular, onde a assinatura foi feita. Assim você não paga duas vezes.</p></div>`
      : auto && preco > 0 ? pgOpcoesHtml(id, preco)
      : `${id === 'investidor' && anual && tgPode() && Store.mode === 'cloud' ? `<div class="step"><h3>Teste antes de pagar</h3><p class="mmsg keep">${CFG.testeDias} dias com tudo do ${esc(nome)}, sem cartão. Se não assinar, o app trava e os seus dados ficam guardados.</p><button class="btn primary" data-act="tg-comeca">Começar ${CFG.testeDias} dias grátis</button></div>` : ''}<div class="step">${pay}<p class="co-gar keep">${icn('escudo')}<span>Não gostou? Em 7&nbsp;dias, devolvemos tudo.</span></p></div>
       <div class="step"><h3>${link ? 'Já pagou?' : 'E depois?'}</h3><p class="mmsg keep">${link ? `Mande o comprovante. O ${eu} confere e o app abre sozinho.` : `Você paga pelo link, manda o comprovante na mesma conversa e o app abre sozinho.`}</p>${link ? canal(msgPago, 'Mandar o comprovante', 'Comprovante: plano ' + nome) : ''}</div>`);
  return `<div class="auth wide"><button class="btn ghost back" data-act="checkout-back">${p.onboarded ? 'Voltar' : 'Pular por enquanto'}</button>
    <div class="co-grid"><div class="co-sum"><h2>Plano ${esc(nome)}</h2><p class="sub">${esc(info.resumo)}</p>
      <div class="price2">${id === 'completo' && !naLoja() && !anual && CFG.precoRegular > precoPlano(id) ? `<s class="hp-antes"><span class="hp-sr">De </span>${esc(brlP(CFG.precoRegular))}</s>` : ''}<b>${esc(prim ? brlP(preco) : anual ? (naLoja() ? pk.product.priceString : brlP(preco)) : precoTxt(id))}${preco > 0 ? `<i>${anual ? '/ano' : prim ? ' no 1º mês' : '/mês'}</i>` : ''}</b></div>${temAno ? `<div class="co-per" role="group" aria-label="Pagamento"><button data-act="co-per" data-v="0" aria-pressed="${!anual}">Mensal</button><button data-act="co-per" data-v="1" aria-pressed="${anual}">Anual${descAnual(id) ? ' <em>2 meses grátis</em>' : ''}</button></div><p class="cap keep">${anual ? `Por 12 meses, num pagamento só. Dá ${brlP(preco / 12)} por mês.` : prim ? `Depois, ${brlP(precoPlano(id))} por mês.` : 'Cancele quando quiser.'}${tgAtivo() && id === 'investidor' ? ` Seu teste vale até ${tgAte()}.` : ''}</p>` : ''}${id === 'completo' && !naLoja() && !anual ? '<p class="launch">Condição de lançamento.</p>' : ''}
      <ul>${info.itens.map((t) => `<li>${icn('check')}<span>${esc(t)}</span></li>`).join('')}</ul>${id === 'completo' ? `<p class="cap co-av">Na Assessoria, o ${esc(primeiroNome())} passa a ver o seu planejamento para acompanhar você. Os termos explicam isso.</p>` : ''}${typeof apcPaga === 'function' ? apcPaga(id) : ''}</div>
      <div class="co-steps">${steps}</div></div></div>`;
}
