/* Gráficos em SVG puro (sem bibliotecas). As cores vêm de variáveis CSS, então acompanham o tema claro/escuro. */
'use strict';
const niceStep = (raw) => {
  if (!(raw > 0)) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(raw))); const f = raw / pow;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow;
};
const tickFmt = (v) => (typeof oculto === 'function' && oculto() && v !== 0 ? '•••' : Math.abs(v) >= 1e6 ? (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi' : Math.abs(v) >= 1000 ? (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil' : String(v));
const escSvg = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* A matéria dos gráficos: massinha e molde. O que já aconteceu é massinha (volume macio e fosco, luz do alto à esquerda, sombra lilás, como o corpo do Cifrão);
   meta, limite e o que ainda não chegou são o molde vazio, à espera. Só gradientes, sem filtro SVG (no Safari eles saem serrilhados). */
const massaTom = (cor, k) => `color-mix(in oklab, ${cor} calc(100% - ${Math.abs(k)}% * var(--relevo, 1)), ${k > 0 ? '#fff' : '#1b0f6b'})`; // --relevo: no computador o volume é só insinuado (saas.css)
const massaDef = (id, cor, deitada) => `<linearGradient id="${id}" x1="0" y1="0" x2="${deitada ? 0 : 1}" y2="${deitada ? 1 : 0}"><stop offset="0" stop-color="${massaTom(cor, 16)}"/><stop offset=".4" stop-color="${cor}"/><stop offset="1" stop-color="${massaTom(cor, -20)}"/></linearGradient>`;
const MOLDE_DEF = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--molde-2, var(--line-2))"/><stop offset=".22" stop-color="var(--molde-1, var(--line))"/><stop offset="1" stop-color="var(--molde-1, var(--line))"/></linearGradient><radialGradient id="${id}s"><stop offset="0" stop-color="#1b0f6b" stop-opacity=".34"/><stop offset="1" stop-color="#1b0f6b" stop-opacity="0"/></radialGradient>`;
const almofada = (x, y, w, h, fill, extra) => { if (h < 5) { x += w * 0.28; w *= 0.44; h = 4; } /* fatia fina demais vira uma conta em cima da barra */ const r = Math.min(w * 0.36, h / 2, 14); return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(4, h).toFixed(1)}" rx="${r.toFixed(1)}" fill="${fill}"${extra || ''}/>`; };
// corda de massinha: três traços da mesma linha (sombra, corpo e luz) fazem o volume
const corda = (d, cor, w) => `<path d="${d}" fill="none" stroke="#1b0f6b" stroke-opacity=".16" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.5 5)"/><path d="${d}" fill="none" stroke="${massaTom(cor, -22)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="${(w * 0.74).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${(-w * 0.05).toFixed(2)} ${(-w * 0.12).toFixed(2)})"/><path d="${d}" fill="none" stroke="${massaTom(cor, 34)}" stroke-opacity=".7" stroke-width="${(w * 0.28).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${(-w * 0.09).toFixed(2)} ${(-w * 0.24).toFixed(2)})"/>`;
// sulco: a mesma linha vazia, para o que ainda não aconteceu (projeção, ritmo da meta)
const sulco = (d, w) => `<path d="${d}" fill="none" stroke="var(--sulco-2, var(--molde-2, var(--line-2)))" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="var(--sulco-1, var(--molde-1, var(--line)))" stroke-width="${(w * 0.66).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${(w * 0.14).toFixed(1)})"/>`;
const conta = (x, y, r, cor, cls) => `<g class="${cls || 'gr-conta'}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><ellipse cx="1" cy="${r * 0.9}" rx="${r * 1.05}" ry="${r * 0.5}" fill="#1b0f6b" opacity=".2"/><circle r="${r}" fill="${massaTom(cor, -20)}"/><circle r="${(r * 0.84).toFixed(1)}" cx="${(-r * 0.08).toFixed(2)}" cy="${(-r * 0.12).toFixed(2)}" fill="${cor}"/><circle r="${(r * 0.42).toFixed(1)}" cx="${(-r * 0.24).toFixed(2)}" cy="${(-r * 0.32).toFixed(2)}" fill="${massaTom(cor, 34)}" opacity=".75"/></g>`;
// cada gráfico só cresce uma vez por sessão: redesenhar (trocar período, salvar) não repete a entrada
const GR_VISTOS = new Set();
const grEntra = (el) => { const k = (typeof S !== 'undefined' ? S.view : '') + '|' + (el.id || ''); if (GR_VISTOS.has(k)) return ''; GR_VISTOS.add(k); return ' gr-entra'; };
// balão: "Rótulo: valor" vira linha com o rótulo à esquerda e o número à direita
const tipLinhas = (html) => String(html).split('<br>').map((l) => { const m = /^([^:<]{2,44}): (.+)$/.exec(l); return m ? `<span class="tl"><i>${m[1]}</i><b>${m[2]}</b></span>` : `<span class="tt">${l}</span>`; }).join('');
function showTip(html, x, y) {
  const t = document.getElementById('tip'); if (!t) return;
  if (t._h !== html) { t.innerHTML = tipLinhas(html); t._h = html; } t.hidden = false;
  const w = t.offsetWidth; const h = t.offsetHeight;
  let left = x + 14; if (left + w > window.innerWidth - 8) left = x - w - 14;
  let top = y - h - 12; if (top < 8) top = y + 16;
  t.style.left = Math.max(8, left) + 'px'; t.style.top = top + 'px';
}
const hideTip = () => { const t = document.getElementById('tip'); if (t) t.hidden = true; };
// no toque o balão fica até tocar fora do gráfico
document.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' && !(e.target.closest && e.target.closest('.chart'))) hideTip(); }, true);

/* Barras por mês em massinha. cfg.bars: séries empilhadas. cfg.marks: o orçado ou a meta de cada mês, desenhado como molde em volta da barra
   (com nivel: true, como um degrau que atravessa os meses). cfg.moeda: a coluna vira pilha de moedas de valor igual. cfg.valores: o valor em cima de cada barra. */
function chartBars(el, cfg) {
  if (!el) return;
  const W = Math.max(200, Math.floor(el.clientWidth || 640)); const H = cfg.height || 240;
  const m = { t: cfg.valores ? 26 : 14, r: 6, b: 26, l: cfg.valores ? 6 : 46 };
  const n = cfg.labels.length; const iw = W - m.l - m.r; const ih = H - m.t - m.b; const band = iw / n;
  const pos = []; const neg = [];
  for (let i = 0; i < n; i++) { let up = 0; let dn = 0; cfg.bars.forEach((s) => { const v = s.values[i] || 0; if (v > 0) up += v; else dn += v; }); pos.push(up); neg.push(dn); }
  const marks = cfg.marks || []; const moldes = marks.filter((k) => !k.nivel); const niveis = marks.filter((k) => k.nivel);
  const hiV = Math.max(100, ...pos, ...marks.flatMap((k) => k.values)); const loV = Math.min(0, ...neg);
  const step = niceStep((hiV - loV) / 3); const teto = Math.ceil(hiV / step) * step; const hi = cfg.valores ? hiV * 1.02 : cfg.moeda ? Math.max(hiV * 1.04, teto - step / 2) : teto; const lo = Math.floor(loV / step) * step;
  const y = (v) => m.t + ih * (1 - (v - lo) / (hi - lo)); const y0 = y(0);
  let g = ''; if (!cfg.valores) for (let v = lo; v <= hi + 1e-6; v += step) if (Math.abs(v) > 1e-9) g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="gl"/><text x="${m.l - 10}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${tickFmt(+v.toFixed(2))}</text>`;
  const bw = Math.min(cfg.moeda ? 46 : 40, band * (moldes.length ? 0.52 : 0.6)); const fo = moldes.length ? Math.min(6, band * 0.09) : 0; const gid = 'gb-' + (el.id || 'x');
  const defs = MOLDE_DEF(gid + 'm') + cfg.bars.map((s, k) => massaDef(gid + k, s.color)).join('');
  const un = cfg.moeda ? niceStep(hiV / 11) : 0; let col = '';
  for (let i = 0; i < n; i++) {
    const cx = m.l + band * (i + 0.5); const x0 = cx - bw / 2; const fut = cfg.futDe >= 0 && i >= cfg.futDe; let up = 0; let dn = 0; let c = '';
    moldes.forEach((k) => { const v = k.values[i]; if (!(v > 0)) return; const yt = y(v) - fo; c += almofada(x0 - fo, yt, bw + fo * 2, y0 - yt + fo, `url(#${gid}m)`, ' class="gr-molde"'); });
    if (pos[i] > 0 && !fut) c += `<ellipse cx="${cx.toFixed(1)}" cy="${(y0 + 1).toFixed(1)}" rx="${(bw * 0.72).toFixed(1)}" ry="5" fill="url(#${gid}ms)" class="gr-chao"/>`;
    let b = '';
    if (cfg.moeda) { // pilha: cada moeda vale "un"; a de cima é proporcional ao que sobra
      const fatias = []; cfg.bars.forEach((s, k) => { const v = Math.max(0, s.values[i] || 0); if (v > 0.005) { fatias.push([k, up, up + v]); up += v; } });
      const ry = Math.min(6, bw * 0.13); for (let v = 0; v < up - un * 0.02; v += un) { const f = Math.min(v + un, up); const s = fatias.find((q) => (v + f) / 2 < q[2]) || fatias[fatias.length - 1]; const q = cfg.bars[s[0]].color; const yb = y(v) - ry * 0.5; const yt = Math.min(yb - 1.5, y(f) - ry * 0.5 + 1.6); const dx = ((i * 7 + Math.round(v / un) * 5) % 5 - 2) * 0.55;
        const xa = (x0 + dx).toFixed(1); const xb = (x0 + bw + dx).toFixed(1); const arco = `${(bw / 2).toFixed(1)} ${ry.toFixed(1)} 0 0`;
        b += `${v > 0 ? `<ellipse cx="${(cx + dx).toFixed(1)}" cy="${(yb + 2.2).toFixed(1)}" rx="${(bw / 2 - 0.6).toFixed(1)}" ry="${ry.toFixed(1)}" fill="#1b0f6b" opacity=".34"/>` : ''}<path d="M${xa} ${yt.toFixed(1)}V${yb.toFixed(1)}A${arco} 0 ${xb} ${yb.toFixed(1)}V${yt.toFixed(1)}Z" fill="url(#${gid}${s[0]})"/><ellipse cx="${(cx + dx).toFixed(1)}" cy="${yt.toFixed(1)}" rx="${(bw / 2).toFixed(1)}" ry="${ry.toFixed(1)}" fill="${massaTom(q, 14)}"/><ellipse cx="${(cx + dx).toFixed(1)}" cy="${(yt + 0.5).toFixed(1)}" rx="${(bw * 0.34).toFixed(1)}" ry="${(ry * 0.6).toFixed(1)}" fill="${massaTom(q, -9)}"/>`; }
    } else cfg.bars.forEach((s, k) => {
      const v = s.values[i] || 0; if (Math.abs(v) < 0.005) return; let y1; let y2;
      if (v > 0) { y1 = y(up + v); y2 = y(up) - (up > 0 ? 3 : 0); up += v; } else { y1 = y(dn); y2 = y(dn + v); dn += v; }
      b += almofada(x0, Math.min(y1, y2), bw, Math.abs(y2 - y1), `url(#${gid}${k})`);
    });
    const tot = pos[i] + neg[i]; const topo = pos[i] > 0 ? y(pos[i]) : y0; let ly = topo - 8; niveis.forEach((k) => { const yn = y(k.values[i] || 0); if (k.values[i] > 0 && yn > ly - 13 && yn < ly + 5) ly = yn - 7; }); // o valor não fica atrás da linha da meta
    c += `<g class="gr-corpo" style="--i:${i}">${b}</g>`;
    if (cfg.valores && Math.abs(tot) > 0.005) c += `<text class="gr-v" x="${cx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${escSvg(tickFmt(Math.round(tot)))}</text>`;
    if (band >= 28 || (i % 2 === 0 && Math.abs(i - cfg.cur) !== 1) || cfg.cur === i) c += `<text x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle" class="gr-m${cfg.cur === i ? ' cur-l' : ''}">${escSvg(cfg.labels[i])}</text>`;
    col += `<g class="gr-col${fut ? ' fut' : ''}${i === cfg.cur ? ' cur' : ''}">${c}</g>`;
  }
  let nv = ''; niveis.forEach((k) => { let d = ''; let on = false; for (let i = 0; i < n; i++) { const v = k.values[i]; if (!(v > 0)) { on = false; continue; } const xa = m.l + band * i + (i ? 0 : 4); const xb = m.l + band * (i + 1) - (i === n - 1 ? 4 : 0); d += `${on ? 'L' : 'M'}${xa.toFixed(1)} ${y(v).toFixed(1)}L${xb.toFixed(1)} ${y(v).toFixed(1)}`; on = true; } if (d) nv += `<path d="${d}" class="gr-nivel" stroke="${k.color}"/>`; });
  el.innerHTML = `<svg class="gr-b${grEntra(el)}${cfg.onPick ? ' toca' : ''}${cfg.um ? ' um' : ''}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escSvg(cfg.aria)}"><defs>${defs}</defs>${g}<line x1="${m.l}" x2="${W - m.r}" y1="${y0.toFixed(1)}" y2="${y0.toFixed(1)}" class="gz"/>${col}${nv}</svg>${cfg.moeda ? `<p class="gr-un">Cada moeda vale ${brl0(un)}</p>` : ''}`;
  const svg = el.firstChild; const cols = [...svg.querySelectorAll('.gr-col')]; let at = -1;
  const foca = (i) => { if (i === at) return; if (cols[at]) cols[at].classList.remove('on'); at = i; svg.classList.toggle('foco', i >= 0); if (cols[i]) cols[i].classList.add('on'); };
  const qual = (e) => { const r = svg.getBoundingClientRect(); const i = Math.floor((e.clientX - r.left - m.l) / band); return i < 0 || i >= n ? -1 : i; };
  svg.addEventListener('pointermove', (e) => { const i = qual(e); foca(i); if (i < 0) hideTip(); else showTip(cfg.tip(i), e.clientX, e.clientY); });
  svg.addEventListener('pointerleave', () => { hideTip(); foca(-1); });
  if (cfg.onPick) svg.addEventListener('click', (e) => { const i = qual(e); if (i >= 0) cfg.onPick(i); });
}

/* curva sem cantos (Catmull-Rom com os controles presos entre os pontos, para não "passar" do valor real) */
function curvaSuave(pts) {
  if (pts.length < 3) return pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]; const p1 = pts[i]; const p2 = pts[i + 1]; const p3 = pts[i + 2] || p2;
    const lo2 = Math.min(p1[1], p2[1]); const hi2 = Math.max(p1[1], p2[1]); const cl = (v) => Math.max(lo2, Math.min(hi2, v));
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${cl(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${cl(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
/* Linha/área: várias séries (a tracejada serve para projeção) e linha de meta opcional */
function chartLine(el, cfg) {
  if (!el) return;
  const W = Math.max(200, Math.floor(el.clientWidth || 640)); const H = cfg.height || 240;
  const m = { t: cfg.cifrao ? 58 : 16, r: cfg.cifrao ? 34 : 14, b: 26, l: 50 };
  const n = cfg.labels.length; const iw = W - m.l - m.r; const ih = H - m.t - m.b;
  const all = cfg.series.flatMap((s) => s.values.filter((v) => v != null)); if (cfg.goal) all.push(cfg.goal);
  const hiV = Math.max(100, ...all); let loV = Math.min(0, ...all);
  if (cfg.zoom) { const mn = Math.min(...all); if (hiV - mn > hiV * 0.002) loV = Math.max(0, mn - (hiV - mn) * 0.6); }
  const step = niceStep((hiV - loV) / 3); let hi = Math.ceil(hiV / step) * step; const lo = Math.floor(loV / step) * step; if (hi <= lo) hi = lo + step;
  const x = (i) => m.l + (n === 1 ? iw / 2 : (iw * i) / (n - 1)); const y = (v) => m.t + ih * (1 - (v - lo) / (hi - lo));
  let g = ''; const nt = Math.round((hi - lo) / step);
  for (let k = 0; k <= nt; k++) { const v = lo + k * step; g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" class="${k ? 'gl' : 'gz'}"/><text x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${tickFmt(+v.toFixed(2))}</text>`; }
  const gid = 'ga-' + (el.id || 'x'); let paths = ''; let defs = ''; let fim = '';
  // cfg.suave: curva sem cantos (curvaSuave)
  const caminho = (pts) => (cfg.suave ? curvaSuave(pts) : pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' '));
  cfg.series.forEach((s, si) => {
    const pts = s.values.map((v, i) => (v == null ? null : [x(i), y(v)])).filter(Boolean); if (!pts.length) return;
    const d = caminho(pts);
    if (s.area) { defs += `<linearGradient id="${gid}${si}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity="${cfg.brilho ? '.36' : '.28'}"/>${cfg.brilho ? `<stop offset=".55" stop-color="${s.color}" stop-opacity=".1"/>` : ''}<stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient>`; paths += `<path d="${d} L${pts[pts.length - 1][0].toFixed(1)} ${y(Math.max(lo, 0))} L${pts[0][0].toFixed(1)} ${y(Math.max(lo, 0))} Z" fill="url(#${gid}${si})"/>`; }
    paths += s.dashed ? sulco(d, (s.w || 2.5) + 3.5) : corda(d, s.color, (s.w || 2.5) + 3.5);
    if (si === 0 && !cfg.cifrao && (cfg.pontoFinal || cfg.pontos || s.area)) { const p = pts[pts.length - 1]; fim += conta(p[0], p[1], 8, s.color); } // a conta marca onde você está
  });
  const cor0 = (cfg.series[0] && cfg.series[0].color) || 'var(--accent)';
  const goal = cfg.goal ? `<line x1="${m.l}" x2="${W - m.r}" y1="${y(cfg.goal)}" y2="${y(cfg.goal)}" stroke="var(--c4)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${cfg.goalLeft ? m.l + 6 : W - m.r}" y="${y(cfg.goal) - 6}" text-anchor="${cfg.goalLeft ? 'start' : 'end'}" class="goal-l">${escSvg(cfg.goalLabel || 'Objetivo')}</text>` : '';
  const sparse = cfg.labels.some((l) => l === ''); const stepL = sparse ? 1 : Math.max(1, Math.ceil(n / 12), Math.ceil(n / Math.max(2, Math.floor(iw / (Math.max(...cfg.labels.map((l) => String(l).length)) * 6 + 6))))); /* rótulos não se encostam em telas estreitas */ let lab = '';
  for (let i = 0; i < n; i += stepL) if (cfg.labels[i] !== '') lab += `<text x="${x(i).toFixed(1)}" y="${H - 6}" text-anchor="middle"${cfg.cur === i ? ' class="cur-l"' : ''}>${escSvg(cfg.labels[i])}</text>`;
  const hvp = `<g class="hvp" opacity="0" pointer-events="none">${conta(0, 0, 8, cor0)}</g>`;
  el.innerHTML = `<svg class="gr-l${grEntra(el)}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escSvg(cfg.aria)}"${cfg.teclado ? ' tabindex="0"' : ''}><defs>${defs}</defs>${g}${goal}<g class="gr-linha">${paths}</g><g class="gr-fim">${fim}</g>${lab}<line class="hv" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" stroke="var(--ink-3)" stroke-width="1" opacity="0"/>${hvp}</svg>${cfg.cifrao ? '<span class="cifrao gr-cif" data-volume data-frente data-sem-aviso aria-hidden="true"></span>' : ''}`;
  const svg = el.firstChild; const cif = el.querySelector('.gr-cif'); // o Cifrão mora em cima da linha, no mês de agora, e anda até o mês que você aponta
  const poe = (i) => { if (!cif) return; const v = (cfg.series.find((q) => q.values[i] != null) || cfg.series[0]).values[i]; cif.style.translate = `${(x(i) - 27).toFixed(1)}px ${(y(v || 0) - 55).toFixed(1)}px`; };
  const casa = cfg.cur >= 0 ? cfg.cur : n - 1; if (cif) { el.style.position = 'relative'; poe(casa); } const hv = svg.querySelector('.hv'); const pt = svg.querySelector('.hvp'); const v0 = (cfg.series[0] && cfg.series[0].values) || [];
  const marca = (i, cx, cy) => {
    hv.setAttribute('x1', x(i)); hv.setAttribute('x2', x(i)); hv.setAttribute('opacity', '.35'); showTip(cfg.tip(i), cx, cy);
    if (cif) poe(i); else if (v0[i] != null) { pt.setAttribute('transform', `translate(${x(i).toFixed(1)} ${y(v0[i]).toFixed(1)})`); pt.setAttribute('opacity', '1'); }
    if (cfg.onScrub) cfg.onScrub(i);
  };
  const apaga = () => { hideTip(); hv.setAttribute('opacity', '0'); pt.setAttribute('opacity', '0'); if (cif) poe(casa); if (cfg.onScrub) cfg.onScrub(null); };
  const mesDe = (e) => { const r = svg.getBoundingClientRect(); const esc0 = r.width / W; return Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / esc0 - m.l) / iw * (n - 1)))); };
  svg.addEventListener('pointermove', (e) => marca(mesDe(e), e.clientX, e.clientY));
  svg.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') marca(mesDe(e), e.clientX, e.clientY); }); // toque: mostra o mês tocado
  svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') apaga(); });
  // cfg.teclado: setas percorrem os meses com o balão junto do ponto
  if (cfg.teclado) {
    let k = cfg.cur >= 0 ? cfg.cur : n - 1;
    const noPonto = () => { const r = svg.getBoundingClientRect(); const esc0 = r.width / W; marca(k, r.left + x(k) * esc0, r.top + y(v0[k] || 0) * esc0); };
    svg.addEventListener('focus', noPonto); svg.addEventListener('blur', apaga);
    svg.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1, Home: -n, End: n }[e.key]; if (d == null) { if (e.key === 'Escape') apaga(); return; }
      e.preventDefault(); k = Math.max(0, Math.min(n - 1, k + d)); noPonto();
    });
  }
}

/* Mapa de blocos (treemap): reparte um retângulo de proporção "larg" (largura sobre altura) em blocos o mais quadrados possível, com a área de cada valor.
   Recebe os valores do maior para o menor e devolve { x, y, w, h } em porcentagem. */
function quadros(vals, larg) {
  const tot = vals.reduce((a, b) => a + b, 0) || 1; const L = vals.map((v) => (v / tot) * larg); const out = []; let x = 0; let y = 0; let w = larg; let h = 1; let k = 0;
  const pior = (f, lado) => { const s = f.reduce((a, b) => a + b, 0); return Math.max(...f.map((v) => Math.max((lado * lado * v) / (s * s), (s * s) / (lado * lado * v)))); };
  while (k < L.length) {
    const lado = Math.min(w, h); let f = [L[k]]; while (k + f.length < L.length && pior(f.concat(L[k + f.length]), lado) <= pior(f, lado)) f.push(L[k + f.length]);
    const s = f.reduce((a, b) => a + b, 0); const esp = s / lado; let p = 0;
    f.forEach((v) => { const t = v / esp; out.push(w >= h ? { x, y: y + p, w: esp, h: t } : { x: x + p, y, w: t, h: esp }); p += t; });
    if (w >= h) { x += esp; w -= esp; } else { y += esp; h -= esp; } k += f.length;
  }
  return out.map((q) => ({ x: (q.x / larg) * 100, y: q.y * 100, w: (q.w / larg) * 100, h: q.h * 100 }));
}
// a cor resolvida pelo navegador é clara a ponto de pedir letra escura?
const corClara = (cor) => { const m = String(cor).match(/[\d.]+/g); if (!m) return false; if (/^okl/.test(cor)) return +m[0] > 0.68; const esc = /^color\(/.test(cor) ? 255 : 1; const [r, g, b] = m.map((v) => +v * esc); return (r * 299 + g * 587 + b * 114) / 1000 > 128; };

/* Patrimônio em luz: o gráfico da tela de Patrimônio do App (curva acesa, malha de pontos embaixo e o anel no mês), na versão do computador.
   A curva atravessa o cartão de borda a borda, a malha acende em volta do ponteiro e o anel corre pela linha até o mês apontado. A malha é mais viva
   na parte que foi construída no período e mais calma na parte que já existia. cfg.pontos: [{ base, ap, dv }] (o primeiro é o começo do período),
   cfg.labels por ponto, cfg.cur, cfg.ritmo por ponto, cfg.onScrub(i).
   No Histórico do App cada parada é um ano: cfg.marcos (os pontos em que ela para) acende a faixa do ano escolhido, e cfg.onAnda(i) recebe por onde a bola
   passa na entrada (i com fração; null ao chegar). cfg.g = grossura da corda; --luz-cor = a cor dela na ponta; cfg.tinge = a luz usa a cor do texto do elemento
   (topo claro). No ano a ano: cfg.vagas (lugares no eixo, também os meses que faltam), cfg.esq (respiro à esquerda), cfg.gotas (um valor por ponto: os proventos,
   que caem da corda e se empilham no chão) e cfg.fica (o mês tocado continua escolhido; el._foco(i) muda por fora). */
function chartLuz(el, cfg) {
  if (!el) return; if (el._luz) el._luz();
  const P = cfg.pontos; const n = P.length; const W = Math.max(240, Math.floor(el.clientWidth || 640)); const H = Math.max(200, cfg.height || 260); const chao = H - 48; const teto = 40; const gt = cfg.gotas || null; const Z = gt ? 80 : 0; const G = cfg.g || 9; const M = cfg.marcos || null; // Z: o chão das gotas; G: a grossura da corda
  const T = P.map((p) => p.base + p.ap + p.dv); const mx = Math.max(...T, ...(cfg.ritmo || [])); const mn = Math.min(...T, ...(cfg.ritmo || [])); const vao = mx - mn;
  const pe = gt ? Z + 26 : cfg.g ? 20 : 34; const y = (v) => (vao > 0.5 ? chao - pe - ((v - mn) / vao) * (chao - pe - teto) : chao * 0.45); const beira = cfg.beira || 54; const vg = cfg.vagas || n; const esq = cfg.esq || 0; const passo = (W - beira - esq) / Math.max(1, vg - 1); const x = (i) => esq + passo * i; const inv = (px) => (px - esq) / passo;
  // curva que nunca passa do valor registrado (cúbica monótona), lida pixel a pixel
  const linha = (V) => { const d = []; const h = passo || 1; for (let i = 0; i < n - 1; i++) d.push((V[i + 1] - V[i]) / h); const m = V.map((_, i) => (i === 0 ? d[0] || 0 : i === n - 1 ? d[n - 2] || 0 : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
    return Float32Array.from({ length: W + 1 }, (_, px) => { if (px >= x(n - 1)) return V[n - 1]; if (px <= esq) return V[0]; const i = Math.min(n - 2, Math.floor(inv(px))); const t = inv(px) - i; const t2 = t * t; const t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * V[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * V[i + 1] + (t3 - t2) * h * m[i + 1]; }); };
  const Y = linha(T.map(y)); const Yr = cfg.ritmo ? linha(cfg.ritmo.map(y)) : null; const yEm = (px) => Y[Math.max(0, Math.min(W, Math.round(px)))];
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; el.innerHTML = `<canvas class="luz" style="width:${W}px;height:${H}px" role="img" tabindex="0" aria-label="${escSvg(cfg.aria)}"></canvas>`;
  const cv = el.firstChild; const cx = cv.getContext('2d'); if (!cx) return; const dpr = Math.min(2.5, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const fonte = getComputedStyle(el).fontFamily; const azul = getComputedStyle(el).getPropertyValue('--luz-miolo').trim() || '#1428f5'; const ponta = getComputedStyle(el).getPropertyValue('--luz-cor').trim() || '#fff'; const rgb = cfg.tinge ? (getComputedStyle(el).color.match(/[\d.]+/g) || [255, 255, 255]).slice(0, 3).join(',') : '255,255,255'; const lz = (a) => `rgba(${rgb},${a})`; const [ouro, ouroV] = ['--luz-gota', '--luz-gota-viva'].map((q, i) => getComputedStyle(el).getPropertyValue(q).trim() || ['#FFC94D', '#FFD773'][i]); const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cur = cfg.cur >= 0 ? cfg.cur : n - 1; const xCur = x(cur); const tracar = (c, A, de, ate) => { c.beginPath(); de = Math.max(0, Math.round(de)); ate = Math.min(W, Math.round(ate)); for (let px = de; px <= ate; px += 2) { if (px === de) c.moveTo(px, A[px]); else c.lineTo(px, A[px]); } c.lineTo(ate, A[ate]); };
  const gmx = gt ? Math.max(...gt, 0) : 0; const gn = gt ? gt.map((v) => (v > 0.005 && gmx > 0 ? Math.max(1, Math.round((v / gmx) * 16)) : 0)) : []; const raio = Math.min(3.7, passo * 0.14); const vao2 = raio * 2.45; const topoG = (px) => { const i = Math.round(inv(px)); return gn[i] && Math.abs(px - x(i)) < vao2 * 0.5 + raio + 4 ? chao - Math.ceil(gn[i] / 2) * vao2 - 5 : chao + 4; }; // topoG: onde começa a pilha de gotas daquele ponto
  const S = gt ? passo / 3 : 13; const x0 = gt ? esq % S : 7; const y0 = gt ? (chao - raio) % S : 6; const malha = []; // a malha: bolinhas embaixo da corda, que somem até o chão
  for (let c = 0; c * S + x0 < W; c++) for (let l = 0; l * S + y0 < (gt ? chao : H - 34); l++) { const px = c * S + x0; const py = l * S + y0; const fundo = py - Y[Math.round(px)]; if (fundo < G + 5 || (gt && py > topoG(px))) continue; const k = gt ? Math.max(0.2, 1 - fundo / (chao - Y[Math.round(px)])) : 1 - fundo / Math.max(60, H - 30 - Y[px]); const lado = px <= xCur + 6 ? 1 : cur < n - 1 ? 0.3 : 0; if (k * lado > 0.04) malha.push({ x: px, y: py, d: fundo, k: k * lado }); }
  // o que não se mexe é pintado uma vez: as bolinhas apagadas, a corda e o que ainda não chegou
  const fundo = document.createElement('canvas'); fundo.width = cv.width; fundo.height = cv.height; const corda = document.createElement('canvas'); corda.width = cv.width; corda.height = cv.height;
  { const f = fundo.getContext('2d'); f.scale(dpr, dpr); f.fillStyle = lz(1); malha.forEach((m) => { f.globalAlpha = 0.1 + m.k * 0.3; f.beginPath(); f.arc(m.x, m.y, 1.25 + m.k * 0.35, 0, 6.3); f.fill(); });
    const c = corda.getContext('2d'); c.scale(dpr, dpr); c.lineCap = c.lineJoin = 'round'; if (cur < n - 1) { c.lineWidth = 4; c.strokeStyle = lz(.55); c.setLineDash([0.1, 11]); tracar(c, Y, xCur + 14, W - beira); c.stroke(); c.setLineDash([]); }
    const g = c.createLinearGradient(0, 0, Math.max(2, xCur), 0); g.addColorStop(0, lz(.62)); g.addColorStop(0.45, lz(.9)); g.addColorStop(1, ponta); c.lineWidth = G; c.strokeStyle = g; c.globalCompositeOperation = 'source-over'; tracar(c, Y, 0, xCur); c.stroke();
    c.fillStyle = azul; P.forEach((_, i) => { if (i > 0 && i < cur && !(M && !gt)) { c.globalAlpha = 0.5; c.beginPath(); c.arc(x(i), yEm(x(i)), 1.7, 0, 6.3); c.fill(); } });
    // a virada de cada ano: a bola da ponta em miniatura (o mesmo anel) e a linha pontilhada até o chão
    const rb = M && !gt ? Math.max(6, Math.min(8.5, xCur / M.length * 0.28)) : 0; if (rb) M.forEach((i) => { if (i >= cur) return; const px = x(i); const py = yEm(px); f.globalAlpha = 0.34; for (let q = py + 16; q < chao + 6; q += 7) { f.beginPath(); f.arc(px, q, 1.1, 0, 6.3); f.fill(); } c.globalAlpha = 1; c.fillStyle = ponta; c.beginPath(); c.arc(px, py, rb, 0, 6.3); c.fill(); c.fillStyle = azul; c.beginPath(); c.arc(px, py, rb * 0.42, 0, 6.3); c.fill(); }); } // um furinho por mês
  // a lente (lente.js): com o dedo ou o mouse no gráfico, a bola da ponta se abre numa gota de vidro. A cena dela é o gráfico todo aceso
  const lente = typeof lenteCria === 'function' ? lenteCria({ host: el, raio: cfg.g ? 12 : 14, bola: (c, bx, by, k) => bola(c, bx, by, k, 0), W, H, topo: 6, base: chao + (gt ? 10 : 8), cor: ponta, claro: rgb.split(',').every((v) => +v < 110), cena: (c) => { c.fillStyle = lz(1); malha.forEach((m) => { c.globalAlpha = Math.min(1, 0.3 + m.k * 0.7); c.beginPath(); c.arc(m.x, m.y, 1.7 + m.k * 0.9, 0, 6.3); c.fill(); }); c.globalAlpha = 1; c.drawImage(corda, 0, 0, W, H);
    if (gt) { c.fillStyle = ouroV; gn.forEach((q, i) => { for (let j = 0; j < q; j++) { c.beginPath(); c.arc(x(i) + (q % 2 && j === q - 1 ? 0 : (j % 2 ? 0.5 : -0.5) * vao2), chao - raio - (j >> 1) * vao2, raio, 0, 6.3); c.fill(); } }); }
    if (Yr) { c.lineWidth = 3; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,214,140,.95)'; c.setLineDash([0.1, 8]); tracar(c, Yr, 0, W - beira); c.stroke(); c.setLineDash([]); } } }) : null; const topoI = T.reduce((b, v, i) => (v > T[b] ? i : b), 0);
  let foco = null; let xa = xCur; let raf = 0; let t0 = 0; let perto = 0; const entra = grEntra(el) && !calmo; let mouse = null; let ma = null; let visto = true; let andou = !entra;
  let fk = 0; let fa = null; const faixaDe = (i) => { const j = M.indexOf(i); return cfg.vagas ? [x(i) - passo / 2, x(i) + passo / 2] : [j > 0 ? x(M[j - 1]) : 0, x(i)]; }; // a faixa do ano escolhido: quanto está acesa e onde está
  // as gotas: duas por fileira, até oito fileiras; a do mês nasce quando a bola passa por ele
  const nasce = gn.map(() => (entra ? Infinity : -1e9));
  // o passeio da luz: sai do começo, corre pela corda acendendo as bolinhas por onde passa e, ao chegar, a bola da ponta solta um anel. Depois descansa (e nada é redesenhado)
  const VAI = 3200; const CHEGA = 900; const PARA = 2600; let volta = entra ? 1500 : 500; let relogio = 0; let espera = 0;
  const ya0 = (px) => yEm(px) + G;
  const desenha = (t) => {
    const idade = entra ? (t - t0) / 1500 : 9; const e = idade >= 1 ? 1 : idade < 0.5 ? 4 * idade ** 3 : 1 - (-2 * idade + 2) ** 3 / 2; const alvo = foco == null ? xCur : x(foco) + (mouse && lente ? (Math.max(x(0), Math.min(xCur, mouse[0])) - x(foco)) * (M && !cfg.vagas ? 0.08 : 0.42) : 0); let mexe = e < 1; // a gota acompanha o dedo e puxa para o ponto mais perto
    if (e < 1) xa = Math.max(1, xCur * e); else if (calmo) xa = alvo; else { xa += (alvo - xa) * (mouse ? 0.34 : 0.22); if (Math.abs(alvo - xa) < 0.3) xa = alvo; else mexe = true; }
    const pAlvo = mouse ? 1 : 0; perto += (pAlvo - perto) * (calmo ? 1 : 0.14); if (Math.abs(pAlvo - perto) < 0.02) perto = pAlvo; else mexe = true;
    if (mouse) { ma = ma || mouse.slice(); [0, 1].forEach((k) => { ma[k] += (mouse[k] - ma[k]) * (calmo ? 1 : 0.3); if (Math.abs(mouse[k] - ma[k]) > 0.4) mexe = true; }); }
    if (M) { const q = foco != null && M.includes(foco) ? faixaDe(foco) : null; fk += ((q ? 1 : 0) - fk) * (calmo ? 1 : 0.18); if (Math.abs((q ? 1 : 0) - fk) < 0.01) fk = q ? 1 : 0; else mexe = true; if (q) { if (!fa) fa = q; fa = fa.map((v, k) => { const d = q[k] - v; if (Math.abs(d) < 0.3 || calmo) return q[k]; mexe = true; return v + d * 0.24; }); } else if (!fk) fa = null; }
    if (!andou && cfg.onAnda && foco == null) { if (e < 1) cfg.onAnda(Math.max(0, inv(xa))); else { andou = true; cfg.onAnda(null); } } else if (e >= 1) andou = true;
    if (lente && lente.anda(xa, !!mouse && foco != null && e >= 1)) mexe = true; const lk = lente ? Math.max(0, Math.min(1, lente.k)) : 0; const lkd = M && !cfg.vagas ? 0 : lk; const fkd = cfg.vagas ? fk * (1 - lk) : fk; // lkd: quanto apaga o que vem depois da gota; fkd: quanto apaga o que está fora da faixa escolhida
    // onde está a luz agora
    let luz = null; let forca = 0; let anel = 0; if (e < 1) { luz = xa; forca = 1; } else if (!calmo && foco == null && relogio >= volta) { const q = relogio - volta; if (q < VAI) { const k = q / VAI; const s = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; luz = -120 + s * (xCur + 120); forca = Math.min(1, k * 6); } else if (q < VAI + CHEGA) { anel = (q - VAI) / CHEGA; luz = xCur; forca = 1 - anel; } else { volta = relogio + PARA; } mexe = true; }
    const ya = yEm(xa); cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H); const corte = e < 1 ? xa : W;
    cx.save(); if (corte < W) { cx.beginPath(); cx.rect(0, 0, corte, H); cx.clip(); } const parte = (im) => { if (lkd <= 0) return cx.drawImage(im, 0, 0, W, H); const px = Math.round(xa * dpr); const a = cx.globalAlpha; if (px > 0) cx.drawImage(im, 0, 0, px, im.height, 0, 0, px / dpr, H); cx.globalAlpha = a * (1 - 0.64 * lkd); if (px < im.width) cx.drawImage(im, px, 0, im.width - px, im.height, px / dpr, 0, W - px / dpr, H); cx.globalAlpha = a; }; parte(fundo);
    // as bolinhas acesas: crescem quando a luz passa por cima (a onda desce atrasada) e em volta do ponteiro
    if (fk > 0 && fa) { const g = cx.createLinearGradient(0, teto, 0, chao + 4); g.addColorStop(0, lz(0.3 * fkd)); g.addColorStop(1, lz(0)); cx.fillStyle = g; cx.beginPath(); cx.moveTo(fa[0], chao + 4); for (let px = Math.round(fa[0]); px <= fa[1]; px += 2) cx.lineTo(px, yEm(px)); cx.lineTo(fa[1], yEm(fa[1])); cx.lineTo(fa[1], chao + 4); cx.fill(); }
    if (forca > 0 || perto > 0 || fk > 0) { cx.fillStyle = lz(1); const mxp = ma ? ma[0] : 0; const myp = ma ? Math.max(ma[1], yEm(mxp) + 16) : 0;
      for (const m of malha) { let a = 0; if (forca > 0) { const q = m.x - luz + m.d * 0.42; a = Math.exp(-(q * q) / (q > 0 ? 900 : 5200)) * forca * (0.25 + m.k * 0.75); } if (perto > 0) { const q = (m.x - mxp) ** 2 + (m.y - myp) ** 2; if (q < 17000) a = Math.max(a, Math.exp(-q / 4600) * perto * (M ? 0.35 : 0.95)); } if (fk > 0 && fa && m.x >= fa[0] && m.x <= fa[1]) a = Math.max(a, fk * (0.18 + m.k * 0.5)); if (a < 0.05) continue; cx.globalAlpha = Math.min(1, a); cx.beginPath(); cx.arc(m.x, m.y - a * 2.2, 1.5 + a * 2.5, 0, 6.3); cx.fill(); } cx.globalAlpha = 1; }
    if (fkd > 0 && fa) { cx.globalAlpha = 1 - fkd * 0.62; cx.drawImage(corda, 0, 0, W, H); cx.globalAlpha = fk; cx.save(); cx.beginPath(); cx.rect(fa[0] - 1, 0, fa[1] - fa[0] + 2, H); cx.clip(); cx.drawImage(corda, 0, 0, W, H); cx.restore(); cx.globalAlpha = 1; } else parte(corda);
    if (luz != null && forca > 0.02 && e >= 1) { const a = Math.max(0, luz - 150); const b = Math.min(xCur, luz + 8); if (b > a + 4) { const g = cx.createLinearGradient(luz - 150, 0, luz + 8, 0); g.addColorStop(0, lz(0)); g.addColorStop(0.8, lz(0.95 * forca)); g.addColorStop(1, lz(forca)); cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = g; cx.lineWidth = G + 5; tracar(cx, Y, a, b); cx.stroke(); } }
    cx.restore();
    if (gt) { cx.save(); gn.forEach((q, i) => { const px = x(i); if (nasce[i] === Infinity && xa >= px - 1) nasce[i] = t; const dele = foco === i; const fr = dele ? 1 : (1 - fkd * 0.62) * (px > xa + 4 ? 1 - 0.64 * lkd : 1); 
        for (let k = 0; k < q; k++) { const fila = k >> 1; const cai = calmo ? 1 : Math.max(0, Math.min(1, (t - nasce[i] - fila * 45) / 520)); if (cai < 1) mexe = true; if (cai <= 0) continue; // cai da corda até o lugar dela
          const so = q % 2 && k === q - 1; const gx = px + (so ? 0 : (k % 2 ? 0.5 : -0.5) * vao2); const fim = chao - raio - fila * vao2; let gy = ya0(px) + (fim - ya0(px)) * cai * cai; if (cai === 1) gy = fim;
          let br = 0; if (forca > 0 && e >= 1) { const d = gx - luz + (chao - fim) * 0.3; br = Math.exp(-(d * d) / 1400) * forca; }
          cx.globalAlpha = fr * (0.88 + 0.12 * Math.max(br, dele ? 1 : 0)); cx.fillStyle = dele || br > 0.5 ? ouroV : ouro; cx.beginPath(); cx.arc(gx, gy - br * 2.5, raio * (1 + br * 0.18), 0, 6.3); cx.fill(); } }); cx.restore(); }
    if (Yr) { cx.lineWidth = 3; cx.lineCap = 'round'; cx.strokeStyle = 'rgba(255,214,140,.95)'; cx.setLineDash([0.1, 8]); tracar(cx, Yr, 0, W - beira); cx.stroke(); cx.setLineDash([]); }
    // a guia até o mês e a bola da ponta
    const emVidro = !!lente && lente.vidro(ya); if (lente && !emVidro) lente.desenha(cx, xa, ya, cfg.g ? 12 : 14);
    cx.globalAlpha = 1 - lk; cx.fillStyle = lz(.34); for (let q = ya + 26; q < (gt ? topoG(xa) : chao + 6); q += 9) { cx.beginPath(); cx.arc(xa, q, 1.5, 0, 6.3); cx.fill(); } cx.globalAlpha = 1;
    if (anel > 0) { cx.strokeStyle = lz(0.7 * (1 - anel)); cx.lineWidth = 3 * (1 - anel) + 0.5; cx.beginPath(); cx.arc(xa, ya, 14 + 30 * (1 - (1 - anel) ** 3), 0, 6.3); cx.stroke(); }
    if (!emVidro) bola(cx, xa, ya, lk, anel); // no vidro, a bola é desenhada por cima dele
    const sel = foco == null ? cur : foco; const cada = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 46)))); cx.textAlign = 'center';
    if (cfg.vagas) cfg.labels.forEach((l, i) => { const eu = i === (e < 1 ? Math.round(inv(xa)) : sel); cx.font = `${eu ? 700 : 500} 13px ${fonte}`; cx.fillStyle = lz(eu ? 1 : i < n ? 0.62 : 0.28); cx.fillText(l, x(i), H - 18); });
    else if (M) { // um rótulo por ano, no meio da faixa dele; os que não cabem somem, nunca o escolhido nem o último
      const quem = e < 1 ? M.findIndex((i) => x(i) >= xa - 0.5) : M.indexOf(sel); const postos = []; [quem, ...M.map((_, j) => M.length - 1 - j)].forEach((j) => { if (j < 0) return; const [a, b] = faixaDe(M[j]); const px = Math.max(20, Math.min(W - 20, (a + b) / 2)); if (postos.some((q) => Math.abs(q - px) < 42)) return; postos.push(px); cx.font = `${j === quem ? 700 : 500} 13px ${fonte}`; cx.fillStyle = j === quem ? lz(1) : lz(.62); cx.fillText(cfg.labels[M[j]], px, H - 14); }); }
    else cfg.labels.forEach((l, i) => { if (!l || (i !== sel && ((cur - i) % cada !== 0 || (cada > 1 && Math.abs(i - sel) < cada)))) return; cx.font = `${i === sel ? 700 : 500} 13px ${fonte}`; cx.fillStyle = i === sel ? lz(1) : lz(.7); cx.fillText(l, x(i), H - 18); });
    return mexe;
  };
  function bola(c, bx, by, k, anel) { const r = (cfg.g ? 12 : 14) + (anel > 0 ? Math.sin(anel * Math.PI) * 3 : 0); c.fillStyle = lz(.22 * (1 - k)); c.beginPath(); c.arc(bx, by, r + 8, 0, 6.3); c.fill(); c.fillStyle = ponta; c.beginPath(); c.arc(bx, by, r, 0, 6.3); c.fill(); c.fillStyle = azul; c.beginPath(); c.arc(bx, by, 5.5, 0, 6.3); c.fill(); }
  let ant = 0; const laco = (t) => { raf = 0; if (!cv.isConnected) return; if (!t0) t0 = t; if (ant) relogio += Math.min(60, t - ant); ant = t; if (desenha(t)) roda(); else { ant = 0; dorme(); } };
  const roda = () => { clearTimeout(espera); if (!raf && visto) raf = requestAnimationFrame(laco); };
  const dorme = () => { clearTimeout(espera); if (calmo || foco != null || !visto) return; espera = setTimeout(() => { relogio = Math.max(relogio, volta); roda(); }, Math.max(60, volta - relogio)); };
  const olho = new IntersectionObserver(([q]) => { visto = q.isIntersecting; if (visto) roda(); else { clearTimeout(espera); cancelAnimationFrame(raf); raf = 0; ant = 0; } }); olho.observe(cv);
  if (entra) roda(); else { desenha(0); dorme(); } el._luz = () => { cancelAnimationFrame(raf); clearTimeout(espera); olho.disconnect(); raf = 0; if (lente) lente.desliga(); };
  const vai = (i) => { if (i !== foco) { foco = i; if (i != null && i === topoI && n > 2 && lente && mouse) lente.brilha(); if (i == null) volta = relogio + PARA; if (cfg.onScrub) cfg.onScrub(i); } roda(); };
  const aponta = (e) => { if (cfg.fica && e.type === 'pointermove' && !e.buttons) return; const r = cv.getBoundingClientRect(); mouse = [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; const q = inv(mouse[0]); vai(M ? M.find((i) => q <= i + (cfg.vagas ? 0.5 : 0)) ?? M[M.length - 1] : Math.max(Math.min(1, n - 1), Math.min(n - 1, Math.round(q)))); };
  const sai = () => { mouse = null; if (cfg.fica) roda(); else vai(null); }; el._foco = (i) => { mouse = null; vai(i); };
  if (cfg.foco != null) { foco = cfg.foco; xa = x(foco); fk = 1; roda(); }
  cv.addEventListener('pointermove', aponta); cv.addEventListener('pointerdown', aponta); cv.addEventListener('pointerleave', sai); ['pointerup', 'pointercancel'].forEach((q) => cv.addEventListener(q, (e) => { if (e.pointerType !== 'mouse') sai(); })); cv.addEventListener('blur', sai);
  cv.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1, Home: -n, End: n }[e.key]; if (d == null) { if (e.key === 'Escape') sai(); return; } e.preventDefault(); mouse = null; if (M) { vai(M[Math.max(0, Math.min(M.length - 1, M.indexOf(foco == null ? cur : foco) + Math.sign(d) * (Math.abs(d) === n ? M.length : 1)))]); return; } vai(Math.max(Math.min(1, n - 1), Math.min(n - 1, (foco == null ? cur : foco) + d))); });
}

/* Rosca com título no centro */
function chartDonut(el, cfg) {
  if (!el) return;
  const S = Math.min(220, Math.max(150, Math.floor(el.clientWidth || 200))); const R = S / 2 - 12; const C = 2 * Math.PI * R; const total = cfg.items.reduce((a, b) => a + Math.max(0, b.value), 0);
  let off = 0; let arcs = '';
  if (total > 0) cfg.items.forEach((it) => { const f = Math.max(0, it.value) / total; if (f <= 0) return; const len = Math.max(0, f * C - 2); arcs += `<circle cx="${S / 2}" cy="${S / 2}" r="${R}" fill="none" stroke="${it.color}" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 ${S / 2} ${S / 2})"><title>${escSvg(it.label)}</title></circle>`; off += f * C; });
  else arcs = `<circle cx="${S / 2}" cy="${S / 2}" r="${R}" fill="none" stroke="var(--line)" stroke-width="22"/>`;
  el.innerHTML = `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}" role="img" aria-label="${escSvg(cfg.aria)}">${arcs}<text x="${S / 2}" y="${S / 2 - 2}" text-anchor="middle" class="dn-t">${escSvg(cfg.title || '')}</text><text x="${S / 2}" y="${S / 2 + 16}" text-anchor="middle" class="dn-s">${escSvg(cfg.sub || '')}</text></svg>`;
}

/* Anel de progresso (devolve SVG como texto) */
function ring(p, o) {
  o = o || {}; const S = o.size || 120; const sw = o.stroke || 12; const R = S / 2 - sw; const C = 2 * Math.PI * R; const f = Math.max(0, Math.min(1, p || 0));
  return `<svg class="ring" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}" role="img" aria-label="${escSvg(o.aria || '')}"><defs>${massaDef('rg' + S + sw, o.color || 'var(--accent)')}</defs><circle cx="${S / 2}" cy="${S / 2}" r="${R}" fill="none" stroke="var(--molde-1, var(--line))" stroke-width="${sw}"/><circle cx="${S / 2}" cy="${S / 2}" r="${R}" fill="none" stroke="url(#rg${S}${sw})" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(f * C).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 ${S / 2} ${S / 2})"/><text x="${S / 2}" y="${S / 2 + (o.sub ? -1 : 6)}" text-anchor="middle" class="ring-t">${escSvg(o.label || '')}</text>${o.sub ? `<text x="${S / 2}" y="${S / 2 + 17}" text-anchor="middle" class="ring-s">${escSvg(o.sub)}</text>` : ''}</svg>`;
}

/* Barras horizontais em HTML: items = [{label, value, color?}] */
function hbars(items, fmtv) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return `<ul class="hbars">${items.map((i) => `<li><span class="hb-l">${escSvg(i.label)}</span><span class="hb-t"><i style="width:${Math.max(2, (i.value / max) * 100).toFixed(1)}%;${i.color ? 'background:' + i.color : ''}"></i></span><span class="hb-v">${fmtv(i.value)}</span></li>`).join('')}</ul>`;
}

/* Linha do tempo multi-anos: série mensal contínua com divisões entre os anos, ponto em cada dezembro
   (ou no último mês do ano corrente, marcado como "hoje") e rótulo do ano em cada faixa.
   cfg: { pontos: [{ ano, mes, v }], color, height, aria, tip(i), rotuloPonto(v) } */
function chartHistorico(el, cfg) {
  if (!el) return;
  const P = cfg.pontos || []; const n = P.length; if (!n) { el.innerHTML = ''; return; }
  const W = Math.max(200, Math.floor(el.clientWidth || 640)); const H = cfg.height || 260; const cor = cfg.color || 'var(--accent)';
  const m = { t: 30, r: 20, b: 26, l: 52 }; const iw = W - m.l - m.r; const ih = H - m.t - m.b;
  const vals = P.map((p) => +p.v || 0); const hiV = Math.max(100, ...vals); const mn = Math.min(...vals);
  let loV = Math.min(0, mn); if (mn > 0 && hiV - mn < hiV * 0.6) loV = Math.max(0, mn - (hiV - mn) * 0.5); // aproxima quando a curva é estreita
  const step = niceStep((hiV - loV) / 4); let hi = Math.ceil(hiV / step) * step; const lo = Math.floor(loV / step) * step; if (hi <= lo) hi = lo + step;
  const x = (i) => m.l + (n === 1 ? iw / 2 : (iw * i) / (n - 1)); const y = (v) => m.t + ih * (1 - (v - lo) / (hi - lo));
  let g = ''; const nt = Math.round((hi - lo) / step);
  for (let k = 0; k <= nt; k++) { const v = lo + k * step; g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="${k ? 'gl' : 'gz'}"/><text x="${m.l - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${tickFmt(+v.toFixed(2))}</text>`; }
  // faixas dos anos: divisória tracejada no início de cada ano e o ano no meio da faixa
  const faixas = []; P.forEach((p, i) => { const f = faixas[faixas.length - 1]; if (!f || f.ano !== p.ano) faixas.push({ ano: p.ano, i0: i, i1: i }); else f.i1 = i; });
  let anos = '';
  faixas.forEach((f, k) => {
    const xa = k === 0 ? m.l : x(f.i0 - 1); const xb = k === faixas.length - 1 ? W - m.r : x(f.i1); // a divisória passa pelo ponto de dezembro
    if (k > 0) anos += `<line x1="${xa.toFixed(1)}" x2="${xa.toFixed(1)}" y1="${m.t - 6}" y2="${m.t + ih}" class="hy-div"/>`;
    if (k % 2 === 1) anos += `<rect x="${xa.toFixed(1)}" y="${m.t - 6}" width="${(xb - xa).toFixed(1)}" height="${(ih + 6).toFixed(1)}" class="hy-band"/>`;
    anos += `<text x="${((xa + xb) / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" class="hy-ano">${f.ano}</text>`;
  });
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const d = cfg.suave ? curvaSuave(pts) : pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const gid = 'gh-' + (el.id || 'x');
  const area = `<path d="${d} L${pts[n - 1][0].toFixed(1)} ${(m.t + ih).toFixed(1)} L${pts[0][0].toFixed(1)} ${(m.t + ih).toFixed(1)} Z" fill="url(#${gid})"/>`;
  // marcos: fim de cada ano (dezembro) e o mês atual
  let marcos = '';
  faixas.forEach((f, k) => {
    const i = f.i1; const hoje = k === faixas.length - 1 && P[i].mes < 11; const rot = cfg.rotuloPonto ? cfg.rotuloPonto(vals[i]) : '';
    const yy = pts[i][1]; const acima = yy - 10 > m.t - 4;
    marcos += conta(pts[i][0], yy, hoje ? 9 : 6.5, cor);
    if (rot && (faixas.length <= 8 || k === faixas.length - 1 || k % 2 === 0)) marcos += `<text x="${Math.min(W - m.r, Math.max(m.l + 14, pts[i][0])).toFixed(1)}" y="${(acima ? yy - 16 : yy + 24).toFixed(1)}" text-anchor="${pts[i][0] > W - m.r - 30 ? 'end' : 'middle'}" class="hy-rot">${escSvg((hoje ? 'Hoje · ' : '') + rot)}</text>`;
  });
  el.innerHTML = `<svg class="gr-l${grEntra(el)}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escSvg(cfg.aria || '')}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cor}" stop-opacity="${cfg.brilho ? '.4' : '.26'}"/>${cfg.brilho ? `<stop offset=".55" stop-color="${cor}" stop-opacity=".1"/>` : ''}<stop offset="1" stop-color="${cor}" stop-opacity="0"/></linearGradient></defs>${anos}${g}${area}<g class="gr-linha">${corda(d, cor, 6.5)}</g>${marcos}<line class="hv" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" stroke="var(--ink-3)" stroke-width="1" opacity="0"/><circle class="hp" r="4.5" fill="${cor}" stroke="var(--surface)" stroke-width="2" opacity="0"/></svg>`;
  const svg = el.firstChild; const hv = svg.querySelector('.hv'); const hp = svg.querySelector('.hp');
  svg.addEventListener('pointermove', (e) => {
    const r = svg.getBoundingClientRect(); const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left - m.l) / iw) * (n - 1))));
    hv.setAttribute('x1', pts[i][0]); hv.setAttribute('x2', pts[i][0]); hv.setAttribute('opacity', '.45');
    hp.setAttribute('cx', pts[i][0]); hp.setAttribute('cy', pts[i][1]); hp.setAttribute('opacity', '1');
    if (cfg.tip) showTip(cfg.tip(i), e.clientX, e.clientY);
  });
  svg.addEventListener('pointerleave', () => { hideTip(); hv.setAttribute('opacity', '0'); hp.setAttribute('opacity', '0'); });
}

/* Barras agrupadas por ano (lado a lado), com linha opcional por cima (ex.: taxa de poupança não entra aqui; só valores).
   cfg: { labels, series: [{ nome, color, values }], height, aria, tip(i), parcial: índice do ano em andamento } */
function chartAnos(el, cfg) {
  if (!el) return;
  const W = Math.max(200, Math.floor(el.clientWidth || 640)); const H = cfg.height || 240;
  const m = { t: 12, r: 8, b: 26, l: 52 }; const n = cfg.labels.length; const k = cfg.series.length;
  const iw = W - m.l - m.r; const ih = H - m.t - m.b; const band = iw / Math.max(1, n);
  const all = cfg.series.flatMap((s) => s.values.map((v) => +v || 0)); const hiV = Math.max(100, ...all); const loV = Math.min(0, ...all);
  const step = niceStep((hiV - loV) / 4); const hi = Math.ceil(hiV / step) * step; const lo = Math.floor(loV / step) * step;
  const y = (v) => m.t + ih * (1 - (v - lo) / (hi - lo));
  let g = ''; const nt = Math.round((hi - lo) / step);
  for (let q = 0; q <= nt; q++) { const v = lo + q * step; g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="${Math.abs(v) < 1e-9 ? 'gz' : 'gl'}"/><text x="${m.l - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${tickFmt(+v.toFixed(2))}</text>`; }
  const grupo = Math.min(band * 0.72, k * 30); const bw = Math.max(4, grupo / k - 3); let bars = ''; let lab = '';
  for (let i = 0; i < n; i++) {
    const x0 = m.l + band * i + (band - grupo) / 2;
    cfg.series.forEach((s, j) => {
      const v = +s.values[i] || 0; if (Math.abs(v) < 0.005) return; const y1 = y(Math.max(0, v)); const y2 = y(Math.min(0, v));
      bars += almofada(x0 + j * (bw + 3), y1, bw, y2 - y1, `url(#gn${el.id || 'x'}${j})`, cfg.parcial === i ? ' fill-opacity=".6"' : '');
    });
    lab += `<text x="${(m.l + band * i + band / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" class="${cfg.parcial === i ? 'cur-l' : ''}">${escSvg(cfg.labels[i])}${cfg.parcial === i ? '*' : ''}</text>`;
  }
  el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escSvg(cfg.aria || '')}"><defs>${cfg.series.map((s, j) => massaDef('gn' + (el.id || 'x') + j, s.color)).join('')}</defs>${g}${bars}${lab}<rect class="hv" x="0" y="${m.t}" width="${band}" height="${ih}" opacity="0" pointer-events="none" fill="var(--ink)"/></svg>`;
  const svg = el.firstChild; const hv = svg.querySelector('.hv');
  svg.addEventListener('pointermove', (e) => {
    const r = svg.getBoundingClientRect(); const i = Math.floor((e.clientX - r.left - m.l) / band);
    if (i < 0 || i >= n) { hideTip(); hv.setAttribute('opacity', '0'); return; }
    hv.setAttribute('x', (m.l + band * i).toFixed(1)); hv.setAttribute('opacity', '0.05'); if (cfg.tip) showTip(cfg.tip(i), e.clientX, e.clientY);
  });
  svg.addEventListener('pointerleave', () => { hideTip(); hv.setAttribute('opacity', '0'); });
}
