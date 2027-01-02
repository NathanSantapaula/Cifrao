/* O papel que sai da Ilha Dinâmica (prefixo ilf; pedido do Nathan de 02/01/2027). A câmera vira uma fenda e o papel sai dela em três puxões. Dois jeitos de responder:
   empurrar de volta (está paga) e puxar para fora (ver, ou deixar para depois). Serve para a conta em aberto, a fatura que vence e o gasto que o banco ou o celular
   acabou de trazer; neste, o papel só sai, e se ninguém toca ele se solta e cai. Cada gesto tem o seu botão ou toque. Sem ilha, a fenda fica no alto da tela. */
// o: { linhas: HTML do papel, botao: [texto, 'sobe' | 'desce'], dur, sobe(), desce(), cai: solta sozinho, rotulo }
function ilfMostra(o, fim) {
  const I = S.ilha && ilhaTem() ? S.ilha : { y: 0, l: 120, a: 12, sem: 1 }, calmo = chegaCalmo(), L = Math.min(224, innerWidth - 90), B = L + 26, w = document.createElement('div'); let fora = false, t = 0;
  w.className = `ilf${I.sem ? ' sem' : ''}`; w.setAttribute('role', 'group'); w.setAttribute('aria-label', o.rotulo); w.dataset.glassSkip = ''; w.style.cssText = `--iy:${I.y}px;--ia:${I.a}px;--il:${I.l}px;--lp:${L}px;--lb:${B}px`;
  w.innerHTML = `<div class="ilf-v"><div class="ilf-p"><i class="ilf-o"></i><div class="ilf-f">${o.linhas}${o.botao ? `<button type="button" class="ilf-a">${o.botao[0]}</button>` : ''}</div></div></div><i class="ilf-b"></i>`; document.body.append(w);
  const p = w.querySelector('.ilf-p'), f = w.querySelector('.ilf-f'), b = w.querySelector('.ilf-b'), H = f.offsetHeight, dente = 8, nd = Math.round(L / dente), passo = L / nd;
  f.style.clipPath = `polygon(0 0, 100% 0, 100% ${H - 7}px, ${Array.from({ length: nd }, (_, i) => `${(L - (i + 1) * passo).toFixed(1)}px ${i % 2 ? H - 7 : H}px`).join(', ')}, 0 ${H - 7}px)`;
  const boca = (abre) => b.animate([{ clipPath: `inset(0 ${(B - I.l) / 2}px round 99px)` }, { clipPath: 'inset(0 0 round 99px)' }], { duration: abre ? 420 : 320, direction: abre ? 'normal' : 'reverse', easing: 'cubic-bezier(.3, 1.1, .4, 1)', fill: 'both' }), treme = (f0) => b.animate([{ scale: '1' }, { scale: `${1 + .012 * f0} ${1 + .07 * f0}`, offset: .35 }, { scale: '1' }], { duration: 240, easing: 'ease-out' });
  const acaba = () => { clearTimeout(t); removeEventListener('keydown', tecla); if (calmo) { w.remove(); return fim(); } boca(false).onfinish = () => { w.remove(); fim(); }; };
  const sai = (faz) => { if (fora) return false; fora = true; w.classList.add('fora'); clearTimeout(t); if (faz) setTimeout(faz, calmo ? 0 : 260); return true; };
  const sobe = (y) => { if (!sai(o.sobe)) return; basVibra(12); basSom('carta'); if (calmo) return acaba(); p.animate([{ transform: `translateY(${y || 0}px)` }, { transform: `translateY(${-H - 14}px)` }], { duration: Math.max(140, 300 + (y || 0)), easing: 'cubic-bezier(.5, 0, .8, .5)', fill: 'both' }).onfinish = () => { treme(2); acaba(); }; };
  const desce = (y, faz) => { if (!sai(faz)) return; basSom('volta'); if (calmo) return acaba(); w.classList.add('solto'); treme(1); const g = innerHeight - I.y; // solta da fenda e cai balançando
    p.animate([{ transform: `translate(0, ${y || 0}px) rotate(0deg)`, opacity: 1 }, { transform: `translate(-12px, ${(y || 0) + g * .16}px) rotate(-5deg)`, opacity: 1, offset: .3 }, { transform: `translate(14px, ${g * .46}px) rotate(7deg)`, opacity: 1, offset: .66 }, { transform: `translate(-6px, ${g * .8}px) rotate(-3deg)`, opacity: 0 }], { duration: 980, easing: 'cubic-bezier(.35, .1, .7, .8)', fill: 'both' }).onfinish = acaba; };
  const conta = () => { clearTimeout(t); if (!acLigado('tempo')) t = setTimeout(() => desce(0), o.dur || 9000); }, tecla = (e) => { if (e.key === 'Escape') desce(0); }; addEventListener('keydown', tecla);
  // o dedo: para cima entra, para baixo resiste e solta
  let y0 = 0, x0 = 0, preso = false, y = 0, ult = [], andou = false; const poe = (v) => { y = v; p.style.transform = v ? `translateY(${v}px)` : ''; };
  p.addEventListener('pointerdown', (e) => { if (fora) return; preso = true; andou = false; y0 = e.clientY; x0 = e.clientX; ult = [[performance.now(), y0]]; clearTimeout(t); p.getAnimations().forEach((a) => a.finish()); });
  const move = (e) => { if (!preso || fora) return; const d = e.clientY - y0; if (!andou && Math.hypot(d, e.clientX - x0) > 7) { andou = true; try { p.setPointerCapture(e.pointerId); } catch (er) { /* segue sem prender */ } } if (!andou) return; ult = ult.concat([[performance.now(), e.clientY]]).slice(-5); poe(d < 0 ? Math.max(-H, d) : d * .42); };
  const solta = () => { if (!preso) return; preso = false; if (fora) return; const a = ult[0], z = ult[ult.length - 1], v = z[0] > a[0] ? (z[1] - a[1]) / (z[0] - a[0]) : 0, v0 = y; if (andou && o.sobe && (v0 < -H * .34 || (v < -.55 && v0 < -18))) return sobe(v0); if (andou && (v0 > 30 || (v > .55 && v0 > 8))) return desce(v0, o.desce);
    if (andou) { p.style.transform = ''; y = 0; p.animate([{ transform: `translateY(${v0}px)` }, { transform: `translateY(${-v0 * .12}px)`, offset: .55 }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); } conta(); };
  p.addEventListener('pointermove', move); p.addEventListener('pointerup', solta); p.addEventListener('pointercancel', solta);
  p.addEventListener('click', (e) => { if (andou || fora) return; const a = e.target.closest('.ilf-a'); if (a) return o.botao[1] === 'sobe' ? sobe(0) : desce(0, o.desce); if (!o.sobe) desce(0, o.desce); }); // no recibo, tocar no papel já o puxa
  if (!calmo) { boca(true); p.animate([{ transform: `translateY(${-H - 14}px)` }, { transform: `translateY(${-H * .7}px)`, offset: .2, easing: 'ease-out' }, { transform: `translateY(${-H * .7}px)`, offset: .34 }, { transform: `translateY(${-H * .36}px)`, offset: .54, easing: 'ease-out' }, { transform: `translateY(${-H * .36}px)`, offset: .68 }, { transform: 'translateY(5px)', offset: .93, easing: 'ease-out' }, { transform: 'none' }], { duration: 1250, delay: 260, fill: 'backwards' }); [500, 930, 1400].forEach((ms) => setTimeout(() => { if (!fora) { treme(1); basVibra(5); basSom('carta'); } }, ms)); }
  acAcende(); if (acLigado('falar')) acDiz(f.innerText); conta();
}
const ilfPoe = (id, o) => chegaAviso({ id, peso: o.peso || 2, mostra: (fim) => ilfMostra(o, fim) });
const ilfTopo = (k, t, v, pe) => `<small>${k}</small><b class="n">${esc(t)}</b><hr><b class="v">${v}</b>${pe ? `<small>${pe}</small>` : ''}`;

/* ---------- a conta em aberto ----------
   No lugar do aviso "contas do mês" dentro do app (mesma regra, n_contas): a maior conta que falta. Empurrar de volta grava o pagamento, com Desfazer. */
function ilfConta() {
  if (S.year !== NOW_Y || !S.plan) return false; const m = NOW_M, x = basContas(m).itens.find((i) => !i.pago && !i.herdado), it = x && S.plan.despesas.find((d) => d.id === x.id); if (!it) return false;
  ilfPoe(`conta-${x.id}`, { rotulo: `Conta em aberto: ${x.nome}`, dur: 11000, linhas: ilfTopo(`Em aberto em ${MES_LONGO[m]}`, x.nome, brl0(x.valor), x.parcela ? `Parcela ${x.parcela.i} de ${x.parcela.n}` : ''), botao: ['Já paguei', 'sobe'], sobe: () => ilfPagou(it, x), desce: () => basAbrir('gasto-ver', { id: x.id, op: 'conta', modo: m }) });
  return true;
}
function ilfPagou(it, x) {
  const m = NOW_M, p = S.plan, k = `${S.year}-${m}`; if (!p || p.despesas.indexOf(it) < 0 || (it.baixas && it.baixas[k])) return; const l = basContaPaga(it, x, m); render(); const n = basContas(m).itens.filter((i) => !i.pago).length;
  ilhaPalco({ ja: true, classe: 'ilp-pg', alt: 58, dur: 5200, som: 'pago', html: `<span class="ok"><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14"/><path d="M9 15.5l4.2 4.2L21.5 11" pathLength="1"/></svg></span><span class="ilp-tx"><b>${esc(x.nome)}, paga</b><small>${n ? `${n === 1 ? 'Falta 1 conta' : `Faltam ${n} contas`} no mês` : 'Todas as contas do mês pagas'}</small></span><button type="button" class="ilp-b" data-b="d">Desfazer</button>`,
    bt: (i, c) => { c.sai(); p.lancamentos = p.lancamentos.filter((y) => y.id !== l.id); if (it.baixas) delete it.baixas[k]; touch('plan'); render(); } });
}

/* ---------- a fatura que vence ----------
   Com o banco conectado: 3 dias antes e no dia, uma vez cada. Empurrar de volta é "já paguei": não pergunta de novo e tira o lembrete do aparelho (avAgenda). */
const ilfFatK = (c, v) => `${c.id || c.inst || ''}:${v.slice(0, 10)}`;
const ilfFatPaga = (c, v) => (S.profile.faturasPagas || []).includes(ilfFatK(c, v));
function ilfFatura() {
  if (!avCf().avisos.fatura || typeof avFaturas !== 'function') return false; const h = new Date(hojeISO() + 'T12:00:00'); let vi = []; try { vi = JSON.parse(localStorage.getItem('fp:papel') || '[]'); } catch (e) { return false; }
  const F = avFaturas().map((f) => Object.assign(f, { d: Math.round((new Date(f.v.slice(0, 10) + 'T12:00:00') - h) / 864e5) })).filter((f) => f.d >= 0 && f.d <= 3 && !ilfFatPaga(f.c, f.v)).sort((a, b) => a.d - b.d).find((f) => !vi.includes(`${ilfFatK(f.c, f.v)}:${f.d ? 1 : 0}`)); if (!F) return false;
  const v = ofFatura(F.c), k = ilfFatK(F.c, F.v); try { localStorage.setItem('fp:papel', JSON.stringify(vi.concat(`${k}:${F.d ? 1 : 0}`).slice(-40))); } catch (e) { /* sem armazenamento */ }
  ilfPoe(`fatura-${k}`, { peso: 3, rotulo: `Fatura do ${F.inst}`, dur: 11000, linhas: ilfTopo(F.d === 0 ? 'Vence hoje' : F.d === 1 ? 'Vence amanhã' : `Vence em ${F.d} dias`, `Fatura ${F.inst}`, v > 0 ? brl0(moK() * v) : 'Ver o valor', ''), botao: ['Já paguei', 'sobe'],
    sobe: () => { S.profile.faturasPagas = (S.profile.faturasPagas || []).concat(k).slice(-24); touch('profile'); nativoLembretes(); toast(`Certo, não lembro mais dessa fatura do ${F.inst}.`); }, desce: () => basAbrir('contas') });
  return true;
}

/* ---------- o gasto que acabou de chegar ----------
   O que o banco trouxe (Open Finance, últimos 3 dias) ou o celular viu (A confirmar) desde o último desenho. O papel já diz quanto ainda cabe hoje, então o tanque não
   repete a cena. Carga grande (conectou o banco agora, trouxe o histórico) não vira papel. */
let ilfVi = null; const ilfJa = new Set(), ilfMostrou = (id) => ilfJa.has(id);
function ilfSync() {
  const p = S.plan; if (S.screen !== 'app' || !modoBasico() || !p || !S.profile) return; const L = (p.lancamentos || []).filter((l) => l.origem === 'pluggy' && !l.estorno && +l.valor > 0), C = capLista(), guarda = () => { ilfVi = { p, ids: new Set(L.concat(C).map((x) => x.id)) }; };
  if (!ilfVi || ilfVi.p !== p || S.chegou) return guarda(); const lim = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10), nl = L.filter((l) => !ilfVi.ids.has(l.id)), nc = C.filter((c) => !ilfVi.ids.has(c.id)); if (!nl.length && !nc.length) return; guarda(); if (nl.length > 12) return;
  const N = nc.map((c) => ({ id: c.id, n: c.loja, v: c.valor })).concat(nl.filter((l) => l.data >= lim).map((l) => ({ id: l.id, n: l.desc || l.area, v: +l.valor }))); if (!N.length) return; N.forEach((x) => ilfJa.add(x.id));
  const H = noiHoje(), cabe = H && !(H.resta < 0) ? `Ainda cabem ${brl0(H.resta)} hoje` : H ? `Passou ${brl0(-H.resta)} do que cabia hoje` : '', so = N.length === 1, mais = N.length > 4 ? N.length - 3 : 0, tot = N.reduce((t, x) => t + x.v, 0);
  const linhas = so ? ilfTopo('Gasto novo', N[0].n, brl(N[0].v), cabe) : `<small>${N.length} gastos novos</small><ul>${N.slice(0, mais ? 3 : 4).map((x) => `<li><span>${esc(x.n)}</span><b>${brl0(x.v)}</b></li>`).join('')}${mais ? `<li><span>e mais ${mais}</span></li>` : ''}</ul><hr><b class="v">${brl0(tot)}</b>${cabe ? `<small>${cabe}</small>` : ''}`;
  ilfPoe('gastos-novos', { rotulo: so ? `Gasto novo: ${N[0].n}` : `${N.length} gastos novos`, dur: so ? 5200 : 6800, linhas, botao: nc.length ? ['Conferir', 'desce'] : null, desce: () => (nc.length ? basAbrir('anotar') : so ? basAbrir('gasto-ver', { id: N[0].id }) : document.querySelector('#tabbar [data-act="bas-aba"][data-v="gastos"]')?.click()) });
}
