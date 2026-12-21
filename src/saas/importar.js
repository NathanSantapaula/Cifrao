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

/* Open Finance (Pluggy): Contas conectadas. Fica fora da importação: os lançamentos entram direto, sem prévia
   (decisão do Nathan); a chave de cada transação (o id do banco) impede repetir. Sincroniza ao abrir, a cada
   30 min com o app aberto e no botão Atualizar. Cada conta guarda a instituição (`inst`), que vira o cartão dos gastos. */
const OF_SDK = { src: 'https://cdn.pluggy.ai/pluggy-connect/v2.11.0/pluggy-connect.js', sri: 'sha384-rDtJqPxBmZdyFCZ0p2es0NV3LAJtP1T7bhxJEKTYrz1QNNQVeOjf1AJX46jG6GDh' };
const OF_AUTO_MIN = 30; // minutos entre as sincronizações automáticas
const podeOF = () => Store.mode === 'cloud' && !!(CFG.openFinance && CFG.openFinance.ativo);
const ofItens = () => (S.profile && Array.isArray(S.profile.pluggyItens) ? S.profile.pluggyItens : []);
const ofEstado = () => (S.of = S.of || { tela: 'lista', sync: {}, busca: '' });
function ofSdk() {
  if (window.PluggyConnect) return Promise.resolve(); if (ofSdk.p) return ofSdk.p;
  ofSdk.p = new Promise((res, rej) => { const s = document.createElement('script'); s.src = OF_SDK.src; s.integrity = OF_SDK.sri; s.crossOrigin = 'anonymous'; s.referrerPolicy = 'no-referrer'; s.onload = res; s.onerror = () => { ofSdk.p = null; rej(new Error('sdk')); }; document.head.appendChild(s); });
  return ofSdk.p;
}
// "agora", "há 12 min", "há 3 h", "em 04/12"
function ofHa(ts) {
  if (!ts) return 'ainda não atualizado'; const m = Math.round((Date.now() - ts) / 6e4);
  return m < 1 ? 'atualizado agora' : m < 60 ? `atualizado há ${m} min` : m < 1440 ? `atualizado há ${Math.round(m / 60)} h` : `atualizado em ${dataBR(new Date(ts).toISOString().slice(0, 10)).slice(0, 5)}`;
}
// instituição pelo nome da conta ou do banco ("Nubank Mastercard" → nubank); sem par, a escolhida ao conectar
function ofInstPorNome(nome, padrao) {
  const n = FPIngest.textoNorm(nome || ''); const i = INSTITUICOES.find(([id, nm]) => !['dinheiro', 'outra'].includes(id) && n.includes(FPIngest.textoNorm(nm)));
  return i ? i[0] : padrao || '';
}

function ofAbrir() {
  const o = ofEstado(); o.tela = 'lista'; o.busca = '';
  if (typeof modoBasico === 'function' && modoBasico()) { if ($('#modal').open) closeModal(); basAbrir('contas'); return; }
  openModal({ title: 'Contas conectadas', ok: 'Fechar', noCancel: true, wide: true, body: '<div id="of-root" class="of"></div>', onOk: () => true });
  ofRepinta();
}
// tocar num banco: folha de confirmação (ícone do Cifrão atrás, vidro com a marca do banco deslizando por cima, em loop)
function ofConfirmar(id) {
  const i = instDe(id); if (!i || typeof modoBasico !== 'function' || !modoBasico()) return ofConectar(id);
  const nm = id === 'outra' ? 'seu banco' : i[1]; const ico = new URL('assets/img/icon-512.png', document.baseURI).href;
  const w = document.createElement('div'); w.className = 'bas-gp of-con'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', `Conectar ${nm}`);
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f"><i class="bas-gp-alca" aria-hidden="true"></i>
    <div class="of-con-par" aria-hidden="true"><img class="of-con-app" src="${ico}" alt=""><span class="of-con-vidro"><span class="of-con-marca" style="--c:${ofCorMarca(i)}">${instIcone(id)}</span></span></div>
    <h2 class="of-con-t">Conectar ${esc(nm)}</h2>
    <p class="of-con-p">O Cifrão passa a acompanhar ao vivo os gastos, o saldo e os cartões da sua conta ${id === 'outra' ? '' : 'do '}${esc(nm)}. Só leitura: ninguém move dinheiro por aqui.</p>
    <button class="of-con-b" data-act="of-inst-ok" data-id="${esc(id)}">Conectar ${esc(nm)}</button></div>`;
  document.body.appendChild(w); basGpArrastar(w); ofConVoo(w);
  const esc0 = (e) => { if (e.key === 'Escape') basGastoFechar(); }; w._esc = esc0; addEventListener('keydown', esc0);
  requestAnimationFrame(() => w.classList.add('on'));
}
// cor da marca dentro do vidro: a do banco; quase preta (XP, C6) vira a cor da letra, para aparecer no vidro escuro
function ofCorMarca(i) { const h = String(i[2]).replace('#', ''); const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16); const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; return l < 0.22 ? i[3] : i[2]; }
// os dois ícones flutuam; o vidro passa por cima do Cifrão e volta (loop). Arrastar o vidro move ele; soltar, volta ao voo.
// O vidro é transparente: o ícone de trás aparece por ele, sem aumento; a borda e o brilho fazem o reflexo.
function ofConVoo(w) {
  const par = w.querySelector('.of-con-par'); const app = par.querySelector('.of-con-app'); const vid = par.querySelector('.of-con-vidro'); 
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; const AX = 34; const AY = 26; const VX = 118; const VY = 18;
  let arr = null; let dx = 0; let dy = 0; const t0 = performance.now();
  par.addEventListener('pointerdown', (e) => { arr = { x: e.clientX - dx, y: e.clientY - dy }; try { par.setPointerCapture(e.pointerId); } catch (x) { /* sintético */ } e.stopPropagation(); });
  par.addEventListener('pointermove', (e) => { if (!arr) return; dx = Math.max(-150, Math.min(90, e.clientX - arr.x)); dy = Math.max(-40, Math.min(40, e.clientY - arr.y)); });
  const solta = () => { arr = null; }; par.addEventListener('pointerup', solta); par.addEventListener('pointercancel', solta);
  const quadro = (agora) => {
    if (!w.isConnected) return;
    const t = quieto ? 0 : (agora - t0) / 1000; const ida = (1 - Math.cos(t * Math.PI * 2 / 5.2)) / 2; const sua = ida * ida * (3 - 2 * ida); // vai e volta, devagar nas pontas
    if (!arr) { dx *= 0.88; dy *= 0.88; }
    const ax = AX + Math.sin(t * 1.3) * 3; const ay = AY + Math.sin(t * 1.7) * 5; const ar = -9 + Math.sin(t * 1.1) * 3;
    const vx = VX - sua * 62 + dx + Math.cos(t * 1.5) * 3; const vy = VY + Math.cos(t * 1.9) * 6 + dy; const vr = 7 - sua * 9 + Math.sin(t * 1.2) * 2;
    app.style.transform = `translate(${ax}px, ${ay}px) rotate(${ar}deg)`; vid.style.transform = `translate(${vx}px, ${vy}px) rotate(${vr}deg)`;
    if (!quieto || arr) requestAnimationFrame(quadro); else setTimeout(() => requestAnimationFrame(quadro), 200);
  };
  requestAnimationFrame(quadro);
}
// nome de conta como o banco manda ("itau") vira o da instituição ("Itaú")
const ofNomeConta = (c, it) => { const n = String(c.nome || '').trim(); const i = instDe(c.inst || it.inst); return (!n || n === n.toLowerCase()) && i ? i[1] : n || 'Conta'; };
// conexão pelo MeuPluggy junta vários bancos: mostra os bancos dela, não "MeuPluggy"
const ofBancosItem = (it) => [...new Set((it.contas || []).map((c) => c.inst).filter((k) => k && instDe(k) && k !== 'outra'))];
function ofRepinta() { const r = $('#of-root'); if (r) r.innerHTML = ofTelaHtml(); }

// ícones da tela (traço na cor do texto)
const OF_IC = {
  sync: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6"/><path d="M18 2.5v4h-4M6 21.5v-4h4"/></svg>',
  mais: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  cad: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>',
  lupa: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  volta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  raio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg>',
};
// no App, o cartão abre a tela dele (gastos, categorias e maior gasto); no SaaS, só mostra
const ofNoApp = () => typeof modoBasico === 'function' && modoBasico() && typeof basIr === 'function';
const ofCardTag = (k, rot) => (ofNoApp() ? `<button type="button" class="of-card" ${basIr('cartao', { id: k })} aria-label="${rot}: ver os gastos">` : `<div class="of-card" role="img" aria-label="${rot}">`);
const ofFatura = (c) => { const f = (c.faturas || []).slice(-1)[0]; return f && f.valor != null ? +f.valor : c.saldo != null ? Math.abs(+c.saldo) : null; };
const ofTipoConta = (c) => (c.credito ? 'Cartão de crédito' : c.subtipo === 'SAVINGS_ACCOUNT' ? 'Poupança' : c.tipo === 'BANK' ? 'Conta corrente' : c.tipo === 'INVESTMENT' ? 'Investimentos' : 'Conta');

function ofTelaHtml() {
  const o = ofEstado();
  if (!temRecurso('open_finance')) return lockedHtml('open_finance');
  const aviso = podeOF() ? '' : `<p class="of-aviso keep"><span class="of-aviso-ic">${OF_IC.info}</span><span><b>Modo demonstração</b><small>Conectar banco funciona na versão online, com login.</small></span></p>`;
  const priv = `<p class="of-priv keep">${OF_IC.cad}<span>Só leitura, pela Pluggy, regulada pelo Banco Central. O app nunca movimenta dinheiro; desconecte quando quiser.</span></p>`;
  if (o.tela === 'escolher') {
    const q = FPIngest.textoNorm(o.busca || '').trim(); const lista = INSTITUICOES.filter(([id, nm]) => id !== 'dinheiro' && (!q || FPIngest.textoNorm(nm).includes(q)));
    return `${aviso}<div class="of-esc-h"><button type="button" class="of-circ" data-act="of-voltar" aria-label="Voltar para Contas conectadas">${OF_IC.volta}</button><div><h3 class="of-tit">Qual instituição?</h3><p class="of-sub keep">Banco, cartão ou corretora. Você entra nela e autoriza.</p></div></div>
      <label class="of-busca">${OF_IC.lupa}<input data-of-busca type="search" placeholder="Buscar" value="${esc(o.busca || '')}" aria-label="Buscar instituição" autocomplete="off"></label>
      <div class="of-grade">${lista.map(([id, nm]) => `<button type="button" class="of-inst" data-act="of-inst" data-id="${id}">${instIcone(id)}<span>${esc(id === 'outra' ? 'Outra' : nm)}</span></button>`).join('') || '<p class="of-vazio-s">Nenhuma com esse nome. Toque em "Outra".</p>'}</div>${priv}`;
  }
  const itens = ofItens(); const sync = Object.keys(o.sync).length > 0;
  if (!itens.length) return `${aviso}<div class="of-hero of-hero-vz"><span class="of-pilha" aria-hidden="true">${['nubank', 'itau', 'inter'].map((k) => instIcone(k)).join('')}</span>
      <h3 class="of-tit">Seus bancos, ao vivo</h3><p class="of-sub keep">Conecte uma vez e cada gasto entra sozinho, com categoria e no cartão certo. Saldo, limite e fatura sempre em dia.</p>
      <button type="button" class="btn primary lg of-cta" data-act="of-escolher">${OF_IC.mais}Conectar instituição</button></div>${capHtml()}${capComoHtml()}${priv}`;
  const contas = itens.flatMap((it) => (it.contas || []).map((c) => Object.assign({ it }, c)));
  // cartão cancelado ou bloqueado no banco não aparece (a fatura velha dele não interessa mais)
  const cartoes = contas.filter((c) => c.credito && !/CANCEL|BLOCK|INACTIVE|CLOSED/i.test(c.credito.status || '')); const corr = contas.filter((c) => !c.credito);
  const ult = Math.max(0, ...itens.map((it) => it.ultima || 0)); const ruins = itens.filter((it) => ['LOGIN_ERROR', 'OUTDATED', 'WAITING_USER_INPUT'].includes(it.status));
  const tSaldo = corr.reduce((s, c) => s + (+c.saldo || 0), 0); const tFat = cartoes.reduce((s, c) => s + (ofFatura(c) || 0), 0);
  const novos = itens.map((it) => it.ultimoNovo).filter(Boolean)[0];
  const hero = `<div class="of-hero"><div class="of-live"><span class="of-st-txt of-pill"><i class="of-dot${sync ? ' vai' : ruins.length ? ' ruim' : ''}" aria-hidden="true"></i>${sync ? 'Atualizando…' : ruins.length ? `${ruins.length === 1 ? 'Uma conexão precisa' : ruins.length + ' conexões precisam'} de atenção` : `Ao vivo · ${ofHa(ult)}`}</span>
      <button type="button" class="of-circ${sync ? ' gira' : ''}" data-act="of-sync-todos" aria-label="Atualizar agora" ${sync ? 'disabled' : ''}>${OF_IC.sync}</button></div>
    <div class="of-tot"><small>${corr.length ? 'Saldo nas contas' : 'Contas'}</small><b class="${tSaldo < 0 ? 'neg' : ''}">${corr.length ? brl(tSaldo) : 'Aguardando a 1ª leitura'}</b></div>
    ${cartoes.length ? `<div class="of-tot2"><span>Faturas abertas<small>${cartoes.length} ${cartoes.length === 1 ? 'cartão' : 'cartões'}</small></span><b>${brl(tFat)}</b></div>` : ''}
    ${novos ? `<p class="of-novo">${esc(novos)}</p>` : ''}</div>`;
  const cc = (c) => { const cr = c.credito; const k = c.inst || c.it.inst; const ii = instDe(k) || instDe('outra'); const fat = ofFatura(c); const uso = cr.limite ? Math.min(1, Math.max(0, 1 - (+cr.disponivel || 0) / cr.limite)) : null;
    const t = ((cr.bandeira || '') + ' ' + c.nome).toLowerCase(); const band = typeof CC_BAND === 'object' ? CC_BAND[/visa/.test(t) ? 'visa' : /master/.test(t) ? 'master' : /\belo\b/.test(t) ? 'elo' : ''] || '' : '';
    return `<article class="of-cc" style="--ib:${ii[2]};--if:${ii[3]}">${ofCardTag(k, `${esc(c.nome || 'Cartão')}, fatura ${fat != null ? brl(fat) : 'sem valor'}`)}
        <div class="of-card-top">${instIcone(k)}<span class="of-card-nfc" aria-hidden="true">${typeof CC_NFC === 'string' ? CC_NFC : ''}</span></div>
        <div class="of-card-mid">${typeof CC_CHIP === 'string' ? CC_CHIP : ''}<span class="of-card-fat"><small>Fatura atual</small><b>${fat != null ? brl(fat) : '—'}</b></span></div>
        <div class="of-card-bot"><span class="of-card-num">•••• ${esc(String(c.numero || '').slice(-4))}</span><span class="of-card-band">${band}</span></div></${ofNoApp() ? 'button' : 'div'}>
      <div class="of-cc-info"><div class="of-cc-l"><b>${esc(c.nome || 'Cartão')}</b><small>${[cr.vencimento && `vence ${dataBR(cr.vencimento).slice(0, 5)}`, cr.fechamento && `fecha ${dataBR(cr.fechamento).slice(0, 5)}`].filter(Boolean).join(' · ')}</small></div>
        ${uso != null ? `<span class="of-bar" aria-hidden="true"><i style="width:${(uso * 100).toFixed(1)}%"></i></span><small class="of-livre"><b>${brl0(+cr.disponivel || 0)}</b> livres de ${brl0(cr.limite)}</small>` : ''}
        <label class="of-pil"><span>Gastos em</span><select data-of-inst="${esc(c.it.id)}|${esc(c.id)}" aria-label="Cartão onde entram os gastos de ${esc(c.nome || 'cartão')}">${INSTITUICOES.filter(([id]) => id !== 'dinheiro').map(([id, nm]) => `<option value="${id}" ${k === id ? 'selected' : ''}>${esc(nm)}</option>`).join('')}</select></label></div></article>`; };
  const linha = (c) => `<li class="of-row">${instIcone(c.inst || c.it.inst)}<span class="of-row-n"><b>${esc(ofNomeConta(c, c.it))}</b><small>${ofTipoConta(c)}${c.numero ? ` •••${esc(String(c.numero).slice(-4))}` : ''}</small></span><b class="of-row-v${+c.saldo < 0 ? ' neg' : ''}">${c.saldo != null ? brl(+c.saldo) : '—'}</b></li>`;
  const con = (it) => { const s = o.sync[it.id]; const ruim = ruins.includes(it); const nc = (it.contas || []).length;
    const bk = ofBancosItem(it); const nomeC = bk.length ? bk.map((k) => instDe(k)[1]).join(' · ') : it.nome;
    return `<li class="of-row">${bk.length ? `<span class="of-pilha-p">${bk.slice(0, 3).map((k) => instIcone(k)).join('')}</span>` : instIcone(it.inst && instDe(it.inst) ? it.inst : 'outra')}<button type="button" class="of-row-n of-row-bt" data-act="of-per-pop" data-id="${esc(it.id)}" aria-label="Histórico de ${esc(nomeC)}: ${ofMesesIt(it)} meses"><b>${esc(nomeC)}</b><small class="${ruim ? 'warn' : ''}"><i class="of-dot${s ? ' vai' : ruim ? ' ruim' : ''}" aria-hidden="true"></i>${s ? 'Atualizando…' : ruim ? 'Precisa reconectar' : `${nc ? `${nc} ${nc === 1 ? 'conta' : 'contas'} · ` : ''}${ofHa(it.ultima)}`}</small><small class="of-row-per">${ofMesesIt(it)} meses de histórico ›</small></button>
      ${ruim ? `<button type="button" class="btn sm primary" data-act="of-reconectar" data-id="${esc(it.id)}">Reconectar</button>` : `<button type="button" class="of-circ sm${s ? ' gira' : ''}" data-act="of-sync" data-id="${esc(it.id)}" aria-label="Atualizar ${esc(it.nome)}" ${s ? 'disabled' : ''}>${OF_IC.sync}</button>`}
      <button type="button" class="of-x" data-act="of-remover" data-id="${esc(it.id)}">Desconectar</button></li>`; };
  return `${aviso}${hero}${capHtml()}
    ${cartoes.length ? `<h3 class="of-h">Cartões</h3><div class="of-ccs${cartoes.length === 1 ? ' um' : ''}">${cartoes.map(cc).join('')}</div>` : ''}
    ${corr.length ? `<h3 class="of-h">Contas</h3><ul class="of-ls">${corr.map(linha).join('')}</ul>` : ''}
    <h3 class="of-h">Conexões</h3><ul class="of-ls">${itens.map(con).join('')}</ul>
    <button type="button" class="btn primary lg of-cta" data-act="of-escolher">${OF_IC.mais}Conectar instituição</button>${capComoHtml()}${priv}`;
}

// abre o Pluggy Connect para a instituição escolhida (ou para renovar o consentimento de uma conexão: itemId)
async function ofConectar(inst, itemId) {
  if (!podeOF()) { toast('Conectar banco funciona na versão online, com login.'); return; }
  try {
    const [t] = await Promise.all([Store.pluggy(itemId ? { acao: 'token', itemId } : { acao: 'token' }), ofSdk()]); const cf = CFG.openFinance;
    // os modais são <dialog> (camada do topo): o widget vai num segundo <dialog> em tela cheia, acima deles
    let h = $('#of-host'); if (!h) { h = document.createElement('dialog'); h.id = 'of-host'; h.style.cssText = 'width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;animation:none'; document.body.appendChild(h); }
    h.innerHTML = ''; h.showModal(); const fecha = () => { if (h.open) h.close(); };
    // shortcut: hoje todas as instituições abrem o mesmo conector (CFG.openFinance.conectores, MeuPluggy); com `porInstituicao: { nubank: 612 }` no config, abre direto no banco
    const sel = cf.porInstituicao && cf.porInstituicao[inst];
    new window.PluggyConnect({ connectToken: t.accessToken, includeSandbox: !!cf.sandbox, language: 'pt', ...(itemId ? { updateItem: itemId } : {}), ...(sel ? { selectedConnectorId: sel } : cf.conectores && cf.conectores.length ? { connectorIds: cf.conectores } : {}),
      onSuccess: ({ item }) => { fecha(); const velho = ofItens().find((x) => x.id === item.id); const nomeCon = (item.connector && item.connector.name) || '';
        const i2 = velho ? velho.inst : inst && inst !== 'outra' ? inst : ofInstPorNome(nomeCon, 'outra');
        const novo = Object.assign({}, velho, { id: item.id, nome: velho ? velho.nome : (instDe(i2) && i2 !== 'outra' ? instDe(i2)[1] : nomeCon || 'Banco'), inst: i2, status: item.status });
        S.profile.pluggyItens = ofItens().filter((x) => x.id !== item.id).concat(novo); S.profile.pluggyRemovidos = (S.profile.pluggyRemovidos || []).filter((x) => x !== item.id); if (i2 !== 'outra') instMinhaAlternar(i2, true); touch('profile');
        ofEstado().tela = 'lista'; ofRepinta(); ofSincronizar(item.id, true); },
      onClose: fecha,
      onError: () => { fecha(); toast('A conexão com o banco não foi concluída. Tente de novo.'); } }).init(h);
  } catch (e) { toast(e && e.amigavel ? e.message : 'Não foi possível abrir o Open Finance agora.'); }
}

/* Traz os dados de uma conexão e grava direto: contas e cartões (saldo, limite, fatura) no perfil e os lançamentos
   no planejamento, pelo mesmo caminho da importação (processar → aplicar). `pedir`: pede ao banco dados novos antes. */
// quanto do histórico o banco manda (o Open Finance guarda até 12 meses); escolhido em Contas conectadas
const OF_MESES = [3, 6, 12];
const ofDesde = (meses) => { const d = new Date(); d.setMonth(d.getMonth() - meses); return d.toISOString().slice(0, 10); };
const ofMesesIt = (it) => (OF_MESES.includes(+(it || {}).meses) ? +it.meses : 12);
// período de uma conexão: tocar nela abre a caixinha com 3, 6 ou 12 meses; trocar busca de novo desde a data nova
// (o que já entrou não repete: a chave de cada lançamento barra)
function ofPerPop(id) {
  const it = ofItens().find((x) => x.id === id); if (!it) return; document.querySelector('.bas-gp')?.remove();
  const bk = ofBancosItem(it); const nome = bk.length ? bk.map((k) => instDe(k)[1]).join(' · ') : it.nome; const atual = ofMesesIt(it);
  const w = document.createElement('div'); w.className = 'bas-gp bas-pp of-pp'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', `Histórico de ${nome}`);
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f"><i class="bas-gp-alca" aria-hidden="true"></i>
    <div class="bas-pp-top">${bk.length ? `<span class="of-pilha-p">${bk.slice(0, 3).map((k) => instIcone(k)).join('')}</span>` : instIcone(it.inst && instDe(it.inst) ? it.inst : 'outra')}<span><b>${esc(nome)}</b><small>Quanto do histórico buscar</small></span></div>
    <div class="of-pp-ops" role="radiogroup" aria-label="Período">${OF_MESES.map((m) => `<button type="button" role="radio" aria-checked="${!it.de && m === atual}" data-act="of-periodo" data-id="${esc(id)}" data-v="${m}"><b>${m}</b><small>meses</small><em>desde ${esc(dataBR(ofDesde(m)).slice(3))}</em></button>`).join('')}</div>
    <details class="of-pp-cal"${it.de ? ' open' : ''}><summary>Escolher no calendário</summary><div class="of-pp-datas"><label><small>De</small><input type="date" name="of-de" value="${esc(it.de || ofDesde(atual))}" max="${new Date().toISOString().slice(0, 10)}"></label><label><small>Até</small><input type="date" name="of-ate" value="${esc(it.ate || new Date().toISOString().slice(0, 10))}" max="${new Date().toISOString().slice(0, 10)}"></label></div><button type="button" class="btn primary of-pp-ir" data-act="of-periodo-datas" data-id="${esc(id)}">Buscar esse período</button></details>
    <p class="of-pp-nota">O Open Finance guarda até 12 meses. Trocar o período busca os lançamentos e aportes desde a data escolhida; o que já entrou não se repete.</p></div>`;
  document.body.appendChild(w); if (typeof basGpArrastar === 'function') basGpArrastar(w);
  const esc0 = (e) => { if (e.key === 'Escape' && typeof basGastoFechar === 'function') basGastoFechar(); }; w._esc = esc0; addEventListener('keydown', esc0);
  requestAnimationFrame(() => w.classList.add('on'));
}
async function ofPeriodoDatas(id) {
  const it = ofItens().find((x) => x.id === id); const w = document.querySelector('.of-pp'); if (!it || !w) return;
  const de = w.querySelector('[name="of-de"]').value; const ate = w.querySelector('[name="of-ate"]').value;
  if (!de || !ate || de > ate) return toast('Escolha uma data inicial antes da final.');
  if (Date.now() - Date.parse(de) > 370 * 864e5) toast('O Open Finance guarda até 12 meses: o que for mais antigo pode não vir.');
  it.de = de; it.ate = ate; touch('profile'); document.querySelectorAll('.of-pp-ops button').forEach((b) => b.setAttribute('aria-checked', 'false'));
  toast(`Buscando de ${dataBR(de)} a ${dataBR(ate)}…`); const n = await ofSincronizar(id, false, de, ate);
  toast(n ? `${n} ${n === 1 ? 'lançamento novo' : 'lançamentos novos'} do período.` : 'Período atualizado.');
}
async function ofPeriodo(id, m) {
  const it = ofItens().find((x) => x.id === id); if (!it || !OF_MESES.includes(m)) return;
  document.querySelectorAll('.of-pp-ops button').forEach((b) => b.setAttribute('aria-checked', String(+b.dataset.v === m)));
  if (m === ofMesesIt(it) && !it.de) return; it.meses = m; delete it.de; delete it.ate; touch('profile'); toast(`Buscando os últimos ${m} meses no banco…`);
  const n = await ofSincronizar(id, false, ofDesde(m)); toast(n ? `${n} ${n === 1 ? 'lançamento novo' : 'lançamentos novos'} do histórico.` : 'Histórico atualizado.');
}
// resgate ou aporte anotado à mão num ativo do banco: entra na posição na hora e fica até o banco mostrar
// (o saldo dele andar metade do caminho) ou por 10 dias; o banco ainda prevalece depois disso
function cartAjuste(e, banco) {
  const j = e.ajuste; let v = banco;
  if (j) { const foi = j.v < 0 ? banco <= j.base + j.v / 2 : banco >= j.base + j.v / 2; if (foi || Date.now() - j.em > 10 * 864e5) delete e.ajuste; else v = banco + j.v; }
  e.valor = Math.max(0, Math.round(v * 100) / 100);
}
function cartAnotarMov(a, delta) {
  const e = cartEntry(E.ativoKey(a), false); if (!e || e.fonte !== 'pluggy' || !delta) return;
  const j = e.ajuste || {}; const banco = e.porItem ? Object.values(e.porItem).reduce((t, x) => t + (+x || 0), 0) : (+e.valor || 0) - (j.v || 0);
  e.ajuste = { base: j.base != null ? j.base : banco, v: Math.round(((j.v || 0) + delta) * 100) / 100, em: Date.now() }; cartAjuste(e, banco); touch('profile');
}
async function ofSincronizar(id, pedir, desdeForcado, ateForcado) {
  const o = ofEstado(); const it = ofItens().find((x) => x.id === id); if (!it || o.sync[id] || !podeOF() || !S.plan) return 0;
  o.sync[id] = true; ofRepinta();
  try {
    if (pedir) { const st = await Store.pluggy({ acao: 'atualizar', itemId: id }).catch(() => null); if (st) it.status = st.status; }
    // depois da primeira leitura, busca só os últimos 10 dias (o banco às vezes lança com atraso)
    // o histórico escolhido (12 meses por padrão) ainda não foi lido inteiro? busca desde o começo dele; depois, só os últimos 10 dias
    const alvo = it.de || ofDesde(ofMesesIt(it)); const curto = it.ultima ? new Date(it.ultima - 10 * 864e5).toISOString().slice(0, 10) : alvo;
    const desde = desdeForcado || (!it.lidoDesde || it.lidoDesde > alvo ? alvo : curto);
    const d = await Store.pluggy({ acao: 'dados', itemId: id, ...(desde ? { desde } : {}), ...(ateForcado ? { ate: ateForcado } : {}) });
    const antes = Object.fromEntries((it.contas || []).map((c) => [c.id, c.inst]));
    it.contas = (d.contas || []).map((c) => Object.assign({}, c, { inst: antes[c.id] || ofInstPorNome(c.nome, it.inst) }));
    // bandeira do cartão (Visa, Mastercard, Elo) pelos dados do banco ou pelo nome, sem trocar a que o cliente escolheu
    it.contas.filter((c) => c.credito).forEach((c) => { const t = ((c.credito.bandeira || '') + ' ' + c.nome).toLowerCase(); const b = /visa/.test(t) ? 'visa' : /master/.test(t) ? 'master' : /elo/.test(t) ? 'elo' : '';
      const ce = (S.profile.cartaoEstilo = S.profile.cartaoEstilo || {}); if (b && !(ce[c.inst] && ce[c.inst].b)) ce[c.inst] = Object.assign({}, ce[c.inst], { b }); });
    it.status = d.status || it.status; it.ultima = Date.now(); if (!it.lidoDesde || desde < it.lidoDesde) it.lidoDesde = desde;
    const instDaConta = Object.fromEntries(it.contas.map((c) => [c.id, c.inst]));
    const parsed = FPIngest.parsePluggy(d); parsed.transacoes.forEach((t) => { t.inst = instDaConta[t.conta] || (t.cartao ? it.inst : ''); });
    ofRenomearAtivos(d.investimentos || []); // antes de gravar: o que entrou com o código interno ganha o nome claro
    ofTirarDuplicados(parsed).forEach((y) => savePlanNow(y).catch(() => {}));
    const r = FPIngest.processar(parsed, ingCtx());
    capCasar(r.transacoes);
    const res = FPIngest.aplicar(r.transacoes, { ensurePlan, newId: uid, nomeArquivo: 'Open Finance' });
    ofProventosDoBanco(r.transacoes, desde).forEach((y) => { if (!res.anos.includes(y)) res.anos.push(y); });
    ofAportesDoBanco(r.transacoes, desde).forEach((y) => { if (!res.anos.includes(y)) res.anos.push(y); });
    Object.keys(S.plans || {}).forEach((y) => { if (S.plans[y] && FPIngest.casarEstornos(S.plans[y]) && !res.anos.includes(+y)) res.anos.push(+y); }); // gasto que voltou (Pix devolvido, estorno): sai das contas
    // saldo de cada ativo = soma do que cada conexão informa (XP e Rico podem mostrar o mesmo); vendido ou zerado conta zero,
    // assim a tela nunca volta para o custo que sobrou da conta (aplicado menos resgatado)
    const saldos = {}; const vistos = new Set(); (d.investimentos || []).forEach((i) => { const sp = FPIngest.ativoPluggy(i); saldos[sp.nome] = (saldos[sp.nome] || 0) + (i.status === 'TOTAL_WITHDRAWAL' ? 0 : Math.max(0, +i.balance || 0)); });
    Object.entries(saldos).forEach(([nome, v]) => { const sp = (d.investimentos || []).map((i) => FPIngest.ativoPluggy(i)).find((x) => x.nome === nome);

      const a = v > 0 ? FPIngest.garantirAtivo(S.plan, sp, uid) : (S.plan.ativos || []).find((z) => z.nome === nome); if (!a) return;
      vistos.add(E.ativoKey(a)); const e = cartEntry(E.ativoKey(a), true); e.porItem = Object.assign({}, e.porItem, { [id]: Math.round(v * 100) / 100 });
      cartAjuste(e, Object.values(e.porItem).reduce((t, x) => t + x, 0)); Object.assign(e, { fonte: 'pluggy', em: Date.now() }); });
    // vendido: o banco para de listar o ativo; o saldo que esta conexão tinha informado vira zero (lista vazia pode ser falha da leitura: não mexe)
    if (Object.keys(saldos).length) (S.profile.carteira || []).forEach((e) => { if (!e.porItem || !(+e.porItem[id] > 0) || vistos.has(e.k)) return;
      e.porItem = Object.assign({}, e.porItem, { [id]: 0 }); cartAjuste(e, Object.values(e.porItem).reduce((t, x) => t + x, 0)); e.em = Date.now(); });
    if (parsed.posicoes && parsed.posicoes.length && !res.anos.includes(S.year)) res.anos.push(S.year);
    ofMarcarAtivos(d.investimentos || [], it).forEach((y) => { if (!res.anos.includes(y)) res.anos.push(y); });
    res.anos.forEach((y) => { if (y === S.year) touch('plan'); else savePlanNow(y).catch(() => toast('Não foi possível salvar o ano ' + y + '. Tente de novo.')); });
    const n = res.despesas + res.rendas + res.investimentos + res.proventos;
    it.ultimoNovo = n ? `${n} ${n === 1 ? 'lançamento novo' : 'lançamentos novos'} na última atualização.` : '';
    touch('profile'); delete o.sync[id]; ofRepinta(); if (n) render();
    return n;
  } catch (e) { delete o.sync[id]; ofRepinta(); if (pedir) toast(e && e.amigavel ? e.message : 'Não foi possível ler o banco agora.'); return 0; }
}
/* Selo de origem: pílula pequena e legível embaixo do valor. Ao vivo (Open Finance, ponto que pulsa), Confirmado
   (anotado ou capturado e depois confirmado pelo banco), Celular (capturado), Arquivo (extrato); anotado por você fica sem selo */
const ORG_P = {
  vivo: ['Ao vivo', '<b class="org-dot"></b>', 'Lançado pelo banco, pelo Open Finance'],
  ok: ['Confirmado', '<svg viewBox="0 0 12 12"><path d="m2.8 6.2 2.1 2.1 4.3-4.6"/></svg>', 'Confirmado pelo banco'],
  cel: ['Celular', '<svg viewBox="0 0 12 12"><rect x="3.4" y="1.4" width="5.2" height="9.2" rx="1.4"/><path d="M5.3 8.6h1.4"/></svg>', 'Capturado no celular'],
  mao: ['À mão', '<svg viewBox="0 0 12 12"><path d="M2.5 9.5l.5-2 4.8-4.8 1.5 1.5L4.5 9l-2 .5z"/></svg>', 'Anotado por você'],
  arq: ['Arquivo', '<svg viewBox="0 0 12 12"><path d="M3.2 1.6h3.6l2 2v6.8H3.2zM6.6 1.6v2.2h2.2"/></svg>', 'Importado de extrato'],
};
const orgK = (origem) => (origem === 'pluggy' ? 'vivo' : origem === 'captura' ? 'cel' : origem && origem !== 'manual' ? 'arq' : null);
const orgPillK = (k) => (k && ORG_P[k] ? `<span class="org-p org-${k}" title="${ORG_P[k][2]}"><i aria-hidden="true">${ORG_P[k][1]}</i>${ORG_P[k][0]}</span>` : '');
const orgPill = (l) => (!l || l.conta ? '' : orgPillK(l.ofOk && l.origem !== 'pluggy' ? 'ok' : orgK(l.origem)));
// ativo: ao vivo se o saldo de hoje ou algum mês veio do Open Finance; arquivo se veio de relatório
function orgDoAtivo(a) {
  const e = cartEntry(E.ativoKey(a), false); const k = E.ativoKey(a); let vivo = e && e.fonte === 'pluggy'; let arq = e && e.fonte === 'import';
  Object.values(S.plans || {}).forEach((pl) => { const x = (pl.ativos || []).find((z) => E.ativoKey(z) === k); if (!x) return; if (x.of) vivo = true; [x.orgAp, x.orgPr].forEach((o) => Object.values(o || {}).forEach((v) => { if (v === 'pluggy') vivo = true; else if (v && v !== 'manual') arq = true; })); });
  return vivo ? 'vivo' : arq ? 'arq' : null;
}
// tela do ativo: de onde vem (instituição, Open Finance e quando atualizou) e os detalhes que o banco informa
function orgAtivoCard(a) {
  const k = orgDoAtivo(a); const e = cartEntry(E.ativoKey(a), false); const of = a.of || Object.values(S.plans || {}).map((pl) => ((pl.ativos || []).find((z) => E.ativoKey(z) === E.ativoKey(a)) || {}).of).find(Boolean);
  const itPos = e && e.porItem ? ofItens().filter((x) => +e.porItem[x.id] > 0) : []; /* sem o detalhe do banco: as conexões que informam o saldo dele */
  const item = (of && (ofItens().find((x) => x.id === of.item) || ofItens().find((x) => x.inst === of.inst || x.nome === of.banco))) || itPos[0]; const quando = (item && item.ultima) || (e && e.em);
  const ik = ofInstDoAtivo(a); const bs = []; /* banco do investimento ou da conexão de onde ele veio */
  const ofIc = ik ? instIcone(ik) : bs.length ? `<span class="of-pilha-p">${bs.slice(0, 3).map((b) => instIcone(b)).join('')}</span>` : instIcone('outra');
  const ofNm = ik ? instDe(ik)[1] : bs.length === 1 ? instDe(bs[0])[1] : 'Conta conectada'; const ofSub = !ik && bs.length > 1 ? `Open Finance · ${bs.map((b) => instDe(b)[1]).join(', ')}` : 'Open Finance';
  const topo = k === 'vivo'
    ? `<button type="button" class="org-at-o org-at-lk2" data-act="of-abrir" aria-label="Abrir Contas conectadas">${ofIc}<span><b>${esc(ofNm)}</b><small>${esc(ofSub)}${quando ? ` · ${ofHa(quando)}` : ''}</small></span>${orgPillK('vivo')}</button>`
    : k === 'arq' ? `<div class="org-at-o"><i class="org-at-ic">${ORG_P.arq[1]}</i><span><b>Importado de arquivo</b><small>Relatório da corretora ou extrato${e && e.em ? ` · saldo de ${dataBR(new Date(e.em).toISOString().slice(0, 10)).slice(0, 5)}` : ''}</small></span>${orgPillK('arq')}</div>`
    : `<div class="org-at-o"><i class="org-at-ic"><svg viewBox="0 0 12 12"><path d="M2.5 9.5l.5-2 4.8-4.8 1.5 1.5L4.5 9l-2 .5z"/></svg></i><span><b>Anotado por você</b><small>Valores lançados à mão</small></span>${temRecurso('open_finance') ? '<button type="button" class="org-at-lk" data-act="of-abrir">Conectar banco</button>' : ''}</div>`;
  const rend = of && of.orig > 0 && of.saldo > 0 ? of.saldo - of.orig : null; // o banco manda o valor aplicado e o saldo de hoje: a diferença é o que rendeu
  const linhas = of ? [['Emissor', of.emissor], ['Rentabilidade', of.taxa], ['Rendeu', rend != null ? `${rend >= 0 ? '+' : '−'}${brl(Math.abs(rend))} (${pct(rend / of.orig, 1)})` : ''], ['Vencimento', of.venc]].filter((x) => x[1]) : [];
  return `<section class="card org-at"><small class="org-at-t">De onde vem</small>${topo}${linhas.length ? `<dl>${linhas.map(([l, v]) => `<div><dt>${l}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}</section>`;
}
const orgAtivoMes = (a, y, m, pr) => { const pl = S.plans[y]; const k = E.ativoKey(a); const x = pl && (pl.ativos || []).find((z) => E.ativoKey(z) === k); const o = x && x[pr ? 'orgPr' : 'orgAp']; return orgK(o && o[m]); };

/* De onde veio cada lançamento, para o comprovante (nota fiscal): título, explicação e o carimbo */
function orgRecibo(l) {
  const ii = l.inst && instDe(l.inst);
  if (l.conta) return { t: 'Planejado no app', s: l.parcela ? 'Compra parcelada' : 'Conta fixa do mês', c: 'eu', k: 'Previsto' };
  if (l.origem === 'pluggy') return { t: 'Open Finance', s: `${ii ? ii[1] + ' · ' : ''}lançado pelo banco`, c: 'vivo', k: 'Ao vivo' };
  if (l.ofOk) return { t: l.origem === 'captura' ? 'Capturado no celular' : l.origem === 'manual' || !l.origem ? 'Anotado por você' : 'Extrato importado', s: `${ii ? ii[1] + ' confirmou' : 'O banco confirmou'} o gasto`, c: 'ok', k: 'Confirmado' };
  if (l.origem === 'captura') return { t: 'Capturado no celular', s: 'Confirmado por você', c: 'eu', k: 'Celular' };
  if (l.origem && l.origem !== 'manual') return { t: 'Extrato importado', s: 'Lido do arquivo do banco', c: 'eu', k: 'Arquivo' };
  return { t: 'Anotado por você', s: ofItens().length ? 'Ainda não confirmado pelo banco' : 'Registro manual', c: 'eu', k: 'Manual' };
}

/* A confirmar: gastos vistos no celular (notificação do banco ou da Wallet no Android; automação "Transação" do Atalhos
   no iPhone, pelo link ?capturar) ficam numa caixa até o cliente confirmar. Quando o Open Finance traz o mesmo gasto
   (mesmo valor, mesmo cartão, até 3 dias de diferença), os dois viram um só. */
const capLista = () => (S.profile && Array.isArray(S.profile.capturados) ? S.profile.capturados : []);
const capCasa = (c, data, valor, inst) => Math.abs(Math.abs(+c.valor) - Math.abs(+valor)) < 0.01 && Math.abs(Date.parse(c.data) - Date.parse(data)) <= 3 * 864e5 && (!c.inst || !inst || c.inst === inst);
const capHoje = () => { const h = new Date(); return `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, '0')}-${String(h.getDate()).padStart(2, '0')}`; };
// porta de entrada (link do Atalhos, plugin do Android ou window.cifraoCapturar): { valor, loja, cartao, data, texto, origem }
function capRegistrar(o) {
  o = o || {}; if (!S.profile) return null; let valor = FPIngest.numeroBR(String(o.valor == null ? '' : o.valor).replace(/[^\d,.-]/g, '')); let loja = String(o.loja || '').replace(/\s+/g, ' ').trim();
  if (o.texto) { const a = FPIngest.lerAvisoGasto(o.texto); if (!a) return null; valor = a.valor; loja = loja || a.loja; }
  if (!(valor > 0) || valor > 1e6) return null; valor = Math.round(valor * 100) / 100;
  const cart = String(o.cartao || '').slice(0, 60); const inst = instDe(cart) ? cart : ofInstPorNome(cart, '');
  const c = { id: uid(), data: /^\d{4}-\d{2}-\d{2}$/.test(o.data || '') ? o.data : capHoje(), valor, loja: loja.slice(0, 60) || 'Compra no cartão', inst, origem: String(o.origem || 'celular').slice(0, 20), em: Date.now() };
  if (capLista().some((x) => x.valor === c.valor && x.loja === c.loja && x.data === c.data)) return null; // o mesmo aviso repetido
  const plan = S.plans[+c.data.slice(0, 4)]; // já veio pelo Open Finance: não precisa confirmar
  if (plan && (plan.lancamentos || []).some((l) => (l.origem === 'pluggy' || l.origem === 'captura') && capCasa(c, l.data, l.valor, l.inst))) return null;
  if (c.origem === 'atalho') S.profile.capAtalho = true; // o atalho do iPhone funcionou: a tela Anotar gastos sozinho mostra ligado
  S.profile.capturados = capLista().concat(c); touch('profile'); ofRepinta(); if (typeof anRepinta === 'function') anRepinta();
  if (modoBasico() && typeof chegaAviso === 'function') chegaAviso({ titulo: 'Gasto para confirmar', texto: `${brl(c.valor)} em ${c.loja}. Toque para conferir.`, grupo: 'orcamento', ir: () => basAbrir('anotar') });
  else toastAcao(`Gasto de ${brl(c.valor)} em ${c.loja} para confirmar.`, 'Ver', () => (modoBasico() ? basAbrir('anotar') : ofAbrir())); return c;
}
window.cifraoCapturar = capRegistrar; // o plugin nativo do Android chama esta função com o texto da notificação
function capSalvarAnos(anos) { anos.forEach((y) => { if (y === S.year) touch('plan'); else savePlanNow(y).catch(() => toast('Não foi possível salvar o ano ' + y + '. Tente de novo.')); }); }
function capConfirmar(id) {
  const c = capLista().find((x) => x.id === id); if (!c || !S.plan) return;
  const r = FPIngest.processar({ transacoes: [{ data: c.data, descricao: c.loja, valor: -c.valor, fitid: 'captura:' + c.id, origem: 'captura' }], avisos: [] }, ingCtx());
  const t = r.transacoes[0]; if (t.destino !== 'despesa') ingDefinir(t, 'destino', 'despesa'); t.inst = c.inst; t.incluir = !t.duplicado;
  const res = FPIngest.aplicar(r.transacoes, { ensurePlan, newId: uid, nomeArquivo: 'Celular' }); capSalvarAnos(res.anos);
  S.profile.capturados = capLista().filter((x) => x.id !== id); touch('profile'); ofRepinta(); render();
  toast(`Confirmado em ${t.area || 'Outros'}.`);
}
function capDescartar(id) { S.profile.capturados = capLista().filter((x) => x.id !== id); touch('profile'); ofRepinta(); if (typeof anRepinta === 'function') anRepinta(); toast('Gasto descartado.'); }
// Open Finance chegou: o capturado que ainda esperava some da caixa (o banco confirmou); o que já estava no app (capturado e
// confirmado, lançado à mão ou de arquivo) vira um só com o do banco: não entra de novo, e o manual sem cartão ganha o cartão
function capCasar(rows) {
  let caps = capLista(); const anos = new Set(); const antes = caps.length;
  rows.forEach((t) => { if (t.duplicado || !t.incluir || t.destino !== 'despesa') return; const v = -t.valor;
    const i = caps.findIndex((c) => capCasa(c, t.data, v, t.inst)); if (i >= 0) { caps = caps.filter((_, k) => k !== i); return; }
    const plan = S.plans[t.ano]; const l = plan && (plan.lancamentos || []).find((x) => x.origem !== 'pluggy' && !x.ofOk && +x.valor > 0 && capCasa(x, t.data, v, t.inst));
    if (l) { l.ofOk = true; if (!l.inst && t.inst) l.inst = t.inst; t.incluir = false; plan.ingestao = plan.ingestao || { chaves: {}, arquivos: [] }; plan.ingestao.chaves[t.chave] = t.data; anos.add(t.ano); } });
  if (caps.length !== antes) { S.profile.capturados = caps; touch('profile'); }
  capSalvarAnos([...anos]);
}
// link do Atalhos (iPhone): ?capturar=1&valor=58,90&loja=IFOOD&cartao=Nubank. Espera o perfil carregar e limpa o endereço
(function capPeloLink() {
  const q = new URLSearchParams(location.search); if (!q.has('capturar')) return;
  const dados = { valor: q.get('valor'), loja: q.get('loja'), cartao: q.get('cartao'), data: q.get('data'), texto: q.get('texto'), origem: 'atalho' };
  history.replaceState(history.state, '', location.pathname + location.hash);
  let n = 0; const espera = setInterval(() => { if (S.profile && S.plan) { clearInterval(espera); if (!capRegistrar(dados)) toast('Esse gasto já estava no app.'); } else if (++n > 60) clearInterval(espera); }, 500);
})();
// link do Atalhos (iPhone) e de qualquer outro app: cifrao://capturar?valor=58,90&loja=IFOOD&cartao=Nubank abre o app instalado
const capLinkAtalho = () => (capNativo() ? 'cifrao://capturar?' : location.origin + location.pathname + '?capturar=1&') + 'valor=VALOR&loja=LOJA&cartao=CARTAO';
const capDoLink = (url) => { try { const u = new URL(url); const q = u.searchParams; if (!/capturar/.test(u.host + u.pathname) && !q.has('capturar')) return null;
  return { valor: q.get('valor'), loja: q.get('loja'), cartao: q.get('cartao'), data: q.get('data'), texto: q.get('texto'), origem: 'atalho' }; } catch (e) { return null; } };
// roda quando o perfil e o planejamento já carregaram (link que abre o app frio chega antes do login terminar)
function capQuando(fn) { let n = 0; const t = setInterval(() => { if (S.profile && S.plan) { clearInterval(t); fn(); } else if (++n > 120) clearInterval(t); }, 500); }
// app de banco (pacote do Android) → instituição do cartão; carteira digital sem banco no nome fica sem cartão
const CAP_APPS = { 'com.nu.': 'nubank', 'com.itau': 'itau', 'br.com.itau': 'itau', 'bradesco': 'bradesco', 'santander': 'santander', 'br.com.bb.': 'bb', 'caixa': 'caixa', 'br.com.xp.': 'xp', 'btgpactual': 'btg', 'intermedium': 'inter', 'c6bank': 'c6', 'picpay': 'picpay', 'mercadopago': 'mercadopago', 'sicoob': 'sicoob', 'ifood': 'ifood', 'neon': 'neon', 'uol.ps': 'pagbank', 'bancopan': 'pan', 'sicredi': 'sicredi', 'banrisul': 'banrisul', 'btg.': 'btg', 'agibank': 'agibank', 'br.com.bv': 'bv', 'safra': 'safra', 'original': 'original' };
const capInstDoApp = (pkg, texto) => { const k = Object.keys(CAP_APPS).find((x) => String(pkg || '').includes(x)); return k ? CAP_APPS[k] : ofInstPorNome(texto, ''); };
const capNativo = () => window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins ? window.Capacitor.Plugins : null;
const capPlugin = () => { const p = capNativo(); return p && window.Capacitor.getPlatform() === 'android' ? p.Captura : null; };
async function capLerFila() {
  const p = capPlugin(); if (!p || !S.profile || !S.plan) return;
  try { const est = await p.estado(); if (S.capAtiva !== est.ativa) { S.capAtiva = est.ativa; ofRepinta(); }
    if (est.ativa && typeof nativoAndroid === 'function' && nativoAndroid()) nativoAndroid().pedirAvisos().catch(() => {}); // o aviso "Anotar / Ignorar" precisa da permissão
    const r = await p.pendentes(); (r.itens || []).forEach((it) => { const c = capRegistrar({ texto: it.texto, cartao: capInstDoApp(it.app, it.texto), data: it.em ? capData(it.em) : '', origem: 'notificacao' }); if (c && it.confirmar) capConfirmar(c.id); }); // "Anotar" tocado na notificação
  } catch (e) { /* plugin ausente numa versão antiga do app: segue sem captura */ }
}
const capData = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
(function capLigarNativo() {
  const p = capNativo(); if (!p) return;
  if (p.App) { p.App.addListener('appUrlOpen', (e) => { const d = capDoLink(e && e.url); if (d) capQuando(() => { if (!capRegistrar(d)) toast('Esse gasto já estava no app.'); }); });
    p.App.getLaunchUrl().then((r) => { const d = capDoLink(r && r.url); if (d) capQuando(() => capRegistrar(d)); }).catch(() => {}); }
  const c = capPlugin(); if (!c) return;
  c.addListener('aviso', (it) => capQuando(() => { c.pendentes().catch(() => {}); capRegistrar({ texto: it.texto, cartao: capInstDoApp(it.app, it.texto), data: it.em ? capData(it.em) : '', origem: 'notificacao' }); }));
  capQuando(capLerFila); document.addEventListener('visibilitychange', () => { if (!document.hidden) capLerFila(); });
})();
function capHtml() {
  const caps = capLista().slice().sort((a, b) => (a.data < b.data ? 1 : -1));
  const lista = caps.length ? `<ul class="of-ls of-cap">${caps.map((c) => `<li class="of-row">${instIcone(c.inst || 'outra')}<span class="of-row-n"><b>${esc(c.loja)}</b><small>${dataBR(c.data).slice(0, 5)}${c.inst && instDe(c.inst) ? ` · ${esc(instDe(c.inst)[1])}` : ''} · pelo celular</small></span><b class="of-row-v">${brl(c.valor)}</b>
      <span class="of-cap-b"><button type="button" class="of-cap-n" data-act="cap-descartar" data-id="${esc(c.id)}">Descartar</button><button type="button" class="of-cap-s" data-act="cap-confirmar" data-id="${esc(c.id)}">Confirmar</button></span></li>`).join('')}</ul>` : '';
  return `${caps.length ? `<h3 class="of-h">A confirmar <span class="of-n">${caps.length}</span></h3>${lista}` : ''}`;
}
// como ligar a captura: fica no fim da tela, fechado (não é o assunto principal de Contas conectadas)
function capComoHtml() {
  // no App a captura tem a tela própria (anotar.js): aqui fica só o caminho até ela
  if (typeof modoBasico === 'function' && modoBasico() && typeof basTelaAnotar === 'function') return `<button type="button" class="card an-faixa" data-an="abrir"><span class="an-faixa-ic">${OF_IC.raio}</span><span class="bas-n"><b>Anotar gastos sozinho</b><small>Cada compra no celular vira um gasto para você confirmar.</small></span>${I.chev}</button>`;
  return `<details class="of-como"><summary><span class="of-aviso-ic">${OF_IC.raio}</span><span><b>Capturar gastos na hora</b><small>Cada compra no cartão do celular aparece aqui para você confirmar.</small></span></summary>
      <div class="of-como-c"><p><b>iPhone</b> · No app Atalhos, toque em Automação, depois em Nova automação e escolha <b>Transação</b> (seus cartões da Carteira). Em seguida, adicione a ação <b>Abrir URL</b> com o endereço abaixo, trocando VALOR, LOJA e CARTÃO pelas variáveis Valor, Comerciante e Cartão da transação.</p>
        <code class="of-link">${esc(capLinkAtalho())}</code><button type="button" class="btn sm" data-act="cap-copiar">Copiar endereço</button>
        <p><b>Android</b> · O app lê só os avisos de compra dos apps de banco e da carteira digital. Nada sai do celular: cada gasto espera aqui você confirmar. Gasto repetido ou que o banco já mandou não entra de novo.</p>
        ${capPlugin() ? (S.capAtiva ? `<p class="of-cap-ok">${OF_IC.ok}Captura ligada neste celular</p>` : '<button type="button" class="btn primary sm" data-act="cap-ligar">Ligar a captura neste celular</button>') : ''}</div></details>`;
}

// proventos do banco são a verdade do mês: o total que o Open Finance mostra para o ativo SUBSTITUI o do mês (lançado à mão,
// importado ou somado antes), em vez de somar por cima. Só meses lidos inteiros (do dia 1 em diante), para não trocar por um pedaço.
/* Aporte à mão + o mesmo aporte vindo do banco = contado duas vezes (o patrimônio subia demais e depois "caía" para o valor real).
   Nos meses que o banco informou por inteiro, o que vale é o do banco; da parte à mão só fica o resgate (a XP não manda vendas).
   Fica idempotente: a parte do banco e a parte à mão de cada mês ficam guardadas em apPartes. */
function ofAportesDoBanco(txs, desde) {
  const tot = {}; txs.filter((t) => t.origem === 'pluggy' && t.destino === 'investimento' && t.ativo && /^\d{4}-\d{2}-\d{2}/.test(t.data) && t.data.slice(0, 7) + '-01' >= desde)
    .forEach((t) => { const k = `${t.data.slice(0, 4)}|${+t.data.slice(5, 7) - 1}|${t.ativo.nome}`; tot[k] = (tot[k] || 0) - (+t.valor || 0); });
  const anos = new Set();
  Object.entries(tot).forEach(([k, v]) => { const [y, m, nome] = k.split('|'); const pl = S.plans[y]; if (!pl) return; const nn = FPIngest.nucleoNome(nome);
    const a = (pl.ativos || []).find((z) => E.norm(z.nome) === E.norm(nome)); if (!a) return;
    v = Math.round(v * 100) / 100; const agora = +a.ap[m] || 0; const pp = (a.apPartes || {})[m];
    // parte à mão: sem partes ainda, é o que passa do banco; com partes, se você mexeu no mês depois, vale a sua mudança
    const mao = Math.round((pp ? (Math.abs(agora - ((+pp.pluggy || 0) + (+pp.manual || 0))) < 0.01 ? +pp.manual || 0 : agora - (+pp.pluggy || 0)) : agora - v) * 100) / 100;
    const fica = Math.min(0, mao); const novo = Math.round((v + fica) * 100) / 100;
    if (Math.abs(agora - novo) < 0.01 && pp) return;
    a.ap[m] = novo; a.apPartes = Object.assign({}, a.apPartes, { [m]: { pluggy: v, manual: fica } }); a.orgAp = Object.assign({}, a.orgAp, { [m]: 'pluggy' }); anos.add(+y); });
  return [...anos];
}
function ofProventosDoBanco(txs, desde) {
  const tot = {}; txs.filter((t) => t.origem === 'pluggy' && t.destino === 'provento' && t.ativo && /^\d{4}-\d{2}-\d{2}/.test(t.data) && t.data.slice(0, 7) + '-01' >= desde)
    .forEach((t) => { const k = `${t.data.slice(0, 4)}|${+t.data.slice(5, 7) - 1}|${t.ativo.nome}`; tot[k] = (tot[k] || 0) + Math.abs(+t.valor || 0); });
  const anos = new Set();
  Object.entries(tot).forEach(([k, v]) => { const [y, m, nome] = k.split('|'); const pl = S.plans[y]; if (!pl) return; const a = (pl.ativos || []).find((z) => E.norm(z.nome) === E.norm(nome)); if (!a) return;
    v = Math.round(v * 100) / 100; if (Math.abs((+a.pr[m] || 0) - v) < 0.01 && Object.keys((a.prPartes || {})[m] || {}).join() === 'pluggy') return;
    a.pr[m] = v; a.prPartes = Object.assign({}, a.prPartes, { [m]: { pluggy: v } }); a.orgPr = Object.assign({}, a.orgPr, { [m]: 'pluggy' }); anos.add(+y); });
  return [...anos];
}
// conserta o que já entrou em dobro: aplicação vista na conta corrente ("(a classificar)") no mesmo mês em que o investimento informou a compra
function ofTirarDuplicados(parsed) {
  const inv = {}; parsed.transacoes.filter((t) => t.ativo && t.destino === 'investimento').forEach((t) => { const k = t.data.slice(0, 7); inv[k] = (inv[k] || 0) + -t.valor; });
  const anos = [];
  Object.entries(S.plans).forEach(([y, pl]) => { let mudou = false;
    pl.ativos = (pl.ativos || []).filter((a) => {
      if (!/\(a classificar\)/i.test(a.nome || '')) return true; let tirou = false;
      // só rendimento da conta (sem aporte), vindo do banco: não é provento de ativo; sai daqui (daqui pra frente entra como renda)
      const soPr = !(a.ap || []).some((v) => v) && Object.keys(a.orgPr || {}).length && Object.values(a.orgPr).every((o) => o === 'pluggy');
      if (soPr) { mudou = true; return false; }
      // "(a classificar)" feito só de aplicações/resgates da conta lidos pelo banco (Aportes, Renda fixa, Tesouro): não é ativo; o saldo vem das posições
      const soApBanco = (a.ap || []).some((v) => v) && (a.ap || []).every((v, m) => !v || (a.orgAp || {})[m] === 'pluggy') && !(a.pr || []).some((v) => v);
      if (soApBanco) { mudou = true; return false; }
      (a.ap || []).forEach((v, m) => { const k = `${y}-${String(m + 1).padStart(2, '0')}`; const org = (a.orgAp || {})[m];
        if (!v || org !== 'pluggy' || !inv[k] || Math.sign(inv[k]) !== Math.sign(v) || Math.abs(inv[k]) < Math.abs(v) - 0.01) return;
        inv[k] -= v; a.ap[m] = 0; delete a.orgAp[m]; mudou = tirou = true; });
      const vazio = !(a.ap || []).some((v) => v) && !(a.pr || []).some((v) => v);
      return !(vazio && tirou);
    });
    if (mudou) { if (+y === S.year) touch('plan'); else anos.push(+y); } });
  return anos;
}
// investimentos do banco: nome claro no lugar do código interno (a chave da carteira acompanha) e de onde veio cada um
function ofRenomearAtivos(invs) {
  invs.forEach((inv) => { const novo = FPIngest.ativoPluggy(inv); const velho = FPIngest.nomePluggyAntigo(inv); if (velho === novo.nome) return;
    Object.entries(S.plans).forEach(([y, pl]) => { const a = (pl.ativos || []).find((z) => z.nome === velho); if (!a || (pl.ativos || []).some((z) => z.nome === novo.nome)) return;
      const k0 = E.ativoKey(a); Object.assign(a, { nome: novo.nome, tipo: novo.tipo, classe: novo.classe });
      const e = (S.profile.carteira || []).find((x) => x.k === k0); if (e) { e.k = E.ativoKey(a); touch('profile'); }
      if (+y === S.year) touch('plan'); else savePlanNow(+y).catch(() => {}); }); });
  // classe antiga "CDB's" (juntava CDB, LCI e LCA) passa para a classe certa; a chave da carteira acompanha
  const VELHAS = ["CDB's", 'Crédito privado'];
  invs.forEach((inv) => { const novo = FPIngest.ativoPluggy(inv); if (VELHAS.includes(novo.classe)) return;
    Object.entries(S.plans).forEach(([y, pl]) => { const a = (pl.ativos || []).find((z) => z.nome === novo.nome && VELHAS.includes(z.classe)); if (!a) return;
      const k0 = E.ativoKey(a); a.classe = novo.classe; const e = (S.profile.carteira || []).find((x) => x.k === k0); if (e) { e.k = E.ativoKey(a); touch('profile'); }
      if (+y === S.year) touch('plan'); else savePlanNow(+y).catch(() => {}); }); });
}
// banco onde o investimento está: o que a Pluggy informa; senão, o único banco da conexão (MeuPluggy junta vários e aí não dá para saber)
// banco de uma conexão: o que você escolheu ao conectar; senão, o único banco das contas dela
function ofInstItem(it) { if (!it) return ''; if (it.inst && it.inst !== 'outra' && instDe(it.inst)) return it.inst; const bs = ofBancosItem(it); if (bs.length === 1) return bs[0];
  /* contas de mais de um banco (ex.: conta XP + cartão Rico): o investimento fica na conta, não no cartão */
  const cc = ofBancosItem({ contas: (it.contas || []).filter((c) => !c.credito && c.tipo !== 'CREDIT') }); return cc.length === 1 ? cc[0] : ''; }
// banco de um ativo do Open Finance: o do investimento; senão, o da conexão que o trouxe ou que informa o saldo dele
function ofInstDoAtivo(a) {
  const k = E.ativoKey(a); const of = a.of || Object.values(S.plans || {}).map((pl) => ((pl.ativos || []).find((z) => E.ativoKey(z) === k) || {}).of).find(Boolean);
  if (of && of.v === 2 && of.inst && of.inst !== 'outra' && instDe(of.inst)) return of.inst;
  const its = ofItens(); const porItem = (cartEntry(k, false) || {}).porItem || {};
  const it = (of && of.v === 2 && its.find((x) => x.id === of.item)) || its.find((x) => +porItem[x.id] > 0); return ofInstItem(it);
}
function ofInstInv(inv, it) {
  const n = (inv.institution && (inv.institution.name || inv.institution)) || ''; const k = typeof n === 'string' ? ofInstPorNome(n) : '';
  return k || ofInstItem(it); // a Pluggy não manda o banco do investimento (institution vem vazio): vale a conexão de onde ele veio (XP, Itaú...)
}
function ofMarcarAtivos(invs, it) {
  const anos = new Set();
  invs.forEach((inv) => { const nome = FPIngest.ativoPluggy(inv).nome; const det = FPIngest.detalhePluggy(inv); const nn = FPIngest.nucleoNome(nome);
    Object.entries(S.plans).forEach(([y, pl]) => (pl.ativos || []).filter((a) => a.nome === nome).forEach((a) => {
      const ins = ofInstInv(inv, it); a.of = { v: 2, id: inv.id, item: it.id, inst: ins, banco: ins ? instDe(ins)[1] : '', emissor: det.emissor, taxa: det.taxa, venc: det.venc, orig: +inv.amountOriginal || null, saldo: +inv.balance || null }; anos.add(+y); })); });
  return [...anos];
}
async function ofSincronizarTodos(pedir) { let n = 0; for (const it of ofItens()) n += await ofSincronizar(it.id, pedir); return n; }
// automático: ao abrir o app e a cada minuto confere se alguma conexão passou de OF_AUTO_MIN sem atualizar (sem pedir coleta ao banco: usa a coleta diária da Pluggy)
function ofAuto() {
  if (document.hidden || !S.profile || !S.plan || !podeOF() || !temRecurso('open_finance')) return;
  ofItens().filter((it) => !it.ultima || Date.now() - it.ultima > OF_AUTO_MIN * 6e4).forEach((it) => ofSincronizar(it.id, false));
}
setTimeout(ofAuto, 4000); setInterval(ofAuto, 6e4); document.addEventListener('visibilitychange', ofAuto);
async function ofRemover(id) {
  if (!confirm('Desconectar esta instituição? O que já entrou continua no seu planejamento.')) return;
  try { await Store.pluggy({ acao: 'remover', itemId: id }); } catch (e) { toast(e && e.amigavel ? e.message : 'Não foi possível desconectar agora.'); return; }
  S.profile.pluggyItens = ofItens().filter((x) => x.id !== id); S.profile.pluggyRemovidos = (S.profile.pluggyRemovidos || []).concat(id).slice(-50); touch('profile'); toast('Instituição desconectada. O que já foi importado continua no seu planejamento.'); ofRepinta();
}
// escolha do cartão de cada conta de crédito e busca da tela de instituições (sem render())
document.addEventListener('change', (e) => { const el = e.target; if (!el.dataset || !el.dataset.ofInst) return;
  const [iid, cid] = el.dataset.ofInst.split('|'); const it = ofItens().find((x) => x.id === iid); const c = it && (it.contas || []).find((x) => x.id === cid); if (!c) return;
  c.inst = el.value; instMinhaAlternar(el.value, true); touch('profile'); ofRepinta(); toast('Os próximos gastos deste cartão vão para ' + instDe(el.value)[1] + '.'); });
document.addEventListener('input', (e) => { const el = e.target; if (!el.dataset || el.dataset.ofBusca == null) return; ofEstado().busca = el.value;
  const g = $('#of-root .of-grade'); if (!g) return; const tmp = document.createElement('div'); tmp.innerHTML = ofTelaHtml(); g.replaceWith(tmp.querySelector('.of-grade')); });
// posição de hoje dos investimentos (arquivo da corretora ou leitura antiga): vai para o "Tenho hoje" da carteira se o cliente deixar marcado
const ingPosUsar = (g) => !!(g && g.parsed && g.parsed.posicoes && g.parsed.posicoes.length && g.usarPos !== false);
function ingPosHtml(g) {
  const ps = (g.parsed && g.parsed.posicoes) || []; if (!ps.length) return '';
  const tot = ps.reduce((s, p) => s + p.valor, 0);
  return `<div class="ing-pos"><label><input type="checkbox" data-ing-pos ${g.usarPos !== false ? 'checked' : ''}> Atualizar o "Tenho hoje" de ${ps.length} ${ps.length === 1 ? 'investimento' : 'investimentos'} na carteira (${brl0(tot)})</label>
    ${ps.map((p) => `<p class="ing-opts"><span>${esc(p.ativo.nome)} <small>${esc(p.ativo.classe)}</small></span><b>${brl0(p.valor)}</b></p>`).join('')}
    <p class="cap">Saldo informado pela instituição hoje. Ativos que ainda não existem no planejamento são criados.</p></div>`;
}
// na importação, só o atalho para Contas conectadas (o Open Finance não passa mais pela prévia)
const ofAtalhoHtml = () => (temRecurso('open_finance') ? `<button type="button" class="ing-of-at" data-act="of-abrir"><b>Conectar banco ao vivo</b><small>Open Finance: os gastos entram sozinhos, sem baixar extrato.</small></button>` : '');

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
  if (g.estado === 'inicio') h = (corretora ? '' : ofAtalhoHtml()) + drop + (corretora
    ? `<ol class="passos"><li>Entre em <b>investidor.b3.com.br</b> (Área do Investidor da B3, gratuita e com todas as suas corretoras).</li><li>Vá em <b>Extratos</b> e escolha <b>Movimentação</b> (compras, vendas e proventos) ou <b>Negociação</b> (só compras e vendas).</li><li>Filtre o período e baixe em <b>Excel</b>. Solte o arquivo aqui.</li></ol><p class="cap">Reconheço ações, FIIs, ETFs, BDRs e Tesouro Direto, separo aportes, resgates e proventos e ignoro eventos sem dinheiro (bonificação, desdobro, atualização). Reimportar o mesmo período não duplica nada.</p>`
    : `<p class="cap">Dica: no aplicativo do seu banco, exporte o extrato do mês em OFX ou CSV. Eu reconheço a categoria de cada lançamento, separo entradas, gastos, aportes e proventos e evito duplicar o que já foi importado. Para a carteira, use "Importar da corretora" em Investimentos.</p>`);
  else if (g.estado === 'lendo') h = `<p class="mmsg">${esc(g.msg || 'Lendo ' + g.nome + '…')}</p><div class="skel" style="height:90px"></div>`;
  else if (g.estado === 'bloqueado') h = lockedHtml('ia_pdf') + drop;
  else if (g.estado === 'erro') h = `<div class="notice">${esc(g.msg)}</div>` + drop;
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
  pos.forEach((p) => { const a = FPIngest.garantirAtivo(S.plan, p.ativo, uid); Object.assign(cartEntry(E.ativoKey(a), true), { valor: p.valor, fonte: 'import', em: Date.now() }); });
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
