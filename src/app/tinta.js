/* O convite de personalizar (31/12/2026, pedido do Nathan; referência: o convite do WhatsApp Plus): quem não tem o recurso `personalizar` (Investidor
   para cima) e toca em algo que muda o visual (Seu Cifrão, barra, cor do topo, ícone, cartão, ordem da tela) vê esta folha no lugar. A estrela
   de verdade do app, em 3D, gira e a cada volta aparece noutra cor, sempre com os olhos brancos; o botão acompanha. O dedo gira também.
   tntTrava(k) é a porta: devolve true quando barrou. Claro, escuro e Acessibilidade seguem livres para todos: não são enfeite.
   O que a pessoa já tinha escolhido continua valendo; só não dá para mudar.
   Recusados: tudo o que era pintura (rolo, paleta, tinta escorrendo, tintas no corpo dele) e o Cifrão nesta cena: é só a estrela. */
'use strict';
const TNT_TELAS = { 'config-cif': 'cif', 'config-barra': 'barra', 'config-cor': 'cor', 'cartao-estilo': 'cartao' };
// cada volta: [corpo, cor do botão, letra do botão]. Os olhos são sempre brancos (pedido do Nathan, também na amarela)
const TNT_CORES = { azul: ['#2F55FF', '#1428f5', '#fff'], amarelo: ['#FFB81C', '#FFC02E', '#000'], verde: ['#14B374', '#0B7F4C', '#fff'], pink: ['#F0378F', '#C2126A', '#fff'], laranja: ['#FF7A2E', '#FF8A3D', '#000'], roxo: ['#8B4DFF', '#6A2BE0', '#fff'], agua: ['#0FAEE0', '#0A6E9C', '#fff'], vermelho: ['#EE3B46', '#B5121F', '#fff'] };
const TNT_TOPO = { oceano: 'agua', agua: 'verde', coral: 'laranja', tema: 'azul' }; // começa pela cor mais perto da que a pessoa usa
const tntGanhou = () => Object.keys(S.profile.premios || {}).filter((id) => !PREM_WIDGET[id]).length;
const TNT_TX = { cif: () => { const n = tntGanhou(); return ['Vista o seu Cifrão', n > 1 ? `Você já ganhou ${n} peças. Falta só poder usar.` : 'Chapéus, olhos e peças para cada forma dele.']; }, cor: () => ['O app na sua cor', 'Cada tela na cor que você escolher.'],
  barra: () => ['A barra do seu jeito', 'As abas que você mais usa, na ordem que quiser.'], icone: () => ['O ícone é com você', 'Azul, preto ou branco, na tela do seu celular.'],
  cartao: () => ['Cartões com a sua cara', 'Material, cor, relevo e o seu nome gravado.'], tela: () => ['Monte a sua tela', 'Os blocos que importam para você, no tamanho e na ordem que quiser.'] };
function tntTrava(k) { if (!k || !S.profile || temRecurso('personalizar')) return false; tntAbre(k); return true; }

function tntAbre(k) {
  if (document.querySelector('.tnt')) return; document.querySelector('.bas-gp')?.remove(); const [tit, sub] = TNT_TX[k](), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, livre = tgPode(), n = nomePlano('investidor'), tp = basCf().topo;
  const w = document.createElement('div'); w.className = 'bas-gp tnt'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'tnt-t'); funil('convite');
  const bic = `<span class="cifrao" data-sem-aviso data-frente data-olhos="liso" data-forma="estrela" style="--cif-eyes:#fff"></span>`;
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar"></button><div class="bas-gp-f" data-glass-skip>
    <div class="tnt-c" aria-hidden="true" data-sem-puxar><i class="tnt-s"></i>${bic}${bic}</div><i class="bas-gp-alca" aria-hidden="true"></i><button type="button" class="tnt-x" data-act="bas-gp-fechar" aria-label="Fechar">${icn('x')}</button>
    <div class="tnt-m"><small>Plano ${esc(n)}</small><h3 id="tnt-t">${tit}</h3><p>${sub}</p><button type="button" class="tnt-ok">${livre ? `Testar ${+CFG.testeDias} dias grátis` : `Conhecer o ${esc(n)}`}</button><em>${precoTxt('investidor')} por mês. Cancele quando quiser.</em></div></div>`;
  document.body.append(w); basSom('abre'); basVibraSeguro(8); basGpArrastar(w); requestAnimationFrame(() => w.classList.add('on')); const q = (s) => w.querySelector(s), cena = q('.tnt-c'), H = [...w.querySelectorAll('.cifrao')];
  q('.tnt-ok').addEventListener('click', () => { basGastoFechar(); if (livre) tstAbre({ k: 'geral', faz: () => {} }); else ofrAbrir('investidor'); });

  /* o giro: ang é a volta somada (rad). Dois corpos no mesmo lugar: um à vista e o outro já vestido com a próxima cor; de perfil, a troca não se vê */
  const T = Object.keys(TNT_CORES), VOLTA = Math.PI * 2; let vez = Math.max(0, T.indexOf(TNT_TOPO[tp] || tp)), ang = 0, vel = 0, alvo = 0, para = 0, ult = 0, quadro = 0, dedo = null, salto = 0, vs = 0;
  const veste = (h, i) => { const c = TNT_CORES[T[i % T.length]]; h.style.setProperty('--cif-body', c[0]); h.style.setProperty('--cif-luz', c[0]); if (h.cifrao) h.cifrao.nm = 0; }; // nm = 0: a pele relê a cor já no próximo quadro
  const mostra = () => { const c = TNT_CORES[T[vez % T.length]]; H.forEach((h, i) => h.classList.toggle('fora', i !== vez % 2)); w.style.setProperty('--t1', c[0]); w.style.setProperty('--t2', c[1]); w.style.setProperty('--tx', c[2]); w.style.setProperty('--tk', c[2] === '#000' ? '58%' : '100%'); /* cor clara no texto pequeno: escurece para ser lida */ };
  const troca = () => { vez++; mostra(); setTimeout(() => w.isConnected && veste(H[(vez + 1) % 2], vez + 1), 90); };
  veste(H[vez % 2], vez); veste(H[(vez + 1) % 2], vez + 1); mostra();
  const poe = () => H.forEach((h) => { const a = h.cifrao; if (!a || a._tnt) return; a._tnt = true; a.gestoEm = 1e15; a.junta = (p) => ({ ...p, yaw: ang, y: p.y - salto * .1, scaleX: p.scaleX * (1 - vs * .012), scaleY: p.scaleY * (1 + vs * .012) }); });
  const gira = (t) => { alvo = Math.round(ang / VOLTA) * VOLTA + VOLTA; vs = 5; para = t + 1900; if (dedo) return; };
  function passa(t) {
    if (!w.isConnected || w.classList.contains('sai')) return; quadro = requestAnimationFrame(passa); poe(); const dt = Math.min(.034, (t - (ult || t)) / 1000); ult = t; if (document.hidden) return; const antes = Math.cos(ang);
    if (!dedo) { if (!para) para = t + 800; if (t > para) gira(t); for (let i = 0; i < 4; i++) { vel += (26 * (alvo - ang) - 7.4 * vel) * dt / 4; ang += vel * dt / 4; } }
    for (let i = 0; i < 4; i++) { vs += (-120 * salto - 9 * vs) * dt / 4; salto += vs * dt / 4; }
    if (antes > 0 !== Math.cos(ang) > 0 && antes > 0) troca(); cena.style.setProperty('--sb', (1 - Math.max(0, salto) * .35).toFixed(3));
  }
  // o dedo roda; ao soltar, ele termina a volta com o embalo e para de frente
  cena.addEventListener('pointerdown', (e) => { if (e.button > 0 || calmo) return; try { cena.setPointerCapture(e.pointerId); } catch (x) { /* sintético */ } dedo = { x: e.clientX, t: e.timeStamp, v: 0, a: 0 }; });
  cena.addEventListener('pointermove', (e) => { if (!dedo) return; const d = (e.clientX - dedo.x) / 62, dt = Math.max(1, e.timeStamp - dedo.t); ang += d; dedo.a += Math.abs(d); dedo.v = .6 * dedo.v + .4 * d / dt * 1000; dedo.x = e.clientX; dedo.t = e.timeStamp; });
  const solta = () => { if (!dedo) return; const d = dedo; dedo = null; vel = Math.max(-22, Math.min(22, d.v)); para = performance.now() + 1900; if (d.a < .12) { basSom('cifrao'); basVibraSeguro(8); return gira(performance.now()); } alvo = Math.round((ang + vel * .22) / VOLTA) * VOLTA; };
  cena.addEventListener('pointerup', solta); cena.addEventListener('pointercancel', solta);
  if (calmo) cena.addEventListener('click', () => { troca(); }); else quadro = requestAnimationFrame(passa);

  const volta = document.activeElement; setTimeout(() => q('.tnt-ok').focus({ preventScroll: true }), 480);
  w._esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); basGastoFechar(); } if (e.key === 'Tab') { e.preventDefault(); const a = q('.tnt-ok'); (document.activeElement === a ? q('.tnt-x') : a).focus(); } }; addEventListener('keydown', w._esc, true); // antes do Esc da tela de baixo
  w._fecha = () => { removeEventListener('keydown', w._esc, true); cancelAnimationFrame(quadro); basSom('fecha'); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); };
}
