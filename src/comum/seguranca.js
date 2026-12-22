/* Verificação em duas etapas (2FA por app autenticador, TOTP do Supabase) e códigos de recuperação.
   - Login: mfaLoginHtml (tela no azul da marca, o Cifrão em forma de cadeado, 6 casas de vidro; ou o código de recuperação).
   - Ajustes: mfaPainelHtml, o mesmo bloco no App (Configurações › Segurança) e no computador (painel, antes de Seus dados).
   Estado só da sessão em S.mfa; o segredo e os códigos nunca vão para o perfil. O banco (migrations 009 e 010) exige o código. */
'use strict';

const MFA_APPS = 'Google Authenticator, Microsoft Authenticator, 1Password ou o app Senhas do iPhone';
const MFA_IC = {
  escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.3-3 8-7 9.5-4-1.5-7-5.2-7-9.5V6z"/><path d="M8.8 12.2l2.2 2.2 4.3-4.6"/></svg>',
  cel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.5h3"/></svg>',
  chave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="14" r="4.5"/><path d="M11.3 10.8 20 2.5M16.5 6l2.5 2.5M14 8.5l2 2"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

// campo de 6 casas: um input de verdade (teclado numérico, preencher pelo SMS/app, colar) por cima das casas desenhadas
const mfaOtp = (id, nome) => `<label class="otp"><input class="otp-in" ${id ? `id="${id}"` : ''} ${nome ? `name="${nome}"` : ''} inputmode="numeric" autocomplete="one-time-code" maxlength="12" aria-label="Código de 6 números"><span class="otp-c" aria-hidden="true">${'<i></i>'.repeat(6)}</span></label><button type="button" class="otp-colar" data-otp-colar>Colar código</button>`;
function mfaOtpPinta(inp) {
  const v = inp.value.replace(/\D/g, '').slice(0, 6); if (inp.value !== v) inp.value = v;
  const cx = inp.parentElement.querySelectorAll('.otp-c i'); cx.forEach((c, k) => { c.textContent = v[k] || ''; c.classList.toggle('cheio', !!v[k]); c.classList.toggle('agora', k === Math.min(v.length, 5) && document.activeElement === inp); });
  inp.closest('.otp').classList.remove('erro');
  if (v.length === 6) { const f = inp.closest('form'); const bt = inp.closest('.mfa-conf')?.querySelector('[data-act="mfa-confirmar"]'); if (f) f.requestSubmit(); else if (bt) bt.click(); }
}
document.addEventListener('input', (e) => { if (e.target.matches && e.target.matches('.otp-in')) mfaOtpPinta(e.target); });
// colar: o código copiado do app autenticador (com espaço ou traço) entra nas 6 casas, pelo botão ou pelo colar do teclado
const mfaOtpPor = (inp, txt) => { const v = String(txt || '').replace(/\D/g, '').slice(0, 6); if (!v) return false; inp.value = v; mfaOtpPinta(inp); return true; };
document.addEventListener('paste', (e) => { if (e.target.matches && e.target.matches('.otp-in') && mfaOtpPor(e.target, e.clipboardData?.getData('text'))) e.preventDefault(); });
document.addEventListener('click', async (e) => {
  const b = e.target.closest && e.target.closest('[data-otp-colar]'); if (!b) return; e.preventDefault();
  const inp = b.previousElementSibling?.querySelector('.otp-in'); if (!inp) return;
  try { if (!mfaOtpPor(inp, await navigator.clipboard.readText())) toast('Não achei um código de 6 números copiado.'); } catch { inp.focus(); toast('Toque e segure nas casas e escolha Colar.'); }
});
document.addEventListener('focusin', (e) => { if (e.target.matches && e.target.matches('.otp-in')) mfaOtpPinta(e.target); });
document.addEventListener('focusout', (e) => { if (e.target.matches && e.target.matches('.otp-in')) e.target.parentElement.querySelectorAll('.otp-c i').forEach((c) => c.classList.remove('agora')); });

// o Cifrão da tela de login: cadeado que espia; destranca quando o código confere
function mfaCifrao(gesto) {
  const h = document.querySelector('.mfa-tela .cifrao'); if (!h || !window.Cifrao) return;
  try { window.Cifrao.forma(h, 'cadeado', true); if (gesto) window.Cifrao.expressao(h, gesto); } catch (e) { /* sem mascote */ }
}

function mfaLoginHtml(rec, err) {
  const treme = S.mfaTreme; S.mfaTreme = false;
  setTimeout(() => { mfaCifrao(err ? 'cad-sacode' : 'cad-espia'); const i = document.querySelector('.mfa-tela input'); if (i && !matchMedia('(pointer: coarse)').matches) i.focus(); if (treme) document.querySelector('.mfa-tela .otp')?.classList.add('erro'); }, 120);
  const corpo = rec
    ? `<h1>Código de recuperação</h1><p class="mfa-tx">Use um dos códigos que você guardou ao ligar a verificação.</p>
      <form id="f-auth" novalidate><label class="mfa-rec"><span class="mfa-rec-ic">${MFA_IC.chave}</span><input name="codigo" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="11" placeholder="ABCDE-12345" aria-label="Código de recuperação"></label>
        ${err}<button class="mfa-cta" type="submit">Entrar com o código</button></form>
      <button type="button" class="mfa-link" data-act="mfa-modo" data-v="mfa">Voltar para o código do app</button>`
    : `<h1>Confirme que é você</h1><p class="mfa-tx">Abra o app autenticador e digite o código de 6 números da sua conta ${esc(CFG.marca || '')}.</p>
      <form id="f-auth" novalidate>${mfaOtp('', 'codigo')}${err}<button class="mfa-cta" type="submit">Entrar</button></form>
      <button type="button" class="mfa-link" data-act="mfa-modo" data-v="mfa-rec">Perdeu o celular? Usar um código de recuperação</button>`;
  return `<div class="mfa-tela"><i class="mfa-pts" aria-hidden="true"></i><i class="mfa-aur" aria-hidden="true"></i>
    <button type="button" class="mfa-volta" data-act="mfa-sair"><span aria-hidden="true">‹</span> Usar outra conta</button>
    <div class="mfa-meio"><span class="mfa-cif" aria-hidden="true"><span class="cifrao" data-volume></span></span>
      <span class="mfa-selo">${MFA_IC.escudo}Verificação em duas etapas</span>${corpo}</div>
    <p class="mfa-pe">Sem o celular e sem os códigos? Fale com ${esc(primeiroNome())}: ele confirma que é você e libera a conta.</p></div>`;
}

async function mfaCarregar() {
  try { const st = await Store.mfaEstado(); if (st.ligado && Store.mfaCodigosRestantes) st.restantes = await Store.mfaCodigosRestantes(); S.mfa = Object.assign({}, S.mfa, st, { carregado: true }); }
  catch (e) { S.mfa = Object.assign({}, S.mfa, { carregado: true, disponivel: false }); }
  mfaRedesenha();
}
function mfaRedesenha() { if (S.adminOpen && typeof renderAdmin === 'function') renderAdmin(); else render(); }

function mfaPainelHtml() {
  const m = S.mfa;
  if (!m || !m.carregado) { if (!m || !m.pedindo) { S.mfa = Object.assign({}, m, { pedindo: true }); setTimeout(mfaCarregar, 0); } return '<div class="mfa"><div class="mfa-hero carrega"><span class="mfa-hero-ic">' + MFA_IC.escudo + '</span><span><b>Carregando…</b></span></div></div>'; }
  if (!m.disponivel) return `<div class="mfa"><p class="mfa-st">${Store.mode === 'local' ? 'No modo demonstração não há login: a verificação em duas etapas aparece quando você entra com a sua conta.' : 'Não foi possível consultar agora. Tente de novo em instantes.'}</p></div>`;
  const err = m.err ? `<p class="mfa-err" role="alert">${esc(m.err)}</p>` : '';
  const oc = m.ocupado ? ' disabled' : '';
  // 1) códigos de recuperação acabaram de ser gerados: mostra uma vez
  if (m.codigos) {
    return `<div class="mfa"><div class="mfa-hero on"><span class="mfa-hero-ic">${MFA_IC.chave}</span><span><b>Guarde os seus códigos de recuperação</b><small>Se perder o celular, cada código abre a sua conta uma vez. Eles não aparecem de novo.</small></span></div>
      <ol class="mfa-cods">${m.codigos.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
      <div class="mfa-bts"><button type="button" class="btn" data-act="mfa-cods-copiar">Copiar todos</button><button type="button" class="btn" data-act="mfa-cods-baixar">Baixar arquivo</button></div>
      <label class="mfa-check"><input type="checkbox" data-act="mfa-cods-ok-ck"${m.guardou ? ' checked' : ''}> Guardei os códigos num lugar seguro (gerenciador de senhas, papel)</label>
      <div class="mfa-bts"><button type="button" class="btn primary" data-act="mfa-cods-fim"${m.guardou ? '' : ' disabled'}>Concluir</button></div></div>`;
  }
  // 2) ligada
  if (m.ligado && !m.novo) {
    const desde = m.criado ? new Date(m.criado).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const r = m.restantes; const pouco = r != null && r <= 3;
    return `<div class="mfa"><div class="mfa-hero on"><span class="mfa-hero-ic">${MFA_IC.escudo}</span><span><b>Sua conta está protegida</b><small>${desde ? `Ligada desde ${esc(desde)}. ` : ''}Ao entrar, pedimos o código do seu app autenticador.</small></span></div>
      <div class="mfa-linha${pouco ? ' alerta' : ''}"><span class="mfa-linha-ic">${MFA_IC.chave}</span><span><b>Códigos de recuperação</b><small>${r == null ? 'Para entrar se perder o celular.' : r ? `${r} de 10 disponíveis${pouco ? '. Gere novos.' : '.'}` : 'Nenhum disponível. Gere novos agora.'}</small></span><button type="button" class="btn" data-act="mfa-cods-novos"${oc}>Gerar novos</button></div>${err}
      ${m.desligar ? `<p class="mfa-aviso">Desligar faz a sua conta voltar a pedir só a senha, e os códigos de recuperação deixam de valer. Tem certeza?</p><div class="mfa-bts"><button type="button" class="btn danger" data-act="mfa-desligar" data-ok="1"${oc}>Desligar</button><button type="button" class="btn" data-act="mfa-cancelar">Manter ligada</button></div>`
        : '<div class="mfa-bts"><button type="button" class="btn ghost mfa-des" data-act="mfa-desligar">Desligar a verificação</button></div>'}</div>`;
  }
  // 3) ligando
  if (m.novo) {
    const n = m.novo; const cel = typeof basCelular === 'function' && basCelular();
    return `<div class="mfa novo"><ol class="mfa-passos">
      <li><span class="mfa-p-n">1</span><div><b>Abra um app autenticador</b><small>Por exemplo ${MFA_APPS}. Todos são gratuitos.</small></div></li>
      <li><span class="mfa-p-n">2</span><div><b>${cel ? 'Adicione a sua conta' : 'Aponte a câmera do app para o código'}</b>
        ${cel ? `<a class="btn primary mfa-abrir" href="${esc(n.uri)}">Abrir no app autenticador</a><small>Ou leia este código em outro aparelho:</small>` : ''}
        <span class="mfa-qr-mol"><img class="mfa-qr" src="${esc(n.qr)}" alt="Código QR para o app autenticador" width="168" height="168"></span>
        <small>Sem câmera? Digite esta chave no app:</small><button type="button" class="mfa-chave" data-act="mfa-copiar" title="Copiar a chave">${esc(n.segredo.replace(/(.{4})/g, '$1 ').trim())}<span>Copiar</span></button></div></li>
      <li><span class="mfa-p-n">3</span><div><b>Digite o código que aparece no app</b>
        <span class="mfa-conf">${mfaOtp('mfa-cod')}<button type="button" class="btn primary" data-act="mfa-confirmar"${oc}>${m.ocupado ? 'Conferindo…' : 'Confirmar'}</button></span></div></li></ol>${err}
      <div class="mfa-bts"><button type="button" class="btn ghost" data-act="mfa-cancelar">Cancelar</button></div></div>`;
  }
  // 4) desligada
  return `<div class="mfa"><div class="mfa-hero"><span class="mfa-hero-ic">${MFA_IC.escudo}</span><span><b>Proteja sua conta em 2 etapas</b><small>Além da senha, um código que só o seu celular gera. Leva 1 minuto.</small></span></div>
    <ul class="mfa-ben"><li>${MFA_IC.cel}<span>Quem descobrir a sua senha não entra sem o seu celular.</span></li><li>${MFA_IC.chave}<span>Perdeu o celular? Você entra com um código de recuperação.</span></li><li>${MFA_IC.escudo}<span>Vale para os seus dados no banco, não só para a tela.</span></li></ul>${err}
    <div class="mfa-bts"><button type="button" class="btn primary mfa-liga" data-act="mfa-ligar"${oc}>${m.ocupado ? 'Preparando…' : 'Ligar a verificação em duas etapas'}</button></div></div>`;
}

// ações (data-act mfa-*), chamadas pelo navegacao.js
async function mfaAcao(act, ds, el) {
  const m = S.mfa || (S.mfa = {}); m.err = '';
  const passo = async (fn) => { m.ocupado = true; mfaRedesenha(); try { await fn(); } catch (e) { m.err = (e && e.amigavel && e.message) || 'Não foi possível concluir agora. Tente de novo.'; } m.ocupado = false; mfaRedesenha(); };
  const txt = () => `Códigos de recuperação da sua conta ${CFG.marca || ''} (${(S.user && S.user.email) || ''})\nCada código funciona uma vez. Guarde num lugar seguro.\n\n${(m.codigos || []).join('\n')}\n`;
  if (act === 'mfa-ligar') return passo(async () => { m.novo = await Store.mfaInscrever(); setTimeout(() => document.getElementById('mfa-cod')?.focus({ preventScroll: true }), 80); });
  if (act === 'mfa-cancelar') { m.novo = null; m.desligar = false; return mfaRedesenha(); }
  if (act === 'mfa-copiar') { try { await navigator.clipboard.writeText(m.novo.segredo); toast('Chave copiada. Cole no app autenticador.'); } catch (e) { toast('Não deu para copiar. Digite a chave no app.'); } return; }
  if (act === 'mfa-confirmar') {
    const cod = String(document.getElementById('mfa-cod')?.value || '').replace(/\D/g, '');
    if (cod.length !== 6) { m.err = 'Digite os 6 números que o app autenticador mostra.'; return mfaRedesenha(); }
    return passo(async () => { await Store.mfaVerificar(m.novo.fator, cod); m.novo = null; Object.assign(m, await Store.mfaEstado()); m.codigos = await Store.mfaCodigosNovos(); m.guardou = false; m.restantes = 10;
      try { if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* */ } });
  }
  if (act === 'mfa-cods-novos') return passo(async () => { m.codigos = await Store.mfaCodigosNovos(); m.guardou = false; m.restantes = 10; });
  if (act === 'mfa-cods-copiar') { try { await navigator.clipboard.writeText(txt()); toast('Códigos copiados.'); } catch (e) { toast('Não deu para copiar. Use Baixar arquivo.'); } return; }
  if (act === 'mfa-cods-baixar') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt()], { type: 'text/plain' })); a.download = `codigos-recuperacao-${(CFG.marca || 'conta').toLowerCase()}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); return; }
  if (act === 'mfa-cods-ok-ck') { m.guardou = !!(el && el.checked); const b = document.querySelector('[data-act="mfa-cods-fim"]'); if (b) b.disabled = !m.guardou; return; }
  if (act === 'mfa-cods-fim') { m.codigos = null; toast('Verificação em duas etapas ligada.'); return mfaRedesenha(); }
  if (act === 'mfa-desligar') {
    if (!ds.ok) { m.desligar = true; return mfaRedesenha(); }
    return passo(async () => { await Store.mfaRemover(m.fator); m.desligar = false; Object.assign(m, await Store.mfaEstado()); toast('Verificação em duas etapas desligada.'); });
  }
  if (act === 'mfa-modo') { S.authMode = ds.v; S.authErr = ''; return render(); }
  if (act === 'mfa-sair') { S.mfaUser = null; S.mfaFator = null; try { await Store.signOut(); } catch (e) { /* ignora */ } resetSession(); S.screen = 'auth'; S.authMode = 'login'; render(); }
}

/* Entrar ou criar conta com Google e Apple (OAuth do Supabase). Site e iPhone: os dois; Android (app): só Google.
   Botões no desenho oficial de cada marca (cores, logo e texto fixos por regra das marcas, fora dos tokens). */
const SOC_G = '<span class="soc-g" aria-hidden="true"></span>'; // G de 2025: silhueta do G (máscara no CSS) com as cores em degradê
const SOC_A = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
function socProvedores() {
  const pl = window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web';
  const ls = CFG.loginSocial || {}; const ok = (p) => Store.mode === 'local' || ls[p] === true;
  return (pl === 'android' ? ['google'] : ['apple', 'google']).filter(ok);
}
function socialHtml(criar) {
  const ps = socProvedores(); if (!ps.length) return '';
  const v = criar ? 'Criar conta' : 'Continuar';
  const bt = { apple: `<button type="button" class="soc soc-apple" data-act="entrar-com" data-v="apple">${SOC_A}<span>${v} com a Apple</span></button>`,
    google: `<button type="button" class="soc soc-google" data-act="entrar-com" data-v="google">${SOC_G}<span>${v} com o Google</span></button>` };
  return `<div class="soc-grupo">${ps.map((p) => bt[p]).join('')}</div>${criar ? `<p class="soc-termos keep">Ao continuar com ${ps.length > 1 ? 'a Apple ou o Google' : 'o Google'}, você aceita os <button type="button" class="lnk" data-act="terms">termos de uso e a política de privacidade</button>.</p>` : ''}<div class="soc-ou"><span>ou com e-mail</span></div>`;
}
async function socEntrar(p) {
  try { S.authErr = ''; await Store.entrarCom(p); } catch (e) { S.authErr = (e && e.amigavel && e.message) || 'Não foi possível abrir o login agora.'; if (S.screen === 'landing') toast(S.authErr); else render(); }
}
// app das lojas: a volta do navegador chega por cifrao://auth
(function socVolta() {
  const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (!A) return;
  const trata = (u) => { if (u && /^cifrao:\/\/auth/.test(u)) Store.voltaOAuth(u).catch((e) => { S.authErr = e.message; render(); }); };
  A.addListener('appUrlOpen', (e) => trata(e && e.url)); A.getLaunchUrl().then((r) => trata(r && r.url)).catch(() => {});
})();
