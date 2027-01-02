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
  ['gmail', 'Gmail', 'O resumo do mês no seu Gmail', ['Quanto entrou, saiu e sobrou', 'As contas que ainda faltam pagar', 'Abre escrito no Gmail: é só enviar'], 'Abrir no Gmail'],
  ['chatgpt', 'ChatGPT', 'Pergunte sobre o seu dinheiro no ChatGPT', ['O resumo do mês vai copiado, sem nome nem conta', 'Você cola e pergunta o que quiser', 'Nada é enviado sem o seu toque'], 'Levar para o ChatGPT'],
  ['claude', 'Claude', 'Pergunte sobre o seu dinheiro no Claude', ['O resumo do mês vai copiado, sem nome nem conta', 'Você cola e pergunta o que quiser', 'Nada é enviado sem o seu toque'], 'Levar para o Claude'],
];
const CX_POS = ['claude', 'chatgpt', 'drive', 'planilhas', 'agenda', 'docs', 'gmail']; // lugar de cada logo no topo (t0 maior e nítido)
const cxSvg = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`; // ícone da linha Conexões em Configurações (app.js)
const cxLogo = (k) => `<img src="assets/img/apps/${k}.svg" alt="" draggable="false">`;
// a placa de vidro com espessura da tela de entrar (.bvm-ic): lados atrás, a frente e o logo em relevo, solto do vidro
const cxLados = () => [4, 3, 2, 1].map((z) => `<span class="cxv-l" style="--z:${z}"></span>`).join('');
const cxIcone = (src) => { const [a, b] = /preto/.test(src) ? ['#3A404E', '#0B0D13'] : /branco/.test(src) ? ['#EEF1FA', '#A9B3CF'] : ['#2F7BFF', '#0A25A8'];
  return `${[7, 6, 5, 4, 3, 2, 1].map((z) => `<span class="cxv-e" style="--z:${z};--la:${a};--lb:${b}"></span>`).join('')}<span class="cxv-c"><img src="${esc(src)}" alt="" draggable="false"><span class="cx-bri"></span></span>`; }; // o ícone do Cifrão não leva vidro: é ele mesmo, com a lateral lisa numa cor só (a imagem esticada na lateral foi recusada)
const cxVidro = (k) => `${cxLados()}<span class="cxv-f"></span><span class="cxv-i md"><img src="assets/img/apps/relevo/${k}.svg" alt="" draggable="false"></span><span class="cxv-i tp">${cxLogo(k)}</span>`; // a espessura e a sombra já vêm prontas na imagem (scripts/apps-relevo.py): filtro do CSS em camada 3D borra e risca de roxo no iPhone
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
  const nota = k === 'gmail' ? 'O Gmail abre com o texto pronto. Nada vai sem você tocar em enviar.' : ia ? `O resumo é copiado e o ${ia[0]} abre. Cole na conversa e pergunte. Vai sem o seu nome e sem dados de conta.`
    : 'Na tela de compartilhar, escolha ' + ({ agenda: 'Agenda ou Google Agenda', drive: 'Drive', planilhas: 'Planilhas ou Drive', docs: 'Docs ou Drive' }[k]) + '. O arquivo só sai quando você escolhe.';
  return `<h2 class="cx-t">${nome} + Cifrão</h2><p class="cx-s">${sub}.</p>${lista}${extra}
    <p class="cx-nota">${nota}</p><button class="cx-cta" data-cx="fazer" data-id="${k}">${acao}</button>${k === 'gmail' ? '<button class="cx-link" data-cnx-outro>Usar outro app de e-mail</button>' : ''}<button class="cx-link" data-cx="ir">Escolher outro app</button>`;
}
function basTelaConexoes() {
  const sel = S.cxSel || '';
  const tiles = CX_POS.map((k, i) => `<i class="cx-tl t${i}${k === sel ? ' on' : ''}" data-id="${k}" style="--d:${i * 70}ms">${cxVidro(k)}</i>`).join('');
  return basDet('', `<div class="cx">
    <div class="cx-hero${sel ? ' sel' : ''}" aria-hidden="true"><span class="cx-aura"></span>${tiles}<span class="cx-elo"><i></i><i></i><i></i></span><i class="cx-tl cif">${cxIcone('assets/img/icon-512.png')}</i></div>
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
const cxR = (v) => bf.format(+v || 0);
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
    else if (k === 'gmail') ok = cnxGmail();
    else if (k === 'planilhas') ok = await cxEnviar(await cxPlanilha(), `cifrao-${S.year}.xlsx`, 'Planilha do Cifrão');
    else if (k === 'docs') ok = await cxEnviar(cxDoc(), `resumo-${nm}.doc`, 'Resumo do mês');
    else if (k === 'chatgpt' || k === 'claude') { const [n, url] = k === 'claude' ? ['Claude', 'https://claude.ai/new'] : ['ChatGPT', 'https://chatgpt.com/'];
      await navigator.clipboard.writeText(cxResumoTexto()); window.open(url, '_blank', 'noopener'); toast(`Resumo copiado. Cole na conversa do ${n}.`); ok = true; }
  } catch (e) { toast(k === 'chatgpt' || k === 'claude' ? 'Não deu para copiar. Tente de novo.' : 'Não deu para montar o arquivo. Tente de novo.'); }
  finally { b.disabled = false; }
  if (ok) { cxUsos()[k] = cxHoje(); touch('profile'); if (typeof basRetorno === 'function') basRetorno('ok'); }
  return ok;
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

/* ---------- os ícones do topo respondem ao dedo (pfSync liga depois de cada desenho) ---------- */
const cxCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cxMola = (o, n, alvo, k, c, dt) => { const v = 'v' + n; o[v] = (o[v] || 0) + ((alvo - o[n]) * k - (o[v] || 0) * c) * dt; o[n] += o[v] * dt; };
function cxDedoLiga() {
  const a = document.querySelector('.cx-hero:not([data-dedo])'); if (a) { a.dataset.dedo = '1'; cxDedo(a); }
  const b = document.querySelector('.pp-cx-hero:not([data-dedo])'); if (b) { b.dataset.dedo = '1'; cxOrbita(b); }
}
// Outras contas: cada ícone se pega, se arrasta e volta com mola; os vizinhos abrem espaço, e o dedo no vazio inclina todos conforme a distância
function cxDedo(h) {
  const P = [...h.querySelectorAll('.cx-tl')].map((el, i) => ({ el, cif: el.classList.contains('cif'), f: el.classList.contains('cif') ? 1 : 0.95 - i * 0.12, x: 0, y: 0, g: 0, s: 1 }));
  const tela = h.closest('.bas-tela') || h; let peg = null, ult = null, dedo = null, viva = false, ta = 0;
  const ponto = (e) => { const r = h.getBoundingClientRect(), k = r.width / h.offsetWidth || 1; return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; };
  const meio = (p) => ({ x: p.el.offsetLeft + p.el.offsetWidth / 2, y: p.el.offsetTop + p.el.offsetHeight / 2 });
  const raio = (p) => p.el.offsetWidth * 0.57, calmo = cxCalmo();
  const quadro = (t) => {
    if (!h.isConnected) return; const dt = Math.min(0.032, (t - (ta || t)) / 1000) || 0.016; ta = t; let soma = 0;
    const u = peg || ult, uc = u && Math.hypot(u.x, u.y) > 6 ? meio(u) : null;
    P.forEach((p, i) => {
      if (p === peg) { if (!p.cif) { const cf = P.find((o) => o.cif), c = meio(cf), m = meio(p), dx = m.x + p.tx - c.x - cf.x, dy = m.y + p.ty - c.y - cf.y, d = Math.hypot(dx, dy) || 1, falta = raio(p) * 1.12 + raio(cf) - d; if (falta > 0) { p.tx += dx / d * falta; p.ty += dy / d * falta; } } // ninguém passa por cima dele: o ícone escorrega em volta
        const dx = p.tx - p.x, dy = p.ty - p.y, k = Math.min(1, dt * 26); p.vx = dx * k / dt; p.vy = dy * k / dt; p.x += dx * k; p.y += dy * k; }
      else {
        let ax = 0, ay = 0;
        if (dedo && !cxCalmo()) { ax = Math.max(-1, Math.min(1, (dedo.x - h.offsetWidth / 2) / 180)) * 20 * p.f; ay = Math.max(-1, Math.min(1, (dedo.y - h.offsetHeight / 2) / 180)) * 16 * p.f; }
        if (uc && p !== u) { const m = meio(p), dx = m.x - uc.x - u.x, dy = m.y - uc.y - u.y, d = Math.hypot(dx, dy) || 1, falta = raio(p) + raio(u) + 4 - d; if (falta > 0) { ax += dx / d * falta; ay += dy / d * falta; } }
        cxMola(p, 'x', ax, 130, 11, dt); cxMola(p, 'y', ay, 130, 11, dt);
      }
      cxMola(p, 'g', Math.max(-16, Math.min(16, (p.vx || 0) * 0.018)), 150, 13, dt); cxMola(p, 's', p === peg ? 1.12 : 1, 260, 15, dt);
      soma += Math.abs(p.x) + Math.abs(p.y) + Math.abs(p.vx || 0) + Math.abs(p.vy || 0) + Math.abs(p.g) + Math.abs(p.s - 1) * 50 + Math.abs(p.vs || 0);
      const r = p.r || 0; p.el.style.transform = `rotate(${-r}deg) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${(r + p.g).toFixed(2)}deg) perspective(440px) rotateX(${((p.cif ? 15 + (calmo ? 0 : Math.cos(t * 0.0008) * 5) : calmo ? 8 : Math.cos(t * 0.0008 + i * 1.7) * 11) - p.y * 0.22).toFixed(1)}deg) rotateY(${((p.cif ? -15 + (calmo ? 0 : Math.sin(t * 0.001) * 6) : calmo ? -10 : Math.sin(t * 0.001 + i * 1.3) * 15) + p.x * 0.22).toFixed(1)}deg) scale(${p.s.toFixed(3)})`; // a inclinação fixa vem antes no CSS: desfaz e refaz, senão o ícone foge do dedo
    });
    if (!calmo || peg || dedo || soma > 1) requestAnimationFrame(quadro); else { viva = false; ta = 0; }
  };
  const anda = () => { if (viva) return; viva = true; ta = 0; requestAnimationFrame(quadro); }; const gira = () => P.forEach((p) => { p.r = parseFloat(getComputedStyle(p.el).rotate) || 0; }); gira(); anda();
  let ini = null;
  tela.addEventListener('pointerdown', (e) => {
    if (!h.isConnected) return; const t = e.target.closest && e.target.closest('.cx-tl'); const p = t && P.find((x) => x.el === t);
    if (p) { const q = ponto(e); gira(); peg = ult = p; ini = { q, x: p.x, y: p.y, t: Date.now(), id: e.pointerId }; p.tx = p.x; p.ty = p.y; p.el.classList.add('pega'); try { t.setPointerCapture(e.pointerId); } catch (x) { /* toque sintético */ } basVibraSeguro(6); } else dedo = ponto(e);
    anda();
  });
  tela.addEventListener('pointermove', (e) => {
    if (peg) { if (e.pointerId !== ini.id) return; const q = ponto(e), dx = q.x - ini.q.x + ini.x, dy = q.y - ini.q.y + ini.y, d = Math.hypot(dx, dy) || 1, k = 190 * Math.tanh(d / 190) / d; peg.tx = dx * k; peg.ty = dy * k; ini.andou = Math.max(ini.andou || 0, Math.hypot(q.x - ini.q.x, q.y - ini.q.y)); return; }
    if (dedo || e.pointerType === 'mouse') { dedo = ponto(e); anda(); }
  });
  const solta = (e) => {
    if (e.type === 'pointerleave' && peg) return; const p = peg; dedo = null; if (!p) return; if (e.pointerId !== ini.id) return; p.el.classList.remove('pega'); peg = null;
    if (e.type !== 'pointerup' || (ini.andou || 0) > 8 || Date.now() - ini.t > 450) return;
    if (!p.cif) { if (!h.classList.contains('sel')) cxIr(p.el.dataset.id); else p.vs = -5; return; } // tocar num ícone escolhe o app, como na grade
    p.vs = -4; basVibraSeguro(10); const c = meio(p); P.forEach((o) => { if (o === p) return; const m = meio(o), d = Math.hypot(m.x - c.x, m.y - c.y) || 1; o.vx = (o.vx || 0) + (m.x - c.x) / d * 460; o.vy = (o.vy || 0) + (m.y - c.y) / d * 460; }); // tocar no Cifrão empurra todos para fora
  };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => tela.addEventListener(n, solta));
}
// Conexões: os apps saem de trás do Cifrão e giram devagar; arrastar gira a roda com o dedo e ela continua no embalo
function cxOrbita(h) {
  const O = [...h.querySelectorAll('.pp-cx-o')], app = h.querySelector('.pp-cx-app'), calmo = cxCalmo(), n = O.length;
  const o = { a: -2.6, v: calmo ? 0 : 1.6, r: calmo ? 1 : 1.24, x: 0, y: 0, s: 1 }; let base = calmo ? 0 : 0.14, g = null, dedo = null, ta = 0, passo = 0;
  const A = () => Math.min(122, h.offsetWidth / 2 - 26), B = 82;
  const ponto = (e) => { const r = h.getBoundingClientRect(); return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 }; };
  const ang = (q) => Math.atan2(q.y / B, q.x / A());
  const quadro = (t) => {
    if (!h.isConnected) return; const dt = Math.min(0.032, (t - (ta || t)) / 1000) || 0.016; ta = t; const a = A();
    if (!g) { o.v += (base - o.v) * Math.min(1, dt * 1.5); o.a += o.v * dt; }
    cxMola(o, 'r', 1, 70, 9, dt); cxMola(o, 'x', dedo ? Math.max(-12, Math.min(12, dedo.x * 0.12)) : 0, 120, 11, dt); cxMola(o, 'y', dedo ? Math.max(-5, Math.min(5, dedo.y * 0.12)) : 0, 120, 11, dt); cxMola(o, 's', g ? 0.94 : 1, 240, 12, dt);
    O.forEach((el, i) => { const k = o.a + i * Math.PI * 2 / n, s = Math.sin(k); el.style.transform = `translate(${(Math.cos(k) * a * o.r).toFixed(1)}px, ${(s * B * o.r).toFixed(1)}px) perspective(300px) rotateY(${(Math.cos(k) * 24).toFixed(1)}deg) rotateX(${(-s * 18).toFixed(1)}deg) scale(${(0.98 + s * 0.1).toFixed(3)})`; });
    app.style.transform = `perspective(420px) translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) rotateY(${(o.x * 1.6 - 14).toFixed(1)}deg) rotateX(${(14 - o.y * 1.6).toFixed(1)}deg) scale(${o.s.toFixed(3)})`;
    if (!calmo || g || Math.abs(o.x) + Math.abs(o.y) + Math.abs(o.v) + Math.abs(o.s - 1) > 0.02) requestAnimationFrame(quadro); else ta = 0;
  };
  h.addEventListener('pointerdown', (e) => { const q = ponto(e); dedo = q; g = { a: ang(q), t: performance.now(), t0: Date.now(), q, el: e.target, id: e.pointerId, andou: 0 }; o.v = 0; try { h.setPointerCapture(e.pointerId); } catch (x) { /* toque sintético */ } if (calmo && !ta) requestAnimationFrame(quadro); });
  h.addEventListener('pointermove', (e) => { if (!g || e.pointerId !== g.id) return; const q = ponto(e); dedo = q; g.andou = Math.max(g.andou, Math.hypot(q.x - g.q.x, q.y - g.q.y)); if (Math.hypot(q.x, q.y) < 26) { g.a = ang(q); return; } // em cima do centro o ângulo pula
    const b = ang(q), d = Math.atan2(Math.sin(b - g.a), Math.cos(b - g.a)), t = performance.now(), dt = Math.max(0.008, (t - g.t) / 1000); g.a = b; g.t = t; o.a += d; o.v += (Math.max(-9, Math.min(9, d / dt)) - o.v) * 0.4;
    const k = Math.round(o.a / (Math.PI * 2 / n)); if (k !== passo) { passo = k; basVibraSeguro(4); } });
  const solta = (e) => { if (!g || e.pointerId !== g.id) return; const G = g; g = null; dedo = null; if (performance.now() - G.t > 90) o.v = 0; if (Math.abs(o.v) > 0.3 && !calmo) base = 0.14 * Math.sign(o.v); // segue para o lado em que foi empurrada
    if (e.type !== 'pointerup' || G.andou > 8 || Date.now() - G.t0 > 450) return;
    const el = G.el.closest('.pp-cx-o'); if (el) { S.cxSel = el.dataset.id; basAbrir('conexoes'); return; } // tocar num app abre a conexão dele
    if (G.el.closest('.pp-cx-app') && !calmo) { o.vr = 2.4; o.v += 3 * Math.sign(base); o.vs = -3; basVibraSeguro(10); const p = h.querySelector('.pp-cx-pulso'); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; } };
  h.addEventListener('pointerup', solta); h.addEventListener('pointercancel', solta); requestAnimationFrame(quadro);
}
