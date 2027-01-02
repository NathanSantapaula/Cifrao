// o globo de pontos: o mapa é sempre o mesmo e a cor do tema não suja o branco
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { Math, Uint8Array, Float32Array, abHsl: null }; vm.createContext(ctx);
const abertura = fs.readFileSync(path.join(__dirname, '../src/site/abertura.js'), 'utf8'); vm.runInContext(abertura.slice(abertura.indexOf('function abHsl('), abertura.indexOf('function abDeHsl(')), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/site/globo.js'), 'utf8') + ';this.T = { terra: gboTerra, cor: gboCor, ponto: gboPonto, espalha: gboEspalha };', ctx);
let falhas = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + 'globo: ' + t); if (!c) falhas++; };
let terra = 0, fora = 0; const N = 2000; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), t = i * 2.39996, v = ctx.T.terra(Math.cos(t) * r, y, Math.sin(t) * r); if (v > .5) terra++; if (!(v >= 0 && v <= 1)) fora++; }
ok(fora === 0 && terra / N > .15 && terra / N < .6, `continentes cobrem ${Math.round(terra / N * 100)}% da bola`);
for (const acc of [[59, 108, 255], [232, 68, 122], [240, 138, 36], [20, 160, 110]]) { const A = { T: { acc }, g: {} }; ctx.T.cor(A); const h = A.g.hue, b = [0, 1, 2].map((l) => h[l] + h[3 + l] + h[6 + l]); ok(b.every((v) => Math.abs(v - 1) < .002), `o branco continua branco no tema ${acc}`); }
// o gasto tem de cair no centro de uma bolinha do mapa: ali perto e sempre no mesmo lugar
let longe = 0, muda = 0; for (let i = 0; i < 300; i++) { const y = .8 * (1 - 2 * (i + .5) / 300), r = Math.sqrt(1 - y * y), t = i * 2.39996, v = [Math.cos(t) * r, y, Math.sin(t) * r], p = ctx.T.ponto(v), q = ctx.T.ponto(p); longe = Math.max(longe, Math.hypot(p[0] - v[0], p[1] - v[1], p[2] - v[2])); muda = Math.max(muda, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])); }
ok(longe < .024 && muda < 1e-6, 'cada gasto cai no centro de uma bolinha do mapa');
// conta cheia: 24 gastos na terra, sem se encostar nem ficar debaixo de uma esfera
const esf = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos(i), 0, Math.sin(i)]), L = ctx.T.espalha(24, esf), D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); let entre = 9, daEsf = 9; L.forEach((a, i) => { L.slice(i + 1).forEach((b) => { entre = Math.min(entre, D(a, b)); }); esf.forEach((e) => { daEsf = Math.min(daEsf, D(a, e)); }); });
ok(L.length === 24 && entre > .17 && daEsf > .12, `24 gastos bem separados (${entre.toFixed(2)} entre eles)`);
process.exit(falhas ? 1 : 0);
