/* Ações do assistente: a IA (ou o entendimento local, sem internet) PROPÕE anotar um gasto, uma entrada, um aporte,
   mudar a meta ou um limite, ou abrir uma tela. Aqui a proposta é conferida, vira um cartão no chat e na conversa por voz
   (Confirmar / Editar / Cancelar) e só é gravada depois do Confirmar, pelas mesmas regras dos formulários (basSalvar, basico.js). */
'use strict';
const IAX_TELAS = { inicio: ['o Início', 'inicio', '', 'geral'], gastos: ['Gastos', 'gastos', '', 'despesas'], investimentos: ['Patrimônio', 'investir', '', 'inv'], entradas: ['Entradas', 'inicio', 'entradas', 'rendas'],
  sonhos: ['Sonhos', 'inicio', 'sonhos', 'geral'], cartoes: ['Cartões', 'gastos', 'cartoes', 'despesas'], limites: ['Limites', 'perfil', 'planejamento', 'despesas'], planejamento: ['Planejamento', 'perfil', 'planejamento', 'geral'],
  carteira: ['Carteira', 'investir', 'carteira', 'cart'], proventos: ['Proventos', 'investir', 'proventos', 'pro'], avisos: ['Avisos', 'inicio', 'avisos-tela', 'geral'], resumo: ['Resumo do mês', 'inicio', 'resumo', 'geral'], saude: ['Saúde financeira', 'inicio', 'saude', 'geral'] };
const iaxTxt = (x, n) => String(x == null ? '' : x).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n || 40);
const iaxMes = () => (S.year === NOW_Y ? NOW_M : S.mes);
// categorias que o app conhece (as fixas e as que a pessoa já usou); vão para a IA escolher entre elas
function iaxAreas() {
  const p = S.plan; if (!p) return [];
  return [...new Set(BAS_AREAS.concat((p.despesas || []).map((x) => x.area), (p.lancamentos || []).map((x) => x.area), Object.keys((p.settings && p.settings.limites) || {}), ['Outros']).filter(Boolean))].slice(0, 30);
}
function iaxAtivo(nome) {
  const L = (S.plan && S.plan.ativos) || []; const n = E.norm(nome || '');
  if (!n) return L.length === 1 ? L[0] : null;
  return L.find((a) => E.norm(a.nome) === n) || L.find((a) => E.norm(a.nome).includes(n) || n.includes(E.norm(a.nome))) || null;
}

const iaxAtivoId = (id) => ((S.plan && S.plan.ativos) || []).find((x) => x.id === id);

/* entendimento local de pedidos simples ("gastei 45 no mercado", "recebi 3 mil de salário", "aportei 500 no CDB",
   "muda minha meta para 800", "limite de lazer 300"); só com um valor dito. Sem estado: testado em tests/acoes.test.js */
const IAX_VERBO = '(anota|anote|anotar|lanca|lance|lancar|registra|registre|registrar|coloca|coloque|adiciona|adicione)';
const IAX_MUDA = /\b(muda|mude|mudar|altera|altere|alterar|coloca|coloque|colocar|define|defina|definir|ajusta|ajuste|ajustar|passa|passe|quero|bota|bote|aumenta|aumente|diminui|diminua|baixa|baixe|sobe|suba)\b/;
function iaxEntender(q, hoje, areas) {
  const t = ' ' + E.norm(q).replace(/[^a-z0-9$.,\s]/g, ' ').replace(/[.,](?!\d)/g, ' ').replace(/\s+/g, ' ') + ' '; const v = E.iaValor(q); if (!(v > 0)) return null;
  const tem = (re) => re.test(t); const vb = (alvo) => new RegExp(`\\b${IAX_VERBO}\\b.*\\b${alvo}`).test(t);
  // contar o que houve não é pedir: "Passei R$ 300 do limite. E agora?", "Gastei 200 a mais do que entrou. O que corto?" (pergunta só vale como pedido com o verbo: "pode anotar 45 no mercado?")
  if ((/\?/.test(q) && !new RegExp(`\\b${IAX_VERBO}\\b`).test(t) && !IAX_MUDA.test(t)) || /\b(passei|passou|estour[a-z]+|ultrapass[a-z]+|a mais (do )?que)\b/.test(t)) return null;
  // o que vem depois do valor, sem preposição: "gastei 45 no mercado" → "mercado"
  const i = q.search(/\d/); const resto = i < 0 ? '' : q.slice(i).replace(/^[\d.,]+\s*(mil|k)?\s*(reais|real|conto|contos|pila)?/i, '');
  const depois = iaxTxt(resto.replace(/^[\s,]*(no|na|nos|nas|em|com|de|do|da|dos|das|pro|pra|para o|para a|para|pelo|pela)\s+/i, '').replace(/\s*\b(hoje|ontem|anteontem)\b.*$/i, '').replace(/[.!?]+$/, ''));
  const Cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const area = (areas || []).find((a) => a !== 'Outros' && t.includes(' ' + E.norm(a) + ' ')) || '';
  if (tem(/\bmeta\b/) && (IAX_MUDA.test(t) || vb('meta'))) return { tipo: 'mudar_meta_aporte', valor: v };
  if (tem(/\blimite\b/) && (IAX_MUDA.test(t) || vb('limite') || /\blimite\b[^\d]*\d/.test(t))) {
    // categoria que o app ainda não conhece vai pelo nome dito: sem isto, o limite do MÊS é que mudava
    const dita = area ? '' : (/\blimite (?:de gastos? )?(?:de|da|do|dos|das|com|em|no|na|pra|para)(?: o| a)? ([a-z][a-z ]*?) (?:(?:para|pra|por|em|de|a) )?(?:r\$ ?)?\d/.exec(t) || [])[1] || '';
    return { tipo: 'mudar_limite', valor: v, categoria: area || (/^(gastos?|mes|mensal|geral|total|tudo|r)\b/.test(dita) ? '' : Cap(dita)) };
  }
  if (tem(/\b(aportei|investi|apliquei)\b/) || vb('(aporte|investimento)')) return { tipo: 'anotar_aporte', valor: v, ativo: depois };
  if (tem(/\b(dividendo|provento|rendimento|jcp)/)) return null; // proventos ficam com o formulário de proventos
  if (tem(/\b(recebi|ganhei|entrou|caiu)\b/) || vb('(entrada|renda|salario)')) return { tipo: 'anotar_entrada', valor: v, fonte: Cap(depois.replace(/^(meu|minha|o|a)\s+/i, '')) };
  if (tem(/\b(gastei|paguei|comprei|torrei)\b/) || vb('(gasto|despesa|compra)') || new RegExp(`\\b${IAX_VERBO} (r\\$ ?)?\\d`).test(t)) {
    const d = new Date(hoje + 'T12:00:00'); const dd = tem(/\banteontem\b/) ? 2 : tem(/\bontem\b/) ? 1 : 0; d.setDate(d.getDate() - dd);
    const dia = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { tipo: 'anotar_gasto', valor: v, descricao: Cap(depois), categoria: area, dia };
  }
  return null;
}
// em outro idioma, a data e a hora vêm traduzidas e o que lembrar fica como a pessoa escreveu (linguas.js)
const iaxLembrete = (q, cru) => { const c = idiomaAtual(), a0 = S.plan && lbrEntender(q, hojeISO()), a = a0 && c !== 'pt' ? lbrEntender(Linguas.pt(cru, c, null, 'lembrete'), hojeISO()) || a0 : a0, ok = a && iaxValidar([a])[0]; return ok ? { texto: a.semDia ? 'Lembro, sim. Quando?' : 'Combinado. Confira e confirme.', acao: ok } : null; };
function iaxLocal(q) {
  if (!S.plan) return null; const a = iaxEntender(q, basHoje(), iaxAreas()); const ok = a && iaxValidar([a])[0];
  return ok ? { texto: 'Entendi! Confira e confirme aqui embaixo.', acao: ok } : null;
}
// confere a proposta (da nuvem ou local) antes de mostrar: valor positivo e razoável, categoria conhecida, ativo existente
function iaxValidar(lista) {
  if (!S.plan || !Array.isArray(lista)) return []; const areas = iaxAreas(); const acha = (x) => areas.find((a) => E.norm(a) === E.norm(x || '')) || '';
  const out = [];
  lista.slice(0, 3).forEach((a0) => { const a = a0 || {}; const v = Math.round(+a.valor * 100) / 100; const okV = v > 0 && v <= 1e6; const tipo = a.tipo;
    if (tipo === 'anotar_gasto' && okV) { const desc = iaxTxt(a.descricao); let cat = acha(a.categoria);
      if (!cat && desc && typeof FPIngest !== 'undefined') cat = acha(FPIngest.classificar({ descricao: desc, valor: -v }).area);
      out.push({ tipo, valor: v, descricao: desc, categoria: cat || 'Outros', dia: /^\d{4}-\d{2}-\d{2}$/.test(a.dia || '') && E.parseDataISO(a.dia) ? a.dia : basHoje() }); }
    else if (tipo === 'anotar_entrada' && okV) out.push({ tipo, valor: v, fonte: iaxTxt(a.fonte) || 'Outras entradas' });
    else if (tipo === 'anotar_aporte' && okV && temRecurso('aporte_simples')) { const at = iaxAtivo(a.ativo); out.push({ tipo, valor: v, ativo: at ? at.nome : iaxTxt(a.ativo), ativoId: at ? at.id : '' }); }
    else if (tipo === 'mudar_meta_aporte' && okV) out.push({ tipo, valor: v });
    else if (tipo === 'mudar_limite' && okV) out.push({ tipo, valor: v, categoria: acha(a.categoria) || iaxTxt(a.categoria) }); // limite vale para qualquer categoria, mesmo nova
    else if (tipo === 'criar_lembrete' && E.parseDataISO(a.dia)) out.push({ tipo, texto: iaxTxt(a.texto, 60) || 'Lembrete', dia: a.dia, hora: a.hora || lbHora(a.dia), rep: a.rep || '', semDia: !!a.semDia });
    else if (tipo === 'abrir_tela' && IAX_TELAS[a.tela]) out.push({ tipo, tela: a.tela });
  });
  return out.map((x) => Object.assign(x, { estado: 'pendente' }));
}

/* ---------- cartão de confirmação ---------- */
function iaxDia(iso) {
  const h = basHoje(); if (iso === h) return 'hoje'; const d = new Date(h + 'T12:00:00'); d.setDate(d.getDate() - 1);
  if (iso === `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`) return 'ontem'; const p = iso.split('-'); return `em ${p[2]}/${p[1]}`;
}
// rótulo, ícone, o que o botão faz e o que diz depois de feito
const IAX_ROT = { anotar_gasto: ['Gasto', 'gasto', 'Anotar gasto', 'Gasto anotado'], anotar_entrada: ['Entrada', 'entrada', 'Anotar entrada', 'Entrada anotada'], anotar_aporte: ['Investimento', 'tendencia', 'Registrar', 'Investimento registrado'], mudar_meta_aporte: ['Meta de investir', 'alvo', 'Mudar a meta', 'Meta mudada'], mudar_limite: ['Limite', 'medidor', 'Mudar o limite', 'Limite mudado'], criar_lembrete: ['Lembrete', 'sino', 'Criar lembrete', 'Lembrete criado'], abrir_tela: ['Abrir', 'seta_d', 'Abrir', 'Aberto'] };
const iaxLim = (area) => { const st = S.plan.settings || {}, L = st.limites || {}; return area ? +L[Object.keys(L).find((k) => E.norm(k) === E.norm(area))] || 0 : +st.orcPadrao || 0; };
// embaixo do valor: o que vai acontecer e, quando muda algo, como é hoje
function iaxDiz(a) {
  const mes = MES_LONGO[iaxMes()], hoje = (v) => (a.estado === 'feito' ? '' : v > 0 ? `Hoje é ${brl0(v)}` : 'Hoje não há nenhum');
  switch (a.tipo) {
    case 'anotar_gasto': return [`em ${esc(a.categoria)}, ${iaxDia(a.dia)}`, a.descricao && E.norm(a.descricao) !== E.norm(a.categoria) ? esc(a.descricao) : ''];
    case 'anotar_entrada': return [`de ${esc(a.fonte)}, em ${mes}`, ''];
    case 'anotar_aporte': return [a.ativoId ? `em ${esc(a.ativo)}, ${mes}` : 'em qual investimento?', ''];
    case 'mudar_meta_aporte': return ['por mês, a nova meta de investir', hoje(+S.plan.settings.metaAporte || 0)];
    case 'mudar_limite': return [a.categoria ? `por mês, o novo limite de ${esc(a.categoria)}` : 'por mês, o novo limite de todos os gastos', hoje(iaxLim(a.categoria))];
    case 'criar_lembrete': return [lbQuando({ d: a.dia, h: a.hora, rep: a.rep }), lbNoApp() ? '' : 'No site, ele aparece com o Cifrão aberto.'];
    default: return [a.tela ? IAX_TELAS[a.tela][0] : '', ''];
  }
}
// o que dá para trocar ali mesmo, sem abrir o formulário: categoria do gasto, ativo do aporte e outros valores para o limite
function iaxOps(a) {
  const p = S.plan;
  if (a.tipo === 'criar_lembrete') return a.semDia ? { k: 'dia', rot: 'Quando', L: lbDias().map(([v, t]) => ({ v, t })) } : { k: 'rep', rot: 'Repetir', L: LB_REP.map(([v, t]) => ({ v, t })) };
  if (a.tipo === 'anotar_gasto') { const n = {}; (p.lancamentos || []).slice(-200).forEach((l) => { if (l.area) n[l.area] = (n[l.area] || 0) + 1; }); a.ops = a.ops || [...new Set([a.categoria].concat(Object.keys(n).sort((x, y) => n[y] - n[x]), BAS_AREAS))].slice(0, 5); return { k: 'categoria', rot: 'Categoria', L: a.ops.map((x) => ({ v: x, t: esc(x), ic: basCatIc(x) })) }; }
  if (a.tipo === 'anotar_aporte' && (p.ativos || []).length) { const m = iaxMes(), peso = (x) => (x.ap || []).slice(0, m + 1).reduce((t, v, i) => t + (+v > 0 ? i + 1 : 0), 0); a.ops = a.ops || [a.ativoId].concat(p.ativos.slice().sort((x, y) => peso(y) - peso(x)).map((x) => x.id)).filter((x, i, L) => x && L.indexOf(x) === i).slice(0, 6); return { k: 'ativoId', rot: 'Onde', L: a.ops.map((id) => p.ativos.find((x) => x.id === id)).filter(Boolean).map((x) => ({ v: x.id, t: esc(x.nome) })) }; }
  if (a.tipo === 'mudar_limite' && S.year === NOW_Y) { IAQ_C = {}; const h = iaqHoje(), md = vvMedia([1, 2, 3].map((k) => vvValor({ a: a.categoria || null }, h - k))); a.ops = a.ops || [[a.valor, 'o que você pediu'], [Math.ceil(md / 10) * 10, 'o seu costume'], [Math.ceil(vvValor({ a: a.categoria || null }, h) / 10) * 10, 'cobre este mês']].filter((x, i, L) => x[0] > 0 && L.findIndex((y) => Math.abs(y[0] - x[0]) < 0.05 * x[0]) === i); return a.ops.length > 1 ? { k: 'valor', rot: 'Outros valores', L: a.ops.map((x) => ({ v: x[0], t: brl0(x[0]), s: x[1] })) } : null; }
  return null;
}
function iaxHtml(a, i, k) {
  const R = IAX_ROT[a.tipo] || IAX_ROT.abrir_tela, st = a.estado, [t, l] = iaxDiz(a), ab = a.tipo === 'abrir_tela', falta = a.tipo === 'anotar_aporte' && !a.ativoId, aberto = ['pendente', 'erro'].includes(st), O = aberto ? iaxOps(a) : null; const d = `data-i="${i}" data-k="${k}"`;
  const bt = (act, txt) => `<button type="button" class="esl-g" data-act="${act}" ${d}>${txt}</button>`;
  return `<section class="iax vv" data-estado="${st}" data-iax="${i}-${k}" aria-label="${R[0]}"><div class="vv-vt"><b class="vv-v${a.texto ? ' txt' : ''}">${ab ? t : a.texto ? esc(a.texto) : brl(a.valor)}</b><span class="vm-n">${icn(R[1])}<b>${R[0]}</b></span></div>
    ${ab ? '' : `<p class="vv-t keep" data-iax-t>${t}</p><p class="vv-l keep" data-iax-l${l ? '' : ' hidden'}>${l}</p>`}
    ${!aberto ? `<div class="esl-fim${st === 'feito' ? '' : ' n'}">${icn(st === 'feito' ? 'check' : st === 'editando' ? 'lapis' : 'x')}<span>${st === 'feito' ? R[3] : st === 'editando' ? 'Aberto para você editar' : 'Deixado de lado'}</span></div>`
    : `${O ? eslFichas(O.rot, O.L, a[O.k], `data-act="iax-op" ${d}`) : ''}${a.erro ? `<p class="iax-err" role="alert">${esc(a.erro)}</p>` : ''}
      <button type="button" class="vv-b" data-act="iax-ok" ${d}${falta ? ' disabled' : ''}><span>${R[2]}</span>${icn(ab ? 'seta_d' : 'check')}</button><div class="esl-gs">${modoBasico() && !ab ? bt('iax-ed', falta ? 'Outro ativo' : 'Editar') : ''}${bt('iax-no', 'Agora não')}</div>`}</section>`;
}
const iaxCartoesHtml = (m, i) => m.acoes.map((a, k) => iaxHtml(a, i, k)).join('');

/* ---------- gravar: o mesmo caminho do formulário, com um formulário invisível ---------- */
// empilha a tela do formulário (sem desenhar), chama basSalvar e, se ele recusar, desempilha e devolve a mensagem de erro
function iaxForm(t, campos, o) {
  const f = document.createElement('form'); f.dataset.t = t; f.innerHTML = '<p class="bas-err" hidden></p>';
  Object.keys(campos).forEach((k) => { const x = document.createElement('input'); x.name = k; x.value = campos[k] == null ? '' : String(campos[k]); f.appendChild(x); });
  const topo = Object.assign({ t, volta: window.scrollY }, o); basPilha().push(topo); history.pushState({ bas: basPilha().length }, '');
  try { basSalvar(f); } catch (e) { /* trata como recusa */ }
  if (basTopoPilha() !== topo) return '';
  basPilha().pop(); history.back(); const e = f.querySelector('.bas-err'); return (e && e.textContent) || 'Não deu para gravar agora.';
}
function iaxGravar(a) {
  const v = nf.format(a.valor);
  switch (a.tipo) {
    case 'anotar_gasto': return iaxForm('gasto', { tipo: 'uma', valor: v, desc: a.descricao, area: a.categoria, data: a.dia, inst: '' });
    case 'anotar_entrada': if (S.year === NOW_Y) S.mes = NOW_M; return iaxForm('entrada', { nome: a.fonte, valor: v });
    case 'anotar_aporte': return a.ativoId ? iaxForm('aporte', { modo: 'ex', ativo: a.ativoId, valor: v, op: '1', mes: String(iaxMes()) }) : 'Escolha em qual investimento.';
    case 'mudar_meta_aporte': { const ms = S.plan.metasAporte || []; const c = { valor: v }; for (let k = 0; k < 12; k++) c['m' + k] = ms[k] == null ? '' : nf.format(ms[k]); return iaxForm('meta', c); }
    case 'mudar_limite': return iaxForm('limite', { valor: v }, a.categoria ? { area: a.categoria } : {});
    case 'criar_lembrete': lbGrava({ t: a.texto, d: a.dia, h: a.hora, rep: a.rep }); return '';
    case 'abrir_tela': iaxIr(a.tela); return '';
    default: return 'Ação desconhecida.';
  }
}
function iaxIr(tela) {
  const x = IAX_TELAS[tela]; if (!x) return; S.notifOpen = false;
  if (modoBasico()) { basGuiaIr(x[1], x[2])(); return; }
  if (typeof closeAdmin === 'function') closeAdmin(); S.view = navItems().some((n) => n[0] === x[3]) ? x[3] : 'geral'; render();
}
// Editar: abre o formulário de sempre já preenchido com o que a IA entendeu
function iaxEditar(a) {
  const v = a.valor ? nf.format(a.valor) : ''; const abre = (t, o, campos) => { basAbrir(t, o || {}); iaxPreenche(t, campos); };
  switch (a.tipo) {
    case 'anotar_gasto': return abre('gasto', {}, { valor: v, desc: a.descricao, data: a.dia, area: a.categoria });
    case 'anotar_entrada': return abre('entrada', {}, { valor: v, nome: a.fonte });
    case 'anotar_aporte': return abre('aporte', a.ativoId ? { ativo: a.ativoId } : {}, { valor: v, nome: a.ativoId ? '' : a.ativo });
    case 'mudar_meta_aporte': return abre('meta', {}, { valor: v });
    case 'criar_lembrete': return abre('lembrete', {}, { texto: a.texto, data: a.dia, hora: a.hora, rep: a.rep });
    case 'mudar_limite': return abre('limite', a.categoria ? { area: a.categoria } : {}, { valor: v });
    default: return undefined;
  }
}
function iaxPreenche(t, campos, n) {
  const f = document.querySelector(`.bas-form[data-t="${t}"]`); if (!f) { if ((n || 0) < 60) requestAnimationFrame(() => iaxPreenche(t, campos, (n || 0) + 1)); return; }
  Object.keys(campos).forEach((k) => { const val = campos[k]; const el = f.elements[k]; if (!el || val == null || val === '') return;
    if (el.length && el[0] && el[0].type === 'radio') { const r = [...el].find((x) => x.value === val);
      if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } else if (k === 'area' && f.elements.areaNova) { const nv = [...el].find((x) => x.value === ''); if (nv) nv.checked = true; f.elements.areaNova.value = val; } }
    else { el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); } });
}
function iaxAcao(act, ds) {
  if (/^iax-l[ovku]$/.test(act)) { eslAcao(act, ds); return true; } // a decisão do limite (escolha.js)
  if (!['iax-ok', 'iax-ed', 'iax-no', 'iax-op'].includes(act)) return false;
  const m = iaEstado().msgs[+ds.i]; const a = m && m.acoes && m.acoes[+ds.k]; if (!a || !['pendente', 'erro'].includes(a.estado)) return true;
  const atualiza = () => { iaRefresh(); if (typeof vozVisualRefaz === 'function') vozVisualRefaz(); };
  if (act === 'iax-op') { // troca categoria, ativo ou valor: só os textos mudam, o cartão fica no lugar
    const O = iaxOps(a); if (!O || String(a[O.k]) === ds.v) return true; a[O.k] = O.k === 'valor' ? +ds.v : ds.v; if (O.k === 'dia') a.hora = lbHora(a.dia, a.hora); if (O.k === 'ativoId') a.ativo = (iaxAtivoId(ds.v) || {}).nome || ''; eslSom(); const [t, l] = iaxDiz(a);
    document.querySelectorAll(`[data-iax="${+ds.i}-${+ds.k}"]`).forEach((s) => { eslMarca(s.querySelector('.esl-fi'), ds.v); if (a.valor) numRola(s.querySelector('.vv-v'), brl(a.valor)); s.querySelector('[data-iax-t]').innerHTML = t; const x = s.querySelector('[data-iax-l]'); x.innerHTML = l; x.hidden = !l; s.querySelector('.vv-b').disabled = false; const e = s.querySelector('[data-act="iax-ed"]'); if (e) e.textContent = 'Editar'; }); return true;
  }
  if (act === 'iax-no') { a.estado = 'cancelado'; atualiza(); return true; }
  if (act === 'iax-ed') { a.estado = 'editando'; atualiza(); iaxEditar(a); return true; }
  // o estado muda antes de gravar: a gravação redesenha a tela e o cartão já sai como "Feito"
  a.estado = 'feito'; delete a.erro; const err = iaxGravar(a);
  if (err) { a.estado = 'erro'; a.erro = err; } else if (typeof basVibra === 'function') basVibra(12);
  atualiza(); return true;
}
