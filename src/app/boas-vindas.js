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
  ['balao', '#16C47F', 25, 14, 22, 0], ['coracao', '#FF3D7F', 73, 13, 18, .7], ['moeda', '#8B5CF6', 5, 31, 15, 1.4], ['cifrao', '#2F6BFF', 96, 24, 15, .3],
  ['seta', '#FF7A1A', 4, 52, 20, 1.1], ['cadeado', '#E5484D', 96, 50, 15, 1.8], ['mais', '#00B8D9', 20, 78, 17, .5], ['cadeado', '#F5B400', 56, 82, 19, 1.6], ['moeda', '#2FD3A0', 90, 72, 14, 1]];
// Telas seguintes no mesmo jeito: o Cifrão grande na forma do assunto, com halo, e dois companheiros girando em volta (forma + cor sem repetir).
const BV_CENA = {
  gastos: [['moeda', '#FFC83D'], ['cifrao', '#FF5C8A'], ['mais', '#4F8CFF']],
  sonho: [['seta', '#22D67A'], ['coracao', '#FF8A3D'], ['cifrao', '#19C2E6']],
  assessor: [['balao', '#A78BFA'], ['cadeado', '#3DDC97'], ['coracao', '#C084FC']] };
const bvCif = (f, c) => `<span class="cifrao" data-sem-aviso data-forma="${f}" style="--cif-body:${c};--cif-eyes:#fff"></span>`;
const bvCena = (k) => { const [h, ...cs] = BV_CENA[k]; return `<div class="bv-cena" aria-hidden="true"><i class="bv-cena-halo"></i>
  <span class="bv-cena-h">${bvCif(...h)}</span>${cs.map((c, i) => `<span class="bv-cena-c" style="--a:${i * 180}deg">${bvCif(...c)}</span>`).join('')}</div>`; };
const bvAbertura = () => `<div class="bv-ab-bichos" aria-hidden="true">${BV_AB.map(([f, c, x, y, t, d]) =>
  `<span class="bv-ab-b" style="left:${x}%;top:${y}%;width:${t}vw;animation-delay:-${d * 3}s"><span class="cifrao" data-sem-aviso data-forma="${f}" style="--cif-body:${c};--cif-eyes:#fff"></span></span>`).join('')}</div>
  <div class="bv-ab-logo" aria-hidden="true">${typeof logoMarca === 'function' ? logoMarca() : esc(CFG.marca)}</div>`;
function bvHtml() {
  const tela = (b, i) => `<section class="bv-tela${b.k === 'ab' ? ' bv-tela-ab' : ''}" aria-roledescription="tela" aria-label="${i + 1} de ${BV_TELAS.length}">
    ${b.k === 'ab' ? bvAbertura() : b.k === 'bancos' ? bvMoedas() : BV_CENA[b.k] ? bvCena(b.k) : `<div class="bv-arte bv-${b.k}" aria-hidden="true">${b.k === 'cif' ? '<span class="cifrao" data-sem-aviso data-plano></span>' : BV_IC[b.k]}</div>`}
    ${b.t ? `<h1>${esc(b.t)}</h1>` : ''}<p>${esc(typeof b.d === 'function' ? b.d() : b.d)}</p>${b.k === 'bancos' ? bvPassos() : ''}</section>`;
  return `<div class="bv">
    <div class="bv-trilho" tabindex="0" aria-label="Apresentação do ${esc(CFG.marca)}">${BV_TELAS.map(tela).join('')}</div>
    <button class="bv-arraste" type="button" data-bv-prox>Arraste para conhecer<i></i></button>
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
function bvLigar() {
  const tr = document.querySelector('.bv-trilho'); if (!tr || tr.dataset.lig) return; tr.dataset.lig = 1;
  const pts = [...document.querySelectorAll('.bv-pontos i')];
  document.querySelector('[data-bv-prox]')?.addEventListener('click', () => tr.scrollBy({ left: tr.clientWidth, behavior: 'smooth' })); // tocar no aviso também avança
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
