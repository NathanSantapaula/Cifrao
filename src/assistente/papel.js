/* Papel timbrado do Cifrão: tudo o que sai do app (PDF, planilha, extrato, imagem de resposta) usa a mesma capa, o mesmo logo e o mesmo Cifrão.
   As peças são desenhadas em canvas com a fonte do app; o corpo do PDF continua em texto de verdade (dá para copiar e buscar).
   As imagens do Cifrão (assets/img/papel) são o desenho em massinha do próprio app, recortado: chame papelPronto() antes, para elas já estarem na memória. */
'use strict';
const PAPEL = { azul: '#1428F5', navy: '#0B1240', cinza: '#5F689A', fio: '#DEE5FF', claro: '#F3F6FF', cores: ['#1428F5', '#5B8CFF', '#12B886', '#F5A623', '#8B5CF6', '#F0436B', '#22B8CF', '#A5B4FF'] }, PAPEL_IMG = {};
const papelImg = (n) => PAPEL_IMG[n] || (PAPEL_IMG[n] = new Promise((ok) => { const i = new Image(); i.onload = () => { PAPEL_IMG[n].v = i; ok(i); }; i.onerror = () => { delete PAPEL_IMG[n]; ok(null); }; i.src = new URL(`assets/img/papel/${n}.webp`, document.baseURI).href; }));
const papelPronto = () => Promise.all([papelImg('cifrao'), papelImg('cifrao-olha'), document.fonts ? document.fonts.ready : 0]), papelFonte = () => getComputedStyle(document.body).fontFamily;
const papelTela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; };
const papelLetra = (x, px, peso, esp = 0) => { x.font = `${peso} ${px}px ${papelFonte()}`; if ('letterSpacing' in x) x.letterSpacing = `${(px * esp).toFixed(2)}px`; };
const papelQuebra = (x, t, larg) => { const out = []; trd(String(t || '')).split('\n').forEach((par) => { let l = ''; par.split(' ').forEach((w) => { const n = l ? `${l} ${w}` : w; if (x.measureText(n).width > larg && l) { out.push(l); l = w; } else l = n; }); if (l) out.push(l); }); return out; };
const papelCaixa = (x, a, b, w, h, r) => { x.beginPath(); if (x.roundRect) x.roundRect(a, b, w, h, r); else x.rect(a, b, w, h); };
// o logo oficial (o mesmo traço de logoMarca), em qualquer cor; alt = altura. Devolve a largura
function papelLogo(x, px, py, alt, cor) {
  const d = document.createElement('div'); d.innerHTML = logoMarca(); const s = alt / 302; x.save(); x.translate(px, py); x.scale(s, s); x.translate(-546, -293); x.strokeStyle = x.fillStyle = cor; x.lineCap = x.lineJoin = 'round';
  if (!document.documentElement.lang.startsWith('pt')) d.querySelector('.marca-til')?.remove(); d.querySelectorAll('.marca-w path').forEach((p) => { x.lineWidth = +p.getAttribute('stroke-width') || 22; x.stroke(new Path2D(p.getAttribute('d'))); }); d.querySelectorAll('.marca-w circle').forEach((c) => { x.beginPath(); x.arc(+c.getAttribute('cx'), +c.getAttribute('cy'), +c.getAttribute('r'), 0, 7); x.fill(); }); x.restore(); return 901 * s;
}
// o fundo: o azul oficial com a luz vindo do Cifrão, os aros e a textura de pontos das telas do app
function papelFundo(x, W, H, lx, ly) {
  const g = x.createLinearGradient(0, 0, W * .35, H); [[0, '#4a76ff'], [.34, '#1f41f6'], [.62, '#1428f5'], [.84, '#0b1a8f'], [1, '#070f52']].forEach(([p, c]) => g.addColorStop(p, c)); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const R = Math.min(W, 1100) * .5, l = x.createRadialGradient(lx, ly, 0, lx, ly, R); l.addColorStop(0, 'rgba(176,204,255,.7)'); l.addColorStop(.5, 'rgba(120,160,255,.2)'); l.addColorStop(1, 'rgba(120,160,255,0)'); x.fillStyle = l; x.fillRect(0, 0, W, H);
  x.lineWidth = Math.max(1.5, W / 700); for (let k = 0; k < 5; k++) { x.strokeStyle = `rgba(255,255,255,${.24 - k * .042})`; x.beginPath(); x.arc(lx, ly, R * (.36 + k * .17), 0, 7); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.1)'; const p = Math.max(16, W / 56); for (let a = p / 2; a < W; a += p) for (let b = p / 2; b < H; b += p) { const f = 1 - a / W; if (f > .12) { x.globalAlpha = f; x.fillRect(a, b, W / 700, W / 700); } } x.globalAlpha = 1;
}
function papelCifrao(x, cx, base, alt, nome = 'cifrao') {
  const i = PAPEL_IMG[nome] && PAPEL_IMG[nome].v; if (!i) return; const w = alt * i.width / i.height; x.save(); x.shadowColor = 'rgba(3,6,60,.5)'; x.shadowBlur = alt * .11; x.shadowOffsetY = alt * .05; x.drawImage(i, cx - w / 2, base - alt, w, alt); x.restore();
}
// a capa de um documento. o: { titulo, tipo, sub, nome }. W e H em pontos; e = nitidez
function papelCapa(o, W, H, e = 2.5) {
  const cv = papelTela(W * e, H * e), x = cv.getContext('2d'); x.scale(e, e); const baixa = H < 150, M = baixa ? 28 : 40, lx = W - (baixa ? 78 : 112), ly = H * (baixa ? .56 : .58); papelFundo(x, W, H, lx, ly); papelCifrao(x, lx, H * (baixa ? 1.12 : 1.05), H * (baixa ? 1.02 : .8), 'cifrao');
  papelLogo(x, M, baixa ? 20 : 34, baixa ? 17 : 25, '#fff'); const T = W - M - (baixa ? 180 : 214), tp = o.tipo || 'Relatório financeiro';
  papelLetra(x, baixa ? 21 : 33, 680, -.035); const L = papelQuebra(x, o.titulo, T).slice(0, baixa ? 1 : 2), al = baixa ? 24 : 36; let y = baixa ? 72 : H - 62 - (L.length - 1) * al; if (!baixa) { x.textBaseline = 'middle'; papelLetra(x, 10.5, 600); const w = x.measureText(tp).width + 24; papelCaixa(x, M, y - 72, w, 25, 13); x.fillStyle = 'rgba(255,255,255,.17)'; x.fill(); x.strokeStyle = 'rgba(255,255,255,.42)'; x.lineWidth = .8; x.stroke(); x.fillStyle = '#fff'; x.fillText(tp, M + 12, y - 59); x.textBaseline = 'alphabetic'; }
  papelLetra(x, baixa ? 21 : 33, 680, -.035); x.fillStyle = '#fff'; L.forEach((l, k) => x.fillText(l, M, y + k * al)); y += (L.length - 1) * al; papelLetra(x, baixa ? 11 : 12, 500); x.fillStyle = 'rgba(255,255,255,.84)'; const s = [o.nome && `Preparado para ${o.nome}`, o.sub, new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join('  ·  ');
  papelQuebra(x, s, T).slice(0, baixa ? 1 : 2).forEach((l, k) => x.fillText(l, M, y + (baixa ? 19 : 24) + k * 16)); return cv;
}
const papelSelo = (cor, alt = 60) => { const cv = papelTela(alt * 901 / 302, alt), x = cv.getContext('2d'); papelLogo(x, 0, 0, alt, cor); return cv; }; // o logo solto, para o rodapé
const papelNome = () => (S.profile && String(S.profile.apelido || S.profile.nome || '').trim().slice(0, 40)) || '';

/* ---- planilha com cara de documento (ExcelJS, carregado na hora): capa, cabeçalho azul, linhas alternadas, filtros, total que acompanha o filtro ----
   o: { titulo, sub, folhas: [{ nome, cols: [[título, tipo, largura]], linhas, soma }] }; tipo: texto, reais, pct (0 a 100), numero, data */
async function papelPlanilha(o) {
  const T = (t) => (typeof t === 'string' ? trd(t) : t); o = { ...o, titulo: T(o.titulo), sub: T(o.sub), folhas: o.folhas.map((f) => ({ ...f, nome: T(f.nome), titulo: T(f.titulo), cols: f.cols.map(([t, ...c]) => [T(t), ...c]), linhas: f.linhas.map((l) => l.map(T)) })) }; // a planilha sai no idioma do app
  await Promise.all([iarLib('exceljs'), papelPronto()]); const wb = new window.ExcelJS.Workbook(); wb.creator = CFG.marca || 'Cifrão'; wb.created = new Date(); const Z = { reais: '"R$" #,##0.00;[Red]-"R$" #,##0.00', pct: '0.0%', numero: '#,##0.##', data: 'dd/mm/yyyy' }, cor = (c) => ({ argb: 'FF' + c.slice(1) }), fundo = (c) => ({ type: 'pattern', pattern: 'solid', fgColor: cor(c) });
  o.folhas.forEach((f) => {
    const ws = wb.addWorksheet(f.nome.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31), { views: [{ state: 'frozen', ySplit: 7, showGridLines: false }], pageSetup: { paperSize: 9, orientation: f.cols.length > 5 ? 'landscape' : 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0 }, headerFooter: { oddFooter: `&L${CFG.marca || 'Cifrão'}&C${new Date().toLocaleDateString('pt-BR')}&RPágina &P de &N` } }), n = f.cols.length, larg = f.cols.map(([t, tp, w]) => w || (tp === 'texto' ? 28 : 17)), pt = larg.reduce((a, b) => a + b * 7 + 5, 0);
    ws.columns = larg.map((width) => ({ width })); for (let r = 1; r <= 5; r++) { ws.getRow(r).height = 20; for (let c = 1; c <= n; c++) ws.getCell(r, c).fill = fundo('#1428F5'); }
    const W = Math.max(520, pt * .75), capa = papelCapa({ titulo: f.titulo || o.titulo, sub: o.sub, nome: papelNome() }, W, 100, 2); ws.addImage(wb.addImage({ base64: capa.toDataURL('image/png'), extension: 'png' }), { tl: { col: 0, row: 0 }, ext: { width: W / .75, height: 133 }, editAs: 'absolute' }); ws.getRow(6).height = 10;
    const cab = ws.getRow(7); cab.height = 26; f.cols.forEach(([t, tp], k) => { const c = cab.getCell(k + 1); c.value = t; c.font = { name: 'Calibri', size: 11, bold: true, color: cor('#FFFFFF') }; c.fill = fundo('#0B1A8F'); c.alignment = { vertical: 'middle', horizontal: tp === 'texto' || tp === 'data' ? 'left' : 'right', indent: 1 }; });
    f.linhas.forEach((l, i) => { const r = ws.getRow(8 + i); r.height = 21; f.cols.forEach(([, tp], k) => { const c = r.getCell(k + 1), v = l[k]; c.value = v == null || v === '' ? null : tp === 'pct' ? v / 100 : tp === 'data' ? new Date(`${v}T12:00:00Z`) : v; if (Z[tp]) c.numFmt = Z[tp]; c.font = { name: 'Calibri', size: 11, color: cor(tp === 'reais' && +v < 0 ? '#D6344C' : '#0B1240'), bold: k === 0 && tp === 'texto' }; c.alignment = { vertical: 'middle', horizontal: tp === 'texto' || tp === 'data' ? 'left' : 'right', indent: 1, wrapText: tp === 'texto' && larg[k] > 60 }; if (i % 2) c.fill = fundo(PAPEL.claro); c.border = { bottom: { style: 'hair', color: cor(PAPEL.fio) } }; }); });
    const fim = 7 + f.linhas.length; if (f.linhas.length > 1) ws.autoFilter = { from: { row: 7, column: 1 }, to: { row: fim, column: n } };
    if (f.soma && f.linhas.length) { const r = ws.getRow(fim + 1); r.height = 26; f.cols.forEach(([, tp], k) => { const c = r.getCell(k + 1), L = ws.getColumn(k + 1).letter; c.fill = fundo('#E4EAFF'); c.font = { name: 'Calibri', size: 12, bold: true, color: cor(PAPEL.azul) }; if (k === 0) c.value = 'Total'; if (f.soma.includes(k)) { c.value = { formula: `SUBTOTAL(109,${L}8:${L}${fim})`, result: f.linhas.reduce((t, l) => t + (+l[k] || 0), 0) }; c.numFmt = Z[tp]; c.alignment = { vertical: 'middle', horizontal: 'right', indent: 1 }; } else c.alignment = { vertical: 'middle', indent: 1 }; }); }
    const pe = ws.getCell(fim + (f.soma ? 3 : 2), 1); pe.value = trd(`Feito no ${CFG.marca || 'Cifrão'}, com os números que você anotou. Não é indicação de investimento.`); pe.font = { name: 'Calibri', size: 9, italic: true, color: cor(PAPEL.cinza) };
  });
  return new Blob([await wb.xlsx.writeBuffer()], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/* ---- imagem para compartilhar uma resposta: a pergunta num balão, o Cifrão em pé atrás do cartão de vidro, como na conversa ---- */
async function papelResposta(p, t, vis) {
  await papelPronto(); const W = 1080, M = 72, e = 1, m = papelTela(10, 10).getContext('2d'), nums = /(R\$\s?[\d.,]+(?:\s?(?:mil|milhões|bi))?|\d+(?:[.,]\d+)?%)/g; const curto = t.length < 110, px = curto ? 54 : t.length < 260 ? 44 : 37, al = px * 1.34;
  papelLetra(m, px, 560, -.018); const lt = papelQuebra(m, t, W - M * 2 - 96).slice(0, 17); papelLetra(m, 36, 600, -.01); const lp = papelQuebra(m, p || '', W * .62).slice(0, 3), hp = lp.length ? lp.length * 48 + 46 : 0, hv = vis.reduce((a, c) => a + c.height * ((W - M * 2 - 72) / c.width) + 34, 0);
  const y0 = 196 + (hp ? hp + 40 : 0) + 250, hc = 54 + lt.length * al + (hv ? hv + 20 : 0) + 34, H = Math.max(1350, y0 + hc + 170), des = Math.max(0, (H - (y0 + hc + 170)) / 2), cv = papelTela(W * e, H * e), x = cv.getContext('2d'); papelFundo(x, W, H, W / 2, y0 + des - 100);
  { const b = x.createLinearGradient(0, H - 420, 0, H); b.addColorStop(0, 'rgba(3,6,31,0)'); b.addColorStop(1, 'rgba(3,6,31,.75)'); x.fillStyle = b; x.fillRect(0, H - 420, W, 420); }
  papelLogo(x, M, 78, 52, '#fff'); papelLetra(x, 27, 560); x.fillStyle = 'rgba(255,255,255,.78)'; x.textAlign = 'right'; x.fillText(new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }), W - M, 116); x.textAlign = 'left';
  if (hp) { papelLetra(x, 36, 600, -.01); const w = Math.max(...lp.map((l) => x.measureText(l).width)) + 72, bx = W - M - w, by = 186 + des * .5; x.save(); x.shadowColor = 'rgba(3,6,60,.35)'; x.shadowBlur = 40; x.shadowOffsetY = 18; papelCaixa(x, bx, by, w, hp, [44, 44, 12, 44]); x.fillStyle = '#fff'; x.fill(); x.restore(); x.fillStyle = PAPEL.navy; lp.forEach((l, k) => x.fillText(l, bx + 36, by + 59 + k * 48)); }
  const yc = y0 + des; papelCifrao(x, W / 2, yc + 62, 330, 'cifrao'); // os pés dele ficam atrás do cartão
  const LC = W - M * 2, vidro = papelTela(LC, hc), v = vidro.getContext('2d'); v.filter = 'blur(26px)'; v.drawImage(cv, -M, -yc); v.filter = 'none'; x.save(); x.shadowColor = 'rgba(3,6,60,.5)'; x.shadowBlur = 70; x.shadowOffsetY = 36; papelCaixa(x, M, yc, LC, hc, 56); x.fillStyle = '#2140e8'; x.fill(); x.restore(); x.save(); papelCaixa(x, M, yc, LC, hc, 56); x.clip(); x.drawImage(vidro, M, yc);
  { const g = x.createLinearGradient(M, yc, M + LC * .4, yc + hc); g.addColorStop(0, 'rgba(255,255,255,.32)'); g.addColorStop(.5, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(255,255,255,.18)'); x.fillStyle = g; x.fillRect(M, yc, LC, hc); } x.restore(); papelCaixa(x, M + 1, yc + 1, LC - 2, hc - 2, 55); { const g = x.createLinearGradient(0, yc, 0, yc + hc); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.2, 'rgba(255,255,255,.28)'); g.addColorStop(1, 'rgba(255,255,255,.4)'); x.strokeStyle = g; x.lineWidth = 2; x.stroke(); }
  let y = yc + 54 + px * .86; lt.forEach((l) => { let a = M + 48; l.split(nums).forEach((s, k) => { if (!s) return; papelLetra(x, px, k % 2 ? 760 : 540, -.018); x.fillStyle = k % 2 ? '#fff' : 'rgba(255,255,255,.93)'; x.fillText(s, a, y); a += x.measureText(s).width; }); y += al; }); y += 6 - px * .5;
  vis.forEach((c) => { const w = LC - 72, h = c.height * (w / c.width); papelCaixa(x, M + 36, y, w, h, 34); x.save(); x.clip(); x.fillStyle = 'rgba(4,8,46,.62)'; x.fillRect(M + 36, y, w, h); x.drawImage(c, M + 36, y, w, h); x.restore(); y += h + 34; });
  papelLetra(x, 27, 540); x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.76)'; x.fillText(`Pergunte sobre o seu dinheiro no ${CFG.marca || 'Cifrão'}`, W / 2, H - 70); return new Promise((ok) => cv.toBlob(ok, 'image/png'));
}
