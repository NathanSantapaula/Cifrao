/* A tela inicial do Cifrão Invest (26/12/2026, opção 1 de seis, escolha do Nathan): a lâmpada acende e a luz dela cai sobre um número por vez.
   A cena toca uma vez por sessão; tocar pula. Depois as fichas, o dedo para o lado ou uma volta sozinha (que para no primeiro toque) levam a luz ao próximo.
   Os números são sempre de verdade (cotMercado, cotacoes.js): renovam a cada 5 minutos com a tela aberta e ao voltar para o app, e cada um diz de quando é.
   Sem o dado, a ficha não aparece: nada é inventado. Cotação de mercado não é valor da pessoa, por isso não some com o olho fechado.
   A luz pede escuro: enquanto não há conversa, a tela é escura também no tema claro. Cor única, a do tema da pessoa (--lz, em app.css). */
'use strict';

const IVT = { abriu: false, t: 0, volta: 0, n: '' }, IVT_MEU = 'O que isso muda para o meu dinheiro?', IVT_MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const ivtN = (x, n) => x.toLocaleString('pt-BR', { minimumFractionDigits: n, maximumFractionDigits: n });
// cada indicador: n nome, v valor, f como se escreve, s de quando é, d sobe ou desce, t tema da base, e o que ele quer dizer em dinheiro
function ivtDados() {
  const c = cotDados(), k = iaCdi(), m = c.mercado || {}, am = String(c.ipcaMes || ''), pc = (x) => `${ivtN(x, 2)}<i>%</i>`;
  const L = [{ n: 'CDI', v: k.v * 100, f: pc, s: k.vivo ? 'ao ano' : 'ao ano, referência', d: '', t: 'cdi', e: `R$ 1.000 rendem cerca de <b>R$ ${ivtN(1000 * ((1 + k.v) ** (1 / 12) - 1), 2)} por mês</b>, antes do imposto.` }];
  if (+c.ipca) L.push({ n: 'Inflação', v: c.ipca * 100, f: pc, s: am ? `em 12 meses, até ${IVT_MES[+am.slice(4) - 1]}` : 'em 12 meses', d: '', t: 'ipca', e: `O que custava R$ 100 há um ano hoje custa <b>R$ ${ivtN(100 * (1 + c.ipca), 2)}</b>.` });
  const vai = (d) => { const v = d.v / d.ant - 1, q = E.diaCotacao(d.t * 1000, Date.now()); return { s: `${v < 0 ? '−' : '+'}${ivtN(Math.abs(v) * 100, 2)}% ${q.hoje ? 'hoje' : `em ${q.dia}`}`, d: Math.abs(v) < 5e-5 ? '' : v > 0 ? 'sobe' : 'desce', q: v }; };
  if (m.dolar) L.push({ n: 'Dólar', v: m.dolar.v, f: (x) => `<i>R$</i> ${ivtN(x, 2)}`, ...vai(m.dolar), t: 'cambio', e: `Uma compra de US$ 100 sai por <b>R$ ${ivtN(m.dolar.v * 100, 0)}</b>, sem taxas e impostos.` });
  if (m.ibov) { const x = vai(m.ibov); L.push({ n: 'Ibovespa', v: m.ibov.v, f: (y) => ivtN(y, 0), ...x, t: 'etf', e: x.d ? `Cada R$ 1.000 que acompanham o índice ${x.q > 0 ? 'subiram' : 'caíram'} <b>R$ ${ivtN(Math.abs(x.q) * 1000, 2)}</b> no dia.` : 'O índice das maiores empresas da Bolsa ficou parado no dia.' }); }
  return L;
}
const ivtHora = () => { const c = cotDados(); return c.mEm ? `Atualizado às ${new Date(c.mEm).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}${E.diaCotacao(c.mEm, Date.now()).hoje ? '' : ` de ${E.diaCotacao(c.mEm, Date.now()).dia}`}. Bolsa com até 15 min de atraso.` : ''; };
const ivtAtual = (D) => D.find((x) => x.n === IVT.n) || D[0];
const ivtNum = (x) => `<small>${x.t === 'ipca' ? x.n : `${x.n} hoje`}</small><b data-v="${x.v}">${x.f(x.v)}</b><span${x.d ? ` class="${x.d}"` : ''}>${x.s}</span>`;
const ivtFichas = (D, a) => (D.length < 2 ? '' : D.map((x) => `<button type="button" data-ivt="${x.n}" class="${x === a ? 'on' : ''}" aria-pressed="${x === a}">${x.n}</button>`).join(''));
function ivtHtml() {
  Promise.resolve().then(ivtVive); // logo depois do desenho e antes de ele aparecer
  const D = ivtDados(), a = ivtAtual(D);
  return `<div class="ivt"><h2 class="ivt-a">Vou acender<br>o mercado de hoje.</h2>
    <div class="ivt-l"><i class="ivt-c" aria-hidden="true"></i><button type="button" class="ivt-s" data-act="ia-perg" data-q="${esc(Base.TEMAS[a.t].t)}" aria-live="polite">${ivtNum(a)}</button></div>
    <p class="ivt-e keep">${a.e}</p><button type="button" class="ivt-m" data-act="ia-perg" data-q="${IVT_MEU}"><span>E para o meu dinheiro?</span>${icn('seta_d')}</button>
    <div class="ivt-f" role="group" aria-label="Escolher o indicador">${ivtFichas(D, a)}</div><p class="ivt-n keep">${ivtHora()}</p></div>`;
}
function ivtVive() {
  const w = document.querySelector('.bas-iax.inv'), tela = w && w.querySelector('.ivt'); if (!tela || tela._vive) return; tela._vive = true;
  const olha = () => { if (!tela.isConnected) return clearInterval(IVT.t); if (!document.hidden) cotMercado().then((m) => { if (m && tela.isConnected) ivtPinta(tela); }); }; clearInterval(IVT.t); IVT.t = setInterval(olha, 3e4); olha(); document.addEventListener('visibilitychange', olha, { once: true });
  ivtLiga(w, tela); const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (IVT.abriu || iaEstado().msgs.length || calmo) { IVT.abriu = true; return; } IVT.abriu = true;
  // a lâmpada enorme e apagada no escuro; ela acende sobre a frase e depois sobe para o lugar dela
  const orb = w.querySelector('.bas-iax-orb'), W = w.getBoundingClientRect(), o = orb.getBoundingClientRect(), a = w.querySelector('.ivt-a').getBoundingClientRect(); if (!(o.width > 0)) return;
  const topo = o.top + 8, alto = (a.top - topo) * .7, k = Math.min(W.width * .8, alto / .78 /* a lâmpada ocupa uns três quartos da caixa */) / o.width; if (k < 1.1) return;
  w.style.setProperty('--dy', `${topo + alto / 2 - o.top - o.height / 2}px`); w.style.setProperty('--k', k.toFixed(3)); w.style.setProperty('--cb', `${topo + alto / 2 + o.height * k * .36 - tela.getBoundingClientRect().top}px`); w.style.setProperty('--cf', `${tela.getBoundingClientRect().bottom - a.bottom - 14}px`); w.classList.add('ivt-abre');
  let foi = false; const vai = () => { if (foi) return; foi = true; w.removeEventListener('pointerdown', vai); w.removeEventListener('focusin', vai); if (!w.isConnected) return; w.classList.remove('ivt-abre', 'ivt-luz'); basSom('widget'); basVibra(8); setTimeout(() => { if (w.isConnected) { basCifFaz('ideia'); ivtPasseia(w, tela); } }, 1000); };
  w.addEventListener('pointerdown', vai); w.addEventListener('focusin', vai);
  const t0 = performance.now(), espera = () => { if (foi || !w.isConnected) return; if (w.querySelector('.cifrao.tres') || performance.now() - t0 > 2500) return void setTimeout(() => { if (foi || !w.isConnected) return; w.classList.add('ivt-luz'); basSom('toque'); setTimeout(vai, 2100); }, 380); setTimeout(espera, 80); }; espera();
}
// a luz vai ao próximo número: apaga, a lâmpada balança para o lado, troca e acende de novo
function ivtVai(tela, nome, lado) {
  const D = ivtDados(), x = D.find((d) => d.n === nome); if (!x || !tela.isConnected || nome === ivtAtual(D).n) return; const w = tela.closest('.bas-iax'), de = D.indexOf(ivtAtual(D)), q = lado || Math.sign(D.indexOf(x) - de); IVT.n = nome;
  tela.querySelectorAll('[data-ivt]').forEach((b) => { const on = b.dataset.ivt === nome; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  w.style.setProperty('--gi', `${-q * 13}deg`); w.style.setProperty('--sai', `${-q * 34}px`); tela.classList.add('apaga'); clearTimeout(IVT.tr);
  IVT.tr = setTimeout(() => { if (!tela.isConnected) return; const s = tela.querySelector('.ivt-s'); s.dataset.q = Base.TEMAS[x.t].t; s.innerHTML = ivtNum(x); tela.querySelector('.ivt-e').innerHTML = x.e; w.style.setProperty('--sai', `${q * 34}px`); s.style.transition = 'none'; void s.offsetWidth; s.style.transition = ''; w.style.setProperty('--gi', '0deg'); tela.classList.remove('apaga'); }, 260);
}
const ivtAnda = (tela, d) => { const D = ivtDados(), i = D.indexOf(D.find((x) => x.n === ivtAtual(D).n)); if (D.length > 1) ivtVai(tela, D[(i + d + D.length) % D.length].n, d); };
function ivtLiga(w, tela) {
  let x0 = null, y0 = 0, foi = false; const para = () => { clearInterval(IVT.volta); IVT.volta = 0; }; w.addEventListener('pointerdown', para); w.addEventListener('focusin', para);
  tela.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; foi = false; });
  tela.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.4) { foi = true; ivtAnda(tela, dx < 0 ? 1 : -1); basSom('carta'); } x0 = null; }); tela.addEventListener('pointercancel', () => { x0 = null; });
  tela.addEventListener('click', (e) => { if (foi) { foi = false; e.preventDefault(); e.stopPropagation(); return; } const b = e.target.closest('[data-ivt]'); if (b) { ivtVai(tela, b.dataset.ivt); basSom('toque'); } }, true);
}
// sozinha, uma volta só pelos indicadores, para a pessoa ver que há mais; para no primeiro toque
function ivtPasseia(w, tela) { let n = ivtDados().length; if (n < 2 || IVT.volta) return; IVT.volta = setInterval(() => { if (!tela.isConnected || iaEstado().msgs.length || !n--) { clearInterval(IVT.volta); IVT.volta = 0; return; } if (!document.hidden) ivtAnda(tela, 1); }, 5200); }
// chegou número novo: muda no lugar, contando do antigo ao novo
function ivtPinta(tela) {
  const D = ivtDados(), a = ivtAtual(D), g = tela.querySelector('.ivt-f'), s = tela.querySelector('.ivt-s'), b = s.querySelector('b'); tela.querySelector('.ivt-n').textContent = ivtHora(); if (g.children.length !== (D.length < 2 ? 0 : D.length)) g.innerHTML = ivtFichas(D, a);
  if (tela.classList.contains('apaga')) return; const de = +b.dataset.v; if (de === a.v) return; s.innerHTML = ivtNum(a); tela.querySelector('.ivt-e').innerHTML = a.e; const n = s.querySelector('b'); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const t0 = performance.now(), p = (t) => { const q = Math.min(1, Math.max(0, t - t0) / 600); n.innerHTML = a.f(de + (a.v - de) * (1 - (1 - q) ** 3)); if (q < 1 && n.isConnected) requestAnimationFrame(p); }; requestAnimationFrame(p);
}
// "O que isso muda para o meu dinheiro?": os índices de hoje sobre a carteira da pessoa, sem indicar nada
function ivtMeu() {
  const c = cotDados(), cdi = iaCdi().v, ip = +c.ipca || 0, K = temRecurso('carteira') ? cartAnalise().K : null, tot = K ? K.classes.reduce((t, x) => t + (+x.valor || 0), 0) : 0, p = [];
  const parte = (re) => (tot > 0 ? K.classes.filter((x) => re.test(E.norm(x.classe || x.nome))).reduce((t, x) => t + (+x.valor || 0), 0) : 0), rf = parte(/renda fixa|tesouro|reserva/), rv = parte(/acoes|fii|imobiliari|etf|variavel/), ex = parte(/exterior|internacion|global/);
  if (ip) p.push(`Com o CDI em ${iaPc(cdi, 2)} e a inflação em ${iaPc(ip, 2)}, quem rende 100% do CDI ganha cerca de ${iaPc((1 + cdi) / (1 + ip) - 1, 1)} ao ano acima da inflação, antes do imposto.`);
  if (tot > 0) { p.push(rf > 0 ? `Você tem ${iaDin(rf)} em renda fixa, ${iaPc(rf / tot)} da carteira: é a parte que mais sente a taxa de juros.` : 'Você ainda não tem renda fixa na carteira, a parte que acompanha a taxa de juros.');
    if (rv > 0) p.push(`${iaDin(rv)} estão em renda variável, ${iaPc(rv / tot)} da carteira: é a parte que sobe e desce com a bolsa.`); p.push(ex > 0 ? `${iaPc(ex / tot)} da carteira está no exterior: essa parte também acompanha o dólar.` : 'Nada da sua carteira acompanha o dólar diretamente.'); }
  else p.push('Quando você registrar os seus investimentos, eu mostro quanto deles sente os juros, a bolsa e o dólar.');
  return { ai: tot > 0 ? 'Depende de onde o seu dinheiro está. Olhando a sua carteira de hoje:' : 'Depende de onde o seu dinheiro está.', base: { t: 'O mercado e a sua carteira', p, c: 'Um dia de mercado diz pouco. Compare com o prazo de cada objetivo antes de mudar algo.', f: ['bcb', 'b3'], rel: ['alocacao', 'risco', 'ipca'] } };
}
