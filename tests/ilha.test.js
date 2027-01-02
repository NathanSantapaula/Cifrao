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
// cada tipo de ilha (tabela `cameras`, SceneDelegate.swift), também com o zoom da tela ligado: o cartão nasce dela e as abas do cadeado cabem dos dois lados
const swift = fs.readFileSync(path.join(__dirname, '../ios/App/App/SceneDelegate.swift'), 'utf8'), T = [...swift.matchAll(/\("([\d, ]+)", (\d+), ([\d.]+), ([\d.]+), ([\d.]+), "Ilha\w*"\)/g)].map(([, m, W, y, l, a]) => ({ m, W: +W, y: +y, l: +l, a: +a }));
const lado = +/ILHA_LADO = (\d+)/.exec(fs.readFileSync(path.join(__dirname, '../src/app/ilha.js'), 'utf8'))[1]; ok(T.length >= 7, 'a tabela tem todos os tipos de ilha');
for (const t of T) for (const k of [1, 375 / t.W]) { const W = t.W * k, l = t.l * k, a = t.a * k, L = Math.min(420, W - 20), q = le(c.q({ L, A: 150, l, a, r: 42 }, true)[0]); ok(Math.abs(q[0] - (L - l) / 2) < .01 && Math.abs(150 - q[1] - a) < .01 && (W - l) / 2 - lado > 62 * k, `${t.m}${k === 1 ? '' : ' com zoom'}: nasce da câmera, e as abas não chegam ao meio do relógio`); }
process.exit(ruim ? 1 : 0);
