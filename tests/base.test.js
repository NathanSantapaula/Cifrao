// Testes da base de conhecimento do assistente (busca, comparação e contas). Rode com: npm test
const B = require('../src/assistente/base.js');
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } else console.log('✓', m); };
const T = B.TEMAS; const ids = Object.keys(T);
ok(ids.length >= 60 && ids.every((i) => T[i].t && T[i].r && T[i].p.length >= 2 && T[i].c && T[i].f.length && ['inv', 'fin'].includes(T[i].m)), `${ids.length} temas completos: resposta, pontos, cuidado e fonte`);
ok(ids.every((i) => T[i].f.every((f) => B.BC_FONTES[f]) && T[i].rel.every((r) => T[r])), 'toda fonte e todo tema relacionado existem');
ok(ids.every((i) => !T[i].a || T[i].a.length === B.FICHA.length), 'fichas de produto com todas as linhas');
const P = [['O que é CDB?', 'cdb'], ['LCI ainda é isenta?', 'lci_lca'], ['e se o banco quebrar?', 'fgc'], ['meu tesouro caiu, por quê? marcação a mercado', 'marcacao'], ['o que é dividend yield', 'dy'], ['PGBL ou VGBL?', 'previdencia'], ['como funciona o come-cotas', 'come_cotas'],
  ['qual o imposto do CDB?', 'ir_rf'], ['preciso pagar DARF?', 'ir_acoes'], ['o que é ETF', 'etf'], ['fundos imobiliários pagam todo mês?', 'fii'], ['bitcoin é seguro?', 'cripto'], ['quero começar a investir', 'comecar'], ['o que é P/L', 'analise'], ['como viver de renda', 'independencia'],
  ['taxa selic hoje', 'selic'], ['o que é o CDI', 'cdi'], ['tesouro ipca vale a pena?', 'tesouro_ipca'], ['devo quitar ou investir?', 'quitar_investir'], ['como sair das dívidas', 'dividas'], ['SAC ou Price?', 'financiar'], ['o que é day trade', 'derivativos'], ['corretora pode quebrar?', 'corretora'],
  ['isso é pirâmide?', 'golpes'], ['quanto guardar de reserva de emergência', 'reserva'], ['o que fazer com o décimo terceiro', 'decimo'], ['como declarar investimentos', 'declarar'], ['o que é debênture', 'debentures'], ['tesouro reserva', 'tesouro_reserva'], ['regra 50 30 20', 'orcamento']];
P.forEach(([q, id]) => { const r = B.buscar(q)[0]; ok(r && r.id === id && r.n >= B.CERTO, `"${q}" → ${id}${r && r.id !== id ? ` (veio ${r.id})` : ''}`); });
['qual a capital da França?', 'me conta uma piada', 'bom dia', 'quanto gastei em novembro'].forEach((q) => { const r = B.buscar(q)[0]; ok(!r || r.n < B.CERTO, `"${q}" não força uma resposta`); });
ok(B.buscar('como sair das dívidas', 'inv').every((x) => T[x.id].m === 'inv'), 'no modo de investimentos só entram temas de investimentos');
ok(JSON.stringify(B.citados('CDB ou LCI?')) === '["cdb","lci_lca"]' && B.citados('diferença entre ações e fundos imobiliários').join() === 'acoes,fii', 'produtos citados saem na ordem da pergunta');
ok(B.irRF(180) === 0.225 && B.irRF(181) === 0.2 && B.irRF(361) === 0.175 && B.irRF(720) === 0.175 && B.irRF(721) === 0.15, 'tabela regressiva nos limites');
ok(B.isentoAliq(2026) === 0 && B.isentoAliq(2027) === 0.05, 'LCI e LCA: isentas em 2026, 5% a partir de 2027');
ok(B.meses('em 2 anos') === 24 && B.meses('por 18 meses') === 18 && B.meses('180 dias') === 6 && B.meses('nada') === null, 'prazo lido da pergunta');
{ const c = B.contas('LCI 92% do CDI ou CDB 110% do CDI em 2 anos?', { cdi: 0.1365, ano: 2026 }); const lci = c.itens.find((i) => /LCI/.test(i.nome)); const cdb = c.itens.find((i) => /CDB/.test(i.nome));
  ok(c.tipo === 'comparar' && c.meses === 24 && lci.aliq === 0 && cdb.aliq === 0.15, 'comparação: imposto certo em 24 meses (730 dias)');
  const lt = Math.pow(1 + 0.1365 * 0.92, 2) - 1; const ct = (Math.pow(1 + 0.1365 * 1.1, 2) - 1) * 0.85; ok(Math.abs(lci.r.liquido - 1000 * lt) < 0.01 && Math.abs(cdb.r.liquido - 1000 * ct) < 0.01 && (c.itens[0] === lci) === (lt > ct), 'comparação: líquido conferido à mão e o melhor vem primeiro');
  const eq = B.contas('CDB ' + String(lci.equivale).replace('.', ',') + '% do CDI ou LCI 92% do CDI em 2 anos', { cdi: 0.1365, ano: 2026 }); ok(Math.abs(eq.itens[0].liqAno - eq.itens[1].liqAno) < 0.0002, 'taxa equivalente empata os dois'); }
{ const c = B.contas('quanto rende 10 mil no CDB a 100% do CDI em 1 ano?', { cdi: 0.12, ano: 2026, valor: 10000 }); ok(c.tipo === 'render' && Math.abs(c.itens[0].r.bruto - 1200) < 0.01 && c.itens[0].aliq === 0.175, 'R$ 10 mil a 12% em 1 ano: R$ 1.200 bruto, IR de 17,5% (365 dias)'); }
ok(B.contas('o que é CDB?', { cdi: 0.12, ano: 2026 }) === null && B.contas('o que é 100% do CDI?', { cdi: 0.12, ano: 2026 }) === null, 'pergunta de conceito não vira conta');
process.exit(bad ? 1 : 0);
