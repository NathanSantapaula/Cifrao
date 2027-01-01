/* A propaganda do próximo plano dentro do App, para quem já paga: Organizador vê o Investidor; Investidor vê a Assessoria. Durante o teste grátis ela se cala: ali só interessa continuar.
   Perfil (ppgPerfil): faixa própria, maior, com a ilustração saindo do quadro e o número da própria pessoa; muda com a situação dela, e na Assessoria vira convite.
   Faixa (ppgFaixa): uma cena animada ao lado de uma frase, no meio das telas (PPG_ONDE); a cada visita entra outra.
   Filme (ppgFilme): a mesma cena em tela cheia, em três tempos (a dor, a virada, a prova) que passam sozinhos, com o preço e o botão.
   O filme abre ao tocar na faixa e sozinho em horas calmas (ppgTalvez): 1 vez ao entrar e de novo a cada 7 telas abertas, com 8 min entre um e outro.
   Só mostre o que o plano faz (E.RECURSOS); números de exemplo levam "Exemplo". Cena nova: uma função em PPG_ARTE (medidas em em) e uma linha em PPG. */
const ppgCif = (n = 'cifrao') => `<img class="cz" src="assets/img/papel/${n}.webp" alt="" loading="lazy" decoding="async">`, ppgInst = (n) => `<i class="mo"><img src="assets/img/inst/pronto/${n}.png" alt="" loading="lazy" decoding="async"></i>`;
const PPG_ARTE = {
  bancos: () => `<div class="a-bancos">${['itau', 'nubank', 'inter', 'xp', 'bradesco', 'c6'].map((n, i) => `<span style="--i:${i}">${ppgInst(n)}</span>`).join('')}${ppgCif()}</div>`,
  proventos: () => `<div class="a-prov">${[3, 5, 4, 7, 9].map((h, i) => `<i style="--h:${h};--i:${i}"></i>`).join('')}<b class="din">+ R$ 148</b><u></u><u></u><u></u></div>`,
  carteira: () => `<div class="a-cart"><svg viewBox="0 0 100 100">${[[0, 44, '#fff'], [46, 24, '#7fe0ff'], [72, 16, '#ffd27a'], [90, 8, '#8ff0bd']].map(([o, l, c], i) => `<circle cx="50" cy="50" r="38" pathLength="100" stroke="${c}" stroke-dasharray="${l} 100" style="--o:${-o};--i:${i}"/>`).join('')}</svg>${ppgCif('cifrao-olha')}</div>`,
  pc: () => `<div class="a-pc"><div class="te"><i></i><i></i><i></i><svg viewBox="0 0 100 34" preserveAspectRatio="none"><path pathLength="100" d="M0 30C18 28 22 20 36 21S58 10 72 11 88 3 100 2"/></svg></div><div class="ba"></div></div>`,
  aporte: () => `<div class="a-apo"><b class="din">R$ 1.000</b><i></i><i></i><i></i><ul><li><u style="--f:.6"></u>Renda fixa<em>R$ 600</em></li><li><u style="--f:.25"></u>Ações<em>R$ 250</em></li><li><u style="--f:.15"></u>Fundos<em>R$ 150</em></li></ul></div>`,
  nathan: () => `<div class="a-nat"><span class="ro">${ofrRosto()}</span><p>Me mostra o seu mês.<br>A gente ajusta junto.</p></div>`,
  papel: () => `<div class="a-pap"><div class="fo"><i></i><b></b><b></b><s></s><s></s><s></s></div>${ppgCif()}</div>`,
  familia: () => `<div class="a-fam">${[['#ff8fb0', 'coracao'], ['#7fe0ff', 'cifrao'], ['#ffd27a', 'estrela']].map(([c, f], i) => `<span style="--c:${c};--i:${i}">${bvCif(f, '#FFFFFF')}</span>`).join('')}</div>`,
};
// [cena, plano, cor do fundo, título, frase, [três tempos do filme]]
const PPG = [
  ['bancos', 'investidor', '#1428f5,#0a1290', 'Pare de digitar.', 'Seus bancos entram sozinhos', ['Você ainda anota<br>gasto por gasto?', 'Conecte o banco<br>uma vez só.', 'Gastos, cartões e saldo<br>chegam sozinhos.']],
  ['proventos', 'investidor', '#0b8f60,#023b2c', 'Pingou. Você viu?', 'Cada dividendo, no dia', ['O dividendo caiu.<br>Você percebeu?', 'Aqui cada um aparece<br>no dia em que chega.', 'E você vê quanto<br>já ganhou no ano.']],
  ['carteira', 'investidor', '#6a35f0,#22086e', 'Cadê o seu dinheiro?', 'Sua carteira inteira num anel', ['Um pedaço aqui,<br>outro ali.', 'Junte tudo<br>numa carteira só.', 'E descubra onde você<br>está arriscando demais.']],
  ['aporte', 'investidor', '#1c3cf0,#02040f', 'Sobrou. E agora?', 'Saiba onde pôr o próximo aporte', ['Dinheiro parado<br>não te leva longe.', 'Diga quanto sobrou.', 'O app mostra onde falta<br>na sua carteira.']],
  ['pc', 'investidor', '#2447ff,#050a36', 'Pense grande.', 'O Cifrão no seu computador', ['O celular ficou<br>pequeno?', 'Abra o mesmo Cifrão<br>no computador.', 'Planilhas, gráficos<br>e o ano inteiro à vista.']],
  ['nathan', 'completo', '#1428f5,#02040f', 'Investe sozinho?', 'Tenha o consultor do seu lado', ['Decidir sozinho<br>pesa.', 'O consultor olha<br>a sua carteira de verdade.', 'E diz quanto pôr<br>em cada tipo, todo mês.']],
  ['papel', 'completo', '#4a35f0,#120a5c', 'Seu ano, no papel.', 'Relatório pronto para a reunião', ['Reunião sem números<br>é só conversa.', 'O relatório sai pronto<br>em segundos.', 'E vocês já sabem<br>o que mudar.']],
  ['familia', 'completo', '#e0457b,#4a0d3f', 'Dinheiro é em família.', 'Quem você convida paga 1/3', ['Cada um gastando<br>para um lado?', 'Juntem as contas<br>num plano só.', 'Cada um no seu login,<br>por um terço do preço.']],
];
const ppgAlvo = () => (semPlano() || S.isAdmin || !modoBasico() || tgAtivo() ? '' : !temRecurso('carteira') ? 'investidor' : !temRecurso('carteira_recomendada') ? 'completo' : '');
const ppgLista = (id = ppgAlvo()) => PPG.filter((x) => x[1] === id);
let PPG_N = (() => { try { return +localStorage.getItem('fp:ppg') || 0; } catch (e) { return 0; } })(), PPG_T = 0, PPG_ANT = '', PPG_TELAS = 0, PPG_FEZ = 0;
const ppgVez = (L) => L[(PPG_N + PPG_FEZ) % L.length];
const ppgFaixa = (x) => `<button type="button" class="ppg" data-ppg="${x[0]}" data-glass-skip style="--a:${x[2].split(',')[0]};--b:${x[2].split(',')[1]}" aria-label="${esc(x[3])} ${esc(x[4])}. Conhecer o plano ${esc(nomePlano(x[1]))}"><span class="tx"><small>${esc(nomePlano(x[1]))}</small><b>${x[3]}</b><em>${x[4]}</em></span><span class="ar" aria-hidden="true">${PPG_ARTE[x[0]]()}</span></button>`;
// onde a faixa entra: seletor do bloco e de que lado dele. Abas pelo nome; telas empilhadas pelo id em BAS_TELAS
const PPG_ONDE = { gastos: ['.bas-gt-folha > [data-sec="onde"]', 'afterend'], inicio: ['.bas-secs > .bas-sec:nth-of-type(2)', 'afterend'], 'ia-hist': ['.bas-ih > header', 'afterend'], entradas: ['.bas-en2-ks', 'afterend'], sonhos: ['.bas-pg, .bas-det', 'fim'], 'sonho-det': ['.bas-pg, .bas-det', 'fim'], cartao: ['.bas-pg, .bas-det', 'fim'], cartoes: ['.bas-tela', 'fim'], categoria: ['.bas-pg, .bas-det', 'fim'], saude: ['.bas-pg, .bas-det', 'fim'], historico: ['.bas-pg, .bas-det', 'fim'], 'ano-hist': ['.bas-pg, .bas-det', 'fim'], 'ano-resumo': ['.bas-tela', 'fim'], raiox: ['.bas-tela', 'fim'], sequencia: ['.bas-tela', 'fim'], proventos: ['.bas-gt-folha', 'fim'], carteira: ['.bas-gt-folha, .bas-pg', 'fim'], novidades: ['.bas-pg, .bas-det', 'fim'] };
// a faixa do Perfil: [a etiqueta, o título, a frase, o botão, a cena, para onde leva]. Só o que é verdade: números dela, sem prêmio que não existe
const PPG_PF = {
  cad: () => `<span class="cd">${bvCif('cadeado', '#FFFFFF')}</span>`,
  dias: (n) => `<svg class="ds" viewBox="0 0 100 100"><circle cx="50" cy="50" r="43"/><circle class="v" cx="50" cy="50" r="43" pathLength="100" stroke-dasharray="${Math.max(4, Math.min(100, n / (+CFG.testeDias || 7) * 100)).toFixed(0)} 100"/></svg><span class="cd m">${bvCif('cifrao', '#FFFFFF')}</span>`,
  cifrao: () => `<span class="cd">${bvCif('cifrao', '#FFFFFF')}</span>`,
  nathan: () => '<img class="bu" src="assets/img/nathan-busto.webp" alt="" decoding="async">',
  familia: () => ['coracao', 'cifrao', 'estrela'].map((f, i) => `<img class="fm f${i}" src="assets/img/${f === 'cifrao' ? 'papel' : 'formas'}/${f}.webp" alt="" decoding="async">`).join(''),
};
function ppgPerfil() {
  if (S.isAdmin || !modoBasico()) return null; const n = +CFG.testeDias, nat = esc(primeiroNome()), livre = cvtLivre(), pat = cvtPatr(), g = jntDados().gastos;
  if (semPlano()) return tgPode() ? ['Grátis', `${n} dias<br>por minha conta`, 'Tudo aberto, sem cartão', 'Começar agora', PPG_PF.cad(), () => tstAbre({ k: 'geral' })]
    : tstUsou() ? ['Seu teste acabou', g > 9 ? `${g} gastos seus,<br>trancados` : 'Está tudo aqui,<br>só que trancado', 'Volte de onde parou', 'Destravar tudo', PPG_PF.cad(), tstFim] : ['Sem plano', 'O seu Cifrão<br>está trancado', `Abre a partir de ${tstR$(precoPlano('organizacao'))}`, 'Escolher o plano', PPG_PF.cad(), () => ofrAbrir()];
  if (tgAtivo()) { const d = Math.max(0, Math.ceil((Date.parse(S.profile.teste && S.profile.teste.fim || S.assinatura.valido_ate) - Date.now()) / 864e5)); return [`Teste até ${tgAte()}`, d <= 1 ? 'Último dia<br>com tudo aberto' : `Mais ${d} dias<br>com tudo aberto`, 'Depois, ele se tranca', 'Quero continuar', PPG_PF.dias(d), tstFim]; }
  if (!temRecurso('carteira')) return livre > 100 ? [nomePlano('investidor'), `Sobraram<br>${cvtR(livre)}`, 'Descubra onde pôr cada real', 'Me mostre', PPG_ARTE.aporte(), () => ppgFilme('aporte')] : [nomePlano('investidor'), 'Pare de digitar<br>gasto por gasto', 'Os seus bancos entram sozinhos', 'Me mostre', PPG_ARTE.bancos(), () => ppgFilme('bancos')];
  if (!temRecurso('carteira_recomendada')) return [nomePlano('completo'), pat > 1000 ? `${cvtR(pat)}<br>nas suas costas?` : 'Investe<br>sozinho?', `Divida o peso com o ${nat}`, 'Quero conhecer', PPG_PF.nathan(), () => ppgFilme('nathan')];
  // Assessoria: a vantagem de verdade que ela tem é chamar a família (1/3 do preço); com a família dentro, ou se entrou por convite, vira a indicação
  return temRecurso('familia') && !(S.famLig || []).length && !/familia/.test((S.assinatura || {}).origem || '') ? ['Na sua Assessoria', 'Quem você ama<br>paga só 1/3', `${famPrecoTxt('completo')} por mês cada um`, 'Chamar alguém', PPG_PF.familia(), () => basAbrir('familia-juntar')]
    : ['Convite', 'Alguém precisa<br>disto também', 'Mande o seu link', 'Convidar', PPG_PF.cifrao(), () => basAbrir('pf-indicar')];
}
const ppgPerfilHtml = () => { const x = ppgPerfil(); return x ? `<button type="button" class="ppgp" data-ppgp data-glass-skip><i class="fu" aria-hidden="true"></i><span class="tx"><small>${esc(x[0])}</small><b>${x[1]}</b><em>${esc(x[2])}</em><u>${x[3]}${icn('seta_d')}</u></span><span class="ar" aria-hidden="true">${x[4]}</span></button>` : ''; };
document.addEventListener('click', (e) => { if (!e.target.closest('[data-ppgp]')) return; const x = ppgPerfil(); if (x) { onbVibra(8); x[5](); } });
function ppgSync() { // fim do render(), chamado por cvtSync
  document.querySelectorAll('.ppgp:not([data-ok])').forEach((f) => { f.dataset.ok = '1'; ppgViva(f); });
  const id = ppgAlvo(); if (!id || S.screen !== 'app' || S.wgEdit) return; const t = basTopoPilha(), k = t ? t.t : basAba(), on = PPG_ONDE[k], L = ppgLista(id); if (k !== PPG_ANT) { PPG_ANT = k; PPG_FEZ++; if (t) PPG_TELAS++; }
  if (on && !document.querySelector('#view .ppg')) { const a = document.querySelector(`#view :is(${on[0]})`); if (a) { const d = document.createElement('div'); d.innerHTML = ppgFaixa(ppgVez(L)); const f = d.firstElementChild; f.addEventListener('click', () => ppgFilme(f.dataset.ppg)); if (on[1] === 'fim') (a.matches('.bas-pg') && a.querySelector(':scope > .bas-gt-folha') || a).append(f); else a.insertAdjacentElement(on[1], f); ppgViva(f); } }
  if (!PPG_T) PPG_T = setTimeout(ppgTalvez, 4200);
}
// a cena só anda à vista
function ppgViva(el) { new IntersectionObserver((L, o) => { if (!el.isConnected) return o.disconnect(); el.classList.toggle('viva', L[L.length - 1].isIntersecting); }).observe(el); }
const ppgDia = () => { try { return JSON.parse(sessionStorage.getItem('fp:ppgF') || '{"n":0,"em":0}'); } catch (e) { return { n: 9, em: 0 }; } };
function ppgTalvez() {
  PPG_T = 0; const id = ppgAlvo(); if (!id || S.screen !== 'app' || E.diasDeConta(S.profile.criadoEm) < 1) return; const v = ppgDia();
  if (v.n && (PPG_TELAS < 7 || Date.now() - v.em < 48e4)) return; if (typeof chegaLivre !== 'function' /* rede lenta: o resto do app ainda está chegando */ || !chegaLivre() || document.querySelector('.trj, .ofr-tela, .tst, .bas-gp, .tour')) return void (PPG_T = setTimeout(ppgTalvez, 2500));
  S.ppgFoi = true; PPG_TELAS = 0; try { sessionStorage.setItem('fp:ppgF', JSON.stringify({ n: v.n + 1, em: Date.now() })); } catch (e) { return; } PPG_N++; try { localStorage.setItem('fp:ppg', PPG_N); } catch (e) { /* ok */ } ppgFilme(ppgVez(ppgLista(id))[0]);
}
// o filme: três tempos sozinhos; tocar de um lado ou do outro muda, segurar para
function ppgFilme(q) {
  if (typeof apcFilme === 'function' && apcPc()) return apcFilme(q); // no computador o anúncio é outro, feito para a tela inteira (src/saas/anuncio-pc.js)
  const x = PPG.find((y) => y[0] === q); if (!x || document.querySelector('.ppf')) return; const id = x[1], F = x[5], d = document.createElement('div'); d.className = 'ppf'; d.dataset.glassSkip = ''; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', `Conheça o plano ${nomePlano(id)}`); d.style.setProperty('--a', x[2].split(',')[0]); d.style.setProperty('--b', x[2].split(',')[1]);
  d.innerHTML = `<div class="brs" aria-hidden="true">${F.map(() => '<i><u></u></i>').join('')}</div><button type="button" class="x" data-p="x" aria-label="Fechar">${icn('x')}</button><i class="lz" aria-hidden="true"></i><div class="ar viva" aria-hidden="true">${PPG_ARTE[q]()}</div><h2 aria-live="polite"></h2>
    <footer>${naLoja() ? '' : `<p class="pr"><b>${esc(brlP(precoAnual(id) / 365))}</b> por dia<small>${esc(nomePlano(id))}, ${esc(brlP(precoAnual(id)))} no plano anual</small></p>`}<button type="button" class="ok" data-p="ok"><span>${q === 'nathan' ? `Quero o ${esc(primeiroNome())} comigo` : `Quero ${id === 'completo' ? 'a' : 'o'} ${esc(nomePlano(id))}`}</span>${icn('seta_d')}</button><button type="button" class="so" data-p="mais">Ver tudo o que muda</button></footer>`;
  document.body.append(d); document.documentElement.classList.add('com-ofr'); basSom('abre'); const h = d.querySelector('h2'), B = [...d.querySelectorAll('.brs u')], ar = d.querySelector('.ar'), foco = document.activeElement; let i = -1, t = 0, ant = 0, para = false, foi = false;
  const vai = (n) => { i = Math.max(0, Math.min(F.length - 1, n)); t = 0; h.innerHTML = F[i]; d.dataset.i = i; B.forEach((b, k) => { b.style.transform = `scaleX(${k < i ? 1 : 0})`; }); if (!onbCalmo()) { h.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 620, easing: ONB_CURVA }); ar.animate([{ scale: .93 + i * .02 }, { scale: 1 }], { duration: 900, easing: ONB_CURVA }); } if (i) basVibra(5); };
  const fim = (dep) => { if (foi) return; foi = true; removeEventListener('keydown', tecla); document.documentElement.classList.remove('com-ofr'); const f = () => { d.remove(); if (dep) dep(); else if (foco && foco.isConnected) foco.focus({ preventScroll: true }); }; if (!dep) basSom('fecha'); if (onbCalmo() || dep) return f(); d.animate([{ transform: 'none' }, { transform: 'translateY(100vh)' }], { duration: 400, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = f; };
  const tecla = (e) => { if (e.key === 'Escape') return fim(); if (e.key !== 'Tab') return; const L = [...d.querySelectorAll('button')], a = L[0], z = L[L.length - 1]; if (document.activeElement === (e.shiftKey ? a : z)) { e.preventDefault(); (e.shiftKey ? z : a).focus(); } }; addEventListener('keydown', tecla);
  const quadro = (n) => { if (!d.isConnected || foi) return; if (ant && !para && !document.hidden) { t += Math.min(250, n - ant); B[i].style.transform = `scaleX(${Math.min(1, t / 3000)})`; if (t > 3000 && i < F.length - 1) vai(i + 1); } ant = n; if (i < F.length - 1 || t < 3000) requestAnimationFrame(quadro); };
  d.addEventListener('pointerdown', (e) => { if (!e.target.closest('button')) para = true; }); d.addEventListener('pointerup', (e) => { if (!para) return; para = false; vai(i + (e.clientX > innerWidth / 3 ? 1 : -1)); requestAnimationFrame(quadro); }); d.addEventListener('pointercancel', () => { para = false; });
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; if (b.dataset.p === 'x') return fim(); onbVibra(10); if (b.dataset.p === 'ok') return fim(() => { if (semPlano()) return ofrAbrir(id); S.checkoutAnual = temAnual(id); iniciarCheckout(id); }); fim(() => ofrAbrir(id)); });
  if (!onbCalmo()) d.animate([{ clipPath: 'inset(100% 0 0 0 round 40px)' }, { clipPath: 'inset(0 0 0 0 round 0px)' }], { duration: 620, easing: ONB_CURVA }); if (onbCalmo()) { h.innerHTML = F[1]; i = 1; } else { vai(0); requestAnimationFrame(quadro); } d.querySelector('.ok').focus({ preventScroll: true });
}
