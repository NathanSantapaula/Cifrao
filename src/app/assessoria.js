/* Assessoria: a página do cliente com o consultor (plano Assessoria e o próprio consultor), refeita em 25/12/2026.
   Ordem: o Nathan falando com ela (a última mensagem dele, com o aro do plano em volta), quanto pôr em cada tipo este mês, a carteira
   de hoje caminhando até o plano, a pasta com as entregas, o pedido de análise e a conversa marcada. Sem estratégia ainda: o que falta ela fazer para ele montar.
   As contas saem de E.analiseCarteira com os alvos que ELE gravou (S.recomendacao): nada aqui inventa recomendação. Carrega antes de app.js. */
const I_ASS = ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M6 7.4l-.6 0-.6 .2-.5 .2-.5 .3-.5 .4-.4 .5-.3 .5-.2 .5-.2 .6 0 .6 0 6.4 0 .6 .2 .6 .2 .5 .3 .5 .4 .5 .5 .4 .5 .3 .5 .2 .6 .2 .6 0 12 0 .6 0 .6-.2 .5-.2 .5-.3 .5-.4 .4-.5 .3-.5 .2-.5 .2-.6 0-.6 0-6.4 0-.6-.2-.6-.2-.5-.3-.5-.4-.5-.5-.4-.5-.3-.5-.2-.6-.2-.6 0zM13 12.2l.3 .1 .2 .2 .2 .2 .1 .3 0 1.2-.1 .3-.2 .2-.4 .3-.3 0-1.8 0-.3-.1-.2-.2-.3-.4 0-.3 0-1 .1-.3 .2-.2 .2-.2 .3-.1z"/><path fill-opacity=".42" d="M10.3 2.8l-.3 .1-.7 .3-.2 .3-.4 .6-.3 .6 0 1.6 1.9 0 0-.8 .2-.4 .3-.3 .5-.1 1.6 0 .4 .2 .2 .2 .2 .3 0 .9 1.9 0 0-1.2-.1-.7-.3-.7-.5-.5-.4-.1-.6-.3z"/></g>');
const basAssPode = () => temRecurso('carteira_recomendada') || !!S.isAdmin;
const ASS_DEMO = () => { const d = (n) => new Date(Date.now() - n * 864e5).toISOString(), nome = asnEu();
  return [{ id: 'd1', de: 'assessor', texto: `Oi${nome ? `, ${nome}` : ''}! Este é o nosso canal. Por aqui eu mando a estratégia da sua carteira, os relatórios e os recados do mês.`, criado_em: d(9) },
    { id: 'd2', de: 'assessor', texto: 'Mandei o relatório de novembro. Sua carteira está bem perto dos alvos; vale reforçar renda fixa no próximo aporte.', anexo: 'demo:relatorio', anexo_nome: 'Relatório de novembro.pdf', criado_em: d(3) },
    { id: 'd3', de: 'assessor', texto: 'Quando puder, marque a nossa conversa do mês. Quero te mostrar o que mudou.', criado_em: d(1) }]; };
function assCarregar(forca) {
  if (S.assCarr && !forca) return; S.assCarr = true;
  Promise.resolve(typeof Store.listMensagens === 'function' ? Store.listMensagens(S.user && S.user.id) : null)
    .then((l) => { S.assOk = Array.isArray(l); S.assMsgs = Array.isArray(l) ? (Store.mode === 'cloud' ? l : ASS_DEMO().concat(l)) : []; })
    .catch(() => { S.assOk = false; S.assMsgs = []; })
    .then(() => { if (document.querySelector('.asn, .bas-pg-assc')) render(); });
}
const assQuando = (iso) => { const t = new Date(iso), h = new Date(), dd = Math.round((new Date(h.toDateString()) - new Date(t.toDateString())) / 864e5);
  return dd === 0 ? t.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : dd === 1 ? 'ontem' : dd < 7 ? `há ${dd} dias` : t.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }); };
const assVisto = () => { try { return +localStorage.getItem('fp:assVisto') || 0; } catch (e) { return 0; } };
const assNovas = () => (S.assMsgs || []).filter((m) => m.de === 'assessor' && new Date(m.criado_em).getTime() > assVisto()).length;

const asnPc = (v) => (v > 0 && v < 1 ? '<1%' : `${Math.round(v)}%`);
const asnEu = () => (S.profile.apelido || S.profile.nome || '').trim().split(' ')[0];
const asnAgenda = () => (CFG.agendaUrl ? `href="${esc(CFG.agendaUrl)}" target="_blank" rel="noopener"` : 'role="button" data-act="contact"');
// a carteira de hoje contra os alvos dele, por classe; o que ele indicou e ela não tem entra com zero
function asnPlano() {
  const r = S.recomendacao, L = ((r && r.carteira) || []).filter((x) => +x.alvo > 0); if (!L.length) return null;
  let M; try { M = cartModel(); } catch (e) { M = { items: [], aporte: 0 }; } const tem = new Set(), alvo = new Map(L.map((x) => [E.norm(x.nome), +x.alvo]));
  const itens = M.items.filter((i) => !i.fora).map((i) => { const n = E.norm(i.a.nome); tem.add(n); return { nome: i.a.nome, classe: i.a.classe || 'Outros', tipo: '', alvo: alvo.get(n) || 0, valor: i.valor }; }).concat(L.filter((x) => !tem.has(E.norm(x.nome))).map((x) => ({ nome: x.nome, classe: x.classe || 'Outros', tipo: '', alvo: +x.alvo, valor: 0 })));
  const K = E.analiseCarteira({ aporte: M.aporte, itens }), C = K.classes.filter((c) => c.alvo > .05 || c.atual > .05).sort((a, b) => b.alvo - a.alvo || b.atual - a.atual); C.forEach((c, i) => { c.cor = PAL[i % PAL.length]; });
  return { K, C, aporte: M.aporte, nota: (r.notas || '').trim(), em: r.atualizado_em };
}

/* ---- as peças ---- */
const ASN_FOTO = 'assets/img/nathan-busto.webp'; let ASN_IMG = null; // a foto já fica na memória antes de a tela abrir: sem ela, a cena começava vazia
const ASN_R = 128, ASN_V = Math.PI * 2 * ASN_R;
function asnAro(P) { // o plano dele é o aro em volta da foto
  const L = P ? P.C.filter((c) => c.alvo > 0) : [{ alvo: 100, cor: 'rgba(255,255,255,.5)' }]; let ini = 0;
  return `<svg class="aro" viewBox="0 0 300 300" aria-hidden="true">${L.map((c, i) => { const w = ASN_V * c.alvo / 100, vao = L.length > 1 ? 15 : 0, h = `<circle cx="150" cy="150" r="${ASN_R}" style="--cc:${c.cor};stroke:color-mix(in srgb, ${c.cor} 62%, #fff);--l:${Math.max(.5, w - vao).toFixed(1)};--i:${i}" stroke-dashoffset="${(-ini - vao / 2).toFixed(1)}"/>`; ini += w; return h; }).join('')}<circle class="luz" cx="150" cy="150" r="${ASN_R}"/></svg>`;
}
function asnPalco(P) {
  const msgs = S.assMsgs || [], u = msgs.filter((m) => m.de === 'assessor').pop(), novas = assNovas(), curto = esc(primeiroNome()), eu = asnEu();
  const fala = u ? esc(u.texto) : S.assMsgs ? `${eu ? `${esc(eu)}, e` : 'E'}ste é o nosso canal. Escreva quando quiser.` : '';
  return `<div class="asn-pal">${asnAro(P)}<span class="cif" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><img class="ele" src="${ASN_FOTO}" alt="" decoding="sync">
    <button class="fala${fala ? '' : ' espera'}" ${basIr('ass-chat')}><span class="h"><b>${curto}</b>${u ? `<time>${esc(assQuando(u.criado_em))}</time>` : ''}${novas ? `<i>${novas} ${novas === 1 ? 'nova' : 'novas'}</i>` : ''}</span><span class="t">${fala || '<s></s><s></s><s></s>'}</span></button></div>
    <div class="asn-bt"><button class="ok" ${basIr('ass-chat')}>${icn('balao')}Responder</button><a class="vd" ${asnAgenda()}>${icn('cal')}Marcar conversa</a></div>`;
}
// quanto pôr em cada tipo este mês, pelo plano dele e pelo que sobra dela
function asnMes(P) {
  const curto = esc(primeiroNome()), L = P.C.filter((c) => c.sug >= 1).sort((a, b) => b.sug - a.sug), T = L.reduce((t, c) => t + c.sug, 0);
  if (!L.length) return `<div class="card asn-mes nada"><b>${P.aporte >= 1 ? 'Está tudo no lugar.' : 'Este mês já foi.'}</b><p>${P.aporte >= 1 ? 'A sua carteira já segue o plano.' : 'Quando sobrar dinheiro, eu mostro aqui quanto pôr em cada tipo.'}</p></div>`;
  return `<div class="card asn-mes"><p class="q">Você tem</p><b class="n" data-asn-n="${T}">${esc(brl0(T))}</b><p class="q">para investir. O plano do ${curto} é este:</p>
    <ul>${L.slice(0, 4).map((c, i) => `<li style="--c:${c.cor};--w:${Math.max(9, c.sug / L[0].sug * 100).toFixed(1)}%;--i:${i}"><span>${esc(c.classe)}</span><b>${esc(brl0(c.sug))}</b><i><u></u></i></li>`).join('')}</ul>${L.length > 4 ? `<small class="ma">e mais ${L.length - 4} ${L.length - 4 === 1 ? 'tipo' : 'tipos'}</small>` : ''}
    <button class="btn primary bas-cta" ${basIr('aporte')}>Registrar o que investi</button></div>`;
}
const ASN_ESTADOS = [['atual', 'Hoje'], ['depois', 'Com o aporte'], ['alvo', 'No plano']];
function asnCaminho(P) {
  const e = S.asnV || 'atual', ad = P.K.aderencia, curto = esc(primeiroNome());
  return `<div class="card asn-cam" data-e="${e}">${P.nota ? `<blockquote>${CFG.fotoRosto ? `<img src="${esc(CFG.fotoRosto)}" alt="">` : ''}<p>${esc(P.nota)}</p></blockquote>` : ''}
    ${ad == null ? '' : `<p class="ad"><b>${Math.round(ad * 100)}%</b><span>${ad > .97 ? 'Você está no plano dele.' : P.K.mesesEquilibrio > 0 && P.K.mesesEquilibrio < 25 ? `do caminho feito. Neste ritmo, chega em ${P.K.mesesEquilibrio} ${P.K.mesesEquilibrio === 1 ? 'aporte' : 'aportes'}.` : 'do caminho até o plano.'}</span></p>`}
    <div class="fx" aria-hidden="true">${P.C.map((c) => `<i style="--c:${c.cor};flex-grow:${Math.max(.01, c[e]).toFixed(2)}" data-k="${esc(c.classe)}"></i>`).join('')}</div>
    <div class="sg" role="group" aria-label="Ver a carteira">${ASN_ESTADOS.filter((x) => x[0] !== 'depois' || P.aporte >= 1).map(([k, n]) => `<button data-asn="${k}" aria-pressed="${k === e}">${n}</button>`).join('')}</div>
    <ul>${P.C.map((c) => `<li style="--c:${c.cor}"><i></i><span>${esc(c.classe)}</span><b>${asnPc(c[e])}</b></li>`).join('')}</ul>
    <details><summary>Ativo por ativo${icn('seta_d')}</summary><ul class="atv">${P.K.itens.filter((i) => i.pctAlvo > 0).sort((a, b) => b.pctAlvo - a.pctAlvo).map((i) => `<li><span>${esc(i.nome)}</span><small>${i.v > 0 ? `hoje ${asnPc(i.pctAtual)}` : 'novo'}</small><b>${asnPc(i.pctAlvo)}</b></li>`).join('')}</ul><button class="btn bas-ass-b2" data-act="bas-rec-aplicar">Usar como meus alvos</button></details>
    <small class="em">${P.em ? `Plano do ${curto}, de ${esc(new Date(P.em).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }))}. ` : ''}Investir tem risco: não há garantia de retorno.</small></div>`;
}
// ainda sem estratégia: o que falta dela para ele montar
function asnFalta() {
  const curto = esc(primeiroNome()), T = E.trilhaComeco(S.plans, S.profile, 'completo'), n = T.itens.length - T.feitas;
  return `<div class="card asn-fal"><h3>${n ? `O ${curto} monta o seu plano<br>com o que você contar.` : `O ${curto} já tem tudo.`}</h3><p>${n ? `${n === 1 ? 'Falta 1 resposta' : `Faltam ${n} respostas`}. Leva menos de ${Math.max(2, n)} minutos.` : 'A divisão do seu dinheiro chega aqui. Eu te aviso.'}</p>
    <div class="pt" aria-hidden="true">${T.itens.map((i, k) => `<i class="${i.feito ? 'ok' : ''}" style="--i:${k}">${icn(i.feito ? 'check' : (GUI[i.id] || {}).ic || 'doc')}</i>`).join('')}</div>
    ${n ? '<button class="btn primary bas-cta" data-asn="gui">Continuar</button>' : ''}<button class="btn bas-ass-b2" ${basIr('alvos')}>Definir meus próprios alvos</button></div>`;
}
/* ---- a pasta: tudo o que a Assessoria entrega, cada folha no estado de verdade. Folha pronta abre; a que ele ainda não mandou é um molde, e tocar nela já deixa o pedido escrito ---- */
const asnMesDe = (m) => { const t = E.norm(m.anexo_nome || ''), L = [...Array(12)].map((_, i) => new Date(2026, i, 15).toLocaleDateString('pt-BR', { month: 'long' })); return L.find((x) => t.includes(E.norm(x))) || L[new Date(m.criado_em).getMonth()]; };
function asnFolhas(P) { // [pronta, título, estado, desenho, atributos, id, nome curto]: as prontas vêm antes
  const nat = primeiroNome(), F = [], an = (S.assMsgs || []).filter((m) => m.anexo).slice(-3).reverse(), invest = (() => { try { return cartModel().items.length; } catch (e) { return 0; } })(), H = (histDados().anos || []).find((l) => l.ano === NOW_Y && l.preenchido), falta = `O ${nat} ainda não enviou`, mes = MES_LONGO[NOW_M], M = (t) => t[0].toUpperCase() + t.slice(1), pd = (a) => E.pedidos(S.assMsgs).some((p) => !p.resposta && p.assunto === a), vazia = (a, k) => (pd(a) ? ['Pedido enviado', basIr('ass-chat')] : [falta, `data-asn-pede="${k}"`]), [cs, ca] = vazia('Carteira recomendada', 'carteira'), [rs, ra] = vazia(`Relatório de ${mes}`, 'relatorio');
  an.forEach((m) => F.push([1, `Relatório de ${asnMesDe(m)}`, `Do ${nat}, ${assQuando(m.criado_em)}`, 'linha', `data-act="ass-anexo" data-id="${esc(m.id)}"`, `r${m.id}`, M(asnMesDe(m))]));
  F.push(H ? [1, 'O seu ano, até aqui', 'Pronto para abrir', 'ano', basIr('ano-hist', { id: NOW_Y }), 'ano', 'O seu ano'] : [0, 'O seu ano, até aqui', 'Falta anotar o primeiro mês', 'ano', 'data-asn="gui"', 'ano', 'O seu ano']);
  F.push(invest ? [1, 'Investimentos de hoje', 'Gerar em PDF', 'pdf', 'data-act="ass-relatorio"', 'pdf', 'PDF de hoje'] : [0, 'Investimentos de hoje', 'Falta cadastrar o primeiro', 'pdf', basIr('aporte'), 'pdf', 'PDF de hoje']);
  F.push(P ? [1, 'Carteira recomendada', `Do ${nat}${P.em ? `, ${assQuando(P.em)}` : ''}`, 'anel', 'data-asn="cam"', 'cart', 'Carteira'] : [0, 'Carteira recomendada', cs, 'anel', ca, 'cart', 'Carteira']);
  if (!an.length) F.push([0, `Relatório de ${mes}`, rs, 'linha', ra, 'rel', M(mes)]); return F.sort((x, y) => y[0] - x[0]);
}
// "Na mesa": uma capa grande por entrega; as fichas embaixo trocam a capa. A que o Nathan ainda não enviou fica apagada e leva ao pedido pronto
const ASN_ARTE = { ano: () => bvCif('cifrao', '#FFFFFF'), pdf: () => bvCif('moeda', '#FFFFFF'), linha: () => '<svg viewBox="0 0 60 44"><path d="M4 38C18 36 23 24 32 22S46 12 56 5"/></svg>',
  anel: () => '<svg viewBox="0 0 44 44"><g transform="rotate(-90 22 22)"><circle cx="22" cy="22" r="15" stroke-dasharray="52 95"/><circle cx="22" cy="22" r="15" stroke-dasharray="20 95" stroke-dashoffset="-58" opacity=".62"/><circle cx="22" cy="22" r="15" stroke-dasharray="9 95" stroke-dashoffset="-82" opacity=".34"/></g></svg>' };
const asnMesaK = (F) => { const k = F.findIndex((f) => f[5] === S.asnMesa); return k < 0 ? 0 : k; };
function asnCapa(F, k) {
  const [ok, t, sub, a, at] = F[k], pede = /asn-pede/.test(at);
  return `<button type="button" class="cp ${a}${ok ? '' : ' mo'}" ${at}>${logoMarca()}<span class="asn-ar" aria-hidden="true">${ASN_ARTE[a]()}</span><span class="t"><b>${esc(t)}</b><small>${esc(sub)}</small>${pede ? '<em>Pedir</em>' : ''}</span></button>`;
}
function asnMesa(P) {
  const F = asnFolhas(P), k = asnMesaK(F);
  return `<div class="asn-ms"><div class="pi">${asnCapa(F, k)}</div><div class="fi" role="group" aria-label="O que está na mesa">${F.map((f, i) => `<button type="button" class="${f[0] ? '' : 'mo'}" data-asn-ms="${esc(f[5])}" aria-pressed="${i === k}">${esc(f[6])}</button>`).join('')}</div></div>`;
}
function asnMesaVai(id, lado) {
  const c = document.querySelector('#view .asn-ms'), F = c && asnFolhas(asnPlano()), de = c && asnMesaK(F); if (!c) return; S.asnMesa = id; const k = asnMesaK(F); if (k === de) return;
  c.querySelectorAll('.fi button').forEach((b, i) => { b.setAttribute('aria-pressed', i === k); if (i === k) b.parentNode.scrollTo({ left: b.offsetLeft - 60, behavior: onbCalmo() ? 'auto' : 'smooth' }); });
  const pi = c.querySelector('.pi'), velha = pi.lastElementChild, d = lado || (k > de ? 1 : -1); pi.querySelectorAll('.sai').forEach((x) => x.remove()); pi.insertAdjacentHTML('afterbegin', asnCapa(F, k)); const nova = pi.firstElementChild; if (typeof Cifrao !== 'undefined' && Cifrao.liga) Cifrao.liga(nova);
  if (onbCalmo()) return velha.remove(); velha.classList.add('sai'); velha.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-d * 108}%) rotate(${-d * 7}deg)`, opacity: 1, offset: .9 }, { transform: `translateX(${-d * 112}%) rotate(${-d * 7}deg)`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.5, 0, .7, .4)', fill: 'forwards' }).finished.then(() => velha.remove(), () => {});
  nova.animate([{ transform: 'translateY(-17px) scale(.93)', filter: 'brightness(.5)' }, { transform: 'none', filter: 'none' }], { duration: 620, easing: 'cubic-bezier(.2, 1.25, .3, 1)' });
}
/* ---- o pedido: sai dos números dela (E.sugestoesPedido) e vai como recado comum, com o dado junto; em Clientes ele aparece em "Esperando você" ---- */
const asnR$ = (v) => `${mSim} ${nf0(v)}`; // o recado leva o número de verdade; na tela, com o olho fechado, passa por brl0
function asnSugestoes(P) {
  if (!S.plan || !S.C) return []; const c = planCtx().carry, m = NOW_M, por = {}; if (S.year === NOW_Y) for (let k = Math.max(0, m - 3); k <= m; k++) { const g = E.gastosAreaMes(S.plan, c, k); Object.keys(g).forEach((a) => { (por[a] = por[a] || Array(12).fill(0))[k] = g[a]; }); }
  return E.sugestoesPedido({ mes: m, livre: S.year === NOW_Y ? E.disponivelAporte({ C: S.C, mes: m, ate: m, metaMes: S.C.metaAporteMes }).disponivel : 0, aderencia: P ? P.K.aderencia : null, areas: Object.keys(por).map((area) => ({ area, valores: por[area] })), reserva: E.metaReserva({ C: S.C, varia: !!S.profile.rendaVaria, patrimonio: S.C.patrimonio[m], hoje: { ano: NOW_Y, mes: m } }) });
}
// cada pedido: [título, assunto, texto com o dado entre ⟦ ⟧, pergunta curta]. d = como escrever o dinheiro
function asnTextos(P, d) {
  const mes = MES_LONGO[NOW_M], n1 = (v) => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }), nat = primeiroNome(), T = {};
  asnSugestoes(P).forEach((x) => { T[x.id] = { livre: () => [`${d(x.v)} parados`, `${d(x.v)} livres em ${mes}`, `${nat}, sobraram ⟦${d(x.v)}⟧ em ${mes} e eu ainda não investi. Onde ponho?`, 'Onde ponho este dinheiro?'], plano: () => [`Carteira ${x.pct}% no plano`, `Carteira ${x.pct}% no plano`, `${nat}, a minha carteira está ⟦${x.pct}%⟧ no plano que você montou. O que eu ajusto primeiro?`, 'O que eu ajusto primeiro?'],
    area: () => [`${x.area} subiu ${x.pct}%`, `${x.area} subiu ${x.pct}%`, `${nat}, ${x.area} subiu ⟦${x.pct}%⟧ em ${mes} e já soma ⟦${d(x.v)}⟧. Isso atrapalha o meu plano?`, 'Isso atrapalha o meu plano?'], reserva: () => [`Reserva para ${n1(x.cobertos)} ${x.cobertos >= 2 ? 'meses' : 'mês'}`, `Reserva cobre ${n1(x.cobertos)} de ${x.meses} meses`, `${nat}, a minha reserva cobre ⟦${n1(x.cobertos)} de ${x.meses} meses⟧. Está bom para mim ou é melhor completar antes de investir?`, 'Está bom para mim?'] }[x.id](); });
  if (S.asnPed === 'carteira') T.carteira = ['Carteira recomendada', 'Carteira recomendada', `${nat}, pode montar a minha ⟦carteira recomendada⟧?`, 'Pode montar a minha?']; if (S.asnPed === 'relatorio') T.relatorio = [`Relatório de ${mes}`, `Relatório de ${mes}`, `${nat}, pode me mandar o ⟦relatório de ${mes}⟧?`, 'Pode me mandar?']; return T;
}
// o desenho de cada pedido usa os números dela
const ASN_PIC = { livre: () => bvCif('moeda', '#FFFFFF'), reserva: (x) => asnAnel(x.cobertos / x.meses), plano: (x) => asnAnel(x.pct / 100), carteira: () => ASN_ARTE.anel(), relatorio: () => ASN_ARTE.linha(), outra: () => icn('balao'),
  area: (x) => { const v = x.valores || [], mx = Math.max(...v, 1); return `<span class="ba">${v.map((n) => `<u style="height:${Math.max(16, n / mx * 100).toFixed(0)}%"></u>`).join('')}</span>`; } };
const asnAnel = (p) => `<svg viewBox="0 0 44 44"><circle class="mol" cx="22" cy="22" r="17"/><circle cx="22" cy="22" r="17" pathLength="100" stroke-dasharray="${Math.max(3, Math.min(1, p) * 100).toFixed(0)} 100" transform="rotate(-90 22 22)"/></svg>`;
function asnPede(P) { // cada linha é uma pergunta pronta; tocar abre o recado para conferir antes de enviar
  const nat = esc(primeiroNome()); if (S.assOk === false && Store.mode === 'cloud') return ''; const PD = E.pedidos(S.assMsgs), espera = PD.filter((p) => !p.resposta).map((p) => p.assunto), T = asnTextos(P, brl0), R = asnTextos(P, asnR$), X = {}; asnSugestoes(P).forEach((x) => { X[x.id] = x; });
  Object.keys(T).forEach((k) => { if (espera.includes(R[k][1])) delete T[k]; }); // já pedido e ainda sem resposta: não repete
  const vem = ['carteira', 'relatorio'], ids = Object.keys(T).sort((a, b) => vem.includes(b) - vem.includes(a)), u = PD[0], marca = (t) => esc(t).replace(/⟦(.+?)⟧/g, '<b>$1</b>'), L = ids.map((k) => [k, T[k][0], T[k][3], `<p class="tx" data-k="${k}">${marca(T[k][2])}</p>`]).concat([['outra', 'Outra coisa', 'Escreva do seu jeito', `<textarea rows="3" maxlength="1500" placeholder="Escreva o que você quer que o ${nat} olhe" aria-label="O seu pedido"></textarea>`]]);
  return `<div class="asn-pd">${L.map(([k, t, q, corpo]) => { const ab = S.asnPed === k; return `<div class="li${ab ? ' asn-ab' : ''}"><button type="button" class="ln" data-asn-pede="${k}" aria-expanded="${ab}"><span class="pc ${k}" aria-hidden="true">${ASN_PIC[k](X[k])}</span><span class="n"><b>${esc(t)}</b><small>${esc(q)}</small></span><i aria-hidden="true">${icn('seta_d')}</i></button>${ab ? `<div class="asn-cx">${corpo}<button type="button" class="ok" data-asn-pede="enviar">Enviar ao ${nat}</button></div>` : ''}</div>`; }).join('')}</div>
    ${u ? `<button type="button" class="asn-es${u.resposta ? ' foi' : ''}" ${basIr('ass-chat')}>${ofrRosto()}<span><b>${u.resposta ? 'Respondido' : 'Pedido enviado'}, ${esc(assQuando(u.resposta ? u.resposta.criado_em : u.em))}</b><small class="a">${esc(S.privado ? u.assunto.replace(/R\$\s?[\d.,]+/g, 'R$ ••••') : u.assunto)}</small><small class="r">${u.resposta ? esc(u.resposta.texto || 'Mandou um arquivo para você.') : 'A resposta aparece aqui e na conversa.'}</small></span></button>` : ''}`;
}
// o pedido se refaz sozinho, sem redesenhar a tela; tocar na linha aberta fecha
function asnPedeRefaz(k, rola) {
  const c = document.querySelector('#view .asn-pw'); if (!c) return; if (k) S.asnPed = S.asnPed === k && !rola ? '' : k; c.innerHTML = asnPede(asnPlano()); if (typeof Cifrao !== 'undefined' && Cifrao.liga) Cifrao.liga(c); const x = c.querySelector('.asn-cx'); if (!x || !k) return;
  if (!onbCalmo()) x.animate([{ height: '0px', opacity: 0 }, { height: `${x.offsetHeight}px`, opacity: 1 }], { duration: 380, easing: ONB_CURVA }); setTimeout(() => x.isConnected && x.parentNode.scrollIntoView({ block: rola ? 'center' : 'nearest', behavior: onbCalmo() ? 'auto' : 'smooth' }), rola ? 0 : 390); if (k === 'outra') x.querySelector('textarea').focus({ preventScroll: true });
}
async function asnPedeEnvia(b) {
  const c = b.closest('.asn-cx'), l = c.querySelector('textarea'), p = c.querySelector('.tx'), livre = l && l.value.trim(); if (l && !livre) return l.focus(); const x = p && asnTextos(asnPlano(), asnR$)[p.dataset.k]; if (!l && !x) return asnPedeRefaz();
  const m = { id: `l${Date.now()}`, de: 'cliente', texto: `${E.PEDIDO}${l ? livre.split('\n')[0].slice(0, 60) + (livre.length > 60 ? '…' : '') : x[1]}\n${l ? livre : x[2].replace(/[⟦⟧]/g, '')}`, criado_em: new Date().toISOString() }; b.disabled = true;
  try { await Store.enviarMensagem(S.user && S.user.id, m); S.assMsgs = (S.assMsgs || []).concat(m); S.asnPed = ''; basSom('ok'); onbVibra(12); asnPedeRefaz(); const pi = document.querySelector('#view .asn-ms .pi'); if (pi) { const F = asnFolhas(asnPlano()); pi.innerHTML = asnCapa(F, asnMesaK(F)); } const e = document.querySelector('#view .asn-es'); if (e) { e.scrollIntoView({ block: 'nearest', behavior: onbCalmo() ? 'auto' : 'smooth' }); if (!onbCalmo()) e.animate([{ opacity: 0, transform: 'translateY(-26px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.2, 1.3, .3, 1)' }); } }
  catch (e) { b.disabled = false; toast(e && e.message ? e.message : 'Não foi possível enviar agora. O pedido continua aqui.'); }
}
function basTelaAssessoria() {
  assCarregar(); const P = asnPlano(), curto = esc(primeiroNome());
  return `<div class="bas-pg asn"><div class="bas-gt-bg bas-pt-bg asn-bg"><header class="bas-pv2-h"><button class="bell bas-cal-b" data-act="bas-voltar" aria-label="Voltar">${I_VOLTA}</button><b>Assessoria</b><span class="bas-noite-r">${olhoHtml()}</span></header>${asnPalco(P)}</div>
    <div class="bas-gt-folha asn-fo">${P ? basSecao('Neste mês', '', asnMes(P)) + basSecao('Até o plano', '', asnCaminho(P)) : basSecao('O seu plano', '', asnFalta())}${basSecao('Na mesa', '', asnMesa(P))}${(S.assOk === false && Store.mode === 'cloud') ? '' : `${basSecao(`Peça ao ${curto}`, '', '')}<p class="asn-pl keep">Tirado dos seus números. O dado vai junto.</p><div class="asn-pw">${asnPede(P)}</div>`}
      <a class="asn-vej" ${asnAgenda()}><span class="fo" aria-hidden="true">${ofrRosto()}<span class="cif">${bvCif('cifrao', '#FFFFFF')}</span></span><b>Olho no olho<br>é outra conversa.</b><span class="vai">Ver os horários do ${curto}${icn('seta_d')}</span></a></div></div>`;
}
// fim do render(): a carteira caminha até o plano na primeira vez que aparece; trocar o estado não redesenha a tela
function asnSync() {
  if (!ASN_IMG && S.screen === 'app' && basAssPode()) { ASN_IMG = new Image(); ASN_IMG.src = ASN_FOTO; }
  const d = document.querySelector('#view .asn'); if (!d || d.dataset.vivo) return; d.dataset.vivo = '1'; const c = d.querySelector('.asn-cam');
  const poe = (k) => { const P = asnPlano(); if (!P || !c.isConnected) return; S.asnV = k; c.dataset.e = k; c.querySelectorAll('[data-asn]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.asn === k)); c.querySelectorAll('.fx i').forEach((x, i) => { x.style.flexGrow = Math.max(.01, P.C[i][k]).toFixed(2); });
    c.querySelectorAll(':scope > ul b').forEach((b, i) => { const de = parseFloat(b.textContent) || 0; if (onbCalmo()) b.textContent = asnPc(P.C[i][k]); else bvConta(b, de, P.C[i][k], asnPc); }); };
  d.addEventListener('click', (e) => { const f = e.target.closest('[data-asn-ms]'); if (f) { onbVibra(6); basSom('vidrinho', 0, { h: .5 }); return void asnMesaVai(f.dataset.asnMs); } const b = e.target.closest('[data-asn-pede]'); if (!b) return; if (b.dataset.asnPede === 'enviar') return void asnPedeEnvia(b); onbVibra(6); basSom('vidrinho', 0, { h: .6 }); asnPedeRefaz(b.dataset.asnPede, !!b.closest('.asn-ms')); });
  let x0 = null; const ms = d.querySelector('.asn-ms .pi'), fi = d.querySelector('.asn-ms [aria-pressed="true"]'); if (fi) fi.parentNode.scrollLeft = fi.offsetLeft - 60; ms.addEventListener('touchstart', (e) => { x0 = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true }); // passar o dedo na capa também troca
  ms.addEventListener('touchend', (e) => { if (!x0) return; const t = e.changedTouches[0], dx = t.clientX - x0[0]; if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(t.clientY - x0[1]) * 1.4) return; if (e.cancelable) e.preventDefault(); const F = asnFolhas(asnPlano()), k = asnMesaK(F) + (dx < 0 ? 1 : -1); if (F[k]) { onbVibra(6); asnMesaVai(F[k][5]); } });
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-asn]'); if (!b) return; if (b.dataset.asn === 'gui') return void guiAbrir(); if (b.dataset.asn === 'cam') return void (c && c.scrollIntoView({ block: 'center', behavior: onbCalmo() ? 'auto' : 'smooth' })); onbVibra(6); basSom('vidrinho', 0, { h: b.dataset.asn === 'alvo' ? .9 : .5 }); poe(b.dataset.asn); });
  const ja = S.asnEm ? Date.now() - S.asnEm : 0, DUR = 1900; // a entrada toca uma vez por sessão; se a tela for redesenhada no meio (as mensagens chegam), segue de onde estava
  if (ja > DUR || onbCalmo()) d.classList.add('foi'); else { d.style.setProperty('--ja', `${ja}ms`); const vai = () => { if (d.classList.contains('pronta')) return; d.classList.add('pronta'); S.asnEm = S.asnEm || Date.now(); setTimeout(() => d.classList.add('foi'), DUR - ja); }; if (ja) vai(); else { (ASN_IMG ? ASN_IMG.decode() : Promise.resolve()).then(vai, vai); setTimeout(vai, 1500); } }
  if (!c || S.asnAndou || onbCalmo()) return; new IntersectionObserver((L, o) => { if (!L[L.length - 1].isIntersecting) return; o.disconnect(); S.asnAndou = true; setTimeout(() => { if ((S.asnV || 'atual') === 'atual') poe('alvo'); }, 900); }, { threshold: .55 }).observe(c);
}

/* ---- a conversa ---- */
const ASN_PRONTAS = ['Onde ponho o dinheiro deste mês?', 'Vi o relatório. O que mudou?', 'Quero falar sobre um gasto grande'];
function basTelaAssChat() {
  assCarregar(); try { localStorage.setItem('fp:assVisto', String(Date.now())); } catch (e) { /* sem armazenamento */ }
  const curto = primeiroNome(), msgs = S.assMsgs || [], fechado = S.assOk === false && Store.mode === 'cloud', rosto = CFG.fotoRosto || 'assets/img/nathan.jpg';
  const anexo = (m) => (m.anexo ? `<button class="bas-ass-arq" data-act="ass-anexo" data-id="${esc(m.id)}"><span aria-hidden="true">${I_DOC}</span><span><b>${esc(m.anexo_nome || 'Relatório')}</b><small>Toque para abrir</small></span></button>` : '');
  const pedido = (m) => { const p = E.lerPedido(m.texto); return p ? `<span class="asn-bp"><small>Pedido de análise</small><b>${esc(p.assunto)}</b></span>${p.texto && p.texto !== p.assunto ? `<p>${esc(p.texto)}</p>` : ''}` : `<p>${esc(m.texto)}</p>`; };
  const bolha = (m, i) => { const ele = m.de === 'assessor', fim = !msgs[i + 1] || msgs[i + 1].de !== m.de; return `<li class="bas-ass-m ${ele ? 'ele' : 'eu'}${fim ? ' fim' : ''}">${ele ? `<img class="bas-ass-mf" src="${esc(rosto)}" alt="" aria-hidden="true">` : ''}<div>${pedido(m)}${anexo(m)}<time>${esc(assQuando(m.criado_em))}</time></div></li>`; };
  return `<div class="bas-pg bas-pg-assc asn-ch"><header class="bas-assc-h"><button class="bell bas-cal-b" data-act="bas-voltar" aria-label="Voltar">${I_VOLTA}</button><img src="${esc(rosto)}" alt=""><span><b>${esc(CFG.consultor || curto)}</b><small>${esc(CFG.consultorCargo || 'Consultor de investimentos')}</small></span><a class="bell ag" ${asnAgenda()} aria-label="Marcar conversa">${icn('cal')}</a></header>
    <div class="bas-assc-l">${msgs.length ? `<ul class="bas-ass-l">${msgs.map(bolha).join('')}</ul>` : `<p class="bas-ass-vazio">${S.assMsgs ? `Escreva para o ${esc(curto)}. Ele responde por aqui.` : 'Carregando a conversa…'}</p>`}</div>
    ${fechado ? `<p class="bas-ass-vazio bas-assc-f" style="padding:14px;text-align:center">A conversa com o ${esc(curto)} será liberada em breve.</p>` : `<div class="bas-assc-f"><div class="asn-pr">${ASN_PRONTAS.map((t) => `<button type="button" data-asn-t="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="bas-ass-f"><textarea id="ass-txt" rows="1" maxlength="2000" placeholder="Escreva para o ${esc(curto)}…" aria-label="Mensagem para o ${esc(curto)}"></textarea><button class="bas-ass-env" data-act="ass-enviar" aria-label="Enviar">${icn('gasto', 'bas-iax-seta')}</button></div></div>`}</div>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-asn-t]'), t = b && document.getElementById('ass-txt'); if (!t) return; t.value = b.dataset.asnT; t.focus(); }); // a frase pronta vai para o campo: ela confere antes de mandar
// relatório dos investimentos: mesmo PDF dos relatórios do assistente (carteira, classes e alvos)
async function assRelatorio() {
  let M; try { M = cartModel(); } catch (e) { M = null; } if (!M || !M.items.length) { toast('Cadastre seus investimentos para gerar o relatório.'); return; }
  const cls = {}, n = M.sumAlvo > 0 ? 5 : 4; M.items.forEach((i) => { const c = i.a.classe || 'Outros'; cls[c] = (cls[c] || 0) + i.valor; });
  const r = iaRelLimpa({ titulo: 'Meus investimentos', resumo: `Total investido de ${brl(M.total)} em ${M.items.length} ativos, em ${new Date().toLocaleDateString('pt-BR')}. ${M.sumAlvo > 0 ? 'A coluna Alvo mostra o peso que cada ativo deveria ter.' : 'Ainda sem alvos definidos.'}`,
    tabela: { colunas: ['Ativo', 'Classe', 'Valor', 'Hoje', 'Alvo'].slice(0, n), tipos: ['texto', 'texto', 'reais', 'pct', 'pct'].slice(0, n), linhas: M.items.slice().sort((a, b) => b.valor - a.valor).map((i) => [i.a.nome, i.a.classe || '', i.valor, i.pctAtual, i.pctAlvo].slice(0, n)) },
    grafico: { tipo: 'pizza', unidade: 'reais', rotulos: Object.keys(cls), series: [{ nome: 'Valor', valores: Object.values(cls) }] } });
  toast('Montando o relatório…');
  try { await iarCarregar('iar-pdf'); iarSalvar(iarPdfBlob(r), iarNomeArq(r, 'pdf')); } catch (e) { toast('Não foi possível montar o PDF agora.'); }
}
async function assAnexo(id) {
  const m = (S.assMsgs || []).find((x) => String(x.id) === String(id)); if (!m || !m.anexo) return;
  if (m.anexo === 'demo:relatorio') { assRelatorio(); return; }
  try { const u = await Store.urlAnexo(m.anexo); if (u) window.open(u, '_blank', 'noopener'); } catch (e) { toast('Não foi possível abrir o arquivo agora.'); }
}
async function assEnviar() {
  const t = document.getElementById('ass-txt'), txt = t ? t.value.trim() : ''; if (!txt) { if (t) t.focus(); return; }
  const m = { id: 'l' + Date.now(), de: 'cliente', texto: txt.slice(0, 2000), criado_em: new Date().toISOString() };
  try { await Store.enviarMensagem(S.user && S.user.id, m); S.assMsgs = (S.assMsgs || []).concat(m); t.value = ''; basSom('ok'); try { localStorage.setItem('fp:assVisto', String(Date.now())); } catch (er) { /* ok */ } render(); setTimeout(() => { const l = document.querySelector('.bas-ass-l'); if (l && l.lastElementChild) l.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60); }
  catch (e) { toast(e && e.message ? e.message : 'Não foi possível enviar agora.'); }
}
