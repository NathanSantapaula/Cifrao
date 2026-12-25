/* Seu Cifrão (Perfil > Seu Cifrão): o Cifrão num palco e, embaixo, as peças por lugar: olhos, cabeça, pescoço e em volta.
   A escolha vai para S.profile.prefs.cif e daí para o html[data-cif-*] (cifAplicar, temas.js), que o mascote lê (cifrao.js e VESTE em cifrao-3d.js).
   Parte das peças se ganha usando o app (premios.js): a travada mostra o que falta e o Cifrão a experimenta por uns segundos.
   Miniaturas em assets/img/cif, geradas por scripts/itens-cifrao.js. A escolha de voz saiu a pedido do Nathan. */
'use strict';

const PC_LUGARES = [['olhos', 'Olhos'], ['chapeu', 'Cabeça'], ['gravata', 'Pescoço'], ['orbita', 'Em volta']];
// peças: [lugar, valor, nome, reação do Cifrão ao vestir]
const PC_ITENS = [
  ['olhos', '', 'Clássico', 'wink'], ['olhos', 'liso', 'Fosco', 'sim'], ['olhos', 'pilula', 'Sério', 'sim'], ['olhos', 'fofo', 'Corado', 'carinho'], ['olhos', 'sorriso', 'Sorriso', 'danca'], ['olhos', 'calmo', 'Tranquilo', 'pendulo'], ['olhos', 'cor', 'Colorido', 'uau'], ['olhos', 'brilho', 'Brilhante', 'uau'],
  ['chapeu', 'boina', 'Boina', 'proud'], ['chapeu', 'cartola', 'Cartola', 'proud'], ['chapeu', 'bone', 'Boné', 'danca'], ['chapeu', 'gorro', 'Gorro', 'carinho'], ['chapeu', 'capelo', 'Formatura', 'pulinhos'], ['chapeu', 'coroa', 'Coroa', 'milestone'],
  ['gravata', 'borboleta', 'Borboleta', 'estica'], ['gravata', 'gravata', 'Gravata', 'proud'], ['gravata', 'laco', 'Laço', 'carinho'], ['gravata', 'medalha', 'Medalha', 'milestone'],
  ['orbita', 'lua', 'Lua', 'uau'], ['orbita', 'estrelas', 'Estrelas', 'uau'], ['orbita', 'moedas', 'Moedas', 'pulinhos'], ['orbita', 'coracoes', 'Corações', 'carinho'],
];
const pcImg = (v) => `assets/img/cif/${v || 'classico'}.webp`;
// estrelas de massinha (a do Nathan, sem rosto) soltas no palco: [esquerda %, alto %, tamanho px, segundos]. As pequenas ficam mais longe
const PC_CEU = [[9, 13, 34, 7], [80, 27, 26, 8.5], [15, 47, 18, 6], [86, 55, 38, 9], [27, 8, 14, 7.5], [66, 9, 18, 6.5], [7, 68, 24, 8]].map(([x, y, t, s], i) => `<img class="pc-est" src="assets/img/cif/estrelinha.webp" alt="" aria-hidden="true" width="${t}" height="${t}" style="left:${x}%;top:${y}%;--s:${s}s;--a:${(-i * 1.3).toFixed(1)}s;--o:${(.42 + t / 70).toFixed(2)}">`).join('');
const PC_CAD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="5" y="10" width="14" height="10.5" rx="3.4" fill="currentColor"/></svg>';

function pcGrade(k, P) {
  const o = cifOpcoes(), nov = S.profile.premNovos || [];
  return PC_ITENS.filter((x) => x[0] === k).map(([, v, nome], i) => { const p = P[v], trava = p && !p.ok, on = o[k] === v;
    return `<button type="button" class="pc-it${trava ? ' trava' : ''}" style="--i:${i}" data-pc-iv="${v}" aria-pressed="${on}" aria-label="${esc(nome)}${trava ? `, bloqueado: ${esc(p.como)}` : ''}"><span class="pc-im"><img src="${pcImg(v)}" alt="" width="110" height="110" decoding="async">${trava ? `<i class="pc-cad">${PC_CAD}</i><i class="pc-bar" style="--p:${Math.round(p.pct * 100)}%"></i>` : nov.includes(v) ? '<em>Novo</em>' : ''}</span><b>${esc(nome)}</b></button>`; }).join('');
}
function pcProximo(P) {
  const p = premPerto(P, PC_ITENS.map((x) => x[1]).filter(Boolean)); if (!p) return ''; const it = PC_ITENS.find((x) => x[1] === p.id);
  return `<button type="button" class="card pc-prox" data-pc-prox="${p.id}"><span class="pc-im"><img src="${pcImg(p.id)}" alt="" width="64" height="64"></span><span class="tx"><small>Mais perto de ganhar</small><b>${esc(it[2])}</b><span>${esc(p.como)}</span><i class="pc-bar" style="--p:${Math.round(p.pct * 100)}%"></i></span><em>${esc(premFalta(p))}</em></button>`;
}
function basTelaSeuCif() {
  const P = premTodos(), k = S.basPcLugar || (S.basPcLugar = 'olhos'), nov = S.profile.premNovos || [], tenho = PC_ITENS.filter((x) => !P[x[1]] || P[x[1]].ok).length;
  const hero = `<div class="pc-palco" data-pc-palco data-lugar="${k}"><i class="pc-halo" aria-hidden="true"></i>${PC_CEU}<i class="pc-chao" aria-hidden="true"></i>
      <span class="pc-cont" aria-label="${tenho} de ${PC_ITENS.length} peças"><b>${tenho}</b> de ${PC_ITENS.length}</span>
      <button type="button" class="pc-cif" data-pc-toca aria-label="Tocar no Cifrão"><span class="cifrao" data-sem-aviso></span></button>
      <p class="pc-fala" data-pc-fala aria-live="polite" hidden></p>
    <div class="pc-abas" role="tablist" aria-label="Onde mexer">${PC_LUGARES.map(([id, n]) => `<button type="button" role="tab" data-pc-aba="${id}" aria-selected="${id === k}">${n}${PC_ITENS.some((x) => x[0] === id && nov.includes(x[1])) ? '<i></i>' : ''}</button>`).join('')}</div></div>`;
  return basCfPg('bas-pc', 'Seu Cifrão', 'Escolha uma peça e ele veste na hora.', hero, `<div class="pc-g" data-pc-g>${pcGrade(k, P)}</div><div data-pc-pr>${pcProximo(P)}</div>`);
}

function basSeuCifLigar() {
  const w = document.querySelector('.bas-pc'); if (!w || w.dataset.lig) return; w.dataset.lig = '1';
  const P = premTodos(), g = w.querySelector('[data-pc-g]'), fala = w.querySelector('[data-pc-fala]'), h = w.querySelector('.pc-cif .cifrao'), vib = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* sem vibração */ } };
  let prova = 0; const reage = (x) => { if (h && h.cifrao) h.cifrao.tocar(x); }, reler = () => window.Cifrao && Cifrao.reler && Cifrao.reler();
  const larga = () => { clearTimeout(prova); PC_LUGARES.forEach(([k]) => delete h.dataset[k]); fala.hidden = true; reler(); };
  const veste = (v) => {
    const it = PC_ITENS.find((x) => x[0] === S.basPcLugar && x[1] === v), [k, , , gesto] = it, p = P[v]; larga(); vib(8);
    if (p && !p.ok) { // travada: ele experimenta por um instante e a tela diz o que falta
      h.dataset[k] = v; reler(); reage(gesto); basSom('cadeado'); fala.innerHTML = `${PC_CAD}<span><b>${esc(p.como)}</b><small>${esc(premFalta(p))}</small></span>`; fala.hidden = false; prova = setTimeout(larga, 4200); return; }
    const o = S.profile.prefs.cif = cifOpcoes(); o[k] = k !== 'olhos' && o[k] === v ? '' : v; premVisto(v); touch('profile'); cifAplicar(); basSom('cor'); if (o[k] === v) reage(gesto);
    g.querySelectorAll('[data-pc-iv]').forEach((b) => { b.setAttribute('aria-pressed', String(o[k] === b.dataset.pcIv)); if (b.dataset.pcIv === v) { const n = b.querySelector('em'); if (n) n.remove(); } });
  };
  const aba = (k) => { if (k === S.basPcLugar) return; S.basPcLugar = k; w.querySelector('[data-pc-palco]').dataset.lugar = k; larga(); basSom('dente'); w.querySelectorAll('[data-pc-aba]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.pcAba === k))); g.innerHTML = pcGrade(k, P); };
  w.addEventListener('click', (e) => { const a = e.target.closest('[data-pc-aba]'), i = e.target.closest('[data-pc-iv]'), pr = e.target.closest('[data-pc-prox]');
    if (a) aba(a.dataset.pcAba); else if (i) veste(i.dataset.pcIv); else if (pr) { aba(PC_ITENS.find((x) => x[1] === pr.dataset.pcProx)[0]); veste(pr.dataset.pcProx); } });
}
