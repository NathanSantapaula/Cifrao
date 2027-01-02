// o sensor de inclinação (src/comum/inclina.js): a conta pela gravidade e a tabela das camadas
const assert = require('assert'), { INC_CAMADAS, INC_FIO, INC_GUME, INC_VARRE, INC_BOLA, incTipo, incAngulo, incMede } = require('../src/comum/inclina.js');
const perto = (a, b, t) => assert.ok(Math.abs(a - b) < .5, `✗ ${t}: ${a} (esperado ${b})`);
perto(incAngulo(0, 20)[0], 20, 'deitado, vira para a direita'); perto(incAngulo(50, 0)[1], 50, 'na mão, inclinado 50 graus');
// em pé, beta passa de 90 e gamma troca de sinal de uma vez: o ângulo não pode saltar
{ const a = incAngulo(89.5, 5), b = incAngulo(90.5, -5); assert.ok(Math.abs(a[1] - b[1]) < 1.1, '✗ em pé, frente'); perto(a[0], b[0], 'em pé, lado'); }
{ const G = {}; assert.deepStrictEqual(incMede(G, 45, 0), [0, 0]); const [x, y] = incMede(G, 45, 20); assert.ok(x > .4 && x <= 1 && Math.abs(y) < .2, '✗ virar para a direita dá x positivo');
  assert.ok(incMede(G, 45, -80)[0] === -1, '✗ passa do limite'); for (let i = 0; i < 1500; i++) incMede(G, 45, 20); const q = incMede(G, 45, 20); assert.ok(Math.abs(q[0]) < .02, '✗ parado, volta ao repouso'); }
{ const G = {}; incMede(G, 179, 0); assert.ok(Math.abs(incMede(G, -179, 0)[1]) < .2, '✗ a volta de 360 graus não conta como giro'); }
const s = INC_CAMADAS.map((c) => c[0] + (c[3] || '')); assert.strictEqual(new Set(s).size, s.length, '✗ seletor repetido');
// só luz, sombra e ícone pequeno andam: nenhuma figura, objeto, foto ou cartão (pedido do Nathan)
s.forEach((q) => assert.ok(!/fr-cif|cifrao|\.cf\b|wd-ob|sn2|pf-av|\.dv\b|\.ele|tv-cif|bas-gt-c/.test(q), `✗ figura grande se mexendo: ${q}`));
// o reflexo de cada forma: cartão, botão, ícone redondo, plaquinha, barra; texto e o que não tem fundo ficam de fora
const d = (w, h, r, x) => incTipo({ w, h, r, fundo: true, ...x });
assert.deepStrictEqual([d(361, 200, 24), d(300, 54, 27, { botao: true, cheio: true }), d(160, 40, 20, { botao: true }), d(42, 42, 21), d(34, 34, 10), d(120, 6, 3, { corta: true }), d(120, 6, 3), d(361, 200, 0), d(40, 20, 10), d(20, 20, 10), incTipo({ w: 361, h: 200, r: 24 })], ['fio', 'varre', 'fio', 'bola', 'varre', 'varre', '', '', '', '', '']);
console.log(`✓ luz que acompanha o celular: ${s.length} camadas e ${[INC_FIO, INC_GUME, INC_VARRE, INC_BOLA].join().split(',').length} reflexos`);
