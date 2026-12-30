// a marca que só aparece nos prints fica inteira atrás da câmera do iPhone (src/comum/marca-print.js); se passar 1 px, ela aparece na tela
const assert = require('assert');
const { marcaPrintLugar } = require('../src/comum/marca-print.js');
// [aparelho, largura, margem de cima, câmera: { alto, baixo, largura }]
const ILHAS = [['14 Pro, 15, 16', 393, 59, 11.3, 48, 125], ['14 Pro Max, 16 Plus', 430, 59, 11.3, 48, 125], ['16 Pro, 17', 402, 62, 14, 50.7, 125], ['16 Pro Max', 440, 62, 14, 50.7, 125], ['Air', 420, 68, 20, 56.7, 125]];
const RECORTES = [['X, 11 Pro', 375, 44, 0, 30, 209], ['XR, 11', 414, 48, 0, 33, 230], ['12', 390, 47, 0, 32, 210], ['13, 14', 390, 47, 0, 33, 160], ['13 mini', 375, 50, 0, 34, 160], ['14 Plus', 428, 47, 0, 33, 160]];
[...ILHAS, ...RECORTES].forEach(([nome, larg, margem, alto, baixo, l]) => {
  const q = marcaPrintLugar(larg, margem); assert(q, nome + ': devia ter a marca');
  assert(q.meio - q.a / 2 >= alto + 2 && q.meio + q.a / 2 <= baixo - 2 && q.l <= l - 10, nome + ': a pílula sairia de trás da câmera');
});
// sem câmera na tela, na barra do navegador ou com o zoom da tela ligado: nada
[['SE', 375, 20], ['navegador', 393, 0], ['14 Pro com zoom', 320, 48], ['16 Pro Max com zoom', 375, 53], ['12 com zoom', 320, 39]].forEach(([nome, larg, margem]) => assert.strictEqual(marcaPrintLugar(larg, margem), null, nome));
console.log('✓ a marca dos prints cabe atrás da câmera em cada iPhone');
