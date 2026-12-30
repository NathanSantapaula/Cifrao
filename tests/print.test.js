// a marca que só aparece nos prints tem um desenho por forma de câmera e nunca passa dela (tabela `cameras` em ios/App/App/SceneDelegate.swift); se passar 1 px, ela aparece na tela
const assert = require('assert'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), swift = fs.readFileSync(raiz + '/ios/App/App/SceneDelegate.swift', 'utf8');
const T = [...swift.matchAll(/\("([\d, ]+)", (\d+), ([\d.]+), ([\d.]+), ([\d.]+), "(\w+)"\)/g)].map(([, m, tela, y, l, a, d]) => ({ m: m.split(' '), tela: +tela, y: +y, l: +l, a: +a, d }));
// o que a Apple informa no simulador (UIScreen._exclusionArea), em pixels de 3x: [modelo, x, de cima, largura, altura]
const MEDIDO = [['15,2', 402, 34, 375], ['15,4', 402, 34, 375], ['16,1', 402, 34, 375], ['17,3', 402, 34, 375], ['15,3', 457, 34, 376], ['15,5', 457, 34, 376], ['16,2', 457, 34, 376], ['17,4', 457, 34, 376],
  ['17,1', 415, 42, 375], ['18,1', 415, 42, 375], ['18,3', 415, 42, 375], ['17,2', 472, 42, 376], ['18,2', 472, 42, 376], ['18,4', 442, 60, 376], ['19,2', 461, 42, 284], ['19,3', 518, 42, 284]];
MEDIDO.forEach(([m, x, y, l]) => {
  const c = T.find((t) => t.m.includes(m)); assert(c, m + ': sem câmera na tabela');
  const e = 3 * ((c.tela - c.l) / 2) + 2, d = e + 3 * c.l - 4, cima = 3 * c.y + 2, baixo = cima + 3 * c.a - 4; // 2 pixels para dentro
  assert(e >= x + 1 && d <= x + l - 1 && cima >= y + 1 && baixo <= y + 110 - 1, m + ': a marca sairia de trás da ilha');
  assert(e - x <= 3 && cima - y <= 3, m + ': a marca ficou menor que a ilha');
});
assert.strictEqual(new Set(T.flatMap((t) => t.m)).size, T.flatMap((t) => t.m).length, 'modelo repetido na tabela');
T.forEach((c) => {
  const png = fs.readFileSync(fs.readdirSync(`${raiz}/ios/App/App/Assets.xcassets/Marca${c.d}.imageset`).filter((f) => f.endsWith('.png')).map((f) => `${raiz}/ios/App/App/Assets.xcassets/Marca${c.d}.imageset/${f}`)[0]);
  const desenho = png.readUInt32BE(16) / png.readUInt32BE(20), lugar = c.y ? (c.l - 4 / 3) / (c.a - 4 / 3) : (c.l - 10) / (c.a - 3);
  assert(Math.abs(desenho / lugar - 1) < .1, c.m + ': o desenho não tem a forma da câmera');
  const cor = `${raiz}/ios/App/App/Assets.xcassets/Marca${c.d}Cor.imageset`, pc = fs.readFileSync(`${cor}/${fs.readdirSync(cor).find((f) => f.endsWith('.png'))}`);
  assert(pc.readUInt32BE(16) === png.readUInt32BE(16) && pc.readUInt32BE(20) === png.readUInt32BE(20) && pc[25] === 6, c.d + ': falta o desenho transparente para a cor do tema');
});
console.log('✓ a marca dos prints tem a forma da câmera e cabe atrás dela em cada iPhone');
