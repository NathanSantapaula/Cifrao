/* Tour de boas-vindas: na primeira entrada depois do cadastro (S.profile.tourPendente, marcado em finishOb), escurece a tela
   e destaca, um por vez, só o essencial: as abas principais, o período, o olho, os avisos e o perfil.
   Passo sem alvo visível (aba bloqueada no celular, dentro de "Mais") é pulado. Esc ou "Pular" encerram; não volta a aparecer. */
let TOUR = null;
const TOUR_PASSOS = [
  { t: 'Bem-vindo ao seu painel', d: 'Em menos de um minuto mostramos o essencial. Dá para pular quando quiser.' },
  { s: '[data-act="nav"][data-view="geral"]', t: 'Visão geral', d: 'O resumo do seu dinheiro: patrimônio, quanto sobrou no mês e seus objetivos.' },
  { s: '#side [data-area="dinheiro"], [data-act="nav"][data-view="despesas"]', t: 'Dinheiro', d: 'Aqui moram Entradas e Gastos: pare o mouse e escolha a página. Registre o que gasta e veja para onde foi o dinheiro. Também dá para importar o extrato do banco.' },
  { s: '[data-act="nav"][data-view="rendas"]', t: 'Entradas', d: 'Salário e o que mais entrar. A sobra entre entradas e gastos é o que dá para investir.' },
  { s: '#side [data-area="investir"], [data-act="nav"][data-view="inv"]', t: 'Investir', d: 'Investimentos, Proventos e Carteira ficam aqui. Quanto você aportou no mês e quanto ainda dá para investir.' },
  { s: '[data-act="nav"][data-view="cart"]', t: 'Carteira', d: 'Como seus investimentos estão divididos e o que aportar para equilibrar.' },
  { s: '.per-pill, .year-pill', t: 'Período', d: 'Escolha o ano e os meses. Os números da tela acompanham a escolha.' },
  { s: '.olho:not(.topo-av)', t: 'Esconder valores', d: 'Em público? Toque no olho e os valores em reais ficam ocultos.' },
  { s: '.topo-av', t: 'Avisos', d: 'Os lembretes do seu mês ficam aqui.' },
  { s: '.sa-fab', t: 'O Cifrão', d: 'Toque nele para perguntar o que quiser sobre o seu dinheiro.' },
  { s: '.topo-eu', t: 'Seu perfil', d: 'Objetivos, aparência, backup e o seu plano ficam aqui.' },
];
// primeiro elemento visível do seletor (no computador o menu lateral; no celular a barra de baixo)
function tourAlvo(s) { if (!s) return null; return [...document.querySelectorAll(s)].find((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; }) || null; }
function tourTalvez() {
  if (semPlano() || TOUR || (typeof AB !== 'undefined' && AB) || S.screen !== 'app' || !S.profile || !(S.profile.tourPendente || S.profile.bvPronto) || document.querySelector('dialog[open], .ofr-tela:not([data-sai]), .tst')) return; // a oferta vem antes dos pedidos e do tour
  if (modoBasico()) return bvTalvez(); // App: tela Tudo pronto e tour próprio (boas-vindas.js)
  S.profile.tourPendente = false; touch('profile'); // marcado já no início: não repete mesmo se fechar a aba no meio
  const passos = TOUR_PASSOS.filter((p) => !p.s || tourAlvo(p.s)); if (passos.length < 2) return;
  tourIniciar(passos, 'Começar');
}
// motor do passo a passo, também usado pelos guias do assistente (basico.js): passo com "ir" leva antes à tela certa,
// e a luz espera o alvo aparecer (até 2 s); sem alvo, o cartão fica no meio da tela
function tourIniciar(passos, fim) {
  if (TOUR) tourFim();
  const el = document.createElement('div'); el.className = 'tour'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tour-t');
  // o Cifrão vai em pé na beirada do cartão, olha para o que mostra e salta de um lugar para o outro; tocar no que está aceso também avança
  el.innerHTML = `<button class="tour-luz" type="button" tabindex="-1" aria-hidden="true" data-glass-skip></button><div class="tour-card" data-glass-skip><span class="tour-cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><div class="tour-pg" aria-hidden="true">${passos.map(() => '<i></i>').join('')}</div><small class="tour-n"></small><h3 id="tour-t"></h3><p></p><div class="tour-b"><button class="tour-pular" type="button">Pular</button><span></span><button class="tour-volta" type="button" aria-label="Voltar">${icn('voltar')}</button><button class="tour-ir" type="button"></button></div></div>`;
  document.body.appendChild(el); window.scrollTo(0, 0); if (typeof basSom === 'function') basSom('abre');
  const pos = () => tourPos(); const tecla = (e) => { if (e.key === 'Escape') { e.preventDefault(); tourFim(); } };
  TOUR = { el, passos, i: 0, pos, tecla, fim };
  el.querySelector('.tour-pular').addEventListener('click', tourFim);
  el.querySelector('.tour-volta').addEventListener('click', () => tourIr(TOUR.i - 1));
  const segue = () => { if (!TOUR) return; if (typeof basVibra === 'function') basVibra(8); if (TOUR.i < TOUR.passos.length - 1) return tourIr(TOUR.i + 1); if (typeof basSom === 'function') basSom('ok'); tourFim(); };
  el.querySelector('.tour-ir').addEventListener('click', segue); el.querySelector('.tour-luz').addEventListener('click', segue);
  addEventListener('resize', pos); addEventListener('scroll', pos, true); document.addEventListener('keydown', tecla, true);
  tourIr(0);
}
function tourIr(i) {
  const T = TOUR; if (!T) return; const volta = i < T.i; T.i = Math.max(0, Math.min(T.passos.length - 1, i)); const p = T.passos[T.i]; const q = (s) => T.el.querySelector(s);
  q('.tour-n').textContent = `${T.i + 1} de ${T.passos.length}`; q('h3').textContent = p.t; q('p').textContent = p.d;
  q('.tour-volta').hidden = T.i === 0; q('.tour-ir').textContent = T.i === T.passos.length - 1 ? T.fim : 'Próximo';
  T.el.querySelectorAll('.tour-pg i').forEach((x, k) => { x.className = k < T.i ? 'ok' : k === T.i ? 'on' : ''; }); T.el.classList.add('sem-alvo'); q('.tour-ir').focus({ preventScroll: true });
  { const c = q('.tour-cif .cifrao'), ult = T.i === T.passos.length - 1; if (window.Cifrao && c) Cifrao.expressao(c, ult ? 'festa' : ['wink', 'feliz', 'celebraInv', 'happy'][T.i % 4]); if (T.i && typeof basSom === 'function') basSom('vidrinho', 0, { h: .3 + T.i * .12 }); // ele pula junto
    if (T.i && !matchMedia('(prefers-reduced-motion: reduce)').matches) q('.tour-cif').animate([{ transform: 'none' }, { transform: 'translateY(-34px) rotate(-8deg) scale(1.04, 1.1)', offset: .42, easing: 'cubic-bezier(.4, 0, .7, .4)' }, { transform: 'scale(1.1, .84)', offset: .78 }, { transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.2, .8, .4, 1)' }); }
  // voltando, refaz o caminho até a tela deste passo
  const ir = p.ir || (volta && (T.passos.slice(0, T.i + 1).reverse().find((x) => x.ir) || {}).ir); if (ir) ir(); const t0 = performance.now();
  const achar = () => { if (TOUR !== T || T.passos[T.i] !== p) return; const a = tourAlvo(p.s); if (!a && p.s && performance.now() - t0 < 4000) { setTimeout(achar, 90); return; }
    if (a) a.scrollIntoView({ block: ir ? 'center' : 'nearest', behavior: 'instant' }); tourPos(); };
  setTimeout(achar, ir ? 120 : 0);
}
// luz no alvo (a sombra enorme escurece o resto) e o cartão ao lado: à direita do menu lateral, senão embaixo ou em cima
function tourPos() {
  const T = TOUR; if (!T) return; const luz = T.el.querySelector('.tour-luz'); const card = T.el.querySelector('.tour-card'); const a = tourAlvo(T.passos[T.i].s);
  T.el.classList.toggle('sem-alvo', !a); const W = innerWidth, H = innerHeight, cw = card.offsetWidth, ch = card.offsetHeight, m = 16, al = 74; // al: o Cifrão em pé em cima do cartão
  if (!a) { card.style.left = (W - cw) / 2 + 'px'; card.style.top = (H - ch) / 2 + 'px'; return; }
  const r = a.getBoundingClientRect(); const f = 6;
  Object.assign(luz.style, { left: r.left - f + 'px', top: r.top - f + 'px', width: r.width + f * 2 + 'px', height: r.height + f * 2 + 'px' });
  let x, y;
  if (r.right + 14 + cw <= W - m && r.left < W / 3) { x = r.right + 14; y = r.top + r.height / 2 - ch / 2; }
  else { x = r.left + r.width / 2 - cw / 2; const embaixo = r.bottom + 14 + al + ch <= H - m; y = embaixo ? r.bottom + 14 + al : r.top - 16 - ch; }
  card.style.setProperty('--olha', r.left + r.width / 2 < W / 2 ? -1 : 1);
  card.style.left = Math.max(m, Math.min(W - cw - m, x)) + 'px'; card.style.top = Math.max(m + al, Math.min(H - ch - m, y)) + 'px';
}
function tourFim() {
  const T = TOUR; if (!T) return; TOUR = null; removeEventListener('resize', T.pos); removeEventListener('scroll', T.pos, true); document.removeEventListener('keydown', T.tecla, true); T.el.remove(); trilhaSync(); // a jornada espera o tour acabar
}
