// A luz do cartão (src/app/cartoes-luz.js) e a cópia dela em GLSL (src/app/cartoes.js). Uso: node tests/cartoes.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'); let falhas = 0; const ok = (c, n) => { console.log(`${c ? '✓' : '✗'} ${n}`); if (!c) falhas++; };
const le = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), luz = le('src/app/cartoes-luz.js'), js = le('src/app/cartoes.js');
const cx = { document: {} }; vm.createContext(cx); vm.runInContext(`${luz};this.F={ccrOnda,ccrRampa,CCR_ONDA_P}`, cx); const { ccrOnda, ccrRampa, CCR_ONDA_P } = cx.F;
let fora = 0, pulo = 0; for (let u = 0; u <= 1; u += .05) for (let v = 0; v <= 1; v += .05) { for (let p = 0; p <= CCR_ONDA_P + .001; p += .1) { const l = ccrOnda(u, v, p); if (!(l >= 0 && l <= 1)) fora++; } pulo = Math.max(pulo, Math.abs(ccrOnda(u, v, 0) - ccrOnda(u, v, CCR_ONDA_P))); }
ok(!fora, 'a luz fica sempre entre a cor cheia e o claro'); ok(pulo < .08, `a luz começa e termina no cartão parado, sem salto (${pulo.toFixed(3)})`);
const P = [[0, .2, .9], [.1, .4, 1], [.4, .8, 1], [.95, .98, 1]]; ok([0, 1, 2, 3].every((i) => ccrRampa(P, i / 3).every((c, j) => Math.abs(c - P[i][j]) < 1e-6)), 'o degradê passa pelas quatro cores');
const g = js.slice(js.indexOf('const CCR_GLSL'), js.indexOf('gl_FragColor')), nums = (s) => (s.match(/\d*\.\d+|\d+/g) || []).map(Number).filter((n) => n % 1), a = luz.slice(luz.indexOf('function ccrOnda'), luz.indexOf('// a rampa')).replace(/\/\/.*/g, ''), falta = [...new Set(nums(a))].filter((n) => !nums(g).includes(n));
ok(!falta.length, `a conta em WebGL usa os mesmos números${falta.length ? `: faltam ${falta.join(', ')}` : ''}`);
const E = require('../src/nucleo/engine.js'); ok(!('c-ceu' in E.premios({}, {})), 'o relevo Órion saiu dos prêmios');
if (falhas) { console.log(`${falhas} falha(s)`); process.exit(1); }
