/* Mais cenas da Ilha Dinâmica (prefixo ilm): o print sem valores, a entrada que já chega dividida, o dividendo que caiu e pensar até amanhã. Usam o palco de ilha.js;
   em celular sem ilha, a mesma cena desce do alto. Estilo em ilha.css. */
const ilmCif = (extra) => `<span class="ilp-cif"><span class="cifrao" data-sem-mimo data-sem-aviso data-frente${extra || ''}></span></span>`;
const ilmFaz = (el, nome, ms) => setTimeout(() => { const c = el.querySelector('.cifrao'); if (window.Cifrao && c && c.isConnected && !chegaCalmo()) Cifrao.expressao(c, nome); }, ms || 0);
// a mesma cena muda de assunto: o miolo troca e a altura acompanha
function ilmMuda(el, classe, html, alt) { const i = el.querySelector('.ilp'); i.className = `ilp ${classe} muda`; i.style.setProperty('--alt', `${alt}px`); i.innerHTML = html; requestAnimationFrame(() => i.classList.add('vai')); }

/* ---------- o print sem valores ----------
   Só no iPhone: o sistema avisa que houve um print ("print", SceneDelegate.swift), mas não entrega a foto. A imagem para mandar é feita aqui: a tela é refeita com
   os valores escondidos, por baixo de uma cópia parada dela (congela), e fotografada. Nada sai do aparelho sem a pessoa escolher para quem. */
let ilmFotoN = 0;
const ilmImg = async (P) => { const r = await P.fotografa(); return r && r.img ? `data:image/png;base64,${r.img}` : ''; };
const ilmEspera = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function ilmPrint() {
  const P = nativoIos(); if (!P || ilmFotoN || S.privado || S.screen !== 'app' || !modoBasico() || document.querySelector('.chega, dialog[open], .ppf') || !ilhaNumeros().length) return;
  let nao = 0; try { nao = +localStorage.getItem('fp:printNao') || 0; } catch (e) { /* sem armazenamento */ } if (nao >= 3) return; // três vezes sem usar: não oferece mais
  ilmFotoN = 1; let a = ''; try { a = await ilmImg(P); } catch (e) { /* versão antiga do app */ } ilmFotoN = 0; if (!a) return;
  try { localStorage.setItem('fp:printNao', nao + 1); } catch (e) { /* idem */ }
  ilhaPalco({ classe: 'ilp-pr', alt: 112, dur: 7000, som: 'abre', html: `<span class="ilp-mn"><img src="${a}" alt=""><img class="b" alt=""><i></i></span><span class="ilp-tx"><b>Vai mandar este print?</b><button type="button" class="ilp-b cl" data-b="1">Esconder os valores</button></span>`,
    bt: async (i, c) => { if (ilmFotoN) return; ilmFotoN = 1; let b = ''; try { b = await ilmSemValores(P); } catch (e) { /* devolvido abaixo */ } ilmFotoN = 0; if (!b) { c.sai(); toast('Não deu para montar a imagem. Toque no olho e tire outro print.'); return; }
      try { localStorage.removeItem('fp:printNao'); } catch (e) { /* idem */ } c.el.querySelector('.b').src = b; c.el.querySelector('.ilp-mn').classList.add('passa'); basSom('mostra'); await ilmEspera(620);
      c.el.querySelector('.ilp-tx').innerHTML = '<b>Pronto para mandar</b><small>Nenhum valor à vista</small>'; await ilmEspera(700); c.conta(); basEnviaPng(await (await fetch(b)).blob(), 'cifrao.png', CFG.marca || 'Cifrão'); } });
}
async function ilmSemValores(P) {
  const h = document.documentElement, y = scrollY, vai = (v) => { S.privado = v; h.dataset.privado = v ? '1' : '0'; render(); scrollTo(scrollX, y); };
  await P.congela(); h.dataset.foto = '1'; try { vai(true); await ilmEspera(450); return await ilmImg(P); } finally { vai(false); delete h.dataset.foto; await ilmEspera(60); P.degela().catch(() => {}); } // a espera é para os gráficos terminarem de entrar
}

/* ---------- caiu uma entrada ----------
   Uma entrada nova deste mês (anotada, do banco ou capturada) já aparece dividida no que tem dono: o que falta das contas, o que falta da meta de investir e o
   que fica livre (E.divideEntrada, testado). Sem conta a pagar nem meta, não há o que dividir e nada aparece. */
let ilmCaiuT = 0;
function ilmCaiu() {
  clearTimeout(ilmCaiuT); const p = S.plan; if (S.screen !== 'app' || !modoBasico() || !p || S.year !== NOW_Y || !S.C) return;
  const m = NOW_M, L = (p.rendas || []).filter((x) => !x.soGasto).map((x) => ({ id: x.id, nome: x.nome, v: +(x.valores || [])[m] || 0 })), A = S.caiu, guarda = () => { S.caiu = { p, m, v: Object.fromEntries(L.map((x) => [x.id, x.v])) }; };
  if (!A || A.p !== p || A.m !== m || S.chegou) return guarda(); const novo = L.filter((x) => x.v > .005 && !(A.v[x.id] > .005)).sort((a, b) => b.v - a.v)[0]; if (!novo) return guarda();
  if (document.querySelector('.bas-fe, .bas-lan, .bas-gp, .bas-ok, .chega, dialog[open]') || (S.basPilha || []).length || window.soCena) { ilmCaiuT = setTimeout(ilmCaiu, 700); return; } // espera a tela final da entrada sair
  guarda(); const so = (x) => x.reduce((t, y) => t + y, 0), mk = `${NOW_Y}-${pad2(m + 1)}`, apl = +(S.C.aplicado || [])[m] || 0, gasto = so((p.lancamentos || []).filter((l) => String(l.data || '').startsWith(mk)).map((l) => +l.valor || 0));
  const contas = E.contasMes({ ano: NOW_Y, mes: m, despesas: p.despesas, carry: (planCtx(NOW_Y) || {}).carry }).falta, D = E.divideEntrada({ v: novo.v, contas, meta: (+(S.C.metaAporteMes || [])[m] || 0) - apl, folga: so(L.map((x) => x.v)) - novo.v - gasto - apl }); if (!(D.contas + D.sonhos > 0)) return;
  const P = [['Contas', D.contas, 'a'], [(S.profile.objetivos || []).length ? 'Sonhos' : 'Investir', D.sonhos, 'b'], ['Livre', D.livre, 'c']].filter((x) => x[1] > .5);
  ilhaPalco({ classe: 'ilp-ca', alt: 150, dur: 7000, som: 'entrada', ir: () => basAbrir('entradas'),
    html: `<span class="ilp-tx"><small>Caiu: ${esc(novo.nome)}</small><b>${brl0(0)}</b></span>${ilmCif()}<span class="ilp-pt" style="grid-template-columns:${P.map((x) => `minmax(76px, ${x[1].toFixed(0)}fr)`).join(' ')}">${P.map(([n, v, c], i) => `<span style="--i:${i}"><i class="${c}"></i><small>${n}</small><b>${brl0(v)}</b></span>`).join('')}<i class="tudo"></i></span>`,
    entrou: (el) => { setTimeout(() => numRola(el.querySelector('.ilp-tx b'), brl0(D.v)), 420); ilmFaz(el, 'animado', 1500); ilmFaz(el, 'wink', 4600); } });
}

/* ---------- caiu dividendo ----------
   Pedido do Nathan: dentro do app, o dividendo não é um aviso comum. As moedas sobem da tela, entram na ilha e ela se abre com a moeda e o valor. Vale para o que o
   banco ou um arquivo trouxe (ilmProvSync) e toma o lugar do aviso "Proventos do mês" (chegaVez). O anotado à mão já tem a própria festa; o aviso de fora do app continua. */
let ilmProvT = 0;
function ilmProvSync() {
  clearTimeout(ilmProvT); const p = S.plan, m = NOW_M; if (S.screen !== 'app' || !modoBasico() || !p || S.year !== NOW_Y) return;
  const L = (p.ativos || []).map((a) => ({ id: a.id, nome: a.nome, v: +(a.pr || [])[m] || 0, mao: !(a.orgPr || {})[m] || a.orgPr[m] === 'manual' })), A = S.provV, guarda = () => { S.provV = { p, m, v: Object.fromEntries(L.map((x) => [x.id, x.v])) }; };
  if (!A || A.p !== p || A.m !== m || S.chegou) return guarda(); const N = L.map((x) => Object.assign(x, { d: E.r2(x.v - (A.v[x.id] || 0)) })).filter((x) => x.d > .005 && !x.mao).sort((a, b) => b.d - a.d); if (!N.length) return guarda();
  if (document.querySelector('.bas-fe, .bas-lan, .bas-gp, .bas-ok, .chega, dialog[open]') || (S.basPilha || []).length || window.soCena) { ilmProvT = setTimeout(ilmProvSync, 700); return; }
  guarda(); const n = notifLista().find((x) => /^n_proventos/.test(x.chave)); if (n) chegaVisto(n.id); ilmProv(E.r2(N.reduce((t, x) => t + x.d, 0)), N.map((x) => x.nome));
}
// nomes: de onde veio (vazio = o total do mês)
function ilmProv(v, nomes) {
  const N = nomes || [], sub = N.length > 2 ? `${N[0]} e mais ${N.length - 1}` : N.length ? N.join(' e ') : `Dividendos de ${MES_LONGO[NOW_M]}`, moeda = 'assets/img/formas/moeda.webp';
  const cena = () => ilhaPalco({ classe: 'ilp-dv', alt: 142, dur: 8000, som: 'moeda', html: `<i class="ilp-ceu"></i>${ilmCif(' data-forma="moeda" style="--cif-body:#ffc640"')}<span class="ilp-tx"><small>${N.length ? 'Caiu na conta' : 'Seus investimentos pagaram'}</small><b>${brl(0)}</b><small>${esc(sub)}</small><span class="ilp-bs"><button type="button" class="ilp-b cl" data-b="r">Reinvestir</button><button type="button" class="ilp-b" data-b="v">Ver</button></span></span>`,
    entrou: (el) => { setTimeout(() => numRola(el.querySelector('.ilp-tx b'), brl(v)), 380); ilmFaz(el, 'moeda-vitrine', 700); ilmFaz(el, 'feliz', 4200); },
    bt: (i, c) => { c.sai(); setTimeout(() => (i === 'r' ? basAbrir('aporte', { valor: v }) : basAbrir('proventos')), 380); } });
  if (!ilhaTem() || chegaCalmo()) return cena();
  const I = S.ilha, n = Math.max(3, Math.min(5, N.length)), w = document.createElement('div'), ty = I.y + I.a * .6, H = innerHeight, d = 820, passo = 170; w.className = 'ilh-mo'; w.setAttribute('aria-hidden', 'true');
  w.innerHTML = `<i style="top:${I.y}px;width:${I.l}px;height:${I.a}px;margin-left:${-I.l / 2}px"></i>${Array.from({ length: n }, () => `<img src="${moeda}" alt="">`).join('')}`; document.body.append(w); const cam = w.firstElementChild;
  [...w.querySelectorAll('img')].forEach((el, i) => { const x0 = (i - (n - 1) / 2) * (innerWidth * .62 / Math.max(1, n - 1)) + (i % 2 ? 14 : -10), y0 = H * (.72 + (i % 2) * .07), o = { duration: d, delay: i * passo, fill: 'both' };
    el.animate([{ translate: `0 ${y0 + 70}px`, easing: 'cubic-bezier(.2, .9, .4, 1)' }, { translate: `0 ${y0 - 26}px`, offset: .34, easing: 'cubic-bezier(.55, 0, .85, .5)' }, { translate: `0 ${ty}px` }], o);
    el.animate([{ transform: `translateX(${x0}px) scale(.6) rotateY(0deg)` }, { transform: `translateX(${x0}px) scale(1) rotateY(200deg)`, offset: .34 }, { transform: `translateX(${x0 * .42}px) scale(.8) rotateY(520deg)`, offset: .76 }, { transform: 'translateX(0) scale(.34) rotateY(720deg)' }], o);
    el.animate([{ opacity: 0 }, { opacity: 1, offset: .16 }, { opacity: 1, offset: .96 }, { opacity: 0 }], o);
    setTimeout(() => { cam.animate([{ scale: '1' }, { scale: '1.13 1.22', offset: .3 }, { scale: '.98 .96', offset: .66 }, { scale: '1' }], { duration: 300, easing: 'ease-out' }); basSom('vidrinho', 0, { h: .3 + i * .14 }); basVibra(6); }, i * passo + d - 60); });
  setTimeout(() => { cena(); setTimeout(() => w.remove(), 120); }, (n - 1) * passo + d + 60);
}

/* ---------- pensar até amanhã ----------
   Depois de "posso comprar...?", a conversa oferece guardar a vontade. Ele dorme com ela e, no dia seguinte às 9h (lembrete no aparelho) ou quando o app abrir, pergunta
   se ainda vale. S.profile.pensa = [{ id, nome, art, valor, volta, n }], no máximo 5; regras em E.pensaVolta e E.pensaVez (testadas). */
const ILM_PENSA = 'Pensar até amanhã';
const ilmNome = (x) => (x.nome ? (x.art ? `${x.art} ${x.nome}` : `“${x.nome}”`) : 'essa compra'), ilmQuer = (x) => `Ainda quer ${ilmNome(x)}?`;
function ilmCompra(m, q) { if (m && m.r && /^ia_compra_/.test(m.r.chave || '') && m.r.vars && m.r.vars.valor > 0) S.iaCompra = Object.assign({ nome: '', art: '', valor: m.r.vars.valor }, E.iaCoisa(q)); }
const ilmSegue = (m) => (m && m.r && /^ia_compra_/.test(m.r.chave || '') && S.iaCompra && S.iaCompra.valor === m.r.vars.valor ? [ILM_PENSA] : []);
function ilmPensaResp(q) {
  const c = S.iaCompra; if (!c || !/\b(pens(o|ar|arei)|dormir)\b.*\b(amanha|nisso|nela|nele|melhor)\b|^(vou|deixa eu) pensar$/.test(E.norm(q))) return null; S.iaCompra = null;
  const x = Object.assign({ id: uid(), volta: E.pensaVolta(new Date()), n: 0 }, c); S.profile.pensa = (S.profile.pensa || []).concat(x).slice(-5); touch('profile'); nativoLembretes(); setTimeout(ilmDorme, 900, x);
  return `Guardei. Amanhã às 9h eu pergunto se você ainda quer ${ilmNome(x)}.`;
}
const ilmCeu = (n) => `<i class="ilp-ceu"></i>${Array.from({ length: n }, (_, i) => `<i class="es" style="left:${(i * 83) % 340 + 8}px;top:${(i * 47) % 84 - 20}px;--i:${i}"></i>`).join('')}`;
function ilmDorme(x) {
  ilhaPalco({ classe: 'ilp-pe2 noite', alt: 96, dur: 4600, som: 'noite', ir: () => {}, html: `${ilmCeu(14)}${ilmCif()}<span class="zz" aria-hidden="true"><b>z</b><b>z</b></span><span class="ilp-tx"><b>Pense até amanhã</b><small>${x.nome ? `${esc(cap(x.nome))}, ` : ''}${brl0(x.valor)}</small></span>`, entrou: (el) => { ilmFaz(el, 'sonolento', 700); ilmFaz(el, 'sonolento', 2900); } });
}
// chegou a hora de perguntar? (chegaVez, chega.js): no máximo três vezes, uma por dia
function ilmPensaVez() {
  const x = E.pensaVez(S.profile.pensa, new Date()), k = hojeISO(); if (!x || x.visto === k) return false; x.visto = k; x.n = (x.n || 0) + 1; touch('profile');
  const fora = () => { S.profile.pensa = (S.profile.pensa || []).filter((y) => y.id !== x.id); touch('profile'); nativoLembretes(); };
  ilhaPalco({ classe: 'ilp-pe2 dia', alt: 128, dur: 12000, som: 'dia', html: `${ilmCeu(0)}${ilmCif()}<span class="ilp-tx"><b>${esc(ilmQuer(x))}</b><small>${brl0(x.valor)}</small><span class="ilp-bs"><button type="button" class="ilp-b" data-b="s">Quero</button><button type="button" class="ilp-b cl" data-b="n">Deixa pra lá</button></span></span>`, entrou: (el) => ilmFaz(el, 'espreguica', 500),
    bt: (i, c) => { fora(); if (i === 's') { c.sai(); setTimeout(() => basAbrir('gasto', { valor: x.valor, desc: cap(x.nome || '') }), 380); return; }
      const H = noiHoje(); ilmMuda(c.el, 'ilp-pe2 dia fim', `${ilmCeu(0)}${ilmCif()}<span class="ilp-tx"><b>${brl0(x.valor)} seguem seus</b><small>${H && H.resta > 0 ? `Hoje cabem ${brl0(H.resta)}` : 'Bem pensado'}</small></span>`, 96); ilmFaz(c.el, 'feliz', 300); basSom('bom'); basVibra(8); setTimeout(c.sai, 3400); } });
  return true;
}
