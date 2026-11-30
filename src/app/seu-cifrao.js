/* Seu Cifrão (Configurações > Seu Cifrão): escolher a personalidade num carrossel arrastável e pôr acessórios.
   Personalidade = a voz do app e do chat (prefs.voz, temas.js) + o rosto do mascote (PERSO em cifrao.js: olhos e bochecha).
   Acessórios (um na cabeça e um no pescoço) valem para qualquer personalidade (prefs.cif) e vão para o html[data-cif-*] (cifAplicar, temas.js).
   Tudo salva na hora: o Cifrão do palco reage a cada escolha. Página no padrão dos Ajustes (topo azul e folha). */
'use strict';

const PC_ORDEM = ['consultivo', 'direto', 'acolhedor', 'parceiro'];
const PC_GESTO = { consultivo: 'wink', direto: 'sim', acolhedor: 'carinho', parceiro: 'danca' };
const pcSvg = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
// acessórios: [chave (o lugar), valor, nome, ícone, reação do Cifrão]; um por lugar
const PC_ITENS = [
  ['chapeu', 'boina', 'Boina', pcSvg('<path d="M9 28C8 20 15 15 25 15c10 0 16 4 16 10 0 3-2 4-5 4H13c-2 0-4-.5-4-1Z" fill="#A42B44"/><path d="M12 22q6-4 14-4" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/><path d="M25 15q-.5-3 1.6-4.6" fill="none" stroke="#7C1C33" stroke-width="2.2" stroke-linecap="round"/>'), 'proud'],
  ['chapeu', 'cartola', 'Cartola', pcSvg('<ellipse cx="24" cy="35" rx="17" ry="3.6" fill="#14151D"/><path d="M14 35V12q0-2 2-2h16q2 0 2 2v23Z" fill="#1C1E29"/><path d="M14 27h20v4H14Z" fill="#3B5BFF"/>'), 'proud'],
  ['chapeu', 'coroa', 'Coroa', pcSvg('<path d="M9 34 7 15l9 7 8-11 8 11 9-7-2 19Z" fill="#F2B705" stroke="#C98A00" stroke-width="1.6" stroke-linejoin="round"/><circle cx="24" cy="28" r="2.4" fill="#3B5BFF"/><circle cx="16" cy="29" r="1.7" fill="#E5485F"/><circle cx="32" cy="29" r="1.7" fill="#22B573"/>'), 'brilha'],
  ['gravata', 'borboleta', 'Borboleta', pcSvg('<path d="M22 24 9 17q-3-1-3 2v10q0 3 3 2l13-7ZM26 24l13-7q3-1 3 2v10q0 3-3 2l-13-7Z" fill="#23263A"/><rect x="20.5" y="20.5" width="7" height="7" rx="2.2" fill="#23263A"/>'), 'estica'],
  ['gravata', 'gravata', 'Gravata', pcSvg('<path d="M19 6h10l-2 6h-6Z" fill="#1F2231"/><path d="M21 12h6l4 22-7 8-7-8Z" fill="#2B2F45"/><path d="M19.5 22 28 18M19 30l10-4" stroke="#3B5BFF" stroke-width="2"/>'), 'proud'],
  ['gravata', 'medalha', 'Medalha', pcSvg('<path d="M12 6q4 16 12 17 8-1 12-17" fill="none" stroke="#C8962A" stroke-width="2"/><circle cx="24" cy="31" r="10" fill="#F2B705" stroke="#C98A00" stroke-width="2"/><path d="M24 25v12M27 28q-3-2-5 0t2 3q4 1 2 3t-5 0" fill="none" stroke="#A86F00" stroke-width="1.6" stroke-linecap="round"/>'), 'milestone'],
];

function basTelaSeuCif() {
  const v0 = tomAtual(), o = cifOpcoes();
  // palco: halo de luz que respira, raios girando devagar e partículas subindo atrás do Cifrão do centro
  const luz = `<div class="bas-pc-luz" aria-hidden="true"><i class="halo"></i><i class="raios"></i><span>${Array.from({ length: 14 }, (_, k) => `<b style="--x:${(k * 41) % 100}%;--d:${6 + (k * 7) % 6}s;--k:${-((k * 5) % 9)}s;--s:${2 + (k % 3)}px"></b>`).join('')}</span></div>`;
  const hero = `<div class="bas-pc-palco">${luz}<div class="bas-pc-trilho" data-pc-trilho role="listbox" aria-label="Personalidade do Cifrão">${PC_ORDEM.map((v) => `<button type="button" class="bas-pc-card${v === v0 ? ' on' : ''}" data-pc-v="${v}" aria-label="${esc(VOZES[v].nome)}"><span class="cifrao" data-perso="${v}"></span></button>`).join('')}</div></div>
    <p class="bas-pc-fala" data-pc-fala aria-live="polite">${esc(VOZES[v0].fala)}</p>
    <div class="bas-pc-dots">${PC_ORDEM.map((v) => `<button type="button" data-pc-dot="${v}" aria-label="${esc(VOZES[v].nome)}" aria-selected="${v === v0}"></button>`).join('')}</div>`;
  const lugar = (k, tit) => `${basCfH(tit)}<div class="bas-pc-itens">${PC_ITENS.filter((x) => x[0] === k).map(([, v, nome, icone]) => `<button type="button" class="card bas-pc-it" data-pc-k="${k}" data-pc-iv="${v}" aria-pressed="${o[k] === v}"><span class="bas-pc-ic">${icone}</span><span>${nome}</span><i aria-hidden="true"></i></button>`).join('')}</div>`;
  const folha = `<div class="card bas-pc-info" data-pc-info>${basPcInfo(v0)}</div>${lugar('chapeu', 'Cabeça')}${lugar('gravata', 'Pescoço')}`;
  return basCfPg('bas-pc', 'Seu Cifrão', 'Arraste para escolher quem conversa com você.', hero, folha);
}
const basPcInfo = (v) => `<h2>${esc(VOZES[v].nome)}</h2><p>${esc(VOZES[v].sobre)}</p><div class="bas-pc-tags">${VOZES[v].tags.map(([e, t]) => `<span><em aria-hidden="true">${e}</em>${esc(t)}</span>`).join('')}</div>`;

function basSeuCifLigar() {
  const w = document.querySelector('.bas-pc'); if (!w || w.dataset.lig) return; w.dataset.lig = '1';
  const tr = w.querySelector('[data-pc-trilho]'), cards = [...tr.children], fala = w.querySelector('[data-pc-fala]'), info = w.querySelector('[data-pc-info]');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vib = (n) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* sem vibração */ } };
  let atual = tomAtual(), parado = 0, digita = 0; w.dataset.pc = atual;
  const centro = () => tr.scrollLeft + tr.clientWidth / 2;
  const dist = (c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - centro());
  const mais = () => cards.reduce((m, c) => (dist(c) < dist(m) ? c : m), cards[0]);
  // os vizinhos encolhem, desbotam e desfocam conforme se afastam do centro
  const pinta = () => cards.forEach((c) => { const d = Math.min(1, dist(c) / c.offsetWidth);
    c.style.transform = `scale(${1 - .3 * d})`; c.style.opacity = String(1 - .5 * d); c.style.filter = d > .05 ? `blur(${(d * 4).toFixed(1)}px)` : ''; });
  const vaiPara = (c, suave) => tr.scrollTo({ left: c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2, behavior: suave && !calmo ? 'smooth' : 'auto' });
  const falar = (txt) => { clearInterval(digita); if (calmo) { fala.textContent = txt; return; } let i = 0; fala.textContent = ''; fala.classList.remove('pula'); void fala.offsetWidth; fala.classList.add('pula');
    digita = setInterval(() => { fala.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(digita); }, 18); };
  const reage = (g) => { const h = w.querySelector(`.bas-pc-card[data-pc-v="${atual}"] .cifrao`); if (h && h.cifrao) h.cifrao.tocar(g); };
  const escolhe = (v) => {
    if (v === atual) return; atual = v; vib(8); w.dataset.pc = v;
    S.profile.prefs.voz = v; touch('profile'); cifAplicar();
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
    o[k] = o[k] === v ? '' : v; // cada acessório liga e desliga no toque
    touch('profile'); cifAplicar(); vib(6);
    w.querySelectorAll(`[data-pc-k="${k}"]`).forEach((x) => x.setAttribute('aria-pressed', String(o[k] === x.dataset.pcIv))); // uma peça por lugar
    if (o[k] === v) reage(PC_ITENS.find((x) => x[0] === k && x[1] === v)[4]);
  }));
  requestAnimationFrame(() => { vaiPara(cards.find((c) => c.dataset.pcV === atual) || cards[0]); pinta(); });
}
