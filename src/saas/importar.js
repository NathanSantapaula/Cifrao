/* Interface da ingestão: escolher arquivo, revisar a categorização automática e distribuir para cada aba. */
'use strict';
const ING_DEST = [['despesa', 'Gasto'], ['renda', 'Renda'], ['investimento', 'Aporte ou resgate'], ['provento', 'Provento'], ['ignorar', 'Ignorar']];
const dataBR = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;

function abrirIngestao(modo) {
  if (!S.plan) { toast('Crie o planejamento do ano primeiro.'); return; }
  const corretora = modo === 'corretora'; S.ingModo = corretora ? 'corretora' : 'banco';
  S.ing = { estado: 'inicio', filtro: 'todos' };
  openModal({ title: corretora ? 'Importar da corretora' : 'Importar extrato', ok: 'Importar', wide: true, body: '<div id="ing-root" class="ing"></div>',
    onOk: () => { if (!S.ing || S.ing.estado !== 'pronto' || !S.ing.resumo || !(S.ing.resumo.incluidas || ingPosUsar(S.ing))) { toast('Escolha um arquivo e marque ao menos um lançamento.'); return false; } aplicarIngestao(); return true; } });
  renderIng();
}

function ingCtx() {
  return { planos: S.plans, ativos: (S.plan && S.plan.ativos) || [], permiteInvest: temRecurso('ingestao_invest'), regrasUsuario: S.profile.regras || [] };
}
function ingProcessar() {
  const r = FPIngest.processar(S.ing.parsed, ingCtx()); S.ing.rows = r.transacoes; S.ing.resumo = r.resumo; S.ing.estado = 'pronto';
}

async function ingLer(file) {
  S.ing = { estado: 'lendo', nome: file.name, filtro: 'todos' }; renderIng();
  try {
    if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') { await ingPDF(file); renderIng(); return; }
    if (file.size > 8 * 1024 * 1024) throw new Error('grande');
    let texto = null; let linhas = null; let parsed; let fmt;
    if (/\.xlsx?$/i.test(file.name)) {
      const X = await loadXlsx(); const wb = X.read(new Uint8Array(await file.arrayBuffer()), { type: 'array', cellDates: true });
      // usa a primeira aba que tiver linhas (relatórios da B3 vêm numa aba só)
      for (const nome of wb.SheetNames) { const l = X.utils.sheet_to_json(wb.Sheets[nome], { header: 1, raw: true, defval: '' }); if (l.length > 1) { linhas = l; break; } }
      if (!linhas) throw new Error('vazio');
      parsed = FPIngest.parseTabela(linhas, { anoPadrao: S.year, nomeArquivo: file.name }); fmt = parsed.formato;
    } else {
      texto = FPIngest.decodeBytes(await file.arrayBuffer()); fmt = FPIngest.detectarFormato(texto, file.name);
      parsed = fmt === 'ofx' ? FPIngest.parseOFX(texto) : FPIngest.parseCSV(texto, { anoPadrao: S.year, nomeArquivo: file.name }); if (parsed.formato === 'b3') fmt = 'b3';
    }
    S.ing = { estado: 'pronto', nome: file.name, formato: fmt, texto, linhas, parsed, filtro: 'todos', tipoConta: parsed.tipoConta };
    if (!parsed.transacoes.length) { S.ing.estado = 'erro'; S.ing.msg = (parsed.avisos[0] || 'Nenhuma transação encontrada.') + ' Confira o arquivo ou o mapeamento das colunas.'; if (fmt === 'csv') S.ing.estado = 'mapear'; } else ingProcessar();
  } catch (e) { S.ing = { estado: 'erro', nome: file.name, msg: e && e.message === 'grande' ? 'Arquivo acima de 8 MB. Exporte um período menor.' : e && e.message === 'xlsx' ? 'Não foi possível carregar o leitor de planilhas. Confira a internet ou salve o arquivo como CSV.' : 'Não foi possível ler o arquivo. Use CSV, OFX, XLSX ou PDF.' }; }
  renderIng();
}

async function ingPDF(file) {
  // sem a leitura por IA ativa (ou fora do plano), o PDF é lido no próprio aparelho: texto do extrato vira lançamentos
  if (!temRecurso('ia_pdf') || Store.mode !== 'cloud' || !(CFG.ingestao && CFG.ingestao.iaAtiva)) { await ingPDFLocal(file); return; }
  if (file.size > 10 * 1024 * 1024) { S.ing = { estado: 'erro', nome: file.name, msg: 'PDF acima de 10 MB.' }; return; }
  S.ing = { estado: 'lendo', nome: file.name, msg: 'Enviando e lendo o PDF com IA…' }; renderIng();
  try {
    const caminho = await Store.uploadIngest(file, S.user);
    const payload = FPIngest.montarPayloadIA({ modo: 'extrair', arquivo: { nome: file.name, tipo: 'application/pdf', tamanho: file.size, caminho }, ano: S.year, categoriasDespesa: S.plan.catsDesp.map((c) => c.nome), categoriasRenda: S.plan.rendaCats.map((c) => c.nome), ativos: S.plan.ativos.map((a) => a.nome), regras: S.profile.regras });
    const v = FPIngest.validarRespostaIA(await Store.ingestIA(payload), { anoPadrao: S.year });
    if (!v.ok || !v.transacoes.length) { S.ing = { estado: 'erro', nome: file.name, msg: v.erro || 'A IA não encontrou lançamentos no PDF.' }; return; }
    S.ing = { estado: 'pronto', nome: file.name, formato: 'pdf', parsed: { transacoes: v.transacoes, avisos: v.avisos, tipoConta: 'extrato' }, filtro: 'todos', tipoConta: 'extrato' }; ingProcessar();
  } catch (e) { S.ing = { estado: 'erro', nome: file.name, msg: e && e.amigavel ? e.message : 'Não foi possível ler o PDF agora.' }; }
}

/* PDF lido no aparelho (pdf.js do cdnjs, com verificação de integridade): junta o texto por linha e pega as linhas
   que começam com uma data e terminam com um valor (extrato ou fatura com texto; PDF escaneado não tem texto) */
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const ingScript = (src, sri) => new Promise((ok, falha) => { if (document.querySelector(`script[src="${src}"]`)) { ok(); return; }
  const s = document.createElement('script'); s.src = src; s.integrity = sri; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => { s.remove(); falha(new Error('pdfjs')); }; document.head.appendChild(s); });
function ingPdfLinhas(linhas) {
  const DIN = /(-?\s*(?:R\$\s*)?-?\s*\d{1,3}(?:\.\d{3})*,\d{2})(\s*[DC](?![a-z]))?/gi; const DATA = /^(\d{1,2}[/.-]\d{1,2}(?:[/.-]\d{2,4})?|\d{1,2}\s+(?:de\s+)?[a-zç]{3}\.?)(?=\s)/i;
  const PULA = /saldo|total|limite|pagamento m[ií]nimo|vencimento|fatura anterior|juros do rotativo|encargos|resumo/i; const out = [];
  linhas.forEach((l, k) => { const d = DATA.exec(l); if (!d) return; const resto = l.slice(d[0].length).trim(); const vs = [...resto.matchAll(DIN)]; if (!vs.length) return;
    const v0 = vs[0]; const desc = resto.slice(0, v0.index).replace(/\s+/g, ' ').trim(); if (!desc || PULA.test(desc)) return;
    let n = Number(v0[1].replace(/R\$|\s/g, '').replace(/\./g, '').replace(',', '.')); if (/d/i.test(v0[2] || '') && n > 0) n = -n;
    out.push({ id: `pdf-${k}`, data: d[1], descricao: desc, valor: n }); });
  return out;
}
async function ingPDFLocal(file) {
  if (file.size > 15 * 1024 * 1024) { S.ing = { estado: 'erro', nome: file.name, msg: 'PDF acima de 15 MB.' }; return; }
  S.ing = { estado: 'lendo', nome: file.name, msg: 'Lendo o PDF…' }; renderIng();
  try {
    await ingScript(PDFJS + 'pdf.worker.min.js', 'sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2'); // carregado antes: o pdf.js usa este, sem criar worker de outro site
    await ingScript(PDFJS + 'pdf.min.js', 'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e');
    const L = window.pdfjsLib; L.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
    const doc = await L.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise; const linhas = []; let tudo = '';
    for (let p = 1; p <= Math.min(doc.numPages, 40); p++) {
      const tc = await (await doc.getPage(p)).getTextContent(); const porY = new Map();
      tc.items.forEach((it) => { if (!it.str || !it.str.trim()) return; const y = Math.round(it.transform[5] / 3); if (!porY.has(y)) porY.set(y, []); porY.get(y).push([it.transform[4], it.str]); });
      [...porY.entries()].sort((a, b) => b[0] - a[0]).forEach(([, l]) => { const t = l.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join(' ').replace(/\s+/g, ' ').trim(); linhas.push(t); tudo += t + '\n'; });
    }
    const tipo = /fatura|cart[aã]o de cr[eé]dito|limite dispon/i.test(tudo) ? 'cartao' : 'extrato';
    const v = FPIngest.validarRespostaIA({ transacoes: ingPdfLinhas(linhas) }, { anoPadrao: S.year });
    if (!v.ok || !v.transacoes.length) { S.ing = { estado: 'erro', nome: file.name, msg: tudo.trim() ? 'Não achei lançamentos neste PDF. Exporte em CSV ou OFX no app do banco.' : 'Este PDF é uma imagem (escaneado), sem texto para ler. Exporte em CSV ou OFX no app do banco.' }; return; }
    v.transacoes.forEach((t) => { t.origem = 'pdf'; });
    S.ing = { estado: 'pronto', nome: file.name, formato: 'pdf', parsed: { transacoes: v.transacoes, avisos: [], tipoConta: tipo }, filtro: 'todos', tipoConta: tipo }; ingProcessar();
  } catch (e) { S.ing = { estado: 'erro', nome: file.name, msg: 'Não foi possível ler este PDF. Tente exportar em CSV ou OFX no app do banco.' }; }
}

/* Open Finance (Pluggy): conectar banco uma vez e trazer os lançamentos para a mesma prévia (nada é gravado sem conferir) */
const OF_SDK = { src: 'https://cdn.pluggy.ai/pluggy-connect/v2.11.0/pluggy-connect.js', sri: 'sha384-rDtJqPxBmZdyFCZ0p2es0NV3LAJtP1T7bhxJEKTYrz1QNNQVeOjf1AJX46jG6GDh' };
const podeOF = () => Store.mode === 'cloud' && !!(CFG.openFinance && CFG.openFinance.ativo);
function ofSdk() {
  if (window.PluggyConnect) return Promise.resolve(); if (ofSdk.p) return ofSdk.p;
  ofSdk.p = new Promise((res, rej) => { const s = document.createElement('script'); s.src = OF_SDK.src; s.integrity = OF_SDK.sri; s.crossOrigin = 'anonymous'; s.referrerPolicy = 'no-referrer'; s.onload = res; s.onerror = () => { ofSdk.p = null; rej(new Error('sdk')); }; document.head.appendChild(s); });
  return ofSdk.p;
}
function ofHtml() {
  if (!podeOF()) return '';
  if (!temRecurso('open_finance')) return `<p class="cap">Conectar banco direto (Open Finance) faz parte do plano ${esc(nomePlano(planoMinimoDe('open_finance')))}.</p>`;
  const itens = S.profile.pluggyItens || [];
  return `<div class="ing-of"><p class="cap"><b>Open Finance:</b> conecte banco, cartão ou corretora uma vez e traga os lançamentos sem baixar extrato.</p>
    ${itens.map((it) => `<p class="ing-opts"><b>${esc(it.nome)}</b><button class="btn sm" data-act="of-ler" data-id="${esc(it.id)}">Atualizar</button><button class="lnk" data-act="of-remover" data-id="${esc(it.id)}">Desconectar</button></p>`).join('')}
    <button class="btn" data-act="of-conectar">Conectar banco</button></div>`;
}
async function ofConectar() {
  try {
    const [t] = await Promise.all([Store.pluggy({ acao: 'token' }), ofSdk()]); const cf = CFG.openFinance;
    // o modal de importação é um <dialog> (camada do topo): o widget vai num segundo <dialog> em tela cheia, acima dele
    let h = $('#of-host'); if (!h) { h = document.createElement('dialog'); h.id = 'of-host'; h.style.cssText = 'width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;animation:none'; document.body.appendChild(h); }
    h.innerHTML = ''; h.showModal(); const fecha = () => { if (h.open) h.close(); };
    new window.PluggyConnect({ connectToken: t.accessToken, includeSandbox: !!cf.sandbox, language: 'pt', ...(cf.conectores && cf.conectores.length ? { connectorIds: cf.conectores } : {}),
      onSuccess: ({ item }) => { fecha(); const l = (S.profile.pluggyItens || []).filter((x) => x.id !== item.id); l.push({ id: item.id, nome: (item.connector && item.connector.name) || 'Banco' }); S.profile.pluggyItens = l; touch('profile'); ofLer(item.id); },
      onClose: fecha,
      onError: () => { fecha(); toast('A conexão com o banco não foi concluída. Tente de novo.'); } }).init(h);
  } catch (e) { toast(e && e.amigavel ? e.message : 'Não foi possível abrir o Open Finance agora.'); }
}
// posição de hoje dos investimentos (Open Finance): vai para o "Tenho hoje" da carteira se o cliente deixar marcado
const ingPosUsar = (g) => !!(g && g.parsed && g.parsed.posicoes && g.parsed.posicoes.length && g.usarPos !== false);
function ingPosHtml(g) {
  const ps = (g.parsed && g.parsed.posicoes) || []; if (!ps.length) return '';
  const tot = ps.reduce((s, p) => s + p.valor, 0);
  return `<div class="ing-pos"><label><input type="checkbox" data-ing-pos ${g.usarPos !== false ? 'checked' : ''}> Atualizar o "Tenho hoje" de ${ps.length} ${ps.length === 1 ? 'investimento' : 'investimentos'} na carteira (${brl0(tot)})</label>
    ${ps.map((p) => `<p class="ing-opts"><span>${esc(p.ativo.nome)} <small>${esc(p.ativo.classe)}</small></span><b>${brl0(p.valor)}</b></p>`).join('')}
    <p class="cap">Saldo informado pela instituição hoje. Ativos que ainda não existem no planejamento são criados.</p></div>`;
}
async function ofLer(id) {
  S.ing = { estado: 'lendo', nome: 'Open Finance', msg: 'Buscando lançamentos no banco…', filtro: 'todos' }; renderIng();
  try {
    const d = await Store.pluggy({ acao: 'dados', itemId: id }); const parsed = FPIngest.parsePluggy(d);
    S.ing = { estado: 'pronto', nome: d.banco || 'Open Finance', formato: 'pluggy', parsed, filtro: 'todos', tipoConta: 'extrato' };
    if (!parsed.transacoes.length && !parsed.posicoes.length) { S.ing.estado = 'erro'; S.ing.msg = parsed.avisos[0]; } else ingProcessar();
  } catch (e) { S.ing = { estado: 'erro', nome: 'Open Finance', msg: e && e.amigavel ? e.message : 'Não foi possível ler o banco agora.' }; }
  renderIng();
}
async function ofRemover(id) {
  try { await Store.pluggy({ acao: 'remover', itemId: id }); } catch (e) { toast(e && e.amigavel ? e.message : 'Não foi possível desconectar agora.'); return; }
  S.profile.pluggyItens = (S.profile.pluggyItens || []).filter((x) => x.id !== id); touch('profile'); toast('Banco desconectado. O que já foi importado continua no seu planejamento.'); renderIng();
}

async function ingRefinar() {
  const baixos = S.ing.rows.filter((t) => t.confianca < 0.6 && !t.duplicado && t.destino !== 'ignorar'); if (!baixos.length) { toast('Nada a refinar: todas as linhas têm boa confiança.'); return; }
  S.ing.refinando = true; renderIng();
  try {
    const payload = FPIngest.montarPayloadIA({ modo: 'categorizar', ano: S.year, categoriasDespesa: S.plan.catsDesp.map((c) => c.nome), categoriasRenda: S.plan.rendaCats.map((c) => c.nome), ativos: S.plan.ativos.map((a) => a.nome), regras: S.profile.regras, transacoes: baixos });
    const n = FPIngest.aplicarRefinoIA(S.ing.rows, await Store.ingestIA(payload)); S.ing.resumo = FPIngest.resumir(S.ing.rows); toast(n ? `A IA sugeriu categorias para ${n} lançamentos. Revise antes de importar.` : 'A IA não trouxe novas sugestões.');
  } catch (e) { toast(e && e.amigavel ? e.message : 'A leitura por IA não respondeu agora.'); }
  S.ing.refinando = false; renderIng();
}

const podeIA = () => temRecurso('ia_pdf') && Store.mode === 'cloud' && !!(CFG.ingestao && CFG.ingestao.iaAtiva);
function linhaIng(t) {
  const conf = t.confianca >= 0.8 ? 'hi' : t.confianca >= 0.55 ? 'md' : 'lo'; const abre = S.ing.editando === t.idx;
  const badges = [t.duplicado ? '<span class="badge">Já importado</span>' : '', t.bloqueado ? `<span class="badge parc">${esc(t.bloqueado)}</span>` : '', t.conciliar && t.destino === 'despesa' ? `<span class="badge prev">Casa com “${esc(t.conciliar.nome)}”</span>` : '', t.planoNovo ? `<span class="badge">Cria ${t.ano}</span>` : '', t.origem === 'ia' ? '<span class="badge ia">IA</span>' : ''].join('');
  const alvo = t.destino === 'despesa' ? `${esc(t.area)}${t.sub ? ' › ' + esc(t.sub) : ''}` : t.destino === 'renda' ? esc(t.catTipo === 'fixa' ? 'Renda fixa' : 'Renda extra') : t.destino === 'ignorar' ? 'Não será importado' : t.ativo ? esc(t.ativo.nome) : '';
  const edit = abre ? `<div class="ing-edit">
      ${t.destino === 'despesa' ? `<select data-ing="catTipo" data-i="${t.idx}"><option value="fixa" ${t.catTipo === 'fixa' ? 'selected' : ''}>Despesa fixa</option><option value="variavel" ${t.catTipo !== 'fixa' ? 'selected' : ''}>Despesa variável</option></select><input data-ing="area" data-i="${t.idx}" value="${esc(t.area)}" placeholder="Área" aria-label="Área"><input data-ing="sub" data-i="${t.idx}" value="${esc(t.sub || '')}" placeholder="Subárea (opcional)" aria-label="Subárea">` : ''}
      ${t.destino === 'renda' ? `<select data-ing="catTipo" data-i="${t.idx}"><option value="fixa" ${t.catTipo === 'fixa' ? 'selected' : ''}>Renda fixa</option><option value="extra" ${t.catTipo !== 'fixa' ? 'selected' : ''}>Renda extra</option></select><input data-ing="itemRenda" data-i="${t.idx}" value="${esc(t.itemRenda || '')}" placeholder="Nome da renda (opcional)" aria-label="Nome da renda">` : ''}
      ${t.destino === 'investimento' || t.destino === 'provento' ? `<input data-ing="ativoNome" data-i="${t.idx}" value="${esc(t.ativo ? t.ativo.nome : '')}" placeholder="Ativo" aria-label="Ativo"><select data-ing="ativoTipo" data-i="${t.idx}"><option value="RENDA FIXA" ${t.ativo && t.ativo.tipo === 'RENDA FIXA' ? 'selected' : ''}>Renda fixa</option><option value="BOLSA DE VALORES" ${t.ativo && t.ativo.tipo !== 'RENDA FIXA' ? 'selected' : ''}>Bolsa de valores</option></select><input data-ing="ativoClasse" data-i="${t.idx}" value="${esc(t.ativo ? t.ativo.classe : '')}" placeholder="Classe" aria-label="Classe do ativo">` : ''}
      ${t.conciliar && t.destino === 'despesa' ? `<label class="chk"><input type="checkbox" data-ing="conciliarAceito" data-i="${t.idx}" ${t.conciliarAceito ? 'checked' : ''}><span>Substituir o previsto “${esc(t.conciliar.nome)}” (${brl(t.conciliar.valor)})</span></label>` : ''}
      <label class="chk"><input type="checkbox" data-ing="lembrar" data-i="${t.idx}" ${t.lembrar ? 'checked' : ''}><span>Lembrar para este estabelecimento</span></label></div>` : '';
  return `<div class="ing-row${t.incluir ? '' : ' off'}"><input type="checkbox" data-ing="incluir" data-i="${t.idx}" ${t.incluir ? 'checked' : ''} ${t.duplicado || t.bloqueado ? 'disabled' : ''} aria-label="Incluir lançamento">
    <span class="ing-desc" title="${esc(t.descricao)}">${esc(t.descricao)}</span><span class="ing-val${t.valor > 0 ? ' in' : ''}">${t.valor > 0 ? '+' : '−'}${brl(Math.abs(t.valor))}</span>
    <span class="ing-sub"><span>${dataBR(t.data)}</span><i class="conf ${conf}" title="${esc(t.motivo)}"></i>
      <select data-ing="destino" data-i="${t.idx}" aria-label="Destino" ${t.duplicado ? 'disabled' : ''}>${ING_DEST.map(([v, l]) => `<option value="${v}" ${t.destino === v ? 'selected' : ''}>${l}</option>`).join('')}</select>${t.destino === 'despesa' && !t.duplicado ? `<input class="ing-cat" data-ing="area" data-i="${t.idx}" value="${esc(t.area || '')}" list="ing-areas" placeholder="Categoria" aria-label="Categoria do gasto"><select data-ing="inst" data-i="${t.idx}" aria-label="Cartão ou banco">${ingInstOpts(t.inst)}</select>` : `<span>${alvo}</span>`}${badges}
      ${t.duplicado ? '' : `<button class="lnk strong" data-act="ing-edit" data-i="${t.idx}">${abre ? 'Fechar' : 'Editar'}</button>`}</span>${edit}</div>`;
}

function renderIng() {
  const root = $('#ing-root'); if (!root) return; const g = S.ing || { estado: 'inicio' };
  const corretora = S.ingModo === 'corretora';
  const drop = `<label class="drop" for="ing-file"><b>Arraste o arquivo aqui ou toque para escolher</b><small>${corretora ? 'Relatório da B3 ou da corretora em XLSX ou CSV' : 'Extratos e faturas em CSV, OFX ou XLSX'}${temRecurso('ia_pdf') ? ' (e PDF)' : ''}. O arquivo é lido no seu aparelho.</small></label><input id="ing-file" type="file" accept=".csv,.ofx,.qfx,.txt,.xlsx,.xls${temRecurso('ia_pdf') ? ',.pdf' : ''}" hidden>`;
  const sc = $('.ing-list', root) ? $('.ing-list', root).scrollTop : 0; let h = '';
  if (g.estado === 'inicio') h = ofHtml() + drop + (corretora
    ? `<ol class="passos"><li>Entre em <b>investidor.b3.com.br</b> (Área do Investidor da B3, gratuita e com todas as suas corretoras).</li><li>Vá em <b>Extratos</b> e escolha <b>Movimentação</b> (compras, vendas e proventos) ou <b>Negociação</b> (só compras e vendas).</li><li>Filtre o período e baixe em <b>Excel</b>. Solte o arquivo aqui.</li></ol><p class="cap">Reconheço ações, FIIs, ETFs, BDRs e Tesouro Direto, separo aportes, resgates e proventos e ignoro eventos sem dinheiro (bonificação, desdobro, atualização). Reimportar o mesmo período não duplica nada.</p>`
    : `<p class="cap">Dica: no aplicativo do seu banco, exporte o extrato do mês em OFX ou CSV. Eu reconheço a categoria de cada lançamento, separo entradas, gastos, aportes e proventos e evito duplicar o que já foi importado. Para a carteira, use "Importar da corretora" em Investimentos.</p>`);
  else if (g.estado === 'lendo') h = `<p class="mmsg">${esc(g.msg || 'Lendo ' + g.nome + '…')}</p><div class="skel" style="height:90px"></div>`;
  else if (g.estado === 'bloqueado') h = lockedHtml('ia_pdf') + drop;
  else if (g.estado === 'erro') h = `<div class="notice">${esc(g.msg)}</div>` + ofHtml() + drop;
  else if (g.estado === 'mapear') h = `<div class="notice">${esc(g.msg)}</div>${mapaHtml(g)}${drop}`;
  else {
    const R = g.resumo; const rows = g.rows; const f = g.filtro;
    const mostra = ingMostra(g);
    const novos = R.anos.filter((y) => !S.plans[y]);
    h = `<div class="ing-opts"><b>${esc(g.nome)}</b>${g.formato === 'csv' || g.formato === 'pdf' ? `<select data-ing-conta aria-label="Tipo de arquivo"><option value="extrato" ${g.tipoConta === 'extrato' ? 'selected' : ''}>Extrato bancário</option><option value="cartao" ${g.tipoConta === 'cartao' ? 'selected' : ''}>Fatura de cartão</option></select>` : `<span class="badge">${g.formato === 'ofx' ? 'OFX' : g.formato === 'b3' ? (g.parsed.relatorio === 'negociacao' ? 'B3 · Negociação' : 'B3 · Movimentação') : g.formato === 'pluggy' ? 'Open Finance' : 'PDF com IA'}</span>`}<label class="lnk strong" for="ing-file">Trocar arquivo</label><input id="ing-file" type="file" accept=".csv,.ofx,.qfx,.txt,.xlsx,.xls${temRecurso('ia_pdf') ? ',.pdf' : ''}" hidden></div>
      <div class="ing-head"><p class="ing-big"><b>${R.total}</b> ${R.total === 1 ? 'lançamento encontrado' : 'lançamentos encontrados'}</p><p class="ing-ok">${R.revisar ? `<span class="pill warn">${R.revisar} para revisar</span>` : '<span class="pill ok">Tudo categorizado</span>'}${R.duplicadas ? `<span class="pill">${R.duplicadas} já importados</span>` : ''}</p>
        <div class="ing-tot">${[[R.porDestino.despesa, 'gasto', 'gastos', ''], [R.porDestino.renda, 'entrada', 'entradas', 'in'], [R.porDestino.investimento, 'movimento em ativos', 'movimentos em ativos', ''], [R.porDestino.provento, 'provento', 'proventos', 'in']].filter((x) => x[0].n).map(([d, l1, l, c]) => `<span><b class="${c}">${brl0(Math.abs(d.valor))}</b><small>${d.n} ${d.n === 1 ? l1 : l}</small></span>`).join('')}</div></div>
      ${R.bloqueadas ? `<p class="ing-warn">${R.bloqueadas} lançamentos de investimento ficam de fora: aportes e proventos pelo extrato fazem parte do plano ${esc(nomePlano(planoMinimoDe('ingestao_invest')))}.</p>` : ''}
      ${novos.length ? `<p class="ing-warn">O planejamento de ${novos.join(', ')} ainda não existe e será criado ao importar.</p>` : ''}
      ${ingPosHtml(g)}${(g.parsed.avisos || []).slice(0, 3).map((a) => `<p class="ing-warn">${esc(a)}</p>`).join('')}
      <div class="chips" role="tablist">${[['todos', 'Todos'], ['revisar', 'Revisar'], ['dup', 'Já importados']].map(([k, l]) => `<button class="chip-m${f === k ? ' on' : ''}" data-act="ing-filtro" data-f="${k}">${l}</button>`).join('')}${podeIA() && R.revisar ? `<button class="btn sm" data-act="ing-ia" ${g.refinando ? 'disabled' : ''}>${g.refinando ? 'Consultando IA…' : 'Refinar com IA'}</button>` : ''}</div>
      ${g.formato === 'csv' ? `<details class="how"><summary>Conferir colunas reconhecidas</summary>${mapaHtml(g)}</details>` : ''}
      ${ingMassaHtml(mostra)}<datalist id="ing-areas">${[...new Set((S.plan.despesas || []).map((x) => x.area).concat((S.plan.lancamentos || []).map((x) => x.area), rows.map((x) => x.area)).filter(Boolean))].sort().map((a) => `<option value="${esc(a)}">`).join('')}</datalist>
      <div class="ing-list">${mostra.length ? mostra.map(linhaIng).join('') : '<p class="empty-s">Nada nesta lista.</p>'}</div>
      <p class="cap">Marque o que entra, ajuste o destino e a categoria se precisar. O ponto colorido mostra a confiança do reconhecimento (verde alta, vermelho baixa). Reimportar o mesmo arquivo não duplica nada.</p>`;
  }
  root.innerHTML = h; if ($('.ing-list', root)) $('.ing-list', root).scrollTop = sc;
  const ok = $('#mform button[type=submit]'); if (ok) { const n = g.estado === 'pronto' && g.resumo ? g.resumo.incluidas : 0; const pos = g.estado === 'pronto' && ingPosUsar(g); ok.textContent = n ? `Importar ${n} ${n === 1 ? 'lançamento' : 'lançamentos'}` : pos ? 'Atualizar carteira' : 'Importar'; ok.disabled = !n && !pos; }
}
const ingMostra = (g) => g.rows.filter((t) => (g.filtro === 'revisar' ? t.confianca < 0.6 && !t.duplicado && t.destino !== 'ignorar' : g.filtro === 'dup' ? t.duplicado : true));
// cartão de cada gasto: as Minhas instituições (ou todas, se ainda não marcou nenhuma)
const ingInstOpts = (v) => `<option value="">Cartão: não informar</option>${(instMinhas().length ? instMinhas() : INSTITUICOES.map((x) => x[0])).concat(v && !instMinhas().includes(v) ? [v] : []).filter(instDe).map((id) => `<option value="${id}" ${v === id ? 'selected' : ''}>${esc(instDe(id)[1])}</option>`).join('')}`;
// todos de uma vez: marcar ou desmarcar a lista e dar o mesmo destino, a mesma categoria ou o mesmo cartão aos marcados
function ingMassaHtml(mostra) {
  const pode = mostra.filter((t) => !t.duplicado && !t.bloqueado); if (pode.length < 2) return '';
  const marc = pode.filter((t) => t.incluir).length;
  return `<div class="ing-massa"><label class="chk"><input type="checkbox" data-ing-todos ${marc === pode.length ? 'checked' : ''}><span>${marc === pode.length ? 'Todos marcados' : `${marc} de ${pode.length} marcados`}</span></label>
    <div class="ing-massa-c"><small>Nos marcados:</small><select data-ing-massa="destino" aria-label="Destino de todos os marcados"><option value="">Tipo…</option>${ING_DEST.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <input data-ing-massa="area" list="ing-areas" placeholder="Categoria…" aria-label="Categoria de todos os gastos marcados">
      <select data-ing-massa="inst" aria-label="Cartão de todos os gastos marcados"><option value="">Cartão…</option>${ingInstOpts('').replace('<option value="">Cartão: não informar</option>', '')}</select></div></div>`;
}
function ingMassa(campo, valor, marcado) {
  const g = S.ing; const alvo = ingMostra(g).filter((t) => !t.duplicado && !t.bloqueado);
  if (campo === 'todos') alvo.forEach((t) => { t.incluir = marcado && t.destino !== 'ignorar'; });
  else {
    valor = String(valor || '').trim(); if (!valor) return; const marc = alvo.filter((t) => t.incluir || campo === 'destino');
    const nos = campo === 'destino' ? marc.filter((t) => t.incluir) : marc.filter((t) => t.destino === 'despesa'); if (!nos.length) { toast('Marque os lançamentos de gasto primeiro.'); renderIng(); return; }
    nos.forEach((t) => { if (campo === 'destino') ingDefinir(t, 'destino', valor); else { t[campo] = valor; if (campo === 'area') { t.confianca = 1; t.motivo = 'Ajustado por você'; } } });
    toast(`${campo === 'destino' ? 'Tipo' : campo === 'area' ? 'Categoria' : 'Cartão'} aplicado a ${nos.length} ${nos.length === 1 ? 'lançamento' : 'lançamentos'}.`);
  }
  g.resumo = FPIngest.resumir(g.rows); renderIng();
}
function mapaHtml(g) {
  const cab = (g.parsed && g.parsed.cabecalho) || (g.parsed && g.parsed.lido && g.parsed.lido.linhas[0]) || []; const m = (g.parsed && g.parsed.mapeamento) || { data: -1, descricao: -1, valor: -1 };
  const opts = (cur) => `<option value="-1">(nenhuma)</option>${cab.map((c, i) => `<option value="${i}" ${cur === i ? 'selected' : ''}>${esc(c || 'Coluna ' + (i + 1))}</option>`).join('')}`;
  return `<div class="ing-edit">${[['data', 'Data'], ['descricao', 'Descrição'], ['valor', 'Valor'], ['debito', 'Débito'], ['credito', 'Crédito']].map(([k, l]) => `<label class="fld"><span>${l}</span><select data-ing-col="${k}">${opts(m[k])}</select></label>`).join('')}</div>`;
}
function ingMapa(k, v) {
  const g = S.ing; const p = g.parsed; if (!p || !p.lido) return; p.mapeamento[k] = +v;
  const n = FPIngest.normalizarCSV(p.lido, p.mapeamento, { anoPadrao: S.year, tipoConta: g.tipoConta }); p.transacoes = n.transacoes; p.avisos = n.avisos;
  if (n.transacoes.length) ingProcessar(); else { g.estado = 'mapear'; g.msg = 'Nenhuma transação reconhecida com este mapeamento.'; }
  renderIng();
}
function ingConta(tipo) {
  const g = S.ing; g.tipoConta = tipo; g.parsed = g.linhas ? FPIngest.parseTabela(g.linhas, { anoPadrao: S.year, nomeArquivo: g.nome, tipoConta: tipo }) : FPIngest.parseCSV(g.texto, { anoPadrao: S.year, nomeArquivo: g.nome, tipoConta: tipo });
  if (g.parsed.transacoes.length) ingProcessar(); else { g.estado = 'mapear'; g.msg = 'Nenhuma transação reconhecida.'; } renderIng();
}
function ingCampo(i, campo, valor, marcado) {
  const t = S.ing.rows[i]; if (!t) return;
  if (campo === 'inst') t.inst = valor; else ingDefinir(t, campo, valor, marcado);
  S.ing.resumo = FPIngest.resumir(S.ing.rows); renderIng();
}
function ingDefinir(t, campo, valor, marcado) {
  if (campo === 'incluir') t.incluir = marcado;
  else if (campo === 'destino') {
    t.destino = valor; t.motivo = 'Ajustado por você'; t.confianca = 1;
    if (valor === 'renda' && t.catTipo !== 'fixa') t.catTipo = 'extra'; if (valor === 'despesa' && t.catTipo === 'extra') t.catTipo = 'variavel';
    if ((valor === 'investimento' || valor === 'provento') && !t.ativo) t.ativo = { nome: 'Aportes (a classificar)', tipo: 'RENDA FIXA', classe: 'Aplicações' };
    t.bloqueado = (valor === 'investimento' || valor === 'provento') && !temRecurso('ingestao_invest') ? 'Disponível no plano Investidor' : '';
    t.conciliar = valor === 'despesa' ? FPIngest.sugerirConciliacao(t, S.plans[t.ano]) : null; t.conciliarAceito = !!t.conciliar;
    t.incluir = valor !== 'ignorar' && !t.bloqueado && !t.duplicado; t.lembrar = true;
  } else if (campo === 'ativoNome' || campo === 'ativoTipo' || campo === 'ativoClasse') { t.ativo = Object.assign({ nome: '', tipo: 'RENDA FIXA', classe: 'Aplicações' }, t.ativo); t.ativo[campo === 'ativoNome' ? 'nome' : campo === 'ativoTipo' ? 'tipo' : 'classe'] = valor; t.lembrar = true; }
  else if (campo === 'conciliarAceito' || campo === 'lembrar') t[campo] = marcado;
  else { t[campo] = valor; t.confianca = 1; t.motivo = 'Ajustado por você'; t.lembrar = true; }
}

function aplicarIngestao() {
  const g = S.ing; const rows = g.rows; const antes = { planos: clone(S.plans), regras: clone(S.profile.regras || []), carteira: clone(S.profile.carteira || []) };
  const res = FPIngest.aplicar(rows, { ensurePlan, newId: uid, nomeArquivo: g.nome });
  const pos = ingPosUsar(g) ? g.parsed.posicoes : [];
  pos.forEach((p) => { const a = FPIngest.garantirAtivo(S.plan, p.ativo, uid); cartEntry(E.ativoKey(a), true).valor = p.valor; });
  if (pos.length) { touch('profile'); if (!res.anos.includes(S.year)) res.anos.push(S.year); }
  let ap = false; rows.filter((t) => t.lembrar && t.incluir && !t.duplicado).forEach((t) => { S.profile.regras = FPIngest.aprenderRegra(S.profile.regras, t); ap = true; });
  if (ap) touch('profile');
  res.anos.forEach((y) => { if (y === S.year) touch('plan'); else savePlanNow(y).catch(() => toast('Não foi possível salvar o ano ' + y + '. Tente de novo.')); });
  const meses = rows.filter((t) => t.incluir && !t.duplicado && t.ano === S.year).map((t) => t.mes);
  if (meses.length) { if (S.view === 'despesas') gIrMes(Math.min(...meses)); else S.mes = Math.min(...meses); }
  const partes = [[res.despesas, 'gasto', 'gastos'], [res.rendas, 'entrada', 'entradas'], [res.investimentos, 'aporte', 'aportes'], [res.proventos, 'provento', 'proventos']].filter((x) => x[0]).map((x) => `${x[0]} ${x[0] === 1 ? x[1] : x[2]}`);
  if (res.conciliados) partes.push(`${res.conciliados} casados com o previsto`);
  if (pos.length) partes.push(`${pos.length} ${pos.length === 1 ? 'saldo atualizado' : 'saldos atualizados'} na carteira`);
  S.ing = null; if (res.despesas && S.view !== 'despesas') S.view = 'despesas';
  const desfazer = () => {
    res.anos.forEach((y) => {
      if (antes.planos[y]) { S.plans[y] = antes.planos[y]; if (y === S.year) { S.plan = S.plans[y]; touch('plan'); } else savePlanNow(y).catch(() => toast('Não foi possível desfazer no ano ' + y + '.')); }
      else { delete S.plans[y]; Store.deletePlan(y, S.user).catch(() => {}); }
    });
    S.profile.regras = antes.regras; S.profile.carteira = antes.carteira; touch('profile'); render(); toast('Importação desfeita.');
  };
  setTimeout(() => { render(); const msg = voz('ingest_ok', { resumo: partes.join(', ') || 'nada novo' }); if (partes.length) toastAcao(msg, 'Desfazer', desfazer); else toast(msg); }, 0);
}
