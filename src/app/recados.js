/* Recados da Assessoria: ninguém fica sem resposta. O consultor vê em Clientes quem escreveu e ainda espera (E.semResposta, testado), responde ali mesmo
   e é avisado quando chega um recado; o cliente é avisado quando ele responde. Uma consulta leve ao entrar, ao voltar para o app e a cada RCD_MIN.
   shortcut: consulta por tempo; se a base crescer, trocar por Realtime do Supabase. */
const RCD_MIN = 2 * 60e3; let RCD_EM = 0, RCD_DE = '';
const rcdVi = (id) => { try { const L = JSON.parse(localStorage.getItem('fp:rcd') || '[]'); if (L.includes(id)) return true; localStorage.setItem('fp:rcd', JSON.stringify(L.concat(id).slice(-60))); } catch (e) { return true; } return false; };
const rcdNome = (id) => { const c = (S.clients || []).find((x) => x.id === id); return ((c && (c.nome || c.email)) || 'Cliente').trim(); };
function rcdAvisa(id, titulo, texto, ir) { // uma vez por mensagem, neste aparelho
  if (document.hidden || rcdVi(id)) return; const pd = E.lerPedido(texto); if (pd) texto = `Pedido: ${pd.assunto}`; const t = texto.length > 90 ? texto.slice(0, 88).trim() + '…' : texto;
  if (modoBasico()) chegaAviso({ id, peso: 2, titulo, texto: t, cena: 'recado', ir }); else toast(`${titulo}: ${t}`);
}
async function rcdRonda(ja) {
  const eu = S.user && S.user.id; if (!eu || S.screen !== 'app' || Store.mode !== 'cloud' || document.hidden || (!ja && RCD_DE === eu && Date.now() - RCD_EM < RCD_MIN)) return; RCD_DE = eu; RCD_EM = Date.now();
  try {
    if (S.isAdmin) { if (!Store.recados) return; const L = E.semResposta(await Store.recados()); if (!S.user || S.user.id !== eu) return; S.rcd = L; rcdPinta(); L.filter((x) => Date.now() - Date.parse(x.fim) < 864e5).slice(-1).forEach((x) => rcdAvisa(x.msg, `${rcdNome(x.id).split(' ')[0]} escreveu`, x.texto, () => rcdAbre(x.id))); return; }
    if (!temRecurso('carteira_recomendada')) return; const L = await Store.listMensagens(eu); if (!L || !S.user || S.user.id !== eu) return; S.assMsgs = L; S.assOk = true; S.assCarr = true;
    const u = L.filter((m) => m.de === 'assessor').pop(); if (u && Date.parse(u.criado_em) > assVisto() && !document.querySelector('.asn, .asn-ch')) rcdAvisa(u.id, `${primeiroNome()} ${L.some((m) => m.de === 'cliente') ? 'respondeu' : 'escreveu'}`, u.texto || 'Mandou um arquivo para você.', () => basAbrir('ass-chat'));
  } catch (e) { /* sem internet: a próxima ronda tenta de novo */ }
}
const rcdAbre = (id) => Promise.resolve(abrirCliente(id)).then(() => { const t = document.getElementById('cli-msg'); if (t) { t.scrollIntoView({ block: 'center' }); t.focus({ preventScroll: true }); } });
const rcdLinha = (t) => { const p = E.lerPedido(t); return p ? `<em><i>Pedido</i>${esc(p.assunto)}</em>` : `<em>${esc(t || 'Mensagem')}</em>`; }; // pedido de análise (assessoria.js): o assunto à vista e o texto, com o dado, ao abrir
const rcdHtml = () => `<section class="card rcd"><header><h3>Esperando você<small>${S.rcd.length}</small></h3></header>${S.rcd.slice(0, 12).map((x) => { const c = (S.clients || []).find((y) => y.id === x.id); return `<details name="rcd" data-rcd="${esc(x.id)}"><summary>${avatarHtml(Object.assign({ nome: rcdNome(x.id) }, (c && c.dados) || {}), 'sm')}<span><b>${esc(rcdNome(x.id))}</b>${rcdLinha(x.texto)}</span><time>${esc(assQuando(x.desde))}</time></summary>${E.lerPedido(x.texto) ? `<p class="rcd-p">${esc(E.lerPedido(x.texto).texto)}</p>` : ''}<form><textarea rows="2" maxlength="4000" placeholder="Responder ${esc(rcdNome(x.id).split(' ')[0])}…" aria-label="Resposta para ${esc(rcdNome(x.id))}"></textarea><div><button type="button" class="btn sm" data-rcd-v="abrir">Ver o cliente</button><button type="submit" class="btn primary sm">Enviar</button></div></form></details>`; }).join('')}</section>`;
function rcdPinta() { // a caixa em Clientes e o número ao lado do item do menu
  const n = (S.rcd || []).length; document.querySelectorAll('[data-act="nav"][data-view="clientes"]').forEach((b) => { let i = b.querySelector('.rcd-n'); if (!n) { if (i) i.remove(); return; } if (!i) { i = document.createElement('i'); i.className = 'rcd-n'; b.append(i); } i.textContent = n; });
  const pai = document.querySelector('#view .sx-cli'); if (!pai) return; const ja = pai.querySelector('.rcd'); if (ja && ja.contains(document.activeElement)) return; /* escrevendo: não refaz por baixo */ if (ja) ja.remove(); if (n && !S.clientsQ) { const d = document.createElement('div'); d.innerHTML = rcdHtml(); pai.prepend(d.firstElementChild); }
}
function rcdSync() { if (S.isAdmin && S.rcd) rcdPinta(); rcdRonda(); } // fim do render()
document.addEventListener('visibilitychange', () => { if (!document.hidden && typeof S !== 'undefined') rcdRonda(); }); setInterval(() => rcdRonda(), RCD_MIN);
document.addEventListener('click', (e) => { const b = e.target.closest('[data-rcd-v="abrir"]'); if (b) rcdAbre(b.closest('[data-rcd]').dataset.rcd); });
document.addEventListener('submit', async (e) => {
  const d = e.target.closest('[data-rcd]'); if (!d) return; e.preventDefault(); e.stopPropagation(); const t = d.querySelector('textarea'), x = t.value.trim(), b = d.querySelector('[type="submit"]'); if (!x) return t.focus(); b.disabled = true;
  try { await Store.enviarMensagem(d.dataset.rcd, { texto: x }, 'assessor'); S.rcd = S.rcd.filter((y) => y.id !== d.dataset.rcd); t.blur(); basSom('ok'); toast(`Resposta enviada para ${rcdNome(d.dataset.rcd).split(' ')[0]}.`); rcdPinta(); }
  catch (er) { b.disabled = false; toast(er && er.message ? er.message : 'Não foi possível enviar. O texto continua aqui.'); }
}, true);
