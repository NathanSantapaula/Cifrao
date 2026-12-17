/* Verificação em duas etapas (2FA por app autenticador, TOTP do Supabase): ligar, confirmar e desligar.
   O mesmo bloco aparece no App (Perfil › Configurações › Segurança) e no computador (painel, Seus dados).
   Estado só da sessão em S.mfa; o segredo nunca é gravado no perfil. O banco (migration 009) exige o código de quem ligou. */
'use strict';

const MFA_APPS = 'Google Authenticator, Microsoft Authenticator, 1Password ou o app Senhas do iPhone';

async function mfaCarregar() {
  try { const st = await Store.mfaEstado(); S.mfa = Object.assign({}, S.mfa, st, { carregado: true }); }
  catch (e) { S.mfa = Object.assign({}, S.mfa, { carregado: true, disponivel: false }); }
  mfaRedesenha();
}
function mfaRedesenha() { if (S.adminOpen && typeof renderAdmin === 'function') renderAdmin(); else render(); }

function mfaPainelHtml() {
  const m = S.mfa;
  if (!m || !m.carregado) { if (!m || !m.pedindo) { S.mfa = Object.assign({}, m, { pedindo: true }); setTimeout(mfaCarregar, 0); } return '<div class="mfa"><p class="mfa-st">Carregando…</p></div>'; }
  if (!m.disponivel) return `<div class="mfa"><p class="mfa-st">${Store.mode === 'local' ? 'No modo demonstração não há login: a verificação em duas etapas aparece quando você entra com a sua conta.' : 'Não foi possível consultar agora. Tente de novo em instantes.'}</p></div>`;
  const err = m.err ? `<p class="mfa-err" role="alert">${esc(m.err)}</p>` : '';
  const oc = m.ocupado ? ' disabled' : '';
  if (m.ligado && !m.novo) {
    const desde = m.criado ? new Date(m.criado).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    return `<div class="mfa on"><div class="mfa-cab"><span class="mfa-ic" aria-hidden="true">${I.lock}</span><span><b>Ligada</b><small>${desde ? `Desde ${esc(desde)}. ` : ''}Ao entrar, pedimos o código do seu app autenticador.</small></span></div>${err}
      ${m.desligar ? `<p class="mfa-aviso">Desligar faz a sua conta voltar a pedir só a senha. Tem certeza?</p><div class="mfa-bts"><button type="button" class="btn danger" data-act="mfa-desligar" data-ok="1"${oc}>Desligar</button><button type="button" class="btn" data-act="mfa-cancelar">Manter ligada</button></div>`
        : '<div class="mfa-bts"><button type="button" class="btn" data-act="mfa-desligar">Desligar a verificação</button></div>'}</div>`;
  }
  if (m.novo) {
    const n = m.novo; const cel = typeof basCelular === 'function' && basCelular();
    return `<div class="mfa novo"><ol class="mfa-passos">
      <li><b>Abra um app autenticador</b><small>Por exemplo ${MFA_APPS}.</small></li>
      <li><b>${cel ? 'Adicione a sua conta' : 'Leia o código com a câmera do app'}</b>
        ${cel ? `<a class="btn primary mfa-abrir" href="${esc(n.uri)}">Abrir no app autenticador</a><small>Ou leia o QR em outro aparelho:</small>` : ''}
        <img class="mfa-qr" src="${esc(n.qr)}" alt="Código QR para o app autenticador" width="176" height="176">
        <small>Sem câmera? Digite esta chave no app:</small><button type="button" class="mfa-chave" data-act="mfa-copiar" title="Copiar a chave">${esc(n.segredo.replace(/(.{4})/g, '$1 ').trim())}<span>Copiar</span></button></li>
      <li><b>Digite o código de 6 números que o app mostra</b>
        <span class="mfa-conf"><input id="mfa-cod" class="mfa-cod" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="000 000" aria-label="Código de 6 números"><button type="button" class="btn primary" data-act="mfa-confirmar"${oc}>${m.ocupado ? 'Conferindo…' : 'Confirmar'}</button></span></li></ol>${err}
      <div class="mfa-bts"><button type="button" class="btn ghost" data-act="mfa-cancelar">Cancelar</button></div></div>`;
  }
  return `<div class="mfa"><div class="mfa-cab"><span class="mfa-ic off" aria-hidden="true">${I.lock}</span><span><b>Desligada</b><small>Com ela ligada, quem descobrir a sua senha ainda precisa do seu celular para entrar.</small></span></div>${err}
    <div class="mfa-bts"><button type="button" class="btn primary" data-act="mfa-ligar"${oc}>${m.ocupado ? 'Preparando…' : 'Ligar a verificação em duas etapas'}</button></div></div>`;
}

// ações (data-act mfa-*), chamadas pelo navegacao.js
async function mfaAcao(act, ds) {
  const m = S.mfa || (S.mfa = {}); m.err = '';
  const passo = async (fn) => { m.ocupado = true; mfaRedesenha(); try { await fn(); } catch (e) { m.err = (e && e.amigavel && e.message) || 'Não foi possível concluir agora. Tente de novo.'; } m.ocupado = false; mfaRedesenha(); };
  if (act === 'mfa-ligar') return passo(async () => { m.novo = await Store.mfaInscrever(); setTimeout(() => document.getElementById('mfa-cod')?.focus({ preventScroll: true }), 80); });
  if (act === 'mfa-cancelar') { m.novo = null; m.desligar = false; return mfaRedesenha(); }
  if (act === 'mfa-copiar') { try { await navigator.clipboard.writeText(m.novo.segredo); toast('Chave copiada. Cole no app autenticador.'); } catch (e) { toast('Não deu para copiar. Digite a chave no app.'); } return; }
  if (act === 'mfa-confirmar') {
    const cod = String(document.getElementById('mfa-cod')?.value || '').replace(/\D/g, '');
    if (cod.length !== 6) { m.err = 'Digite os 6 números que o app autenticador mostra.'; return mfaRedesenha(); }
    return passo(async () => { await Store.mfaVerificar(m.novo.fator, cod); m.novo = null; Object.assign(m, await Store.mfaEstado()); toast('Verificação em duas etapas ligada.'); try { if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* */ } });
  }
  if (act === 'mfa-desligar') {
    if (!ds.ok) { m.desligar = true; return mfaRedesenha(); }
    return passo(async () => { await Store.mfaRemover(m.fator); m.desligar = false; Object.assign(m, await Store.mfaEstado()); toast('Verificação em duas etapas desligada.'); });
  }
  if (act === 'mfa-sair') { S.mfaUser = null; S.mfaFator = null; try { await Store.signOut(); } catch (e) { /* ignora */ } resetSession(); S.screen = 'auth'; S.authMode = 'login'; render(); }
}
