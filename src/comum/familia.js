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
function famMembros() { const f = famDados(); const p = S.profile || {}; return f.membros.map((m) => (m.id === 'eu' ? Object.assign({}, m, { nome: m.nome || p.apelido || String(p.nome || '').split(' ')[0] || 'Você', avatar: m.avatar || p.avatar }) : m)); }
const famMembro = (id) => (id === 'familia' ? FAM_CASA : famMembros().find((m) => m.id === id) || null);
const famAtiva = () => !!(S.profile && temRecurso('familia') && famDados().ligada && famDados().membros.length > 1);
const famPrim = (m) => String((m && m.nome) || '').split(' ')[0];
function famFiltro() { if (!famAtiva()) return []; return (S.pessoas || []).filter((v) => famMembro(v)); }
const I_FAM_CASA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/></svg>';
const I_FAM_CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
// avatar com o Cifrão: forma (as do mascote), enquadramento (de perto, espiando, inteiro) e o fundo na cor da pessoa
const FAM_FORMAS = [['cifrao', 'Cifrão'], ['moeda', 'Moeda'], ['coracao', 'Coração'], ['balao', 'Balão'], ['seta', 'Seta'], ['cadeado', 'Cadeado'], ['mais', 'Mais'], ['ampulheta', 'Ampulheta']];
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
  const pes = famFiltro(); if (!pes.length || !S.plans) return fn();
  const rp = S.plan; const rps = S.plans; const fp = {}; Object.keys(rps).forEach((y) => { fp[y] = E.planoDaPessoa(rps[y], pes); });
  S.famReal = rps; S.plans = fp; S.plan = rp ? fp[rp.year] || E.planoDaPessoa(rp, pes) : rp; S.pesFiltro = pes;
  try { return fn(); } finally { S.plan = rp; S.plans = rps; S.pesFiltro = null; S.famReal = null; }
}
const famPlanoReal = () => (S.famReal ? S.famReal[S.year] : S.plan);
const famFiltroNome = () => famFiltro().map((id) => famPrim(famMembro(id))).join(' e ');

/* ---------- filtro de pessoas: no mesmo balão do período (App e computador) ---------- */
function famFiltroHtml() {
  if (!famAtiva()) return ''; const f = famFiltro();
  const b = (m) => { const on = f.includes(m.id); return `<button type="button" class="fam-fp${on ? ' on' : ''}" data-act="fam-filtro" data-v="${m.id}" aria-pressed="${on}" style="--fc:${esc(m.cor)}">${famAv(m)}<small>${esc(famPrim(m))}</small></button>`; };
  return `<div class="fam-fsel"><div class="fam-fsel-h"><b>De quem</b><button type="button" class="fam-fsel-t${f.length ? '' : ' on'}" data-act="fam-filtro" data-v="" aria-pressed="${!f.length}">Todos</button></div>
    <div class="fam-fsel-l" role="group" aria-label="Ver de quem">${famMembros().map(b).join('')}${b(FAM_CASA)}</div>
    <p class="fam-fsel-d">${f.length ? `Mostrando só ${esc(famFiltroNome())}. Toque em mais pessoas para somar.` : 'Toque numa ou mais pessoas para ver só o que é delas.'}</p></div>`;
}
// selinho com os rostos escolhidos sobre o botão do calendário
function famBadge() { const f = famFiltro(); return f.length ? `<span class="fam-badge" aria-hidden="true">${f.slice(0, 3).map((id) => famAv(famMembro(id))).join('')}</span>` : ''; }
// faixa discreta lembrando o filtro, com o X para voltar a todos
function famAvisoFiltro() { const f = famFiltro(); return f.length ? `<button type="button" class="fam-aviso" data-act="fam-filtro" data-v="" aria-label="Voltar a ver todos">${f.slice(0, 3).map((id) => famAv(famMembro(id), 'mini')).join('')}<span>Vendo só <b>${esc(famFiltroNome())}</b></span><i aria-hidden="true">${I.x}</i></button>` : ''; }

/* ---------- "De quem é" no topo de todo formulário ---------- */
function famQuemTopo(o, gasto, rot) {
  if (!famAtiva()) return ''; o = o || {}; const f = famFiltro();
  const v = o.id ? (o.pessoa && famMembro(o.pessoa) ? o.pessoa : '') : f.length === 1 ? (f[0] === 'familia' ? '' : f[0]) : 'eu';
  const op = (m) => { const id = m.id === 'familia' ? '' : m.id; return `<label class="fam-pq" style="--fc:${esc(m.cor)}"><input type="radio" name="pessoa" value="${id}" ${v === id ? 'checked' : ''}><span>${famAv(m, 'g')}<small>${esc(famPrim(m))}</small></span></label>`; };
  return `<fieldset class="fam-para"><legend>${esc(rot || (gasto ? 'De quem é este gasto?' : 'De quem é?'))}</legend><div class="fam-para-l">${famMembros().map(op).join('')}${op(FAM_CASA)}</div>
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
  const p = famPlanoReal(); if (!p) return null; const ctx = E.ctxAno(S.famReal || S.plans, S.year, 0, (S.profile || {}).patrimonioAno);
  return E.divisaoFamilia(p, famMembros().map((m) => m.id), de, ate, ctx.carry);
}
// barra única em fatias (uma por pessoa, na cor dela) e a legenda
function famBarraHtml(D) {
  const ps = famMembros().map((m) => [m, D.porPessoa[m.id] || 0]).concat([[FAM_CASA, D.compartilhado]]); const tot = Math.max(0.01, D.total);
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

/* ---------- tela Família (App e, pela folha, o computador) ---------- */
function basTelaFamilia() {
  if (!temRecurso('familia')) return basDet('Família', famVitrineHtml());
  const f = famDados(); const ms = famMembros(); const D = famAtiva() ? famDiv(S.mes, S.mes) : null;
  const hero = `<section class="fam-hero">${famPilha(ms, 5, 'xl')}<h2>${ms.length > 1 ? 'Sua família' : 'Planejem juntos'}</h2><p>${ms.length > 1 ? `${ms.length} pessoas · cada lançamento com o seu dono` : 'Separe os gastos, entradas e investimentos de cada pessoa da casa.'}</p></section>`;
  const papel = (m) => (m.id === 'eu' ? 'Você · titular' : (FAM_PAPEIS.find((x) => x[0] === m.papel) || FAM_PAPEIS[3])[1]);
  const pessoas = `<section class="card fam-sec"><header class="fam-sec-h"><b>Pessoas</b><small>Você anota por elas</small></header><ul class="fam-ps">${ms.map((m) => `<li><button class="fam-ps-b" ${basIr('familia-pessoa', { id: m.id })}>${famAv(m, 'g')}<span class="fam-ps-n"><b>${esc(m.nome)}</b><small>${esc(papel(m))}</small></span>${D ? `<span class="fam-ps-v"><b>${brl0(D.porPessoa[m.id] || 0)}</b><small>em ${esc(MES[S.mes])}</small></span>` : ''}${I.chev}</button></li>`).join('')}
      ${ms.length < 8 ? `<li><button class="fam-ps-b fam-ps-add" ${basIr('familia-pessoa', { id: '' })}><span class="fam-av g fam-mais" aria-hidden="true"><span class="av">+</span></span><span class="fam-ps-n"><b>Adicionar pessoa</b><small>Cônjuge, filhos, pais</small></span></button></li>` : ''}</ul></section>`;
  const quem = D ? `<section class="card fam-sec"><header class="fam-sec-h"><b>Quem gastou o quê</b><small>${esc(MES_LONGO[S.mes])}</small></header>${famQuemHtml(S.mes, S.mes)}</section>` : '';
  const modos = `<section class="fam-modos"><p class="fam-sec-k">Dois jeitos de usar</p>
      <div class="fam-modo on"><span class="fam-modo-ic" aria-hidden="true">${I_FAM_CASA}</span><span><b>Pessoas que você cuida</b><small>Você cadastra e anota por elas (filhos, quem não usa o app). Tudo fica na sua conta.</small></span><em>Ativo</em></div>
      <div class="fam-modo"><span class="fam-modo-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19c0-3 2-5 5-5M21 19c0-3-2-5-5-5"/></svg></span><span><b>Juntar contas</b><small>Cada um com o próprio login; vocês veem a soma, e ninguém mexe nos dados do outro. Convite por link.</small></span><em class="breve">Em breve</em></div></section>`;
  const lig = ms.length > 1 ? `<section class="card fam-sec fam-lig"><label class="bas-op bas-sw">${basNome('Usar a família', f.ligada ? 'Ligada: "de quem é" aparece em todo lançamento.' : 'Desligada: suas telas ficam como antes.')}<span class="wg-sw"><input type="checkbox" data-fam="ligada" ${f.ligada ? 'checked' : ''}><span></span></span></label></section>` : '';
  return basDet('Família', `${hero}${pessoas}${quem}${modos}${lig}`);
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
      <p class="fam-pf-k">Forma do Cifrão</p><div class="fam-pf-formas" role="radiogroup" aria-label="Forma">${FAM_FORMAS.map(([v, l]) => `<button type="button" class="${ac.tipo === 'cif' && cifEsc.forma === v ? 'on' : ''}" data-act="fam-forma" data-v="${v}" aria-label="${l}" aria-pressed="${ac.tipo === 'cif' && cifEsc.forma === v}">${famCifHtml({ forma: v, pose: 'inteiro' }, true)}</button>`).join('')}</div>
      <p class="fam-pf-k">Enquadramento</p><div class="seg fam-pf-poses" role="radiogroup" aria-label="Enquadramento">${FAM_POSES.map(([v, l]) => `<button type="button" class="${cifEsc.pose === v ? 'on' : ''}" data-act="fam-pose" data-v="${v}" aria-pressed="${cifEsc.pose === v}">${l}</button>`).join('')}</div>
      <p class="fam-pf-k">Cor do fundo</p>
      <div class="fam-pf-cores" role="radiogroup" aria-label="Cor">${FAM_CORES.map((c) => `<button type="button" class="${c === m.cor ? 'on' : ''}" style="--c:${c}" data-act="fam-cor" data-v="${c}" aria-label="Cor" aria-pressed="${c === m.cor}"></button>`).join('')}</div>
      ${titular ? '' : `<p class="fam-pf-k">Quem é</p><div class="bas-chips fam-pf-papel">${FAM_PAPEIS.map(([v, l]) => `<label class="bas-chip"><input type="radio" name="papel" value="${v}" ${v === (m.papel || 'outro') ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`}
      ${m0 && !titular ? `<button type="button" class="fam-pf-del" data-act="fam-del" data-id="${m0.id}">Tirar ${esc(famPrim(m0) || 'esta pessoa')} da família</button><p class="fam-pf-dica">Os lançamentos dela continuam, como da casa.</p>` : ''}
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
function famVitrineHtml() {
  return `<section class="fam-hero fam-vit"><span class="fam-pilha xl" aria-hidden="true">${FAM_CORES.slice(0, 3).map((c, i) => `<span class="fam-av" style="--fc:${c}"><span class="av">${'ABC'[i]}</span></span>`).join('')}</span>
    <h2>Planejem em família</h2><p>Os gastos, entradas e sonhos de cada pessoa da casa, quem gastou o quê e quem deve a quem nos gastos divididos.</p>
    <button class="btn primary" data-act="upgrade" data-plano="completo">Conhecer o plano ${esc(nomePlano('completo'))}</button></section>`;
}
// painel do computador: um resumo e o atalho para a tela Família
function famAdmHtml() {
  const ms = famMembros();
  return `<section class="dr-sec fam-adm"><h3>Família</h3><p class="mmsg">Separe os gastos, entradas e investimentos de cada pessoa da casa.</p>
    <button class="fam-adm-b" data-act="fam-abrir">${famPilha(ms, 4)}<span><b>${ms.length > 1 ? `${ms.length} pessoas` : 'Adicionar pessoas'}</b><small>${temRecurso('familia') ? 'Pessoas, cores e fotos' : `Plano ${esc(nomePlano('completo'))}`}</small></span>${I.chev}</button></section>`;
}
function famAcao(act, ds) {
  if (!/^fam-/.test(act)) return false;
  if (act === 'fam-filtro') { const v = ds.v || ''; const f = famFiltro(); S.pessoas = !v ? [] : f.includes(v) ? f.filter((x) => x !== v) : f.concat(v); render(); if (typeof basPeriodoRepinta === 'function') basPeriodoRepinta(); return true; }
  if (act === 'fam-pessoa') { S.pessoas = ds.v ? [ds.v] : []; render(); return true; }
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
    if (S.famDel !== m.id) { S.famDel = m.id; toast('Toque de novo para tirar. Os lançamentos continuam, como da casa.'); return true; }
    F.membros = F.membros.filter((x) => x !== m); S.famDel = null; famSoltar(m.id); S.pessoas = (S.pessoas || []).filter((x) => x !== m.id); touch('profile'); basFechar(); toast('Pessoa tirada da família.'); return true;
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
