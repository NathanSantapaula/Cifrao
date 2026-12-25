/* A sequência do App: meses seguidos com aporte (E.sequenciaMeses, testada). Três telas no azul da marca: Sua sequência, uma constelação do céu e a medalha de perto.
   Tudo em massinha: cada mês é uma bolinha no caminho até a próxima medalha e uma estrela no céu; o que falta é o molde vazio (assets/img/medalhas, por scripts/medalhas3d.js).
   A medalha que gira é a peça em 3D de medalha-3d.js. Carrega antes de app.js. Prefixo sqc. */
'use strict';
// sequência: aportes mês a mês deste ano e do anterior (a soma de ap de cada ativo) e a contagem (E.sequenciaMeses, testada)
function basSeqDados() {
  const apl = (pl) => { const v = new Array(12).fill(0); ((pl && pl.ativos) || []).forEach((a) => (a.ap || []).forEach((x, m) => { v[m] += +x || 0; })); return v; };
  const ult = S.year === NOW_Y ? NOW_M : 11; const anos = Object.keys(S.plans).map(Number).filter((y) => y <= S.year).sort((a, b) => a - b);
  const cr = String((S.profile && S.profile.criadoEm) || ''); const dIni = /^\d{4}-\d{2}/.test(cr) ? { ano: +cr.slice(0, 4), mes: +cr.slice(5, 7) - 1 } : { ano: anos[0] || S.year, mes: 0 };
  // o primeiro mês com aporte pode ser anterior à conta (dados importados): começa no que vier primeiro
  let ini = dIni; anos.forEach((y) => { const v = apl(S.plans[y]); const k = v.findIndex((x) => x > 0); if (k >= 0 && (y < ini.ano || (y === ini.ano && k < ini.mes))) ini = { ano: y, mes: k }; });
  const meses = []; for (let y = ini.ano; y <= S.year; y++) { const v = apl(S.plans[y]); for (let m = y === ini.ano ? ini.mes : 0; m <= (y === S.year ? ult : 11); m++) meses.push({ ano: y, mes: m, v: v[m] }); }
  if (!meses.length) meses.push({ ano: S.year, mes: ult, v: 0 }); const vals = meses.map((x) => x.v);
  return { ult, vals, meses, ini, Q: E.sequenciaMeses(vals, vals.length - 1) };
}
// marcos da sequência, como conquistas que acendem
const BAS_SEQ_MARCOS = [[3, 'Lua crescente', '3 meses seguidos', 'bronze'], [6, 'Lua cheia', '6 meses seguidos', 'prata'], [12, 'Planeta de anéis', '12 meses seguidos', 'ouro'], [24, 'Supernova', '24 meses seguidos', 'platina'], [36, 'Buraco negro', '36 meses seguidos', 'diamante']];
// os meses que fizeram a conquista: a primeira vez em que a sequência chegou a q meses seguidos
function basMarcoInfo(q) {
  const { meses } = basSeqDados(); let run = 0;
  for (let i = 0; i < meses.length; i++) { run = meses[i].v > 0 ? run + 1 : 0; if (run === q) { const ms = meses.slice(i - q + 1, i + 1); return { ms, ini: ms[0], fim: meses[i], tot: ms.reduce((t, x) => t + x.v, 0), maior: ms.reduce((a, x) => (x.v > a.v ? x : a), ms[0]) }; } }
  return null;
}
const basMesCurto = (x) => `${MES[x.mes].slice(0, 3)}/${String(x.ano).slice(2)}`;
const BAS_CEU = [
  { n: 'Cruzeiro do Sul', d: 'A menor constelação do céu e a que aponta o sul. Está na bandeira do Brasil.', e: [[54, 92, 3], [50, 8, 2.6], [16, 44, 2.6], [84, 38, 2], [66, 62, 1.4]], l: [[0, 1], [2, 3]] },
  { n: 'Cassiopeia', d: 'O W do céu do norte: a rainha da mitologia grega sentada no seu trono.', e: [[6, 36, 2.2], [27, 70, 2.6], [48, 44, 2.4], [70, 74, 2.2], [93, 28, 2]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  { n: 'Órion', d: 'O caçador. As Três Marias formam o seu cinturão.', e: [[24, 12, 3], [72, 18, 2.4], [58, 50, 2], [49, 55, 2.2], [40, 60, 2], [30, 92, 2.2], [80, 88, 3]], l: [[0, 1], [0, 4], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6]] },
  { n: 'Ursa Maior', d: 'As sete estrelas do Grande Carro, usadas há milênios para achar o norte.', e: [[6, 30, 2.2], [22, 20, 2.4], [40, 26, 2.4], [58, 30, 1.8], [62, 52, 2.2], [86, 46, 2.4], [88, 18, 2.8]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
  { n: 'Escorpião', d: 'Antares, uma supergigante vermelha, é o seu coração.', e: [[14, 14, 2], [22, 6, 2], [24, 24, 2], [32, 30, 2], [40, 40, 3.2], [47, 51, 2], [52, 63, 2], [56, 76, 2.2], [64, 87, 2.2], [76, 92, 2.2], [86, 86, 2.4], [90, 74, 2.6]], l: [[0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]] },
  { n: 'Leão', d: 'Régulo, a mais brilhante, marca o coração do leão.', e: [[18, 70, 3], [22, 48, 2.2], [30, 30, 2.4], [42, 22, 2], [52, 30, 2], [48, 48, 2.2], [76, 46, 2.2], [88, 66, 2.6], [70, 70, 2]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7], [7, 8], [8, 0]] },
  { n: 'Lira', d: 'Vega, uma das estrelas mais brilhantes do céu, é a harpa de Orfeu.', e: [[50, 10, 3.2], [40, 36, 2], [60, 36, 2], [38, 74, 2.2], [62, 72, 2.2]], l: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]] },
  { n: 'Cisne', d: 'Deneb marca a cauda do cisne que voa ao longo da Via Láctea.', e: [[50, 8, 3], [50, 34, 2.4], [50, 60, 2], [50, 92, 2.4], [18, 40, 2.2], [82, 30, 2.2]], l: [[0, 1], [1, 2], [2, 3], [4, 1], [1, 5]] },
];
// em que estrela de que constelação está cada mês com aporte (as constelações se repetem depois da última)
function basCeuDe(meses) {
  const com = meses.filter((x) => x.v > 0); const cons = []; let k = 0; let i = 0;
  while (k < com.length || !cons.length || cons[cons.length - 1].acesas === cons[cons.length - 1].c.e.length) {
    const c = BAS_CEU[i % BAS_CEU.length]; const meus = com.slice(k, k + c.e.length); cons.push({ c, meus, acesas: meus.length }); k += meus.length; i++; if (meus.length < c.e.length) break;
  }
  return { completas: cons.filter((x) => x.acesas === x.c.e.length), atual: cons[cons.length - 1] };
}const sqcMes = (x) => `${cap(MES_LONGO[x.mes])} de ${x.ano}`;
const sqcImg = (n, larg) => `<img src="assets/img/medalhas/${n}.webp?v=1" alt="" width="${larg}" height="${larg}" decoding="async" draggable="false">`;
// a medalha de um nível: em massinha quando conquistada, só o molde vazio enquanto não vem
const basBrasao = (q, nivel, on) => `<span class="sqc-md${on ? ' on' : ''}" aria-hidden="true">${sqcImg(on ? nivel : `${nivel}-molde`, 120)}</span>`;
const SQC_H = 70, sqcX = (x) => 7 + x * .86, sqcY = (y) => 8 + (y / 100) * (SQC_H - 16);
// o desenho de uma constelação: os fios entre as estrelas e, no pequeno (listas e widget), as próprias estrelas
function basCeuSvg(cs, mini) {
  const e = cs.c.e, fio = cs.c.l.map(([a, b]) => `<line class="${a < cs.acesas && b < cs.acesas ? 'on' : ''}" x1="${sqcX(e[a][0])}" y1="${sqcY(e[a][1])}" x2="${sqcX(e[b][0])}" y2="${sqcY(e[b][1])}" style="--i:${Math.max(a, b)}"/>`).join('');
  const est = mini ? e.map(([x, y, m], k) => { const l = 7 + m * 2.4; return `<image href="assets/img/medalhas/estrela${k < cs.acesas ? '' : '-molde'}.webp?v=1" x="${(sqcX(x) - l / 2).toFixed(1)}" y="${(sqcY(y) - l / 2).toFixed(1)}" width="${l.toFixed(1)}" height="${l.toFixed(1)}"/>`; }).join('') : '';
  return `<svg class="sqc-fio" viewBox="0 0 100 ${SQC_H}" aria-hidden="true">${fio}${est}</svg>`;
}
// o céu grande: cada estrela é um botão que diz o mês; a que espera o aporte deste mês respira
function sqcCeu(cs, espera, ult) {
  return `<div class="sqc-ceu-g">${basCeuSvg(cs)}${cs.c.e.map(([x, y, m], k) => { const mm = cs.meus[k], vez = k === cs.acesas && espera;
    const r = mm ? `${sqcMes(mm)}: ${brl0(mm.v)}` : vez ? `Invista em ${MES_LONGO[ult]} e ela acende` : 'Ainda por acender';
    return `<button class="sqc-e${mm ? ' on' : ''}${vez ? ' vez' : ''}" style="left:${sqcX(x)}%;top:${(sqcY(y) / SQC_H * 100).toFixed(2)}%;--l:${(15 + m * 7.5).toFixed(0)}px;--g:${(k * 47) % 34 - 17}deg;--i:${k}" data-sqc="${esc(r)}" aria-label="Estrela ${k + 1} de ${cs.c.e.length}. ${esc(r)}">${sqcImg(`estrela${mm ? '' : '-molde'}`, 72)}</button>`; }).join('')}</div>`;
}
const sqcFatos = (L) => `<dl class="sqc-ft">${L.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
// todos os meses, um ano por linha: a bolinha cresce com o aporte e o mês sem aporte é só o molde
function sqcMeses(meses, ult) {
  const anos = [...new Set(meses.map((x) => x.ano))].reverse(), mx = meses.reduce((a, x) => Math.max(a, x.v), 0) || 1;
  return `<div class="sqc-ms"><span></span>${MES.map((n) => `<i>${n[0]}</i>`).join('')}${anos.map((y) => `<b>${y}</b>${MES.map((n, m) => { const x = meses.find((z) => z.ano === y && z.mes === m); if (!x) return '<span class="fora"></span>';
    const vez = !x.v && y === NOW_Y && m === ult, r = x.v > 0 ? `${sqcMes(x)}: ${brl0(x.v)}` : vez ? `${cap(MES_LONGO[m])}: ainda dá tempo` : `${sqcMes(x)}: sem aporte`;
    return `<button class="${x.v > 0 ? 'on' : ''}${vez ? ' vez' : ''}"${x.v > 0 ? ` style="--k:${(.5 + .5 * Math.sqrt(x.v / mx)).toFixed(2)}"` : ''} data-sqc="${esc(r)}" aria-label="${esc(r)}"><s></s></button>`; }).join('')}`).join('')}</div>`;
}
const sqcDiz = (t) => `<p class="sqc-diz" aria-live="polite">${t}</p>`;
const sqcTempo = (n) => `${n} ${n === 1 ? 'mês' : 'meses'}`;

function basTelaSequencia() {
  const { ult, meses, ini, Q } = basSeqDados(), n = Q.atual, h = new Date(), faltam = new Date(h.getFullYear(), h.getMonth() + 1, 0).getDate() - h.getDate(), corrente = S.year === NOW_Y, mes = MES_LONGO[ult];
  const com = meses.filter((x) => x.v > 0).length, prox = BAS_SEQ_MARCOS.find((m) => m[0] > n), ant = [...BAS_SEQ_MARCOS].reverse().find((m) => m[0] <= n), espera = !Q.contaHoje && corrente;
  // o caminho: uma bolinha por mês, da última medalha até a próxima
  const de = prox ? (ant ? ant[0] : 0) : n - 12, tot = prox ? prox[0] - de : 12, alvo = prox || ant, minha = !prox || Q.maior >= alvo[0];
  const cam = `<div class="sqc-cam n${tot}" role="img" aria-label="${prox ? `${n - de} de ${tot} meses até a medalha ${esc(alvo[1])}` : 'Todas as medalhas conquistadas'}">${Array.from({ length: tot }, (_, k) => `<i class="${k < n - de ? 'on' : k === n - de && espera ? 'vez' : ''}" style="--i:${k};--y:${(-26 * (k / tot) ** 1.8).toFixed(1)}px"></i>`).join('')}${basBrasao(alvo[0], alvo[3], minha)}</div>`;
  const falta = prox ? prox[0] - n : 0, cap2 = prox ? `<b>${esc(prox[1])}</b> ${minha ? 'de novo ' : ''}em ${sqcTempo(falta)}` : 'Todas as medalhas são suas';
  const status = Q.contaHoje ? `${cap(mes)} já conta` : !corrente ? `Falta o aporte de ${mes}` : faltam ? `${faltam === 1 ? 'Falta 1 dia' : `Faltam ${faltam} dias`} para ${mes} contar` : `Hoje é o último dia de ${mes}`;
  const cab = n ? `<b class="sqc-n" data-sq-conta="${n}">${n}</b><span class="sqc-u">${n === 1 ? 'mês investindo' : 'meses seguidos'}</span><span class="sqc-st${Q.contaHoje ? ' ok' : ''}">${Q.contaHoje ? I.check : ''}${status}</span>`
    : `<b class="sqc-t">${Q.maior ? 'Comece uma nova sequência' : 'Acenda a sua primeira estrela'}</b><span class="sqc-u">${Q.maior ? `Seu recorde é de ${sqcTempo(Q.maior)}` : 'Vale qualquer valor'}</span>`;
  const topo = `<div class="sqc-h${n ? '' : ' zero'}" data-humor="${n ? (Q.contaHoje ? 'feliz' : 'espera') : 'dorme'}"><span class="sqc-cif">${bvCif('estrela', '#FFFFFF')}</span>${cab}${cam}<p class="sqc-c">${cap2}</p>${espera && temRecurso('aporte_simples') ? `<button class="sqc-bt" ${basIrInv()}>Investir agora</button>` : ''}</div>`;
  const ceu = basCeuDe(meses), todas = ceu.completas.concat(ceu.atual), vis = !ceu.atual.acesas && ceu.completas.length && !espera ? todas.length - 2 : todas.length - 1, A = todas[vis];
  const tiles = todas.map((c, k) => [c, k]).filter(([, k]) => k !== vis).reverse();
  const folha = `${basSecao('Medalhas', `<small class="bas-raio-t">${BAS_SEQ_MARCOS.filter((m) => Q.maior >= m[0]).length} de ${BAS_SEQ_MARCOS.length}</small>`, `<div class="card sqc-mds">${BAS_SEQ_MARCOS.map(([q, nm, , nv], k) => { const on = Q.maior >= q, f = on && basMarcoInfo(q);
      return on ? `<button class="on" ${basIr('conquista', { id: q })} style="--i:${k}">${basBrasao(q, nv, true)}<b>${esc(nm)}</b><small>${f ? basMesCurto(f.fim) : ''}</small></button>` : `<span style="--i:${k}">${basBrasao(q, nv, false)}<b>${esc(nm)}</b><small>${q} meses</small></span>`; }).join('')}</div>`)}
    ${basSecao('Seu céu', ceu.completas.length ? `<small class="bas-raio-t">${ceu.completas.length} ${ceu.completas.length === 1 ? 'completa' : 'completas'}</small>` : '', `<div class="sqc-ceu" data-sqc-g><button class="sqc-ceu-n" ${basIr('constelacao', { id: vis })}><b>${esc(A.c.n)}</b><small>${A.acesas} de ${A.c.e.length} estrelas</small>${I.chev}</button>${sqcCeu(A, espera, ult)}${sqcDiz('Toque numa estrela')}</div>
      ${tiles.length ? `<div class="sqc-tl">${tiles.map(([c, k]) => `<button ${basIr('constelacao', { id: k })}><span>${basCeuSvg(c, true)}</span><b>${esc(c.c.n)}</b><small>${c.acesas === c.c.e.length ? `${basMesCurto(c.meus[0])} a ${basMesCurto(c.meus[c.meus.length - 1])}` : `${c.acesas} de ${c.c.e.length}`}</small></button>`).join('')}</div>` : ''}`)}
    ${com ? basSecao('Seus meses', '', `<div class="card sqc-mc" data-sqc-g>${sqcFatos([['Recorde', sqcTempo(Q.maior)], ['Com aporte', `${com} de ${meses.length}`], ['Desde', basMesCurto(ini)]])}${sqcMeses(meses, ult)}${sqcDiz('Toque num mês')}</div>`) : ''}`;
  return basPgAzul('sqc', 'Sua sequência', topo, folha);
}

// uma constelação: o céu dela no topo e, na folha, o mês de cada estrela
function basTelaConstelacao(o) {
  const { meses, ult, Q } = basSeqDados(), ceu = basCeuDe(meses), todas = ceu.completas.concat(ceu.atual), k = +o.id, cs = todas[k]; if (!cs) return basSumiu();
  const ms = cs.meus, tot = ms.reduce((t, x) => t + x.v, 0), mx = Math.max(1, ...ms.map((x) => x.v)), espera = cs.acesas < cs.c.e.length && !Q.contaHoje && S.year === NOW_Y;
  const seta = (d, r, off) => (todas.length > 1 ? `<button class="bas-circ sqc-st2${d < 0 ? ' e' : ''}" data-act="bas-cs-ir" data-d="${d}" aria-label="${r}"${off ? ' disabled' : ''}>${I.chev}</button>` : '');
  const topo = `<div class="sqc-ch" data-sqc-g>${sqcCeu(cs, espera, ult)}${sqcDiz('Toque numa estrela')}<div class="sqc-cn">${seta(-1, 'Constelação anterior', !k)}<b>${esc(cs.c.n)}</b>${seta(1, 'Próxima constelação', k === todas.length - 1)}</div><p>${esc(cs.c.d)}</p></div>`;
  const folha = ms.length ? `<div class="card sqc-mc">${sqcFatos([['Estrelas', `${cs.acesas} de ${cs.c.e.length}`], ['Investido', brl0(tot)], ['Por mês', brl0(tot / ms.length)]])}</div>
    <div class="card sqc-ls"><ol>${ms.map((x) => `<li><span aria-hidden="true">${sqcImg('estrela', 28)}</span><b>${sqcMes(x)}</b><em>${brl0(x.v)}</em><i style="--w:${(x.v / mx * 100).toFixed(1)}%"></i></li>`).join('')}</ol></div>`
    : `<div class="card">${basVazio('O próximo aporte acende a primeira estrela daqui.', ['Investir agora', basIrInv()])}</div>`;
  return basPgAzul('sqc', 'Seu céu', topo, folha);
}

// o verso: o que foi preciso para chegar lá, em branco sobre o azul
function sqcVerso(q, info) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 720; const x = cv.getContext('2d'), f = getComputedStyle(document.body).fontFamily;
  const t = (s, px, peso, y, a = 1) => { x.font = `${peso} ${px}px ${f}`; const w = x.measureText(s).width; if (w > 560) x.font = `${peso} ${Math.floor(px * 560 / w)}px ${f}`; x.fillStyle = 'rgba(4,10,90,.45)'; x.fillText(s, 360, y + 4); x.fillStyle = `rgba(255,255,255,${a})`; x.fillText(s, 360, y); };
  x.textAlign = 'center'; t(String(q), 260, 800, 330); t('meses seguidos', 54, 650, 404);
  if (info) { t(`${basMesCurto(info.ini)} a ${basMesCurto(info.fim)}`, 46, 560, 500, .86); if (!oculto()) t(brl0(info.tot), 58, 720, 572); }
  return cv;
}
// conquista: a medalha de perto; arrastar gira, tocar vira para o verso
function basTelaConquista(o) {
  const q = +o.id, M = BAS_SEQ_MARCOS.find((x) => x[0] === q); if (!M) return basSumiu(); const nv = M[3], info = basMarcoInfo(q);
  const topo = `<div class="sqc-cq"><span class="sqc-cif espia">${bvCif('estrela', '#FFFFFF')}</span>
      <div class="bas-m3" data-q="${q}" data-nv="${nv}" role="button" tabindex="0" aria-label="Medalha ${esc(M[1])}. Toque para ver o verso; arraste para girar." style="--mc:${MED_COR[nv]}"><div class="bas-m3-r"><div class="fr">${sqcImg(nv, 280)}</div><div class="tr"></div></div></div>
      <b class="sqc-t">${esc(M[1])}</b><span class="sqc-u">${q} meses seguidos</span></div>`;
  return basPgAzul('sqc', 'Conquista', topo, `${info ? `<div class="card sqc-mc">${sqcFatos([['Conquistada', basMesCurto(info.fim)], ['Investido', brl0(info.tot)], ['Por mês', brl0(info.tot / q)]])}</div>` : ''}<button class="btn primary lg bas-cta" data-act="bas-cq-share" data-q="${q}">Compartilhar</button>`);
}
// gira a medalha: segue o dedo 1:1, ao soltar a mola leva à face mais próxima do ponto projetado pela velocidade; toque vira
function basMedalhaLigar() {
  const w = document.querySelector('.bas-m3'); if (!w || w.dataset.lig) return; w.dataset.lig = '1';
  const r = w.querySelector('.bas-m3-r'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, q = +w.dataset.q, verso = sqcVerso(q, basMarcoInfo(q)); w.querySelector('.tr').append(verso);
  let a = 0, t = 0, va = 0, alvo = 0, raf = 0, g = null, tq = 0, viva = null;
  const pinta = () => { if (!viva || !viva(-t, a)) r.style.transform = `rotateX(${t.toFixed(2)}deg) rotateY(${a.toFixed(2)}deg)`; };
  const mola = (agora) => { const dt = Math.min(0.032, (agora - (tq || agora)) / 1000) || 0.016; tq = agora;
    va += ((alvo - a) * 160 - va * 18) * dt; a += va * dt; t += -t * Math.min(1, dt * 9); pinta(); // mola com leve balanço (amortecimento ~0.7)
    if (w.isConnected && (Math.abs(alvo - a) > 0.08 || Math.abs(va) > 0.5 || Math.abs(t) > 0.08)) raf = requestAnimationFrame(mola); else { a = alvo; t = 0; pinta(); raf = 0; } };
  const ir = (novo, vel) => { alvo = novo; if (vel != null) va = vel; if (calmo) { a = alvo; t = 0; pinta(); return; } if (!raf) { tq = 0; raf = requestAnimationFrame(mola); } };
  const virar = () => { ir((Math.round(a / 180) + 1) * 180, 0); basSom('vira'); basVibra(8); };
  w.addEventListener('pointerdown', (e) => { cancelAnimationFrame(raf); raf = 0; w.setPointerCapture(e.pointerId); g = { x: e.clientX, y: e.clientY, a, t, h: [[e.clientX, e.timeStamp]], mov: false }; });
  w.addEventListener('pointermove', (e) => { if (!g) return; const dx = e.clientX - g.x; const dy = e.clientY - g.y; if (!g.mov && Math.hypot(dx, dy) > 8) g.mov = true; if (!g.mov) return;
    a = g.a + dx * 0.75; t = Math.max(-28, Math.min(28, g.t - dy * 0.3)); g.h.push([e.clientX, e.timeStamp]); if (g.h.length > 6) g.h.shift(); pinta(); });
  const fim = () => { if (!g) return; const p = g; g = null; if (!p.mov) { virar(); return; }
    const [x0, t0] = p.h[0]; const [x1, t1] = p.h[p.h.length - 1]; const vel = ((x1 - x0) / Math.max(16, t1 - t0)) * 1000 * 0.75; // graus por segundo
    ir(Math.round((a + (vel / 1000) * 0.995 / 0.005) / 180) * 180, vel); };
  w.addEventListener('pointerup', fim); w.addEventListener('pointercancel', fim);
  w.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); virar(); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); ir(alvo + (e.key === 'ArrowLeft' ? -30 : 30), 0); } });
  const entra = () => { if (!calmo && !g && !alvo) { a = -140; t = 10; pinta(); ir(0, 0); } }; // chega girando até a frente
  Med3D.monta(w, q, w.dataset.nv, verso).then((f) => { viva = f; if (f) entra(); }).catch(() => {}); // sem WebGL fica a imagem, que também vira
}
// liga a tela da sequência: o número conta, o Cifrão reage ao mês e tocar numa estrela ou num mês diz o que houve ali
function basSeqLigar() {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.sqc [data-sqc-g]').forEach((g) => { if (g.dataset.lig) return; g.dataset.lig = '1'; const L = [...g.querySelectorAll('[data-sqc]')];
    g.addEventListener('click', (e) => { const b = e.target.closest('[data-sqc]'); if (!b) return; L.forEach((x) => x.classList.toggle('sel', x === b)); g.querySelector('.sqc-diz').textContent = b.dataset.sqc; basSom('vidrinho', 0, { h: 1 - L.indexOf(b) / L.length }); }); });
  const h = document.querySelector('.sqc-h'); if (!h || h.dataset.lig) return; h.dataset.lig = '1'; const c = h.querySelector('.cifrao'), sq = h.querySelector('[data-sq-conta]');
  const ato = { feliz: 'estrela-brilha', dorme: 'sonolento' }[h.dataset.humor]; if (ato && !calmo) setTimeout(() => { if (c.isConnected && window.Cifrao) Cifrao.expressao(c, ato); }, 900);
  if (calmo || !sq || S.sqcContou) return; S.sqcContou = 1; const alvo = +sq.dataset.sqConta, t0 = performance.now(); // conta uma vez por visita
  const passo = (t) => { const k = Math.min(1, Math.max(0, t - t0) / 900); sq.textContent = Math.round(alvo * (1 - (1 - k) ** 3)); if (k < 1 && sq.isConnected) requestAnimationFrame(passo); }; requestAnimationFrame(passo);
}
// a conquista para compartilhar: papel do Cifrão, a medalha grande e nenhum valor em reais
async function basConquistaPng(q) {
  await papelPronto(); const M = BAS_SEQ_MARCOS.find((x) => x[0] === q) || [q, '', '', 'bronze'], info = basMarcoInfo(q), W = 1080, H = 1350, cv = papelTela(W, H), x = cv.getContext('2d'), im = new Image(); im.src = `assets/img/medalhas/${M[3]}.webp?v=1`; await im.decode().catch(() => null);
  papelFundo(x, W, H, W / 2, 560); papelLogo(x, W / 2 - 78, 84, 52, '#fff'); if (im.naturalWidth) { x.save(); x.shadowColor = 'rgba(2,4,40,.55)'; x.shadowBlur = 70; x.shadowOffsetY = 40; x.imageSmoothingQuality = 'high'; x.drawImage(im, W / 2 - 380, 190, 760, 760); x.restore(); }
  const t = (s, px, peso, y, cor) => { papelLetra(x, px, peso, -.02); x.textAlign = 'center'; x.fillStyle = cor; x.fillText(s, W / 2, y); };
  t(M[1], 96, 760, 1070, '#fff'); t(`${q} meses seguidos investindo`, 44, 560, 1142, 'rgba(255,255,255,.86)'); if (info) t(`${basMesCurto(info.ini)} a ${basMesCurto(info.fim)}`, 34, 540, 1262, 'rgba(255,255,255,.66)');
  return new Promise((ok) => cv.toBlob((b) => ok(b), 'image/png'));
}
