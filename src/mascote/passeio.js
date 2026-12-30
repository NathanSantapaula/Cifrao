/* O passeio do Cifrão pela tela (segurar a bolinha da barra solta ele). Refeito em 24/12/2026: em vez de deslizar aos trancos, ele anda, salta, rola ou voa de verdade.
   Ele mora em cima de um bloco (`casa` = elemento + fração da largura) e vai junto quando a página rola. Cada aba tem o seu jeito de ir de um bloco a outro (JEITO):
   Início salta, Gastos vira moeda e rola, Investir vira seta e voa, Perfil plana como estrela; nas outras telas ele salta. No mesmo bloco ele sempre anda.
   A posição é deste arquivo; a pose entra por cima da do motor (`ator.junta`), então os olhos seguem vivos e os gestos continuam valendo.
   Tocar nele: ele reage. Segurar: carinho. Arrastar: ele vai pendurado no dedo e cai no bloco de baixo. Soltar em cima da bolinha: volta para casa. */
const PASSEIO_JEITO = { inicio: 'salta', gastos: 'rola', investir: 'voa', perfil: 'vaga' }, PASSEIO_FORMA = { rola: 'moeda', voa: 'seta', vaga: 'estrela' };
function basCifSolta(fab, px, py, alvo) {
  if (document.querySelector('.bas-cif-solto')) return;
  const w = document.createElement('div'); w.className = 'bas-cif-solto'; w.innerHTML = '<i class="bas-cif-sombra"></i><span class="bas-cif-corpo"><span class="cifrao" data-sem-aviso></span></span>'; document.body.appendChild(w); fab.classList.add('vazia');
  const T = 64, PE = 7, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, som = w.firstChild, { sin, cos, PI, abs, min, max, hypot } = Math, sv = (v) => { v = max(0, min(1, v)); return v * v * (3 - 2 * v); }, lim = (v, a, b) => max(a, min(b, v));
  const cif = () => w.querySelector('.cifrao'), ator = () => { const h = cif(); return h && h.cifrao; }, faz = (n) => { const a = ator(); if (a && !a.mao) a.tocar(n); };
  const rf = fab.getBoundingClientRect(); let x = rf.left + rf.width / 2, y = rf.top + rf.height / 2 + T / 2; // x, y = o ponto do chão embaixo dele
  let modo = 'dedo', casa = null, mov = null, vivo = true, chave = basCifChave(), rota = Math.floor(Math.random() * 3), t0 = 0, prox = 0, dx = px, dy = py, vx = 0, vy = 0, pend = 0, dpend = 0, rol = 0, sy = scrollY, vai = {}, altura = 0;
  const pose = { x: 0, y: 0, r: 0, k: 0, sx: 0, sy: 0, gx: 0, gy: 0, ri: 0 }; // o que o passeio soma à pose do motor
  const zera = () => { for (const k in vai) delete vai[k]; };
  const ligaPose = () => { const a = ator(); if (!a || a.junta) return; a.junta = (p) => { if (a.mimo > .3) return p; return { ...p, x: p.x + pose.x, y: p.y + pose.y, rotation: p.rotation + pose.r, skew: (p.skew || 0) + pose.k, scaleX: p.scaleX * (1 + pose.sx), scaleY: p.scaleY * (1 + pose.sy), gazeX: lim(p.gazeX + pose.gx, -.05, .05), gazeY: lim(p.gazeY + pose.gy, -.05, .05), leftEyeSmile: max(p.leftEyeSmile, pose.ri), rightEyeSmile: max(p.rightEyeSmile, pose.ri) }; }; };
  // o lugar de uma casa na tela, agora. Ele pisa na borda de cima do bloco, um nada para dentro
  const ponto = (c) => { if (!c || !c.e.isConnected) return null; const r = c.e.getBoundingClientRect(); if (!r.width) return null; return { x: lim(r.left + r.width * c.f, T / 2 + 6, innerWidth - T / 2 - 6), y: r.top + PE, r }; };
  const teto = 62 + T, piso = () => innerHeight - 104, cabe = (p) => p && p.y > teto && p.y < piso();
  const escolhe = (longe) => { const ps = basCifPousos(chave, rota).map(([e, f]) => ({ e, f })).map((c) => [c, ponto(c)]).filter(([, p]) => p), foco = innerHeight * .42; let bom = null, nota = 1e9;
    for (const [c, p] of ps) { if (longe && casa && c.e === casa.e) continue; const n = abs(p.y - foco) + (cabe(p) ? 0 : 900) + (longe ? Math.random() * 260 : 0); if (n < nota) { nota = n; bom = c; } } return nota < 1500 ? bom : null; };
  const forma = (n) => { const a = ator(); if (a && window.Cifrao) window.Cifrao.forma(cif(), n, n !== 'cifrao'); };
  function parte(c, jeito) { const p = ponto(c); if (!p) return; const d = hypot(p.x - x, p.y - y), a = ator(); if (a) a.anda = true; if (d < 5) { casa = c; chega(false); return; }
    const mesmo = casa && c.e === casa.e || abs(p.y - y) < 14 && d < 190, j = calmo ? 'desliza' : mesmo ? 'anda' : jeito || PASSEIO_JEITO[chave] || 'salta', n = max(1, min(4, Math.round(d / 135)));
    mov = { c, j, x0: x, y0: y, d, n, t: 0, dir: Math.sign(p.x - x) || 1, dur: j === 'anda' ? max(420, d / .062) : j === 'salta' ? n * 430 + 130 : j === 'rola' ? 520 + d * 1.9 : j === 'voa' ? 900 + d * 1.5 : j === 'vaga' ? 1300 + d * 3 : 420, base: rol };
    if (j === 'rola') { const L = 2 * PI * T * .31, voltas = max(1, Math.round(abs(p.x - x) / L + d / L * .35)); mov.giro = voltas * 2 * PI * mov.dir; }
    modo = 'vai'; if (PASSEIO_FORMA[j]) forma(PASSEIO_FORMA[j]); else forma('cifrao'); if (a && a.seq && a.seq !== 'dormindo' && !calmo) a.seq = null; }
  function chega(reage) { modo = 'pousa'; t0 = 0; mov = null; prox = 2200 + Math.random() * 2200; const a = ator(); if (a) { a.tForma = 0; a.fixa = false; } if (reage) basCifSob(w, x, y + 16); }
  // de um bloco a outro: a cada quadro o destino é relido, então ele acerta o bloco mesmo com a página rolando
  function viaja(dt) { const m = mov, p = ponto(m.c); if (!p) { const c = escolhe(); mov = null; if (c) parte(c); else solto(); return; } m.t += dt; const u = min(1, m.t / m.dur), D = m.dir; zera();
    if (m.j === 'anda') { const e = u < .5 ? u + sin(u * 2 * PI) * -.02 : u, q = m.t / 1000 * PI * 2 * 1.75, for1 = sv(m.t / 180) * sv((m.dur - m.t) / 180); // passinhos: o peso passa de um lado para o outro e o corpo sobe a cada passo
      x = m.x0 + (p.x - m.x0) * e; y = p.y; altura = 0; Object.assign(vai, { r: (.13 * sin(q) + .035 * D) * for1, x: .018 * sin(q) * for1, y: -.032 * abs(cos(q)) * for1, sy: (.045 * abs(cos(q)) - .025) * for1, sx: (-.03 * abs(cos(q)) + .018) * for1, k: -.05 * D * for1, gx: .028 * D, ri: 0 }); }
    else if (m.j === 'salta') { const ini = 130, s = max(0, m.t - ini) / 430, i = min(m.n - 1, Math.floor(s)), f = min(1, s - i), AR = .7, ar = min(1, f / AR), g = (i + sv(ar) * .35 + ar * .65) / m.n, chao = f > AR ? sin(PI * (f - AR) / (1 - AR)) : 0, pre = m.t < ini ? sin(PI / 2 * m.t / ini) : 0; // agacha, estica na subida, junta no alto, amassa na queda
      const bx = m.x0 + (p.x - m.x0) * min(1, g), h = min(74, 30 + m.d / m.n * .3); x = bx; y = m.y0 + (p.y - m.y0) * min(1, g); altura = m.t < ini ? 0 : 4 * h * ar * (1 - ar); const v = 1 - 2 * ar, no = altura > 0 ? 1 : 0;
      Object.assign(vai, { sy: no * .13 * abs(v) - .17 * max(chao, pre), sx: -no * .08 * abs(v) + .13 * max(chao, pre), r: no * D * (.2 - .34 * ar) + .05 * D * pre, k: -.05 * D * no, gx: .034 * D, gy: no * (v > 0 ? -.03 : .03), ri: no && ar > .3 && ar < .75 ? .9 : 0 }); }
    else if (m.j === 'rola') { const sobe = p.y < m.y0, e = sv(u), cai = sv((u - .28) / .5), arco = u > .24 && u < .82 ? sin(PI * (u - .24) / .58) : 0; x = m.x0 + (p.x - m.x0) * e; y = m.y0 + (p.y - m.y0) * cai; altura = arco * (sobe ? 46 : 26); rol = m.base + m.giro * e; const q = u > .82 ? sin(PI * (u - .82) / .18) : 0; Object.assign(vai, { r: rol, sy: -.12 * q, sx: .1 * q, ri: .8 }); }
    else if (m.j === 'voa' || m.j === 'vaga') { const V = m.j === 'voa', e = V ? sv(u) * .6 + u * .4 : sv(u), lado = V ? min(110, 50 + m.d * .22) : 34, cx = (m.x0 + p.x) / 2 + (p.x > innerWidth / 2 ? -lado : lado), cy = min(m.y0, p.y) - lado * (V ? .75 : .5), B = (a, b, c, k) => (1 - k) * (1 - k) * a + 2 * k * (1 - k) * b + k * k * c, nx = B(m.x0, cx, p.x, e), ny = B(m.y0, cy, p.y, e), ux = (nx - x) / max(1, dt), uy = (ny - y) / max(1, dt);
      x = nx; y = max(teto - 40, ny); altura = 24 * sin(PI * u); const an = V ? lim(ux * 1.7, -.75, .75) * sin(PI * min(1, u * 1.05)) : lim(ux * .7, -.2, .2), freia = sv((u - .72) / .28);
      Object.assign(vai, V ? { r: an, x: .006 * sin(m.t / 14) * (1 - u), sy: .07 * sin(PI * u) - .1 * sin(PI * freia), sx: -.045 * sin(PI * u) + .07 * sin(PI * freia), gx: lim(ux * .1, -.035, .035), gy: lim(uy * .1, -.035, .035), ri: u > .75 ? .9 : 0 } : { r: an, y: .03 * sin(m.t / 330), sx: .035 * sin(m.t / 240), sy: -.03 * sin(m.t / 240), gx: lim(ux * .15, -.03, .03), ri: .75 }); }
    else { x = m.x0 + (p.x - m.x0) * sv(u); y = m.y0 + (p.y - m.y0) * sv(u); altura = 0; }
    if (u >= 1) { const troca = !casa || casa.e !== m.c.e; casa = m.c; rol = 0; altura = 0; zera(); const a = ator(); if (troca && a) { pose.sy = m.j === 'anda' ? 0 : -.1; pose.sx = m.j === 'anda' ? 0 : .08; } if (PASSEIO_FORMA[m.j]) forma('cifrao'); chega(troca); } }
  // sem bloco por perto: fica onde está, boiando
  function solto() { modo = 'ar'; mov = null; casa = null; t0 = 0; prox = 1500; const a = ator(); if (a) a.fixa = false; }
  // caiu do dedo: gravidade até a borda do bloco de baixo, com um quique
  function larga() { const c = [...document.querySelectorAll('#view .card, #view .bas-sec > *, #view .bas-secs, #view section, .bas-noite-v')].filter((e) => !e.parentElement.closest('.card')).map((e) => [e, e.getBoundingClientRect()]).filter(([, r]) => r.width > 90 && r.left < x && r.right > x && r.top + PE > y - 14 && r.top < piso()).sort((a, b) => a[1].top - b[1].top)[0];
    if (!c || calmo) { solto(); if (calmo) prox = 1e9; return; } casa = { e: c[0], f: (x - c[1].left) / c[1].width }; modo = 'cai'; vy = 0; t0 = 0; }
  const volta = (destino) => { if (modo === 'casa') return; modo = 'casa'; removeEventListener('scroll', rolou); document.removeEventListener('visibilitychange', acorda); mov = { x0: x, y0: y, t: 0, destino }; forma('cifrao'); };
  let mexeu = 0; const rolou = () => { mexeu = performance.now(); };
  const acorda = () => { ant = 0; }; let ant = 0;
  const passo = (agora) => {
    if (!vivo) return; const dt = min(40, ant ? agora - ant : 16); ant = agora; requestAnimationFrame(passo); ligaPose(); const a = ator(), vs = (scrollY - sy) / max(1, dt); sy = scrollY; t0 += dt;
    if (modo !== 'casa' && modo !== 'dedo') { const k = basCifChave(); if (k !== chave) { chave = k; rota = (rota + 1 + Math.floor(Math.random() * 2)) % 3; casa = null; mov = null; modo = 'ar'; t0 = 0; prox = 260; } }
    if (a) a.anda = modo !== 'pousa' || abs(vs) > .02;
    if (modo === 'dedo') { // pendurado no dedo: balança como um pêndulo
      const nx = x + (dx - x) * (1 - Math.exp(-dt / 55)), ny = y + (dy + T * .62 - y) * (1 - Math.exp(-dt / 55)), ux = (nx - x) / dt; dpend += ((-pend * 95 - dpend * 6) + (ux - vx) / dt * 900) * dt / 1000; pend = lim(pend + dpend * dt / 1000, -.7, .7); vx = ux; x = nx; y = ny; altura = 26; zera(); Object.assign(vai, { r: pend, k: pend * .22, sy: .05, sx: -.03, gx: lim(ux * .06, -.03, .03), gy: -.012 });
    } else if (modo === 'cai') { const p = ponto(casa); if (!p) solto(); else { vy += dt * .0031; y += vy * dt; altura = max(0, p.y - y); zera(); Object.assign(vai, { sy: min(.16, vy * .13), sx: -min(.1, vy * .08), gy: .03 }); if (y >= p.y) { y = p.y; altura = 0; if (vy > .32) { pose.sy = -min(.24, vy * .2); pose.sx = min(.2, vy * .17); vy *= -.36; y -= 1; } else { zera(); chega(true); } } }
    } else if (modo === 'vai') viaja(dt);
    else if (modo === 'pousa') { const p = ponto(casa); zera(); altura = 0;
      if (!p) solto(); else { x = p.x; y = p.y; const v = lim(vs, -2.2, 2.2); Object.assign(vai, { k: v * .05, sy: -abs(v) * .03, y: abs(v) * .008, gy: v * .016 }); // na rolagem ele se segura: o corpo fica para trás
        if (!cabe(p) && agora - mexeu > 60) { const c = escolhe(); if (c && c.e !== casa.e) parte(c); }
        else if (t0 > prox && !(a && (a.mao || a.mimo > .05 || a.seq)) && agora - mexeu > 500) vida(p); }
    } else if (modo === 'ar') { altura = 18; zera(); if (!calmo) Object.assign(vai, { y: .03 * sin(agora / 420), r: .05 * sin(agora / 610) }); if (t0 > prox) { t0 = 0; prox = 1400; const c = escolhe(); if (c) parte(c); } }
    else if (modo === 'casa') { const m = mov; m.t += dt; const f = m.destino && m.destino.isConnected ? m.destino : document.querySelector('.bas-ia-fab') || fab, r = f.getBoundingClientRect(), u = min(1, m.t / (calmo ? 200 : 620)), e = sv(u), tx = r.left + r.width / 2, ty = r.top + r.height / 2 + T / 2; x = m.x0 + (tx - m.x0) * e; y = m.y0 + (ty - m.y0) * e - (calmo ? 0 : sin(PI * u) * min(120, 40 + abs(ty - m.y0) * .16)); altura = 20; zera(); Object.assign(vai, { r: calmo ? 0 : 2 * PI * e * (tx > m.x0 ? 1 : -1), ri: .95, sy: .06 * sin(PI * u) }); if (u >= 1) { fim(); return; } }
    const s = 1 - Math.exp(-dt / 38); for (const k in pose) pose[k] = k === 'r' && (modo === 'vai' && mov && mov.j === 'rola' || modo === 'casa') ? vai.r || 0 : pose[k] + ((vai[k] || 0) - pose[k]) * s;
    w.style.transform = `translate3d(${(x - T / 2).toFixed(2)}px, ${(y - T - altura).toFixed(2)}px, 0)`; const z = max(0, 1 - altura / 95); som.style.transform = `translateY(${altura.toFixed(1)}px) scale(${(.55 + .45 * z).toFixed(3)})`; som.style.opacity = modo === 'dedo' || modo === 'ar' || modo === 'casa' ? 0 : (.75 * z).toFixed(2);
  };
  // pousado: passeia pelo bloco, olha o que tem embaixo, senta, brinca; de vez em quando muda de bloco
  function vida(p) { t0 = 0; prox = 2600 + Math.random() * 3000; if (calmo) { prox = 1e9; return; } const s = Math.random(), larg = p.r.width;
    if (s < .46 && larg > 150) { const d = (70 + Math.random() * 110) / larg, f = casa.f > .5 ? casa.f - d : casa.f + d; parte({ e: casa.e, f: lim(f, 34 / larg, 1 - 34 / larg) }); }
    else if (s < .62) { const c = escolhe(true); if (c && cabe(ponto(c))) parte(c); }
    else if (s < .8) basCifSob(w, x, y + 16); else faz(['senta', 'olha-baixo', 'pendulo', 'sonha', 'respira-fundo', 'peixinho', 'twist', 'equilibra', 'borboleta'][Math.floor(Math.random() * 9)]); }
  const fim = () => { vivo = false; w.remove(); document.querySelectorAll('.bas-ia-fab').forEach((b) => b.classList.remove('vazia')); basCifVazia(); document.querySelectorAll('.bas-iax-orb.espera').forEach((b) => b.classList.remove('espera')); S.basCifPasseio = false; S.basCifVolta = null; };
  addEventListener('scroll', rolou, { passive: true }); document.addEventListener('visibilitychange', acorda);
  // o dedo: primeiro o toque longo que o tirou da bolinha, depois arrastar o próprio Cifrão
  const segue = (e) => { dx = lim(e.clientX, 10, innerWidth - 10); dy = lim(e.clientY, 40, innerHeight - 20); };
  const solta = () => { alvo.removeEventListener('pointermove', segue); if (modo !== 'dedo') return; const b = document.querySelector('.bas-ia-fab'), r = b && b.getBoundingClientRect(); if (saiu && r && dx > r.left - 10 && dx < r.right + 10 && dy > r.top - 10 && dy < r.bottom + 10) volta(); else if (!saiu) { const c = escolhe(); if (c) parte(c, 'salta'); else solto(); } else larga(); };
  let saiu = false; alvo.addEventListener('pointermove', (e) => { segue(e); if (hypot(e.clientX - px, e.clientY - py) > 50) saiu = true; }); alvo.addEventListener('pointerup', solta, { once: true }); alvo.addEventListener('pointercancel', solta, { once: true });
  let ax = 0, ay = 0, baixo = null;
  w.addEventListener('pointerdown', (e) => { if (modo === 'casa') return; ax = e.clientX; ay = e.clientY; baixo = e.pointerId; });
  addEventListener('pointermove', function arrasta(e) { if (!vivo) { removeEventListener('pointermove', arrasta); return; } if (e.pointerId !== baixo) return; const a = ator(), d = hypot(e.clientX - ax, e.clientY - ay);
    if (modo !== 'dedo') { if (d < (a && a.mao ? 58 : 9)) return; if (a && a.mao) window.Cifrao.soltaMimo(cif()); modo = 'dedo'; mov = null; saiu = true; vx = 0; pend = dpend = 0; rol = 0; forma('cifrao'); try { w.setPointerCapture(baixo); } catch (er) { /* já soltou */ } } if (a) a.aperto = false; segue(e); });
  const tira = (e) => { if (e.pointerId !== baixo) return; baixo = null; if (!vivo) { removeEventListener('pointerup', tira); removeEventListener('pointercancel', tira); return; } solta(); }; addEventListener('pointerup', tira); addEventListener('pointercancel', tira);
  S.basCifEm = Date.now(); S.basCifVolta = volta; volta.ja = fim; // o toque que solta o toque longo não abre o assistente (S.basCifEm)
  requestAnimationFrame(passo);
}
