/* Núcleo: estado, sessão, salvamento, anos e jornada do cliente. */
'use strict';
const E = window.FPEngine;
const CFG = window.FP_CONFIG;
const { MES, MES_LONGO } = E;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10));
const clone = (o) => JSON.parse(JSON.stringify(o));
const z12 = () => new Array(12).fill(0);
const NOW = new Date(); const NOW_M = NOW.getMonth(); const NOW_Y = NOW.getFullYear();
/* conta quantos aparelhos chegam a cada tela até a compra, sem dizer quem (migration 020; ordem em E.FUNIL). Cada tela conta uma vez por aparelho, e só a de quem passou pela tela inicial */
function funil(k) {
  if (Store.mode !== 'cloud' || S.isAdmin || !contagemOk() || /^(localhost|127\.)/.test(location.hostname) && location.port) return; // com porta é o computador de quem desenvolve; o app das lojas é localhost sem porta
  try { const v = JSON.parse(localStorage.getItem('fp:funil') || '{}'); if (v[k] || (k !== 'inicio' && !v.inicio)) return; v[k] = 1; localStorage.setItem('fp:funil', JSON.stringify(v)); Store.funilConta(k); } catch (e) { /* sem armazenamento contaria a mesma pessoa várias vezes: não conta */ }
}
const primeiroNome = () => (CFG.consultorCurto || CFG.consultor.split(' ')[0]);

const ABAS = [
  ['geral', 'Visão geral', 'Boas-vindas, patrimônio e estatísticas do seu planejamento.'],
  ['rendas', 'Entradas', 'Suas fontes de renda, em categorias que você define.'],
  ['despesas', 'Gastos', 'Orçamento, análises e todos os lançamentos do mês ou do ano.'],
  ['inv', 'Investimentos', 'Quanto você aplica em cada ativo.'],
  ['pro', 'Proventos', 'Dividendos e rendimentos recebidos.'],
  ['cart', 'Carteira', 'Alocação-alvo e onde investir a cada aporte.'],
  ['relatorio', 'Relatório', 'Resumo para imprimir ou levar à reunião com o assessor.'],
];
const ABA_KEYS = ABAS.map((a) => a[0]);

const privadoSalvo = () => { try { return localStorage.getItem('fp:privado') === '1'; } catch (e) { return false; } };
const S = {
  privado: privadoSalvo(),
  screen: 'boot', view: 'geral', authMode: 'login', authMsg: '', authErr: '', fatal: '',
  user: null, profile: null, assinatura: { plano: 'gratis', status: 'ativo' }, isAdmin: false,
  plans: {}, year: null, plan: null, C: null, mes: NOW_M, modo: 'mes', fechadas: {},
  closed: { inv: new Set(), pro: new Set() }, filter: { inv: '', pro: '' }, planilha: { inv: false, pro: false, rendas: false }, adminPage: 'inicio',
  ob: null, adminOpen: false, notifOpen: false, notifFiltro: 'todas', notifs: [], notifVistos: null, cart: { mes: null, aporte: null }, imp: { state: 'idle', mode: 'merge' }, clients: null, clientsQ: '',
  mesesAbertos: new Set(), ing: null, checkoutPlano: 'completo', recomendacao: null, visao: null,
  save: 'idle', stale: false, needsRender: false, pendingFocus: null, lastKey: null, yearOpen: false, maisOpen: false,
};
const SV = { plan: { dirty: false, saving: false, timer: null, failed: false }, profile: { dirty: false, saving: false, timer: null, failed: false } };
let RI = 0; let FIRST_ED = true;

/* ---------- normalização dos dados ---------- */
const f12 = (a, fill) => { a = Array.isArray(a) ? a.slice(0, 12) : []; while (a.length < 12) a.push(fill); return a.map((x) => (x == null && fill === null ? null : +x || 0)); };
function hydratePlan(raw) {
  const p = E.migratePlan(clone(raw), uid);
  p.year = +p.year;
  p.settings = Object.assign({ metaAporte: 0, metaInvAno: 0, orcPadrao: 0 }, p.settings || {});
  if (p.settings.patrimonioInicial === '' || p.settings.patrimonioInicial === undefined) p.settings.patrimonioInicial = null; // vazio = automático
  delete p.settings.patrimonioInicialAno;
  p.rendaCats = Array.isArray(p.rendaCats) ? p.rendaCats : E.CATS_RENDA();
  p.catsDesp = Array.isArray(p.catsDesp) ? p.catsDesp : E.CATS_DESP();
  p.rendas = (p.rendas || []).map((r) => Object.assign({ fonte: '' }, r, { id: r.id || uid(), valores: f12(r.valores, 0) }));
  p.despesas = (p.despesas || []).map((d) => Object.assign({ sub: '' }, d, { id: d.id || uid(), valores: f12(d.valores, 0) }));
  p.lancamentos = (Array.isArray(p.lancamentos) ? p.lancamentos : []).map((l) => Object.assign({ sub: '', area: 'Outros' }, l, { id: l.id || uid(), valor: +l.valor || 0 })).filter((l) => /^\d{4}-\d{2}-\d{2}/.test(l.data));
  p.ingestao = Object.assign({ chaves: {}, arquivos: [] }, p.ingestao || {});
  p.metasAporte = Array.isArray(p.metasAporte) ? p.metasAporte.slice(0, 12).concat(new Array(12).fill(null)).slice(0, 12).map((x) => (x == null ? null : +x)) : new Array(12).fill(null); // meta de aporte de cada mês (vazio = a padrão)
  p.orcamento = Array.isArray(p.orcamento) ? p.orcamento.slice(0, 12).concat(new Array(12).fill(null)).slice(0, 12).map((x) => (x == null ? null : +x)) : new Array(12).fill(null);
  p.ativos = (p.ativos || []).map((a) => Object.assign({}, a, { id: a.id || uid(), grupo: a.grupo || null, subgrupo: a.subgrupo || null, ap: f12(a.ap, 0), pr: f12(a.pr, 0) }));
  p.updatedAt = p.updatedAt || 0;
  return p;
}
// tela de abertura "Seu universo financeiro" (abertura.js): ligada, frequência e camadas que aparecem
const ABERTURA_PADRAO = { ligada: true, quando: 'sessao', valores: 'olho', globo: 'auto', estilo: 'mapa', titulo: true, vivo: true, classes: true, aportes: true, dividendos: true, info: true };
function hydrateProfile(p) {
  p = Object.assign({}, p);
  let abas = Array.isArray(p.abas) ? p.abas.filter((k) => ABA_KEYS.includes(k)) : ABA_KEYS.slice();
  if (!abas.includes('geral')) abas.unshift('geral');
  p.abas = abas;
  p.instituicoes = Array.isArray(p.instituicoes) ? p.instituicoes.filter((x) => typeof x === 'string').slice(0, 30) : [];
  p.instEstilo = ['cor', 'escuro', 'tingido'].includes(p.instEstilo) ? p.instEstilo : 'auto';
  p.carteira = Array.isArray(p.carteira) ? p.carteira.map((e) => ({ k: String(e.k), alvo: +e.alvo || 0, valor: e.valor == null ? null : +e.valor, preco: e.preco == null ? null : +e.preco })) : [];
  p.nome = p.nome || ''; p.email = p.email || ''; p.whatsapp = p.whatsapp || '';
  ['apelido', 'profissao', 'cidade'].forEach((k) => { p[k] = typeof p[k] === 'string' ? p[k].slice(0, 80) : ''; });
  const av = p.avatar; p.avatar = av && av.tipo === 'foto' && /^data:image\/(webp|jpeg|png);base64,/.test(av.data || '') && av.data.length < 400000 ? { tipo: 'foto', data: av.data } : av && av.tipo === 'preset' && typeof av.id === 'string' ? { tipo: 'preset', id: av.id.slice(0, 60) } : null;
  p.patrimonioInicial = +p.patrimonioInicial || 0; p.patrimonioAno = Number.isInteger(+p.patrimonioAno) && +p.patrimonioAno >= 1990 && p.patrimonioAno !== null && p.patrimonioAno !== '' ? +p.patrimonioAno : null; p.rendaMensal = +p.rendaMensal || 0;
  p.anoRef = (p.anoRef | 0) || NOW_Y; p.onboarded = !!p.onboarded; p.retornoAnual = p.retornoAnual != null ? +p.retornoAnual : 10;
  p.interface = 'completo'; // no computador é sempre o painel completo; o celular abre o App pelo aparelho e o plano sem SaaS, por E.interfaceDe (o seletor App/SaaS saiu)
  p.planoSolicitado = ['organizacao', 'investidor', 'completo'].includes(p.planoSolicitado) ? p.planoSolicitado : null;
  p.prefs = Object.assign({ tema: 'auto', voz: 'consultivo' }, p.prefs || {});
  const ab = p.abertura && typeof p.abertura === 'object' ? p.abertura : {}; p.abertura = {};
  Object.keys(ABERTURA_PADRAO).forEach((k) => { p.abertura[k] = k === 'quando' ? (ab.quando === 'dia' ? 'dia' : 'sessao') : k === 'valores' ? (['mostrar', 'ocultar'].includes(ab.valores) ? ab.valores : 'olho') : k === 'globo' ? (ab.globo === 'simples' ? 'simples' : 'auto') : k === 'estilo' ? (ab.estilo === 'classico' ? 'classico' : 'mapa') : ab[k] == null ? ABERTURA_PADRAO[k] : !!ab[k]; });
  if (p.prefs.tema === 'midnight') p.prefs.tema = 'oled'; // Midnight Blue saiu: quem usava fica no escuro
  if (p.prefs.manual === 'midnight') p.prefs.manual = 'oled';
  if (!TEMAS[p.prefs.tema]) p.prefs.tema = 'auto'; if (!VOZES[p.prefs.voz]) p.prefs.voz = 'consultivo';
  p.regras = Array.isArray(p.regras) ? p.regras.slice(0, 300) : [];
  if (!p.moeda || !(+p.moeda.taxa > 0) || !(+p.moeda.f > 0) || !moOk(p.moeda.c)) delete p.moeda;
  p.objetivos = E.normObjetivos(p, uid); // lista de objetivos (perfis antigos com um objetivo só são convertidos)
  p.objetivoFoco = typeof p.objetivoFoco === 'string' && p.objetivos.some((g) => g.id === p.objetivoFoco) ? p.objetivoFoco : (p.objetivos[0] ? p.objetivos[0].id : null);
  const nt = p.notif && typeof p.notif === 'object' ? p.notif : {}; const mapa = (o) => { const r = {}; if (o && typeof o === 'object') Object.keys(o).slice(0, 400).forEach((k) => { if (k.length <= 120 && typeof o[k] === 'string') r[k] = o[k].slice(0, 10); }); return r; };
  p.notif = { lidas: mapa(nt.lidas), ocultas: mapa(nt.ocultas) }; // central de notificações: o que foi lido ou dispensado
  p.cortes = mapa(p.cortes); // cobranças marcadas para cancelar: chave do estabelecimento e o mês da marca (E.cobrancas)
  return p;
}
function blankPlan(year, base) {
  const p = { v: 2, year, updatedAt: Date.now(), settings: { metaAporte: 0, metaInvAno: 0, orcPadrao: 0, patrimonioInicial: null }, rendaCats: E.CATS_RENDA(), rendas: [], catsDesp: E.CATS_DESP(), despesas: [], lancamentos: [], ingestao: { chaves: {}, arquivos: [] }, orcamento: new Array(12).fill(null), metasAporte: new Array(12).fill(null), ativos: [] };
  const mo = base ? base.moeda : (S.profile || {}).moeda; if (mo) p.moeda = clone(mo); // o ano novo nasce na mesma moeda
  if (base) {
    p.settings = Object.assign({}, base.settings, { metaInvAno: 0, patrimonioInicial: null });
    p.rendaCats = clone(base.rendaCats); p.catsDesp = clone(base.catsDesp);
    p.rendas = base.rendas.map((r) => Object.assign({}, r, { id: uid(), valores: z12() }));
    p.despesas = base.despesas.filter((d) => !d.parcel).map((d) => Object.assign({}, d, { id: uid(), valores: z12() }));
    p.ativos = base.ativos.map((a) => Object.assign({}, a, { id: uid(), ap: z12(), pr: z12() }));
  }
  return p;
}
const defaultMes = (y) => (y === NOW_Y ? NOW_M : 0);

/* ---------- contexto de cálculo (parcelas herdadas, patrimônio acumulado) ---------- */
function planCtx(ano) {
  const ref = ano == null ? S.year : ano; const p = S.profile || {};
  return E.ctxAno(S.plans, ref, S.pesFiltro ? 0 : p.patrimonioInicial || 0, p.patrimonioAno); // com filtro de pessoa, o patrimônio de partida (da família) não entra
}

/* ---------- salvamento (com antecipação para não perder o que foi digitado) ---------- */
const anyBusy = () => SV.plan.dirty || SV.plan.saving || SV.profile.dirty || SV.profile.saving;
function statusText() {
  switch (S.save) {
    case 'pending': return 'Alterações pendentes';
    case 'saving': return 'Salvando…';
    case 'saved': return Store.mode === 'cloud' ? 'Salvo na nuvem' : 'Salvo neste navegador';
    case 'error': return 'Falha ao salvar. Tentando de novo…';
    default: return '';
  }
}
function setStatus(s) { S.save = s; $$('.save').forEach((el) => { el.dataset.s = s; el.textContent = statusText(); }); }
function touch(kind) {
  kind = kind || 'plan'; const o = kind === 'plan' ? S.plan : S.profile; if (!o || !S.user) return; // sem conta (diagnóstico antes do cadastro) não há onde salvar
  o.updatedAt = Date.now(); SV[kind].dirty = true; setStatus('pending');
  clearTimeout(SV[kind].timer); SV[kind].timer = setTimeout(() => flush(kind), 700);
}
async function flush(kind, alvo) {
  if (!kind) { await Promise.all([flush('plan'), flush('profile')]); return; } // em paralelo: na saída da página não dá tempo de esperar um pelo outro
  const sv = SV[kind]; clearTimeout(sv.timer); const obj = alvo || (kind === 'plan' ? S.plan : S.profile);
  if (!sv.dirty || !obj || !S.user) return;
  if (sv.saving) { await sv.fim; if (sv.dirty) await flush(kind, obj); return; } // gravação em curso: espera e grava ESTE ano (quem trocava de ano ou saía no meio perdia a última mudança)
  let acabou; sv.fim = new Promise((ok) => { acabou = ok; });
  sv.saving = true; sv.dirty = false; sv.failed = false; setStatus('saving');
  const snap = clone(obj);
  try {
    if (kind === 'plan') planoJuntado(snap, await Store.savePlan(snap.year, snap, S.user)); else perfilJuntado(snap, await Store.saveProfile(snap, S.user));
    if (kind === 'plan' && obj !== S.plan && S.plan) sv.dirty = true; // gravou o ano anterior: o que está na tela também pode ter mudado
  } catch (e) { sv.failed = true; sv.dirty = true; setStatus('error'); sv.timer = setTimeout(() => flush(kind, obj), 5000); srdDesconfia(); }
  finally { sv.saving = false; acabou(); if (!anyBusy()) setStatus('saved'); if (!sv.failed && sv.dirty) sv.timer = setTimeout(() => flush(kind), 250); }
}

/* ---------- sessão ---------- */
async function boot() {
  try {
    if (Store.mode === 'cloud' && navigator.onLine === false && !(await srdRede())) throw new Error('sem internet');
    let user = await Store.init(); if (user && contaPresa(user.id)) user = null; // saiu com a conta guardada: só volta pela trava (contaGuarda)
    if (!boot.ouve) { boot.ouve = true; Store.onAuth(onAuthEvent); } // boot roda de novo quando a internet volta (sem-rede.js)
    if (user) await entrarSeguro(user); else S.screen = 'landing';
  } catch (e) { console.error(e); S.screen = 'erro'; S.fatal = 'Não foi possível conectar ao servidor. Verifique sua internet e a configuração do Supabase em src/nucleo/config.js.'; S.semRede = !(await srdRede()); }
  render(); if (S.screen === 'erro' && S.semRede) srdAbre();
}
// conta com verificação em duas etapas: antes de carregar qualquer dado, pede o código do app autenticador (tela 'mfa' do login)
async function entrarSeguro(user) {
  let st = null; try { st = await Store.mfaEstado(); } catch (e) { /* sem resposta: segue; o banco ainda exige o código */ }
  if (st && st.pendente) { S.mfaUser = user; S.mfaFator = st.fator; S.screen = 'auth'; S.authMode = 'mfa'; S.authErr = ''; return false; }
  await entrar(user); return true;
}
async function entrar(user) {
  const d = await Store.loadAll(user);
  S.user = user; S.assinatura = d.assinatura || { plano: 'gratis', status: 'ativo' }; S.isAdmin = !!d.isAdmin; S.recomendacao = d.recomendacao || null; S.visao = null;
  S.plans = {}; Object.keys(d.planos || {}).forEach((y) => { S.plans[y] = hydratePlan(d.planos[y]); });
  if (d.perfil) S.profile = hydrateProfile(d.perfil);
  else {
    S.profile = hydrateProfile({ nome: user.nome, email: user.email, whatsapp: user.whatsapp, consentimento: { versao: POLITICA_VERSAO, em: new Date().toISOString() }, politicaVista: POLITICA_VERSAO, criadoEm: new Date().toISOString() });
    try { const pl = localStorage.getItem('fp:plano'); if (precoPlano(pl) > 0) { S.profile.planoSolicitado = pl; localStorage.removeItem('fp:plano'); } } catch (e) { /* ignora */ }
    touch('profile');
  }
  // ano em que o patrimônio do diagnóstico foi informado; contas antigas usam o primeiro ano que já tinham (o cálculo não muda)
  if (S.profile.patrimonioAno == null && Object.keys(S.plans).length) { S.profile.patrimonioAno = Math.min(...Object.keys(S.plans).map(Number)); touch('profile'); }
  if (Store.baseLida) Store.baseLida(d.perfil ? S.profile : null, S.plans);
  aplicarTema(S.profile.prefs.tema, false);
  // política de privacidade nova: avisa uma vez, com um atalho para ler (a versão vista fica no perfil)
  if (S.profile.politicaVista !== POLITICA_VERSAO) { S.profile.politicaVista = POLITICA_VERSAO; touch('profile'); setTimeout(() => (modoBasico() && typeof chegaAviso === 'function' ? chegaAviso({ titulo: 'Política de privacidade atualizada', cena: 'politica', texto: 'Toque para ler o que mudou.', grupo: 'lembrete', ir: () => basAbrir('privacidade') }) : toastAcao('A política de privacidade foi atualizada.', 'Ler', openTerms)), 1500); }
  // virou o ano: abre o novo sozinho a partir do último (sem ele, em janeiro o app recusava os gastos com a data de hoje)
  const antes = Object.keys(S.plans).map(Number).filter((y) => y < NOW_Y); const abriu = S.profile.onboarded && !S.plans[NOW_Y] && antes.length;
  if (abriu) S.plans[NOW_Y] = viraAno(NOW_Y, S.plans[Math.max(...antes)]);
  S.year = pickYear(); S.plan = S.plans[S.year] || null; S.mes = defaultMes(S.year); if (abriu) touch('plan');
  S.view = 'geral'; S.clients = null; S.mesesAbertos = new Set([defaultMes(S.year)]);
  if (typeof travaEntrou === 'function') travaEntrou();
  try { localStorage.removeItem('fp:conta'); } catch (e) { /* sem armazenamento */ } // está dentro: a conta só é guardada de novo ao sair
  S.screen = S.profile.onboarded ? 'app' : 'onboarding'; if (S.screen === 'onboarding') { initOb(); }
  if (/[?&]assinatura=(ok|pendente)/.test(location.search)) setTimeout(pgVolta, 300); // voltou do Mercado Pago (pendente = Pix ou boleto ainda não compensou)
  else if (/[?&]assinatura=falhou/.test(location.search)) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* ignora */ } setTimeout(() => toast('O pagamento não foi concluído. Nada foi cobrado.'), 600); }
  if (S.profile.exclusao) setTimeout(() => { if (typeof basExclusaoPendente === 'function') basExclusaoPendente(); }, 900); // conta marcada para exclusão (30 dias)
  // cadastro que pediu a Assessoria e precisou confirmar o e-mail: no primeiro acesso, segue direto para o pagamento
  try { if (localStorage.getItem('fp:pagar')) { localStorage.removeItem('fp:pagar'); if (S.profile.planoSolicitado && !S.isAdmin) { S.checkoutPlano = S.profile.planoSolicitado; S.screen = 'checkout'; } } } catch (e) { /* ignora */ }
}
function pickYear() {
  const ref = S.profile && S.profile.anoRef; const ys = Object.keys(S.plans).map(Number).sort();
  if (S.plans[NOW_Y]) return NOW_Y; if (ref && S.plans[ref]) return ref; return ys.length ? ys[ys.length - 1] : (ref || NOW_Y); // abre sempre no ano de hoje (o gasto novo já vem com a data de hoje)
}
async function onAuthEvent(event, user) {
  if (event === 'SIGNED_IN' && user && !S.user && contaPresa(user.id)) return; // a sessão guardada acorda sozinha ao voltar para a aba: sem a trava, não entra
  if (event === 'SIGNED_OUT') { if (S.screen !== 'landing') { resetSession(); render(); } return; }
  if (event === 'PASSWORD_RECOVERY') { S.recoveryUser = user; S.screen = 'auth'; S.authMode = 'recovery'; S.authErr = ''; render(); return; }
  if (event === 'SIGNED_IN' && user && typeof BVM !== 'undefined' && BVM && !BVM.ensaio) { if (!BVM.ocupado) BVM.entra(user); return; } // a tela de entrar está aberta: ela mesma carrega a conta e segue (no app, a volta do Google chega aqui)
  if (event === 'SIGNED_IN' && user && (!S.user || S.user.id !== user.id) && S.authMode !== 'recovery' && S.authMode !== 'mfa') { try { await entrarSeguro(user); } catch (e) { S.authErr = 'Não foi possível carregar seus dados.'; } render(); }
}
function resetSession() {
  if (typeof travaSaiu === 'function') travaSaiu();
  clearTimeout(SV.plan.timer); clearTimeout(SV.profile.timer);
  SV.plan.dirty = SV.profile.dirty = false;
  Object.assign(S, { user: null, profile: null, plans: {}, plan: null, year: null, C: null, screen: 'landing', view: 'geral', adminOpen: false, authMode: 'login', authErr: '', authMsg: '', ob: null, clients: null, isAdmin: false, recomendacao: null, visao: null, ing: null, notifOpen: false, notifs: [], notifVistos: null, assinatura: { plano: 'gratis', status: 'ativo' } });
}
async function excluirConta() {
  await flush();
  for (const it of (S.profile && S.profile.pluggyItens) || []) await Store.pluggy({ acao: 'remover', itemId: it.id }).catch(() => {}); // LGPD: apaga também as conexões na Pluggy
  await Store.deleteAccount(S.user);
  try { Object.keys(localStorage).filter((k) => k.startsWith('fp:')).forEach((k) => localStorage.removeItem(k)); sessionStorage.clear(); } catch (e) { /* ignora */ }
  resetSession(); render(); toast('Sua conta e seus dados foram excluídos.');
}
async function sair(guarda) { await flush(); S.contaAberta = false; if (guarda && !S.user) guarda = false; const presa = guarda ? contaGuarda() : (contaEsquece(), false); if (!presa) try { await Store.signOut(); } catch (e) { /* ignora */ } resetSession(); render(); }
/* A conta guardada no aparelho (fp:conta), para voltar sem escrever tudo de novo. Com o bloqueio do app ligado ela fica `preso`: a sessão continua no aparelho e só abre
   pela trava (Face ID, código ou senha), a mesma proteção de quem não saiu. Sem o bloqueio, a sessão é encerrada de verdade e a volta pede a senha: só nome, e-mail e foto ficam. */
const contaLida = () => { try { const c = JSON.parse(localStorage.getItem('fp:conta') || 'null'); return c && c.id && c.email ? c : null; } catch (e) { return null; } };
const contaPresa = (id) => { const c = contaLida(); return !!(c && c.preso && c.id === id); };
const contaPoe = (c) => { try { localStorage.setItem('fp:conta', JSON.stringify(c)); return true; } catch (e) { return false; } };
function contaGuarda() {
  const p = S.profile || {}, c = { id: S.user.id, email: p.email || S.user.email, nome: p.nome || '', avatar: p.avatar || null, preso: typeof travaCfg === 'function' && travaCfg().modo !== 'off' }; if (!c.email) return false;
  return (contaPoe(c) || contaPoe(Object.assign(c, { avatar: null }))) && c.preso; // sem espaço para a foto, vai sem ela
}
function contaEsquece() { const c = contaLida(), id = (S.user && S.user.id) || (c && c.id); try { localStorage.removeItem('fp:conta'); if (id) localStorage.removeItem(`fp:trava:${id}`); } catch (e) { /* sem armazenamento */ } }
// vai entrar de outro jeito: a sessão guardada acaba, e a conta passa a pedir a senha
async function contaSolta() { const c = contaLida(); if (!c || !c.preso) return; try { await Store.signOut(); } finally { contaPoe(Object.assign(c, { preso: false })); } }

/* ---------- anos: abrir, criar, excluir (de qualquer tela) ---------- */
const anoValido = (y) => Number.isInteger(y) && y >= 1990 && y <= 2100;
async function switchYear(y) {
  await flush('plan'); S.year = y; S.plan = S.plans[y]; S.mes = defaultMes(y); S.yearOpen = false;
  S.profile.anoRef = y; touch('profile'); render();
}
// o ano novo a partir do anterior: mesma estrutura, e o que se repetia todo mês (E.seguiaMensal) continua
function viraAno(year, base) {
  const p = blankPlan(year, base); const segue = (de, para, so1) => para.forEach((x, k) => { x.valores = E.seguiaMensal(de[k].valores, so1(de[k])); });
  segue(base.rendas, p.rendas, E.rendaMensal); segue(base.despesas.filter((d) => !d.parcel), p.despesas, () => true); /* despesa prevista nasce como "todo mês" */ return p;
}
function createPlan(year, base) {
  flush('plan'); // o que ainda não foi gravado é do ano que está saindo da tela
  S.plans[year] = blankPlan(year, base); S.year = year; S.plan = S.plans[year]; S.mes = defaultMes(year); S.yearOpen = false;
  S.profile.anoRef = year; touch('profile'); touch('plan'); render();
}
function ensurePlan(year) {
  if (!S.plans[year]) { S.plans[year] = blankPlan(year, S.plan); S.plans[year].updatedAt = Date.now(); }
  return S.plans[year];
}
async function savePlanNow(year) { const p = S.plans[year]; if (!p) return; p.updatedAt = Date.now(); const snap = clone(p); planoJuntado(snap, await Store.savePlan(year, snap, S.user)); }
// outro aparelho salvou o mesmo ano: troca o plano da tela pelo juntado, mantendo o que foi editado aqui enquanto salvava (snap = o que foi enviado)
const trocaNoLugar = (o, novo) => { Object.keys(o).forEach((k) => { delete o[k]; }); Object.assign(o, novo); }; // no lugar: S.plan, S.profile e outras telas apontam para o mesmo objeto
function planoJuntado(snap, res) {
  if (!res || !res.juntou) return; const atual = S.plans[snap.year]; if (!atual) return;
  trocaNoLugar(atual, E.juntarPlano(snap, clone(atual), res.juntou).plano); mostraJuntado(res.conflitos);
}
function perfilJuntado(snap, res) {
  if (!res || !res.juntou || !S.profile) return; const tema = JSON.stringify(S.profile.prefs || {});
  trocaNoLugar(S.profile, hydrateProfile(E.juntarPlano(snap, clone(S.profile), res.juntou).plano));
  if (JSON.stringify(S.profile.prefs || {}) !== tema) aplicarTema(S.profile.prefs.tema, false); mostraJuntado(res.conflitos);
}
function mostraJuntado(conflitos) {
  const tit = conflitos ? 'Juntamos com o seu outro aparelho' : 'Atualizado do seu outro aparelho', sub = conflitos ? 'Onde os dois mudaram a mesma coisa, ficou a versão deste.' : '';
  // formulário aberto (modal do SaaS, folha do App): não redesenha nem avisa agora; o plano já foi trocado no lugar. Ao fechar, desenha e avisa
  const editando = () => (typeof isEditing === 'function' && isEditing()) || document.body.dataset.basFolha === '1' || !!document.querySelector('dialog[open]');
  const mostrar = () => { if (typeof render === 'function') render(); syncPilula(tit, sub); };
  if (!editando()) { mostrar(); return; }
  if (mostraJuntado.obs) mostraJuntado.obs.disconnect();
  const obs = mostraJuntado.obs = new MutationObserver(() => { if (editando()) return; obs.disconnect(); mostraJuntado.obs = null; setTimeout(mostrar, 250); });
  obs.observe(document.body, { attributes: true, childList: true, subtree: true, attributeFilter: ['data-bas-folha', 'open'] });
}
/* A mesma conta em dois lugares (celular e computador): de tempos em tempos e ao voltar para a tela, pergunta ao servidor se algo mudou
   e junta com o que está aberto aqui, sem recarregar. Quem está salvando não pergunta: a gravação já junta. */
const SINC_MS = 20000;
async function sincroniza() {
  if (sincroniza.em || Store.mode !== 'cloud' || !S.user || !S.profile || S.screen !== 'app' || document.hidden || navigator.onLine === false || anyBusy()) return;
  sincroniza.em = true; const dono = S.user.id;
  try {
    const n = await Store.novidades(S.user); if (!n || !S.user || S.user.id !== dono) return; let mudou = false, conf = 0;
    Object.keys(n.planos).forEach((y) => { const srv = hydratePlan(n.planos[y].dados); const aqui = S.plans[y]; mudou = true;
      if (!aqui) { S.plans[y] = srv; return; } const j = E.juntarPlano(n.planos[y].base, clone(aqui), srv); conf += j.conflitos; trocaNoLugar(aqui, j.plano); });
    n.sairam.forEach((y) => { if (!S.plans[y] || Object.keys(S.plans).length < 2) return; delete S.plans[y]; mudou = true; if (S.year === y) { S.year = pickYear(); S.plan = S.plans[S.year]; S.mes = defaultMes(S.year); } }); // o ano foi apagado no outro aparelho
    if (n.perfil) { const tema = JSON.stringify(S.profile.prefs || {}); const j = E.juntarPlano(n.perfil.base, clone(S.profile), hydrateProfile(n.perfil.dados)); conf += j.conflitos; trocaNoLugar(S.profile, hydrateProfile(j.plano)); mudou = true; if (JSON.stringify(S.profile.prefs || {}) !== tema) aplicarTema(S.profile.prefs.tema, false); }
    if (n.assinatura && (n.assinatura.plano !== S.assinatura.plano || n.assinatura.status !== S.assinatura.status)) { S.assinatura = n.assinatura; mudou = true; } // assinou no celular: o computador libera na hora
    if (n.recomendacao !== undefined && JSON.stringify(n.recomendacao || null) !== JSON.stringify(S.recomendacao || null)) { S.recomendacao = n.recomendacao || null; mudou = true; }
    if (!S.plan && S.plans[S.year]) S.plan = S.plans[S.year];
    if (mudou) { Store.baseLida(n.perfil ? hydrateProfile(clone(n.perfil.dados)) : null, Object.fromEntries(Object.keys(n.planos).map((y) => [y, hydratePlan(clone(n.planos[y].dados))]))); mostraJuntado(conf); }
  } catch (e) { /* sem rede ou servidor ocupado: tenta na próxima */ } finally { sincroniza.em = false; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) sincroniza(); });
['focus', 'online'].forEach((ev) => addEventListener(ev, () => sincroniza()));
setInterval(sincroniza, SINC_MS);
// pílula de vidro no topo, fora do #view (sobrevive ao render); some sozinha
function syncPilula(titulo, sub) {
  let el = document.getElementById('sync-pill');
  if (!el) { el = document.createElement('div'); el.id = 'sync-pill'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.append(el); }
  el.innerHTML = '<i aria-hidden="true"></i><span><b></b><small></small></span>'; el.querySelector('b').textContent = titulo; el.querySelector('small').textContent = sub || '';
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(syncPilula.t); syncPilula.t = setTimeout(() => el.classList.remove('on'), sub ? 5000 : 3200);
}
async function deletePlan(year) {
  if (Object.keys(S.plans).length <= 1) { toast('Mantenha ao menos um ano de planejamento.'); return; }
  try { await Store.deletePlan(year, S.user); } catch (e) { toast('Não foi possível excluir agora. Tente de novo.'); return; }
  delete S.plans[year];
  if (S.year === year) { S.year = pickYear(); S.plan = S.plans[S.year]; S.mes = defaultMes(S.year); S.profile.anoRef = S.year; touch('profile'); }
  render();
}

/* ---------- onboarding e diagnóstico ---------- */
// respostas no aparelho até o painel nascer: quem ainda não tem conta, recarregou a página ou foi confirmar o e-mail continua de onde parou.
// Vencem em 7 dias e só voltam para quem respondeu (de = id da conta; vazio = respondeu antes de criar uma)
const obGuarda = () => { try { if (S.ob && !(S.profile && S.profile.onboarded)) localStorage.setItem('fp:diag', JSON.stringify({ em: Date.now(), de: S.user ? S.user.id : '', ob: S.ob })); } catch (e) { /* sem espaço */ } };
const obGuardado = () => { try { const r = JSON.parse(localStorage.getItem('fp:diag')); return r && Date.now() - r.em < 6048e5 && (!r.de || (S.user && S.user.id === r.de)) ? r.ob : null; } catch (e) { return null; } };
function initOb() {
  const p = S.profile; const pl = S.plans[p.anoRef];
  S.ob = { step: 0, q: 0, nome: p.nome || '', anoRef: p.anoRef || NOW_Y, patrimonio: p.patrimonioInicial || '', renda: p.rendaMensal || '',
    resp: (p.perfilInvestidor && p.perfilInvestidor.respostas) || [], perfil: p.perfilInvestidor || null,
    objs: (p.objetivos || []).length ? p.objetivos.map((g) => ({ tipo: g.tipo, nome: g.nome, valor: g.valor || '', ano: g.ano || NOW_Y + 10 })) : [{ tipo: 'independencia', nome: '', valor: '', ano: NOW_Y + 20 }],
    metaAporte: (pl && pl.settings.metaAporte) || '', metaInvAno: (pl && pl.settings.metaInvAno) || '' };
  const r = !p.onboarded && obGuardado(); if (r) { Object.assign(S.ob, r); if (r.zap && r.zap !== '-' && !p.whatsapp) { p.whatsapp = r.zap; touch('profile'); } }
}
// grava o onboarding no perfil e no plano do ano. Quem chama desenha (render), salva (flush) e abre a oferta: onbFecha em onboarding.js
function finishOb() {
  const o = S.ob;
  Object.assign(S.profile, { nome: o.nome.trim(), whatsapp: o.fone || S.profile.whatsapp, pais: o.pais || S.profile.pais || '', anoRef: +o.anoRef, patrimonioInicial: +o.patrimonio || 0, patrimonioAno: +o.anoRef, rendaMensal: +o.renda || 0,
    objetivos: S.profile.objetivos || [], instituicoes: o.inst && o.inst.length ? o.inst.slice() : S.profile.instituicoes || [], focos: o.focos || [], trava: o.trava || '', gastosMes: +o.gastos || 0, compromisso: o.firmou || null,
    retornoAnual: ONB_RET, onboarded: true, tourPendente: true, bvPronto: basInterface() === 'basico' }); // conta nova: tour de boas-vindas na primeira entrada
  S.profile.objetivoFoco = S.profile.objetivos[0] ? S.profile.objetivos[0].id : null; objSalvar();
  if (!S.plans[o.anoRef]) createPlan(+o.anoRef, null); else { S.year = +o.anoRef; S.plan = S.plans[S.year]; S.mes = defaultMes(S.year); }
  S.plan.settings.metaAporte = +o.metaAporte || 0; S.plan.settings.metaInvAno = +o.metaInvAno || 0; if (+o.renda > +o.metaAporte && !S.plan.settings.orcPadrao) S.plan.settings.orcPadrao = Math.round(+o.renda - +o.metaAporte); touch('plan'); // o limite de gastos que a pessoa firmou
  if (+o.renda > 0 && !S.plan.rendas.length) { const v = z12(); for (let m = S.mes; m < 12; m++) v[m] = +o.renda; if (!S.plan.rendaCats.length) S.plan.rendaCats.push(...E.CATS_RENDA()); S.plan.rendas.push({ id: uid(), cat: S.plan.rendaCats[0].id, fonte: '', nome: 'Renda mensal', mensal: true, valores: v }); touch('plan'); } // o que ela contou já entra: o app não pergunta de novo
  try { localStorage.removeItem('fp:diag'); } catch (e) { /* ignora */ }
  S.ob = null; S.view = 'geral'; S.screen = 'app';
}

/* ---------- avisos ---------- */
let toastT = null;
// com um painel ou modal aberto (camada superior do navegador), o aviso precisa morar dentro dele para ficar visível e clicável
function toastHost() { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.id = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); } const dlg = [...document.querySelectorAll('dialog[open]')].pop(); const host = dlg || document.body; if (t.parentElement !== host) host.appendChild(t); return t; }
// ic (opcional): ícone SVG num selo à esquerda do texto, para avisos curtos de estado (ex.: olho oculto)
/* Notificação (com cena, no alto) é só o que o app tem para avisar: chegaAviso. Aqui fica a pílula discreta do que a pessoa não veria sozinha (erro, copiado, o que fazer).
   Confirmar o que já está à vista ("Meta salva.") não aparece: pedido do Nathan. */
const TOAST_OBVIO = /^(?!.*(senha|dados foram|per[íi]odo|hist[óo]rico|\sj[áa]\s|n[ãa]o |nenhum))[^.]{0,60}\b(salv|atualizad|trocad|exclu[íi]d|registrad|aplicad|criad|anotad|removid|marcad)[oa]s?\b[^.]{0,60}\.?$|^(Tema|Personalidade): /i;
function toast(msg, ic) { if (!ic && TOAST_OBVIO.test(msg)) return; const t = toastHost(); t.classList.remove('acao', 'ic', 'on'); t.textContent = msg; if (ic) { t.innerHTML = `<span class="toast-ic" aria-hidden="true">${ic}</span>`; const s = document.createElement('span'); s.textContent = msg; t.append(s); t.classList.add('ic'); void t.offsetWidth; } t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), document.documentElement.hasAttribute('data-tempo') ? 10000 : 3200); }
/* toast com uma ação (ex.: Desfazer). Fica 8 s e aceita clique. */
function toastAcao(msg, rotulo, fn) {
  const t = toastHost(); t.textContent = ''; const s = document.createElement('span'); s.textContent = msg;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'toast-btn'; b.textContent = rotulo;
  b.addEventListener('click', () => { clearTimeout(toastT); t.classList.remove('on', 'acao'); fn(); }, { once: true });
  t.append(s, b); t.classList.add('on', 'acao'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on', 'acao'), document.documentElement.hasAttribute('data-tempo') ? 25000 : 8000);
}
