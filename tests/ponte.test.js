// Testes da ponte do app nativo (ios-nativo/Cifrao/Ponte/ponte.js). Roda num contexto sem module/require, como o JavaScriptCore do iPhone.
const fs = require('fs'); const vm = require('vm'); const path = require('path');
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } else console.log('✓', m); };

const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/nucleo/engine.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../ios-nativo/Cifrao/Ponte/ponte.js'), 'utf8'), ctx);
const P = ctx.CifraoPonte;
ok(P && typeof P.resumoJSON === 'function', 'ponte carrega sem module/require (como no JavaScriptCore)');

const z = (v) => Array(12).fill(v);
const plan = { v: 2, year: 2026, rendas: [{ id: 'r', nome: 'Salário', cat: 'fixa', valores: z(1000) }],
  despesas: [{ id: 'd', nome: 'Aluguel', area: 'Casa', cat: 'fixa', valores: z(300), baixas: {} }],
  ativos: [{ id: 'a', nome: 'Tesouro', classe: 'Renda Fixa', ap: z(200), pr: z(0) }],
  lancamentos: [{ id: 'l', data: '2026-01-05', desc: 'Mercado', valor: 50, area: 'Alimentação' }], orcamento: z(null), settings: {} };
const r = JSON.parse(P.resumoJSON(JSON.stringify({ plans: { 2026: plan }, profile: { patrimonioInicial: 500 }, ano: 2026, mes: 0 })));
ok(r.ok && r.mesNome === 'janeiro', 'resumo do mês');
ok(r.entrou === 1000 && r.saiu === 350 && r.sobrou === 650, 'entrou, saiu e sobrou batem com o compute');
ok(r.patrimonio === 700 && r.aportado === 200 && r.disponivel === 450 && r.sobrou - r.aportado === r.disponivel, 'patrimônio e disponível para aportar');
ok(r.contas.length === 1 && r.contas[0].pago === false, 'contas do mês (sem baixa = a pagar)');
ok(r.areas[0].nome === 'Casa' && r.areas[1].nome === 'Alimentação', 'gasto por área, do maior para o menor');
const e = JSON.parse(P.resumoJSON('{nao é json'));
ok(e.ok === false && e.erro, 'JSON inválido vira erro, sem derrubar o app');
ok(JSON.parse(P.resumoJSON(JSON.stringify({ plans: {}, ano: 2026, mes: 0 }))).ok === false, 'ano sem planejamento');

console.log(bad ? `\n${bad} falha(s)` : '\nTudo certo.'); process.exit(bad ? 1 : 0);
