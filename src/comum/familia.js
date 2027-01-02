/* Família: pessoas dentro da mesma conta (plano Assessoria, recurso `familia`).
   Dois jeitos (a tela Família explica): "Pessoas que você cuida" (você anota por elas; tudo na sua conta) e
   "Juntar contas" (cada um com o próprio login, por convite; fase 2).
   S.profile.familia = { ligada, membros: [{ id, nome, cor, avatar, papel }] }; o titular (id 'eu') é sempre o primeiro.
   Gastos, entradas e ativos podem ter `pessoa` (id; vazio = da casa) e, nos gastos, `dividido`.
   Filtro: S.pessoas (lista de ids, 'familia' = da casa; vazia = todos), escolhido no mesmo balão do período.
   O render() desenha com cópias filtradas (E.planoDaPessoa) e volta ao plano real depois (o que se grava). */
'use strict';
const FAM_CORES = ['#1c3cf0', '#FF6B2C', '#7C3AED', '#06B6D4', '#F5B700', '#E8457A', '#22A06B', '#64748B'];
const FAM_PAPEIS = [['conjuge', 'Cônjuge'], ['filho', 'Filho ou filha'], ['pais', 'Pai ou mãe'], ['outro', 'Outra pessoa']];
const FAM_CASA = { id: 'familia', nome: 'Casa', cor: '#64748B' }; // o que é de todos (sem dono)
function famDados() {
  const p = S.profile || {}; if (!p.familia || typeof p.familia !== 'object') p.familia = { ligada: false, membros: [] };
  const f = p.familia; if (!Array.isArray(f.membros)) f.membros = [];
  if (!f.membros.length || f.membros[0].id !== 'eu') { f.membros = f.membros.filter((m) => m.id !== 'eu'); f.membros.unshift({ id: 'eu', nome: '', cor: FAM_CORES[0], papel: 'titular' }); }
  return f;
}
// o titular usa o nome e a foto do perfil enquanto não tiver os próprios
function famMembros() { const f = famDados(); const p = S.profile || {}; return f.membros.map((m) => (m.id === 'eu' ? Object.assign({}, m, { nome: m.nome || p.apelido || String(p.nome || '').split(' ')[0] || 'Você', avatar: m.avatar || p.avatar }) : m)).concat(famLigOk().map((l) => l.m)); }
const famMembro = (id) => (id === 'familia' ? FAM_CASA : famMembros().find((m) => m.id === id) || null);
const famAtiva = () => !!(S.profile && ((temRecurso('familia') && famDados().membros.length > 1) || famLigOk().length));
// contas juntas aceitas e já carregadas (S.famLig, por famLigCarregar); quem aceitou o convite vê a família mesmo sem a Assessoria
const famLigOk = () => (S.famLig || []).filter((l) => l.membro && l.plans);
const famPode = () => temRecurso('familia') || famLigOk().length > 0;
const famPrim = (m) => String((m && m.nome) || '').split(' ')[0];
function famFiltro() { if (!famAtiva()) return []; return (S.pessoas || []).filter((v) => v !== 'familia' && famMembro(v)); }
const I_FAM_CASA = icn('casa');
const I_FAM_CAM = icn('camera');
// avatar com o Cifrão: forma (as do mascote), enquadramento (de perto, espiando, inteiro) e o fundo na cor da pessoa
const FAM_FORMAS = [['cifrao', 'Cifrão'], ['moeda', 'Moeda'], ['coracao', 'Coração'], ['balao', 'Balão'], ['seta', 'Seta'], ['cadeado', 'Cadeado'], ['mais', 'Mais'], ['estrela', 'Estrela'], ['lampada', 'Lâmpada']]; // todas as de FORMAS (cifrao.js): forma nova entra aqui também
const FAM_POSES = [['perto', 'De perto'], ['espia', 'Espiando'], ['inteiro', 'Inteiro']];
// quem não tem foto (nem é o titular com a foto do perfil) ganha o Cifrão de perto; os avatares antigos em ícone viram o Cifrão
function famAvDe(m) { const a = m.avatar; if (a && a.tipo === 'foto') return a; if (a && a.tipo === 'cif') return a; if (m.id === 'eu' && a) return a; return { tipo: 'cif', forma: 'cifrao', pose: 'perto' }; }
const famCifHtml = (a, plano) => `<span class="av fam-cif" data-pose="${esc(FAM_POSES.some((x) => x[0] === a.pose) ? a.pose : 'perto')}"><span class="cifrao" data-forma="${esc(FAM_FORMAS.some((x) => x[0] === a.forma) ? a.forma : 'cifrao')}" data-sem-aviso data-sem-giro${plano ? ' data-plano' : ' data-volume'}></span></span>`;
function famAv(m, cls) {
  if (!m) return ''; const casa = m.id === 'familia'; const a = casa ? null : famAvDe(m); const peq = /mini|badge/.test(cls || '');
  return `<span class="fam-av${cls ? ' ' + cls : ''}${casa ? ' casa' : ''}" style="--fc:${esc(m.cor || FAM_CORES[0])}">${casa ? `<span class="av">${I_FAM_CASA}</span>` : a.tipo === 'cif' ? famCifHtml(a, peq) : avatarHtml({ nome: m.nome, avatar: a })}</span>`;
}
const famPilha = (ms, n, cls) => `<span class="fam-pilha${cls ? ' ' + cls : ''}">${ms.slice(0, n || 4).map((m) => famAv(m)).join('')}${ms.length > (n || 4) ? `<i>+${ms.length - (n || 4)}</i>` : ''}</span>`;

// desenha com o plano filtrado; fora do desenho, S.plan volta a ser o de verdade
function famComFiltro(fn) {
  const rps = S.plans; if (!rps) return fn(); const jun = famJuntos(rps); const pes = famFiltro(); if (!jun && !pes.length) return fn();
  const rp = S.plan; const base = jun || rps; const fp = {}; Object.keys(base).forEach((y) => { fp[y] = pes.length ? E.planoDaPessoa(base[y], pes, 'eu') : base[y]; });
  S.famReal = rps; S.famTudo = base; S.plans = fp; S.plan = rp ? fp[rp.year] || rp : rp; S.pesFiltro = pes.length ? pes : null;
  try { return fn(); } finally { S.plan = rp; S.plans = rps; S.pesFiltro = null; S.famReal = null; S.famTudo = null; }
}
// cópia dos meus planos com os itens das contas juntas somados (ids com prefixo: não dá para abrir nem gravar o item do outro)
function famJuntos(rps) {
  const L = famAtiva() ? famLigOk() : []; if (!L.length) return null; const o = {};
  Object.keys(rps).forEach((y) => { const p = Object.assign({}, rps[y]);
    ['rendas', 'despesas', 'lancamentos', 'ativos'].forEach((k) => { p[k] = (rps[y][k] || []).concat(...L.map((l) => { const pre = 'L' + l.uid.slice(0, 8) + '-'; return ((l.plans[y] || {})[k] || []).map((x) => Object.assign({}, x, { id: pre + x.id, itemId: x.itemId ? pre + x.itemId : x.itemId, pessoa: l.m.id, lig: true })); })); });
    o[y] = p; });
  return o;
}
const famPlanoReal = () => (S.famTudo ? S.famTudo[S.year] : S.plan);
const famFiltroNome = () => famFiltro().map((id) => famPrim(famMembro(id))).join(' e ');

/* ---------- filtro de pessoas: no mesmo balão do período (App e computador) ---------- */
function famFiltroHtml() {
  if (!famAtiva()) return ''; const f = famFiltro();
  const b = (m) => { const on = f.includes(m.id); return `<button type="button" class="fam-fp${on ? ' on' : ''}" data-act="fam-filtro" data-v="${m.id}" aria-pressed="${on}" style="--fc:${esc(m.cor)}">${famAv(m)}<small>${esc(famPrim(m))}</small></button>`; };
  return `<div class="fam-fsel${f.length ? ' some' : ''}"><div class="fam-fsel-h"><b>De quem</b><button type="button" class="fam-fsel-t${f.length ? '' : ' on'}" data-act="fam-filtro" data-v="" aria-pressed="${!f.length}">Todos</button></div>
    <div class="fam-fsel-l" role="group" aria-label="Ver de quem">${famMembros().map(b).join('')}</div>
    <p class="fam-fsel-d">${f.length ? `Mostrando só ${esc(famFiltroNome())}. Toque em mais pessoas para somar.` : 'Toque numa ou mais pessoas para ver só o que é delas.'}</p></div>`;
}
// selinho com os rostos escolhidos sobre o botão do calendário
function famBadge() { const f = famFiltro(); return f.length ? `<span class="fam-badge" aria-hidden="true">${f.slice(0, 3).map((id) => famAv(famMembro(id))).join('')}</span>` : ''; }
// faixa discreta lembrando o filtro, com o X para voltar a todos

/* ---------- "De quem é" no topo de todo formulário ---------- */
function famQuemTopo(o, gasto, rot) {
  if (!famAtiva() || famDados().membros.length < 2) return ''; o = o || {}; const f = famFiltro();
  const v = o.id ? (o.pessoa && famMembro(o.pessoa) && o.pessoa !== 'familia' ? o.pessoa : 'eu') : f.length === 1 ? f[0] : 'eu';
  const op = (m) => { const id = m.id === 'familia' ? '' : m.id; return `<label class="fam-pq" style="--fc:${esc(m.cor)}"><input type="radio" name="pessoa" value="${id}" ${v === id ? 'checked' : ''}><span>${famAv(m, 'g')}<small>${esc(famPrim(m))}</small></span></label>`; };
  return `<fieldset class="fam-para"><legend>${esc(rot || (gasto ? 'De quem é este gasto?' : 'De quem é?'))}</legend><div class="fam-para-l">${famMembros().filter((m) => !m.lig).map(op).join('')}</div>
    </fieldset>`;
}
function famAplicar(obj, d) {
  if (!obj || !d || !('pessoa' in d)) return obj;
  if (d.pessoa && d.pessoa !== 'familia' && famMembro(d.pessoa)) obj.pessoa = d.pessoa; else delete obj.pessoa;
  
  return obj;
}
function famSelo(x) { if (!famAtiva() || !x || !x.pessoa) return ''; return famAv(famMembro(x.pessoa), 'mini'); }

/* ---------- números: quem gastou o quê (sempre com o plano inteiro) ---------- */
function famDiv(de, ate) {
  const p = famPlanoReal(); if (!p) return null; const ctx = E.ctxAno(S.famTudo || S.plans, S.year, 0, (S.profile || {}).patrimonioAno);
  return E.divisaoFamilia(p, famMembros().map((m) => m.id), de, ate, ctx.carry, 'eu'); // o que não tem pessoa é do titular
}
// barra única em fatias (uma por pessoa, na cor dela) e a legenda
function famBarraHtml(D) {
  const ps = famMembros().map((m) => [m, D.porPessoa[m.id] || 0]); const tot = Math.max(0.01, D.total);
  return `<div class="fam-barra" role="img" aria-label="Divisão dos gastos">${ps.filter((x) => x[1] > 0.5).map(([m, v], i) => `<i style="--fc:${esc(m.cor)};flex:${v.toFixed(2)};animation-delay:${i * 80}ms"></i>`).join('')}</div>
    <ul class="fam-leg">${ps.map(([m, v]) => `<li>${famAv(m, 'mini')}<span>${esc(famPrim(m))}</span><b>${brl0(v)}</b><small>${D.total > 0.5 ? Math.round((v / tot) * 100) : 0}%</small></li>`).join('')}</ul>`;
}
function famAcertoHtml() { return ''; } // o acerto entre as pessoas saiu a pedido do Nathan (E.divisaoFamilia segue calculando)
function famAcertoAntigo(D, um) {
  const ac = um ? D.acertos.slice(0, 1) : D.acertos;
  if (!ac.length) return um ? '' : '<p class="fam-ac ok"><span>Tudo acertado: nenhum gasto dividido em aberto.</span></p>';
  return ac.map((a) => `<p class="fam-ac">${famAv(famMembro(a.de), 'mini')}<span><b>${esc(famPrim(famMembro(a.de)))}</b> deve <b>${brl(a.valor)}</b> a <b>${esc(famPrim(famMembro(a.para)))}</b></span>${famAv(famMembro(a.para), 'mini')}</p>`).join('');
}
function famQuemHtml(de, ate) { if (!famAtiva()) return ''; const D = famDiv(de, ate); return D ? `<div class="fam-q">${famBarraHtml(D)}</div>` : ''; }
// widget: rostos sobrepostos, o total da família, a barra em fatias, a legenda e o acerto
function famResumoHtml(de, ate) {
  if (!famAtiva()) return ''; const D = famDiv(de, ate); if (!D) return '';
  return `<div class="fam-wt">${famPilha(famMembros(), 4, 'g')}<span class="fam-wt-n"><small>Gastos da família</small><b>${brl0(D.total)}</b></span></div>${famBarraHtml(D)}${famAcertoHtml(D, true)}`;
}

// widget pequeno: só os rostos com o nome embaixo e o + ao lado, centralizados
function famMiniHtml() {
  const ms = famMembros().slice(0, 4); // até 4 rostos e o +: cabe em 360 px
  return `<div class="fam-mini" role="group" aria-label="Família">${ms.map((m) => `<button class="fam-mini-b" ${m.lig ? basIr('familia') : basIr('familia-pessoa', { id: m.id })}>${famAv(m, 'g')}<span>${esc(famPrim(m))}</span></button>`).join('')}
    <button class="fam-mini-b fam-mini-add" ${basIr('familia')} aria-label="Adicionar ou ver a família"><span class="fam-av g fam-mais" aria-hidden="true"><span class="av">${I.plus}</span></span><span>&nbsp;</span></button></div>`;
}
/* ---------- Juntar contas (fase 2, migration 012): convite por link, leitura nos dois sentidos, ninguém grava no do outro ---------- */
const I_FAM_JUNTAR = icn('pessoas');
// lê as ligações e os planos de quem está ligado; cada conta junta vira uma pessoa da família (só leitura)
async function famLigCarregar() {
  if (!S.user || Store.mode !== 'cloud') { S.famLig = []; S.famEstado = {}; return; }
  const me = S.user.id; const usadas = famDados().membros.map((m) => m.cor); const cores = FAM_CORES.filter((c) => !usadas.includes(c));
  const [ls, est] = await Promise.all([Store.familiaLigacoes(), Store.familiaEstado()]); S.famEstado = est || {};
  S.famLig = await Promise.all(ls.map(async (l, i) => { const eu = l.dono === me; const uid = eu ? l.membro : l.dono; const nome = (eu ? l.nome_membro : l.nome_dono) || 'Conta junta';
    const o = { id: l.id, dono: eu, membro: l.membro, uid, expira: l.expira_em, desde: l.aceito_em, m: { id: 'u:' + uid, nome, cor: cores[i % Math.max(1, cores.length)] || FAM_CORES[(i + 2) % 8], lig: true, avatar: { tipo: 'cif', forma: 'coracao', pose: 'perto' } } };
    if (uid) { try { const ps = await Store.familiaPlanos(uid); o.plans = {}; Object.keys(ps).forEach((y) => { o.plans[y] = hydratePlan(ps[y]); }); } catch (e) { o.plans = null; } }
    return o; })); S.famEm = Date.now(); if (typeof ilmFamilia === 'function') ilmFamilia(); // alguém anotou um gasto desde a última vez (ilha-mais.js)
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.screen === 'app' && famLigOk().length && Date.now() - (S.famEm || 0) > 6e5) { S.famEm = Date.now(); famLigCarregar().catch(() => {}); } }); // ao voltar ao app, no máximo a cada 10 min
/* preço de família: 1/3 do plano de quem convidou (na loja, o preço do produto de família) */
const FAM_FRACAO = 1 / 3;
const famPrecoTxt = (pl) => { pl = pl === 'investidor' ? 'investidor' : 'completo'; return naLoja() && lojaPacotesFam[pl] ? lojaPacotesFam[pl].product.priceString : precoPlano(pl) > 0 ? brlP(Math.round(precoPlano(pl) * FAM_FRACAO * 100) / 100) : 'Sob consulta'; };
const famMinhaFam = () => (S.famLig || []).find((l) => !l.dono && l.membro) || null; // entrei na família de alguém
const famPagaFam = () => /familia$/.test(String((S.assinatura || {}).origem || '')) && planoAtual() !== 'gratis';
const famDia = (t) => { const d = new Date(t); return isNaN(d) ? '' : `${d.getDate()} de ${MES_LONGO[d.getMonth()].toLowerCase()}`; };
// o cartão da família: inclina com o dedo, brilho holográfico e aurora andando; mostra o preço, o código ou o estado do plano
function famCartaoHtml(o) {
  const pl = o.plano === 'investidor' ? 'investidor' : 'completo'; const cheio = precoPlano(pl) > 0 ? brlP(precoPlano(pl)) : '';
  const est = { ok: ['ok', 'Plano ativo'], ativar: ['ativar', 'Falta ativar'], pausa: ['pausa', 'Pausado'] }[o.estado] || null;
  const rostos = (o.rostos || []).slice(0, 4).map((m) => famAv(m)).join('') + (o.vaga ? '<span class="fj-vaga" aria-hidden="true">+</span>' : '');
  const pe = o.codigo ? `<span class="fj-cc-pe"><span><small>Código do convite</small><b class="fj-cc-cod">${esc(o.codigo.slice(0, 4))}<i>·</i>${esc(o.codigo.slice(4))}</b></span><span class="fj-cc-fr"><small>vale</small><b>7 dias</b></span></span>`
    : `<span class="fj-cc-pe"><span><small>${esc(o.legenda || 'Quem entra paga')}</small><b>${famPrecoTxt(pl)}<em>/mês</em></b>${cheio ? `<s>${cheio}</s>` : ''}</span><span class="fj-cc-fr"><b>⅓</b><small>do preço</small></span></span>`;
  return `<div class="fj-cc-w"><div class="fj-cc${est ? ' ' + est[0] : ''}" data-fj-cc><span class="fj-cc-au" aria-hidden="true"></span><span class="fj-cc-holo" aria-hidden="true"></span>
    <span class="fj-cc-t"><img class="fj-cc-ic" src="assets/img/icon-192.png" alt="" width="40" height="40"><span class="fj-cc-tit">${esc(o.titulo || 'Família')}</span>${est ? `<em class="fj-cc-st">${est[1]}</em>` : `<em class="fj-cc-pl">${esc(nomePlano(pl))}</em>`}</span>
    <span class="fj-cc-r">${rostos}</span>${pe}</div></div>`;
}
// inclinação do cartão (dedo, mouse); ao soltar volta com mola pelo CSS
function famCartaoLigar() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-fj-cc]').forEach((c) => { if (c.dataset.tilt) return; c.dataset.tilt = '1';
    const mover = (e) => { const r = c.getBoundingClientRect(); const x = Math.max(-.5, Math.min(.5, (e.clientX - r.left) / r.width - 0.5)); const y = Math.max(-.5, Math.min(.5, (e.clientY - r.top) / r.height - 0.5));
      c.style.setProperty('--ry', (x * 18).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg'); c.style.setProperty('--hx', ((x + 0.5) * 100).toFixed(1) + '%'); c.style.setProperty('--hy', ((y + 0.5) * 100).toFixed(1) + '%'); c.classList.add('mexe'); };
    const soltar = () => { c.classList.remove('mexe'); ['--rx', '--ry'].forEach((k) => c.style.setProperty(k, '0deg')); };
    c.addEventListener('pointerdown', mover); c.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) mover(e); });
    ['pointerleave', 'pointerup', 'pointercancel'].forEach((k) => c.addEventListener(k, soltar)); });
}
// explicação em uma frase, com ícone, e no máximo dois botões
const famAviso = (ic, tit, txt, bts) => `<div class="fj-av"><span class="fj-av-ic" aria-hidden="true">${ic}</span><span class="fj-av-tx"><b>${tit}</b><span>${txt}</span></span>${bts ? `<span class="fj-av-bt">${bts}</span>` : ''}</div>`;
const FJ_IC = { ok: icn('check'), pausa: icn('pausa'), ativar: icn('raio'), info: icn('info') };
// quem entrou por convite: o cartão com o estado e o que fazer
function famMeuPlanoHtml() {
  const l = famMinhaFam(); if (!l) return ''; const dono = esc(famPrim(l.m)); const pl = (S.famEstado || {}).plano_dono || 'gratis';
  const estado = pl === 'gratis' ? 'pausa' : famPagaFam() ? 'ok' : 'ativar'; const plc = pl === 'gratis' ? 'completo' : pl; requestAnimationFrame(famCartaoLigar);
  const cc = famCartaoHtml({ titulo: `Família de ${famPrim(l.m)}`, rostos: [l.m, famMembros()[0]], plano: plc, estado, legenda: 'Você paga' });
  if (estado === 'pausa') return cc + famAviso(FJ_IC.pausa, 'Seu plano está pausado', `O plano de ${dono} não foi renovado, então o seu pausou junto. Nada se perdeu: seus dados continuam aqui e voltam a somar quando ${dono} renovar.`, `<button type="button" class="btn sm" data-act="upgrade" data-plano="completo">Assinar o meu plano</button>`)
    + '<p class="fj-nota">Assina pela loja do celular? Cancele a assinatura de família lá para não ser cobrado enquanto estiver pausado.</p>';
  if (estado === 'ok') return cc + famAviso(FJ_IC.ok, 'Tudo certo', `Você está na família de ${dono} e o seu ${esc(nomePlano(pl))} está ativo por ${famPrecoTxt(pl)}/mês.`);
  return cc + famAviso(FJ_IC.ativar, 'Falta só ativar', `Você já está na família de ${dono}. Ative o seu ${esc(nomePlano(pl))} por ${famPrecoTxt(pl)}/mês.`) + `<div class="fj-cta-w">${famPagarBtn(pl)}</div>`;
}
const famPagarBtn = (pl) => (naLoja() ? `<button type="button" class="btn primary" data-act="fam-pagar" data-v="${pl}">Assinar por ${famPrecoTxt(pl)}/mês</button>`
  : `<a class="btn primary" href="${esc(waLink(`Olá! Entrei na família de ${famPrim((famMinhaFam() || {}).m) || 'um cliente'} no ${CFG.marca || 'Cifrão'} e quero ativar o meu plano de família (${nomePlano(pl)} por ${famPrecoTxt(pl)}/mês).`))}" target="_blank" rel="noopener">Ativar com o assessor</a>`);
// lista das contas juntas na tela Família, com o atalho para a tela Juntar contas
function famContasHtml() {
  const ok = famLigOk(); const nuvem = Store.mode === 'cloud';
  const linha = (l) => `<li class="fam-cj">${famAv(l.m, 'g')}<span class="fam-ps-n"><b>${esc(l.m.nome)}</b><small>${l.dono ? 'Você convidou' : 'Convidou você'}${l.desde ? ` · desde ${esc(famDia(l.desde))}` : ''}</small></span><button type="button" class="fam-cj-x" data-act="fam-lig-del" data-id="${esc(l.id)}">${l.dono ? 'Tirar' : 'Sair'}</button></li>`;
  return `<section class="card fam-sec fam-contas"><header class="fam-cj-h"><span class="fam-cj-ic" aria-hidden="true">${I_FAM_JUNTAR}</span><b>Contas juntas</b></header>
    ${famMeuPlanoHtml()}${ok.length ? `<ul class="fam-ps">${ok.map(linha).join('')}</ul>` : '<p class="fam-cj-vazio">Convide alguém da família para ter a própria conta, ligada à sua. Cada um tem o seu login e os seus dados, e juntos vocês veem a soma da casa.</p>'}
    ${nuvem ? `<button type="button" class="btn primary fam-cj-conv" ${basIr('familia-juntar', {})}><span>Convidar ou usar um código</span></button>` : '<p class="fam-pf-dica">Na demonstração não há contas de verdade para juntar.</p>'}</section>`;
}
/* ---------- tela Juntar contas: duas abas (Convidar · Tenho um código) ---------- */
function basTelaFamiliaJuntar(o) {
  const J = S.famJ || (S.famJ = { aba: 'convidar' }); if (o && o.codigo && !J.prefill) { J.prefill = 1; J.aba = 'receber'; J.codigo = o.codigo; famVer(o.codigo); }
  const membro = famMinhaFam(); if (!(temRecurso('familia') && !membro) && J.aba === 'convidar' && !J.tocou) J.aba = 'receber';
  const pl = planoAtual() === 'investidor' ? 'investidor' : 'completo'; const eu = famMembros()[0];
  const linha = (xs, at) => `<ol class="fj-tl">${xs.map((x, i) => `<li class="${i < at ? 'feito' : i === at ? 'agora' : ''}"><i>${i < at ? '✓' : i + 1}</i><span>${x}</span></li>`).join('')}</ol>`;
  const abas = `<div class="seg fj-abas" role="tablist">${[['convidar', 'Quero convidar'], ['receber', 'Recebi um convite']].map(([v, l]) => `<button type="button" role="tab" class="${J.aba === v ? 'on' : ''}" aria-selected="${J.aba === v}" data-act="fam-aba" data-v="${v}">${l}</button>`).join('')}</div>`;
  let corpo;
  if (J.aba === 'convidar') {
    if (membro) corpo = famAviso(FJ_IC.info, 'Você já está numa família', `Só quem começou a família convida. Peça para ${esc(famPrim(membro.m))} enviar o convite.`);
    else if (!temRecurso('familia')) corpo = famCartaoHtml({ titulo: 'Sua família', rostos: [eu], vaga: true, plano: 'completo' }) + famAviso(FJ_IC.info, `A família começa no ${esc(nomePlano('completo'))}`, 'Quem tem o plano convida, e cada pessoa que entra paga só 1/3.', `<button type="button" class="btn sm primary" data-act="upgrade" data-plano="completo">Conhecer</button>`);
    else corpo = famCartaoHtml({ titulo: 'Sua família', rostos: famMembros().filter((m) => m.id === 'eu' || m.lig), vaga: true, plano: pl, codigo: S.famCod })
      + linha(['Crie o convite', 'Envie para a pessoa', 'Ela entra e paga ⅓'], S.famCod ? 1 : 0)
      + (S.famCod ? `<div class="fj-acoes"><button type="button" class="btn primary lg" data-act="fam-link-enviar">Enviar convite</button><button type="button" class="btn lg" data-act="fam-link-copiar">Copiar</button></div>
          <p class="fj-nota">Pode mandar para quem já usa o app ou para quem ainda vai criar a conta: o link serve para os dois.</p>`
        : `<button type="button" class="btn primary lg fj-cta" data-act="fam-convidar"${S.famConvidando ? ' disabled' : ''}>${S.famConvidando ? 'Criando…' : 'Criar convite'}</button>
          <p class="fj-nota">Cada um continua com o próprio login. Vocês veem a soma da casa e ninguém mexe nos dados do outro.</p>`);
  } else if (membro) corpo = famMeuPlanoHtml();
  else if (J.previa) { const de = String(J.previa.nome || 'uma pessoa').split(' ')[0];
    corpo = famCartaoHtml({ titulo: `Família de ${de}`, rostos: [{ nome: de, cor: FAM_CORES[2], avatar: { tipo: 'cif', forma: 'coracao', pose: 'perto' } }, eu], plano: J.previa.plano, legenda: 'Você vai pagar' })
      + linha(['Código certo', 'Entre na família', 'Ative por ⅓'], 1)
      + `<ul class="fj-regras"><li>Vocês veem a soma da casa</li><li>Cada um só mexe no que é seu</li><li>Se ${esc(de)} cancelar o plano, o seu pausa junto</li></ul>
      <button type="button" class="btn primary lg fj-cta" data-act="fam-entrar"${J.carregando ? ' disabled' : ''}>${J.carregando ? 'Entrando…' : `Entrar na família de ${esc(de)}`}</button><button type="button" class="fj-outro" data-act="fam-ver-outro">Não é esse? Usar outro código</button>`; }
  else corpo = `<div class="fj-cod-w"><span class="fj-cod-ic" aria-hidden="true">${I_FAM_JUNTAR}</span><b>Digite o código que você recebeu</b><span>São 8 letras e números, como no exemplo.</span>
      <input id="fj-in" class="fj-in" data-fam-cod value="${esc(J.codigo || '')}" placeholder="ABCD-2345" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Código do convite">
      ${J.erro ? `<p class="fj-erro" role="alert">${esc(J.erro)}</p>` : ''}<button type="button" class="btn primary lg fj-cta" data-act="fam-ver"${J.carregando ? ' disabled' : ''}>${J.carregando ? 'Procurando…' : 'Continuar'}</button></div>
      <p class="fj-nota">Recebeu um link? Toque nele e o código já vem preenchido.</p>`;
  requestAnimationFrame(famCartaoLigar);
  return basDet('Juntar contas', `<div class="fj">${abas}<div class="fj-pn">${corpo}</div></div>`);
}
async function famVer(cod) {
  const J = S.famJ; J.codigo = cod; J.erro = ''; J.carregando = true; famRepinta();
  try { J.previa = await Store.familiaAceitar(cod, false); } catch (e) { J.erro = e.message || 'Código não encontrado.'; J.previa = null; }
  J.carregando = false; famRepinta();
}
async function famEntrar() {
  const J = S.famJ; J.carregando = true; famRepinta();
  try { const r = await Store.familiaAceitar(J.codigo, true); await famLigCarregar(); J.previa = null; J.codigo = ''; toast(`Você entrou na família${r && r.nome ? ' de ' + String(r.nome).split(' ')[0] : ''}.`); }
  catch (e) { J.erro = e.message; J.previa = null; }
  J.carregando = false; famRepinta();
}
async function famConvidar() {
  S.famConvidando = true; famRepinta();
  try { S.famCod = await Store.familiaConvidar(); await famLigCarregar(); }
  catch (e) { toast(e.message || 'Não deu para criar o convite agora.'); }
  S.famConvidando = false; famRepinta();
}
const famConviteUrl = () => (CFG.siteUrl || location.origin + location.pathname) + '?familia=' + S.famCod;
const famConviteTxt = () => `Vamos planejar juntos no ${CFG.marca || 'Cifrão'}? Você entra na nossa família por 1/3 do preço. Toque no link para entrar ou criar a sua conta: ${famConviteUrl()} (ou use o código ${S.famCod.slice(0, 4)}-${S.famCod.slice(4)} em Família › Juntar contas)`;
// redesenha a tela aberta (App e a folha do computador) sem perder a pilha
function famRepinta() { if (typeof render === 'function') render(); }
// link do convite: ?familia=<código>. Guarda até a pessoa entrar (ou criar a conta) e abre a tela com o convite
(function famPeloLink() {
  try { const q = new URLSearchParams(location.search); if (q.has('familia')) { sessionStorage.setItem('fp:famConvite', q.get('familia')); q.delete('familia'); history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } } catch (e) { /* ignora */ }
})();
// vigia leve: quando um usuário entra, carrega as contas juntas; se veio por um link de convite, abre o convite para confirmar
setInterval(async () => {
  if (!S.user || !S.profile || !S.plan) return; if (S.famLigDe === S.user.id) return; S.famLigDe = S.user.id;
  let cod = null; try { cod = sessionStorage.getItem('fp:famConvite'); if (cod) sessionStorage.removeItem('fp:famConvite'); } catch (e) { /* ignora */ }
  try { await famLigCarregar(); } catch (e) { S.famLig = []; }
  if (famLigOk().length) render();
  if (cod && typeof basAbrir === 'function') { S.famJ = null; basAbrir('familia-juntar', { codigo: cod }); }
}, 1500);

/* ---------- tela Família (App e, pela folha, o computador) ---------- */
function basTelaFamilia() {
  if (!famPode()) return basDet('Família', famVitrineHtml());
  const f = famDados(); const ms = famMembros().filter((m) => !m.lig); const D = famAtiva() ? famDiv(S.mes, S.mes) : null;
  const hero = `<section class="fam-hero">${famPilha(famMembros(), 5, 'xl')}<h2>${ms.length > 1 ? 'Sua família' : 'Planejem juntos'}</h2><p>${ms.length > 1 ? `${ms.length} pessoas · cada lançamento com o seu dono` : 'Separe os gastos, entradas e investimentos de cada pessoa da casa.'}</p></section>`;
  const papel = (m) => (m.id === 'eu' ? 'Você · titular' : (FAM_PAPEIS.find((x) => x[0] === m.papel) || FAM_PAPEIS[3])[1]);
  const pessoas = `<section class="card fam-sec"><header class="fam-sec-h"><b>Pessoas</b><small>Você anota por elas</small></header><ul class="fam-ps">${ms.map((m) => `<li><button class="fam-ps-b" ${basIr('familia-pessoa', { id: m.id })}>${famAv(m, 'g')}<span class="fam-ps-n"><b>${esc(m.nome)}</b><small>${esc(papel(m))}</small></span>${D ? `<span class="fam-ps-v"><b>${brl0(D.porPessoa[m.id] || 0)}</b><small>em ${esc(MES[S.mes])}</small></span>` : ''}${I.chev}</button></li>`).join('')}
      ${ms.length < 8 ? `<li><button class="fam-ps-b fam-ps-add" ${basIr('familia-pessoa', { id: '' })}><span class="fam-av g fam-mais" aria-hidden="true"><span class="av">${I.plus}</span></span><span class="fam-ps-n"><b>Adicionar pessoa</b><small>Cônjuge, filhos, pais</small></span></button></li>` : ''}</ul></section>`;
  const quem = D ? `<section class="card fam-sec"><header class="fam-sec-h"><b>Quem gastou o quê</b><small>${esc(MES_LONGO[S.mes])}</small></header>${famQuemHtml(S.mes, S.mes)}</section>` : '';
  const modos = `<section class="fam-modos"><p class="fam-sec-k">Dois jeitos de usar</p><ul class="fam-modo-l">
      <li><span class="fam-modo-ic" aria-hidden="true">${I_FAM_CASA}</span><span><b>Pessoas que você cuida</b><small>Você anota por elas, na sua conta.</small></span></li>
      <li><span class="fam-modo-ic" aria-hidden="true">${I_FAM_JUNTAR}</span><span><b>Contas juntas</b><small>Cada um com o próprio login.</small></span></li></ul></section>`;
  const lig = '';
  return basDet('Família', `${hero}${pessoas}${quem}${modos}${famContasHtml()}${lig}`);
}
// criar ou editar uma pessoa: foto grande com câmera, nome, cor, avatar e quem é
function basTelaFamiliaPessoa(o) {
  const F = famDados(); const m0 = o.id ? F.membros.find((x) => x.id === o.id) : null; if (o.id && !m0) return basSumiu();
  const m = m0 ? famMembros().find((x) => x.id === m0.id) : { id: '', nome: '', cor: FAM_CORES.find((c) => !F.membros.some((x) => x.cor === c)) || FAM_CORES[1], papel: F.membros.length === 1 ? 'conjuge' : 'filho' };
  const av = m0 && m0.avatar; const pres = avColecao().filter((a) => !a.src).slice(0, 4); const titular = m.id === 'eu';
  const ac = m0 ? famAvDe(m) : { tipo: 'cif', forma: 'cifrao', pose: 'perto' }; const avIni = ac.tipo === 'foto' ? 'foto' : ac.tipo === 'cif' ? `cif:${ac.forma}:${ac.pose}` : '';
  const cifEsc = ac.tipo === 'cif' ? ac : { forma: 'cifrao', pose: 'perto' };
  return basForm('familia-pessoa', m0 ? (titular ? 'Você' : 'Editar pessoa') : 'Nova pessoa', `<div class="fam-pf" style="--fc:${esc(m.cor)}">
      <div class="fam-pf-foto"><span class="fam-pf-av" data-fam-prev>${famAv(m, 'xxl')}</span><label class="fam-pf-cam" aria-label="Pôr uma foto"><input type="file" accept="image/*" data-fam="foto" hidden>${I_FAM_CAM}</label></div>
      <input type="hidden" name="cor" value="${esc(m.cor)}"><input type="hidden" name="av" value="${esc(avIni)}"><input type="hidden" name="foto" value="">
      <input class="fam-pf-nome" name="nome" value="${esc(m0 ? m0.nome || (titular ? m.nome : '') : '')}" placeholder="Nome" maxlength="30" aria-label="Nome" autocomplete="off" data-fam-nome>
      <p class="fam-pf-dica">Toque na câmera para pôr uma foto, ou monte o Cifrão dela.</p>
      <p class="fam-pf-k">Forma do Cifrão</p><div class="fam-pf-formas" role="radiogroup" aria-label="Forma">${FAM_FORMAS.map(([v, l]) => `<button type="button" class="${ac.tipo === 'cif' && cifEsc.forma === v ? 'on' : ''}" data-act="fam-forma" data-v="${v}" aria-label="${l}" aria-pressed="${ac.tipo === 'cif' && cifEsc.forma === v}">${famCifHtml({ forma: v, pose: 'inteiro' }, true)}</button>`).join('')}<label class="fam-pf-ft ${ac.tipo === 'foto' ? 'on' : ''}" aria-label="Usar uma foto"><input type="file" accept="image/*" data-fam="foto" hidden>${I_FAM_CAM}<small>Foto</small></label></div>
      <p class="fam-pf-k">Enquadramento</p><div class="seg fam-pf-poses" role="radiogroup" aria-label="Enquadramento">${FAM_POSES.map(([v, l]) => `<button type="button" class="${cifEsc.pose === v ? 'on' : ''}" data-act="fam-pose" data-v="${v}" aria-pressed="${cifEsc.pose === v}">${l}</button>`).join('')}</div>
      <p class="fam-pf-k">Cor do fundo</p>
      <div class="fam-pf-cores" role="radiogroup" aria-label="Cor">${FAM_CORES.map((c) => `<button type="button" class="${c === m.cor ? 'on' : ''}" style="--c:${c}" data-act="fam-cor" data-v="${c}" aria-label="Cor" aria-pressed="${c === m.cor}"></button>`).join('')}</div>
      ${titular ? '' : `<p class="fam-pf-k">Quem é</p><div class="bas-chips fam-pf-papel">${FAM_PAPEIS.map(([v, l]) => `<label class="bas-chip"><input type="radio" name="papel" value="${v}" ${v === (m.papel || 'outro') ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`}
      ${m0 && !titular ? `<button type="button" class="fam-pf-del" data-act="fam-del" data-id="${m0.id}">Tirar ${esc(famPrim(m0) || 'esta pessoa')} da família</button>` : ''}
    </div>`, { ok: m0 ? 'Salvar' : 'Adicionar' });
}
function famSalvarPessoa(f, d, t, ok) {
  const nome = (d.nome || '').trim().slice(0, 30); const F = famDados(); const id = t.id;
  if (!nome && id !== 'eu') return basErro(f, 'Escreva o nome da pessoa.');
  let m = id ? F.membros.find((x) => x.id === id) : null;
  if (!m) { m = { id: 'p' + uid() }; F.membros.push(m); F.ligada = true; }
  m.nome = nome; m.cor = FAM_CORES.includes(d.cor) ? d.cor : m.cor || FAM_CORES[1];
  if (id !== 'eu') m.papel = FAM_PAPEIS.some((x) => x[0] === d.papel) ? d.papel : 'outro';
  const cif = /^cif:(\w+):(\w+)$/.exec(d.av || '');
  if (d.foto && FOTO_OK.test(d.foto)) m.avatar = { tipo: 'foto', data: d.foto }; else if (cif) m.avatar = { tipo: 'cif', forma: cif[1], pose: cif[2] }; else if (!d.av) delete m.avatar;
  touch('profile'); ok(m0Msg(id, nome));
}
const m0Msg = (id, nome) => (id ? 'Pessoa atualizada.' : `${nome} entrou na família.`);
// muda a prévia do formulário da pessoa sem redesenhar
function famPrevia() {
  const f = document.querySelector('form[data-t="familia-pessoa"]'); if (!f) return; f.querySelector('.fam-pf').style.setProperty('--fc', f.cor.value);
  const atual = (famDados().membros.find((x) => x.id === (basTopoPilha() || {}).id) || {}).avatar;
  const cif = /^cif:(\w+):(\w+)$/.exec(f.av.value); const avatar = f.foto.value ? { tipo: 'foto', data: f.foto.value } : f.av.value === 'foto' ? atual : cif ? { tipo: 'cif', forma: cif[1], pose: cif[2] } : null;
  f.querySelector('[data-fam-prev]').innerHTML = famAv({ nome: f.nome.value || '?', cor: f.cor.value, avatar }, 'xxl');
}
/* ---------- quem ainda não tem o plano: a tela mostra como a Família funciona, com uma casa de exemplo ----------
   Os gastos caem e vão para o dono (tocar numa pessoa mostra só a parte dela, como o filtro de verdade), o que cada um investe soma no mesmo sonho e os dois jeitos de usar. O acerto de quem deve a quem não aparece: saiu do app. */
const FAM_EX = { p: [['Você', '#FF6B2C', 'cifrao'], ['Rafa', '#E8457A', 'coracao'], ['Lia', '#22A06B', 'estrela']].map(([nome, cor, forma], i) => ({ id: `ex${i}`, nome, cor, avatar: { tipo: 'cif', forma, pose: 'inteiro' } })),
  g: [[0, 'Mercado', 'Alimentação', 420], [1, 'Escola', 'Educação', 980], [2, 'Cinema', 'Lazer', 64], [0, 'Luz', 'Casa', 187], [1, 'Farmácia', 'Saúde', 93], [2, 'Lanche', 'Alimentação', 138], [0, 'Aluguel', 'Casa', 1400]], sonho: [14200, 9600, 4600, 45000] };
const famExSoma = (i, n = FAM_EX.g.length) => FAM_EX.g.slice(0, n).reduce((t, x) => t + (i == null || x[0] === i ? x[3] : 0), 0);
function famVitrineHtml() {
  requestAnimationFrame(famVitLiga); const P = FAM_EX.p, [a, b, c, meta] = FAM_EX.sonho, ex = '<i class="ex">Exemplo</i>';
  return `<div class="fam-vit"><section class="fv">${ex}<p class="fv-k">A casa gastou em ${esc(MES_LONGO[NOW_M])}</p><b class="fv-n">${brl0(famExSoma())}</b>
      <div class="fv-pal">${P.map((m, i) => `<button type="button" class="fv-p" data-fv="${i}" aria-pressed="false">${famAv(m)}<b>${m.nome}</b><small>${brl0(famExSoma(i))}</small></button>`).join('')}</div>
      <div class="fv-b" aria-hidden="true">${P.map((m, i) => `<i style="--fc:${m.cor};flex-grow:${famExSoma(i)}"></i>`).join('')}</div><p class="fv-l" aria-live="polite">Toque em alguém para ver só a parte da pessoa.</p></section>
    <section class="card fv-so">${ex}<img src="${onbImg('viagem')}" alt=""><h2>O mesmo sonho,<br>somando de todo lado</h2><p><b>${brl0(a + b + c)}</b> de ${brl0(meta)}</p>
      <div class="fv-t" aria-hidden="true">${[a, b, c].map((v, i) => `<i style="--fc:${P[i].cor};--w:${(v / meta * 100).toFixed(1)}%;--i:${i}">${famAv(P[i])}</i>`).join('')}</div></section>
    <section class="fv-2"><div class="card"><span class="fv-ap um" aria-hidden="true"><span>${P.map((m) => famAv(m)).join('')}</span></span><b>Você anota por todos</b><small>Filhos ou pais, tudo na sua conta</small></div>
      <div class="card"><span class="fv-ap" aria-hidden="true">${[0, 1].map((i) => `<span>${famAv(P[i])}</span>`).join('<i></i>')}</span><b>Cada um no seu</b><small>Um vê o do outro, ninguém mexe</small></div></section>
    ${Store.mode === 'cloud' ? `<button type="button" class="card fv-cod" ${basIr('familia-juntar', {})}><span>${I_FAM_JUNTAR}</span><b>Recebi um código de convite</b>${I.chev}</button>` : ''}
    <button type="button" class="fv-pl" data-act="upgrade" data-plano="completo">A Família faz parte da ${esc(nomePlano('completo'))}${I.chev}</button></div>`;
}
function famVitLiga() {
  const d = document.querySelector('.fam-vit'); if (!d || d.dataset.on) return; d.dataset.on = '1'; const q = (s) => d.querySelector(s), pal = q('.fv-pal'), P = [...d.querySelectorAll('.fv-p')], F = [...d.querySelectorAll('.fv-b i')], n = q('.fv-n'), k = q('.fv-k'), l = q('.fv-l'), dica = l.textContent, casa = k.textContent; let feitos = 0, sel = null, vez = 0;
  const poe = () => { const mx = Math.max(1, ...P.map((_, i) => famExSoma(i, feitos))); P.forEach((b, i) => { const v = famExSoma(i, feitos); b.querySelector('small').textContent = brl0(v); b.style.setProperty('--s', (.78 + .3 * Math.sqrt(v / mx)).toFixed(3)); F[i].style.flexGrow = Math.max(.001, v); }); };
  const conta = (v) => { const de = +n.dataset.v || 0; n.dataset.v = v; if (onbCalmo()) n.textContent = brl0(v); else bvConta(n, de, v, (x) => brl0(Math.min(Math.max(x, Math.min(de, v)), Math.max(de, v)))); }; // preso entre os dois valores: no primeiro quadro a conta podia passar para trás
  const fim = () => { vez++; pal.querySelectorAll('.fv-g').forEach((x) => x.remove()); feitos = FAM_EX.g.length; S.famVitFoi = true; poe(); };
  const escolhe = (i) => { if (feitos < FAM_EX.g.length) fim(); sel = sel === i ? null : i; P.forEach((b, j) => b.setAttribute('aria-pressed', sel === j)); d.classList.toggle('fv-foco', sel != null); F.forEach((f, j) => f.classList.toggle('fora', sel != null && sel !== j)); k.textContent = sel == null ? casa : `${FAM_EX.p[sel].nome} gastou em ${MES_LONGO[NOW_M]}`; conta(famExSoma(sel));
    l.innerHTML = sel == null ? dica : FAM_EX.g.filter((x) => x[0] === sel).map(([, nome, , v]) => `<span>${nome} <b>${brl0(v)}</b></span>`).join(''); };
  P.forEach((b, i) => b.addEventListener('click', () => { onbVibra(7); basSom('vidrinho', 0, { h: .4 + i * .2 }); escolhe(i); }));
  new IntersectionObserver((L, o) => { if (!L[0].isIntersecting) return; o.disconnect(); q('.fv-so').classList.add('fv-viu'); }, { threshold: .5 }).observe(q('.fv-so'));
  if (S.famVitFoi || onbCalmo()) { n.dataset.v = famExSoma(); return fim(); }
  // cada gasto aparece, para um instante e vai para o dono, que cresce ao receber
  poe(); n.textContent = brl0(0); const minha = ++vez, espera = (ms) => new Promise((r) => setTimeout(r, ms));
  (async () => { await espera(500); for (const [i, nome, area, v] of FAM_EX.g) { if (vez !== minha || !d.isConnected) return; const g = document.createElement('span'); g.className = 'fv-g'; g.innerHTML = `${basCatIc(area)}<b>${nome}</b>${brl0(v)}`; pal.append(g);
      const a = g.getBoundingClientRect(), b = P[i].querySelector('.fam-av').getBoundingClientRect(), x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
      const an = g.animate([{ opacity: 0, transform: 'translateY(-14px) scale(.8)', easing: 'cubic-bezier(.2, 1.3, .3, 1)' }, { opacity: 1, transform: 'none', offset: .3 }, { opacity: 1, transform: 'none', offset: .52, easing: 'cubic-bezier(.6, 0, .7, .4)' }, { opacity: 1, transform: `translate(${x}px, ${y}px) scale(.42)`, offset: .96 }, { opacity: 0, transform: `translate(${x}px, ${y}px) scale(.2)` }], { duration: 1020, fill: 'both' });
      await an.finished.catch(() => {}); g.remove(); if (vez !== minha || !d.isConnected) return; feitos++; poe(); conta(famExSoma(null, feitos)); P[i].firstElementChild.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3, 1.5, .4, 1)' }); } S.famVitFoi = true; })();
}
// painel do computador: um resumo e o atalho para a tela Família
function famAdmHtml() {
  const ms = famMembros();
  return `<section class="dr-sec fam-adm"><h3>Família</h3><p class="mmsg">Separe os gastos, entradas e investimentos de cada pessoa da casa.</p>
    <button class="fam-adm-b" data-act="fam-abrir">${famPilha(ms, 4)}<span><b>${ms.length > 1 ? `${ms.length} pessoas` : 'Adicionar pessoas'}</b><small>${temRecurso('familia') ? 'Pessoas, cores e fotos' : `Plano ${esc(nomePlano('completo'))}`}</small></span>${I.chev}</button></section>`;
}
// tirar alguém: a tela de confirmação do excluir conta, com a foto da pessoa ou a forma dela no lugar do Cifrão (sem caixinhas e sem prazo)
function famConfirmaTirar(m, o, ok) {
  const a = famAvDe(m); const foto = a.tipo === 'foto' && FOTO_OK.test(a.data || '') ? a.data : '';
  basPerigo({ t: o.t, alvo: m.nome || 'Esta pessoa', sub: o.sub, ok: o.ok, itens: o.itens || [], suave: true, seg: o.ok === 'Sair' ? ['Segure para sair', 'Até logo', 'prata'] : ['Segure para tirar', 'Pronto', 'prata'], foto: foto || '', forma: a.tipo === 'cif' ? a.forma : '', onOk: ok });
}
function famAcao(act, ds) {
  if (!/^fam-/.test(act)) return false;
  if (act === 'fam-filtro') { const v = ds.v || ''; const f = famFiltro(); S.pessoas = !v ? [] : f.includes(v) ? f.filter((x) => x !== v) : f.concat(v); if (document.querySelector('.bas-filt')) { basSom('toque'); basFiltroRepinta(); return true; } render(); if (typeof basPeriodoRepinta === 'function') basPeriodoRepinta(); return true; }
  if (act === 'fam-pessoa') { S.pessoas = ds.v ? [ds.v] : []; render(); return true; }
  if (act === 'fam-convidar') { famConvidar(); return true; }
  if (act === 'fam-aba') { S.famJ = Object.assign(S.famJ || {}, { aba: ds.v, tocou: true, erro: '' }); famRepinta(); return true; }
  if (act === 'fam-ver') { const v = (document.querySelector('[data-fam-cod]') || {}).value || ''; if (v.replace(/[^0-9a-z]/gi, '').length < 8) { S.famJ.erro = 'O código tem 8 letras e números.'; S.famJ.codigo = v; famRepinta(); return true; } famVer(v); return true; }
  if (act === 'fam-ver-outro') { S.famJ = { aba: 'receber', tocou: true }; famRepinta(); return true; }
  if (act === 'fam-entrar') { famEntrar(); return true; }
  if (act === 'fam-pagar') { lojaComprarFamilia(ds.v); return true; }
  if (act === 'fam-link-copiar') { (navigator.clipboard ? navigator.clipboard.writeText(famConviteTxt()) : Promise.reject()).then(() => toast('Convite copiado. Cole na conversa com a pessoa.'), () => toast('Não deu para copiar neste aparelho.')); return true; }
  if (act === 'fam-link-enviar') { if (!navigator.share) return famAcao('fam-link-copiar', ds); navigator.share({ title: CFG.marca || 'Cifrão', text: famConviteTxt() }).catch(() => {}); return true; }
  if (act === 'fam-lig-del') {
    const l = famLigOk().find((x) => x.id === ds.id); if (!l) return true;
    famConfirmaTirar(l.m, l.dono ? { t: `Tirar ${famPrim(l.m)}`, sub: `${famPrim(l.m)} deixa de ver a soma com você.`, ok: 'Tirar', itens: ['Entendo que deixamos de ver a soma da casa.', `Entendo que ${famPrim(l.m)} perde o preço de família.`] } : { t: 'Sair da família', sub: 'Você deixa de ver a soma da casa.', ok: 'Sair', itens: ['Entendo que deixo de ver a soma da casa.', 'Entendo que o meu preço de família acaba.'] }, () => Store.familiaDesfazer(ds.id).then(famLigCarregar).then(() => { S.pessoas = (S.pessoas || []).filter((x) => famMembro(x)); render(); toast('Contas separadas. Cada um volta a ver só o seu.'); }, () => toast('Não deu para desfazer agora. Tente de novo.'))); return true;
  }
  if (act === 'fam-abrir') { if (typeof closeAdmin === 'function') closeAdmin(); basAbrir('familia'); return true; }
  const f = document.querySelector('form[data-t="familia-pessoa"]');
  if (act === 'fam-cor' && f) { f.cor.value = ds.v; f.querySelectorAll('[data-act="fam-cor"]').forEach((b) => { const on = b.dataset.v === ds.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); famPrevia(); return true; }
  if ((act === 'fam-forma' || act === 'fam-pose') && f) {
    const at = /^cif:(\w+):(\w+)$/.exec(f.av.value) || [0, 'cifrao', 'perto']; const forma = act === 'fam-forma' ? ds.v : at[1]; const pose = act === 'fam-pose' ? ds.v : at[2];
    f.av.value = `cif:${forma}:${pose}`; f.foto.value = '';
    f.querySelectorAll('[data-act="fam-forma"]').forEach((b) => { const on = b.dataset.v === forma; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    f.querySelectorAll('[data-act="fam-pose"]').forEach((b) => { const on = b.dataset.v === pose; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); famPrevia(); return true;
  }
  if (act === 'fam-del') {
    const F = famDados(); const m = F.membros.find((x) => x.id === ds.id); if (!m || m.id === 'eu') return true;
    const mm = famMembros().find((x) => x.id === m.id) || m;
    famConfirmaTirar(mm, { t: `Tirar ${famPrim(mm) || 'esta pessoa'}`, sub: 'Os lançamentos dela passam para você.', ok: 'Tirar da família', itens: ['Entendo que não dá para desfazer.', `Entendo que o que ${famPrim(mm) || 'ela'} anotou passa a ser meu.`] }, () => {
      F.membros = F.membros.filter((x) => x !== m); famSoltar(m.id); S.pessoas = (S.pessoas || []).filter((x) => x !== m.id); touch('profile'); basFechar(); toast(`${famPrim(mm) || 'A pessoa'} saiu da família.`); }); return true;
  }
  return true;
}
// quem sai da família: os itens dela ficam da casa (nada some)
function famSoltar(id) {
  Object.keys(S.plans || {}).forEach((y) => { const p = S.plans[y]; let mudou = false; ['rendas', 'despesas', 'lancamentos', 'ativos'].forEach((k) => (p[k] || []).forEach((x) => { if (x.pessoa === id) { delete x.pessoa; delete x.dividido; mudou = true; } })); if (mudou) { p.updatedAt = Date.now(); if (+y === S.year) touch('plan'); else if (typeof savePlanNow === 'function') savePlanNow(+y); } });
}
function famChange(t) {
  if (t.dataset.fam === 'foto') {
    const fl = t.files && t.files[0]; const f = t.form; t.value = ''; if (!fl) return;
    fotoParaAvatar(fl).then((data) => { if (!f || !f.isConnected) return; f.foto.value = data; f.av.value = 'foto'; f.querySelectorAll('[data-act="fam-forma"]').forEach((b) => b.classList.remove('on')); famPrevia(); }).catch(() => toast('Não deu para usar essa foto. Tente outra.'));
    return;
  }
  if (t.dataset.fam === 'ligada') { famDados().ligada = t.checked; if (!t.checked) S.pessoas = []; touch('profile'); render(); }
}
