'use strict';
// Ilha Dinâmica: o aviso começa no lugar exato da câmera, nunca passa do cartão e termina inteiro (src/app/ilha.js)
const fs = require('fs'), path = require('path'), vm = require('vm'); let ruim = 0;
const ok = (v, n) => { if (!v) ruim++; console.log(`${v ? '✓' : '✗'} ${n}`); };
const c = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/app/ilha.js'), 'utf8') + '\nthis.q = ilhaQuadros;', c);
const C = { L: 373, A: 151, l: 125, a: 36.667, r: 42 }, le = (x) => x.clipPath.match(/-?[\d.]+(?=px)/g).map(Number); // [lado, pé, lado, raio]
for (const [nome, abre] of [['abre', true], ['fecha', false]]) {
  const q = c.q(C, abre).map(le), cam = abre ? q[0] : q.at(-1), cheio = abre ? q.at(-1) : q[0];
  ok(Math.abs(cam[0] - 124) < .01 && Math.abs(C.A - cam[1] - C.a) < .01 && Math.abs(cam[3] - C.a / 2) < .01, `${nome}: uma ponta é a câmera, no lugar certo`);
  ok(cheio[0] === 0 && cheio[1] === 0 && cheio[3] === 42, `${nome}: a outra é o cartão inteiro`);
  ok(q.every(([x, y, , r]) => x >= 0 && x <= 124.01 && y >= 0 && y <= C.A - C.a + .01 && r > 0), `${nome}: nunca menor que a câmera nem maior que o cartão`);
}
process.exit(ruim ? 1 : 0);
