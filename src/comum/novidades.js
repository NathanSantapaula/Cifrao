/* O plano que acabou de abrir: tela cheia que aparece quando a compra (site ou loja) ou o teste grátis libera um plano.
   Três partes: o cadeado que se abre (tocando ou sozinho), até quatro cenas grandes do que mudou, uma ideia em cada, e o cartão
   dela com os primeiros passos de verdade, cada um levando ao lugar certo. As cenas são as mesmas da oferta, dos convites e da
   propaganda, agora com os números dela; o que não é dela leva "Exemplo". Toque à direita avança, à esquerda volta, segurar para.
   Cena nova: uma linha em nvCenas e, se precisar, o desenho em NV_ARTE. CSS: bloco "nva" em base.css. */
'use strict';

const nvMeses = () => { const m = Math.min(11, S.mes != null ? S.mes : 11); return ((S.C && S.C.faturamento) || []).slice(0, m + 1).map((v) => +v || 0); };
const nvO = (k) => `<div class="ofr"><div class="ofr-cn on" data-c="${k}">${OFR_CENAS[k]()}</div></div>`;
// [o desenho, a altura em que foi feito (0 = ocupa o espaço que houver), o que roda depois de entrar, é exemplo?]
const NV_ARTE = {
  gastos: () => [nvO('gastos'), 0],
  limite: () => [`<div class="cvt"><div class="cena">${cvtMedidorHtml()}</div></div>`, 318, (c, viva) => cvtMedidor(c, viva)],
  ia: () => [nvO('ia'), 0],
  bancos: () => [nvO('bancos'), 0, (c) => ofrGlobo(c.querySelector('.ofr-cn'))],
  carteira: () => { const F = cvtFatias(); return [`<div class="cvt c-anel"><div class="cena">${cvtAnelHtml(F).replace('<i class="ex">Exemplo</i>', '')}</div></div>`, 452, (c) => { c.querySelector('.bv-tela').classList.add('viva'); bvAnel(c.querySelector('.bva'), F || undefined); }, !F]; },
  // com história de verdade, as colunas são os últimos sete meses dela
  proventos: () => { const v = nvMeses().slice(-7), tem = v.length === 7 && v.filter((x) => x > 0).length >= 3, M = Math.max(...v, 1);
    return [nvO('rende'), 0, (c) => { if (!tem) return; c.querySelectorAll('.ofr-ren .co').forEach((x, i) => x.style.setProperty('--h', Math.max(.12, v[i] / M).toFixed(2)));
      c.querySelector('.ofr-nv').innerHTML = `<i>${icn('moeda')}</i><span><b>Caiu no ano</b><small>dos seus investimentos</small></span><b>${esc(brl0(nvMeses().reduce((a, b) => a + b, 0)))}</b>`; }, !tem]; },
  computador: () => [ofrPc(), 0, (c) => ofrPcLiga(c.querySelector('.ofr-pc'))],
  consultor: () => [`<div class="nva-nat"><i class="lz"></i><img src="assets/img/nathan-busto.webp" alt=""><p>${asnEu() ? `${esc(asnEu())}, por` : 'Por'} onde<br>a gente começa?</p></div>`, 0],
  recomendada: () => [`<div class="nva-ppg ar">${PPG_ARTE.aporte()}</div>`, 0],
  relatorio: () => [`<div class="nva-ppg ar">${PPG_ARTE.papel()}</div>`, 0],
  familia: () => [`<div class="nva-ppg ar">${PPG_ARTE.familia()}</div>`, 0],
};
// t = título; d = frase; a = o primeiro passo ('' = não vira passo); i = ícone; ir = [aba do computador, aba do App, tela do App]; ex = o desenho é sempre exemplo
function nvCenas(plano, antes) {
  const nat = primeiroNome(), L = {
    completo: [
      { k: 'consultor', t: `O ${nat}<br>está com você`, d: 'Uma pessoa de verdade olhando a sua carteira.', a: `Mandar um oi ao ${nat}`, i: 'balao', ir: ['geral', 'investir', 'assessoria'] },
      { k: 'recomendada', t: 'Quanto pôr<br>em cada tipo', d: `A divisão certa para você, montada pelo ${nat}.`, a: '', i: 'pizza', ir: ['cart', 'investir', 'assessoria'], ex: 1 },
      { k: 'relatorio', t: 'O seu ano,<br>no papel', d: 'Pronto para a reunião, em um toque.', a: '', i: 'relatorio', ir: ['relatorio', 'investir', ''] },
      { k: 'familia', t: 'Traga quem<br>você ama', d: 'Cada um no seu login, por um terço do preço.', a: 'Chamar a família', i: 'familia', ir: ['geral', 'perfil', 'familia-juntar'] }],
    investidor: [
      { k: 'bancos', t: 'Seus bancos<br>entram sozinhos', d: 'Conecte uma vez e nunca mais digite um gasto.', a: 'Conectar o meu banco', i: 'banco', ir: ['inv', 'gastos', 'contas'], ex: 1 },
      { k: 'carteira', t: 'Tudo o que é seu,<br>num anel', d: 'E o próximo aporte já sabe para onde ir.', a: 'Ver a minha carteira', i: 'pizza', ir: ['cart', 'investir', 'carteira'] },
      { k: 'proventos', t: 'O dinheiro que<br>trabalha por você', d: 'Cada provento, no mês em que caiu.', a: 'Ver os proventos', i: 'moeda', ir: ['pro', 'investir', 'proventos'] },
      { k: 'computador', t: 'E em<br>tela grande', d: 'Entre com a mesma conta no computador.', a: '', i: 'notebook', ir: ['geral', 'inicio', ''], ex: 1 }],
    organizacao: [
      { k: 'gastos', t: 'Cada gasto<br>no seu lugar', d: 'Escreva ou fale. Ele separa sozinho.', a: 'Anotar um gasto', i: 'gasto', ir: ['despesas', 'gastos', 'gasto'], ex: 1 },
      { k: 'limite', t: 'Um aviso<br>antes de passar', d: 'Você diz até onde vai. Ele cuida do resto.', a: 'Definir o meu limite', i: 'medidor', ir: ['despesas', 'gastos', 'limite'], ex: 1 },
      { k: 'ia', t: 'Pergunte<br>antes de gastar', d: 'Ele responde com os seus números.', a: 'Fazer uma pergunta', i: 'balao', ir: ['geral', 'inicio', 'ia'] }],
  };
  // só o que abriu agora, do plano novo para o de baixo, sem passar de quatro cenas
  const rk = (p) => (p === 'nenhum' ? -1 : PLANOS[E.planoNorm(p)].rank), de = rk(antes || 'nenhum'), ate = rk(plano);
  return ['completo', 'investidor', 'organizacao'].filter((p) => rk(p) > de && rk(p) <= ate).flatMap((p) => L[p]).slice(0, 4);
}
function nvIr(c) {
  const [view, aba, tela] = c.ir; if (modoBasico()) return basGuiaIr(aba, tela || null)();
  S.view = view; render(); scrollTo(0, 0);
}

function novidadesAbrir(plano, origem, antes) {
  document.querySelector('.nva')?.remove(); plano = E.planoNorm(plano); const C = nvCenas(plano, antes); if (!C.length) return;
  const calmo = onbCalmo(), nome = asnEu(), N = nomePlano(plano), T = C.length + 2, DUR = 5200;
  const via = { mercadopago: 'Pagamento aprovado pelo Mercado Pago', ios: 'Assinatura feita na App Store', android: 'Assinatura feita no Google Play' }[origem] || (tgAtivo() ? `Grátis até ${tgAte()}, sem cartão` : 'Plano liberado');
  const eraO = OFR_O; if (!OFR_O) OFR_O = ofrDeQuem(plano); // as cenas da oferta falam com os números dela
  const el = document.createElement('div'), volta = document.activeElement; el.className = 'nva'; el.dataset.glassSkip = ''; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', `O plano ${N} abriu`);
  el.innerHTML = `<i class="luz" aria-hidden="true"></i><header><div class="brs" aria-hidden="true">${Array.from({ length: T }, () => '<i><u></u></i>').join('')}</div><button type="button" class="x" data-n="x" aria-label="Fechar">${icn('x')}</button></header><div class="pal"></div><div class="tx" aria-live="polite"></div><footer></footer>`;
  document.body.append(el); document.documentElement.classList.add('com-ofr');
  const q = (s) => el.querySelector(s), pal = q('.pal'), tx = q('.tx'), pe = q('footer'), B = [...el.querySelectorAll('.brs u')];
  let at = -1, t = 0, ant = 0, para = false, foi = false, anda = null, abriu = false;
  const trancado = () => at === 0 && !abriu, bt = (r, k, c = 'ok') => `<button type="button" class="${c}" data-n="${k}"><span>${r}</span>${c === 'ok' ? icn('seta_d') : ''}</button>`;
  const foca = () => { const b = pe.querySelector('.ok'); if (b) b.focus({ preventScroll: true }); };
  const diz = (h, d) => { tx.innerHTML = `<h2>${h}</h2><p>${d}</p>`; if (!calmo) [...tx.children].forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 60 + i * 90, easing: ONB_CURVA, fill: 'backwards' })); };
  const abre = () => {
    if (!trancado()) return; abriu = true; t = 0; const c = pal.querySelector('.cifrao'), a = plano === 'completo'; el.classList.add('abriu'); onbSom('conquista'); onbVibra([14, 50, 22]);
    if (window.Cifrao && c) { Cifrao.forma(c, 'cifrao'); setTimeout(() => Cifrao.expressao(c, 'festa'), 620); }
    diz(`${a ? 'A' : 'O'} ${esc(N)}<br>é ${a ? 'sua' : 'seu'}${nome ? `, ${esc(nome)}` : ''}.`, esc(via)); pe.innerHTML = bt('Ver o que abriu', 'vai'); foca();
  };
  // o cartão dela inclina com o dedo, e a luz anda junto
  const cartao = () => `<div class="nva-c" data-plano="${plano}"><i class="rf"></i><img class="cz" src="assets/img/papel/cifrao.webp" alt=""><small>${esc((CFG.marca || '').toLowerCase())}</small><b>${esc(N)}</b><span>${esc(S.profile.nome || 'Você')}</span><em>desde ${new Date().toLocaleDateString(idiomaAtual(), { day: 'numeric', month: 'short', year: 'numeric' })}</em></div>`;
  const mexe = (e) => { const c = pal.querySelector('.nva-c'); if (!c || calmo) return; const r = pal.getBoundingClientRect(), lim = (v) => Math.max(-1, Math.min(1, v * 2 - 1)), x = lim((e.clientX - r.left) / r.width), y = lim((e.clientY - r.top) / r.height); c.classList.add('mao'); c.style.transform = `rotateY(${(x * 17).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg)`; c.style.setProperty('--lx', `${(50 + x * 50).toFixed(0)}%`); };
  const entra = (n, d) => {
    anda = null; el.dataset.i = n === 0 ? 'abre' : n === T - 1 ? 'fim' : 'cena';
    if (n === 0) {
      abriu = false; el.classList.remove('abriu'); pal.innerHTML = `<button type="button" class="cad" data-n="abre" aria-label="Abrir o cadeado"><i class="on"></i><i class="on b"></i><span class="cifrao" data-frente data-sem-aviso data-volume style="--cif-body:#FFFFFF;--cif-eyes:#000"></span></button>`;
      const c = pal.querySelector('.cifrao'); requestAnimationFrame(() => window.Cifrao && Cifrao.forma(c, 'cadeado')); diz(nome ? `Pronto, ${esc(nome)}.` : 'Pronto.', 'Falta só você abrir.'); pe.innerHTML = bt('Abrir', 'abre'); foca();
      return void setTimeout(() => { if (el.isConnected && at === 0) abre(); }, calmo ? 600 : 3600);
    }
    if (n === T - 1) {
      const P = C.filter((c) => c.a).slice(0, 3); pal.innerHTML = cartao(); diz('Por onde começar?', 'Um passo hoje já muda o seu mês.');
      tx.insertAdjacentHTML('beforeend', `<ul>${P.map((c, i) => `<li style="--i:${i}"><button type="button" data-n="ir" data-k="${c.k}"><i>${icn(c.i)}</i><span>${esc(c.a)}</span>${icn('seta_d')}</button></li>`).join('')}</ul>`);
      pe.innerHTML = `${bt(`Entrar no meu ${esc(CFG.marca || 'app')}`, 'x')}${bt('Me mostre onde fica cada coisa', 'tour', 'so')}`; onbSom('ok'); return foca();
    }
    const c = C[n - 1], [html, alto, roda, ex] = NV_ARTE[c.k](); pal.innerHTML = `<div class="art" data-k="${c.k}">${html}</div>${ex || c.ex ? '<i class="ex">Exemplo</i>' : ''}`;
    diz(c.t, esc(c.d)); pe.innerHTML = bt('Continuar', 'vai'); foca(); // antes de medir: o texto decide a altura da cena
    const a = pal.firstElementChild; if (alto) { a.style.height = `${alto}px`; a.style.zoom = Math.min(1.12, pal.clientHeight / alto).toFixed(3); }
    if (!calmo) { a.animate([{ opacity: 0, transform: `translateX(${d * 60}px) scale(.94)` }, { opacity: 1, transform: 'none' }], { duration: 760, easing: ONB_CURVA }); a.querySelectorAll('[data-ct]').forEach(ofrConta); }
    if (roda) try { roda(a.querySelector('.cena') || a, (f) => { anda = f; }); } catch (e) { /* sem canvas: fica o desenho parado */ }
  };
  const vai = (n) => { n = Math.max(0, Math.min(T - 1, n)); if (n === at || foi) return; const d = n > at ? 1 : -1; at = n; t = 0; B.forEach((b, k) => { b.style.transform = `scaleX(${k < n || n === T - 1 ? 1 : 0})`; }); if (n) { basVibra(5); onbSom('dente', n); } entra(n, d); };
  const fim = (dep) => {
    if (foi) return; foi = true; removeEventListener('keydown', tecla); document.documentElement.classList.remove('com-ofr'); OFR_O = eraO; if (!dep) basSom('fecha');
    const f = () => { el.remove(); if (dep) return dep(); if (volta && volta.isConnected) volta.focus({ preventScroll: true }); }; if (calmo) return f();
    el.animate([{ clipPath: 'circle(150% at 50% 40%)' }, { clipPath: 'circle(0% at 50% 40%)' }], { duration: 560, easing: 'cubic-bezier(.6, 0, .2, 1)', fill: 'forwards' }).onfinish = f;
  };
  const tecla = (e) => {
    if (e.key === 'Escape') return fim(); if (e.key === 'ArrowRight') return trancado() ? abre() : vai(at + 1); if (e.key === 'ArrowLeft') return vai(at - 1); if (e.key !== 'Tab') return;
    const L = [...el.querySelectorAll('button')], a = L[0], z = L[L.length - 1]; if (document.activeElement === (e.shiftKey ? a : z)) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
  }; addEventListener('keydown', tecla);
  const quadro = (n) => {
    if (!el.isConnected || foi) return; const dt = ant ? Math.min(250, n - ant) : 0; ant = n;
    if (!document.hidden) { if (anda) anda(Math.min(.05, dt / 1000)); if (!calmo && !para && at < T - 1 && !trancado()) { t += dt; B[at].style.transform = `scaleX(${Math.min(1, t / DUR)})`; if (t > DUR) vai(at + 1); } }
    requestAnimationFrame(quadro);
  };
  let x0 = null, seg = 0;
  el.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; para = true; x0 = e.clientX; seg = performance.now(); mexe(e); });
  el.addEventListener('pointermove', (e) => { if (x0 != null || e.pointerType === 'mouse') mexe(e); });
  const solta = (e) => {
    if (x0 == null) return; const dx = e.clientX - x0, longo = performance.now() - seg > 350, c = pal.querySelector('.nva-c'); x0 = null; para = false;
    if (c) { c.classList.remove('mao'); c.style.transform = ''; return; } if (e.type === 'pointercancel' || e.target.closest('.bva')) return; // o anel da carteira gira com o dedo
    if (Math.abs(dx) > 40) return vai(at + (dx < 0 ? 1 : -1)); if (!longo) trancado() ? abre() : vai(at + (e.clientX < innerWidth * .3 ? -1 : 1));
  };
  el.addEventListener('pointerup', solta); el.addEventListener('pointercancel', solta);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-n]'); if (!b) return; const k = b.dataset.n; onbVibra(8);
    if (k === 'x') return fim(); if (k === 'abre') return trancado() ? abre() : vai(1); if (k === 'vai') return vai(at + 1); if (k === 'tour') return fim(() => nvTour(C));
    const c = C.find((x) => x.k === b.dataset.k); if (c) fim(() => nvIr(c));
  });
  if (!calmo) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360 }); onbSom('cadeado'); vai(0); requestAnimationFrame(quadro);
}

// depois das cenas: leva a cada novidade no próprio app e acende onde ela fica (motor em tour.js)
const NV_ALVO = {
  carteira: ['[data-t="carteira"]', '[data-act="nav"][data-view="cart"]'], proventos: ['[data-t="proventos"]', '[data-act="nav"][data-view="pro"]'],
  bancos: ['[data-t="importar"], [data-act="bas-importar"], [data-t="contas"]', '[data-act="importar"], [data-act="nav"][data-view="inv"]'], computador: ['.bas-eu-bt, [data-act="bas-perfil"]', '#side'],
  consultor: ['[data-t="assessoria"]', '.advisor, [data-act="nav"][data-view="geral"]'], recomendada: ['[data-t="assessoria"]', '[data-act="nav"][data-view="cart"]'],
  relatorio: ['[data-t="assessoria"]', '[data-act="nav"][data-view="relatorio"]'], familia: ['[data-t="familia"]', '#side'],
  gastos: ['[data-act="bas-aba"][data-v="gastos"]', '[data-act="nav"][data-view="despesas"]'], limite: ['[data-act="bas-aba"][data-v="gastos"]', '[data-act="nav"][data-view="despesas"]'], ia: ['.ia-btn, .bas-ia', '.sa-fab, .ia-cmd'],
};
function nvTour(C) {
  if (typeof tourIniciar !== 'function') return; const app = modoBasico();
  const passos = C.map((c) => ({ s: NV_ALVO[c.k][app ? 0 : 1], t: c.t.replace('<br>', ' '), d: c.d,
    ir: () => { if (app) return basGuiaIr(c.ir[1], null)(); S.view = c.ir[0] === 'relatorio' && !abaLiberada('relatorio') ? 'geral' : c.ir[0]; render(); } }));
  passos.push({ t: 'Pronto!', d: 'Esqueceu onde fica? As Dúvidas do assistente mostram de novo, passo a passo.' });
  tourIniciar(passos);
}
