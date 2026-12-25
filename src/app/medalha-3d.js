/* As medalhas da sequência em massinha: a mesma matéria do Cifrão (Cif3D.pele), em três cores. A borda leva a cor do nível e uma bolinha para cada mês seguido,
   o fundo é o azul da marca e o emblema, branco, fica em relevo. Monta a que gira na tela da conquista (Med3D.monta) e serviu para desenhar as imagens paradas
   de assets/img/medalhas (scripts/medalhas3d.js), usadas nas listas e quando não há WebGL. */
'use strict';
const MED_COR = { bronze: '#D98650', prata: '#C2CADF', ouro: '#FFC53A', platina: '#7FD3EE', diamante: '#A58CFF' };
const Med3D = (() => {
  let T = null, R = null, cena, cam, G = {}, atual = null;
  const guarda = (k, f) => G[k] || (G[k] = f());
  // disco com a borda alta e redonda, e o fundo azul dos dois lados
  const disco = () => { const p = [[0, .05], [.7, .05], [.735, .07], [.76, .13], [.81, .172], [.875, .182], [.94, .165], [.985, .11], [1, 0]], v = (r, z) => new T.Vector2(r, z), L = p.map(([r, z]) => v(r, -z)).concat(p.slice(0, -1).reverse().map(([r, z]) => v(r, z)));
    return new T.LatheGeometry(new T.SplineCurve(L).getPoints(150), 160).rotateX(Math.PI / 2); };
  const fundo = () => new T.LatheGeometry([[.76, .03], [.75, .066], [.7, .078], [.5, .072], [.25, .066], [0, .064]].map(([r, z]) => new T.Vector2(r, z)), 120).rotateX(Math.PI / 2);
  // almofada: contorno em volta do centro e altura de cúpula
  const almofada = (raio, alt, mexe) => { const N = 44, M = 192, P = [0, 0, alt], I = []; if (mexe) P[2] += mexe(0, 0);
    for (let i = 1; i <= N; i++) for (let j = 0; j < M; j++) { const k = Math.sin(i / N * Math.PI / 2), a = j / M * Math.PI * 2, r = raio(a) * k, x = r * Math.cos(a), y = r * Math.sin(a); P.push(x, y, alt * Math.sqrt(1 - k * k) + (mexe ? mexe(x, y) * (1 - k ** 6) : 0)); }
    const q = (i, j) => 1 + (i - 1) * M + (j + M) % M; for (let j = 0; j < M; j++) { I.push(0, q(1, j), q(1, j + 1)); for (let i = 1; i < N; i++) I.push(q(i, j), q(i + 1, j), q(i, j + 1), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  // lua crescente: um rolinho de massa que engrossa no meio
  const crescente = () => { const N = 110, M = 28, P = [], I = []; for (let i = 0; i <= N; i++) { const t = i / N, a = (218 + (t - .5) * 236) * Math.PI / 180, r = .014 + .165 * Math.sin(Math.PI * t) ** .72, c = Math.cos(a), s = Math.sin(a); for (let j = 0; j < M; j++) { const f = j / M * Math.PI * 2, d = .31 + r * Math.cos(f); P.push(c * d + .05, s * d + .04, r * Math.sin(f)); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; I.push(a, a + M, b, b, a + M, b + M); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const CRAT = [[-.15, .13, .085, .05], [.13, -.12, .11, .06], [-.1, -.2, .06, .04], [.17, .17, .055, .036], [-.27, -.04, .045, .03], [.02, .02, .038, .024], [.3, .02, .04, .026]];
  const cratera = (x, y) => CRAT.reduce((s, [a, b, r, f]) => { const d = Math.hypot(x - a, y - b) / r; return s - f * Math.exp(-(d ** 4)) + f * .22 * Math.exp(-(((d - 1.25) * 3) ** 2)); }, 0);
  const EMB = { // [peça, cor]; cada uma fica em relevo sobre o fundo
    bronze: (g, m) => { const o = m(guarda('lua', crescente), 'branco'); o.scale.z = .95; o.position.z = .02; g.add(o); },
    prata: (g, m) => g.add(m(guarda('cheia', () => almofada(() => .43, .2, cratera)), 'branco')),
    ouro: (g, m) => { const s = m(guarda('bola', () => new T.SphereGeometry(1, 56, 40)), 'branco'); s.scale.set(.29, .29, .19); g.add(s, anel(m, .47, .046, -20)); },
    platina: (g, m) => g.add(m(guarda('nova', () => almofada((a) => { const c = Math.cos(4 * a); return .225 + (c > 0 ? .29 : .14) * Math.abs(c) ** 1.5; }, .23)), 'branco')),
    diamante: (g, m) => { const s = m(guarda('bola', () => new T.SphereGeometry(1, 56, 40)), 'preto'), h = m(guarda('halo', () => new T.TorusGeometry(.33, .066, 22, 96)), 'branco'); s.scale.set(.27, .27, .18); h.scale.z = 1.1; h.position.z = .03; g.add(s, h, anel(m, .52, .044, -14)); },
  };
  // anel deitado: a metade da frente passa por cima do planeta e a de trás some atrás dele
  const anel = (m, r, t, giro) => { const o = new T.Group(); o.add(m(guarda(`anel${r}`, () => { const c = new T.Curve(); c.getPoint = (u) => { const a = u * Math.PI * 2; return new T.Vector3(r * Math.cos(a), r * .36 * Math.sin(a), .125 - .1 * Math.sin(a)); }; return new T.TubeGeometry(c, 150, t, 20, true); }), 'branco')); o.rotation.z = giro * Math.PI / 180; return o; };
  function medalha(q, nivel) {
    const cor = { nivel: Cif3D.pele(MED_COR[nivel]), azul: Cif3D.pele('#2347FF'), branco: Cif3D.pele('#FFFFFF'), preto: Cif3D.pele('#0A0C1C') }, raiz = new T.Group(), m = (g, c) => new T.Mesh(g, cor[c]);
    raiz.add(m(guarda('disco', disco), 'nivel')); for (const l of [0, 1]) { const f = m(guarda('fundo', fundo), 'azul'); f.rotation.y = l * Math.PI; raiz.add(f); }
    const e = new T.Group(); e.position.z = .068; e.scale.set(1.2, 1.2, 1); EMB[nivel](e, m); raiz.add(e); raiz.emblema = e;
    const r = Math.min(.082, Math.PI * .875 / q * .7), b = guarda('conta', () => new T.SphereGeometry(1, 28, 20)); // uma bolinha por mês, nas duas faces
    for (let k = 0; k < q; k++) for (const l of [1, -1]) { const a = Math.PI / 2 - k * 2 * Math.PI / q, c = m(b, 'branco'); c.position.set(.875 * Math.cos(a), .875 * Math.sin(a), l * .172); c.scale.set(r, r, r * .8); raiz.add(c); }
    raiz.fim = () => Object.values(cor).forEach((x) => x.dispose()); return raiz; }
  const pronto = () => Cif3D.prepara().then(() => { T = window.THREE; if (!T) throw new Error('sem 3D'); });
  function pintor() { if (R) return R; const cv = document.createElement('canvas'); cv.className = 'med-3d'; R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); R.setClearColor(0, 0); cam = new T.PerspectiveCamera(20, 1, .1, 30); cam.position.z = 6.7; cena = new T.Scene();
    cv.addEventListener('webglcontextlost', () => { R = null; G = {}; const w = atual && atual.w; atual = null; cv.remove(); if (w) w.classList.remove('viva'); }); return R; }
  // a medalha viva dentro de w: devolve gira(x, y) em graus, ou null se não houver WebGL (fica a imagem)
  async function monta(w, q, nivel, verso) {
    await pronto(); if (!w.isConnected) return null; const r = pintor(); if (atual) { cena.remove(atual.raiz); atual.raiz.fim(); atual.tex.dispose(); }
    const raiz = medalha(q, nivel), tex = new T.CanvasTexture(verso); tex.anisotropy = 4; const p = new T.Mesh(guarda('verso', () => new T.CircleGeometry(.74, 72)), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); p.rotation.y = Math.PI; p.position.z = -.084; raiz.add(p); cena.add(raiz); atual = { w, raiz, tex };
    const l = w.clientWidth; r.setPixelRatio(Math.min(3, devicePixelRatio || 1)); r.setSize(l * 1.18, l * 1.18, true); w.prepend(r.domElement);
    const gira = (x, y) => { if (!atual || atual.raiz !== raiz || !R) return false; raiz.rotation.set(x * Math.PI / 180, y * Math.PI / 180, 0); R.render(cena, cam); return true; }; gira(0, 0); w.classList.add('viva'); return gira; }
  return { monta, medalha, pronto, get T() { return T; } };
})();
