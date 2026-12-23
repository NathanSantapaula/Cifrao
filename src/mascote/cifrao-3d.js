/* A pele 3D do Cifrão: veste o motor de gestos de cifrao.js. O motor continua único (poses, expressões, formas, efeitos); aqui cada quadro dele vira
   corpo, olhos e efeitos em 3D, com o acabamento do onboarding. Vale para quem tem data-tres; sem WebGL, ou até a biblioteca chegar, fica o SVG.
   Um renderizador só para todos: os Cifrões sujos do quadro são desenhados num canvas fora da tela e copiados para o canvas de cada um.
   boneco(T, a, comCorpo) é o personagem sem a tela em volta: onboarding-cena.js usa o rosto e os efeitos dele com o corpo que se desfaz. */
'use strict';
const Cif3D = (() => {
  const LADO = 816, MARGEM = 1.5, X = (x) => (x - 500) / 500, Y = (y) => (520 - y) / 500; // o canvas cobre 1,5 vez a caixa do mascote: cabem os efeitos em volta
  let T = null, R = null, cena, cam, luz, q = 1, lento = 0, ant = 0, pedida = null, morto = false, volta = 0; const sujos = new Set(), malhas = {}, geos = {};
  const lin = (h) => new T.Color(h).convertSRGBToLinear();

  /* ---- as sete formas ---- */
  const pronta = (g) => { // guarda também a altura da frente em cada ponto, para os olhos assentarem na superfície
    const N = 100, z = new Float32Array(N * N).fill(-1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const h = p.getZ(i); if (h < 0) continue; const c = Math.floor((p.getX(i) + 1) * N / 2), l = Math.floor((p.getY(i) + 1) * N / 2); if (c >= 0 && l >= 0 && c < N && l < N && h > z[l * N + c]) z[l * N + c] = h; }
    for (let v = 0; v < 60; v++) { const n = z.slice(); let falta = 0; for (let l = 1; l < N - 1; l++) for (let c = 1; c < N - 1; c++) { const i = l * N + c; if (z[i] >= 0) continue; let s = 0, k = 0; for (const d of [-1, 1, -N, N]) if (z[i + d] >= 0) { s += z[i + d]; k++; } if (k) { n[i] = s / k; falta++; } } z.set(n); if (!falta) break; }
    const le = (c, l) => Math.max(0, z[Math.max(0, Math.min(N - 1, l)) * N + Math.max(0, Math.min(N - 1, c))]);
    return { g, alto(x, y) { const a = (x + 1) * N / 2 - .5, b = (y + 1) * N / 2 - .5, c = Math.floor(a), l = Math.floor(b), u = a - c, v = b - l; return (le(c, l) * (1 - u) + le(c + 1, l) * u) * (1 - v) + (le(c, l + 1) * (1 - u) + le(c + 1, l + 1) * u) * v; } }; };
  const leMalha = (ab) => { const [nv, ni] = new Uint32Array(ab, 0, 2), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(Float32Array.from(new Int16Array(ab, 8, nv * 3), (x) => x / 32767), 3)); g.setAttribute('normal', new T.BufferAttribute(Float32Array.from(new Int8Array(ab, 8 + nv * 6, nv * 3), (x) => x / 127), 3)); g.setIndex(new T.BufferAttribute(new Uint16Array(ab, ab.byteLength - ni * 2, ni), 1)); return g; };
  function moeda() { // disco com aro alto e borda serrilhada
    const v = (a, z) => new T.Vector2(a, z), S = 288, g = new T.LatheGeometry(new T.SplineCurve([v(0, -.1), v(.46, -.1), v(.48, -.105), v(.5, -.125), v(.56, -.125), v(.6, -.1), v(.615, -.06), v(.615, .06), v(.6, .1), v(.56, .125), v(.5, .125), v(.48, .105), v(.46, .1), v(0, .1)]).getPoints(64), S);
    const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > .59) { const a = Math.atan2(z, x), k = 1 + .011 * Math.cos(a * 72) * Math.min(1, (r - .59) / .02), t = Math.sin(a * 72) * .55; p.setXYZ(i, x * k, y, z * k); n.setXYZ(i, n.getX(i) - Math.sin(a) * t, n.getY(i), n.getZ(i) + Math.cos(a) * t); } }
    g.rotateX(Math.PI / 2); g.scale(.96, 1.07, 1); g.translate(X(465), 0, 0); g.normalizeNormals(); return g; }
  function cadeado() { const w = 658 / 1000, h = 514 / 1000, r = .26, s = new T.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const g = new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: true, bevelThickness: .2, bevelSize: .2, bevelOffset: -.2, bevelSegments: 14, curveSegments: 24 }); g.translate(0, Y(644), -.05); return g; }
  const alca = () => { const P = [[330, 520], [330, 440], [330, 362]]; for (let i = 1; i < 12; i++) { const a = Math.PI * i / 12; P.push([500 - 170 * Math.cos(a), 362 - 170 * Math.sin(a)]); } P.push([670, 362], [670, 440], [670, 580]); return new T.TubeGeometry(new T.CatmullRomCurve3(P.map(([x, y]) => new T.Vector3(X(x) - X(670), Y(y), 0))), 80, .1, 24); }; // eixo na perna presa
  const carrega = async (n) => { forma(n); await malhas[n]; }, forma = (n) => { const m = malhas[n]; if (m && m.g) return m; if (!m) malhas[n] = n === 'moeda' ? pronta(moeda()) : n === 'cadeado' ? pronta(cadeado()) : fetch(`assets/3d/${n}.bin?v=2`).then((r) => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then((ab) => { malhas[n] = pronta(leMalha(ab)); }).catch(() => { delete malhas[n]; }); return malhas[n].g ? malhas[n] : null; };

  /* ---- materiais: branco com luz fria de estúdio; cor viva sem o ACES, que lavava as cores ---- */
  const pele = (cor) => { const c = new T.Color(cor), claro = Math.min(c.r, c.g, c.b) > .9, m = new T.MeshPhysicalMaterial(claro ? { color: lin('#eef1ff'), roughness: .62 } : { color: lin(cor), roughness: .46, clearcoat: .35, clearcoatRoughness: .3, toneMapped: false }); m.side = T.DoubleSide; m.claro = claro; m.chao = lin(cor).multiplyScalar(.5);
    const aro = claro ? new T.Color('#8fb4ff') : lin(cor).lerp(new T.Color('#fff'), .45);
    m.onBeforeCompile = (s) => { s.uniforms.uA = { value: aro }; s.uniforms.uK = { value: claro ? 1 : 0 }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uA;uniform float uK;').replace('#include <emissivemap_fragment>', 'float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=uA*uA*fr*mix(.5,1.15,uK);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.62,.58,.86),vec3(.68,.67,1.),uK),smoothstep(.3,-.9,normal.y));').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( outgoingLight*mix(.56,1.,uK), diffuseColor.a );'); }; return m; };
  const simples = (cor, liso) => new T.MeshStandardMaterial({ color: lin(cor).multiplyScalar(.5), roughness: liso || .4, emissive: lin(cor), emissiveIntensity: .22, toneMapped: false, side: T.DoubleSide });
  const LUZES = { sim: [1.5, 0x8fb4ff, 3, 1.1, .72], nao: [1.9, 0xffffff, 1.6, .5, .8] };
  const acende = (m) => { const [a, c, b, d, e] = LUZES[m.claro ? 'sim' : 'nao']; luz[0].intensity = a; luz[1].color.set(c); luz[1].intensity = b; luz[2].intensity = d; luz[3].intensity = e; if (m.claro) luz[3].groundColor.set(0x0b1a8f); else luz[3].groundColor.copy(m.chao); };

  /* ---- efeitos: peças de massinha, uma vez cada ---- */
  const geo = (n, f) => geos[n] || (geos[n] = f()), bola = () => geo('bola', () => new T.SphereGeometry(1, 24, 18));
  const tubo = (P, r) => new T.TubeGeometry(new T.CatmullRomCurve3(P.map(([x, y]) => new T.Vector3(x, y, 0))), P.length > 2 ? 40 : 2, r, 14);
  const fio = (nome, P, r, mat) => { const g = new T.Group(), t = new T.Mesh(geo(nome, () => tubo(P, r)), mat); g.add(t); [P[0], P[P.length - 1]].forEach(([x, y]) => { const b = new T.Mesh(bola(), mat); b.scale.setScalar(r); b.position.set(x, y, 0); g.add(b); }); return g; };
  const ovo = (x, y, a, b, mat) => { const m = new T.Mesh(bola(), mat); m.scale.set(a, b, Math.min(a, b)); m.position.set(x, y, 0); return m; };
  const junta = (...f) => { const g = new T.Group(); g.add(...f); return g; };
  const gota = () => geo('gota', () => { const P = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24, r = 34 * Math.sin(a) * Math.pow(Math.sin(a / 2 + .0001), .9); P.push(new T.Vector2(Math.max(0, r), -Math.cos(a) * 52 + 6)); } return new T.LatheGeometry(P, 24); });
  const estrela = () => geo('estrela', () => { const s = new T.Shape(); [[0, -52], [11, -11], [52, 0], [11, 11], [0, 52], [-11, 11], [-52, 0], [-11, -11]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return new T.ExtrudeGeometry(s, { depth: 6, bevelEnabled: true, bevelThickness: 9, bevelSize: 7, bevelSegments: 5 }).translate(0, 0, -3); });

  function boneco(a, corCorpo, corOlho, comCorpo) {
    const raiz = new T.Group(), giro = new T.Group(), plano = new T.Group(), mc = pele(corCorpo), lum = new T.Color(corOlho), claroO = lum.r * .3 + lum.g * .59 + lum.b * .11 > .55; raiz.matrixAutoUpdate = false; raiz.add(giro, plano);
    plano.scale.set(.002, -.002, .002); plano.position.set(-1, 1.04, 0); // aqui dentro valem as coordenadas do SVG
    const mo = claroO ? new T.MeshBasicMaterial({ color: corOlho, toneMapped: false, side: T.DoubleSide }) : new T.MeshStandardMaterial({ color: lin(corOlho === '#000' ? '#020208' : corOlho).multiplyScalar(.4), roughness: .5, side: T.DoubleSide }), mb = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const corpo = comCorpo ? new T.Mesh(undefined, mc) : null, arco = comCorpo ? new T.Mesh(undefined, mc) : null, ponta = new T.Mesh(bola(), mc); ponta.scale.setScalar(.1); ponta.position.set(X(330) - X(670), 0, 0); if (corpo) { corpo.visible = arco.visible = false; arco.add(ponta); giro.add(corpo, arco); }
    /* os olhos: uma malha de colunas; o contorno é o mesmo do SVG (olhoD, pílula, olho fechado) e a frente é abaulada e colada na superfície */
    if (!claroO) mo.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight,', 'gl_FragColor = vec4( outgoingLight*.5,'); }; // preto de verdade, mesmo sob a luz forte
    const COL = 21, LIN = 9, olho = () => { const g = new T.BufferGeometry(), I = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(COL * LIN * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(COL * LIN * 3), 3)); for (let c = 0; c < COL - 1; c++) for (let l = 0; l < LIN - 1; l++) { const i = c * LIN + l; I.push(i, i + 1, i + LIN, i + 1, i + LIN + 1, i + LIN); } g.setIndex(I); const m = new T.Mesh(g, mo), b = new T.Mesh(bola(), mb), b2 = new T.Mesh(bola(), mb); [m, b, b2].forEach((x) => { x.frustumCulled = false; giro.add(x); }); return { m, b, b2 }; };
    const O = { left: olho(), right: olho() }, bz = (p, q1, r, s, t) => { const u = 1 - t; return u * u * u * p + 3 * u * u * t * q1 + 3 * u * t * t * r + t * t * t * s; };
    function pintaOlho(o, e, F) {
      const at = o.m.geometry.attributes.position, co = Math.cos(e.rot), si = Math.sin(e.rot), w2 = e.w / 2; let max = 0; const C = [];
      for (let c = 0; c < COL; c++) { const u = c / (COL - 1); let x, a1, b1;
        if (e.tipo === 'fecha') { const v = 2 * u * (1 - u); x = e.cx + w2 * 1.1 * (2 * u - 1); a1 = e.oy + v * 2 * (e.dep - e.th); b1 = e.oy + v * 2 * e.dep; }
        else if (e.tipo === 'pil') { const r = Math.min(e.w, e.h) / 2, d = w2 * Math.sin((u - .5) * Math.PI), h = Math.max(0, e.h / 2 - r) + Math.sqrt(Math.max(0, r * r - Math.max(0, Math.abs(d) - (w2 - r)) ** 2)); x = e.cx + d; a1 = e.oy - h; b1 = e.oy + h; }
        else { const P = e.P, m = u < .5, t = m ? u * 2 : u * 2 - 1, S = m ? [0, 1, 2, 3, 0, 11, 10, 9] : [3, 4, 5, 6, 9, 8, 7, 6]; x = bz(...S.slice(0, 4).map((i) => P[i][0]), t); a1 = bz(...S.slice(0, 4).map((i) => P[i][1]), t); b1 = bz(...S.slice(4).map((i) => P[i][1]), t); }
        C.push([x, (a1 + b1) / 2, Math.max(.4, (b1 - a1) / 2)]); max = Math.max(max, (b1 - a1) / 2); }
      const hw = Math.max(1, C[COL - 1][0] - C[0][0]) / 2, cx = (C[0][0] + C[COL - 1][0]) / 2, fundo = Math.min(17 * e.k, 5 + max * .55);
      // o olho acompanha a superfície, mas não escorre pelas dobras: onde ela cai, vale o plano que encosta nela no meio do olho
      const ox = X(e.cx + e.dx), oy = Y(e.oy + e.dy), z0 = F.alto(ox, oy), D = .05, gx = Math.max(-1.1, Math.min(1.1, (F.alto(ox + D, oy) - F.alto(ox - D, oy)) / 2 / D)), gy = Math.max(-1.1, Math.min(1.1, (F.alto(ox, oy + D) - F.alto(ox, oy - D)) / 2 / D)), chao = (x, y) => Math.max(F.alto(x, y), z0 + gx * (x - ox) + gy * (y - oy) - .9 * ((x - ox) ** 2 + (y - oy) ** 2));
      C.forEach(([x, m, h], c) => { const bo = Math.sqrt(Math.max(0, 1 - ((x - cx) / hw) ** 2)); for (let l = 0; l < LIN; l++) { const v = Math.sin((l / (LIN - 1) - .5) * Math.PI), dx = x - e.cx, dy = m + h * v - e.oy, px = X(e.cx + dx * co - dy * si + e.dx), py = Y(e.oy + dx * si + dy * co + e.dy); at.setXYZ(c * LIN + l, px, py, chao(px, py) - .004 + fundo / 500 * Math.sqrt(1 - v * v) * bo + .006 * bo); } });
      at.needsUpdate = true; if (!claroO) o.m.geometry.computeVertexNormals();
      const pino = (b, x, y, s, v) => { if (!e.tipo) { const c = C[Math.max(0, Math.min(COL - 1, Math.round((x - C[0][0]) / (2 * hw) * (COL - 1))))]; y = Math.max(y, c[1] - c[2] + 32 * s); v *= Math.min(1, Math.max(0, c[2] / (30 * s) - .3)); } // com a pálpebra baixa o brilho desce junto
        b.visible = v > .06; if (!b.visible) return; const dx = x - e.cx, dy = y - e.oy, px = X(e.cx + dx * co - dy * si + e.dx), py = Y(e.oy + dx * si + dy * co + e.dy); b.position.set(px, py, chao(px, py) + fundo / 500 * .86); b.rotation.z = -e.rot; b.scale.set(.036 * s * v, .047 * s * v, .012 * s); };
      pino(o.b, e.cx - 20 * e.k - 8 * e.tri * e.k, e.oy - 43 * e.k * Math.min(1, e.h / (154 * e.k)) + 6 * e.tri * e.k, e.k * (1 + .6 * e.tri), e.bri); pino(o.b2, e.cx + 24 * e.k, e.oy + 22 * e.k, e.k * (.3 + .4 * e.tri), e.bri * Math.min(1, e.tri * 1.4));
    }
    /* efeitos: seguem os elementos do SVG, que o motor já move; some e aparece pelo tamanho */
    const FX = []; const mAgua = simples('#6CCBFF', .15), mRosa = simples('#FF4F93'), mOuro = simples('#FFC31F'), mRaiva = simples('#FF3B52');
    const espelha = (el, faz, pai) => FX.push({ el, faz, pai }), filhos = (g, faz, pai) => [...g.children].forEach((el, i) => espelha(el, () => faz(i), pai));
    const Z = () => junta(fio('z1', [[-30, -88], [32, -88]], 11, mc), fio('z2', [[32, -88], [-32, -12]], 11, mc), fio('z3', [[-32, -12], [34, -12]], 11, mc));
    const nota = (i) => i ? junta(ovo(-46, -8, 24, 18, mc), ovo(38, -20, 24, 18, mc), fio('n1', [[-26, -14], [-26, -120]], 8, mc), fio('n2', [[58, -26], [58, -134]], 8, mc), fio('n3', [[-26, -120], [58, -134]], 13, mc)) : junta(ovo(-12, -8, 26, 19, mc), fio('n4', [[10, -14], [10, -134]], 8, mc), fio('n5', [[10, -132], [24, -108], [46, -96], [46, -70]], 10, mc));
    [[[760, 215], [815, 150]], [[815, 275], [890, 245]], [[700, 165], [712, 95]]].forEach((P, i) => espelha(a.marcas, () => fio('m' + i, P, 17, mc)));
    espelha(a.duvida, () => junta(fio('duv', [[786, 72], [800, 34], [846, 14], [894, 34], [908, 76], [884, 112], [852, 134], [850, 164]], 21, mc), ovo(850, 214, 25, 25, mc)));
    filhos(a.brilhos, () => new T.Mesh(estrela(), mc)); filhos(a.zzz, Z); filhos(a.notas, nota);
    filhos(a.lagr, () => { const m = new T.Mesh(gota(), mAgua); m.rotation.z = Math.PI; return junta(m, ovo(-11, 16, 7, 11, mb)); }, 'rosto'); espelha(a.suor, () => { const m = new T.Mesh(gota(), mAgua); m.rotation.z = Math.PI; const l = ovo(-11, 14, 7, 11, mb); l.position.z = 26; return junta(m, l); });
    espelha(a.raiva, () => junta(...[[[-50, -14], [-22, -22], [-14, -50]], [[14, -50], [22, -22], [50, -14]], [[50, 14], [22, 22], [14, 50]], [[-14, 50], [-22, 22], [-50, 14]]].map((P, i) => fio('r' + i, P, 9, mRaiva))));
    filhos(a.coracoes, () => { const F = forma('coracao'); if (!F) return null; const m = new T.Mesh(F.g, mRosa); m.scale.set(66, -66, 80); return junta(m); });
    filhos(a.moedas, () => { const m = new T.Mesh(forma('moeda').g, mOuro); m.scale.set(80, -80, 80); m.position.x = 5; const g = junta(m); g.gira = true; return g; });
    const ponto = (els, r, z) => [...els].forEach((el) => FX.push({ el, ponto: r, z, faz: () => ovo(0, 0, r, r, mo), pai: 'rosto' })); ponto(a.pontos.children, 24, .02); ponto(a.areia.children, 11, .01);
    if (a.bl) [a.bl, a.br].forEach((el) => espelha(el, () => { const m = ovo(0, 0, 62, 36, simples('#FF8FB1', .8)); m.scale.z = 9; return m; }, 'rosto'));
    let bolha = null; const M = new T.Matrix4(), N = new T.Matrix4(), rosto = new T.Group(); rosto.scale.copy(plano.scale); rosto.position.copy(plano.position); giro.add(rosto);
    const v = (el) => { const o = el.getAttribute('opacity'); return el.getAttribute('display') === 'none' ? 0 : o == null ? 1 : +o; };
    const mat = (el) => { const b = el.transform.baseVal; if (!b.numberOfItems) return null; let m = b.getItem(0).matrix; for (let i = 1; i < b.numberOfItems; i++) m = m.multiply(b.getItem(i).matrix); return m; };
    let ultima = a.forma, veio = a.forma;
    const eu = { raiz, giro, mc, balanco: 1,
      vai(act, f, t) {
        if (a.forma !== ultima) { veio = ultima; ultima = a.forma; } const virando = a.mt < 1, nome = virando && a.mt < .5 ? veio : a.forma, F = forma(nome) || eu.F; if (!F) return false; eu.F = F; // forma ainda baixando: fica na de antes
        // troca de forma: ele se encolhe girando como moeda e volta de frente já na outra forma
        const g = virando ? (a.mt < .5 ? a.mt * 2 : (1 - a.mt) * 2) : 0, vira = g * g * (3 - 2 * g) * Math.PI / 2 * (a.mt < .5 ? 1 : -1), pop = Math.sin(Math.PI * Math.min(1, a.mt)), dot = act.dot || 0, b = eu.balanco;
        const sx = act.scaleX * (1 - .12 * pop), sy = act.scaleY * (1 + .1 * pop), k = Math.tan(act.skew || 0);
        raiz.matrix.makeTranslation(act.x * 2, -act.y * 2, 0).multiply(M.makeRotationZ(-act.rotation)); if (k) raiz.matrix.multiply(M.set(1, -k, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)); raiz.matrix.multiply(M.makeScale(sx, sy, Math.sqrt(sx * sx / Math.max(.3, sy)))); raiz.matrixWorldNeedsUpdate = true;
        giro.rotation.set(-act.pitch + Math.sin(t * .7) * .03 * b, act.yaw + vira + ((+a.host.dataset.vira || -.1) + Math.sin(t * .5) * .07) * b, 0, 'XYZ');
        if (corpo) { corpo.geometry = F.g; corpo.visible = dot < .98; corpo.scale.setScalar(Math.max(.001, 1 - dot)); arco.visible = nome === 'cadeado' && dot < .5; if (arco.visible) { arco.geometry = geo('alca', alca); const s = Math.min(1, act.alca * 2), gi = Math.max(0, act.alca * 2 - 1); arco.position.set(X(670), .19 * s, 0); arco.rotation.y = -Math.acos(1 - 1.45 * gi); } }
        for (const s in O) { const e = a.olho3[s], on = dot < .5; O[s].m.visible = on; if (on) pintaOlho(O[s], e, F); else O[s].b.visible = O[s].b2.visible = false; }
        if (dot > .01 && corpo) { if (!bolha) { const an = new T.Mesh(new T.TorusGeometry(.5, .04, 14, 60), mo); an.position.z = .43; bolha = new T.Group(); bolha.add(new T.Mesh(bola(), mc), an); bolha.children[0].scale.setScalar(.66); giro.add(bolha); } bolha.visible = true; bolha.scale.setScalar(.4 * dot + .6 * dot * dot); } else if (bolha) bolha.visible = false;
        for (const x of FX) { const p = x.el.parentNode, o = Math.min(1, v(x.el) * (p === a.grupo || p === a.face ? 1 : v(p)) * 1.25); if (o < .03) { if (x.no) x.no.visible = false; continue; }
          if (!x.no) { const n = x.faz(); if (!n) continue; x.no = new T.Group(); x.no.add(n); x.no.matrixAutoUpdate = false; x.no.gira = n.gira; (x.pai === 'rosto' ? rosto : plano).add(x.no); } x.no.visible = true;
          if (x.ponto) { const cx = +x.el.getAttribute('cx'), cy = +x.el.getAttribute('cy'); x.no.matrix.makeTranslation(cx, cy, Math.max(x.ponto > 20 ? 130 : 0, (F.alto(X(cx), Y(cy)) + x.z) * 500)).multiply(N.makeScale(o, o, o)); }
          else { const m = mat(x.el); if (!m) { x.no.matrix.identity(); if (o < 1) { x.no.matrix.makeTranslation(850 * (1 - o), 150 * (1 - o), 0).multiply(N.makeScale(o, o, o)); } }
            else { const z = x.pai === 'rosto' ? F.alto(X(m.e), Y(m.f)) * 500 + 6 : 200; if (x.no.gira) x.no.matrix.makeTranslation(m.e, m.f, -120 + 60 * Math.sin(m.e)).multiply(N.makeRotationY(t * 5 + m.e)).multiply(M.makeScale(.9 * o, .9 * o, .9 * o)); else x.no.matrix.set(m.a, m.c, 0, m.e, m.b, m.d, 0, m.f, 0, 0, Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)), z, 0, 0, 0, 1).multiply(N.makeScale(o, o, o)); } }
          x.no.matrixWorldNeedsUpdate = true; }
        return true; },
      fim() { raiz.parent && raiz.parent.remove(raiz); for (const s in O) O[s].m.geometry.dispose(); [mc, mo, mb, mAgua, mRosa, mOuro, mRaiva].forEach((m) => m.dispose()); } };
    return eu;
  }

  /* ---- o pintor: um quadro para todos ---- */
  const prepara = () => pedida || (pedida = o3Biblioteca().then((t) => {
    T = t; const cv = document.createElement('canvas'); cv.width = cv.height = LADO; R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); R.setClearColor(0, 0); R.setPixelRatio(1); R.setSize(LADO, LADO, false); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.3; R.autoClear = false; R.setScissorTest(true);
    cv.addEventListener('webglcontextlost', () => { morto = true; document.querySelectorAll('.cifrao.tres').forEach((h) => { h.classList.remove('tres'); if (h.cifrao) { h.cifrao.pele = null; h.append(h.cifrao.svg); } }); });
    cena = new T.Scene(); cam = new T.PerspectiveCamera(30, 1, .1, 20); cam.position.set(0, .04, MARGEM / Math.tan(Math.PI / 12)); luz = [new T.DirectionalLight(0xffffff, 1), new T.DirectionalLight(0xffffff, 1), new T.DirectionalLight(0x1c3cf0, 1), new T.HemisphereLight(0xd9e2ff, 0x0b1a8f, 1)]; luz[0].position.set(-2.4, 3.6, 4.5); luz[1].position.set(3.5, .5, -2.5); luz[2].position.set(0, -4, 2); cena.add(...luz); forma('cifrao'); return T; }).catch((e) => { pedida = null; throw e; }));
  function veste(a) { // chamado por cifrao.js ao criar um Cifrão com data-tres
    prepara().then(() => carrega(a.forma)).then(() => { if (morto || !a.host.isConnected) return; a.t3 = Math.random() * 20; a.pele = (act, f) => sujos.add(Object.assign(a, { p3: [act, f] })); a.host.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: a.atual })); }).catch(() => { /* fica o SVG */ });
  }
  const cores = (a) => { const s = getComputedStyle(a.host), c = s.getPropertyValue('--cif-body').trim(), o = s.getPropertyValue('--cif-eyes').trim(); if (a.b3 && a.cores3 === c + o) return; a.cores3 = c + o; if (a.b3) a.b3.fim(); a.b3 = boneco(a, c, o, true); cena.add(a.b3.raiz); a.b3.raiz.visible = false; };
  function copia(L) { for (const [a, x, y, n] of L) { const c = a.c3; if (c.width !== n) c.width = c.height = n; const k = a.x3; k.clearRect(0, 0, n, n); k.drawImage(R.domElement, x, y, n, n, 0, 0, n, n); if (!a.host.classList.contains('tres')) { a.host.classList.add('tres'); a.svg.remove(); } } // o SVG segue sendo movido pelo motor, mas fora da página: não custa estilo nem diagramação
    L.length = 0; }
  function pinta(agora) { // chamado por cifrao.js no fim de cada quadro
    if (!sujos.size || morto) { ant = 0; return; } const real = ant ? agora - ant : 16; ant = agora; if (real < 200) { lento = Math.max(0, lento + (real > 24 ? 1 : -.6)); if (lento > 26 && q > .55) { q -= .15; lento = 0; } } // aparelho lento: perde nitidez, nunca a fluidez
    const L = [], dpr = Math.min(2.6, window.devicePixelRatio || 1); let x = 0, y = 0, alt = 0; const limpa = () => { R.setScissor(0, 0, LADO, LADO); R.clear(); x = y = alt = 0; }; limpa();
    const lista = [...sujos].map((a) => { a.nm = (a.nm || 0) + 1; if (a.nm % 30 === 1) a.l3 = a.host.offsetWidth; if (a.nm % 20 === 1 || !a.b3) cores(a); return a; }).filter((a) => a.host.isConnected && a.l3 > 0).sort((a, b) => b.l3 - a.l3); sujos.clear(); const reveza = lista.length > 4; volta ^= 1; // muitos ao mesmo tempo: os pequenos se revezam, metade em cada quadro
    for (const [i, a] of lista.entries()) { if (reveza && i && a.c3 && i % 2 === volta) { a.t3 += Math.min(.05, real / 1000); continue; } if (!a.c3) { a.c3 = document.createElement('canvas'); a.c3.className = 'cif-3d'; a.c3.setAttribute('aria-hidden', 'true'); a.x3 = a.c3.getContext('2d'); a.host.append(a.c3); }
      a.t3 += Math.min(.05, real / 1000); if (!a.b3.vai(a.p3[0], a.p3[1], a.t3)) continue;
      const n = Math.max(32, Math.min(528, Math.round(a.l3 * MARGEM * dpr * q / 8) * 8)); if (x + n > LADO) { x = 0; y += alt; alt = 0; } if (y + n > LADO) { copia(L); limpa(); }
      acende(a.b3.mc); a.b3.raiz.visible = true; R.setViewport(x, LADO - y - n, n, n); R.setScissor(x, LADO - y - n, n, n); R.render(cena, cam); a.b3.raiz.visible = false; L.push([a, x, y, n]); x += n; alt = Math.max(alt, n); }
    copia(L);
  }
  return { prepara, veste, pinta, carrega: (n, t) => { T = T || t; return carrega(n); }, solta(a) { sujos.delete(a); if (a.b3) { a.b3.fim(); a.b3 = null; a.cores3 = ''; } }, boneco: (t, a, corpo, olho) => { T = T || t; return boneco(a, corpo, olho, false); }, get q() { return q; } };
})();
window.Cif3D = Cif3D;
