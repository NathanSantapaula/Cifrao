// Fechar os Filtros não pode refazer a tela sem fim: a folha que está saindo (.sai) fica fora do repintar
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '../src/app/app.js'), 'utf8');
const pega = (re) => { const m = src.match(re); assert(m, 'não achei ' + re); return m[0]; };
const codigo = pega(/^const basPeriodoRepinta = .*$/m) + '\n' + pega(/^function basFiltroRepinta\(\) \{[\s\S]*?^\}/m);
const roda = (saindo) => {
  let n = 0, pintou = 0; const c = { className: 'bas-filt-c' };
  const document = { createElement: () => ({}), querySelector: (s) => (!s.startsWith('.bas-filt') || (saindo && s.includes(':not(.sai)')) ? null : s.includes('.bas-filt-c') ? c : { querySelector: () => c }) };
  const f = new Function('document', 'render', 'basFiltroCorpo', 'basMorfa', 'basPeriodoCorpo', codigo + '\nreturn basPeriodoRepinta;');
  const repinta = f(document, () => { if (++n > 5) throw new Error('refaz a tela sem fim'); repinta(); }, () => '', () => { pintou++; }, () => '');
  repinta(); return { n, pintou };
};
assert.deepStrictEqual(roda(true), { n: 0, pintou: 0 });
assert.deepStrictEqual(roda(false), { n: 0, pintou: 1 });
console.log('✓ fechar os Filtros não refaz a tela sem fim');
