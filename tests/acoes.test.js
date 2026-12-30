// o que o assistente entende como pedido ("gastei 45 no mercado") e o que é só conversa (src/assistente/acoes.js, iaxEntender)
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const cod = fs.readFileSync(path.join(__dirname, '../src/assistente/acoes.js'), 'utf8'), E = require('../src/nucleo/engine.js');
const ctx = vm.createContext({ E }); vm.runInContext(cod + ';this.entende = iaxEntender;', ctx);
const A = ['Lazer', 'Mercado', 'Transferências', 'Outros'], x = (q) => { const r = ctx.entende(q, '2026-12-30', A); return r && [r.tipo, r.valor, r.categoria != null ? r.categoria : r.fonte != null ? r.fonte : r.ativo].filter((y) => y != null).join('|'); };
const casos = {
  // conversa: nunca vira mudança nos dados
  'Passei R$ 8.663 do limite de Transferências. E agora?': null, 'Passei 300 do limite de lazer': null, 'Gastei R$ 500 a mais do que entrou. O que corto primeiro?': null, 'Só cabem R$ 90 em Mercado. Como chego ao fim do mês?': null,
  'Passei da meta em R$ 200. Subo a meta de aporte?': null, 'Faltam R$ 500 para a meta de aporte. Dá tempo em dezembro?': null, 'Meu limite de lazer é 300?': null, 'Mercado estourou o limite em 100': null,
  // pedidos
  'gastei 45 no mercado': 'anotar_gasto|45|Mercado', 'pode anotar 45 no mercado?': 'anotar_gasto|45|Mercado', 'recebi 3 mil de salário': 'anotar_entrada|3000|Salário', 'muda minha meta para 800': 'mudar_meta_aporte|800', 'aportei 500 no CDB': 'anotar_aporte|500|CDB',
  'limite de lazer 300': 'mudar_limite|300|Lazer', 'Muda o limite de Transferências para R$ 1.200,50.': 'mudar_limite|1200.5|Transferências', 'coloca 300 de limite no lazer': 'mudar_limite|300|Lazer',
  // categoria nova leva o próprio nome (antes mudava o limite do mês inteiro); sem categoria, é o do mês
  'limite de academia 120': 'mudar_limite|120|Academia', 'muda o limite para 3000': 'mudar_limite|3000|', 'limite de gastos do mês para 3000': 'mudar_limite|3000|',
};
let ruim = 0; Object.keys(casos).forEach((q) => { const r = x(q); if (r !== casos[q]) { ruim++; console.log('✗', q, '→', r, '(esperado', casos[q] + ')'); } });
assert.strictEqual(ruim, 0); console.log(`✓ o assistente separa pedido de conversa (${Object.keys(casos).length} frases)`);
