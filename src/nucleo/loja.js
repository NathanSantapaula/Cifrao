/* Compra dentro do app (App Store e Google Play), pelo RevenueCat.
   Só age no app das lojas (Capacitor). No site nada muda: segue o link de pagamento e o comprovante.
   Quem libera o plano de verdade é o servidor (supabase/functions/loja), avisado pelo RevenueCat;
   aqui o plano aparece na hora só para a tela não esperar o aviso. */
'use strict';
const lojaPlugin = () => (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.Purchases) || null;
const naLoja = () => !!lojaPlugin();
let lojaUid = null; let lojaPacotes = {}; let lojaPacotesAno = {}; let lojaPacotesOferta = {}; let lojaPacotesFam = {}; // Ano = produto com "anual" no id; plano -> pacote do RevenueCat (preço da loja em product.priceString); Fam = preço de família
// plano de família (1/3 do preço, só para quem entrou por convite): produto e direito próprios na loja (direito familia_<plano>)
const lojaProdFam = () => ((CFG.loja || {}).produtosFamilia || { investidor: 'cifrao_familia_investidor', completo: 'cifrao_familia_assessoria' });
const lojaPlanoFam = (id) => { const pr = lojaProdFam(); return Object.keys(pr).find((k) => String(id || '').startsWith(pr[k])) || null; };
const lojaPlanoDoProduto = (id) => { const pr = (CFG.loja && CFG.loja.produtos) || {}; return Object.keys(pr).find((k) => String(id || '').startsWith(pr[k])) || null; };
async function lojaIniciar() {
  const P = lojaPlugin(); const uid = S.user && S.user.id; if (!P || !uid) return null;
  if (!lojaUid) { const os = window.Capacitor.getPlatform(); await P.configure({ apiKey: (CFG.loja || {})[os === 'ios' ? 'chaveIos' : 'chaveAndroid'], appUserID: uid }); }
  else if (lojaUid !== uid) await P.logIn({ appUserID: uid });
  lojaUid = uid; return P;
}
async function lojaCarregar() {
  try {
    const P = await lojaIniciar(); if (!P) return;
    const o = await P.getOfferings(); const pk = (o && o.current && o.current.availablePackages) || [];
    lojaPacotes = {}; lojaPacotesAno = {}; lojaPacotesOferta = {}; lojaPacotesFam = {}; const todos = pk.concat(((o && o.all && o.all.familia) || {}).availablePackages || []);
    todos.forEach((p) => { const id = p.product && p.product.identifier; const f = lojaPlanoFam(id); if (f) lojaPacotesFam[f] = p; else { const pl = lojaPlanoDoProduto(id); if (pl) (/oferta/.test(id) ? lojaPacotesOferta : /anual/.test(id) ? lojaPacotesAno : lojaPacotes)[pl] = p; } });
    if (S.screen === 'checkout') render();
  } catch (e) { console.warn('loja', e); }
}
// plano mais alto entre os direitos ativos (ids dos direitos no RevenueCat = ids dos planos: organizacao, investidor, completo)
function lojaAplicar(info) {
  const ativos = Object.keys((info && info.entitlements && info.entitlements.active) || {}).map((k) => k.replace(/^familia_/, '')).filter((k) => PLANOS[k]);
  if (!ativos.length) return false;
  const pl = ativos.sort((a, b) => PLANOS[b].rank - PLANOS[a].rank)[0];
  if (PLANOS[pl].rank > PLANOS[planoAtual()].rank) S.assinatura = { plano: pl, status: 'ativo' };
  return true;
}
async function lojaComprar(plano, tipo) { // tipo: '1' = anual, 'oferta' = 1º mês mais barato
  const pk = (tipo === 'oferta' ? lojaPacotesOferta : tipo === '1' ? lojaPacotesAno : lojaPacotes)[plano]; if (!pk) { toast('Plano indisponível na loja agora. Tente de novo em instantes.'); return lojaCarregar(); }
  try {
    const antes = planoAtual(); const P = await lojaIniciar(); const r = await P.purchasePackage({ aPackage: pk });
    if (lojaAplicar(r && r.customerInfo)) { render(); novidadesAbrir(E.planoNorm(S.assinatura.plano), window.Capacitor && window.Capacitor.getPlatform(), antes); }
  } catch (e) { if (!(e && (e.userCancelled || String(e.code) === '1'))) toast('A compra não foi concluída. Nada foi cobrado.'); }
}
// assinatura de família: produto próprio; o servidor só libera se a pessoa estiver numa família (migration 013)
async function lojaComprarFamilia(plano) {
  const pk = lojaPacotesFam[plano]; if (!pk) { toast('O plano de família ainda não está na loja. Tente de novo em instantes.'); return lojaCarregar(); }
  try { const P = await lojaIniciar(); const r = await P.purchasePackage({ aPackage: pk }); if (lojaAplicar(r && r.customerInfo)) { toast('Plano de família ativo. Bem-vindo à família!'); render(); } }
  catch (e) { if (!(e && (e.userCancelled || String(e.code) === '1'))) toast('A compra não foi concluída. Nada foi cobrado.'); }
}
async function lojaRestaurar() {
  try { const P = await lojaIniciar(); const r = await P.restorePurchases(); toast(lojaAplicar(r && r.customerInfo) ? 'Compras restauradas.' : 'Nenhuma assinatura encontrada nesta conta da loja.'); render(); }
  catch (e) { toast('Não deu para restaurar agora. Tente de novo.'); }
}
