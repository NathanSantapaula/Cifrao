/* Convites e limites dos planos no computador, com as mesmas cenas do App (propaganda.js e convite.js) e o mesmo preço.
   O SaaS é do Investidor para cima, então aqui o próximo plano é sempre a Assessoria. Três peças:
   faixa (sxFaixa): uma por página, ligada ao que a pessoa está vendo (SX_CVT), com X que a guarda por 3 dias; toca e abre o filme (ppgFilme);
   Carteira: a cena grande do consultor (cvtNathan), que redivide a carteira por perfil;
   página travada (sxTrava): o conteúdo de verdade da pessoa, que se desfaz em luz, com o convite por cima.
   O filme também abre sozinho uma vez por visita, só depois de 5 páginas e em hora calma. Só diga o que o plano faz. */
const SX_CVT = { // página: [cena, título, frase]; v = disponível do mês, já formatado
  geral: ['nathan', (v) => (v ? `Você tem ${v} para investir.` : 'Investe sozinho?'), () => `O ${primeiroNome()} olha a sua carteira e diz quanto pôr em cada tipo, todo mês.`],
  inv: ['nathan', (v) => (v ? `Onde pôr os próximos ${v}?` : 'Tenha o consultor do seu lado.'), () => `O ${primeiroNome()} responde com a sua carteira aberta na frente dele.`],
  pro: ['papel', () => `O seu ${S.year}, no papel.`, () => 'Proventos, gastos e carteira num relatório pronto para a reunião.'],
  rendas: ['papel', () => `O seu ${S.year}, no papel.`, () => 'Um relatório pronto em segundos, com o que mudar no próximo mês.'],
  despesas: ['familia', () => 'Dinheiro é em família.', () => 'Juntem as contas num plano só. Quem você convida paga um terço do preço.'],
  futuro: ['familia', () => 'Sonho grande se faz junto.', () => 'Cada um no seu login, todos no mesmo sonho. Quem você convida paga um terço.'],
};
const sxPode = () => S.screen === 'app' && !modoBasico() && !S.isAdmin && !S.wgEdit && !!S.C && !temRecurso('carteira_recomendada');
const sxLivre = () => { const v = E.disponivelAporte({ C: S.C, mes: mesRef(), ate: mesRef(), metaMes: S.C.metaAporteMes }).disponivel || 0; return v > 100 ? brl0(v) : ''; };
const sxGuardado = (q) => { try { return +(JSON.parse(localStorage.getItem('fp:sxcv') || '{}')[q] || 0) > Date.now(); } catch (e) { return false; } };
const sxPreco = () => (naLoja() ? '' : `<span class="sx-cv-pr"><b>${esc(brlP(precoAnual('completo') / 365))}</b> por dia<small>${esc(brlP(precoAnual('completo')))} no plano anual</small></span>`);
const sxBotao = (t) => `<button type="button" class="sx-cv-ok" data-sxc="ok"><span>${t}</span>${icn('seta_d')}</button>`;
const sxFoto = (q) => (q === 'nathan' ? apcFoto() : q === 'papel' ? apcImg('relatorio') : `<img src="${onbImg('imovel')}" alt="">`); // fotos de verdade, as mesmas do anúncio em tela inteira
function sxFaixa(q, tit, sub) {
  const s = document.createElement('section'); s.className = 'sx-cv'; s.dataset.glassSkip = ''; s.setAttribute('aria-label', `Plano ${nomePlano('completo')}`);
  s.innerHTML = `<div class="sx-cv-t"><small>${esc(nomePlano('completo'))}</small><h3>${esc(tit)}</h3><p class="keep">${esc(sub)}</p><div class="sx-cv-f">${sxBotao('Ver como funciona')}${sxPreco()}</div></div><div class="sx-ft" data-q="${q}" aria-hidden="true">${sxFoto(q)}</div><button type="button" class="sx-cv-x" data-sxc="x" aria-label="Agora não" title="Agora não">${icn('x')}</button>`;
  s.addEventListener('click', (e) => { const b = e.target.closest('[data-sxc]'); if (b && b.dataset.sxc === 'x') { let g = {}; try { g = JSON.parse(localStorage.getItem('fp:sxcv') || '{}'); g[q] = Date.now() + 3 * 864e5; localStorage.setItem('fp:sxcv', JSON.stringify(g)); } catch (er) { /* sem armazenamento: só some agora */ } s.classList.add('sai'); setTimeout(() => s.remove(), 260); return; } ppgFilme(q); });
  ppgViva(s); return s;
}
// Carteira: o consultor no meio, a carteira em volta; trocar o perfil redivide na hora (exemplo)
function sxCena() {
  const v = sxLivre(); const s = document.createElement('section'); s.className = 'sx-cv sx-cena'; s.dataset.glassSkip = ''; s.setAttribute('aria-label', `Plano ${nomePlano('completo')}`);
  s.innerHTML = `<div class="sx-cv-t"><small>${esc(nomePlano('completo'))}</small><h3>${v ? `Você tem ${esc(v)} para investir.<em>E se errar sozinho?</em>` : 'Investir sozinho sai caro.<em>Principalmente quando erra.</em>'}</h3><p class="keep">O ${esc(primeiroNome())} olha a sua carteira de verdade e diz quanto pôr em cada tipo, todo mês.</p>
    <ul>${[['pizza', 'Carteira montada para você'], ['balao', 'Fale direto com ele'], ['doc', 'Relatório pronto para a reunião']].map(([ic, t]) => `<li>${icn(ic)}<span>${t}</span></li>`).join('')}</ul><div class="sx-cv-f">${sxBotao(`Quero o ${esc(primeiroNome())} comigo`)}${sxPreco()}</div></div><div class="cena">${cvtNathanHtml()}</div>`;
  s.querySelector('[data-sxc]').addEventListener('click', () => ofrAbrir('completo')); const cena = s.querySelector('.cena'); let anda = null; let visto = false; let ant = 0;
  const quadro = (t) => { if (!s.isConnected || !visto || document.hidden) { ant = 0; return; } if (ant && anda) anda(Math.min(0.05, (t - ant) / 1000)); ant = t; requestAnimationFrame(quadro); };
  cvtNathan(cena, (f) => { anda = f; }); new IntersectionObserver((L, o) => { if (!s.isConnected) return o.disconnect(); visto = L[L.length - 1].isIntersecting; if (visto && !ant) requestAnimationFrame(quadro); }).observe(cena); return s;
}
// página travada: o que é dela aparece no começo e se desfaz; o convite diz o que tem depois
function sxTrava(corpo, tit, sub, q) {
  return `<div class="sx-tv"><div class="sx-tv-c" inert aria-hidden="true">${corpo}</div><section class="sx-tv-k" data-glass-skip><div class="sx-ft" data-q="${q}" aria-hidden="true">${sxFoto(q)}</div><div class="sx-cv-t"><small>${esc(nomePlano('completo'))}</small><h3>${esc(tit)}</h3><p class="keep">${esc(sub)}</p>
    <div class="sx-cv-f"><button type="button" class="sx-cv-ok" data-act="upgrade" data-plano="completo"><span>Liberar o relatório</span>${icn('seta_d')}</button>${sxPreco()}</div><button type="button" class="sx-cv-so" data-act="contact">Falar com o ${esc(primeiroNome())}</button></div></section></div>`;
}
let SX_PAG = ''; let SX_N = 0; let SX_T = 0;
function sxConvites() { // fim do render()
  sxLateral();
  if (!sxPode()) return; if (S.view !== SX_PAG) { SX_PAG = S.view; SX_N++; }
  const grade = document.querySelector('#view .wg-grid'); const alvo = grade || document.querySelector('#view'); const D = SX_CVT[S.view];
  if (S.view === 'cart' && grade && !grade.querySelector('.sx-cv')) { const k = grade.querySelector(':scope > [data-wg="aporte"]') || grade.lastElementChild; if (k) k.insertAdjacentElement('afterend', sxCena()); }
  else if (D && alvo && !document.querySelector('#view .sx-cv') && !sxGuardado(D[0])) { const f = sxFaixa(D[0], D[1](sxLivre()), D[2]()); const k = S.view === 'geral' && grade && grade.querySelector(':scope > [data-wg="carteira"]'); if (k) k.insertAdjacentElement('afterend', f); else alvo.append(f); }
  if (SX_N >= 5 && !SX_T) SX_T = setTimeout(sxFilme, 6000);
}
function sxFilme() {
  let ja = '1'; try { ja = sessionStorage.getItem('fp:sxf'); } catch (e) { /* sem armazenamento: não abre sozinho */ } if (ja || !sxPode() || E.diasDeConta(S.profile.criadoEm) < 1) return;
  if (!chegaLivre() || document.querySelector('dialog[open], .sa-folha, .trj, .ofr-tela, .ppf, .tour, .popover') || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) { SX_T = setTimeout(sxFilme, 9000); return; }
  try { sessionStorage.setItem('fp:sxf', '1'); } catch (e) { return; } const D = SX_CVT[S.view] || SX_CVT.geral; ppgFilme(D[0]);
}
/* App aberto no computador (Organizador e sem plano; ou quem paga e escolheu o App): o azul da marca em volta e, na margem, o painel completo.
   Quem não tem o plano vê o convite; quem tem, o botão que abre. Só em janela larga (saas.css, .sx-lat). */
function sxLateral() {
  const on = S.screen === 'app' && modoBasico() && !basCelular() && !!S.profile; let a = document.getElementById('sx-lat'); if (!on) { if (a) a.remove(); return; }
  const k = basSaasLiberado() ? 'abre' : tgPode() ? 'teste' : 'plano'; if (a && a.dataset.k === k) return; if (!a) { a = document.createElement('aside'); a.id = 'sx-lat'; a.className = 'sx-lat no-print'; document.body.append(a); }
  a.dataset.k = k; a.dataset.glassSkip = '';
  a.innerHTML = `<div class="apc-k" aria-hidden="true">${apcTela('inicio')}</div><h2>${k === 'abre' ? 'Tem mais espaço aqui.' : 'Esta tela merece<br>o Cifrão inteiro.'}</h2><p>${k === 'abre' ? 'Abra a versão do computador: gráficos grandes, planilhas e o ano inteiro à vista.' : `No ${esc(nomePlano('investidor'))}, o computador abre gráficos grandes, planilhas e o ano inteiro à vista.`}</p>
    <button type="button" class="sx-cv-ok" ${k === 'abre' ? 'data-act="bas-ui" data-v="completo"' : 'data-sxl'}><span>${k === 'abre' ? 'Abrir no computador' : k === 'teste' ? `Testar ${+CFG.testeDias} dias grátis` : 'Conhecer o Investidor'}</span>${icn('seta_d')}</button>${k === 'teste' ? '<small>Sem cartão. No fim, nada é cobrado sozinho.</small>' : ''}`;
  const b = a.querySelector('[data-sxl]'); if (b) b.addEventListener('click', () => ofrAbrir('investidor'));
}
