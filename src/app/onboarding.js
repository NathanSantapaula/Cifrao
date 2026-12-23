/* Onboarding: uma conversa com o Cifrão, do primeiro "Oi" à compra. Vale para quem toca em "Descobrir meu plano" (ainda sem conta) e para quem acabou de criar uma.
   A ideia: ele fala pelo dinheiro da pessoa. É gigante, sai pelo canto da tela, digita o que diz e muda com o que ouve: quanto mais dinheiro fica com ela, mais inteiro ele é.
   Conta quanto vai passar por ela em 10 anos e quanto fica (e se desfaz), refaz-se quando ela deixa ficar mais, fecha um acordo, pede para enxergar os bancos,
   monta o app dela na frente dela e mostra o que falta destravar. Quem não tem conta cria uma ali (bvEmailAbrir) e segue para o pagamento.
   Regras da tela (pedido do Nathan): ele espia inclinado pela borda, texto e controles embaixo, fundo quase preto com a luz vindo dele; uma frase curta por vez, sem subtítulo, sem barra de progresso e sem botão de voltar à vista (voltar = arrastar para a direita, Esc ou o botão do leitor de tela).
   O corpo, o clima e a luz são da cena (onboarding-cena.js); aqui ficam o roteiro (ONB_PASSOS), a digitação e os controles.
   Respostas em S.ob (core.js: obGuarda guarda no aparelho, initOb traz de volta, finishOb grava no perfil). Cálculo em E.mapaFinanceiro (testado).
   A tela (ONB.el) é uma só e sobrevive ao render(): onboardingHtml desenha só o lugar e onbLigar, no drawAll, põe a tela nele.
   O teste de perfil de investidor não faz parte dele: com S.ob.quiz, a mesma conversa faz só o teste (refazerPerfil, em painel.js). */
'use strict';
// o que acontece com o dinheiro: [resposta dela, o que ele responde, plano que resolve, a linha da oferta]
const ONB_TRAVAS = {
  gasto: ['Some e eu nem vejo', 'Eu sei. Eu *sumo* rápido.', 'investidor', 'Nenhum gasto some de novo.'],
  sobra: ['Paga as contas e acaba', 'Falta alguém me dar um *destino*.', 'investidor', 'Tudo à vista, para sobrar todo mês.'],
  para: ['Começo a cuidar e paro', 'Desta vez, *eu* cuido.', 'investidor', 'Funciona mesmo quando você esquece.'],
  onde: ['Fica parado', 'Parado, eu *não cresço*.', 'completo', 'Seu dinheiro sai do lugar.'] };
// para quê: [rótulo, objeto 3D, "o seu..." no app montado]
const ONB_QUERO = { calma: ['Ter calma', 'reserva', 'Sua reserva'], casa: ['Minha casa', 'imovel', 'Sua casa'], viagem: ['Viajar', 'viagem', 'Sua viagem'], livre: ['Ser livre', 'independencia', 'Sua liberdade'], familia: ['Minha família', 'filhos', 'Sua família'] };
const ONB_BANCOS = ['nubank', 'itau', 'inter', 'bradesco', 'santander', 'bb', 'caixa', 'c6', 'picpay', 'mercadopago', 'btg', 'xp'];
const ONB_RET = 8; // hipótese conservadora do rendimento, em % ao ano
const ONB_CURVA = 'cubic-bezier(.22, 1, .32, 1)';
let ONB = null;
const ONB_PAROU = {}; // a conversa mudou de rumo no meio de uma fala (voltar, sair): quem esperava para aqui
const onbImg = (k) => `assets/img/o3/${k}.png?v=4`;
const onbCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const onbLargo = () => innerWidth >= 900;
const onbSom = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); };
const onbVibra = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
const nf0 = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const onbR = (v) => 'R$ ' + nf0(v); // aqui o olho não vale: são os números que a pessoa acabou de escolher
const onbMil = (v) => (v >= 999500 ? `R$ ${String(+(v / 1e6).toFixed(1)).replace('.', ',')} ${v >= 1.95e6 ? 'milhões' : 'milhão'}` : v >= 10000 ? `R$ ${nf0(v / 1000)} mil` : onbR(v));
const onbMapa = () => E.mapaFinanceiro({ valor: 0, patrimonio: S.ob.patrimonio, hoje: S.ob.hoje, renda: S.ob.renda, retorno: ONB_RET });
// quanto do trabalho da pessoa um valor custa (220 horas por mês)
const onbTrabalho = (v) => { const h = v / (S.ob.renda / 220); return h < 1 ? `${Math.max(1, Math.round(h * 60))} minutos` : h < 1.5 ? '1 hora' : `${Math.round(h)} horas`; };
const obPn = (o) => String(o.nome || '').trim().split(/\s+/)[0] || '';

/* ---------- onde ele fica: inclinado no canto, no tamanho em que dá para entender a forma dele inteira (posição escolhida pelo Nathan: `espia`).
   Não repete lugar tela após tela e não aparece em todas: sai de cena (`fora`) quando o foco são os objetos, os bancos ou o celular montado.
   x em meias larguras da tela, y em unidades da cena (a tela tem 3,2 de altura), s = tamanho. [celular, computador] ---------- */
const ONB_POSE = {
  fora: [{ x: 2.2, y: 1.05, s: .74, ry: -.7, rx: .05, rz: 1.1 }, { x: 1.4, y: .5, s: 1.1, ry: -.7, rx: .05, rz: 1 }],
  espia: [{ x: .7, y: .82, s: .73, ry: -.16, rx: .05, rz: .56 }, { x: .62, y: .16, s: 1.12, ry: -.16, rx: .04, rz: .5 }],
  oi: [{ x: .08, y: .5, s: .92, ry: -.08, rx: .04, rz: .1 }, { x: .5, y: 0, s: 1.24, ry: -.1, rx: .03, rz: .12 }], // de frente, inteiro
  outro: [{ x: -.5, y: .84, s: .72, ry: .16, rx: .05, rz: -.42 }, { x: .4, y: .3, s: 1.02, ry: .06, rx: .04, rz: -.3 }], // do outro lado
  timido: [{ x: .98, y: .74, s: .73, ry: -.34, rx: .04, rz: .78 }, { x: .82, y: .1, s: 1.12, ry: -.32, rx: .04, rz: .7 }], // recua
  centro: [{ x: .2, y: .62, s: .86, ry: -.1, rx: .04, rz: .22 }, { x: .5, y: .05, s: 1.24, ry: -.12, rx: .03, rz: .22 }],
  cai: [{ x: .06, y: .5, s: .98, ry: -.1, rx: 0, rz: .12 }, { x: .5, y: 0, s: 1.3, ry: -.12, rx: 0, rz: .12 }],
  atras: [{ x: .94, y: .84, s: .86, ry: -.26, rx: .05, rz: .54 }, { x: .84, y: .42, s: .98, ry: -.2, rx: .04, rz: .56 }],
};
const onbLugar = (n) => { const p = ONB_POSE[n][+onbLargo()]; return innerHeight < 720 && !onbLargo() ? Object.assign({}, p, { y: p.y + .1, s: p.s * .9 }) : p; }; // tela baixa: menor e mais alto, para o braço não passar atrás da fala
// onde a fala começa na tela (px): a cena mantém o Cifrão acima disso. No computador ela fica ao lado dele
const onbTopo = () => { if (!ONB || onbLargo()) return 0; let m = 1e9; for (const h of [ONB.fala, ONB.sob, ONB.uso]) for (const x of h.children) if (!x.classList.contains('sai') && !x.inert && x.offsetHeight) m = Math.min(m, x.getBoundingClientRect().top); return m === 1e9 ? 0 : m - ONB.el.getBoundingClientRect().top; };
const onbPose = (n, k) => ONB.cena.pose(onbLugar(n), k);

/* ---------- roteiro: cada passo fala, pede e guarda ---------- */
const ONB_PASSOS = [
  { id: 'oi', faz: async (c) => { const C = ONB.cena, n = obPn(S.ob); C.ja(ONB_POSE.fora[+onbLargo()]); C.expr('dormindo'); C.clima('fundo', 1, .9); await c.pausa(500); onbSom('ab-sobe'); onbPose('oi', 11); await c.pausa(1250); C.expr('calmo'); C.gesto('desperta'); await c.pausa(820); onbSom('cifrao'); await c.pausa(700);
    C.expr('calmo'); C.clima('azul'); await c.diz(n && S.user ? `Oi, ${n}.` : 'Oi.'); await c.pausa(620); onbPose('espia', 14); await c.diz('Eu sou o *Cifrão*.'); await c.pausa(800); await c.diz('Hoje eu falo pelo *seu dinheiro*.'); await c.pausa(1150); } },
  { id: 'nome', pula: () => !!(S.profile && S.profile.nome) && !S.ob.pediuNome, faz: async (c) => { onbPose('espia'); ONB.cena.expr('curioso'); await c.diz('Como eu te chamo?'); S.ob.nome = await c.campo(); S.ob.pediuNome = 1; ONB.cena.expr('feliz'); ONB.cena.salta(); onbSom('bom'); await c.diz(`Prazer, *${obPn(S.ob)}*.`); await c.pausa(900); } },
  { id: 'trava', faz: async (c) => { onbPose('outro'); ONB.cena.expr('atento'); await c.diz('Quando eu chego na sua conta, *o\u00a0que acontece?*'); S.ob.trava = await c.opcoes(Object.entries(ONB_TRAVAS).map(([k, t]) => [k, t[0]])); onbPose('timido'); ONB.cena.expr('serio'); await c.diz(ONB_TRAVAS[S.ob.trava][1]); await c.pausa(1250); } },
  { id: 'renda', faz: async (c) => { onbPose('espia'); ONB.cena.expr('calmo'); await c.diz('Quanto de mim *chega* todo mês?'); await c.regua({ lista: onbFaixas([1000, 10000, 250], [10000, 30000, 1000], [30000, 200000, 5000]), v: +S.ob.renda || 5000, min: 100, usa: (v) => { S.ob.renda = v; }, mes: 1 }, ['Prefiro não dizer', () => { S.ob.renda = 0; }]); } },
  { id: 'fica', faz: async (c) => { onbPose('centro'); ONB.cena.expr('curioso'); const r = S.ob.renda; await c.diz('E quanto *fica* com você?');
    const st = r ? E.degraus(10, 1e6).find((x) => /^(1|2|25|5)0*$/.test(x) && x >= r / 60) || 10 : 0;
    await c.regua({ lista: r ? Array.from({ length: Math.floor(r * .9 / st) + 1 }, (_, i) => i * st) : [0].concat(E.degraus(50, 5e4)), v: S.ob.hoje == null || S.ob.hoje === '' ? (r ? Math.round(r * .15 / st) * st : 0) : +S.ob.hoje, zero: 'Nada, por enquanto', mes: 1, usa: (v) => { S.ob.hoje = v; if (r) S.ob.gastos = Math.max(0, r - v); const f = Math.min(1, v / ((r || 6000) * .3)); ONB.cena.some((1 - f) * .56, 5); ONB.cena.expr(f < .12 ? 'triste' : f > .75 ? 'feliz' : 'curioso'); } }); ONB.cena.some(0); } },
  { id: 'guardado', faz: async (c) => { onbPose('outro'); ONB.cena.some(0); ONB.cena.expr('calmo'); await c.diz('E já tem algo *guardado?*'); await c.regua({ lista: [0].concat(E.degraus(100, 5e6)), v: +S.ob.patrimonio || 0, zero: 'Começando do zero', usa: (v) => { S.ob.patrimonio = v; } }); } },
  { id: 'quero', faz: async (c) => { onbPose('fora', 16); ONB.cena.expr('atento'); await c.diz('E você me quer *para quê?*'); S.ob.quero = await c.objetos(); S.ob.focos = [S.ob.quero]; onbPose('centro'); ONB.cena.expr('feliz'); ONB.cena.salta(); await c.diz('Gostei.'); await c.pausa(800); } },
  { id: 'verdade', faz: onbVerdade },
  { id: 'virada', faz: onbVirada },
  { id: 'acordo', faz: async (c) => { onbPose('oi', 16); ONB.cena.clima('azul'); ONB.cena.some(0); ONB.cena.expr('calmo'); await c.diz(`${obPn(S.ob) ? `${obPn(S.ob)}, é` : 'É'} um *acordo?*`); await c.segura(); ONB.cena.expr('feliz'); ONB.cena.gesto('estrelinha'); ONB.cena.clima('vira'); S.ob.firmou = Date.now(); await c.diz('*Fechado.*'); await c.pausa(1300); ONB.cena.perto(0); } },
  { id: 'ver', faz: async (c) => { onbPose('espia', 22); ONB.cena.clima('azul'); ONB.cena.expr('curioso'); await c.diz('Agora me deixa *enxergar*.');
    const sim = await c.cartao({ t: 'Ver os seus bancos', d: 'Assim eu vejo cada gasto sem você anotar nada.', sim: 'Permitir', nao: 'Agora não', nota: 'Só leitura. Eu nunca mexo no seu dinheiro.', mais: ['Saiba mais', 'É o Open Finance, regulado pelo Banco Central. Você autoriza no app do banco e desliga quando quiser. A conexão automática é do plano Investidor.'] });
    S.ob.ver = sim; if (!sim) { S.ob.inst = []; ONB.cena.expr('triste'); await c.diz('Tudo bem. Você liga depois.'); await c.pausa(900); } } },
  { id: 'bancos', pula: () => !S.ob.ver, faz: async (c) => { onbPose('fora', 16); ONB.cena.expr('atento'); await c.diz('Quais são os *seus?*'); await c.bancos(); ONB.cena.expr('feliz'); } },
  { id: 'monta', faz: onbMontaApp },
  { id: 'oferta', faz: onbOferta },
];
const ONB_QUIZ = E.QUIZ.map((q, k) => ({ id: 'q' + k, faz: async (c) => { onbPose(k % 2 ? 'outro' : 'espia'); if (!k) ONB.cena.clima('azul'); ONB.cena.expr(k % 2 ? 'curioso' : 'atento'); await c.diz(q.q, { menor: true }); S.ob.resp[k] = +await c.opcoes(q.o.map(([t], i) => [String(i), t])); } }))
  .concat([{ id: 'perfil', faz: async (c) => { const pf = E.PERFIS[(S.ob.perfil = E.scorePerfil(S.ob.resp)).resultado]; onbPose('espia'); ONB.cena.expr('feliz'); ONB.cena.salta(); await c.diz(`Seu perfil é *${pf.nome.toLowerCase()}*.`); await c.pausa(500); await c.diz(pf.desc, { mais: true, menor: true }); await c.botao('Salvar meu perfil', { nota: 'Questionário simplificado. Não substitui a análise de adequação da assessoria.' }); onbPerfilSalva(); throw ONB_PAROU; } }]);
const onbLista = () => (S.ob.quiz ? ONB_QUIZ : ONB_PASSOS);

/* a verdade: o que vai passar por ela em 10 anos e o que fica. O número cai e ele se desfaz junto, na mesma proporção */
async function onbVerdade(c) {
  const C = ONB.cena, P = onbMapa(), fica = P.em(S.ob.hoje), passa = P.passa, bom = passa ? fica >= passa * .4 : S.ob.hoje >= 1500; onbPose('centro'); C.some(0); C.clima('fundo'); C.expr('serio'); await c.diz('Deixa eu fazer uma conta.'); await c.pausa(700); let de = 0;
  if (passa) { await c.diz('Em 10 anos, *passam* por você'); C.expr('surpreso'); await c.numero(0, passa, 1500); de = passa; await c.pausa(1300); }
  await c.diz(passa ? 'No ritmo de hoje, *ficam*' : 'No ritmo de hoje, em 10 anos eu viro', { fica: true }); if (!bom) { C.clima('brasa'); C.expr('chora'); onbSom('serio'); C.some(Math.max(.4, Math.min(.68, 1 - (passa ? fica / passa : S.ob.hoje / 2500))), 1.1); onbPose('cai', 8); } else C.expr('feliz'); onbVibra(24);
  await c.numero(de, fica, 1900, bom ? 'bom' : 'mau'); await c.pausa(500); await c.botao(bom ? 'Dá para ir além?' : 'Dá para mudar isso?', { nota: onbSim() });
}
const onbSim = () => `Simulação a ${ONB_RET}% ao ano. Não é promessa de rentabilidade.`;
/* a virada: cada real a mais que fica o refaz na hora */
async function onbVirada(c) {
  const C = ONB.cena, P = onbMapa(), L = P.lista, topo = L[L.length - 1] || 1, sug = P.sugerido; C.clima('azul'); C.expr('curioso'); C.some(.4, 1.6); onbPose('espia', 14); await c.diz('*Dá.*'); await c.pausa(700); await c.diz('Quanto você me deixa *ficar?*');
  await c.regua({ lista: L, v: L.includes(+S.ob.metaAporte) ? +S.ob.metaAporte : sug, min: 10, mes: 1, futuro: (v) => onbMil(P.em(v)), usa: (v) => { S.ob.metaAporte = v; const f = Math.min(1, v / Math.max(sug * 1.4, 1)); C.some((1 - f) * .66, 5); C.expr(v >= sug ? 'feliz' : 'curioso'); C.clima(v >= sug ? 'vira' : 'azul'); } }, null, onbSim()); if (topo) C.some(0);
}

/* ---------- o motor da conversa ---------- */
function onbDesliza(muda) {
  const L = [ONB.fala, ONB.sob], de = L.map((x) => x.getBoundingClientRect().top); muda(); if (onbCalmo()) return;
  L.forEach((x, i) => { const d = de[i] - x.getBoundingClientRect().top; if (Math.abs(d) > 1) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 640, easing: ONB_CURVA }); });
}
const onbDe = (id) => onbLista().find((p) => p.id === id);
async function onbVai(id) {
  const v = ++ONB.vez, p = onbDe(id); ONB.id = id; S.ob.passo = id; obGuarda(); ONB.el.dataset.passo = id; onbUsoSai(); if (!['monta', 'oferta'].includes(id)) { ONB.el.classList.remove('com-cel', 'vende', 'par'); ONB.cel.innerHTML = ''; }
  if (id !== 'oi' && !ONB.acesa) ONB.cena.clima('azul'); ONB.acesa = true;
  try { await p.faz(onbCtx(v)); if (ONB && v === ONB.vez) onbSegue(); } catch (e) { if (e !== ONB_PAROU) throw e; }
}
function onbSegue() { const L = onbLista(); let i = L.findIndex((p) => p.id === ONB.id) + 1; while (L[i] && L[i].pula && L[i].pula()) i++; if (L[i]) onbVai(L[i].id); }
function onbVolta() {
  const L = onbLista(); let i = L.findIndex((p) => p.id === ONB.id) - 1; while (i >= 0 && L[i].pula && L[i].pula()) i--; if (i === 0 && !S.ob.quiz) i = -1; // a abertura não se repete
  if (i >= 0) { onbSom('volta'); ONB.cena.some(0); ONB.cena.perto(0); return onbVai(L[i].id); }
  if (S.ob.quiz) { onbSome(); S.ob = null; S.screen = 'app'; render(); } else if (!S.user) { onbSome(); S.ob = null; S.profile = null; S.screen = 'landing'; render(); const t = document.querySelector('.bv-trilho'); if (t) t.scrollLeft = t.scrollWidth; }
}
function onbUsoSai() { onbDesliza(() => { ONB.el.classList.remove('meio'); [ONB.uso, ONB.sob].forEach((h) => [...h.children].forEach((x) => { if (!onbCalmo()) { x.style.bottom = `${h.getBoundingClientRect().bottom - x.getBoundingClientRect().bottom}px`; } x.inert = true; if (onbCalmo()) return x.remove(); x.style.pointerEvents = 'none'; x.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(14px)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = () => x.remove(); })); }); }
// o que cada passo pode fazer. Toda espera confere se a conversa ainda é a mesma
function onbCtx(v) {
  const vivo = async (pr) => { const r = await pr; if (!ONB || v !== ONB.vez) throw ONB_PAROU; return r; };
  const poe = (html, onde = ONB.uso) => { const d = document.createElement('div'); d.className = 'onb-u'; d.innerHTML = html; onbDesliza(() => { ONB.el.classList.toggle('meio', !!d.querySelector('.onb-obs, .onb-bcs')); onde.append(d); }); 
    if (!onbCalmo()) (d.querySelectorAll('[data-e]').length ? [...d.querySelectorAll('[data-e]')] : [d]).forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(26px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: i * 65, easing: ONB_CURVA, fill: 'backwards' })); return d; };
  const espera = (d, liga) => vivo(new Promise((ok) => liga(d, ok)).then((r) => { if (ONB && v === ONB.vez) onbUsoSai(); return r; }));
  const ir = `<button type="button" class="onb-ir" data-e aria-label="Continuar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.500 6l6 6-6 6"/></svg></button>`;
  return {
    diz: (t, o) => vivo(onbDiz(v, t, o)),
    pausa: (ms) => vivo(new Promise((ok) => { const f = () => { clearTimeout(k); if (ONB) ONB.toque = null; ok(); }, k = setTimeout(f, onbCalmo() ? Math.min(ms, 500) : ms); ONB.toque = f; })),
    numero: (de, ate, ms, cls = '') => { let n = ONB.fala.querySelector('.onb-mega'); if (!n) { n = document.createElement('p'); n.className = 'onb-mega'; ONB.fala.append(n); } else ONB.fala.append(n); n.dataset.k = cls; return vivo(onbConta(n, de, ate, ms)); },
    campo: () => espera(poe(`<form class="onb-campo"><input type="text" autocomplete="given-name" autocapitalize="words" enterkeyhint="go" maxlength="40" placeholder="Seu nome" aria-label="Seu nome" value="${esc(S.ob.nome || '')}">${ir}</form>`, ONB.sob), (d, ok) => { const f = d.firstElementChild, i = f.firstElementChild, ve = () => { f.classList.toggle('tem', i.value.trim().length > 1); const r = i.getBoundingClientRect(); ONB.cena.olha(r.left + Math.min(r.width, i.value.length * 20), r.top); };
      i.addEventListener('input', () => { ve(); onbSom('dente', i.value.length); }); i.addEventListener('focus', ve); i.addEventListener('blur', () => { if (typeof bvSolta === 'function') bvSolta(); }); ve(); if (matchMedia('(pointer: fine)').matches) i.focus({ preventScroll: true });
      f.querySelector('.onb-ir').addEventListener('click', () => f.requestSubmit()); f.addEventListener('submit', (e) => { e.preventDefault(); const x = i.value.trim(); if (x.length < 2) { onbSom('erro'); onbNega(f); return i.focus(); } i.blur(); onbSom('ok'); ok(x); }); }),
    opcoes: (L) => espera(poe(`<div class="onb-ops" role="group" aria-label="Respostas">${L.map(([k, t]) => `<button type="button" class="onb-op" data-e data-v="${k}"><span>${esc(t)}</span><i aria-hidden="true">${I.check}</i></button>`).join('')}</div>`), onbUm),
    objetos: () => espera(poe(`<div class="onb-obs" role="group" aria-label="Para quê">${Object.entries(ONB_QUERO).map(([k, o], i) => `<button type="button" class="onb-ob" data-e data-v="${k}" style="--i:${i}"><img src="${onbImg(o[1])}" alt="" draggable="false"><b>${o[0]}</b></button>`).join('')}</div>`), onbUm),
    botao: (t, o = {}) => espera(poe(`${onbBt(t)}${o.nota ? `<p class="onb-nota" data-e>${o.nota}</p>` : ''}`), (d, ok) => { d.querySelector('button').addEventListener('click', () => { onbSom('ok'); onbVibra(8); ok(); }, { once: true }); }),
    regua: (R, pular, nota) => { const n = poe(`<label class="onb-num"><small>R$</small><input inputmode="numeric" autocomplete="off" enterkeyhint="done" aria-label="Valor em reais">${R.mes ? '<small class="m">/mês</small>' : ''}</label><span class="onb-zero"></span>`, ONB.sob);
      return espera(poe(`${R.futuro ? '<p class="onb-fut" data-e aria-live="polite">Em 10 anos <b></b></p>' : ''}<div class="onb-rg" data-e><div class="onb-tr" role="slider" tabindex="0" aria-label="Arraste para mudar o valor"><div class="onb-tk"></div></div></div><div class="onb-pe2">${pular ? `<button type="button" class="onb-lk" data-e data-pula>${esc(pular[0])}</button>` : nota ? `<p class="onb-nota" data-e>${nota}</p>` : '<span></span>'}${ir}</div>`), (d, ok) => { onbReguaLiga(ONB.el, n, d, R);
        d.querySelector('.onb-ir').addEventListener('click', () => { onbSom('ok'); onbVibra(8); ok(); }); if (pular) d.querySelector('[data-pula]').addEventListener('click', () => { pular[1](); onbSom('vira'); ok(); }); }); },
    segura: () => espera(poe(`<button type="button" class="onb-selo" data-e aria-label="Segure para fechar o acordo"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56"/><circle class="v" cx="60" cy="60" r="56" pathLength="100"/></svg><b>${onbR(S.ob.metaAporte)}</b><small>por mês</small></button><p class="onb-seg" data-e aria-hidden="true">Segure para fechar</p>`), onbSegura),
    cartao: (o) => espera(poe(onbCartaoHtml(o)), onbCartaoLiga),
    bancos: () => espera(poe(`<div class="onb-bcs" role="group" aria-label="Seus bancos">${ONB_BANCOS.map((k) => `<button type="button" class="onb-bc" data-e role="checkbox" aria-checked="${(S.ob.inst || []).includes(k)}" data-v="${k}" aria-label="${esc(instDe(k)[1])}">${instIcone(k)}</button>`).join('')}</div>${onbBt('São esses', 'data-ok')}`), (d, ok) => { const go = d.querySelector('[data-ok]'), ve = () => go.classList.toggle('ap', !(S.ob.inst || []).length); ve();
      d.addEventListener('click', (e) => { const b = e.target.closest('.onb-bc'); if (b) { const L = S.ob.inst = S.ob.inst || [], i = L.indexOf(b.dataset.v); if (i < 0) L.push(b.dataset.v); else L.splice(i, 1); b.setAttribute('aria-checked', i < 0); onbSom(i < 0 ? 'encaixa' : 'desliga'); onbVibra(6); const r = b.getBoundingClientRect(); ONB.cena.olha(r.left, r.top); obGuarda(); return ve(); }
        if (e.target.closest('[data-ok]')) { if (!(S.ob.inst || []).length) { onbSom('erro'); return onbNega(d.firstElementChild); } onbSom('ok'); ok(); } }); }),
    poe, vivo,
  };
}
const onbBt = (t, at) => `<button type="button" class="onb-cta" data-e ${at || ''}>${esc(t)}</button>`;
const onbNega = (el) => el.animate([0, -8, 6, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 340 });
// escolha única: a tocada acende, as outras apagam e a conversa segue
function onbUm(d, ok) {
  d.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-v]'); if (b) { const r = b.getBoundingClientRect(); ONB.cena.olha(r.left + r.width / 2, r.top + r.height / 2); } });
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b || d.dataset.ja) return; d.dataset.ja = 1; b.classList.add('eleita'); d.firstElementChild.classList.add('tem'); onbSom('ok'); onbVibra(10); ONB.cena.aperta(); const r = b.getBoundingClientRect(); ONB.cena.olha(r.left + r.width / 2, r.top); setTimeout(() => ok(b.dataset.v), onbCalmo() ? 60 : 430); });
}
/* a digitação: a frase inteira já ocupa o lugar dela (nada pula de linha) e as letras acendem no ritmo de quem fala, com pausa na pontuação. Tocar na tela termina a frase */
function onbDiz(v, txt, o = {}) {
  const F = ONB.fala, calmo = onbCalmo(); [...F.children].forEach((x) => { if (o.fica && x.classList.contains('onb-mega')) return; if (o.mais) return x.classList.add('foi'); if (calmo || x.classList.contains('sai')) return x.remove(); x.classList.add('sai'); const r = x.offsetTop; x.style.top = r + 'px'; x.animate([{ opacity: getComputedStyle(x).opacity, transform: 'none' }, { opacity: 0, transform: 'translateY(-18px)' }], { duration: 240, easing: 'ease-in', fill: 'forwards' }).onfinish = () => x.remove(); });
  const p = document.createElement('p'); p.className = 'onb-l' + (o.menor ? ' menor' : o.oferta ? ' of' : ''); let forte = false; const limpo = txt.replace(/\*/g, '');
  p.innerHTML = `<span class="hp-sr">${esc(limpo)}</span><span aria-hidden="true">${txt.split(' ').map((w) => { let h = ''; for (const ch of w) { if (ch === '*') { forte = !forte; continue; } h += `<i${forte ? ' class="f"' : ''}>${esc(ch)}</i>`; } return `<u>${h}</u>`; }).join(' ')}</span><em class="onb-cur" aria-hidden="true"></em>`;
  const m = F.querySelector('.onb-mega:not(.sai)'); onbDesliza(() => { if (o.fica && m) F.insertBefore(p, m); else F.append(p); }); const L = [...p.querySelectorAll('i')], cur = p.querySelector('.onb-cur'); const tempo = []; let t = calmo ? 0 : 200;
  L.forEach((i) => { tempo.push(t); t += calmo ? 0 : (o.menor ? 17 : 31) + (/[.?!:]/.test(i.textContent) ? 150 : i.textContent === ',' ? 170 : 0) + ((i.textContent.charCodeAt(0) * 7) % 13); });
  const leva = (i) => { cur.style.transform = `translate(${i.offsetLeft + i.offsetWidth + 3}px, ${i.offsetTop}px)`; cur.style.height = i.offsetHeight + 'px'; }; cur.style.height = L[0].offsetHeight + 'px'; cur.style.transform = `translate(${L[0].offsetLeft}px, ${L[0].offsetTop}px)`;
  return new Promise((ok) => { let k = 0, t0 = 0, corre = false; ONB.toque = () => { corre = true; }; ONB.cena.fala(1); onbSom('ia-fala');
    const fim = () => { ONB.cena.fala(0); if (ONB) ONB.toque = null; p.classList.add('dito'); if (!o.mais) ONB.cena.frente(); ok(); };
    const anda = (agora) => { if (!ONB || v !== ONB.vez) return ok(); t0 = t0 || agora; const de = k; while (k < L.length && (corre || calmo || agora - t0 >= tempo[k])) L[k++].classList.add('on'); if (k > de) { leva(L[k - 1]); const r = L[k - 1].getBoundingClientRect(); ONB.cena.olha(r.left, r.top); } if (k >= L.length) return setTimeout(fim, corre || calmo ? 0 : 120); requestAnimationFrame(anda); }; requestAnimationFrame(anda); });
}
function onbConta(n, de, ate, ms) {
  return new Promise((ok) => { if (onbCalmo()) { n.textContent = onbMil(ate); return ok(); } let t0 = 0, corre = false, d = 0; ONB.toque = () => { corre = true; };
    const q = (t) => { if (!ONB || !n.isConnected) return ok(); t0 = t0 || t; const x = corre ? 1 : Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - x, 4); n.textContent = onbMil(de + (ate - de) * e); const k = Math.floor(e * 14); if (k !== d) { d = k; onbSom('vidrinho', { h: ate > de ? e : 1 - e }); onbVibra(3); } if (x < 1) return requestAnimationFrame(q); ONB.toque = null; n.classList.remove('bate'); void n.offsetWidth; n.classList.add('bate'); ok(); }; requestAnimationFrame(q); });
}
const onbFaixas = (...F) => F.flatMap(([a, b, st], k) => Array.from({ length: Math.round((b - a) / st) + (k === F.length - 1 ? 1 : 0) }, (_, i) => a + i * st));
// a régua: rolagem do próprio celular (com inércia) encaixando em cada traço; o número também pode ser digitado
function onbReguaLiga(raiz, num, d, R) {
  const tr = d.querySelector('.onb-tr'), tk = tr.firstElementChild, inp = num.querySelector('input'), zero = num.querySelector('.onb-zero'), fut = d.querySelector('.onb-fut b'), L = R.lista, P = 13; let i = -1, surdo = 0;
  tk.innerHTML = L.map((v) => `<i${/^[125]0*$/.test(String(v)) || !v ? ' class="g"' : ''}></i>`).join('');
  const mostra = (v) => { const t = nf0(v); inp.value = t; inp.style.width = `${t.replace(/\./g, '').length * .58 + (t.split('.').length - 1) * .25 + .1}em`; num.querySelector('.onb-num').style.setProperty('--n', Math.max(6, t.length)); zero.textContent = v || !R.zero ? '' : R.zero; if (fut) fut.textContent = R.futuro(v); tr.setAttribute('aria-valuetext', v || !R.zero ? `R$ ${t}` : R.zero); };
  const perto = (v) => { let b = 0; L.forEach((x, k) => { if (Math.abs(x - v) < Math.abs(L[b] - v)) b = k; }); return b; };
  const vai = (k, suave) => { surdo = performance.now() + 60; tr.scrollTo({ left: k * P, behavior: suave && !onbCalmo() ? 'smooth' : 'auto' }); };
  const pega = (k, som) => { if (k === i) return; i = k; mostra(L[k]); R.usa(L[k]); if (som) { onbSom('dente', L[k]); onbVibra(3); } };
  tr.setAttribute('aria-valuemin', 0); tr.setAttribute('aria-valuemax', L.length - 1); i = perto(R.v); mostra(R.v); R.usa(R.v); vai(i); requestAnimationFrame(() => vai(i)); // a largura só existe depois de entrar na página
  tr.addEventListener('scroll', () => { const k = Math.max(0, Math.min(L.length - 1, Math.round(tr.scrollLeft / P))); tr.setAttribute('aria-valuenow', k); if (performance.now() < surdo || document.activeElement === inp) return; pega(k, true); }, { passive: true });
  tr.addEventListener('keydown', (e) => { const p = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!p) return; e.preventDefault(); const k = Math.max(0, Math.min(L.length - 1, i + p)); pega(k, true); vai(k); });
  let m = null; tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; m = { x: e.clientX, s: tr.scrollLeft }; tr.setPointerCapture(e.pointerId); tr.classList.add('pega'); }); // no computador, arrasta com o mouse
  tr.addEventListener('pointermove', (e) => { if (m) tr.scrollLeft = m.s + m.x - e.clientX; }); const solta = () => { if (!m) return; m = null; tr.classList.remove('pega'); vai(i, true); }; tr.addEventListener('pointerup', solta); tr.addEventListener('pointercancel', solta);
  inp.addEventListener('focus', () => inp.select()); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
  inp.addEventListener('input', () => { const v = Math.min(1e8, +inp.value.replace(/\D/g, '') || 0); mostra(v); R.usa(v); i = -1; vai(perto(v)); });
  inp.addEventListener('blur', () => { if (R.min && +inp.value.replace(/\D/g, '') < R.min) { mostra(R.min); R.usa(R.min); vai(perto(R.min)); } if (typeof bvSolta === 'function') bvSolta(); });
}
/* fechar o acordo: enquanto a pessoa segura, ele se aproxima e a luz cresce */
function onbSegura(d, ok) {
  const b = d.querySelector('.onb-selo'), arco = b.querySelector('.v'), seg = d.querySelector('.onb-seg'), base = onbLugar('oi'); let p = 0, on = false, raf = 0, ant = 0, passo = 0, feito = false;
  const fecha = () => { feito = true; cancelAnimationFrame(raf); arco.style.strokeDashoffset = 0; b.classList.add('ok'); seg.textContent = 'Fechado'; onbSom('sonho-ok'); onbVibra(40); setTimeout(ok, onbCalmo() ? 200 : 520); };
  const quadro = (t) => { if (!ONB || !b.isConnected) return; const dt = Math.min(120, t - (ant || t)); ant = t; p = Math.max(0, Math.min(1, p + (on ? dt / 1400 : -dt / 420))); const k = Math.floor(p * 12); if (on && k > passo) { onbSom('vidrinho', { h: p }); onbVibra(4 + k); } passo = k; arco.style.strokeDashoffset = 100 - p * 100; ONB.cena.perto(p); ONB.cena.pose({ s: base.s * (1 + p * .16) }, 40); if (p >= 1) return fecha(); raf = on || p > 0 ? requestAnimationFrame(quadro) : 0; if (!raf) ant = 0; };
  const aperta = (v) => { if (feito || on === v) return; on = v; b.classList.toggle('aperta', v); seg.textContent = v ? 'Continue' : 'Segure para fechar'; ONB.cena.expr(v ? 'atento' : 'calmo'); ant = 0; if (!raf) raf = requestAnimationFrame(quadro); if (v) onbSom('pega'); };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; b.setPointerCapture(e.pointerId); aperta(true); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((x) => b.addEventListener(x, () => aperta(false))); b.addEventListener('contextmenu', (e) => e.preventDefault()); b.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aperta(true); } }); b.addEventListener('keyup', () => aperta(false)); b.addEventListener('click', (e) => { if (!e.detail && !feito && !on) fecha(); }); // leitor de tela: um toque fecha
}

/* ---------- pedido de permissão: cartão com o anel aceso e a seta no botão que resolve (usado aqui e depois da conta, em bvPronto) ---------- */
function onbCartaoHtml(o) {
  return `<div class="onb-pd"><div class="onb-pd-c" data-e><i class="onb-pd-an" aria-hidden="true"></i><b>${esc(o.t)}</b><p>${esc(o.d)}</p><div class="onb-pd-b"><button type="button" data-pd="nao">${esc(o.nao)}</button><button type="button" class="s" data-pd="sim">${esc(o.sim)}</button></div>
      <svg class="onb-pd-s" viewBox="0 0 90 84" aria-hidden="true"><path pathLength="100" d="M6 78C40 80 66 58 66 14"/><path pathLength="100" d="M52 26 66 10 79 27"/></svg></div>
    <p class="onb-pd-n" data-e>${esc(o.nota)}${o.mais ? ` <button type="button" class="onb-lk" data-pd="mais" aria-expanded="false">${esc(o.mais[0])}</button>` : ''}</p>${o.mais ? `<p class="onb-pd-m" hidden>${esc(o.mais[1])}</p>` : ''}</div>`;
}
function onbCartaoLiga(d, ok) {
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-pd]'); if (!b || d.dataset.ja) return; if (b.dataset.pd === 'mais') { const m = d.querySelector('.onb-pd-m'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden); return; } d.dataset.ja = 1; const sim = b.dataset.pd === 'sim'; b.classList.add('foi'); onbSom(sim ? 'ok' : 'vira'); onbVibra(10); setTimeout(() => ok(sim), onbCalmo() ? 0 : 260); });
}

/* ---------- ele monta o app dela, peça por peça ---------- */
const ONB_CAD = '<svg class="onb-cd" viewBox="0 0 24 24" aria-hidden="true"><path class="a" d="M8 11V8a4 4 0 0 1 8 0v3"/><rect x="5" y="11" width="14" height="9.500" rx="3"/></svg>';
function onbCelHtml() {
  const P = onbMapa(), v = +S.ob.metaAporte || 0, q = ONB_QUERO[S.ob.quero] || ONB_QUERO.calma, L = (S.ob.inst || []).length ? S.ob.inst : ONB_BANCOS.slice(0, 4); const pc = (k, h, pago) => `<div class="onb-pc" data-pc="${k}">${h}${pago ? ONB_CAD : ''}</div>`;
  return `<div class="onb-cel" aria-hidden="true"><div class="onb-cel-t"><i></i>${pc('oi', `<small>Oi${obPn(S.ob) ? ',' : ''}</small><b>${esc(obPn(S.ob) || 'você')}</b>`)}
    ${pc('lim', S.ob.renda > v ? `<small>Pode gastar no mês</small><b>${onbR(S.ob.renda - v)}</b><span><i></i></span>` : `<small>Guardar no mês</small><b>${onbR(v)}</b><span><i></i></span>`)}
    ${pc('bco', `<small>Seus bancos</small><div>${L.slice(0, 5).map((k) => instIcone(k)).join('')}</div>`, 1)}
    ${pc('fut', `<small>${esc(q[2])}</small><b>${onbMil(P.em(v))}</b><svg viewBox="0 0 200 60" preserveAspectRatio="none"><path pathLength="100" d="M0 56C60 53 118 44 200 6"/></svg><img src="${onbImg(q[1])}" alt="">`, 1)}
    ${pc('car', '<small>Sua carteira</small><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" pathLength="100" stroke="#8fdcff" stroke-dasharray="44 56"/><circle cx="30" cy="30" r="22" pathLength="100" stroke="#fff" stroke-dasharray="26 74" stroke-dashoffset="-48"/><circle cx="30" cy="30" r="22" pathLength="100" stroke="#22d6b4" stroke-dasharray="18 82" stroke-dashoffset="-78"/></svg><b>Onde investir</b>', 1)}</div></div>`;
}
function onbCelPoe() { ONB.cel.innerHTML = onbCelHtml(); ONB.el.classList.add('com-cel'); return [...ONB.cel.querySelectorAll('.onb-pc')]; }
async function onbMontaApp(c) {
  const C = ONB.cena; onbPose('fora', 18); C.some(0); C.clima('fundo'); C.expr('atento'); C.perto(0); const L = onbCelPoe(), cel = ONB.cel.firstElementChild; ONB.el.classList.remove('vende', 'par'); await c.diz('Estou montando o *seu* Cifrão.');
  for (const p of L) { p.classList.add('on'); onbSom('encaixa'); onbVibra(8); const r = p.getBoundingClientRect(); C.olha(r.left + r.width / 2, r.top); if (!onbCalmo()) cel.animate([{ scale: 1 }, { scale: .985 }, { scale: 1 }], { duration: 260, delay: 300 }); await c.pausa(620); }
  ONB.el.classList.add('par'); onbPose('atras', 18); C.expr('feliz'); C.salta(); C.clima('azul'); onbSom('conquista'); await c.diz(`Pronto${obPn(S.ob) ? `, *${obPn(S.ob)}*` : ''}. É todo seu.`); await c.pausa(1300);
  C.expr('serio'); L.filter((p) => p.querySelector('.onb-cd')).forEach((p, i) => setTimeout(() => { p.classList.add('tranca'); onbSom('cadeado'); onbVibra(12); }, onbCalmo() ? 0 : i * 170)); C.clima('ouro'); await c.pausa(700);
}

/* ---------- a oferta ---------- */
const onbPlanoRec = () => (+S.ob.patrimonio >= 300000 ? 'completo' : (ONB_TRAVAS[S.ob.trava] || ONB_TRAVAS.gasto)[2]);
async function onbOferta(c) {
  const C = ONB.cena; if (!ONB.cel.firstElementChild) onbCelPoe().forEach((p) => { p.classList.add('on'); if (p.querySelector('.onb-cd')) p.classList.add('tranca'); }); onbPose('atras', 18); C.clima('ouro'); C.expr('calmo'); C.some(0); ONB.el.classList.add('vende', 'par'); await c.diz(`${(ONB_TRAVAS[S.ob.trava] || ONB_TRAVAS.gasto)[3]} Só falta *destravar*.`, { oferta: true }); C.expr('curioso'); S.ob.plano = S.ob.plano || onbPlanoRec();
  const linha = (id, sub) => { const de = id === 'completo' && !naLoja() && CFG.precoRegular > precoPlano(id); return `<button type="button" role="radio" class="onb-pl" data-e data-v="${id}"><i aria-hidden="true">${I.check}</i><span><b>${esc(nomePlano(id))}</b><small>${esc(sub)}</small></span><strong>${de ? `<s><span class="hp-sr">De </span>${esc(brl(CFG.precoRegular))}</s>` : ''}${esc(precoTxt(id))}<small>/mês</small></strong></button>`; };
  const d = c.poe(`<div class="onb-pls" role="radiogroup" aria-label="Escolha o plano">${linha('investidor', 'Bancos e carteira')}${linha('completo', `Com o ${primeiroNome()} do lado`)}</div>${onbBt('Destravar tudo', 'data-ok')}<p class="onb-of-n" data-e></p><button type="button" class="onb-lk" data-e data-gratis>Ficar no básico, grátis</button>`);
  const muda = (id, som) => { S.ob.plano = id; obGuarda(); d.querySelectorAll('[role="radio"]').forEach((b) => b.setAttribute('aria-checked', b.dataset.v === id)); const preco = precoPlano(id);
    d.querySelector('.onb-of-n').textContent = `${S.ob.renda > 0 && preco / (S.ob.renda / 220) < 40 && !naLoja() ? `${onbTrabalho(preco)} do seu trabalho. ` : ''}Cancele quando quiser.`; if (som) { onbSom('cor'); onbVibra(6); C.salta(.5); C.expr(id === 'completo' ? 'feliz' : 'curioso'); } };
  muda(S.ob.plano); d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) return muda(b.dataset.v, true); if (b.hasAttribute('data-gratis')) return onbFim('gratis', b);
    ONB.cel.querySelectorAll('.tranca').forEach((p) => p.classList.add('abriu')); C.expr('feliz'); C.salta(1.4); onbFim(S.ob.plano, b); });
  await new Promise(() => {}); // a conversa termina aqui: daqui em diante é a conta ou o pagamento
}
// a escolha fica guardada: sem conta, cria uma e o entrar() (core.js) termina daqui; com conta, termina agora
function onbFim(plano, bt) {
  S.ob.quer = plano; obGuarda(); onbVibra(12); onbSom(plano === 'gratis' ? 'abre' : 'cadeado');
  setTimeout(() => { if (!S.ob) return; if (!S.user) return bvEmailAbrir(bt, false, 'nova'); finishOb(plano); render(); flush(); }, plano === 'gratis' || onbCalmo() ? 0 : 480);
}

/* ---------- palco ---------- */
const ONB_NADA = new Proxy({}, { get: () => () => {} }); // sem WebGL: as mesmas ordens, sem cena (o corpo é o SVG do mascote, no canto)
function onboardingHtml() { return '<div id="onb-lugar"></div>'; }
function onbLigar() {
  const lug = document.getElementById('onb-lugar'); if (!lug) return; if (ONB && ONB.ob !== S.ob) onbSome(); if (!ONB) onbMonta(); if (ONB.el.parentNode !== lug) lug.append(ONB.el);
  if (ONB.ligou) return; ONB.ligou = true; document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#02040f'); const eu = ONB, L = onbLista(); let p = L.find((x) => x.id === S.ob.passo) || L[0]; if (p.id === 'nome') p = L[0]; while (p.pula && p.pula()) p = L[L.indexOf(p) + 1];
  const semCena = () => { eu.el.classList.add('sem-3d'); eu.el.querySelector('.onb-svg').innerHTML = bvCif('cifrao', '#FFFFFF'); return ONB_NADA; }; // biblioteca lenta ou aparelho sem WebGL: a conversa não espera
  Promise.race([oncCria(eu.el.querySelector('canvas'), onbCalmo()).catch(() => null), new Promise((ok) => setTimeout(() => ok('tarde'), 5000))]).then((cena) => { if (ONB !== eu || !S.ob) { if (cena && cena.fim) cena.fim(); return; } eu.cena = cena && cena !== 'tarde' ? cena : semCena(); eu.cena.texto = onbTopo; eu.el.classList.add('viva'); onbVai(p.id); });
}
function onbSome() { if (!ONB) return; ONB.vez++; if (ONB.cena.fim) ONB.cena.fim(); document.removeEventListener('keydown', ONB.tecla); ONB.el.remove(); ONB = null; }
function onbMonta() {
  const el = document.createElement('div'); el.className = 'bv onb'; el.dataset.glassSkip = '';
  el.innerHTML = `<i class="bv-chao" aria-hidden="true"></i><canvas class="onb-cv" aria-hidden="true"></canvas><div class="onb-svg" aria-hidden="true"></div><div class="onb-celp"></div><i class="onb-veu" aria-hidden="true"></i>
    <main class="onb-m"><div class="onb-fala" role="log" aria-live="polite"></div><div class="onb-sob"></div><div class="onb-uso"></div></main><button type="button" class="onb-vt">Voltar</button><i class="bv-topo" aria-hidden="true"></i>`;
  const q = (s) => el.querySelector(s); ONB = { el, ob: S.ob, vez: 0, cena: ONB_NADA, fala: q('.onb-fala'), sob: q('.onb-sob'), uso: q('.onb-uso'), cel: q('.onb-celp'), toque: null, tecla: (e) => { if (e.key === 'Escape' && ONB && !(typeof BVM !== 'undefined' && BVM)) onbVolta(); } };
  document.addEventListener('keydown', ONB.tecla); q('.onb-vt').addEventListener('click', () => onbVolta()); let g = null;
  el.addEventListener('pointerdown', (e) => { g = e.target.closest('.onb-tr, input, .onb-selo') ? null : { x: e.clientX, y: e.clientY }; }); el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') ONB.cena.ponteiro((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); });
  el.addEventListener('pointerup', (e) => { if (!g || !ONB) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; g = null; if (dx > 90 && Math.abs(dy) < 50) return onbVolta(); if (Math.hypot(dx, dy) > 12 || e.target.closest('button, input, label')) return; if (ONB.toque) return ONB.toque(); ONB.cena.salta(.6); onbSom('cifrao'); });
}
// o botão das boas-vindas cresce até virar o onboarding; a cena antiga fica embaixo até ele cobrir tudo
function onbComeca(bt) {
  if (ONB) return; S.profile = S.profile || hydrateProfile({}); initOb(); S.ob.quer = ''; S.screen = 'onboarding'; if (typeof BVM !== 'undefined' && BVM) BVM.some(); onbSom('abre'); onbVibra(8); const calmo = onbCalmo(), velho = document.querySelector('.bv'); const r = bt.getBoundingClientRect(); render(); if (calmo || !ONB) return;
  if (velho) { velho.inert = true; velho.style.zIndex = 0; document.body.append(velho); } ONB.el.style.zIndex = 40; const el = ONB.el;
  el.animate([{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 29px)` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 640, easing: 'cubic-bezier(.32, .72, 0, 1)' }).onfinish = () => { if (velho) velho.remove(); };
}

/* ---------- teste de perfil (refazer) ---------- */
function refazerPerfil() { closeAdmin(); initOb(); Object.assign(S.ob, { quiz: true, resp: [], perfil: null, passo: '' }); S.screen = 'onboarding'; render(); }
function onbPerfilSalva() {
  const r = S.ob.perfil; S.profile.perfilInvestidor = { resultado: r.resultado, pontos: r.pontos, respostas: S.ob.resp }; S.profile.retornoAnual = E.RETORNO_PADRAO[r.resultado]; touch('profile'); onbSome(); S.ob = null; S.screen = 'app'; render(); flush(); toast('Perfil de investidor salvo.');
}
