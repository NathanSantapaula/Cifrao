/* Família: pessoas dentro da mesma conta (plano Assessoria, recurso `familia`).
   S.profile.familia = { ligada, membros: [{ id, nome, cor, avatar, papel }] }; o titular (id 'eu') é sempre o primeiro.
   Cada gasto, entrada, ativo e objetivo pode ter `pessoa` (id do membro; vazio = da família) e, nos gastos, `dividido`.
   O filtro global (S.pessoa) troca S.plan e S.plans por cópias filtradas (E.planoDaPessoa) só durante o render(). */
'use strict';
const FAM_CORES = ['#1c3cf0', '#FF6B2C', '#7C3AED', '#06B6D4', '#F5B700', '#E8457A', '#22A06B', '#64748B'];
const FAM_PAPEIS = [['titular', 'Titular'], ['conjuge', 'Cônjuge'], ['filho', 'Filho ou filha'], ['outro', 'Outra pessoa']];
function famDados() {
  const p = S.profile || {}; if (!p.familia || typeof p.familia !== 'object') p.familia = { ligada: false, membros: [] };
  const f = p.familia; if (!Array.isArray(f.membros)) f.membros = [];
  if (!f.membros.length || f.membros[0].id !== 'eu') { f.membros = f.membros.filter((m) => m.id !== 'eu'); f.membros.unshift({ id: 'eu', nome: '', cor: FAM_CORES[0], papel: 'titular' }); }
  return f;
}
// o titular usa o nome e a foto do perfil enquanto não tiver os próprios
function famMembros() { const f = famDados(); const p = S.profile || {}; return f.membros.map((m) => (m.id === 'eu' ? Object.assign({}, m, { nome: m.nome || p.apelido || String(p.nome || '').split(' ')[0] || 'Você', avatar: m.avatar || p.avatar }) : m)); }
const famMembro = (id) => famMembros().find((m) => m.id === id) || null;
const famAtiva = () => !!(S.profile && temRecurso('familia') && famDados().ligada && famDados().membros.length > 1);
function famFiltro() { if (!famAtiva()) return ''; const v = S.pessoa || ''; return v === 'familia' || famMembro(v) ? v : ''; }
function famAv(m, cls) { return m ? `<span class="fam-av${cls ? ' ' + cls : ''}" style="--fc:${esc(m.cor || FAM_CORES[0])}">${avatarHtml({ nome: m.nome, avatar: m.avatar })}</span>` : ''; }
const famNome = (id) => { const m = famMembro(id); return m ? m.nome : 'Família'; };

// desenha com o plano filtrado pela pessoa escolhida; fora do desenho, S.plan volta a ser o de verdade (o que se grava)
function famComFiltro(fn) {
  const pes = famFiltro(); if (!pes || !S.plans) return fn();
  const rp = S.plan; const rps = S.plans; const fp = {}; Object.keys(rps).forEach((y) => { fp[y] = E.planoDaPessoa(rps[y], pes); });
  S.famReal = rps; S.plans = fp; S.plan = rp ? fp[rp.year] || E.planoDaPessoa(rp, pes) : rp; S.pesFiltro = pes;
  try { return fn(); } finally { S.plan = rp; S.plans = rps; S.pesFiltro = ''; S.famReal = null; }
}
const famPlanoReal = () => (S.famReal ? S.famReal[S.year] : S.plan);

// seletor global (Todos, cada pessoa, Juntos), ao lado do período
function famSeletorHtml(cls) {
  if (!famAtiva()) return ''; const v = famFiltro();
  const b = (id, rot, av) => `<button type="button" class="fam-sel-b${v === id ? ' on' : ''}" data-act="fam-pessoa" data-v="${id}" aria-pressed="${v === id}" title="${esc(rot)}">${av || ''}<span>${esc(rot)}</span></button>`;
  return `<div class="fam-sel${cls ? ' ' + cls : ''}" role="group" aria-label="Ver de quem">${b('', 'Todos', `<span class="fam-av fam-todos" aria-hidden="true">${famMembros().slice(0, 3).map((m) => `<i style="--fc:${esc(m.cor)}"></i>`).join('')}</span>`)}${famMembros().map((m) => b(m.id, m.nome.split(' ')[0], famAv(m))).join('')}${b('familia', 'Juntos', '<span class="fam-av fam-junto" aria-hidden="true">∞</span>')}</div>`;
}
// fichas de "De quem é" nos formulários (radio `pessoa`, vazio = da família) e "Dividir igualmente" nos gastos
function famFichasHtml(o, gasto) {
  if (!famAtiva()) return ''; o = o || {}; const v = o.pessoa && famMembro(o.pessoa) ? o.pessoa : (o.pessoa == null && S.pessoa && famMembro(S.pessoa) ? S.pessoa : '');
  const f = (id, rot, av) => `<label class="fam-ficha"><input type="radio" name="pessoa" value="${id}" ${v === id ? 'checked' : ''}><span>${av}${esc(rot)}</span></label>`;
  return `<fieldset class="fam-fs"><legend>${gasto ? 'Quem pagou' : 'De quem é'}</legend><div class="fam-fichas">${f('', 'Família', '<span class="fam-av fam-junto" aria-hidden="true">∞</span>')}${famMembros().map((m) => f(m.id, m.nome.split(' ')[0], famAv(m))).join('')}</div>
    ${gasto ? `<label class="fam-div"><input type="checkbox" name="dividido" ${o.dividido ? 'checked' : ''}><span><b>Dividir igualmente</b><small>Entra no acerto de quem deve a quem.</small></span></label>` : ''}</fieldset>`;
}
// grava o dono escolhido (só quando o formulário tinha as fichas)
function famAplicar(obj, d) {
  if (!obj || !d || !('pessoa' in d)) return obj;
  if (d.pessoa && famMembro(d.pessoa)) obj.pessoa = d.pessoa; else delete obj.pessoa;
  if (d.dividido && obj.pessoa) obj.dividido = true; else delete obj.dividido;
  return obj;
}
// selo pequeno de quem é, nas listas
function famSelo(x) { if (!famAtiva() || !x || !x.pessoa) return ''; const m = famMembro(x.pessoa); return m ? famAv(m, 'mini') : ''; }

/* Quem gastou o quê: total de cada pessoa, o da família e o acerto dos divididos (sempre com o plano inteiro, sem o filtro) */
function famQuemHtml(de, ate) {
  if (!famAtiva()) return '';
  const p = famPlanoReal(); if (!p) return ''; const ms = famMembros(); const ctx = E.ctxAno(S.famReal || S.plans, S.year, 0, (S.profile || {}).patrimonioAno);
  const D = E.divisaoFamilia(p, ms.map((m) => m.id), de, ate, ctx.carry); const max = Math.max(1, D.compartilhado, ...Object.values(D.porPessoa));
  const lin = (av, nome, v, cor) => `<li><span class="fam-q-n">${av}<b>${esc(nome)}</b></span><span class="fam-q-t"><i style="width:${(v / max * 100).toFixed(1)}%;--fc:${esc(cor)}"></i></span><b class="fam-q-v">${brl0(v)}</b></li>`;
  const acertos = D.acertos.length ? D.acertos.map((a) => `<li class="fam-ac">${famAv(famMembro(a.de), 'mini')}<span><b>${esc(famNome(a.de).split(' ')[0])}</b> deve <b>${brl(a.valor)}</b> a <b>${esc(famNome(a.para).split(' ')[0])}</b></span>${famAv(famMembro(a.para), 'mini')}</li>`).join('')
    : '<li class="fam-ac ok"><span>Tudo acertado: nenhum gasto dividido em aberto.</span></li>';
  return `<div class="fam-q"><ul class="fam-q-l">${ms.map((m) => lin(famAv(m), m.nome, D.porPessoa[m.id] || 0, m.cor)).join('')}${lin('<span class="fam-av fam-junto" aria-hidden="true">∞</span>', 'Da família', D.compartilhado, 'var(--accent)')}</ul>
    <p class="fam-q-k">Acerto dos gastos divididos</p><ul class="fam-q-ac">${acertos}</ul></div>`;
}
// resumo curto da família (Início do App e Hoje): avatares com o gasto de cada um
function famResumoHtml(de, ate) {
  if (!famAtiva()) return ''; const p = famPlanoReal(); if (!p) return ''; const ms = famMembros();
  const D = E.divisaoFamilia(p, ms.map((m) => m.id), de, ate);
  return `<div class="fam-res">${ms.map((m) => `<button type="button" class="fam-res-p" data-act="fam-pessoa" data-v="${m.id}">${famAv(m)}<small>${esc(m.nome.split(' ')[0])}</small><b>${brl0(D.porPessoa[m.id] || 0)}</b></button>`).join('')}
    <span class="fam-res-p">${'<span class="fam-av fam-junto" aria-hidden="true">∞</span>'}<small>Juntos</small><b>${brl0(D.compartilhado)}</b></span></div>${D.acertos.length ? `<p class="fam-res-ac">${esc(famNome(D.acertos[0].de).split(' ')[0])} deve ${brl(D.acertos[0].valor)} a ${esc(famNome(D.acertos[0].para).split(' ')[0])}</p>` : ''}`;
}

/* Editor dos membros: o mesmo no App (tela `familia`) e no painel do computador (Planejamento › Família) */
function famAdmHtml() {
  if (!temRecurso('familia')) return famVitrineHtml();
  const f = famDados(); const ms = famMembros(); const pres = avColecao().filter((a) => !a.src).slice(0, 3);
  const card = (m, i) => `<li class="fam-m" style="--fc:${esc(m.cor)}">
      <div class="fam-m-h">${famAv(m, 'g')}<input class="fam-m-nome" data-fam="nome" data-id="${m.id}" value="${esc(i === 0 ? f.membros[0].nome || '' : m.nome)}" placeholder="${esc(i === 0 ? m.nome : 'Nome')}" aria-label="Nome" maxlength="30">
        ${i ? `<button type="button" class="fam-m-x" data-act="fam-del" data-id="${m.id}" aria-label="Tirar ${esc(m.nome)}">${I.x}</button>` : '<small class="fam-m-tit">Titular</small>'}</div>
      <div class="fam-m-cores" role="radiogroup" aria-label="Cor de ${esc(m.nome)}">${FAM_CORES.map((c) => `<button type="button" class="${c === m.cor ? 'on' : ''}" style="--fc:${c}" data-act="fam-cor" data-id="${m.id}" data-v="${c}" aria-label="Cor ${c}" aria-pressed="${c === m.cor}"></button>`).join('')}</div>
      <div class="fam-m-avs"><label class="fam-m-foto${f.membros[i].avatar && f.membros[i].avatar.tipo === 'foto' ? ' on' : ''}" aria-label="Pôr uma foto"><input type="file" accept="image/*" data-fam="foto" data-id="${m.id}" hidden>${I_FAM_CAM}</label><button type="button" class="${!f.membros[i].avatar ? 'on' : ''}" data-act="fam-av" data-id="${m.id}" data-v="" aria-label="Só a inicial">${esc((m.nome || '?').charAt(0).toUpperCase())}</button>${pres.map((a) => `<button type="button" class="${f.membros[i].avatar && f.membros[i].avatar.id === a.id ? 'on' : ''}" data-act="fam-av" data-id="${m.id}" data-v="${a.id}" aria-label="${esc(a.nome)}">${avSvg(a.id, m.nome)}</button>`).join('')}
        ${i ? `<select data-fam="papel" data-id="${m.id}" aria-label="Papel">${FAM_PAPEIS.slice(1).map(([v, l]) => `<option value="${v}" ${m.papel === v ? 'selected' : ''}>${l}</option>`).join('')}</select>` : ''}</div></li>`;
  return `<section class="dr-sec fam-adm"><h3>Família</h3><p class="mmsg">Cada pessoa com o seu nome e a sua cor. Nos gastos, entradas, investimentos e sonhos, escolha de quem é; no alto das telas, veja tudo junto ou de uma pessoa só.</p>
    <label class="fam-lig"><input type="checkbox" data-fam="ligada" ${f.ligada ? 'checked' : ''}><span><b>Usar a família</b><small>${f.ligada ? 'Ligada: as fichas de quem é aparecem nos formulários.' : 'Desligada: nada muda nas suas telas.'}</small></span></label>
    <ul class="fam-ms">${ms.map(card).join('')}</ul>
    ${ms.length < 8 ? '<button type="button" class="btn fam-add" data-act="fam-add">+ Adicionar pessoa</button>' : ''}</section>`;
}
function famVitrineHtml() {
  return `<section class="dr-sec fam-adm fam-vit"><h3>Família</h3><div class="fam-vit-c"><span class="fam-vit-avs" aria-hidden="true"><i style="--fc:${FAM_CORES[0]}"></i><i style="--fc:${FAM_CORES[1]}"></i><i style="--fc:${FAM_CORES[2]}"></i></span>
    <b>Planejem juntos</b><p>Gastos, entradas e sonhos de cada pessoa da casa, quem gastou o quê e quem deve a quem nos gastos divididos.</p>
    <button class="btn primary" data-act="upgrade" data-plano="completo">Conhecer o plano ${esc(nomePlano('completo'))}</button></div></section>`;
}
function famAcao(act, ds) {
  if (!/^fam-/.test(act)) return false;
  if (act === 'fam-pessoa') { S.pessoa = ds.v || ''; render(); return true; }
  const f = famDados(); const m = f.membros.find((x) => x.id === ds.id);
  if (act === 'fam-add') { const usadas = f.membros.map((x) => x.cor); f.membros.push({ id: 'p' + uid(), nome: '', cor: FAM_CORES.find((c) => !usadas.includes(c)) || FAM_CORES[f.membros.length % FAM_CORES.length], papel: f.membros.length === 1 ? 'conjuge' : 'filho' }); f.ligada = true; }
  else if (act === 'fam-del' && m && m.id !== 'eu') { if (S.famDel !== m.id) { S.famDel = m.id; toast('Toque de novo para tirar. Os lançamentos dela voltam para a família.'); return true; } f.membros = f.membros.filter((x) => x !== m); S.famDel = null; famSoltar(m.id); if (S.pessoa === m.id) S.pessoa = ''; }
  else if (act === 'fam-cor' && m) m.cor = ds.v;
  else if (act === 'fam-av' && m) { if (ds.v) m.avatar = { tipo: 'preset', id: ds.v }; else delete m.avatar; }
  else return true;
  touch('profile'); famRedesenha(); return true;
}
// quem sai da família: os itens dela ficam da família (nada some)
function famSoltar(id) {
  Object.keys(S.plans || {}).forEach((y) => { const p = S.plans[y]; let mudou = false; ['rendas', 'despesas', 'lancamentos', 'ativos'].forEach((k) => (p[k] || []).forEach((x) => { if (x.pessoa === id) { delete x.pessoa; delete x.dividido; mudou = true; } })); if (mudou) { p.updatedAt = Date.now(); if (+y === S.year) touch('plan'); else if (typeof savePlanNow === 'function') savePlanNow(+y); } });
  ((S.profile || {}).objetivos || []).forEach((o) => { if (o.pessoa === id) delete o.pessoa; });
}
const I_FAM_CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function famChange(t) {
  const f = famDados();
  if (t.dataset.fam === 'foto') { const fl = t.files && t.files[0]; t.value = ''; const id = t.dataset.id; if (!fl) return;
    fotoParaAvatar(fl).then((av) => { const x = famDados().membros.find((y) => y.id === id); if (!x) return; x.avatar = { tipo: 'foto', data: av }; touch('profile'); famRedesenha(); }).catch(() => toast('Não deu para usar essa foto. Tente outra.')); return; } const m = f.membros.find((x) => x.id === t.dataset.id);
  if (t.dataset.fam === 'ligada') f.ligada = t.checked; else if (t.dataset.fam === 'nome' && m) m.nome = t.value.trim().slice(0, 30); else if (t.dataset.fam === 'papel' && m) m.papel = t.value; else return;
  touch('profile'); famRedesenha();
}
function famRedesenha() { if (S.adminOpen && typeof renderAdmin === 'function') renderAdmin(); render(); }
// App: tela Família (Perfil › Família)
function basTelaFamilia() {
  const quem = famAtiva() ? `<section class="card fam-card"><h2 class="fam-card-t">Quem gastou o quê em ${esc(MES_LONGO[S.mes])}</h2>${famQuemHtml(S.mes, S.mes)}</section>` : '';
  return basDet('Família', `${quem}<div class="card fam-card">${famAdmHtml()}</div>`);
}
