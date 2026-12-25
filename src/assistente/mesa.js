/* A tela inicial do Cifrão Invest (25/12/2026, escolha do Nathan entre seis esboços: começa na 1 e vira a 6).
   Primeiro só a lâmpada, enorme, e a pergunta; depois ela diminui, pousa num quadro e aparece O mercado hoje. A cena toca uma vez por sessão; tocar pula.
   Os números são sempre de verdade (cotMercado, cotacoes.js): renovam a cada 5 minutos com a tela aberta e ao voltar para o app, e cada um diz de quando é.
   Sem o dado, o quadro não aparece: nada é inventado. Cotação de mercado não é valor da pessoa, por isso não some com o olho fechado.
   Cor única, a do tema da pessoa, que é também a luz da lâmpada (--lz, em app.css). */
'use strict';

const IVT = { abriu: false, t: 0 }, IVT_MEU = 'O que isso muda para o meu dinheiro?', IVT_MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const ivtN = (x, n) => x.toLocaleString('pt-BR', { minimumFractionDigits: n, maximumFractionDigits: n });
function ivtDados() {
  const c = cotDados(), k = iaCdi(), m = c.mercado || {}, L = [['CDI', k.v * 100, (x) => `${ivtN(x, 2)}%`, k.vivo ? 'ao ano' : 'ao ano, referência', '', 'cdi']], am = String(c.ipcaMes || '');
  if (+c.ipca) L.push(['Inflação', c.ipca * 100, (x) => `${ivtN(x, 2)}%`, am ? `12 meses, até ${IVT_MES[+am.slice(4) - 1]}` : 'em 12 meses', '', 'ipca']);
  const vai = (d) => { const v = d.v / d.ant - 1, q = E.diaCotacao(d.t * 1000, Date.now()); return [`${v < 0 ? '−' : '+'}${ivtN(Math.abs(v) * 100, 2)}% ${q.hoje ? 'hoje' : `em ${q.dia}`}`, Math.abs(v) < 5e-5 ? '' : v > 0 ? 'sobe' : 'desce']; };
  if (m.dolar) L.push(['Dólar', m.dolar.v, (x) => `R$ ${ivtN(x, 2)}`, ...vai(m.dolar), 'cambio']); if (m.ibov) L.push(['Ibovespa', m.ibov.v, (x) => ivtN(x, 0), ...vai(m.ibov), 'etf']);
  return L;
}
const ivtHora = () => { const c = cotDados(); return c.mEm ? `Atualizado às ${new Date(c.mEm).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}${E.diaCotacao(c.mEm, Date.now()).hoje ? '' : ` de ${E.diaCotacao(c.mEm, Date.now()).dia}`}. Bolsa com até 15 min de atraso.` : ''; };
const ivtGrade = () => ivtDados().map(([n, v, f, s, d, t], i) => `<button type="button" data-act="ia-perg" data-q="${esc(Base.TEMAS[t].t)}" data-n="${n}" style="--i:${i}"><small>${n}</small><b data-v="${v}">${f(v)}</b><span${d ? ` class="${d}"` : ''}>${s}</span></button>`).join('');
function ivtHtml() {
  Promise.resolve().then(ivtVive); // logo depois do desenho e antes de ele aparecer
  return `<div class="ivt"><h2 class="ivt-a">O que você quer<br>entender hoje?</h2><h2 class="ivt-b">O mercado<br>hoje</h2><div class="ivt-g">${ivtGrade()}</div>
    <button type="button" class="ivt-m" data-act="ia-perg" data-q="${IVT_MEU}"><span>${IVT_MEU}</span>${icn('seta_d')}</button><p class="ivt-n keep" aria-live="off">${ivtHora()}</p></div>`;
}
function ivtVive() {
  const w = document.querySelector('.bas-iax.inv'), tela = w && w.querySelector('.ivt'); if (!tela || tela._vive) return; tela._vive = true;
  const olha = () => { if (!tela.isConnected) return clearInterval(IVT.t); if (!document.hidden) cotMercado().then((m) => { if (m && tela.isConnected) ivtPinta(tela); }); }; clearInterval(IVT.t); IVT.t = setInterval(olha, 3e4); olha(); document.addEventListener('visibilitychange', olha, { once: true });
  if (IVT.abriu || iaEstado().msgs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) { IVT.abriu = true; return; } IVT.abriu = true;
  // a lâmpada enorme, no meio do espaço livre; inteira acima do campo, que é translúcido
  const orb = w.querySelector('.bas-iax-orb'), W = w.getBoundingClientRect(), o = orb.getBoundingClientRect(), a = w.querySelector('.ivt-a').getBoundingClientRect(), f = w.querySelector('.bas-iax-f').getBoundingClientRect(); if (!(o.width > 0)) return;
  const alto = f.top - a.bottom, k = Math.min(W.width * .94, (alto - 12) / 1.3 /* o desenho passa da caixa, mais ainda quando estica num gesto */) / o.width; if (k < 1.3) return;
  w.style.setProperty('--dx', `${W.left + W.width / 2 - o.left - o.width / 2}px`); w.style.setProperty('--dy', `${a.bottom + alto / 2 + 4 - o.top - o.height / 2}px`); w.style.setProperty('--k', k.toFixed(3)); w.classList.add('ivt-abre');
  let foi = false; const vai = () => { if (foi) return; foi = true; w.removeEventListener('pointerdown', vai); w.removeEventListener('focusin', vai); if (!w.isConnected) return; w.classList.add('ivt-voa'); w.classList.remove('ivt-abre'); basSom('widget'); basVibra(8); setTimeout(() => { if (!w.isConnected) return; w.classList.remove('ivt-voa'); basCifFaz('ideia'); }, 1100); };
  w.addEventListener('pointerdown', vai); w.addEventListener('focusin', vai);
  const t0 = performance.now(), espera = () => { if (foi || !w.isConnected) return; if (w.querySelector('.cifrao.tres') || performance.now() - t0 > 2500) return void setTimeout(vai, 1700); setTimeout(espera, 80); }; espera();
}
// chegou número novo: os quadros mudam no lugar, contando do antigo ao novo
function ivtPinta(tela) {
  const g = tela.querySelector('.ivt-g'), D = ivtDados(), B = [...g.children]; tela.querySelector('.ivt-n').textContent = ivtHora(); if (B.length !== D.length || B.some((b, i) => b.dataset.n !== D[i][0])) return void (g.innerHTML = ivtGrade());
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; B.forEach((b, i) => { const [, v, f, s, d] = D[i], n = b.querySelector('b'), de = +n.dataset.v, x = b.querySelector('span'); x.textContent = s; x.className = d; if (de === v) return; n.dataset.v = v; const t0 = performance.now(); const p = (t) => { const q = calmo ? 1 : Math.min(1, Math.max(0, t - t0) / 600); n.textContent = f(de + (v - de) * (1 - (1 - q) ** 3)); if (q < 1 && n.isConnected && +n.dataset.v === v) requestAnimationFrame(p); }; requestAnimationFrame(p); });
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
