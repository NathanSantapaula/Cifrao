/* Seu Cifrão (Perfil > Seu Cifrão): o Cifrão num palco, a fileira das formas dentro dele e, embaixo, as peças da forma escolhida.
   O Cifrão tem quatro lugares (olhos, cabeça, pescoço e em volta), em abas; cada outra forma tem três peças só dela, sem abas.
   A escolha vai para S.profile.prefs.cif (as das formas em .formas) e daí para o html[data-cif-*] (cifAplicar, temas.js), que o mascote lê (cifrao.js, VESTE e PECA_FORMA em cifrao-3d.js):
   a peça aparece em todo lugar onde aquela forma aparece. Parte das peças se ganha usando o app (premios.js): a travada mostra o que falta e o Cifrão a experimenta por uns segundos.
   Miniaturas em assets/img/cif, geradas por scripts/itens-cifrao.js. */
'use strict';

const PC_LUGARES = [['olhos', 'Olhos'], ['chapeu', 'Cabeça'], ['gravata', 'Pescoço'], ['orbita', 'Em volta']];
// peças: [lugar, valor, nome, reação do Cifrão ao vestir]
const PC_ITENS = [
  ['olhos', '', 'Clássico', 'wink'], ['olhos', 'liso', 'Fosco', 'sim'], ['olhos', 'pilula', 'Sério', 'sim'], ['olhos', 'fofo', 'Corado', 'carinho'], ['olhos', 'cilios', 'Cílios', 'wink'], ['olhos', 'sobrancelha', 'Sobrancelhas', 'curioso'],
  ['chapeu', 'boina', 'Boina', 'proud'], ['chapeu', 'cartola', 'Cartola', 'proud'], ['chapeu', 'bone', 'Boné', 'danca'], ['chapeu', 'gorro', 'Gorro', 'carinho'], ['chapeu', 'capelo', 'Formatura', 'pulinhos'], ['chapeu', 'coroa', 'Coroa', 'milestone'],
  ['gravata', 'borboleta', 'Borboleta', 'estica'], ['gravata', 'gravata', 'Gravata', 'proud'], ['gravata', 'laco', 'Laço', 'carinho'], ['gravata', 'medalha', 'Medalha', 'milestone'],
  ['orbita', 'lua', 'Lua', 'uau'], ['orbita', 'estrelas', 'Estrelas', 'uau'], ['orbita', 'moedas', 'Moedas', 'pulinhos'], ['orbita', 'coracoes', 'Corações', 'carinho'],
];
// as formas: [id, nome, onde aparece no app]; e as peças de cada uma: [forma, id, nome, lugar, gesto dela ao vestir]. A primeira é livre; as outras estão em E.PREMIOS como 'forma-id'
const PC_FORMAS = [['cifrao', 'Cifrão', 'Está no app inteiro'], ['lampada', 'Lâmpada', 'Aparece no Cifrão Invest'], ['estrela', 'Estrela', 'Aparece na sua sequência'], ['moeda', 'Moeda', 'Aparece ao puxar para atualizar'], ['coracao', 'Coração', 'Aparece na saúde financeira'], ['balao', 'Balão', 'Aparece quando ele ouve você'], ['seta', 'Seta', 'Aparece quando você investe'], ['cadeado', 'Cadeado', 'Aparece ao esconder os valores'], ['mais', 'Mais', 'Aparece quando ele muda de forma']];
const PC_PECAS = [
  ['lampada', 'cupula', 'Cúpula', 'Cabeça', 'lampada-acende'], ['lampada', 'cordinha', 'Cordinha', 'Base', 'lampada-pisca'], ['lampada', 'mariposa', 'Mariposa', 'Em volta', 'lampada-acende'],
  ['estrela', 'touca', 'Touca de dormir', 'Cabeça', 'estrela-brilha'], ['estrela', 'cometa', 'Cometa', 'Em volta', 'estrela-roda'], ['estrela', 'anel', 'Anel de planeta', 'Em volta', 'estrela-brilha'],
  ['moeda', 'porquinho', 'Porquinho', 'Cabeça', 'moeda-quica'], ['moeda', 'louros', 'Louros', 'Em volta', 'moeda-reluz'], ['moeda', 'roseta', 'Roseta', 'Em volta', 'moeda-reluz'],
  ['coracao', 'curativo', 'Curativo', 'Rosto', 'coracao-danca'], ['coracao', 'asinhas', 'Asinhas', 'Costas', 'coracao-voa'], ['coracao', 'presente', 'Fita', 'Pescoço', 'coracao-danca'],
  ['balao', 'lapis', 'Lápis', 'Cabeça', 'balao-fala'], ['balao', 'fone', 'Fone', 'Cabeça', 'balao-canta'], ['balao', 'sino', 'Sininho', 'Cabeça', 'balao-flutua'],
  ['seta', 'cachecol', 'Cachecol', 'Pescoço', 'sobe'], ['seta', 'fogo', 'Foguinho', 'Base', 'seta-foguete'], ['seta', 'bandeira', 'Bandeira', 'Cabeça', 'sobe'],
  ['cadeado', 'chave', 'Chave', 'Alça', 'cad-chave'], ['cadeado', 'pingente', 'Pingente', 'Alça', 'cad-danca'], ['cadeado', 'corrente', 'Corrente', 'Corpo', 'cad-tranca'],
  ['mais', 'broto', 'Broto', 'Cabeça', 'mais-quica'], ['mais', 'meia', 'Meia listrada', 'Pé', 'mais-quica'], ['mais', 'helice', 'Hélice', 'Cabeça', 'soma'],
];
const pcForma = () => S.pcForma || 'cifrao', pcDaForma = (f) => PC_PECAS.filter((x) => x[0] === f).map((x) => [x[0], `${x[0]}-${x[1]}`, x[2], x[4], x[3]]); // no mesmo formato de PC_ITENS, com o lugar no fim
const pcLista = (f, k) => (f === 'cifrao' ? PC_ITENS.filter((x) => !k || x[0] === k) : pcDaForma(f)), pcUsa = (f, k) => { const o = cifOpcoes(); return f === 'cifrao' ? o[k] : (o.formas || {})[f] ? `${f}-${o.formas[f]}` : null; };
const pcTem = (f, P) => { const L = pcLista(f); return `<b>${L.filter((x) => !P[x[1]] || P[x[1]].ok).length}</b> de ${L.length}`; };
const pcImg = (v) => `assets/img/cif/${v || 'classico'}.webp`;
// estrelas de massinha (a do Nathan, sem rosto) soltas no palco: [esquerda %, alto %, tamanho px, segundos]. As pequenas ficam mais longe
const PC_CEU = [[7, 25, 30, 7], [82, 24, 26, 8.5], [14, 45, 18, 6], [84, 52, 36, 9], [70, 16, 15, 6.5], [8, 62, 24, 8]].map(([x, y, t, s], i) => `<img class="pc-est" src="assets/img/cif/estrelinha.webp" alt="" aria-hidden="true" width="${t}" height="${t}" style="left:${x}%;top:${y}%;--s:${s}s;--a:${(-i * 1.3).toFixed(1)}s;--o:${(.42 + t / 70).toFixed(2)}">`).join('');
const PC_CAD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="5" y="10" width="14" height="10.5" rx="3.4" fill="currentColor"/></svg>';

function pcGrade(k, P) {
  const f = pcForma(), usa = pcUsa(f, k), nov = S.profile.premNovos || [];
  return pcLista(f, k).map(([, v, nome, , lugar], i) => { const p = P[v], trava = p && !p.ok, on = usa === v;
    return `<button type="button" class="pc-it${trava ? ' trava' : ''}" style="--i:${i}" data-pc-iv="${v}" aria-pressed="${on}" aria-label="${esc(nome)}${trava ? `, bloqueado: ${esc(p.como)}` : ''}"><span class="pc-im"><img src="${pcImg(v)}" alt="" width="110" height="110" decoding="async">${trava ? `<i class="pc-cad">${PC_CAD}</i><i class="pc-bar" style="--p:${Math.round(p.pct * 100)}%"></i>` : nov.includes(v) ? '<em>Novo</em>' : ''}</span><b>${esc(nome)}</b>${lugar ? `<small>${esc(lugar)}</small>` : ''}</button>`; }).join('');
}
const pcTira = () => { const f = pcForma(), nov = S.profile.premNovos || []; return `<div class="pc-formas" role="tablist" aria-label="Qual forma">${PC_FORMAS.map(([id, n]) => `<button type="button" role="tab" data-pc-f="${id}" aria-label="${n}" aria-selected="${f === id}"><img src="${pcImg(`f-${id}`)}" alt="" width="48" height="48">${pcLista(id).some((x) => nov.includes(x[1])) ? '<i></i>' : ''}</button>`).join('')}</div>`; };
function pcProximo(P) {
  const L = pcLista(pcForma()), p = premPerto(P, L.map((x) => x[1]).filter(Boolean)); if (!p) return ''; const it = L.find((x) => x[1] === p.id);
  return `<button type="button" class="card pc-prox" data-pc-prox="${p.id}"><span class="pc-im"><img src="${pcImg(p.id)}" alt="" width="64" height="64"></span><span class="tx"><small>Mais perto de ganhar</small><b>${esc(it[2])}</b><span>${esc(p.como)}</span><i class="pc-bar" style="--p:${Math.round(p.pct * 100)}%"></i></span><em>${esc(premFalta(p))}</em></button>`;
}
function basTelaSeuCif() {
  const P = premTodos(), k = S.basPcLugar || (S.basPcLugar = 'olhos'), nov = S.profile.premNovos || [], f = pcForma(), F = PC_FORMAS.find((x) => x[0] === f);
  const hero = `<div class="pc-palco" data-pc-palco data-lugar="${k}" data-forma="${f}"><i class="pc-halo" aria-hidden="true"></i>${PC_CEU}<i class="pc-chao" aria-hidden="true"></i>
      <div class="pc-nome" data-pc-nome><b>${F[1]}</b><small>${F[2]}</small></div><span class="pc-cont" data-pc-cont>${pcTem(f, P)}</span>
      <button type="button" class="pc-cif" data-pc-toca aria-label="Tocar no Cifrão"><span class="cifrao" data-sem-aviso${f === 'cifrao' ? '' : ` data-forma="${f}"`}></span></button>
      <p class="pc-fala" data-pc-fala aria-live="polite" hidden></p>
    ${pcTira()}<div class="pc-abas" role="tablist" aria-label="Onde mexer">${PC_LUGARES.map(([id, n]) => `<button type="button" role="tab" data-pc-aba="${id}" aria-selected="${id === k}">${n}${PC_ITENS.some((x) => x[0] === id && nov.includes(x[1])) ? '<i></i>' : ''}</button>`).join('')}</div></div>`;
  return basCfPg('bas-pc', 'Seu Cifrão', 'Escolha uma peça e ele veste na hora.', hero, `<div class="pc-g" data-pc-g>${pcGrade(k, P)}</div><div data-pc-pr>${pcProximo(P)}</div>`);
}

function basSeuCifLigar() {
  const w = document.querySelector('.bas-pc'); if (!w || w.dataset.lig) return; w.dataset.lig = '1';
  const P = premTodos(), g = w.querySelector('[data-pc-g]'), fala = w.querySelector('[data-pc-fala]'), h = w.querySelector('.pc-cif .cifrao'), vib = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* sem vibração */ } };
  let prova = 0; const reage = (x) => { if (h && h.cifrao) h.cifrao.tocar(x); }, reler = () => window.Cifrao && Cifrao.reler && Cifrao.reler();
  const larga = () => { clearTimeout(prova); PC_LUGARES.forEach(([k]) => delete h.dataset[k]); delete h.dataset.pecas; fala.hidden = true; reler(); };
  const veste = (v) => {
    const f = pcForma(), it = pcLista(f, S.basPcLugar).find((x) => x[1] === v), [k, , , gesto] = it, p = P[v]; larga(); vib(8);
    if (p && !p.ok) { // travada: ele experimenta por um instante e a tela diz o que falta
      h.dataset[f === 'cifrao' ? k : 'pecas'] = v; reler(); reage(gesto); basSom('cadeado'); fala.innerHTML = `${PC_CAD}<span><b>${esc(p.como)}</b><small>${esc(premFalta(p))}</small></span>`; fala.hidden = false; prova = setTimeout(larga, 4200); return; }
    const o = S.profile.prefs.cif = cifOpcoes(), tira = k !== 'olhos' && pcUsa(f, k) === v; if (f === 'cifrao') o[k] = tira ? '' : v; else o.formas = { ...o.formas, [f]: tira ? '' : v.slice(f.length + 1) }; premVisto(v); touch('profile'); cifAplicar(); basSom('cor'); if (!tira) reage(gesto);
    g.querySelectorAll('[data-pc-iv]').forEach((b) => { b.setAttribute('aria-pressed', String(!tira && v === b.dataset.pcIv)); if (b.dataset.pcIv === v) { const n = b.querySelector('em'); if (n) n.remove(); } });
  };
  // trocar de forma: ele escorre de uma para a outra no palco, e as peças de baixo passam a ser as dela
  const tira = w.querySelector('.pc-formas'), centra = (suave) => { const b = tira.querySelector('[aria-selected="true"]'); tira.scrollTo({ left: b.offsetLeft - (tira.clientWidth - b.offsetWidth) / 2, behavior: suave && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' }); };
  const forma = (f) => { const de = pcForma(); if (f === de) return; if (de !== 'cifrao') { pcLista(de).forEach((x) => premVisto(x[1])); const n = tira.querySelector(`[data-pc-f="${de}"] i`); if (n) n.remove(); } /* já viu o que ganhou ali */ S.pcForma = f; larga(); vib(8); basSom('dente'); const F = PC_FORMAS.find((x) => x[0] === f), pal = w.querySelector('[data-pc-palco]'); pal.dataset.forma = f; w.querySelector('[data-pc-nome]').innerHTML = `<b>${F[1]}</b><small>${F[2]}</small>`; w.querySelector('[data-pc-cont]').innerHTML = pcTem(f, P);
    tira.querySelectorAll('[data-pc-f]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.pcF === f))); centra(true); g.innerHTML = pcGrade(S.basPcLugar, P); w.querySelector('[data-pc-pr]').innerHTML = pcProximo(P); if (window.Cifrao) Cifrao.forma(h, f, f !== 'cifrao'); };
  centra(false); let x0 = null, y0 = 0; const pal = w.querySelector('[data-pc-palco]'); // arrastar o palco para o lado passa para a forma vizinha
  pal.addEventListener('pointerdown', (e) => { x0 = e.target.closest('.pc-formas, .pc-abas') ? null : e.clientX; y0 = e.clientY; }); pal.addEventListener('pointercancel', () => { x0 = null; });
  pal.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(e.clientY - y0) * 1.5 || (h.cifrao && h.cifrao.mao)) return; const i = PC_FORMAS.findIndex((x) => x[0] === pcForma()) + (dx < 0 ? 1 : -1); if (PC_FORMAS[i]) forma(PC_FORMAS[i][0]); });
  const aba = (k) => { if (k === S.basPcLugar) return; S.basPcLugar = k; w.querySelector('[data-pc-palco]').dataset.lugar = k; larga(); basSom('dente'); w.querySelectorAll('[data-pc-aba]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.pcAba === k))); g.innerHTML = pcGrade(k, P); };
  w.addEventListener('click', (e) => { const a = e.target.closest('[data-pc-aba]'), fo = e.target.closest('[data-pc-f]'), i = e.target.closest('[data-pc-iv]'), pr = e.target.closest('[data-pc-prox]');
    if (fo) forma(fo.dataset.pcF); else if (a) aba(a.dataset.pcAba); else if (i) veste(i.dataset.pcIv); else if (pr) { if (pcForma() === 'cifrao') aba(PC_ITENS.find((x) => x[1] === pr.dataset.pcProx)[0]); veste(pr.dataset.pcProx); } });
}
