// o globo de pontos: o mapa é sempre o mesmo e a cor do tema não suja o branco
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { Math, Uint8Array, Float32Array, abHsl: null }; vm.createContext(ctx);
const abertura = fs.readFileSync(path.join(__dirname, '../src/site/abertura.js'), 'utf8'); vm.runInContext(abertura.slice(abertura.indexOf('function abHsl('), abertura.indexOf('function abDeHsl(')), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/site/globo.js'), 'utf8') + ';this.T = { terra: gboTerra, cor: gboCor };', ctx);
let falhas = 0; const ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + 'globo: ' + t); if (!c) falhas++; };
let terra = 0, fora = 0; const N = 2000; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), t = i * 2.39996, v = ctx.T.terra(Math.cos(t) * r, y, Math.sin(t) * r); if (v > .5) terra++; if (!(v >= 0 && v <= 1)) fora++; }
ok(fora === 0 && terra / N > .15 && terra / N < .6, `continentes cobrem ${Math.round(terra / N * 100)}% da bola`);
for (const acc of [[59, 108, 255], [232, 68, 122], [240, 138, 36], [20, 160, 110]]) { const A = { T: { acc }, g: {} }; ctx.T.cor(A); const h = A.g.hue, b = [0, 1, 2].map((l) => h[l] + h[3 + l] + h[6 + l]); ok(b.every((v) => Math.abs(v - 1) < .002), `o branco continua branco no tema ${acc}`); }
process.exit(falhas ? 1 : 0);
