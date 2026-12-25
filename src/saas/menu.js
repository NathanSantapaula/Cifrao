/* Menu do SaaS no computador: só as áreas ficam à vista; as páginas de cada área moram num painel de vidro que sai da aba
   (parar o mouse, tocar ou, no teclado, Enter e a seta para a direita). Clicar na área com o mouse volta à última página usada nela.
   A escolha viaja de uma aba para a outra como lente de Liquid Glass (menuLente): o vidro e o motor são os de onda-lib.js, já usados na barra do App. */
'use strict';
const MENU_AREAS = [['inicio', 'Início', ['geral']], ['dinheiro', 'Dinheiro', ['rendas', 'despesas']], ['investir', 'Investir', ['inv', 'pro', 'cart']], ['sonhos', 'Sonhos', ['futuro']], ['acompanhar', 'Acompanhar', ['relatorio', 'clientes']]];
const MENU_IC = { dinheiro: 'despesas', investir: 'inv', acompanhar: 'relatorio' };
const MN = { ult: {}, area: null, abre: 0, fecha: 0 };
const menuIcone = (k) => (k === 'futuro' ? ic(NAV_EXTRA.Futuro[2]) : I[k] || I.geral);
const menuNome = (k) => (k === 'futuro' ? 'Sonhos' : k === 'geral' ? 'Início' : (navItems().find((i) => i[0] === k) || [])[1] || '');
// as áreas com as páginas que esta pessoa tem
const menuAreas = () => { const tem = navItems().map((i) => i[0]).concat('futuro'); return MENU_AREAS.map(([id, nome, v]) => ({ id, nome, v: v.filter((k) => tem.includes(k)) })).filter((a) => a.v.length); };
function menuHtml() {
  return menuAreas().map((a) => {
    const aqui = a.v.includes(S.view); if (aqui) MN.ult[a.id] = S.view; const so = a.v.length === 1; const vai = aqui ? S.view : a.v.includes(MN.ult[a.id]) ? MN.ult[a.id] : a.v[0]; const preso = a.v.every((k) => k !== 'clientes' && k !== 'futuro' && k !== 'geral' && !abaLiberada(k));
    return `<button data-act="nav" data-view="${vai}" data-area="${a.id}"${aqui ? ' aria-current="page"' : ''}${so ? '' : ` aria-haspopup="menu" aria-expanded="${MN.area === a.id}"`}>${aqui ? '<i class="nav-ind" aria-hidden="true"></i>' : ''}${menuIcone(so ? a.v[0] : MENU_IC[a.id])}<span>${so ? menuNome(a.v[0]) || a.nome : a.nome}</span>${so ? '' : `<i class="nv-p" aria-hidden="true">${a.v.map((k) => `<b${k === S.view ? ' class="on"' : ''}></b>`).join('')}</i>`}${preso ? `<em class="lk">${I.lock}</em>` : ''}</button>`;
  }).join('');
}
// a linha de cada página no painel: o número que mais importa nela, agora
function menuDica(k) {
  const C = S.C; if (!C) return ''; const m = mesRef(); const mes = MES_LONGO[m].toLowerCase();
  if (k !== 'clientes' && !abaLiberada(k)) return `Plano ${nomePlano(planoMinimoDe(E.ABA_RECURSO[k] || 'fluxo'))}`;
  if (k === 'rendas') return `${brl0(C.receita[m])} em ${mes}`; if (k === 'despesas') return `${brl0(C.despesas[m])} em ${mes}`;
  if (k === 'inv') return `${brl0(C.T.aplicado)} em ${S.year}`; if (k === 'pro') return `${brl0(C.T.dividendos)} em ${S.year}`;
  if (k === 'cart') { const n = S.plan.ativos.length; return n ? `${n} ${n === 1 ? 'ativo' : 'ativos'}` : 'Monte a sua'; }
  return k === 'relatorio' ? 'Para ler e imprimir' : 'Quem você acompanha';
}
function menuPainel(area, foco) {
  clearTimeout(MN.fecha); clearTimeout(MN.abre); const a = menuAreas().find((x) => x.id === area); const bt = document.querySelector(`#side .nav [data-area="${area}"]`); if (!a || a.v.length < 2 || !bt) return menuFecha();
  let p = document.getElementById('nv-sub'); const novo = !p || MN.area !== area; if (!p) { p = document.createElement('div'); p.id = 'nv-sub'; p.dataset.glassSkip = ''; document.body.append(p); p.addEventListener('pointerleave', menuSai); p.addEventListener('pointerenter', () => clearTimeout(MN.fecha)); p.addEventListener('pointerover', (e) => menuMarca(e.target.closest('button'))); p.addEventListener('focusin', (e) => menuMarca(e.target.closest('button'))); p.addEventListener('keydown', menuTecla); }
  MN.area = area; p.innerHTML = `<i class="nv-m" aria-hidden="true"></i><div role="menu" aria-label="${esc(a.nome)}">${a.v.map((k, i) => `<button type="button" role="menuitem" data-act="nav" data-view="${k}" style="--i:${i}"${k === S.view ? ' aria-current="page"' : ''}>${menuIcone(k)}<span><b>${esc(menuNome(k))}</b><small>${esc(menuDica(k))}</small></span>${k !== 'clientes' && !abaLiberada(k) ? `<em class="lk">${I.lock}</em>` : ''}</button>`).join('')}</div>`;
  const r = bt.getBoundingClientRect(); const h = p.offsetHeight; const top = Math.max(8, Math.min(r.top - 7, innerHeight - h - 12)); p.style.left = `${r.right + 9}px`; p.style.top = `${top}px`; p.style.setProperty('--oy', `${r.top + r.height / 2 - top}px`);
  document.querySelectorAll('#side .nav [aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', String(b === bt)));
  if (novo) { p.classList.remove('sai', 'entra'); void p.offsetWidth; p.classList.add('entra'); } menuMarca(p.querySelector('[aria-current]') || p.querySelector('button'), true); if (foco) (p.querySelector('[aria-current]') || p.querySelector('button')).focus();
}
// a marca de vidro desliza até a linha de baixo do ponteiro
function menuMarca(b, seco) { const p = document.getElementById('nv-sub'); if (!p || !b || !p.contains(b)) return; const m = p.firstElementChild; m.style.transition = seco ? 'none' : ''; m.style.transform = `translateY(${b.offsetTop}px)`; m.style.height = `${b.offsetHeight}px`; if (seco) void m.offsetWidth; m.style.transition = ''; }
function menuSai() { clearTimeout(MN.abre); clearTimeout(MN.fecha); MN.fecha = setTimeout(menuFecha, 240); }
function menuFecha(volta) {
  clearTimeout(MN.fecha); clearTimeout(MN.abre); const p = document.getElementById('nv-sub'); if (!p || !MN.area) return; const area = MN.area; MN.area = null; const b = document.querySelector(`#side .nav [data-area="${area}"]`); if (b) { b.setAttribute('aria-expanded', 'false'); if (volta === true) b.focus(); }
  p.classList.remove('entra'); p.classList.add('sai'); setTimeout(() => { if (!MN.area) p.remove(); }, fxCalmo() ? 0 : 170);
}
function menuTecla(e) { const p = e.currentTarget; const B = [...p.querySelectorAll('button')]; const i = B.indexOf(document.activeElement); if (e.key === 'Escape' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); return menuFecha(true); } if (e.key === 'Tab') return menuFecha(); const k = { ArrowDown: (i + 1) % B.length, ArrowUp: (i - 1 + B.length) % B.length, Home: 0, End: B.length - 1 }[e.key]; if (k !== undefined) { e.preventDefault(); B[k].focus(); } }
// chamado no fim de cada renderSide(): o painel aberto acompanha a página nova e a lente vai até a aba escolhida
function menuSync() { const g = document.querySelector('#side .nav'); if (!g) return; const eu = document.querySelector('#topo .topo-eu'); if (eu && eu.offsetWidth) document.getElementById('topo').style.setProperty('--eu-w', `${eu.offsetWidth}px`); /* o sino, o olho e o globo ficam ao lado do nome, do tamanho que ele for */ document.body.dataset.nav1 = g.firstElementChild && g.firstElementChild.hasAttribute('aria-current') ? '1' : ''; if (MN.area) menuPainel(MN.area); menuLenteSync(g); }
addEventListener('DOMContentLoaded', () => {
  const side = document.getElementById('side'); if (!side) return; const aba = (e) => e.target.closest && e.target.closest('.nav > button'); let toque = '';
  side.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const b = aba(e); if (!b) return; clearTimeout(MN.abre); clearTimeout(MN.fecha); if (!b.hasAttribute('aria-haspopup')) return menuSai(); if (b.dataset.area !== MN.area) MN.abre = setTimeout(() => menuPainel(b.dataset.area), MN.area ? 60 : 110); });
  side.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') menuSai(); }); side.addEventListener('pointerdown', (e) => { toque = e.pointerType; }, true);
  // toque e teclado abrem as páginas em vez de ir direto
  side.addEventListener('click', (e) => { const b = aba(e); if (!b || !b.hasAttribute('aria-haspopup')) return; const teclado = e.detail === 0 && e.isTrusted; if (!teclado && (toque === 'mouse' || !e.isTrusted)) return; e.preventDefault(); e.stopPropagation(); if (MN.area === b.dataset.area) menuFecha(); else menuPainel(b.dataset.area, teclado); }, true);
  side.addEventListener('keydown', (e) => { const b = aba(e); if (b && b.hasAttribute('aria-haspopup') && e.key === 'ArrowRight') { e.preventDefault(); menuPainel(b.dataset.area, true); } });
  document.addEventListener('pointerdown', (e) => { if (MN.area && !e.target.closest('#nv-sub, #side')) menuFecha(); }, true); addEventListener('resize', () => menuFecha()); addEventListener('scroll', () => { if (MN.area) menuFecha(); }, { passive: true });
  document.addEventListener('click', (e) => { if (e.target.closest('#nv-sub button')) menuFecha(); });
});

/* ---------- a lente que leva a escolha de uma aba para a outra ----------
   Sobe da aba antiga, viaja em vidro (aumenta e entorta os ícones por onde passa, esticando com a velocidade) e assenta na nova. */
let menuL = null;
function menuLenteSync(g) {
  const i = [...g.children].findIndex((b) => b.hasAttribute('aria-current'));
  if (!menuL) { menuL = { de: i, espera: 0 }; setTimeout(menuLenteMonta, 1800); return; }
  if (menuL.vai) menuL.vai(g, i); else menuL.de = i;
}
function menuLenteMonta() {
  if (modoBasico() || !document.querySelector('#side .nav')) { menuL = null; return; } if (fxCalmo() || !window.OndaLib) return; const st = OndaLib.glassEngineState(); if (st === 'building') { setTimeout(menuLenteMonta, 300); return; } if (st === 'none') return; // sem WebGL2: a aba desliza no CSS (telaTroca)
  const motor = OndaLib.motor(); const cv = document.createElement('canvas'); const cx = cv.getContext('2d'); if (!cx) return; if (!motor) { setTimeout(menuLenteMonta, 300); return; } // o primeiro pedido só começa a montar o motor
  cv.setAttribute('aria-hidden', 'true'); cv.className = 'nv-lente'; const LADO = 40; const FORA = 34; let g = null; let de = menuL.de; let f = null; let foto = 0; let feita = ''; let W = 0; let H = 0; let P = []; let cor = [1, 1, 1]; let pista = [0, 0, 1]; let tons = []; let azul = '#1428f5'; let folha = '#fff';
  const y = { x: 0, v: 0 }; const alto = { x: 0, v: 0 }; let meta = 0; let sobe = false; let ha = 0; const dur = (r, d) => ({ omega: 2 * Math.PI / r, zeta: d });
  const mede = () => { W = g.offsetWidth; H = g.offsetHeight; P = [...g.querySelectorAll(':scope > button')].map((b) => ({ y: b.offsetTop + b.offsetHeight / 2, h: b.offsetHeight })); };
  const fim = () => { f = null; delete g.dataset.viaja; g.classList.add('assenta'); setTimeout(() => g && g.classList.remove('assenta'), 420); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); };
  const ve = { canvas: cv, ctx: cx, dirty: false, visible: true,
    step(dt, parado) { if (!f) return false; if (parado || performance.now() - f.t > 1400 /* aparelho lento: a escolha não fica presa no meio do caminho */) { fim(); return false; } const p = OndaLib.mola(y, meta, dur(.5, .8), dt); ha += dt; if (sobe && ha > .24 && Math.abs(y.x - meta) < 9) sobe = false; if (!sobe && alto.x < .42 && g.dataset.viaja !== 'pousa') g.dataset.viaja = 'pousa'; const q = OndaLib.mola(alto, sobe ? 1 : 0, dur(sobe ? .24 : .34, 1), dt); if (!sobe && alto.x < .04 && Math.abs(y.x - meta) < .6) { fim(); return false; } return p || q || true; },
    lens() { if (!f) return null; const D = Math.max(0, Math.min(1, alto.x)); const est = Math.min(.26, Math.abs(y.v) / 5200); const h = P[f.i].h; const mix = (a, b) => a + (b - a) * D; const hx = (W / 2 + 5 * D) * (1 - est * .5); const hy = (h / 2 + 5 * D) * (1 + est); const r = g.getBoundingClientRect(); const un = h / 80;
      return { left: -LADO, top: -FORA, width: W + 2 * LADO, height: H + 2 * FORA, unit: un, cx: LADO + W / 2, cy: FORA + y.x, hx, hy, radius: Math.min(mix(20, 28), hx, hy), bodyX: 0, bevel: mix(22, 46), band: undefined, shadow: .1 * D, shadowSoftness: 26, shadowOffset: 14, strength: D, color: cor, surface: pista, edgeClear: 0,
        refraction: { paint(tras, frente) { const ch = [foto, W, H, devicePixelRatio].join(); if (ch === feita) return false; feita = ch; tras.save(); tras.fillStyle = azul; tras.fillRect(0, 0, W + 2 * LADO, H + 2 * FORA); tras.fillStyle = folha; tras.fillRect(LADO + W, 0, LADO, H + 2 * FORA); tras.restore(); tras.translate(LADO, FORA); frente.translate(LADO, FORA); const outra = () => { foto++; ve.dirty = true; motor.wake(); };
          g.querySelectorAll(':scope > button').forEach((b, i) => { for (const x of [tras, frente]) { x.save(); x.translate(b.offsetLeft, b.offsetTop); } OndaLib.pinta(tras, frente, b, tons[i], () => tons[i], outra, b); tras.restore(); frente.restore(); }); },
          refract: mix(2, 22), magnify: .16 * D, dispersion: .06 * D, blurCenter: 0, blurEdge: .7, frost: 1 - D },
        cursorLight: true, pointerLight: false, screenX: r.left + W / 2, screenY: r.top + y.x }; },
    drawn() {}, lost() { if (f) fim(); } };
  motor.add(ve);
  menuL.vai = (nav, i) => {
    const mudou = i !== de && i >= 0 && de >= 0; const novo = nav !== g; if (novo) { g = nav; g.prepend(cv); if (f) g.dataset.viaja = alto.x < .42 && !sobe ? 'pousa' : 'voa'; } const antes = de; if (i >= 0) de = i; if (!mudou) { if (f && novo) { mede(); foto++; } return; }
    if (document.hidden || fxCalmo() || !g.offsetWidth) return; mede(); const s = getComputedStyle(document.body); const rgb = (v) => motor.resolveColor(v).slice(0, 3); folha = s.getPropertyValue('--sx-folha').trim() || '#fff'; const prova = document.createElement('i'); prova.style.cssText = 'color:var(--sx-2);background:var(--sx-folha);position:absolute'; g.append(prova); const c = getComputedStyle(prova); azul = c.color; folha = c.backgroundColor; prova.remove(); cor = rgb(folha); pista = rgb(azul); tons = P.map(() => '#fff');
    if (!f) { y.x = P[Math.min(antes, P.length - 1)].y; y.v = 0; alto.x = .35; alto.v = 0; } f = { i, t: performance.now() }; meta = P[i].y; sobe = true; ha = 0; foto++; g.dataset.viaja = 'voa'; motor.wake();
  };
}
