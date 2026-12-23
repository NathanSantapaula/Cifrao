/* Onboarding do App (celular e app das lojas), em três momentos:
   1. Boas-vindas (bvHtml): no lugar da página inicial do site, um carrossel de tela cheia. A 1ª tela é o globo de vidro (boas-vindas-globo.js);
      quando ele termina, entram os pontos, o Continuar (uma tela por toque; na última vira "Descobrir meu plano") e "Já tem conta? Entrar".
      Quem chega agora não cria conta aqui: vai para o Começo (bvComecoHtml, o estado inicial da tela 'onboarding'), responde o diagnóstico
      (entrar.js) e só no fim cria a conta. Entrar abre a folha de boas-vindas-email.js, onde também dá para criar a conta antes.
   2. Tudo pronto (bvTalvez): conta nova (S.profile.bvPronto, marcado em finishOb no App) ganha uma tela de comemoração
      com os atalhos opcionais: capturar gastos na hora (só Android) e conectar o banco (Open Finance).
   3. Tour do App (BV_TOUR por tourIniciar): as abas de baixo, o assistente, o olho e o perfil. */
const bvMostra = () => !S.user && ((window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || basTelaPequena());
const BV_TELAS = [
  { k: 'ab', t: 'O assistente que organiza o seu dinheiro' },
  { k: 'gastos', t: 'Veja para onde vai cada real', d: 'Anote em segundos, importe o extrato ou conecte o banco. O Cifrão separa por categoria e por cartão.' },
  { k: 'bancos', t: 'Seus bancos, num lugar só', d: () => `Junte contas e cartões para ver cada real direto no ${CFG.marca}.` },
  { k: 'sonho', t: 'Seu sonho com data marcada', d: 'Diga o que quer conquistar e quanto consegue guardar. A gente mostra quando você chega lá.' },
  { k: 'assessor', t: 'Um assessor de verdade', d: () => `${primeiroNome()} acompanha você quando precisar. Sem promessa de rentabilidade, com plano.` },
];
// Telas seguintes no mesmo jeito: o Cifrão grande na forma do assunto, com halo, e dois companheiros girando em volta (forma + cor sem repetir).
const BV_CENA = {
  gastos: [['moeda', '#FFC83D'], ['cifrao', '#FF5C8A'], ['mais', '#FFB86B']],
  sonho: [['seta', '#22D67A'], ['coracao', '#FF8A3D'], ['cifrao', '#19C2E6']],
  assessor: [['balao', '#F9A8D4'], ['cadeado', '#3DDC97'], ['coracao', '#FDE047']] };
const bvCif = (f, c) => `<span class="cifrao" data-sem-aviso data-forma="${f}" style="--cif-body:${c};--cif-eyes:${c === '#FFFFFF' ? '#000' : '#fff'}"></span>`;
const bvCena = (k) => { const [h, ...cs] = BV_CENA[k]; return `<div class="bv-cena" aria-hidden="true"><i class="bv-cena-halo"></i>
  <span class="bv-cena-h">${bvCif(...h)}</span>${cs.map((c, i) => `<span class="bv-cena-c" style="--a:${i * 180}deg">${bvCif(...c)}</span>`).join('')}</div>`; };
// Google e Apple ficam na folha de Entrar; enquanto o provedor não estiver ligado (CFG.loginSocial), o toque avisa e aponta o e-mail
const bvSoc = (cls = '', curto) => { const pl = window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web'; const on = socProvedores();
  const soc = (v, ic, nome) => `<button type="button" class="${cls}" ${on.includes(v) ? `data-act="entrar-com" data-v="${v}"` : `data-bv-breve="${nome}"`}${curto ? ` aria-label="Continuar com ${nome}"` : ''}>${ic}${curto ? '' : 'Continuar com '}${nome}</button>`;
  return `${soc('google', SOC_G, 'Google')}${pl === 'android' ? '' : soc('apple', SOC_A, 'Apple')}`; };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-bv-breve]'); if (b) toast(`Entrar com ${b.dataset.bvBreve} ainda não está disponível. Use o seu e-mail.`); });
const bvBotao = (t, at) => `<button type="button" class="bv-b" ${at}><span>${t}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M13 6.6c0-.9 1-1.4 1.700-.8l6 5.400a1.100 1.100 0 0 1 0 1.600l-6 5.400c-.7.6-1.700.1-1.700-.8z" fill="currentColor"/></svg></button>`;
function bvHtml() {
  const tela = (b, i) => (b.k === 'ab' ? `<section class="bv-tela bv-tela-ab" aria-roledescription="tela" aria-label="1 de ${BV_TELAS.length}">${bvgHtml(b.t)}</section>` : `<section class="bv-tela" aria-roledescription="tela" aria-label="${i + 1} de ${BV_TELAS.length}">
    ${b.k === 'bancos' ? bvMoedas() : bvCena(b.k)}
    <h1>${esc(b.t)}</h1><p>${esc(typeof b.d === 'function' ? b.d() : b.d)}</p>${b.k === 'bancos' ? bvPassos() : ''}</section>`);
  return `<div class="bv bv-espera">
    <div class="bv-trilho" tabindex="0" aria-label="Apresentação do ${esc(CFG.marca)}">${BV_TELAS.map(tela).join('')}</div>
    <div class="bv-pe"><div class="bv-pontos" aria-hidden="true">${BV_TELAS.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
      ${bvBotao('Continuar', 'data-bv-vai')}<button type="button" class="bv-tem" data-bv-entra>Já tem conta? <b>Entrar</b></button></div><i class="bv-topo" aria-hidden="true"></i><i class="bv-chao" aria-hidden="true"></i></div>`;
}
// tela dos bancos: anel de moedas com as logos girando em 3D (as da frente nítidas, as de trás menores e desfocadas)
// logo como <img> branca (filtro), não máscara: no iPhone a máscara de var(--m) não pintava dentro do anel
const BV_BANCOS = ['nubank', 'bradesco', 'inter', 'santander', 'caixa', 'btg', 'c6', 'picpay'];
const bvMoedas = () => `<div class="bv-moedas" aria-hidden="true">${BV_BANCOS.map((id, i) => { const b = instDe(id);
  return `<span class="bv-moeda" style="--i:${i};--ib:${b[2]}"><span class="bv-mc"><img src="${new URL(`assets/img/inst/${b[6] || id + '.svg'}`, document.baseURI).href}" alt="" style="width:${Math.round(b[5] * 100)}%"></span></span>`; }).join('')}</div>`;
const bvPassos = () => `<ol class="bv-passos">${[['Escolha suas instituições', 'Marque os bancos e cartões que você usa no dia a dia.'], ['Veja tudo junto', 'Gastos, saldos e faturas organizados num lugar só.']]
  .map(([t, d], i) => `<li><b>${i + 1}</b><span><strong>${t}</strong>${d}</span></li>`).join('')}</ol>`;
// pontos acompanham o arraste; chamado no drawAll da tela de entrada
function bvLigar() {
  const tr = document.querySelector('.bv-trilho'); if (!tr || tr.dataset.lig) return; tr.dataset.lig = 1; const bv = tr.parentElement; const pe = bv.querySelector('.bv-pe');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#02040f'); // barra do iPhone no azul escuro da tela, não no cinza do tema claro
  const pts = [...document.querySelectorAll('.bv-pontos i')]; const qual = () => Math.round(tr.scrollLeft / tr.clientWidth);
  const vai = pe.querySelector('[data-bv-vai]'), ult = pts.length - 1; let alvo = -1, tAlvo = 0;
  tr.addEventListener('scroll', () => { const i = qual(); pts.forEach((p, k) => p.classList.toggle('on', k === i)); vai.classList.toggle('fim', i === ult); bvRola(vai.firstElementChild, i === ult ? 'Descobrir meu plano' : 'Continuar'); }, { passive: true });
  // cada toque passa uma tela; toques seguidos somam, e o último passo só vale com o botão já trocado
  vai.addEventListener('click', () => { if (qual() === ult) return bvComeca(vai); alvo = Math.min(ult, (alvo < 0 ? qual() : alvo) + 1); clearTimeout(tAlvo); tAlvo = setTimeout(() => { alvo = -1; }, 700); tr.scrollTo({ left: alvo * tr.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  const altura = () => bv.style.setProperty('--bv-pe', pe.offsetHeight + 'px'); altura(); new ResizeObserver(altura).observe(pe); // as telas terminam acima dos botões
  const entra = pe.querySelector('[data-bv-entra]'); entra.addEventListener('click', () => bvEmailAbrir(entra));
  // só a tela à vista se mexe: as moedas e os Cifrões das outras pesavam na abertura
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('viva', e.isIntersecting)), { root: tr, threshold: .02 }); tr.querySelectorAll('.bv-tela').forEach((el) => io.observe(el));
  bvgLigar(bv.querySelector('.bvg'), pe, () => { bv.classList.remove('bv-espera'); setTimeout(() => { if (entra.isConnected && !document.hidden && !document.querySelector('.bvc')) bvEmailAbrir(entra, true); }, 2600); }, () => {});
}

/* Começo da jornada: a primeira tela do diagnóstico no celular (S.ob ainda sem resposta), para quem chega sem conta e para quem acabou de criar uma.
   Já é a primeira pergunta: a pessoa toca no sonho (S.ob.sonho, que responde o "objetivo" da conversa) e o Cifrão reage; nada para ler antes de começar.
   Sem conta, S.profile é um perfil vazio só da memória e as respostas ficam no aparelho (obGuarda, core.js) até a conta nascer no fim. */
const BV_SONHOS = [['viagem', 'Viagem', 'minha viagem'], ['imovel', 'Imóvel', 'meu imóvel'], ['carro', 'Veículo', 'meu carro'], ['independencia', 'Independência financeira', 'minha liberdade'], ['casamento', 'Casamento', 'meu casamento'], ['negocio', 'Negócio próprio', 'meu negócio'],
  ['filhos', 'Filhos', 'o futuro dos filhos'], ['aposentadoria', 'Aposentadoria', 'minha aposentadoria'], ['educacao', 'Educação', 'meus estudos'], ['reserva', 'Reserva de emergência', 'minha reserva']];
const bvSonhoTxt = (v) => { const x = BV_SONHOS.find((k) => k[0] === v); return x ? 'Planejar ' + x[2] : 'Escolha um sonho'; };
const bvComecoMostra = () => !!S.ob && !S.ob.on && !S.ob.i && !(S.profile && S.profile.onboarded) && (basTelaPequena() || !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()));
// sem a lente WebGL no Voltar (data-glass-skip, aqui e no diagnóstico): prepará-la na hora congelava a entrada por segundos
const bvComecoHtml = () => `<div class="bv bvc${S.ob.sonho ? ' tem' : ''}">${S.user ? '' : `<button type="button" class="bvc-x bvm-mt" data-glass-skip data-act="ob-sair" aria-label="Voltar">${I.chev}</button>`}
  <div class="bvc-meio"><div class="bvc-cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</div>
    <h1>O que você quer conquistar primeiro?</h1><p>Escolha um sonho e veja quando ele pode chegar.</p></div>
  <div class="bvc-gr" role="radiogroup" aria-label="Seu sonho">${BV_SONHOS.map(([k, n]) => `<button type="button" role="radio" aria-checked="${S.ob.sonho === k}" class="bvc-so" data-act="ob-sonho" data-v="${k}"><img src="${objFoto(k)}" alt="" draggable="false"><span>${n}</span><i aria-hidden="true">${I.check}</i></button>`).join('')}</div>
  <div class="bvc-pe">${bvBotao(bvSonhoTxt(S.ob.sonho), 'data-act="ob-comecar"')}${S.user ? '' : '<p>Leva poucos minutos. A conta só vem no final.</p>'}</div><i class="bv-topo" aria-hidden="true"></i><i class="bv-chao" aria-hidden="true"></i></div>`;
// tocar num sonho: a foto acende, as outras recuam, o Cifrão pula e o botão passa a falar dele (sem redesenhar a tela)
function bvSonho(b) {
  const el = b.closest('.bvc'), v = b.dataset.v, novo = S.ob.sonho !== v; S.ob.sonho = v; obGuarda(); el.classList.add('tem'); el.querySelectorAll('.bvc-so').forEach((x) => x.setAttribute('aria-checked', x === b));
  bvRola(el.querySelector('.bv-b > span'), bvSonhoTxt(v), matchMedia('(prefers-reduced-motion: reduce)').matches); if (!novo) return; if (typeof basSom === 'function') basSom('sonho'); if (typeof basVibra === 'function') basVibra(8);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  el.querySelector('.bvc-cif').animate([{ transform: 'none' }, { transform: 'translateY(3px) scale(1.07, .9)', offset: .16 }, { transform: 'translateY(-24px) scale(.96, 1.06)', offset: .46, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { transform: 'translateY(0) scale(1.08, .9)', offset: .74 }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2, .7, .3, 1)' });
}
function bvComecar() {
  if (S.ob.sonho) { obObj(S.ob); OB_CONV.find((p) => p.id === 'objetivo').ok(S.ob, S.ob.sonho); S.ob.on = true; obGuarda(); render(); obFoco(); return; }
  document.querySelector('.bvc-gr')?.animate([0, -9, 7, -4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: 'ease-out' }); // falta escolher
}
// o botão cresce até virar a página; no fim ela entra no lugar da antiga sem ser redesenhada
function bvComeca(bt) {
  if (document.querySelector('.bvc')) return; S.profile = S.profile || hydrateProfile({}); initOb(); const abre = () => { S.screen = 'onboarding'; render(); };
  if (!bvComecoMostra() || matchMedia('(prefers-reduced-motion: reduce)').matches) return abre();
  if (typeof BVM !== 'undefined' && BVM) BVM.some(); if (typeof basSom === 'function') basSom('abre'); if (typeof basVibra === 'function') basVibra(8);
  const r = bt.getBoundingClientRect(), cx = document.createElement('div'); cx.innerHTML = bvComecoHtml(); const el = cx.firstElementChild; el.classList.add('nasce'); document.body.append(el);
  el.animate([{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 29px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 620, easing: 'cubic-bezier(.32, .72, 0, 1)', fill: 'backwards' })
    .onfinish = () => { abre(); const n = document.querySelector('#view .bvc'); if (!n) { el.remove(); return; } n.classList.add('pronta'); n.addEventListener('click', () => el.remove(), { capture: true, once: true }); // a página de verdade já recebe os toques embaixo
      setTimeout(() => { if (el.isConnected && n.isConnected) { el.classList.remove('nasce'); el.classList.add('pronta'); n.replaceWith(el); } else el.remove(); }, 500); }; // e a desenhada toma o lugar dela quando o conteúdo entrou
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
    <div class="bv-fid-palco"><div class="bv-fid-ic bvm-ic" role="img" aria-label="Ícone do ${esc(nome)}. Arraste para brincar.">${bvmPlaca(TRAVA_ROSTO_IC)}</div></div>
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
// flutua sozinho (inclina e sobe devagar); puxado, segue o dedo como preso por um elástico (nunca passa de uns 40% do próprio tamanho), estica na direção
// do puxão e, solto, volta com mola. Expressões: quem usa muda ic._pose (para onde olha: x, y, rx, ry, rz; `pensa` olha em volta) e dá empurrões com ic._pulso
function bvFaceLigar(ic) {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; let x = 0; let y = 0; let vx = 0; let vy = 0; let g = null; let ta = 0; const t0 = performance.now(); const lim = (ic.offsetWidth || 110) * 0.4;
  const EIXOS = ['x', 'y', 'rx', 'ry', 'rz', 'q']; const at = {}; const ve = {}; EIXOS.forEach((n) => { at[n] = ve[n] = 0; }); let pensa = 0; // q: achata (+) ou estica (-)
  ic._pose = {}; ic._pulso = (o) => { if (!quieto) Object.keys(o).forEach((n) => { ve[n] += o[n]; }); };
  ic.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // no iPhone, tocar fora do campo fecharia o teclado
  ic.addEventListener('pointerdown', (e) => { g = { x: e.clientX, y: e.clientY, x0: x, y0: y }; try { ic.setPointerCapture(e.pointerId); } catch (x0) { /* sintético */ } ic.classList.add('pega'); ic._pulso({ q: 1.4 }); });
  ic.addEventListener('pointermove', (e) => { if (!g) return; const dx = e.clientX - g.x + g.x0; const dy = e.clientY - g.y + g.y0; const d = Math.hypot(dx, dy) || 1; const k = (lim * Math.tanh((d * 0.8) / lim)) / d; const nx = dx * k; const ny = dy * k; vx = (nx - x) * 30; vy = (ny - y) * 30; x = nx; y = ny; });
  const solta = () => { g = null; ic.classList.remove('pega'); }; ic.addEventListener('pointerup', solta); ic.addEventListener('pointercancel', solta);
  const quadro = (agora) => { if (!ic.isConnected) return; const dt = Math.min(0.032, (agora - (ta || agora)) / 1000) || 0.016; ta = agora; const t = quieto ? 0 : (agora - t0) / 1000; const P = ic._pose;
    if (!g) { vx += (-x * 170 - vx * 13) * dt; vy += (-y * 170 - vy * 13) * dt; x += vx * dt; y += vy * dt; }
    EIXOS.forEach((n) => { const f = n === 'q' ? [260, 13] : [95, 13]; ve[n] += (((P[n] || 0) - at[n]) * f[0] - ve[n] * f[1]) * dt; at[n] += ve[n] * dt; }); pensa += ((P.pensa ? 1 : 0) - pensa) * Math.min(1, dt * 6); const calma = 1 - pensa * 0.6;
    const ry = Math.sin(t * 0.9) * 16 * calma + x * 0.4 + at.ry + Math.sin(t * 3.6) * 24 * pensa; const rx = Math.cos(t * 0.7) * 12 * calma - y * 0.4 + at.rx + Math.cos(t * 3.6) * 9 * pensa; const rz = Math.sin(t * 0.6) * 5 * calma + x * 0.07 + at.rz;
    const q = Math.max(-0.16, Math.min(0.16, at.q)) + Math.sin(t * 7.2) * 0.012 * pensa; const ex = Math.abs(x) / lim; const ey = Math.abs(y) / lim;
    ic.style.transform = `translate(${(x + at.x).toFixed(1)}px, ${(y + at.y + Math.sin(t * 1.1) * 7).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotate(${rz.toFixed(2)}deg) scale(${(1 + q + ex * 0.09 - ey * 0.05).toFixed(3)}, ${(1 - q + ey * 0.09 - ex * 0.05).toFixed(3)})`;
    ic.style.setProperty('--lx', `${(50 - ry * 1.6).toFixed(1)}%`); ic.style.setProperty('--ly', `${(30 + rx * 1.6).toFixed(1)}%`); // o reflexo anda contra a inclinação
    if (quieto && !g && Math.abs(x) + Math.abs(y) < 0.2) { setTimeout(() => requestAnimationFrame(quadro), 200); return; } requestAnimationFrame(quadro); };
  requestAnimationFrame(quadro);
}
