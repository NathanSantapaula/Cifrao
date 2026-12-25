/* A apresentação dos planos (planoVale, em src/nucleo/planos.js): cada item tem a foto da tela, e o que o Nathan tirou da venda não volta. */
const fs = require('fs'), path = require('path'), vm = require('vm'); const R = path.join(__dirname, '..');
const s = fs.readFileSync(path.join(R, 'src/nucleo/planos.js'), 'utf8'); const i = s.indexOf('function infoPlano('), j = s.indexOf('const UPSELL');
const c = { CFG: { consultor: 'Nathan Santapaula', consultorCargo: 'Consultor de investimentos', ingestao: { iaAtiva: false } }, primeiroNome: () => 'Nathan' }; vm.runInNewContext(`${s.slice(i, j)};this.f=[infoPlano,planoVale]`, c);
let bad = 0; const ok = (v, t) => { if (!v) bad++; console.log(`${v ? '✓' : '✗'} ${t}`); };
for (const id of ['organizacao', 'investidor', 'completo']) {
  const a = c.f[0](id), v = c.f[1](id), tudo = JSON.stringify([a, v]);
  ok(v.itens.length === 6 && v.itens.every((x) => x.length === 3), `${id}: seis itens com título, texto e foto`);
  ok(v.itens.every(([, , f]) => f === 'nathan' || fs.existsSync(path.join(R, `assets/img/pc/${f}.webp`))), `${id}: todas as fotos existem`);
  ok(!/sa[úu]de financeira|raio-?x|fechamento da semana|assessor\b|garantid|leitura de pdf/i.test(tudo), `${id}: nada do que saiu da venda nem promessa de rendimento`);
}
process.exit(bad ? 1 : 0);
