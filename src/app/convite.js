/* O convite dentro das telas: a página termina numa luz azul e o plano que falta se apresenta numa cena viva, com os números da própria pessoa.
   Sem plano (aba do App): Início = o cadeado com o dinheiro dela em volta; Gastos = o medidor do mês que avisa antes; Patrimônio = a carteira em anel.
   Quem já paga vê só o próximo plano, depois do conteúdo dela: Organizador = a carteira (Investidor); Investidor = o Nathan (Assessoria).
   Ordem de cada um: cena, a pergunta que dói, a virada, três ganhos, o preço por dia ao lado do preço cheio e o botão. Só diga o que é verdade:
   nada de contagem falsa, promessa de rentabilidade nem ativo com nome; o que não é dela leva "Exemplo". */
const cvtIr = (tela) => (temRecurso(tela) ? basIr(tela) : `data-act="bas-plano" data-plano="${planoMinimoDe(tela)}" data-trv`); // atalho do que o plano não tem: aparece e leva ao plano
const cvtR = (v) => esc(brl0(v)), CVT_CLS = [['Renda fixa', '#7FA2FF'], ['Fundos imobiliários', '#FFC23D'], ['Ações', '#3BE07F']];
// a recomendação de verdade do consultor, somada por classe (Assessoria)
function cvtRec() {
  const r = temRecurso('carteira_recomendada') && S.recomendacao, soma = {}; ((r && r.carteira) || []).forEach((x) => { const n = x.classe || x.nome || 'Outros'; soma[n] = (soma[n] || 0) + (+x.alvo || 0); });
  const L = Object.entries(soma).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]); if (!L.length) return ''; const nota = (r.notas || '').trim();
  return basSecao('Onde investir este mês', '', `<div class="card cvt-rec" ${basIr('carteira')} role="button" tabindex="0"><div class="h">${CFG.fotoRosto ? `<img src="${esc(CFG.fotoRosto)}" alt="">` : ''}<span><b>Recomendação do ${esc(primeiroNome())}</b><small>${nota ? esc(nota) : 'Quanto pôr em cada tipo'}</small></span></div>
    <div class="bas-comp-b" aria-hidden="true">${L.map(([, v], i) => `<i style="flex:${v};--bc:${PAL[i % 6]}"></i>`).join('')}</div><ul class="bas-comp-l">${L.map(([n, v], i) => `<li><i style="--bc:${PAL[i % 6]}"></i><span>${esc(n)}</span><b>${fmtPct(v)}</b></li>`).join('')}</ul></div>`);
}
const cvtRenda = () => { const L = (S.C.receita || []).filter((v) => v > 0.5); return L.length ? L.reduce((a, b) => a + b, 0) / L.length : +S.profile.rendaMensal || 0; }, cvtLivre = () => E.disponivelAporte({ C: S.C, mes: S.mes, ate: S.mes, metaMes: S.C.metaAporteMes }).disponivel || 0, cvtPatr = () => (S.C.patrimonio || [])[S.mes] || 0;

/* ---- cena do Início: o cadeado no meio e o dinheiro dela em volta, escondido; ele espia, deixa ver um instante e tranca de novo ---- */
function cvtCofreHtml() {
  const g = objFoco(objAnalise()), L = [['Sobra este mês', cvtLivre(), 'moeda'], ['Entra por mês', cvtRenda(), 'entrada'], [g ? objNomeDe(g) : 'Seu sonho', g ? g.valor || g.alvo || 0 : 0, 'estrela']];
  return `<div class="cvt-cd"><i class="lz"></i>${L.map(([n, v, ic]) => `<div class="or">${icn(ic)}<span><small>${esc(n)}</small><b><s>R$ ••••</s><em>${v > 1 ? cvtR(v) : 'Só falta abrir'}</em></b></span></div>`).join('')}<span class="cif">${bvCif('cadeado', '#FFFFFF')}</span></div>`;
}
function cvtCofre(c, viva) {
  const O = [...c.querySelectorAll('.or')], cif = c.querySelector('.cifrao'), cd = c.querySelector('.cvt-cd'); let a = .9, v = .5, prox = 1.4, abre = 0, ante = 0;
  const espia = () => { abre = 2.3; cd.classList.add('abre'); if (window.Cifrao) Cifrao.expressao(cif, 'cad-espia'); }, poe = () => O.forEach((o, i) => { const t = a + i * Math.PI * 2 / 3, z = Math.sin(t), k = .84 + .16 * z; o.style.transform = `translate(-50%, -50%) translate(${(Math.cos(t) * 112).toFixed(1)}px, ${(62 + z * 46).toFixed(1)}px) scale(${k.toFixed(3)})`; o.style.zIndex = z > 0 ? 3 : 1; o.style.opacity = (.74 + .26 * z).toFixed(2); });
  cd.addEventListener('click', () => { espia(); v = 2.6; onbVibra(12); onbSom('cadeado'); }); poe(); if (onbCalmo()) return;
  viva((dt) => { v += (.5 - v) * Math.min(1, dt * 1.4); a += v * dt; poe(); prox -= dt; if (abre > 0 && (abre -= dt) <= 0) { cd.classList.remove('abre'); if (window.Cifrao) Cifrao.expressao(cif, 'cad-tranca'); } if (prox < 0) { prox = 6.2; ante++; espia(); } });
}

/* ---- cena de Gastos: as compras chegam, o arco do mês enche e ele avisa antes de estourar ---- */
const CVT_COMPRAS = [['Mercado', 'Mercado', .11], ['Delivery', 'Alimentação', .05], ['Posto', 'Transporte', .08], ['Farmácia', 'Saúde', .05], ['Roupas', 'Compras', .1]], CVT_ARCO = Math.PI * 128;
const cvtLim = () => { const s = S.plan.settings, a = Object.values(s.limites || {}).reduce((t, v) => t + (+v || 0), 0); return +s.orcPadrao || a || 0; };
const cvtMedidorHtml = () => `<div class="cvt-md"><i class="lz"></i><div class="nts"></div><svg viewBox="0 0 300 168"><defs><linearGradient id="cvt-g" x1="0" x2="1"><stop offset="0" stop-color="#8fdcff"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs><path class="f" d="M22 150a128 128 0 0 1 256 0"/><path class="v" d="M22 150a128 128 0 0 1 256 0" stroke-dasharray="${CVT_ARCO.toFixed(1)} 999"/></svg><span class="cif">${bvCif('cifrao', '#FFFFFF')}</span><p><small>Ainda dá para gastar</small><b></b></p></div>`;
function cvtMedidor(c, viva) {
  const lim = cvtLim() || 3000, md = c.querySelector('.cvt-md'), arco = c.querySelector('.v'), num = c.querySelector('p b'), diz = c.querySelector('p small'), nts = c.querySelector('.nts'), cif = c.querySelector('.cifrao'); let uso = .46, i = 0, prox = .8, era = lim * .54;
  const poe = () => { arco.style.strokeDashoffset = (CVT_ARCO * (1 - uso)).toFixed(1); const r = Math.max(0, lim * (1 - uso)); if (S.privado) num.textContent = brl0(r); else bvConta(num, Math.round(era), Math.round(r), (v) => brl0(v)); era = r; };
  const avisa = (sim) => { md.classList.toggle('aviso', sim); diz.textContent = sim ? 'Calma! Só restam' : 'Ainda dá para gastar'; if (sim && window.Cifrao) Cifrao.expressao(cif, 'susto'); };
  const compra = () => { const [n, area, f] = CVT_COMPRAS[i++], e = document.createElement('div'); e.className = 'nt'; e.innerHTML = `<i>${basCatIc(area)}</i><span><b>${n}</b><small>Anotado sozinho</small></span><em>−${cvtR(Math.round(lim * f / 5) * 5)}</em>`; nts.append(e);
    const some = () => { e.remove(); uso += f; poe(); if (uso > .8) avisa(true); }; if (onbCalmo()) return some();
    e.animate([{ transform: 'translateY(-46px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .22, easing: 'ease' }, { transform: 'none', opacity: 1, offset: .74, easing: 'cubic-bezier(.6, 0, .8, .3)' }, { transform: 'translateY(118px) scale(.18)', opacity: 0 }], { duration: 1650, easing: 'cubic-bezier(.2, 1.3, .4, 1)' }).onfinish = some; };
  poe(); if (onbCalmo()) { uso = .85; poe(); avisa(true); return; }
  viva((dt) => { if ((prox -= dt) > 0) return; if (i < CVT_COMPRAS.length) { prox = 1.75; return compra(); } prox = 4.2; if (i++ > CVT_COMPRAS.length) { i = 0; uso = .46; avisa(false); poe(); prox = 1.3; } });
}

/* ---- cena do Patrimônio: o anel das boas-vindas com a carteira dela, se já houver duas classes ---- */
function cvtFatias() {
  const m = {}; try { cartAnalise().K.classes.forEach((c) => { const n = c.classe || 'Outros'; m[n] = (m[n] || 0) + c.valor; }); } catch (e) { /* sem ativos: o exemplo */ }
  const L = Object.entries(m).filter((x) => x[1] > 1).sort((a, b) => b[1] - a[1]), T = L.reduce((t, x) => t + x[1], 0); if (L.length < 2 || S.privado) return null; const top = L.slice(0, 4), r = L.slice(4).reduce((t, x) => t + x[1], 0); if (r) top.push(['Outros', r]);
  const k = top.map((x) => Math.max(.07, x[1] / T)), s = k.reduce((a, b) => a + b, 0), C = ['#4C7DFF', '#8B5CF6', '#12B886', '#FF9A3D', '#F0436B'], ic = ['barras', 'tendencia', 'escudo', 'casa', 'pizza']; return top.map(([n, v], i) => [n, C[i], Math.round(v), k[i] / s, ic[i], v / T]);
}
const cvtAnelHtml = (F) => `<div class="cvt-an"><div class="bv-tela">${bvAnelHtml(F || undefined)}${bvAnelCard()}</div>${F ? '' : '<i class="ex">Exemplo</i>'}</div>`;

/* ---- cena do Nathan: a divisão do dinheiro é o aro da foto; trocar o perfil redivide na hora ---- */
const CVT_PERFIS = [['Conservador', [80, 12, 8]], ['Moderado', [55, 20, 25]], ['Arrojado', [35, 20, 45]]], CVT_ARO = Math.PI * 2 * 104;
const cvtNathanHtml = () => `<div class="cvt-nt"><i class="lz"></i><svg viewBox="0 0 260 260">${CVT_CLS.map(([, c]) => `<circle cx="130" cy="130" r="104" stroke="${c}"/>`).join('')}</svg><span class="ft">${ofrRosto()}</span>${CVT_CLS.map(([n, c]) => `<span class="et" style="--c:${c}"><b></b><small>${n === 'Fundos imobiliários' ? 'Fundos' : n}</small></span>`).join('')}<p class="fa"></p><div class="sg" role="group" aria-label="Perfil">${CVT_PERFIS.map(([n], i) => `<button type="button" data-cvt="p${i}">${n}</button>`).join('')}</div><i class="ex">Exemplo</i></div>`;
function cvtNathan(c, viva) {
  const A = [...c.querySelectorAll('circle')], ET = [...c.querySelectorAll('.et')], fa = c.querySelector('.fa'), B = [...c.querySelectorAll('.sg button')], F = ['Primeiro, dormir tranquilo.', 'Crescer, com o pé no chão.', 'Mais ações, com paciência.']; let k = 1, prox = 3.4;
  const poe = (i) => { k = i; let ini = 0; B.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); CVT_PERFIS[i][1].forEach((p, j) => { const L = CVT_ARO * p / 100, m = (ini + p / 2) / 100 * Math.PI * 2 - Math.PI / 2; A[j].style.strokeDasharray = `${Math.max(1, L - 24).toFixed(1)} ${CVT_ARO.toFixed(1)}`; A[j].style.strokeDashoffset = (-(CVT_ARO * ini / 100) - 12).toFixed(1); ET[j].style.transform = `translate(-50%, -50%) translate(${(Math.cos(m) * Math.min(146, innerWidth / 2 - 42)).toFixed(0)}px, ${(Math.sin(m) * 118).toFixed(0)}px)`; ET[j].firstElementChild.textContent = `${p}%`; ini += p; }); fa.textContent = F[i]; bvPula(fa, [{ opacity: 0, scale: .7 }, { opacity: 1, scale: 1 }], 480); };
  B.forEach((b, i) => b.addEventListener('click', () => { prox = 9; onbVibra(8); onbSom('cor'); poe(i); })); poe(1); if (!onbCalmo()) viva((dt) => { if ((prox -= dt) < 0) { prox = 3.4; poe((k + 1) % 3); } });
}

/* ---- o convite inteiro ---- */
const CVT_DIA = (id) => precoAnual(id) / 365;
function cvtQual() { // qual cena esta pessoa vê nesta tela
  const a = basAba(); if (basTopoPilha()) return ''; if (semPlano()) return ofrNoPerfil() ? '' : a === 'gastos' ? 'medidor' : a === 'investir' ? 'anel' : 'cofre';
  return a !== 'investir' || S.isAdmin ? '' : !temRecurso('carteira') ? 'anel' : !temRecurso('carteira_recomendada') ? 'nathan' : '';
}
function cvtDados(q) { // h: a pergunta; s: a virada; g: ganhos
  const renda = cvtRenda() * 12, livre = cvtLivre(), pat = cvtPatr();
  return { cofre: { h: renda > 1000 ? `${cvtR(renda)} por ano<br>passam pela sua mão.<br><em>Quanto fica?</em>` : 'O seu dinheiro<br>vai para algum lugar.<br><em>Você sabe qual?</em>', s: 'Aqui você vê cada real, decide para onde ele vai e põe data no que quer.', g: [['gasto', 'Gastos sem digitar'], ['cal', 'O mês dia a dia'], ['estrela', 'Data para o sonho']] },
    medidor: { h: 'O limite avisa antes.<br><em>O arrependimento,<br>só depois.</em>', s: `Dois deliverys a menos no mês já pagam o plano. O resto que você deixa de gastar é seu.`, g: [['sino', 'Aviso antes do limite'], ['cartao', 'Cada cartão no lugar'], ['balao', '“Posso gastar?”']] },
    anel: { h: pat > 1000 ? `Você tem ${cvtR(pat)}.<br><em>Ele está trabalhando<br>para você?</em>` : 'O seu dinheiro parado<br><em>perde valor<br>todos os dias.</em>', s: pat > 1000 ? 'Veja onde está cada parte, o que já rendeu e onde pôr o próximo aporte.' : 'A inflação não espera. Veja onde está cada parte e onde pôr o próximo aporte.', g: [['pizza', 'Carteira inteira'], ['moeda', 'Cada provento'], ['banco', 'Bancos ao vivo']] },
    nathan: { h: livre > 100 ? `Você tem ${cvtR(livre)}<br>para investir.<br><em>E se errar sozinho?</em>` : 'Investir sozinho<br>sai caro.<br><em>Principalmente<br>quando erra.</em>', s: `O ${esc(primeiroNome())} olha a sua carteira de verdade e diz quanto pôr em cada tipo, todo mês.`, g: [['pizza', 'Carteira para você'], ['balao', 'Fale direto com ele'], ['doc', 'Relatório pronto']] } }[q];
}
function cvtSync() { // fim do render(), chamado por ofrAppSync
  ppgSync(); asnSync(); rcdSync(); jntSync();
  const q = modoBasico() && S.screen === 'app' && S.profile && S.C ? cvtQual() : ''; let pil = document.getElementById('ofr-cta'); if (!q || !semPlano()) { if (pil) pil.remove(); pil = null; } if (!q) return;
  const cx = document.querySelector('#view :is(.bas-secs, .bas-gt-folha)'); if (!cx || cx.querySelector('.cvt')) return; const livre = semPlano(), id = q === 'nathan' ? 'completo' : 'investidor', d = cvtDados(q), n = +CFG.testeDias, F = q === 'anel' ? cvtFatias() : null;
  // sem plano: fica à vista só o começo da tela; o resto some na luz
  if (livre) { let y = 0; cx.querySelectorAll(':scope > .bas-sec').forEach((s) => { if (y > 300) return void (s.hidden = true); y += s.offsetHeight; if (y > 470) { s.style.maxHeight = `${s.offsetHeight - y + 470}px`; s.style.overflow = 'hidden'; } }); }
  const [bt, faz] = !livre ? [q === 'nathan' ? `Quero o ${esc(primeiroNome())} comigo` : 'Abrir a minha carteira', () => ofrAbrir(id)] : tgPode() ? [`Começar ${n} dias grátis`, () => tstAbre({ k: TST_CTX[basAba()] ? basAba() : 'geral' })] : tstUsou() ? ['Continuar com tudo', tstFim] : ['Destravar o meu Cifrão', () => ofrAbrir(id)];
  const dia = brl(CVT_DIA(id)), risco = livre && tgPode() ? 'Sem cartão. No fim, nada é cobrado sozinho.' : naLoja() ? 'Cancele quando quiser, direto na loja.' : 'Não gostou? Em 7 dias, devolvemos tudo.';
  const u = document.createElement('section'); u.className = `cvt c-${q}${livre ? ' sem' : ''}`; u.dataset.glassSkip = '';
  u.innerHTML = `<div class="cena"${q === 'nathan' ? '' : ' aria-hidden="true"'}>${{ cofre: cvtCofreHtml, medidor: cvtMedidorHtml, anel: () => cvtAnelHtml(F), nathan: cvtNathanHtml }[q]()}</div><h2>${d.h}</h2><p class="vir">${d.s}</p>
    <ul>${d.g.map(([ic, t]) => `<li>${icn(ic)}<span>${t}</span></li>`).join('')}</ul>
    ${naLoja() ? '' : `<div class="pr"><span><small>${esc(nomePlano(id))}</small><b>${esc(dia)}<i> por dia</i></b></span><p>${esc(brlP(precoAnual(id)))}<br>no plano anual</p></div>`}
    <button type="button" class="ok" data-cvt="ok"><span>${bt}</span>${icn('seta_d')}</button><p class="ri">${icn('escudo')}<span>${risco}</span></p>${livre ? `<button type="button" class="so" data-cvt="so">Só organizar os gastos, por ${tstR$(precoPlano('organizacao'))} por mês</button>` : ''}`;
  cx.append(u); u.querySelector('.ok').addEventListener('click', () => { onbSom('ok'); faz(); }); const so = u.querySelector('.so'); if (so) so.addEventListener('click', () => ofrAbrir('organizacao'));
  // a cena só se mexe à vista: um laço por convite, que morre com ele
  const cena = u.querySelector('.cena'); let anda = null, visto = false, ant = 0; const quadro = (t) => { if (!u.isConnected || !visto || document.hidden) return void (ant = 0); if (ant) anda(Math.min(.05, (t - ant) / 1000)); ant = t; requestAnimationFrame(quadro); }, viva = (f) => { anda = f; };
  let montou = false; const monta = () => { if (montou) return; montou = true; ({ cofre: cvtCofre, medidor: cvtMedidor, nathan: cvtNathan, anel: () => bvAnel(cena.querySelector('.bva'), F || undefined) })[q](cena, viva); };
  const olha = new IntersectionObserver((L) => { visto = L[L.length - 1].isIntersecting; if (visto) monta(); const tl = cena.querySelector('.bv-tela'); if (tl) tl.classList.toggle('viva', visto); if (visto && anda && !ant) requestAnimationFrame(quadro); }, { rootMargin: '80px 0px' }); olha.observe(cena);
  // os blocos entram um a um; a pílula de baixo some quando o botão grande está à vista
  const entra = new IntersectionObserver((L) => L.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('viu'); entra.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }); u.querySelectorAll('h2, .vir, li, .pr, .ok').forEach((x) => (onbCalmo() || S.cvtViu === q ? x.classList.add('viu') : entra.observe(x))); S.cvtViu = q;
  if (!livre) return; if (!pil) { pil = document.createElement('button'); pil.id = 'ofr-cta'; pil.type = 'button'; pil.dataset.glassSkip = ''; document.body.append(pil); }
  pil.innerHTML = `${OFR_CAD}<span><b>${bt}</b><small>${tgPode() ? 'Sem cartão, tudo liberado' : `A partir de ${esc(brlP(precoPlano('organizacao')))} por mês`}</small></span>`; pil.onclick = faz; new IntersectionObserver((L) => pil.classList.toggle('some', L[L.length - 1].isIntersecting || L[L.length - 1].boundingClientRect.top < 0)).observe(u.querySelector('.ok'));
}
