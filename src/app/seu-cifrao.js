/* Seu Cifrão (Ajustes > Seu Cifrão): escolher a personalidade num carrossel arrastável e vestir o Cifrão.
   Personalidade = a voz do app e do chat (prefs.voz, temas.js) + o jeito do mascote (PERSO em cifrao.js).
   Gravata (só na forma estática), olhos, formato e luz valem para qualquer personalidade (prefs.cif) e vão para o html[data-cif-*] (cifAplicar, temas.js).
   Tudo salva na hora, sem botão de salvar: o Cifrão do palco reage a cada escolha. */
'use strict';

const PC_ORDEM = ['consultivo', 'direto', 'acolhedor', 'parceiro'];
const PC_COR = { consultivo: '#4F6BFF', direto: '#6B7A90', acolhedor: '#B98BFF', parceiro: '#FF8A4C' };
const PC_GESTO = { consultivo: 'wink', direto: 'sim', acolhedor: 'carinho', parceiro: 'danca' };
const pcSvg = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
// grupos de itens: [chave, valor, nome, ícone, reação do Cifrão]
const PC_GRUPOS = [
  ['Acessórios', '', [
    ['gravata', 'borboleta', 'Gravata', pcSvg('<path d="M22 24 9 17q-3-1-3 2v10q0 3 3 2l13-7ZM26 24l13-7q3-1 3 2v10q0 3-3 2l-13-7Z" fill="#14151D"/><rect x="20.5" y="20.5" width="7" height="7" rx="2.2" fill="#14151D"/>'), 'estica'],
  ]],
  ['Olhos', '', [
    ['olhos', 'reflexo', 'Com brilho', pcSvg('<ellipse cx="17" cy="24" rx="5.5" ry="9" fill="#141626"/><ellipse cx="31" cy="24" rx="5.5" ry="9" fill="#141626"/><ellipse cx="15.6" cy="20" rx="1.7" ry="2.2" fill="#fff"/><ellipse cx="29.6" cy="20" rx="1.7" ry="2.2" fill="#fff"/>'), 'brilha'],
    ['olhos', 'liso', 'Sem brilho', pcSvg('<ellipse cx="17" cy="24" rx="5.5" ry="9" fill="#141626"/><ellipse cx="31" cy="24" rx="5.5" ry="9" fill="#141626"/>'), 'wink'],
  ]],
  ['Luz', '', [
    ['volume', '', 'Com luz', pcSvg('<defs><radialGradient id="pcv" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#C9C3FF"/><stop offset="1" stop-color="#6E8BFF"/></radialGradient></defs><circle cx="24" cy="24" r="15" fill="url(#pcv)"/>'), 'brilha'],
    ['volume', 'sem', 'Sem luz', pcSvg('<circle cx="24" cy="24" r="15" fill="#8A93AD"/>'), 'focus'],
  ]],
];

function basTelaSeuCif() {
  const v0 = tomAtual(), o = cifOpcoes();
  const cards = PC_ORDEM.map((v) => `<button type="button" class="bas-pc-card${v === v0 ? ' on' : ''}" data-pc-v="${v}" aria-label="${esc(VOZES[v].nome)}"><span class="cifrao" data-perso="${v}"></span></button>`).join('');
  const ativo = (k, v) => o[k] === v;
  // escolha de duas opções vira uma linha com chave de duas posições; o resto, peças em grade
  const linhas = PC_GRUPOS.filter((g) => g[2].length === 2).map(([tit, , itens]) => `<div class="bas-pc-lin"><span>${tit}</span><div class="bas-pc-seg">${itens.map(([k, v, nome]) => `<button type="button" data-pc-k="${k}" data-pc-iv="${v}" aria-pressed="${ativo(k, v)}">${nome.replace(/^Com |^Sem /, (m) => m)}</button>`).join('')}</div></div>`).join('');
  const grupos = PC_GRUPOS.filter((g) => g[2].length !== 2).map(([tit, dica, itens]) => `<section class="bas-pc-g"><h3>${tit}</h3>${dica ? `<p>${dica}</p>` : ''}
    <div class="bas-pc-itens n${itens.length}">${itens.map(([k, v, nome, icone]) => `<button type="button" class="bas-pc-it" data-pc-k="${k}" data-pc-iv="${v}" aria-pressed="${ativo(k, v)}"><span class="bas-pc-ic">${icone}</span><span>${nome}</span><i aria-hidden="true"></i></button>`).join('')}</div></section>`).join('');
  // formato: só a silhueta de cada forma (modular = o Cifrão de sempre; estática = o desenho original)
  const formato = `<section class="bas-pc-g"><h3>Formato</h3><div class="bas-pc-formas">${[['massinha', 'Forma modular'], ['original', 'Forma estática']].map(([v, n]) => `<button type="button" class="bas-pc-forma" data-pc-k="estilo" data-pc-iv="${v}" aria-pressed="${o.estilo === v}"><svg class="bas-pc-sil" viewBox="0 0 1000 1000" aria-hidden="true"><path d="${window.Cifrao ? Cifrao.silhueta(v === 'original' ? 'classico' : 'cifrao') : ''}"/></svg><b>${n}</b><i aria-hidden="true"></i></button>`).join('')}</div></section>`;
  return `<div class="bas-pc" style="--pc:${PC_COR[v0]}"><span class="bas-pc-fundo" aria-hidden="true"></span>
    <header class="bas-pc-h"><button class="bas-circ" data-act="bas-voltar" aria-label="Fechar">${I.x}</button><b>Seu Cifrão</b><button class="bas-circ bas-pc-ok" data-act="bas-voltar" aria-label="Pronto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></header>
    <div class="bas-pc-trilho" data-pc-trilho role="listbox" aria-label="Personalidade do Cifrão">${cards}</div>
    <p class="bas-pc-fala" data-pc-fala aria-live="polite">${esc(VOZES[v0].fala)}</p>
    <div class="bas-pc-dots" role="tablist">${PC_ORDEM.map((v) => `<button type="button" data-pc-dot="${v}" aria-label="${esc(VOZES[v].nome)}" aria-selected="${v === v0}"></button>`).join('')}</div>
    <div class="bas-pc-info" data-pc-info>${basPcInfo(v0)}</div>
    <div class="bas-pc-loja">${grupos}${formato}<section class="bas-pc-g bas-pc-lins">${linhas}</section></div></div>`;
}
const basPcInfo = (v) => `<h2>${esc(VOZES[v].nome)}</h2><div class="bas-pc-tags">${VOZES[v].tags.map(([e, t]) => `<span><em aria-hidden="true">${e}</em>${esc(t)}</span>`).join('')}</div><p>${esc(VOZES[v].sobre)}</p>`;

// acessório (a gravata) só existe na forma estática: na modular a seção some
const pcCartola = (w, op) => { const g = w.querySelector('[data-pc-k="gravata"]'); const sec = g && g.closest('.bas-pc-g'); if (sec) sec.hidden = op.estilo !== 'original'; };
function basSeuCifLigar() {
  const w = document.querySelector('.bas-pc'); if (!w || w.dataset.lig) return; w.dataset.lig = '1';
  const tr = w.querySelector('[data-pc-trilho]'), cards = [...tr.children], fala = w.querySelector('[data-pc-fala]'), info = w.querySelector('[data-pc-info]');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vib = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* sem vibração */ } };
  let atual = tomAtual(), parado = 0, digita = 0;
  const centro = () => tr.scrollLeft + tr.clientWidth / 2;
  const mais = () => cards.reduce((m, c) => (Math.abs(c.offsetLeft + c.offsetWidth / 2 - centro()) < Math.abs(m.offsetLeft + m.offsetWidth / 2 - centro()) ? c : m), cards[0]);
  // os vizinhos encolhem, desbotam e desfocam conforme se afastam do centro
  const pinta = () => cards.forEach((c) => { const d = Math.min(1, Math.abs(c.offsetLeft + c.offsetWidth / 2 - centro()) / c.offsetWidth);
    c.style.transform = `scale(${1 - .32 * d})`; c.style.opacity = String(1 - .55 * d); c.style.filter = d > .05 ? `blur(${(d * 5).toFixed(1)}px)` : ''; });
  const vaiPara = (c, suave) => tr.scrollTo({ left: c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2, behavior: suave && !calmo ? 'smooth' : 'auto' });
  const falar = (txt) => { clearInterval(digita); if (calmo) { fala.textContent = txt; return; } let i = 0; fala.textContent = ''; fala.classList.remove('pula'); void fala.offsetWidth; fala.classList.add('pula');
    digita = setInterval(() => { fala.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(digita); }, 18); };
  const reage = (g) => { const h = w.querySelector(`.bas-pc-card[data-pc-v="${atual}"] .cifrao`); if (h && h.cifrao) h.cifrao.tocar(g); };
  const escolhe = (v) => {
    if (v === atual) return; atual = v; vib(8);
    S.profile.prefs.voz = v; touch('profile'); cifAplicar();
    w.style.setProperty('--pc', PC_COR[v]);
    cards.forEach((c) => c.classList.toggle('on', c.dataset.pcV === v));
    w.querySelectorAll('[data-pc-dot]').forEach((d) => d.setAttribute('aria-selected', String(d.dataset.pcDot === v)));
    info.classList.remove('troca'); void info.offsetWidth; info.innerHTML = basPcInfo(v); info.classList.add('troca');
    falar(VOZES[v].fala); setTimeout(() => reage(PC_GESTO[v]), 160);
  };
  tr.addEventListener('scroll', () => { requestAnimationFrame(pinta); clearTimeout(parado); parado = setTimeout(() => escolhe(mais().dataset.pcV), 110); }, { passive: true });
  cards.forEach((c) => c.addEventListener('click', () => { if (c.dataset.pcV === atual) reage(PC_GESTO[atual]); else vaiPara(c, true); }));
  w.querySelectorAll('[data-pc-dot]').forEach((d) => d.addEventListener('click', () => vaiPara(cards.find((c) => c.dataset.pcV === d.dataset.pcDot), true)));
  w.querySelectorAll('[data-pc-k]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.pcK, v = b.dataset.pcIv, o = S.profile.prefs.cif = Object.assign({}, S.profile.prefs.cif || {});
    // a gravata liga e desliga no toque; olhos, formato e sombra são escolha única
    if (k === 'gravata') o[k] = o[k] === v ? '' : v; else o[k] = v;
    touch('profile'); cifAplicar(); vib(6);
    const op = cifOpcoes(); pcCartola(w, op); w.querySelectorAll('[data-pc-k]').forEach((x) => x.setAttribute('aria-pressed', String(op[x.dataset.pcK] === x.dataset.pcIv)));
    const it = PC_GRUPOS.flatMap((g) => g[2]).find((x) => x[0] === k && x[1] === v); if (b.getAttribute('aria-pressed') === 'true') reage(it ? it[4] : 'gelatina');
  }));
  pcCartola(w, cifOpcoes());
  requestAnimationFrame(() => { vaiPara(cards.find((c) => c.dataset.pcV === atual) || cards[0]); pinta(); });
}
