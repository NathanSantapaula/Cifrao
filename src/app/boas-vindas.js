/* Onboarding do App (celular e app das lojas), em três momentos:
   1. Boas-vindas (bvHtml): no lugar da página inicial do site, um carrossel de tela cheia. A 1ª tela é o globo de vidro (boas-vindas-globo.js);
      quando ele termina, entram os pontos, o Continuar (uma tela por toque; na última vira "Descobrir meu plano") e "Já tem conta? Entrar".
      Quem chega agora não cria conta aqui: vai para o onboarding (onboarding.js), que monta o mapa financeiro, mostra os planos e só no fim pede
      a conta. Entrar abre a folha de boas-vindas-email.js, onde também dá para criar a conta antes.
   2. Pedidos (bvPronto, por bvTalvez): conta nova (S.profile.bvPronto, marcado em finishOb no App) vê um cartão por vez: ligar os avisos e
      fazer o gasto entrar sozinho (banco no plano pago, leitura dos avisos no Android, Apple Pay com o Atalhos no iPhone).
   3. Tour do App (BV_TOUR por tourIniciar): as abas de baixo, o assistente, o olho e o perfil. */
const bvMostra = () => !S.user && ((window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || basTelaPequena());
const BV_TELAS = [
  { k: 'ab', t: 'O assistente que organiza o seu dinheiro' },
  { k: 'anel', t: 'Descubra quanto você *tem de verdade*' },
  { k: 'bancos', t: 'Seus bancos, *num lugar só*' },
  { k: 'nota', t: 'Cada gasto *no lugar certo*' },
  { k: 'conversa', t: () => `O ${primeiroNome()} mostra *onde investir*` }, // a ordem é do Nathan (24/12/2026)
];
const BV_CORPOS = ['cifrao-FFFFFF']; // desenhados por scripts/formas3d.js; combinação nova entra lá e aqui
const bvCorpo = (f, c) => { const k = `${f}-${c.slice(1)}`; return BV_CORPOS.includes(k) ? ` data-corpo="assets/img/formas/corpo-${k}.webp?v=3"` : ''; };
const bvCif = (f, c) => `<span class="cifrao" data-frente data-sem-aviso data-forma="${f}"${bvCorpo(f, c)} style="--cif-body:${c};--cif-eyes:${c === '#FFFFFF' ? '#000' : '#fff'}"></span>`;
// Google e Apple ficam na folha de Entrar; enquanto o provedor não estiver ligado (CFG.loginSocial), o toque avisa e aponta o e-mail
const bvSoc = (cls = '', curto) => { const pl = window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web'; const on = socProvedores(); if (!on.length) return ''; // nenhum ligado em CFG.loginSocial: botão que não funciona afasta quem ia criar a conta
  const soc = (v, ic, nome) => `<button type="button" class="${cls}" ${on.includes(v) ? `data-act="entrar-com" data-v="${v}"` : `data-bv-breve="${nome}"`}${curto ? ` aria-label="Continuar com ${nome}"` : ''}>${ic}${curto ? '' : 'Continuar com '}${nome}</button>`;
  return `${soc('google', SOC_G, 'Google')}${pl === 'android' ? '' : soc('apple', SOC_A, 'Apple')}`; };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-bv-breve]'); if (b) toast(`Entrar com ${b.dataset.bvBreve} ainda não está disponível. Use o seu e-mail.`); });
const bvBotao = (t, at) => `<button type="button" class="bv-b" ${at}><span>${t}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M13 6.6c0-.9 1-1.4 1.700-.8l6 5.400a1.100 1.100 0 0 1 0 1.600l-6 5.400c-.7.6-1.700.1-1.700-.8z" fill="currentColor"/></svg></button>`;
function bvHtml() {
  const tela = (b, i) => (b.k === 'ab' ? `<section class="bv-tela bv-tela-ab" aria-roledescription="tela" aria-label="1 de ${BV_TELAS.length}">${bvgHtml(b.t)}</section>` : `<section class="bv-tela" aria-roledescription="tela" aria-label="${i + 1} de ${BV_TELAS.length}">
    ${BV_CENAS[b.k][0]()}${BV_CENAS[b.k][1]()}<h1>${esc(typeof b.t === 'function' ? b.t() : b.t).replace(/\*(.+)\*/, '<em>$1</em>')}</h1></section>`);
  return `<div class="bv bv-espera">
    <div class="bv-trilho" tabindex="0" aria-label="Apresentação do ${esc(CFG.marca)}">${BV_TELAS.map(tela).join('')}</div>
    <div class="bv-pe"><div class="bv-pontos" aria-hidden="true">${BV_TELAS.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
      ${bvBotao('Continuar', 'data-bv-vai')}<button type="button" class="bv-tem" data-bv-entra>Já tem conta? <b>Entrar</b></button></div><i class="bv-topo" aria-hidden="true"></i><i class="bv-chao" aria-hidden="true"></i></div>`;
}
const bvPassos = () => `<ol class="bv-passos">${[['Escolha suas instituições', 'Marque os bancos e cartões que você usa no dia a dia.'], ['Veja tudo junto', 'Gastos, saldos e faturas organizados num lugar só.']]
  .map(([t, d], i) => `<li><b>${i + 1}</b><span><strong>${t}</strong>${d}</span></li>`).join('')}</ol>`;
// pontos acompanham o arraste; chamado no drawAll da tela de entrada
function bvLigar() {
  const tr = document.querySelector('.bv-trilho'); if (!tr || tr.dataset.lig) return; tr.dataset.lig = 1; funil('inicio'); const bv = tr.parentElement; const pe = bv.querySelector('.bv-pe');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#02040f'); // barra do iPhone no azul escuro da tela, não no cinza do tema claro
  const pts = [...document.querySelectorAll('.bv-pontos i')]; const qual = () => Math.round(tr.scrollLeft / tr.clientWidth);
  const vai = pe.querySelector('[data-bv-vai]'), ult = pts.length - 1; let alvo = -1, tAlvo = 0;
  tr.addEventListener('scroll', () => { const i = qual(); pts.forEach((p, k) => p.classList.toggle('on', k === i)); vai.classList.toggle('fim', i === ult); bvRola(vai.firstElementChild, i === ult ? 'Descobrir meu plano' : 'Continuar'); }, { passive: true });
  // cada toque passa uma tela; toques seguidos somam, e o último passo só vale com o botão já trocado
  vai.addEventListener('click', () => { if (qual() === ult) return onbComeca(vai); alvo = Math.min(ult, (alvo < 0 ? qual() : alvo) + 1); clearTimeout(tAlvo); tAlvo = setTimeout(() => { alvo = -1; }, 700); tr.scrollTo({ left: alvo * tr.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  const altura = () => bv.style.setProperty('--bv-pe', pe.offsetHeight + 'px'); altura(); new ResizeObserver(altura).observe(pe); // as telas terminam acima dos botões
  const entra = pe.querySelector('[data-bv-entra]'); entra.addEventListener('click', () => bvEmailAbrir(entra));
  // só a tela à vista se mexe: as moedas e os Cifrões das outras pesavam na abertura
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('viva', e.isIntersecting)), { root: tr, threshold: .02 }); tr.querySelectorAll('.bv-tela').forEach((el) => io.observe(el));
  BV_TELAS.forEach((b, i) => { if (BV_CENAS[b.k]) BV_CENAS[b.k][2](tr.children[i].firstElementChild); }); // boas-vindas-cenas.js
  if (contaLida() && !S.contaAberta) { S.contaAberta = true; setTimeout(() => entra.isConnected && bvEmailAbrir(entra), 350); } // já tem conta guardada aqui: vai direto para ela
  bvgLigar(bv.querySelector('.bvg'), pe, () => { bv.classList.remove('bv-espera'); setTimeout(() => oncPrepara().catch(() => {}), 1200); setTimeout(() => { if (entra.isConnected && !document.hidden && !document.querySelector('.onb')) bvEmailAbrir(entra, true); }, 2600); }, () => {});
}

const BV_TOUR = [
  { get t() { const n = (S.profile.apelido || S.profile.nome || '').trim().split(' ')[0]; return n ? `Oi, ${n}. Eu sou o Cifrão.` : 'Oi. Eu sou o Cifrão.'; }, d: 'Vou te mostrar a casa em menos de um minuto.' },
  { s: '[data-act="bas-aba"][data-v="inicio"]', t: 'Início', d: 'Tudo começa aqui: quanto entrou, quanto saiu e quanto ainda é seu.' },
  { s: '[data-act="bas-aba"][data-v="gastos"]', t: 'Gastos', d: 'Cada compra cai aqui. Eu separo por tipo e aviso antes do limite.' },
  { s: '[data-act="bas-aba"][data-v="investir"]', t: 'Patrimônio', d: 'Tudo o que você tem, num número só. E quanto falta para o sonho.' },
  { s: '.bas-ia-fab', t: 'Eu moro aqui', d: 'Pergunte “posso gastar?” e eu respondo com os seus números.' },
  { s: '.olho', t: 'Tem gente olhando?', d: 'Toque no olho e os valores somem na hora.' },
  { s: '.bas-eu-m', t: 'Este canto é seu', d: 'Plano, cores, metas e segurança ficam aqui.' },
];
// a chegada no App, nesta ordem: o plano no Início, o primeiro uso guiado (trilha.js), Face ID e avisos; o tour, só na visita seguinte
function bvTalvez() {
  const p = S.profile; if (TOUR || document.querySelector('.bv-pronto, .gui')) return;
  if (trilhaPrimeiro()) return; // primeiro ela vê o plano e monta o app com o Cifrão; só depois vêm os pedidos
  if (p.bvPronto && !bvFaceVisto()) return bvFace(); // conta nova: primeiro o Face ID (uma vez por aparelho), depois o Tudo pronto
  if (p.bvPronto) return bvPronto();
  if (!p.tourPendente || S.chegou) return; // o passeio pelas abas fica para a segunda visita: na primeira, ela já montou o app
  p.tourPendente = false; touch('profile');
  const passos = BV_TOUR.filter((x) => !x.s || tourAlvo(x.s)); if (passos.length >= 2) tourIniciar(passos, 'Começar');
}
// o pedido dos avisos, no cartão do onboarding (onbCartaoHtml). Banco, extrato e captura são perguntas do primeiro uso guiado (guiado.js): aqui não se repetem
function bvPedidos() {
  const P = typeof nativoPl === 'function' ? nativoPl() : null, L = [], liga = () => { basCf().push = true; touch('profile'); };
  const nota = 'Você muda isso quando quiser no Perfil.', nao = 'Agora não';
  if (P || (typeof Notification !== 'undefined' && Notification.permission === 'default')) L.push({ q: ['Posso te', 'avisar?'], t: 'Receber os avisos', d: 'Conta perto de vencer, limite no fim e meta batida.', sim: 'Permitir', nao, nota, nega: () => { S.profile.prefs.avisosNao = true; touch('profile'); }, faz: async () => { try { if (await avisosPede()) liga(); } catch (e) { /* o aparelho recusou */ } } });
  return L;
}
function bvPronto() {
  const L = bvPedidos(), fim = (depois) => { S.profile.bvPronto = false; touch('profile'); if (el) { el.classList.remove('on'); setTimeout(() => { if (cena) cena.fim(); el.remove(); }, 260); } if (depois) depois(); else setTimeout(bvTalvez, el ? 280 : 0); }; let el = null, cena = null; if (!L.length) return fim();
  el = document.createElement('div'); el.className = 'bv-pronto pede'; el.dataset.glassSkip = ''; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bv-pt'); el.innerHTML = `<canvas aria-hidden="true"></canvas><div class="bv-pd-cif" aria-hidden="true"></div><h2 id="bv-pt" tabindex="-1"></h2><div class="onb-cartoes"></div>`; document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
  oncCria(el.querySelector('canvas'), onbCalmo()).catch(() => null).then((c) => { if (!el.isConnected) { if (c) c.fim(); return; } if (!c) { el.querySelector('.bv-pd-cif').innerHTML = bvCif('cifrao', '#FFFFFF'); return; } cena = c; el.classList.add('em-3d'); c.ja(ONB_POSE.fora[+onbLargo()]); c.clima('azul', 1, 4); c.expr('curioso'); c.pose(ONB_POSE.espia[+onbLargo()], 16); c.olha(innerWidth * .4, innerHeight * .8); });
  const h = el.querySelector('h2'), cx = el.lastElementChild, mostra = (i) => { const p = L[i]; if (cena && i) { cena.pose(ONB_POSE.outro[+onbLargo()], 16); cena.expr('atento'); } h.innerHTML = `${esc(p.q[0])}<br><b>${esc(p.q[1])}</b>`; cx.innerHTML = ''; const d = document.createElement('div'); d.innerHTML = onbCartaoHtml(p); cx.append(d);
    if (!onbCalmo()) [h, d].forEach((x, k) => x.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: k * 90, easing: ONB_CURVA, fill: 'backwards' })); h.focus({ preventScroll: true });
    onbCartaoLiga(d, async (sim) => { if (sim && p.sai) return fim(p.sai); if (sim) { await p.faz(); if (cena) { cena.expr('feliz'); cena.salta(); } } else if (p.nega) p.nega(); if (L[i + 1]) mostra(i + 1); else fim(); }); }; mostra(0);
}

/* Face ID (depois do cadastro, antes do Tudo pronto): o ícone flutua em vidro, segue o dedo em qualquer direção e volta com mola.
   No app liga a Proteção ao abrir pela biometria (travaSalvar de nativo.js); no site só explica e segue. Uma vez por aparelho. */
const bvFaceVisto = () => { try { return !(typeof nativoPl === 'function' && nativoPl()) /* no site não há o que ligar */ || !!localStorage.getItem('fp:bvFace') || (typeof travaCfg === 'function' && travaCfg().modo !== 'off'); } catch (e) { return true; } };
async function bvFace() {
  if (document.querySelector('.bv-fid')) return; const P = typeof nativoPl === 'function' ? nativoPl() : null;
  let bio = { ok: false }; if (P) try { bio = await P.biometriaDisponivel(); } catch (e) { /* sem leitor */ }
  const nome = !P ? 'Face ID' : bio.tipo === 'face' ? 'Face ID' : bio.dedo ? 'a digital' : 'a senha do celular';
  const el = document.createElement('div'), pode = P && bio.ok; el.className = 'bvm tela bv-fid'; el.dataset.glassSkip = ''; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bv-fid-t');
  el.innerHTML = `<div class="bvm-pele"><div class="bvm-f">
    <div class="bvm-palco"><div class="bv-fid-ic bvm-ic" role="img" aria-label="Ícone do ${esc(nome)}. Arraste para brincar.">${bvmPlaca(TRAVA_ROSTO_IC)}</div></div>
    <h2 id="bv-fid-t">Entre com ${nome === 'Face ID' ? 'o Face ID' : esc(nome)}</h2><p class="bv-fid-t">${P ? 'Abre num instante e protege a sua conta.' : 'No app do celular, ele abre num instante e protege a sua conta.'}</p>
    ${bvBotao(pode ? 'Ativar' : 'Continuar', 'data-fid="ok"')}<div class="bvm-z">${pode ? '<button type="button" class="bvm-tr" data-fid="pular">Agora não</button>' : ''}</div></div></div>`;
  const fim = () => { try { localStorage.setItem('fp:bvFace', '1'); } catch (e) { /* segue */ } el.classList.remove('on'); setTimeout(() => { el.remove(); bvTalvez(); }, 280); };
  el.addEventListener('click', async (e) => { const b = e.target.closest('[data-fid]'); if (!b || el.dataset.ocupado) return;
    if (b.dataset.fid === 'pular' || !P || !bio.ok) return fim();
    el.dataset.ocupado = '1'; el.classList.add('ocupa'); b.setAttribute('aria-label', 'Aguarde');
    const r = await P.desbloquear().catch(() => null);
    if (r && r.ok) { travaSalvar(Object.assign(travaCfg(), { modo: 'digital', pin: null, rosto: bio.tipo === 'face' })); toast('Pronto: o app vai pedir que é você ao abrir.'); }
    fim(); });
  document.body.appendChild(el); bvFaceLigar(el.querySelector('.bv-fid-ic')); requestAnimationFrame(() => el.classList.add('on'));
  el.tabIndex = -1; el.focus({ preventScroll: true });
}
// flutua sozinho (inclina e sobe devagar); puxado, segue o dedo como preso por um elástico (nunca passa de uns 40% do próprio tamanho), estica na direção
// do puxão e, solto, volta com mola. Expressões: quem usa muda ic._pose (para onde olha: x, y, rx, ry, rz; `pensa` olha em volta) e dá empurrões com ic._pulso
/* O disco de vidro com a foto da pessoa (pedido do Nathan, 28/12/2026): grosso como a placa do Face ID, com a mesma física (bvFaceLigar), só que redondo.
   A foto fica no meio do vidro, e a borda puxa as cores dela, como vidro de verdade. Sem foto, a inicial. Nada de brilho por cima do rosto nem o Cifrão ali dentro (recusados). */
function discoVidro(p, img) {
  const a = p && p.avatar, foto = a && a.tipo === 'foto', tem = a && a.tipo, dentro = tem ? avatarHtml(p) : `<b>${esc(String((p && p.nome) || 'C').trim().charAt(0).toUpperCase())}</b>`;
  const im = img && `<span class="av"><img src="${img}" alt=""></span>`; // img: outra figura no lugar da pessoa (a bandeira, em País e idioma)
  return `<div class="bv-fid-ic dv" aria-hidden="true">${[7, 6, 5, 4, 3, 2, 1].map((z) => `<i class="dv-l" style="--z:${z}"></i>`).join('')}<i class="dv-r">${im || (foto ? avatarHtml(p) : '')}</i><i class="dv-f">${im || dentro}</i><i class="dv-v"></i></div>`;
}
function bvFaceLigar(ic) {
  if (!ic) return; // a tela trocou antes de ligar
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
