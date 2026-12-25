// Outras contas (App, tela `conexoes`, aberta em Configurações › Conexões). Fiel à referência pedida pelo Nathan:
// 1) escolher onde conectar: as logos oficiais em vidro atrás do ícone do app do Cifrão, e a grade para escolher;
// 2) o app escolhido desliza para o lado do Cifrão, com o que ele faz e o botão que faz.
// O que funciona hoje, sem conta nem servidor: cada app recebe um arquivo pelo compartilhar do aparelho
// (Agenda: .ics com as contas do ano; Planilhas: .xlsx mês a mês; Docs: documento do mês; Drive: backup) e o
// ChatGPT e o Claude recebem o resumo do mês copiado. Nada sai sem o toque do cliente. Um app sem ação (null)
// mostra "em breve" e guarda o interesse (S.profile.conexoesQuero).
// Uso de cada um em S.profile.conexoes = { id: 'AAAA-MM-DD' }. A troca de passo não redesenha o topo (cxIr).
const CX_APPS = [
  ['agenda', 'Agenda', 'As suas contas de todo mês no calendário', ['Cada conta do ano no dia que você escolher', 'Lembrete um dia antes de vencer', 'Funciona no Google Agenda e no calendário do iPhone'], 'Adicionar à agenda'],
  ['drive', 'Drive', 'Uma cópia completa dos seus dados numa pasta sua', ['Backup de todos os anos num arquivo só', 'Volta para o Cifrão em Restaurar backup', 'Você guarda e apaga quando quiser'], 'Salvar no Drive'],
  ['planilhas', 'Planilhas', 'Os seus números numa planilha', ['Entradas, gastos, sobra e aportes mês a mês', 'Os gastos do mês linha a linha', 'Abre no Planilhas Google e no Excel'], 'Criar a planilha'],
  ['docs', 'Docs', 'O resumo do mês num documento seu', ['Quanto entrou, saiu e sobrou', 'Para onde foi o dinheiro, por área', 'As contas do mês e o que falta pagar'], 'Criar o documento'],
  ['chatgpt', 'ChatGPT', 'Pergunte sobre o seu dinheiro no ChatGPT', ['O resumo do mês vai copiado, sem nome nem conta', 'Você cola e pergunta o que quiser', 'Nada é enviado sem o seu toque'], 'Levar para o ChatGPT'],
  ['claude', 'Claude', 'Pergunte sobre o seu dinheiro no Claude', ['O resumo do mês vai copiado, sem nome nem conta', 'Você cola e pergunta o que quiser', 'Nada é enviado sem o seu toque'], 'Levar para o Claude'],
];
const CX_POS = ['claude', 'chatgpt', 'drive', 'planilhas', 'agenda', 'docs']; // lugar de cada logo no topo (t0 maior e nítido)
const cxSvg = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`; // ícone da linha Conexões em Configurações (app.js)
const cxLogo = (k) => `<img src="assets/img/apps/${k}.svg" alt="" draggable="false">`;
const cxQuero = () => (S.profile.conexoesQuero = S.profile.conexoesQuero || {});
const cxUsos = () => (S.profile.conexoes = S.profile.conexoes || {});
const cxApp = (id) => CX_APPS.find((a) => a[0] === id);
const cxEstado = (k) => { const u = cxUsos()[k]; if (u) return ['Usado ' + u.split('-').reverse().slice(0, 2).join('/'), 'on']; if (!cxApp(k)[4]) return cxQuero()[k] ? ['Pedido', 'on'] : ['Em breve', '']; return ['', '']; };

function cxPe(id) {
  if (!id) return `<h2 class="cx-t">Conecte suas outras contas</h2><p class="cx-s">Escolha onde o Cifrão vai trabalhar junto com você.</p>
    <div class="cx-grade">${CX_APPS.map(([k, nome]) => { const [t, c] = cxEstado(k); return `<button class="card cx-op" data-cx="ir" data-id="${k}"><i class="cx-op-ic">${cxLogo(k)}</i><b>${nome}</b>${t ? `<small${c ? ' class="on"' : ''}>${t}</small>` : ''}</button>`; }).join('')}</div>
    <p class="cx-priv">${I.lock || ''}Nada sai do Cifrão sem o seu toque.</p>`;
  const [k, nome, sub, itens, acao] = cxApp(id); const lista = `<ul class="card cx-faz">${itens.map((t) => `<li><i>${I.check}</i>${t}</li>`).join('')}</ul>`;
  if (!acao) { const on = !!cxQuero()[k];
    return `<span class="cx-breve">Em breve</span><h2 class="cx-t">Conectar ${nome}</h2><p class="cx-s">${sub}.</p>${lista}
      <p class="cx-nota">Ler e-mails exige uma aprovação de segurança do Google, que está em andamento. Até lá nada é conectado. Peça e você é avisado primeiro.</p>
      <button class="cx-cta${on ? ' on' : ''}" data-cx="quero" data-id="${k}" aria-pressed="${on}">${on ? 'Você será avisado' : 'Quero quando chegar'}</button>
      <button class="cx-link" data-cx="ir">Escolher outro app</button>`; }
  const dia = (S.profile.prefs && S.profile.prefs.diaContas) || 10;
  const extra = k === 'agenda' ? `<label class="card cx-dia"><span><b>Dia das contas</b><small>Em que dia do mês elas vencem</small></span><input type="number" inputmode="numeric" min="1" max="28" value="${dia}" data-cx-dia aria-label="Dia das contas"></label>` : '';
  const ia = { chatgpt: ['ChatGPT', 'https://chatgpt.com/'], claude: ['Claude', 'https://claude.ai/new'] }[k];
  const nota = ia ? `O resumo é copiado e o ${ia[0]} abre. Cole na conversa e pergunte. Vai sem o seu nome e sem dados de conta.`
    : 'Na tela de compartilhar, escolha ' + ({ agenda: 'Agenda ou Google Agenda', drive: 'Drive', planilhas: 'Planilhas ou Drive', docs: 'Docs ou Drive' }[k]) + '. O arquivo só sai quando você escolhe.';
  return `<h2 class="cx-t">${nome} + Cifrão</h2><p class="cx-s">${sub}.</p>${lista}${extra}
    <p class="cx-nota">${nota}</p><button class="cx-cta" data-cx="fazer" data-id="${k}">${acao}</button><button class="cx-link" data-cx="ir">Escolher outro app</button>`;
}
function basTelaConexoes() {
  const sel = S.cxSel || '';
  const tiles = CX_POS.map((k, i) => `<i class="cx-tl t${i}${k === sel ? ' on' : ''}" data-id="${k}" style="--d:${i * 70}ms">${cxLogo(k)}</i>`).join('');
  return basDet('', `<div class="cx">
    <div class="cx-hero${sel ? ' sel' : ''}" aria-hidden="true"><span class="cx-aura"></span>${tiles}<span class="cx-elo"><i></i><i></i><i></i></span><i class="cx-tl cif"><img src="assets/img/icon-512.png" alt="" draggable="false"><span class="cx-bri"></span></i></div>
    <div class="cx-pe">${cxPe(sel)}</div></div>`);
}
BAS_TELAS.conexoes = basTelaConexoes; BAS_SEM_OLHO.push('conexoes');

function cxIr(id) {
  S.cxSel = id || ''; const h = document.querySelector('.cx-hero'), pe = document.querySelector('.cx-pe'); if (!h || !pe) return render();
  h.classList.toggle('sel', !!id); h.querySelectorAll('.cx-tl[data-id]').forEach((t) => t.classList.toggle('on', t.dataset.id === id));
  pe.classList.remove('entra'); void pe.offsetWidth; pe.innerHTML = cxPe(id); pe.classList.add('entra');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (typeof basSom === 'function') basSom('toque');
}

/* ---------- o que cada app recebe ---------- */
// valores nos arquivos (não é tela: o olho oculto vale só para o que aparece no app)
const cxR = (v) => (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const cxHoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function cxMes(m) {
  const C = S.C || {}; const g = (entradasMes(m) || []).filter((x) => x.valor > 0); const areas = {};
  g.forEach((x) => { areas[x.area] = (areas[x.area] || 0) + x.valor; });
  return { m, nome: cap(MES_LONGO[m]), ano: S.year, ent: +(C.receita || [])[m] || 0, sai: +(C.despesas || [])[m] || 0, sob: +(C.investAlocado || [])[m] || 0, apl: +(C.aplicado || [])[m] || 0,
    areas: Object.entries(areas).sort((a, b) => b[1] - a[1]), gastos: g, contas: basContas(m) };
}
async function cxEnviar(blob, nome, titulo) {
  const file = new File([blob], nome, { type: blob.type });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: titulo }); return true; } } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Arquivo salvo. Abra ou envie de onde quiser.'); return true;
}
// Agenda: um evento de dia inteiro por conta, de agora até dezembro, com lembrete na véspera
function cxIcs(dia) {
  const esc2 = (t) => String(t).replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  const p2 = (n) => String(n).padStart(2, '0'); const ano = S.year; const ini = ano === new Date().getFullYear() ? new Date().getMonth() : 0;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = [];
  for (let m = ini; m < 12; m++) {
    const d = Math.min(dia, new Date(ano, m + 1, 0).getDate()), fim = new Date(ano, m, d + 1);
    basContas(m).itens.forEach((c) => ev.push(['BEGIN:VEVENT', `UID:cifrao-${c.id}-${ano}${p2(m + 1)}@cifrao`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ano}${p2(m + 1)}${p2(d)}`,
      `DTEND;VALUE=DATE:${fim.getFullYear()}${p2(fim.getMonth() + 1)}${p2(fim.getDate())}`, `SUMMARY:${esc2('Pagar ' + c.nome + (c.parcela ? ` (${c.parcela.i}/${c.parcela.n})` : ''))}`,
      `DESCRIPTION:${esc2(cxR(c.valor) + ' · anotado no Cifrão')}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc2('Amanhã vence: ' + c.nome)}`, 'TRIGGER:-P1D', 'END:VALARM', 'END:VEVENT'].join('\r\n')));
  }
  return { n: ev.length, txt: ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cifrao//Contas//PT', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Contas do Cifrão', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n' };
}
async function cxPlanilha() {
  const d = cxMes(S.mes); return papelPlanilha({ titulo: `Mês a mês de ${S.year}`, folhas: [{ nome: 'Mês a mês', cols: [['Mês', 'texto', 18], ['Entradas', 'reais'], ['Gastos', 'reais'], ['Sobra', 'reais'], ['Aportes', 'reais']], linhas: Array.from({ length: 12 }, (_, m) => { const x = cxMes(m); return [x.nome, x.ent, x.sai, x.sob, x.apl]; }), soma: [1, 2, 3, 4] },
    { nome: `Gastos de ${d.nome}`, titulo: `Gastos de ${d.nome}`, cols: [['Dia', 'numero', 9], ['Gasto', 'texto', 36], ['Área', 'texto', 22], ['Valor', 'reais']], linhas: d.gastos.map((x) => [x.dia || '', x.nome, x.area, x.valor]), soma: [3] }] });
}
function cxDoc() {
  const d = cxMes(S.mes); const tr = (a) => `<tr>${a.map((x, k) => `<td style="padding:7px 10px;border-bottom:1px solid #DEE5FF;color:#0B1240${k ? ';text-align:right' : ''}">${esc(String(x))}</td>`).join('')}</tr>`, h2 = (t) => `<h2 style="margin:26px 0 8px;font-size:15pt;color:#1428F5">${t}</h2>`, tab = (c) => `<table width="100%" cellspacing="0" style="border-collapse:collapse;font-size:11pt">${c}</table>`;
  const html = `<html><head><meta charset="utf-8"><title>Resumo de ${d.nome}</title></head><body style="font-family:Arial,sans-serif">
    <table width="100%" cellspacing="0" style="background:#1428F5"><tr><td style="padding:26px 24px;color:#FFFFFF"><b style="font-size:13pt">${esc(CFG.marca || 'Cifrão')}</b><br><br><b style="font-size:24pt">Resumo de ${d.nome} de ${d.ano}</b><br><span style="font-size:10pt">${papelNome() ? `Preparado para ${esc(papelNome())} · ` : ''}${cxHoje().split('-').reverse().join('/')}</span></td></tr></table>
    ${h2('O mês em números')}${tab(tr(['Entrou', cxR(d.ent)]) + tr(['Saiu', cxR(d.sai)]) + tr(['Sobrou', cxR(d.sob)]) + tr(['Investido', cxR(d.apl)]))}
    ${h2('Para onde foi o dinheiro')}${tab(d.areas.map(([a, v]) => tr([a, cxR(v), d.sai > 0 ? Math.round((v / d.sai) * 100) + '%' : ''])).join('') || tr(['Nenhum gasto anotado']))}
    ${h2('Contas do mês')}${tab(d.contas.itens.map((c) => tr([c.nome, cxR(c.valor), c.pago ? 'Paga' : 'Falta pagar'])).join('') || tr(['Nenhuma conta fixa']))}
    <p style="color:#0B1240"><b>Falta pagar: ${cxR(d.contas.falta)}</b></p><p style="margin-top:30px;border-top:1px solid #DEE5FF;padding-top:8px;font-size:9pt;color:#5F689A">Feito no ${esc(CFG.marca || 'Cifrão')}, com os números que você anotou. Não é indicação de investimento.</p></body></html>`;
  return new Blob(['﻿', html], { type: 'application/msword' });
}
function cxResumoTexto() {
  const d = cxMes(S.mes);
  return `Organizo meu dinheiro no app Cifrão. Este é o meu resumo de ${d.nome} de ${d.ano}:
- Entrou: ${cxR(d.ent)}
- Saiu: ${cxR(d.sai)}
- Sobrou: ${cxR(d.sob)}
- Investi: ${cxR(d.apl)}
Para onde foi o dinheiro: ${d.areas.slice(0, 6).map(([a, v]) => `${a} ${cxR(v)}`).join('; ') || 'nenhum gasto anotado'}.
Contas fixas do mês: ${cxR(d.contas.total)} (falta pagar ${cxR(d.contas.falta)}).
Com base nisso, me ajude a entender meus gastos e onde posso melhorar. Não me indique investimentos específicos.`;
}
async function cxFazer(k, b) {
  const nm = `${S.year}-${String(S.mes + 1).padStart(2, '0')}`; let ok = false; b.disabled = true;
  try {
    if (k === 'agenda') { const dia = Math.max(1, Math.min(28, +(document.querySelector('[data-cx-dia]') || {}).value || 10)); S.profile.prefs.diaContas = dia;
      const r = cxIcs(dia); if (!r.n) { toast('Você ainda não tem contas de todo mês para levar à agenda.'); return; }
      ok = await cxEnviar(new Blob([r.txt], { type: 'text/calendar' }), 'contas-cifrao.ics', 'Contas do Cifrão'); }
    else if (k === 'drive') { const planos = {}; Object.keys(S.plans).forEach((y) => { planos[y] = clone(S.plans[y]); });
      ok = await cxEnviar(new Blob([JSON.stringify(E.makeBackup(clone(S.profile), planos), null, 2)], { type: 'application/json' }), `financial-planning-backup-${cxHoje()}.json`, 'Backup do Cifrão'); }
    else if (k === 'planilhas') ok = await cxEnviar(await cxPlanilha(), `cifrao-${S.year}.xlsx`, 'Planilha do Cifrão');
    else if (k === 'docs') ok = await cxEnviar(cxDoc(), `resumo-${nm}.doc`, 'Resumo do mês');
    else if (k === 'chatgpt' || k === 'claude') { const [n, url] = k === 'claude' ? ['Claude', 'https://claude.ai/new'] : ['ChatGPT', 'https://chatgpt.com/'];
      await navigator.clipboard.writeText(cxResumoTexto()); window.open(url, '_blank', 'noopener'); toast(`Resumo copiado. Cole na conversa do ${n}.`); ok = true; }
  } catch (e) { toast(k === 'chatgpt' || k === 'claude' ? 'Não deu para copiar. Tente de novo.' : 'Não deu para montar o arquivo. Tente de novo.'); }
  finally { b.disabled = false; }
  if (ok) { cxUsos()[k] = cxHoje(); touch('profile'); if (typeof basRetorno === 'function') basRetorno('ok'); }
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-act="bas-abrir"][data-t="conexoes"]')) S.cxSel = ''; // abrir de novo começa da escolha
  const b = e.target.closest('[data-cx]'); if (!b) return; const a = b.dataset.cx;
  if (a === 'ir') cxIr(b.dataset.id);
  else if (a === 'fazer') cxFazer(b.dataset.id, b);
  else if (a === 'quero') {
    const id = b.dataset.id, q = cxQuero(), on = !q[id]; if (on) q[id] = true; else delete q[id]; touch('profile');
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Você será avisado' : 'Quero quando chegar';
    if (on && typeof basRetorno === 'function') basRetorno('ok');
    toast(on ? `Anotado. Avisamos quando ${cxApp(id)[1]} chegar.` : 'Pedido retirado.');
  }
}, true);
