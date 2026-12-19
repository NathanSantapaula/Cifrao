/* Onboarding do App (celular e app das lojas), em três momentos:
   1. Boas-vindas (bvHtml): no lugar da página inicial do site, um carrossel de tela cheia com o Cifrão e quatro telas, e
      os botões Criar minha conta e Já tenho conta (ação go-auth). Depois vem o cadastro e o diagnóstico de sempre (entrar.js).
   2. Tudo pronto (bvTalvez): conta nova (S.profile.bvPronto, marcado em finishOb no App) ganha uma tela de comemoração
      com os atalhos opcionais: capturar gastos na hora (só Android) e conectar o banco (Open Finance).
   3. Tour do App (BV_TOUR por tourIniciar): as abas de baixo, o assistente, o olho e o perfil. */
const bvMostra = () => !S.user && ((window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || basTelaPequena());
const BV_TELAS = [
  { k: 'ab', t: '', d: 'Seu dinheiro organizado, do gasto do dia ao sonho.' },
  { k: 'gastos', t: 'Veja para onde vai cada real', d: 'Anote em segundos, importe o extrato ou conecte o banco. O Cifrão separa por categoria e por cartão.' },
  { k: 'bancos', t: 'Seus bancos, num lugar só', d: () => `Junte contas e cartões para ver cada real direto no ${CFG.marca}.` },
  { k: 'sonho', t: 'Seu sonho com data marcada', d: 'Diga o que quer conquistar e quanto consegue guardar. A gente mostra quando você chega lá.' },
  { k: 'assessor', t: 'Um assessor de verdade', d: () => `${primeiroNome()} acompanha você quando precisar. Sem promessa de rentabilidade, com plano.` },
];
const BV_IC = {
  gastos: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="44 63" opacity=".9"/><circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="30 77" stroke-dashoffset="-46" opacity=".5"/><circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="25 82" stroke-dashoffset="-78" opacity=".25"/></svg>',
  sonho: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 38 L18 24 L26 30 L40 10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="10" r="4.5" fill="currentColor"/></svg>',
  assessor: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="17" r="8" fill="currentColor"/><path d="M9 41c2-9 8-13 15-13s13 4 15 13" fill="currentColor" opacity=".6"/></svg>',
};
// Abertura (1ª tela do carrossel): o logo escrito no centro e o Cifrão nas suas formas girando em volta, cada forma + cor uma vez só.
const BV_AB = [ // forma, cor, x %, y %, tamanho (vw), atraso: posições como no original, nas bordas e longe do texto
  ['balao', '#16C47F', 25, 14, 22, 0], ['coracao', '#FF3D7F', 73, 13, 18, .7], ['moeda', '#B8F35A', 5, 31, 15, 1.4], ['cifrao', '#FFFFFF', 96, 24, 15, .3],
  ['seta', '#FF7A1A', 4, 48, 20, 1.1], ['cadeado', '#E5484D', 96, 46, 15, 1.8], ['mais', '#00B8D9', 18, 70, 17, .5], ['cadeado', '#F5B400', 58, 80, 19, 1.6], ['moeda', '#2FD3A0', 90, 64, 14, 1]];
// Telas seguintes no mesmo jeito: o Cifrão grande na forma do assunto, com halo, e dois companheiros girando em volta (forma + cor sem repetir).
const BV_CENA = {
  gastos: [['moeda', '#FFC83D'], ['cifrao', '#FF5C8A'], ['mais', '#FFB86B']],
  sonho: [['seta', '#22D67A'], ['coracao', '#FF8A3D'], ['cifrao', '#19C2E6']],
  assessor: [['balao', '#F9A8D4'], ['cadeado', '#3DDC97'], ['coracao', '#FDE047']] };
const bvCif = (f, c) => `<span class="cifrao" data-sem-aviso data-forma="${f}" style="--cif-body:${c};--cif-eyes:${c === '#FFFFFF' ? '#000' : '#fff'}"></span>`;
const bvCena = (k) => { const [h, ...cs] = BV_CENA[k]; return `<div class="bv-cena" aria-hidden="true"><i class="bv-cena-halo"></i>
  <span class="bv-cena-h">${bvCif(...h)}</span>${cs.map((c, i) => `<span class="bv-cena-c" style="--a:${i * 180}deg">${bvCif(...c)}</span>`).join('')}</div>`; };
const bvAbertura = () => `<div class="bv-ab-bichos" aria-hidden="true">${BV_AB.map(([f, c, x, y, t, d]) =>
  `<span class="bv-ab-b" style="left:${x}%;top:${y}%;width:${t}vw;animation-delay:-${d * 3}s"><span class="cifrao" data-sem-aviso data-forma="${f}" style="--cif-body:${c};--cif-eyes:${c === '#FFFFFF' ? '#000' : '#fff'}"></span></span>`).join('')}</div>
  <div class="bv-ab-logo" aria-hidden="true">${typeof logoMarca === 'function' ? logoMarca() : esc(CFG.marca)}</div>`;
function bvHtml() {
  const tela = (b, i) => `<section class="bv-tela${b.k === 'ab' ? ' bv-tela-ab' : ''}" aria-roledescription="tela" aria-label="${i + 1} de ${BV_TELAS.length}">
    ${b.k === 'ab' ? bvAbertura() : b.k === 'bancos' ? bvMoedas() : BV_CENA[b.k] ? bvCena(b.k) : `<div class="bv-arte bv-${b.k}" aria-hidden="true">${b.k === 'cif' ? '<span class="cifrao" data-sem-aviso data-plano></span>' : BV_IC[b.k]}</div>`}
    ${b.t ? `<h1>${esc(b.t)}</h1>` : ''}<p>${esc(typeof b.d === 'function' ? b.d() : b.d)}</p>${b.k === 'bancos' ? bvPassos() : ''}</section>`;
  return `<div class="bv">
    <div class="bv-trilho" tabindex="0" aria-label="Apresentação do ${esc(CFG.marca)}">${BV_TELAS.map(tela).join('')}</div>
    <button class="bv-arraste" type="button" data-bv-prox>Arraste para conhecer<svg class="bv-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="bv-pontos" aria-hidden="true">${BV_TELAS.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
    <div class="bv-acoes"><button class="btn primary lg" data-act="go-auth" data-mode="signup">Criar minha conta</button>
      <button class="btn ghost lg" data-act="go-auth" data-mode="login">Já tenho conta</button></div></div>`;
}
// tela dos bancos: anel de moedas com as logos girando em 3D (as da frente nítidas, as de trás menores e desfocadas)
const BV_BANCOS = ['nubank', 'itau', 'bradesco', 'inter', 'santander', 'bb', 'caixa', 'btg'];
const bvMoedas = () => `<div class="bv-moedas" aria-hidden="true">${BV_BANCOS.map((id, i) => `<span class="bv-moeda" style="--i:${i}">${instIcone(id)}</span>`).join('')}</div>`;
const bvPassos = () => `<ol class="bv-passos">${[['Escolha suas instituições', 'Marque os bancos e cartões que você usa no dia a dia.'], ['Veja tudo junto', 'Gastos, saldos e faturas organizados num lugar só.']]
  .map(([t, d], i) => `<li><b>${i + 1}</b><span><strong>${t}</strong>${d}</span></li>`).join('')}</ol>`;
// pontos acompanham o arraste; chamado no drawAll da tela de entrada
// cada Cifrão da abertura reage do seu jeito, um por vez, sem repetir a reação ao lado (nada com "reduzir movimento")
const BV_REACOES = [['feliz', 'piscada-dupla', 'risada'], ['apaixonado', 'emocionado', 'aceno'], ['uau', 'pirueta', 'ideia'], ['convencido', 'cantarola', 'campeao'],
  ['investiga', 'desconfiado', 'mergulho'], ['nervoso', 'esconde', 'aliviado'], ['determinado', 'tchau', 'reverencia'], ['bocejo', 'suspiro', 'esperancoso'], ['chuva-de-dinheiro', 'economiza', 'feliz']];
function bvReacoes() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.Cifrao) return;
  const bs = [...document.querySelectorAll('.bv-ab-b .cifrao')]; let n = 0;
  const t = setInterval(() => {
    if (!bs[0]?.isConnected) return clearInterval(t);
    const i = n % bs.length, r = BV_REACOES[i % BV_REACOES.length]; Cifrao.expressao(bs[i], r[Math.floor(n / bs.length) % r.length]); n++;
  }, 1300);
}
function bvLigar() {
  const tr = document.querySelector('.bv-trilho'); if (!tr || tr.dataset.lig) return; tr.dataset.lig = 1;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#02040f'); // barra do iPhone no azul escuro da tela, não no cinza do tema claro
  const pts = [...document.querySelectorAll('.bv-pontos i')];
  document.querySelector('[data-bv-prox]')?.addEventListener('click', () => tr.scrollBy({ left: tr.clientWidth, behavior: 'smooth' })); // tocar no aviso também avança
  bvReacoes();
  tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); pts.forEach((p, k) => p.classList.toggle('on', k === i)); document.querySelector('.bv-arraste')?.classList.toggle('sai', i > 0); }, { passive: true });
}

const BV_TOUR = [
  { t: 'Bem-vindo ao seu Cifrão', d: 'Em menos de um minuto mostramos o essencial. Dá para pular quando quiser.' },
  { s: '[data-act="bas-aba"][data-v="inicio"]', t: 'Início', d: 'O que entrou, o que saiu e o que sobrou no mês, e quanto dá para investir.' },
  { s: '[data-act="bas-aba"][data-v="gastos"]', t: 'Gastos', d: 'Anote um gasto ou importe o extrato. Veja para onde foi o dinheiro.' },
  { s: '[data-act="bas-aba"][data-v="investir"]', t: 'Patrimônio', d: 'Seus investimentos, quanto aportou e os seus sonhos.' },
  { s: '.bas-ia-fab', t: 'O Cifrão', d: 'Tire dúvidas, veja avisos e peça para ele mostrar como fazer qualquer coisa.' },
  { s: '.olho', t: 'Esconder valores', d: 'Em público? Toque no olho e os valores em reais ficam ocultos.' },
  { s: '.bas-eu-m', t: 'Seu perfil', d: 'Planejamento, cores, plano e conta ficam aqui.' },
];
// chamada por tourTalvez no App: primeiro a tela Tudo pronto (uma vez), depois o tour
function bvTalvez() {
  const p = S.profile; if (TOUR || document.querySelector('.bv-pronto')) return;
  if (p.bvPronto && !bvFaceVisto()) return bvFace(); // conta nova: primeiro o Face ID (uma vez por aparelho), depois o Tudo pronto
  if (p.bvPronto) return bvPronto();
  if (!p.tourPendente) return;
  p.tourPendente = false; touch('profile');
  const passos = BV_TOUR.filter((x) => !x.s || tourAlvo(x.s)); if (passos.length >= 2) tourIniciar(passos, 'Começar');
}
function bvPronto() {
  const of = temRecurso('open_finance'); const cap = typeof capPlugin === 'function' && capPlugin();
  const item = (k, t, d) => `<button type="button" class="bv-op" data-bv="${k}"><span><b>${t}</b><small>${d}</small></span><i aria-hidden="true">›</i></button>`;
  const el = document.createElement('div'); el.className = 'bv-pronto'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bv-pt');
  el.innerHTML = `<div class="bv-pc"><div class="bv-arte bv-cif" aria-hidden="true"><span class="cifrao" data-sem-aviso data-plano></span></div>
    <h2 id="bv-pt">Tudo pronto, ${esc((S.profile.nome || '').split(/\s+/)[0] || 'você')}!</h2><p>Seu painel já nasceu com o seu diagnóstico. ${cap || of ? 'Quer deixar o app anotando por você?' : 'Agora é só começar.'}</p>
    ${cap || of ? `<div class="bv-ops">${cap ? item('cap', 'Capturar gastos na hora', 'O Cifrão lê o aviso do banco no celular e guarda o gasto para você confirmar.') : ''}${of ? item('of', 'Conectar meu banco', 'Os lançamentos entram sozinhos pelo Open Finance.') : ''}</div>` : ''}
    <button type="button" class="btn primary lg" data-bv="ir">${cap || of ? 'Agora não, entrar' : 'Entrar no meu Cifrão'}</button></div>`;
  const fim = (depois) => { S.profile.bvPronto = false; touch('profile'); el.remove(); if (depois) depois(); else bvTalvez(); };
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-bv]'); if (!b) return; const k = b.dataset.bv;
    if (k === 'cap') fim(() => cap.abrirAjustes().catch(() => toast('Abra Ajustes › Notificações › Acesso a notificações e ligue o Cifrão.')));
    else if (k === 'of') fim(() => ofAbrir()); else fim(); });
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on')); el.querySelector('[data-bv="ir"]').focus({ preventScroll: true });
}

/* Face ID (depois do cadastro, antes do Tudo pronto): o ícone flutua em vidro, segue o dedo em qualquer direção e volta com mola.
   No app liga a Proteção ao abrir pela biometria (travaSalvar de nativo.js); no site só explica e segue. Uma vez por aparelho. */
const bvFaceVisto = () => { try { return !!localStorage.getItem('fp:bvFace') || (typeof travaCfg === 'function' && travaCfg().modo !== 'off'); } catch (e) { return true; } };
async function bvFace() {
  if (document.querySelector('.bv-fid')) return; const P = typeof nativoPl === 'function' ? nativoPl() : null;
  let bio = { ok: false }; if (P) try { bio = await P.biometriaDisponivel(); } catch (e) { /* sem leitor */ }
  const nome = !P ? 'Face ID' : bio.tipo === 'face' ? 'Face ID' : bio.dedo ? 'a digital' : 'a senha do celular';
  const el = document.createElement('div'); el.className = 'bv-fid'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bv-fid-t');
  el.innerHTML = `<div class="bv-fid-topo"><svg class="bv-fid-prog" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13"/><circle class="on" cx="16" cy="16" r="13" pathLength="100"/></svg>
      <button type="button" class="bv-fid-pular" data-fid="pular">Pular por agora</button></div>
    <div class="bv-fid-palco"><div class="bv-fid-ic" role="img" aria-label="Ícone do ${esc(nome)}. Arraste para brincar.">${TRAVA_ROSTO_IC}</div></div>
    <div class="bv-fid-pe"><h2 id="bv-fid-t">Entrar mais rápido e com segurança.</h2>
      <p>${P ? `Use ${nome === 'Face ID' ? 'o Face ID' : nome} para entrar num instante e proteger a sua conta.` : 'No app do Cifrão no celular, o Face ID abre a sua conta num instante e protege os seus dados.'}</p>
      <button type="button" class="bv-fid-b" data-fid="ok">${P && bio.ok ? `Ativar ${nome === 'Face ID' ? 'Face ID' : nome.replace(/^a /, '')}` : 'Continuar'}</button></div>`;
  const fim = () => { try { localStorage.setItem('fp:bvFace', '1'); } catch (e) { /* segue */ } el.classList.remove('on'); setTimeout(() => { el.remove(); bvTalvez(); }, 280); };
  el.addEventListener('click', async (e) => { const b = e.target.closest('[data-fid]'); if (!b || el.dataset.ocupado) return;
    if (b.dataset.fid === 'pular' || !P || !bio.ok) return fim();
    el.dataset.ocupado = '1'; b.classList.add('carrega'); b.innerHTML = '<i></i><i></i><i></i>'; b.setAttribute('aria-label', 'Aguarde');
    const r = await P.desbloquear().catch(() => null);
    if (r && r.ok) { travaSalvar(Object.assign(travaCfg(), { modo: 'digital', pin: null, rosto: bio.tipo === 'face' })); toast('Pronto: o app vai pedir que é você ao abrir.'); }
    fim(); });
  document.body.appendChild(el); bvFaceLigar(el.querySelector('.bv-fid-ic')); requestAnimationFrame(() => el.classList.add('on'));
  el.tabIndex = -1; el.focus({ preventScroll: true });
}
// flutua sozinho (inclina e sobe devagar); puxado, segue o dedo com leve resistência e inclina para o lado do puxão; solto, mola de volta
function bvFaceLigar(ic) {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; let x = 0; let y = 0; let vx = 0; let vy = 0; let g = null; let ta = 0; const t0 = performance.now();
  ic.addEventListener('pointerdown', (e) => { g = { x: e.clientX - x / 0.7, y: e.clientY - y / 0.7 }; try { ic.setPointerCapture(e.pointerId); } catch (x0) { /* sintético */ } ic.classList.add('pega'); });
  ic.addEventListener('pointermove', (e) => { if (!g) return; const nx = (e.clientX - g.x) * 0.7; const ny = (e.clientY - g.y) * 0.7; vx = (nx - x) * 60; vy = (ny - y) * 60; x = nx; y = ny; });
  const solta = () => { g = null; ic.classList.remove('pega'); }; ic.addEventListener('pointerup', solta); ic.addEventListener('pointercancel', solta);
  const quadro = (agora) => { if (!ic.isConnected) return; const dt = Math.min(0.032, (agora - (ta || agora)) / 1000) || 0.016; ta = agora; const t = quieto ? 0 : (agora - t0) / 1000;
    if (!g) { vx += (-x * 170 - vx * 13) * dt; vy += (-y * 170 - vy * 13) * dt; x += vx * dt; y += vy * dt; }
    const ry = Math.sin(t * 0.9) * 16 + x * 0.22; const rx = Math.cos(t * 0.7) * 12 - y * 0.22; const rz = Math.sin(t * 0.6) * 5 + x * 0.04;
    ic.style.transform = `translate(${x.toFixed(1)}px, ${(y + Math.sin(t * 1.1) * 7).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotate(${rz.toFixed(2)}deg)`;
    ic.style.setProperty('--lx', `${(50 - ry * 1.6).toFixed(1)}%`); ic.style.setProperty('--ly', `${(30 + rx * 1.6).toFixed(1)}%`); // o reflexo anda contra a inclinação
    if (quieto && !g && Math.abs(x) + Math.abs(y) < 0.2) { setTimeout(() => requestAnimationFrame(quadro), 200); return; } requestAnimationFrame(quadro); };
  requestAnimationFrame(quadro);
}
