// Testes do motor de cálculo. Rode com: npm install && npm test
const E = require('../src/nucleo/engine.js');
let XLSX = null; try { XLSX = require('xlsx'); } catch (e) { /* teste de planilha é opcional sem a dependência */ }
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } else console.log('✓', m); };
let n = 0; const id = () => 'id' + (++n);
const eq = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 0.005);

// --- entrada de valores
ok(E.parseValor('1.234,56') === 1234.56 && E.parseValor('=100,50+20') === 120.5 && E.parseValor('-10') === -10 && Number.isNaN(E.parseValor('abc')), 'parseValor');

// --- parcelamento: um único item, valor distribuído sem perder centavos
const d = E.distribuir(100, 3);
ok(Math.abs(d.reduce((a, b) => a + b, 0) - 100) < 1e-9 && d[0] === 33.34 && d[2] === 33.33, 'distribuir: R$ 100 em 3 = 33,34 / 33,33 / 33,33');
const p = { total: 3000, n: 10, ano: 2026, mes: 2 }; // mar/2026 a dez/2026
ok(eq(E.parcelaMeses(p, 2026), [0, 0, 300, 300, 300, 300, 300, 300, 300, 300, 300, 300]), 'parcelamento dentro do ano');
const p2 = { total: 1200, n: 12, ano: 2026, mes: 8 }; // set/2026 a ago/2027
ok(eq(E.parcelaMeses(p2, 2026), [0, 0, 0, 0, 0, 0, 0, 0, 100, 100, 100, 100]) && eq(E.parcelaMeses(p2, 2027), [100, 100, 100, 100, 100, 100, 100, 100, 0, 0, 0, 0]), 'parcelamento atravessa o ano');
ok(E.parcelaFim(p2).ano === 2027 && E.parcelaFim(p2).mes === 7 && E.parcelaIndice(p2, 2027, 0) === 5, 'fim e índice da parcela');
const plans = { 2026: { year: 2026, despesas: [{ id: 'x', cat: 'variavel', area: 'A', nome: 'TV', parcel: p2 }] } };
const carry = E.carryItems(plans, 2027);
ok(carry.length === 1 && carry[0].herdado === 2026 && Math.abs(E.sum(carry[0].valores) - 800) < 0.01 && E.carryItems(plans, 2026).length === 0, 'parcelas de anos anteriores aparecem (somente leitura) no ano seguinte');

// --- cálculo do plano
const plan = { v: 2, year: 2027, settings: { metaAporte: 1000, orcPadrao: 3000 },
  rendaCats: E.CATS_RENDA(), rendas: [{ id: 'r', cat: 'fixa', nome: 'Salário', valores: new Array(12).fill(8000) }],
  catsDesp: E.CATS_DESP(), despesas: [{ id: 'd', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: new Array(12).fill(2000) }],
  orcamento: [null, 2500, ...new Array(10).fill(null)],
  ativos: [{ id: 'a', tipo: 'BOLSA DE VALORES', classe: 'Ações BR', ap: new Array(12).fill(1500), pr: [0, 0, 50, ...new Array(9).fill(0)] }] };
const C = E.compute(plan, { carry, patrimonioInicial: 10000, prevAplicado: 5000 });
ok(Math.abs(C.despesas[0] - 2100) < 0.01 && Math.abs(C.despesas[7] - 2100) < 0.01 && Math.abs(C.despesas[8] - 2000) < 0.01, 'despesas incluem parcelas herdadas');
ok(C.orcamento[0] === 3000 && C.orcamento[1] === 2500, 'orçamento: padrão do ano e exceções por mês');
ok(Math.abs(C.restante[0] - (3000 - C.despesas[0])) < 0.01 && Math.abs(C.usoOrc[1] - 0.84) < 0.001, 'restante e uso do orçamento');
ok(Math.abs(C.receita[2] - 8050) < 0.01 && Math.abs(C.investAlocado[2] - (8050 - C.despesas[2])) < 0.01, 'receita inclui dividendos; sobra para investir');
ok(Math.abs(C.patrimonio[0] - 16500) < 0.01 && Math.abs(C.patrimonio[11] - (15000 + 18000)) < 0.01, 'patrimônio acumulado (inicial + anos anteriores + aportes)');
ok(Math.abs(C.meta[2] - 1000) < 0.01 && C.metaAno === C.T.meta, 'meta mensal = meta de aporte (dividendo reinvestido já conta no aplicado)');

// --- junção entre aparelhos (juntarPlano)
{
  const L = (id, v) => ({ id, data: '2027-01-0' + id, valor: v });
  const base = { year: 2027, settings: { metaAporte: 1000, orcPadrao: 3000 }, lancamentos: [L(1, 10), L(2, 20)], orcamento: [null, null], ingestao: { chaves: { a: 1 } } };
  const loc = JSON.parse(JSON.stringify(base)); loc.lancamentos.push(L(3, 30)); loc.lancamentos[0].valor = 11; loc.settings.metaAporte = 1500; loc.ingestao.chaves.b = 1;
  const srv = JSON.parse(JSON.stringify(base)); srv.lancamentos.push(L(4, 40)); srv.lancamentos = srv.lancamentos.filter((x) => x.id !== 2); srv.settings.orcPadrao = 3500; srv.orcamento[1] = 2000; srv.ingestao.chaves.c = 1;
  const { plano: J, conflitos } = E.juntarPlano(base, loc, srv);
  const ids = J.lancamentos.map((x) => x.id).sort().join();
  ok(ids === '1,3,4' && J.lancamentos.find((x) => x.id === 1).valor === 11, 'junção: gastos novos dos dois aparelhos ficam, apagado no outro sai, edição local fica');
  ok(J.settings.metaAporte === 1500 && J.settings.orcPadrao === 3500 && J.orcamento[1] === 2000 && conflitos === 0, 'junção: campos diferentes alterados em cada aparelho somam, sem conflito');
  ok(Object.keys(J.ingestao.chaves).sort().join() === 'a,b,c', 'junção: chaves anti-duplicidade dos dois lados');
  const l2 = JSON.parse(JSON.stringify(base)); l2.settings.metaAporte = 1; const s2 = JSON.parse(JSON.stringify(base)); s2.settings.metaAporte = 2;
  const r2j = E.juntarPlano(base, l2, s2); ok(r2j.plano.settings.metaAporte === 1 && r2j.conflitos === 1, 'junção: mesmo campo nos dois, vale este aparelho e conta conflito');
  const u = E.juntarPlano({ updatedAt: 1, a: 1 }, { updatedAt: 5, a: 1 }, { updatedAt: 3, a: 2 }); ok(u.conflitos === 0 && u.plano.updatedAt === 5 && u.plano.a === 2, 'junção: hora do último toque não conta como conflito');
  ok(E.juntarPlano(null,{ lancamentos: [L(1, 1)] }, { lancamentos: [L(2, 2)] }).plano.lancamentos.length === 2, 'junção sem base (ano criado nos dois): soma tudo');
}

// --- carteira
let r = E.rebalance([{ w: 50, v: 600 }, { w: 50, v: 400 }], 200);
ok(r.alloc[0] === 0 && r.alloc[1] === 200, 'rebalance: aporte vai para o ativo abaixo do alvo');
let all = true;
for (let t = 0; t < 300; t++) { const it = Array.from({ length: 2 + (t % 6) }, () => ({ w: Math.random() < 0.2 ? 0 : 1 + Math.random() * 30, v: Math.random() * 20000 })); const ap = Math.round((50 + Math.random() * 5000) * 100) / 100; const x = E.rebalance(it, ap); if (x.W > 0 && (Math.abs(x.alloc.reduce((a, b) => a + b, 0) - ap) > 0.0051 || x.alloc.some((v) => v < 0))) all = false; }
ok(all, 'rebalance: soma igual ao aporte e nunca negativa (300 casos)');

// --- perfil de investidor e projeção
ok(E.scorePerfil(E.QUIZ.map(() => 0)).resultado === 'conservador' && E.scorePerfil(E.QUIZ.map(() => 3)).resultado === 'agressivo' && E.scorePerfil(E.QUIZ.map(() => 2)).resultado === 'moderado', 'questionário: conservador, moderado e agressivo');
const proj = E.projetar(10000, 1000, 12, 12);
ok(proj.length === 12 && proj[11] > 23700 && proj[11] < 24000, 'projeção com aporte e retorno');
ok(E.mesesAteMeta(0, 1000, 0, 12000) === 12 && E.mesesAteMeta(50000, 0, 0, 40000) === 0 && E.mesesAteMeta(0, 0, 0, 1000) === null, 'meses até a meta');

// --- backup: ida e volta
const bk = E.makeBackup({ nome: 'Ana', carteira: [] }, { 2027: plan });
const back = E.parseBackup(JSON.parse(JSON.stringify(bk)), id);
ok(back.ok && back.planos[2027].rendas.length === 1 && back.perfil.nome === 'Ana', 'backup completo restaura perfil e planos');
ok(!E.parseBackup({ foo: 1 }, id).ok && !E.parseBackup(null, id).ok, 'backup inválido é recusado');

// --- migração do modelo v1 (planilhas antigas)
const v1 = { v: 1, year: 2025, settings: { metaBase: 1500 }, outros: [100, ...new Array(11).fill(0)], rendas: [{ id: 'a', cat: 'FIXA', area: 'Empresa', detalhe: 'Salário', v: new Array(12).fill(5000) }],
  despesas: [{ id: 'b', cat: 'VARIAVEL', area: 'Pessoal', nome: 'Vestuário', lanc: [{ id: 'l', m: 0, d: 'Camiseta', v: 90 }, { id: 'm', m: 1, d: 'Camiseta', v: 10 }] }], ativos: [] };
const m2 = E.migratePlan(v1, id);
ok(m2.v === 2 && m2.settings.metaAporte === 1500 && m2.despesas[0].sub === 'Vestuário' && m2.despesas[0].valores[1] === 10 && m2.rendaCats.some((c) => c.id === 'outros'), 'migração v1 para v2');

// --- planilha de importação (modelo -> .xlsx -> importar)
if (XLSX) {
  const wb = XLSX.utils.book_new(); E.templateSheets(2027).forEach((s) => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(s.rows), s.name));
  const wb2 = XLSX.read(XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' }), { type: 'buffer' });
  const P = E.parseImport(wb2.SheetNames.map((nm) => ({ name: nm, rows: XLSX.utils.sheet_to_json(wb2.Sheets[nm], { header: 1, defval: '', raw: true }) })));
  ok(P.avisos.length === 0 && P.counts.rendas === 2 && P.counts.despesas === 4 && P.counts.parcelados === 1 && P.counts.investimentos === 4 && P.counts.carteira === 4, 'modelo .xlsx: lido sem avisos');
  const pl = { v: 2, year: 2027, settings: {}, rendaCats: E.CATS_RENDA(), rendas: [], catsDesp: E.CATS_DESP(), despesas: [], orcamento: [], ativos: [] }; const cart = [];
  E.applyImport(pl, cart, P, 'merge', id);
  ok(pl.rendaCats.length === 2 && pl.despesas.some((x) => x.parcel && x.parcel.n === 10) && pl.ativos.length === 4 && cart.length === 4, 'importação aplicada (categorias existentes reaproveitadas)');
  const before = JSON.stringify(pl); E.applyImport(pl, cart, P, 'merge', id);
  ok(pl.despesas.length === 5 && pl.rendas.length === 2, 'importar duas vezes não duplica itens');
}

// --- lançamentos reais, baixas e planos (v3)
const planoL = { v: 2, year: 2027, settings: { orcPadrao: 1000 }, rendaCats: E.CATS_RENDA(), rendas: [], catsDesp: E.CATS_DESP(), orcamento: [], ativos: [],
  despesas: [{ id: 'a', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: new Array(12).fill(400) }],
  lancamentos: [{ id: 'l1', data: '2027-03-10', desc: 'Mercado', valor: 150.5, cat: 'variavel', area: 'Alimentação' }, { id: 'l2', data: '2027-03-12', desc: 'Estorno', valor: -20, cat: 'variavel', area: 'Alimentação' }, { id: 'l3', data: '2026-03-10', desc: 'Outro ano', valor: 999, cat: 'variavel', area: 'X' }] };
let CL = E.compute(planoL, {});
ok(Math.abs(CL.despesas[2] - 530.5) < 1e-9 && CL.lancQtd[2] === 2 && Math.abs(E.sum(CL.despesas) - (4800 + 130.5)) < 1e-9, 'lançamentos reais entram nos gastos do mês certo (estorno reduz; outro ano é ignorado)');
planoL.despesas[0].baixas = { '2027-2': true }; CL = E.compute(planoL, {});
ok(Math.abs(CL.despesas[2] - 130.5) < 1e-9 && CL.despesas[3] === 400, 'baixa tira o previsto só do mês realizado');
ok(Math.abs(CL.despCat.variavel[2] - 130.5) < 1e-9, 'gasto por categoria soma os lançamentos');
ok(!E.planoPermite('gratis', 'personalizar') && !E.planoPermite('organizacao', 'personalizar') && E.planoPermite('investidor', 'personalizar') && E.planoPermite('completo', 'personalizar'), 'personalizar o app e o Cifrão começa no Investidor');
ok(E.planoPermite('organizacao', 'orcamento') && !E.planoPermite('organizacao', 'carteira') && !E.planoPermite('gratis', 'orcamento') && E.planoPermite('gratis', 'backup') && E.planoPermite('investidor', 'carteira') && !E.planoPermite('investidor', 'relatorios') && E.planoPermite('completo', 'ia_pdf') && !E.planoPermite('qualquer', 'fluxo') && !E.planoPermite('qualquer', 'investimentos'), 'matriz de planos: sem plano só o backup; organização, investidor e assessoria');
{ const gi = E.gastosPorInst([{ valor: 100, inst: 'nubank' }, { valor: 50.5, inst: 'itau' }, { valor: 20, inst: 'nubank' }, { valor: -30, inst: 'nubank' }, { valor: 10 }]);
  ok(gi.length === 3 && gi[0].k === 'nubank' && gi[0].v === 120 && gi[1].k === 'itau' && gi[2].k === '' && gi[2].v === 10, 'gastos por instituição: soma só valores positivos, maior primeiro'); }
ok(E.interfaceDe('gratis', 'completo') === 'basico' && E.interfaceDe('organizacao', 'completo') === 'basico' && E.interfaceDe('qualquer') === 'basico' && E.interfaceDe('investidor') === 'completo' && E.interfaceDe('completo', 'basico') === 'basico' && E.interfaceDe('investidor', 'basico', false) === 'completo' && E.planoPermite('organizacao', 'aporte_simples'), 'interface: sem plano e Organização só no App; os outros escolhem');

// --- análise de investimentos e proventos
{
  const plan = E.migratePlan({ year: 2026, ativos: [
    { id: 'a', tipo: 'BOLSA DE VALORES', classe: 'Fundos Imobiliários', nome: 'HGLG11', ap: [1000, 0, 1000, 0, 0, 0, 0, 0, 0, 0, 0, 0], pr: [10, 10, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { id: 'b', tipo: 'RENDA FIXA', classe: 'Tesouro Direto', nome: 'Tesouro Selic', ap: [3000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], pr: [0, 0, 30, 0, 0, 0, 0, 0, 0, 0, 0, 0] }] }, () => 'n' + Math.random());
  const C = E.compute(plan, { patrimonioInicial: 0, metaAporte: 1500 }); C.despesas = [1000, 1000, 1000, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // gasto fixo de teste
  const A = E.analiseInvest({ C, meses: 3, metaAporte: 1500, itens: plan.ativos.map((a) => ({ nome: a.nome, tipo: a.tipo, classe: a.classe, valor: E.sum(a.ap), ap: a.ap, pr: a.pr })) });
  ok(A.carteira.total === 5000 && Math.abs(A.carteira.pesoRF - 0.6) < 1e-9 && A.carteira.maior.nome === 'Tesouro Selic' && Math.abs(A.carteira.nEfetivo - 1 / (0.36 + 0.16)) < 1e-9, 'análise: total, peso da renda fixa, maior posição e nº efetivo de ativos');
  ok(A.proventos.ano === 70 && Math.abs(A.proventos.mediaMes - 70 / 3) < 0.01 && Math.abs(A.proventos.yoc - (70 / 3 * 12) / 5000) < 1e-6 && Math.abs(A.proventos.cobertura - (70 / 3) / 1000) < 1e-6, 'análise: média mensal, yield on cost e cobertura dos gastos');
  ok(A.proventos.capitalLiberdade > 0 && Math.abs(A.proventos.capitalLiberdade - 12000 / A.proventos.yoc) < 0.01 && A.proventos.pagadores[0].nome === 'HGLG11' && A.proventos.pagadores[0].mesesPagos === 3, 'análise: capital para cobrir os gastos e ranking de pagadores');
  ok(A.aporte.mesesComAporte === 2 && A.aporte.meses === 3 && A.aporte.metaAte === 4500 && A.aporte.porMes.filter(Boolean).length === 2, 'análise: constância e meta proporcional aos meses');
  const pc = A.aporte.porClasse; ok(pc.length > 0 && pc.every((c, i) => c.value > 0 && (!i || pc[i - 1].value >= c.value)) && Math.abs(pc.reduce((s, c) => s + c.value, 0) - plan.ativos.reduce((s, a) => s + Math.max(0, E.sum(a.ap)), 0)) < 0.01, 'análise: aportes do ano por classe, do maior para o menor');
  const V = E.analiseInvest({ C: E.compute(E.migratePlan({ year: 2026 }, () => 'z'), {}), meses: 12, itens: [] });
  ok(V.carteira.total === 0 && V.carteira.nEfetivo === 0 && V.proventos.yoc === null && V.proventos.cobertura === null && V.aporte.ritmo === null, 'análise: carteira vazia não gera divisão por zero');
  // período (de, ate): só os meses da janela entram nas somas e nas médias
  const P = E.analiseInvest({ C, de: 1, ate: 2, meses: 3, metaAporte: 1500, itens: plan.ativos.map((a) => ({ nome: a.nome, tipo: a.tipo, classe: a.classe, valor: E.sum(a.ap), ap: a.ap, pr: a.pr })) });
  ok(P.aporte.meses === 2 && P.aporte.metaAte === 3000 && Math.abs(P.aporte.ateAgora - (C.aplicado[1] + C.aplicado[2])) < 0.01 && Math.abs(P.aporte.doBolso + P.aporte.deDividendos - P.aporte.ateAgora) < 0.01 && Math.abs(P.aporte.deDividendos - (C.dividendos[1] + C.dividendos[2])) < 0.01 && Math.abs(P.aporte.ano - P.aporte.ateAgora) < 0.01 && !P.aporte.porMes[0], 'análise: período só com os meses escolhidos');
  ok(Math.abs(P.proventos.ano - (C.faturamento[1] + C.faturamento[2])) < 0.01 && Math.abs(P.proventos.mediaMes - P.proventos.ano / 2) < 0.01, 'análise: proventos do período');
}

// --- disponível para aportar: sobra do mês menos o que já foi aportado nele; a meta é só referência
{
  // aplicado inclui dividendos reinvestidos (já somados na sobra); a meta compara só o dinheiro novo (aportes)
  const Cd = { investAlocado: [5000, 1000, -300], aplicado: [2100, 1500, 0], aportes: [2000, 1500, 0] };
  const a = E.disponivelAporte({ C: Cd, mes: 0, meta: 3200 });
  ok(a.sobra === 5000 && a.aportado === 2100 && a.disponivel === 2900 && a.faltaMeta === 1100, 'disponível: sobra menos aplicado, falta para a meta pelo aplicado (dividendo reinvestido conta)');
  const b = E.disponivelAporte({ C: Cd, mes: 1, meta: 0 }); const c = E.disponivelAporte({ C: Cd, mes: 2, meta: 1000 });
  ok(b.disponivel === 0 && b.faltaMeta === null && c.disponivel === 0 && c.faltaMeta === 1000, 'disponível: nunca negativo; sem meta, sem falta');
  const r = E.disponivelAporte({ C: Cd, mes: 0, ate: 1, meta: 1000 }); // intervalo: soma os meses
  ok(r.sobra === 6000 && r.aportado === 3600 && r.disponivel === 2400 && r.faltaMeta === 0 && r.meses === 2, 'disponível: intervalo de meses soma sobra, investido e meta');
  const ex = E.disponivelAporte({ C: { investAlocado: [1000], aplicado: [1500], aportes: [1500] }, mes: 0, meta: 1200 });
  ok(ex.disponivel === 0 && ex.excedente === 500, 'disponível: aportou além da sobra vira excedente');
  ok(ex.acimaMeta === 300 && ex.faltaMeta === 0, 'disponível: o que passou da meta');
  const neg = E.disponivelAporte({ C: { investAlocado: [-700], aplicado: [500], aportes: [500] }, mes: 0 });
  ok(neg.excedente === 500 && neg.disponivel === 0, 'disponível: com sobra negativa, todo o aporte passou da sobra');
  const mm = E.disponivelAporte({ C: Cd, mes: 0, ate: 1, metaMes: [3000, 500] });
  ok(mm.meta === 3500 && mm.faltaMeta === 0, 'disponível: meta de cada mês somada no intervalo');
  // contas batem de ponta a ponta: rendas + dividendos − gastos (previstos e lançados) − aplicado = disponível da Carteira
  const z12 = () => new Array(12).fill(0); const pl = { v: 2, year: 2026, settings: {}, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(), orcamento: new Array(12).fill(null), rendas: [{ id: 'r', cat: 'fixa', nome: 'Salário', valores: new Array(12).fill(12000) }],
    despesas: [{ id: 'd', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: new Array(12).fill(7500) }], lancamentos: [{ id: 'l', data: '2026-10-05', valor: 640, cat: 'variavel', nome: 'Mercado' }],
    ativos: [{ id: 'a', tipo: 'BOLSA DE VALORES', classe: 'FIIs', nome: 'MXRF11', ap: z12().fill(2400), pr: z12().fill(88) }] };
  const Cp = E.compute(pl, { patrimonioInicial: 0 }); const dp = E.disponivelAporte({ C: Cp, mes: 9, meta: 2400 });
  ok(Cp.receita[9] === 12088 && Cp.despesas[9] === 8140 && dp.sobra === 3948 && dp.aportado === 2400 && dp.disponivel === 1548 && Cp.aportes[9] === 2312 && dp.faltaMeta === 0 && dp.acimaMeta === 0, 'contas: entradas, gastos, sobra, investido e disponível fecham');
  // meta por mês: o ajuste do mês vale no lugar da meta padrão
  const pm = Object.assign({}, pl, { settings: { metaAporte: 2000 }, metasAporte: [null, 3000].concat(new Array(10).fill(null)) }); const Cm = E.compute(pm, { patrimonioInicial: 0 });
  ok(Cm.metaAporteMes[0] === 2000 && Cm.metaAporteMes[1] === 3000 && Cm.meta[1] === 3000, 'meta por mês: ajuste do mês no lugar da meta padrão');
  const Am = E.analiseInvest({ C: Cm, meses: 2, metaAporte: 2000, metaMes: Cm.metaAporteMes, itens: [] });
  ok(Am.aporte.metaAte === 5000 && Math.abs(Am.aporte.taxaRenda - (Cm.aplicado[0] + Cm.aplicado[1]) / (Cm.receita[0] + Cm.receita[1])) < 1e-9, 'análise: meta somada mês a mês e parte das entradas que virou aporte');
}


// --- análise da renda
{
  const z12 = (arr) => arr.concat(new Array(12 - arr.length).fill(0));
  const C = { rendas: z12([10000, 10000, 12000, 10000]), dividendos: z12([100, 100, 100, 100]), receita: z12([10100, 10100, 12100, 10100]), despesas: z12([7000, 7000, 7000, 7000]),
    despCat: { fixa: z12([5000, 5000, 5000, 5000]) }, rendaCat: { fixa: z12([10000, 10000, 10000, 10000]), extra: z12([0, 0, 2000, 0]) } };
  const R = E.analiseRenda({ C, meses: 4, rendaCats: [{ id: 'fixa', nome: 'Renda fixa' }, { id: 'extra', nome: 'Renda extra' }],
    rendas: [{ id: 's', cat: 'fixa', nome: 'Salário', valores: z12([10000, 10000, 10000, 10000]) }, { id: 'f', cat: 'extra', nome: 'Freela', valores: z12([0, 0, 2000, 0]) }] });
  ok(R.nFontes === 2 && R.maior.nome === 'Salário' && R.maior.recorrente && !R.fontes[1].recorrente && Math.abs(R.pesoMaior - 40000 / 42000) < 1e-9, 'renda: fontes, maior fonte e recorrência');
  const Rp = E.analiseRenda({ C, de: 2, ate: 3, meses: 4, rendaCats: [{ id: 'fixa', nome: 'Renda fixa' }, { id: 'extra', nome: 'Renda extra' }], rendas: [{ id: 's', cat: 'fixa', nome: 'Salário', valores: z12([10000, 10000, 10000, 10000]) }, { id: 'f', cat: 'extra', nome: 'Freela', valores: z12([0, 0, 2000, 0]) }] });
  ok(Rp.meses === 2 && Rp.ateAgora === 22200 && Rp.mediaMes === 11100 && Rp.anoPrevisto === 22200, 'renda: período só com os meses escolhidos');
  ok(Math.abs(R.previsibilidade - 40000 / 42000) < 1e-9 && R.recorrenteMes === 10000 && Math.abs(R.comprometimento - 0.5) < 1e-9, 'renda: previsibilidade e comprometimento dos gastos fixos');
  ok(R.ateAgora === 42400 && Math.abs(R.poupanca - (42400 - 28000) / 42400) < 1e-9 && Math.abs(R.passiva - 400 / 42400) < 1e-9 && R.reserva[0] === 42000, 'renda: poupança, renda passiva e reserva sugerida');
  ok(R.min === 10100 && R.max === 12100 && R.cv > 0 && R.cv < 0.1 && R.mesesSemRenda === 0, 'renda: estabilidade (mínimo, máximo e variação)');
  const V = E.analiseRenda({ C: { rendas: E.z(), dividendos: E.z(), receita: E.z(), despesas: E.z() }, meses: 12, rendas: [], rendaCats: [] });
  ok(V.nFontes === 0 && V.previsibilidade === null && V.poupanca === null && V.cv === null && V.comprometimento === null, 'renda: sem dados não gera divisão por zero');
}


// --- Central de notificações (regras automáticas)
{
  const doze = (v, ate) => new Array(12).fill(0).map((_, i) => (i < ate ? v : 0));
  const lanc = (mes, valor, area) => ({ id: 'l' + mes + valor, data: `2026-${String(mes + 1).padStart(2, '0')}-03`, valor, cat: 'variavel', area });
  const base = () => ({ v: 2, year: 2026, settings: { metaAporte: 1500, orcPadrao: 5000 }, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(),
    rendas: [{ id: 'r', cat: 'fixa', nome: 'Salário', valores: doze(8000, 9) }],
    despesas: [{ id: 'd', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: new Array(12).fill(2000) }],
    lancamentos: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((mm) => lanc(mm, 800, 'Mercado')).concat([lanc(9, 2600, 'Mercado')]),
    orcamento: new Array(12).fill(null), ativos: [{ id: 'a', tipo: 'BOLSA DE VALORES', classe: 'Ações BR', nome: 'ITSA4', ap: doze(1500, 9), pr: z12() }] });
  function z12() { return new Array(12).fill(0); }
  const rodar = (plan, hoje, extra) => E.notificacoes(Object.assign({ C: E.compute(plan, {}), plan, hoje, recursos: { investimentos: true, carteira: true } }, extra || {}));
  const ch = (L) => L.map((n) => n.chave);
  const out = rodar(base(), { ano: 2026, mes: 9, dia: 12 });
  ok(ch(out).includes('n_orc_90') && out.find((n) => n.chave === 'n_orc_90').id === 'orc:2026-10:90', 'orçamento: 92% do mês dispara o alerta de 90% com id do período');
  const area = out.find((n) => n.chave === 'n_area_alta');
  ok(area && area.vars.area === 'Mercado' && Math.abs(area.vars.media - 800) < 0.01 && area.cta.view === 'despesas' && area.cta.mes === 9, 'gasto atípico: Mercado bem acima da média dos meses anteriores');
  ok(ch(out).includes('n_entradas_falta') && !ch(out).includes('n_extrato'), 'lembrete do dia 5: sem entradas no mês; extrato já importado não gera lembrete');
  const ap = out.find((n) => n.chave === 'n_aporte_sobra');
  ok(ap && ap.nivel === 'oportunidade' && Math.abs(ap.vars.sobra - 5200) < 0.01 && ap.cta.view === 'inv' && ap.cta.rotulo === 'Aportar agora', 'aporte: sobra do mês anterior vira convite para aportar');
  ok(out.every((n, i) => i === 0 || { critico: 5, alerta: 4, oportunidade: 3, info: 2, positivo: 1 }[out[i - 1].nivel] >= { critico: 5, alerta: 4, oportunidade: 3, info: 2, positivo: 1 }[n.nivel]), 'avisos ordenados por gravidade');
  ok(new Set(out.map((n) => n.id)).size === out.length && JSON.stringify(rodar(base(), { ano: 2026, mes: 9, dia: 12 }).map((n) => n.id)) === JSON.stringify(out.map((n) => n.id)), 'ids únicos e estáveis entre execuções');

  { // avisos pessoais
    const L = (mm, dia, v, desc) => Object.assign(lanc(mm, v, 'Lazer'), { data: `2026-${String(mm + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`, desc });
    const acha = (p, dia, c, extra) => rodar(p, { ano: 2026, mes: 9, dia }, extra).find((n) => n.chave === c);
    const pe = base(); pe.lancamentos = [L(8, 3, 900, 'Loja'), L(8, 25, 5000, 'Viagem'), L(9, 11, 400, 'Loja')];
    const ec = acha(pe, 12, 'n_economia'); ok(ec && Math.abs(ec.vars.valor - 500) < 0.01 && ec.vars.mesAnt === 'setembro', 'economia: compara só até o mesmo dia do mês passado');
    pe.lancamentos[2].valor = 850; ok(!acha(pe, 12, 'n_economia'), 'economia pequena não vira aviso');
    ok(acha(pe, 16, 'n_sem_anotar').vars.parado === 5 && !acha(pe, 15, 'n_sem_anotar'), 'sem anotar: aparece no 5º dia parado');
    const pa = base(); pa.lancamentos = [6, 7, 8].map((mm) => L(mm, 5, 39.9, 'Netflix')).concat([L(9, 5, 44.9, 'Netflix')]);
    const as = acha(pa, 12, 'n_assinatura'); ok(as && as.vars.antes === 39.9 && Math.abs(as.vars.porAno - 60) < 0.01, 'assinatura mais cara: valor antigo, novo e diferença no ano');
    pa.lancamentos[3].valor = 39.9; ok(!acha(pa, 12, 'n_assinatura'), 'assinatura com o mesmo valor não avisa');
    const pr = base(); pr.lancamentos = [L(9, 11, 89.9, 'Posto Ipiranga'), L(9, 12, 89.9, 'POSTO IPIRANGA 12/2')];
    const rp = acha(pr, 12, 'n_repetida'); ok(rp && rp.vars.valor === 89.9 && /^rep:2026-10:/.test(rp.id), 'cobrança repetida: mesmo lugar e valor em até um dia');
    ok(!acha(pr, 25, 'n_repetida'), 'cobrança repetida antiga (mais de 10 dias) não avisa');
    pr.lancamentos[1].valor = 90; ok(!acha(pr, 12, 'n_repetida'), 'valores diferentes não são cobrança repetida');
    pr.lancamentos = [L(9, 11, 8, 'Metro'), L(9, 11, 8, 'Metro')]; ok(!acha(pr, 12, 'n_repetida'), 'passagem barata duas vezes no dia não é cobrança repetida');
    pr.lancamentos = [L(8, 3, 30, 'Padaria'), L(8, 3, 30, 'Padaria'), L(9, 11, 30, 'Padaria'), L(9, 11, 30, 'Padaria')]; ok(!acha(pr, 12, 'n_repetida'), 'quem compra sempre em dobro não é avisado');
    const ps = base(); ps.lancamentos = [1, 3, 5, 8, 10].map((d, i) => Object.assign(L(9, d, i < 4 ? 100 : 300, 'x' + i), { area: i < 4 ? 'Mercado' : 'Delivery' }));
    const sc = acha(ps, 20, 'n_sincero'); ok(sc && sc.vars.area === 'Mercado' && Math.abs(sc.vars.pct - 400 / 700) < 0.001, 'comentário sincero: a área que mais pesou e quanto dela');
    ok(!acha(ps, 12, 'n_sincero'), 'comentário sincero só na segunda metade do mês');
    const pc = base(); ok(!acha(pc, 12, 'n_contas'), 'contas: quem nunca marca como paga não recebe o aviso');
    pc.despesas[0].baixas = { '2026-9': 1 }; pc.despesas.push({ id: 'd2', cat: 'fixa', area: 'Casa', nome: 'Luz', valores: new Array(12).fill(150) });
    const co = acha(pc, 12, 'n_contas'); ok(co && co.vars.qtd === 1 && co.vars.conta === 'Luz' && Math.abs(co.vars.valor - 150) < 0.01, 'contas: uma em aberto, com nome e valor');
    const so = acha(base(), 12, 'n_sonho_marco', { objetivos: [{ id: 'x', nome: 'Japão', progresso: 0.82, falta: 8000 }] }); ok(so && so.id === 'sonho:x:75' && so.vars.falta === 8000, 'sonho: marco de 75% uma vez só (id sem o mês)');
    const pm = base(); pm.ativos[0].ap[9] = 500; const C = E.compute(pm, {}); C.patrimonio = C.patrimonio.map((_, i) => (i < 9 ? 48000 : 51000));
    ok(E.notificacoes({ C, plan: pm, hoje: { ano: 2026, mes: 9, dia: 12 }, recursos: { investimentos: true } }).some((n) => n.id === 'patr:2026:50000'), 'patrimônio: cruzar R$ 50 mil vira conquista');
  }

  const p2 = base(); p2.lancamentos.push(lanc(9, 900, 'Lazer'));
  const o2 = rodar(p2, { ano: 2026, mes: 9, dia: 12 });
  ok(o2[0].chave === 'n_orc_estouro' && o2[0].nivel === 'critico' && Math.abs(o2[0].vars.valor - 500) < 0.01 && o2[0].id === 'orc:2026-10:100', 'orçamento estourado é crítico, vem primeiro e muda o id (volta como novo)');

  const p3 = base(); p3.settings.orcPadrao = 10000; p3.lancamentos = p3.lancamentos.filter((l) => !l.data.startsWith('2026-10')).concat([lanc(9, 3000, 'Lazer')]);
  const o3 = rodar(p3, { ano: 2026, mes: 9, dia: 8 }); const rt = o3.find((n) => n.chave === 'n_orc_ritmo');
  ok(rt && rt.vars.projecao > 10500 && !ch(o3).includes('n_orc_75'), 'ritmo: metade do orçamento no dia 8 projeta estouro no fim do mês');

  ok(rodar(base(), { ano: 2027, mes: 0, dia: 10 }).length === 0, 'plano de outro ano não gera avisos');
  const vazio = base(); vazio.rendas = []; vazio.despesas = []; vazio.lancamentos = []; vazio.ativos = [];
  const ov = rodar(vazio, { ano: 2026, mes: 9, dia: 12 });
  ok(ov.length === 1 && ov[0].chave === 'n_comecar' && ov[0].cta.acao === 'ingest', 'sem dados: um único convite para começar');

  const o4 = rodar(base(), { ano: 2026, mes: 9, dia: 3 });
  const rs = o4.find((n) => n.chave === 'n_resumo_sobra');
  ok(rs && rs.vars.mesAnt === 'setembro' && Math.abs(rs.vars.valor - 5200) < 0.01 && rs.cta.mes === 8 && !ch(o4).includes('n_entradas_falta') && !ch(o4).includes('n_aporte_sobra'), 'início do mês: resumo do mês anterior; lembretes de entrada e aporte só depois');

  const p5 = base(); p5.lancamentos = p5.lancamentos.filter((l) => !l.data.startsWith('2026-10')).concat([lanc(9, 600, 'Mercado')]); p5.rendas[0].valores[9] = 8000; p5.ativos[0].ap[9] = 900;
  const o5 = rodar(p5, { ano: 2026, mes: 9, dia: 25 });
  const fc = o5.find((n) => n.chave === 'n_fechamento'); const af = o5.find((n) => n.chave === 'n_aporte_falta');
  ok(fc && fc.vars.dias === 6 && Math.abs(fc.vars.restante - 2400) < 0.01 && af && Math.abs(af.vars.falta - 600) < 0.01, 'dia 20 em diante: fechamento do mês e quanto falta para a meta de aporte');
  p5.ativos[0].ap[9] = 1620; p5.ativos[0].pr[9] = 120; // aporte novo = aplicado − proventos reinvestidos
  const o6 = rodar(p5, { ano: 2026, mes: 9, dia: 25 });
  ok(ch(o6).includes('n_meta_batida') && ch(o6).includes('n_proventos') && !ch(o6).includes('n_aporte_falta'), 'conquistas: meta de aporte batida e proventos recebidos');

  const K = { somaAlvo: 100, aporte: 1500, itens: [{ nome: 'IVVB11', pctAtual: 12, pctAlvo: 20, sug: 1100 }, { nome: 'ITSA4', pctAtual: 58, pctAlvo: 50, sug: 400 }, { nome: 'Tesouro IPCA', pctAtual: 30, pctAlvo: 30, sug: 0 }] };
  const o7 = rodar(base(), { ano: 2026, mes: 9, dia: 12 }, { carteira: K });
  const ab = o7.find((n) => n.chave === 'n_cart_abaixo_sug'); const ac = o7.find((n) => n.chave === 'n_cart_acima');
  ok(ab && ab.vars.ativo === 'IVVB11' && ab.vars.pp === 8 && ab.vars.valor === 1100 && ab.id === 'cart:abaixo:2026-10:ivvb11' && ab.cta.view === 'cart', 'carteira: ativo mais abaixo do alvo, com o valor sugerido do aporte');
  ok(ac && ac.vars.ativo === 'ITSA4' && ac.vars.pp === 8, 'carteira: ativo acima do alvo (evitar novos aportes nele)');
  const o8 = rodar(base(), { ano: 2026, mes: 9, dia: 12 }, { carteira: Object.assign({}, K, { somaAlvo: 90 }) });
  ok(ch(o8).includes('n_cart_alvo'), 'carteira: alvos que não somam 100% geram aviso');
  const o9 = rodar(base(), { ano: 2026, mes: 9, dia: 12 }, { carteira: K, recursos: { investimentos: false, carteira: false } });
  ok(!o9.some((n) => n.grupo === 'oportunidade' || /aporte|cart_|proventos/.test(n.chave)), 'plano sem investimentos: nenhum aviso de aporte ou carteira');
}

// --- Simulador "E se?" (juros compostos)
{
  const s0 = E.simularObjetivo({ patrimonio: 100000, aporte: 2000, extra: 0, retornoBase: 10, retorno: 10, alvo: 1000000 });
  ok(s0.base.meses === s0.sim.meses && s0.diferenca === 0 && s0.base.meses === E.mesesAteMeta(100000, 2000, 10, 1000000), 'simulador: sem mudança, mesmo prazo do cenário atual');
  const s1 = E.simularObjetivo({ patrimonio: 100000, aporte: 2000, extra: 1000, retornoBase: 10, retorno: 10, alvo: 1000000 });
  ok(s1.sim.meses < s1.base.meses && s1.diferenca === s1.base.meses - s1.sim.meses && s1.diferenca > 12, `simulador: aporte extra antecipa a meta (${s1.diferenca} meses)`);
  const s2 = E.simularObjetivo({ patrimonio: 100000, aporte: 2000, extra: 0, retornoBase: 10, retorno: 6, alvo: 1000000 });
  ok(s2.diferenca < 0, 'simulador: retorno menor adia a meta (diferença negativa)');
  const c = s1.sim; ok(c.final >= 1000000 && Math.abs(c.aportado - (100000 + 3000 * c.meses)) < 0.01 && Math.abs(c.juros - (c.final - c.aportado)) < 0.01 && c.juros > 0, 'simulador: separa o que veio dos aportes e o que veio dos juros');
  ok(s1.serieSim.length === s1.anos + 1 && s1.serieSim[0] === 100000 && s1.anos >= Math.ceil(s1.base.meses / 12), 'simulador: série anual cobre o prazo mais longo');
  const s3 = E.simularObjetivo({ patrimonio: 0, aporte: 0, extra: 0, retornoBase: 10, retorno: 10, alvo: 500000 });
  ok(s3.base.meses === null && s3.diferenca === null && s3.anos === 30, 'simulador: sem aporte e sem patrimônio, a meta não é atingida no limite');
  const s4 = E.simularObjetivo({ patrimonio: 600000, aporte: 1000, extra: 500, retornoBase: 10, retorno: 12, alvo: 500000 });
  ok(s4.base.meses === 0 && s4.sim.meses === 0, 'simulador: meta já alcançada');
}

// --- Linha do tempo multi-anos
{
  const doze = (v) => new Array(12).fill(v);
  const mk = (ano, renda, gasto, ap, pr) => ({ v: 2, year: ano, settings: { metaAporte: 0, orcPadrao: 0 }, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(), lancamentos: [], orcamento: doze(null),
    rendas: [{ id: 'r' + ano, cat: 'fixa', nome: 'Salário', valores: doze(renda) }], despesas: [{ id: 'd' + ano, cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: doze(gasto) }],
    ativos: [{ id: 'a' + ano, tipo: 'FII', classe: 'FII', nome: 'HGLG11', ap: doze(ap), pr: doze(pr) }] });
  const plans = { 2024: mk(2024, 8000, 5000, 1000, 0), 2025: mk(2025, 10000, 6000, 2000, 50), 2026: mk(2026, 12000, 7000, 3000, 100), 2027: mk(2027, 1, 1, 1, 1) };
  const H = E.historico(plans, { patrimonioInicial: 50000, hoje: { ano: 2026, mes: 9 } });
  ok(H.anos.map((a) => a.ano).join() === '2024,2025,2026' && JSON.stringify(H.anosFuturos) === '[2027]', 'histórico: anos em ordem, sem anos futuros');
  ok(H.serie.length === 12 + 12 + 10 && H.serie[0].ano === 2024 && H.serie[H.serie.length - 1].mes === 9, 'histórico: série mensal contínua até o mês atual');
  ok(H.anos[0].patrimonioFim === 62000 && H.anos[1].patrimonioInicio === 62000 && H.anos[1].patrimonioFim === 86000 && H.anos[2].patrimonioFim === 116000, 'histórico: patrimônio encadeado entre os anos (dez/2024 vira o início de 2025)');
  const s26 = H.anos[2]; ok(s26.parcial && s26.meses === 10 && s26.entradas === 121000 && s26.gastos === 70000, 'histórico: ano corrente soma só até o mês atual');
  ok(H.totais.entradas === 96000 + 120600 + 121000 && H.totais.patrimonioInicio === 50000 && H.totais.patrimonioAtual === 116000 && Math.abs(H.totais.crescimentoPct - 1.32) < 1e-9, 'histórico: totais do período e crescimento');
  ok(H.destaques.rendaCresc && H.destaques.rendaCresc.de === 2024 && H.destaques.rendaCresc.para === 2025 && Math.abs(H.destaques.rendaCresc.pct - (120600 / 96000 - 1)) < 1e-9, 'histórico: crescimento da renda só entre anos completos');
  ok(H.destaques.melhorPoupanca.ano === 2026 && H.temHistorico, 'histórico: destaque de melhor poupança e histórico disponível');
  // carteira: o patrimônio é a soma dos ativos; o que a pessoa contou e ainda não registrou nunca vira queda no gráfico
  const cX = () => { const p = [1, 2, 3, 4].map((x) => 60000 + x * 1000).concat(new Array(8).fill(64000)); return { patrimonio: p, patrimonioBase: 60000, T: { patrimonio: 64000 } }; };
  const a1 = E.ajusteCarteira(cX(), 4000, 3, 60000), c1 = E.aplicaCarteira(cX(), a1, 0);
  ok(a1.u === -60000 && a1.g === 0 && c1.patrimonio[0] === 1000 && c1.patrimonio[3] === 4000 && c1.patrimonioBase === 0 && c1.T.patrimonio === 4000, 'carteira: o que falta registrar sai igual de todos os meses, sem queda');
  const a2 = E.ajusteCarteira(cX(), 72000, 3, 60000), c2 = E.aplicaCarteira(cX(), a2, 0);
  ok(a2.u === 0 && a2.g === 8000 && c2.patrimonio[1] === 66000 && c2.patrimonio[3] === 72000 && c2.patrimonioBase === 60000, 'carteira: o rendimento entra aos poucos no ano');
  const a3 = E.ajusteCarteira(cX(), 1000, 3, 0); ok(a3.u === 0 && a3.g === -63000 && E.ajusteCarteira(cX(), 64000, 3, 0) === null, 'carteira: sem valor informado, a diferença é venda ou perda; igual não muda nada');
  ok(E.aplicaCarteira(cX(), a2, 1).patrimonioBase === 68000 && E.aplicaCarteira(cX(), a2, -1).patrimonio[3] === 64000, 'carteira: o ano seguinte parte do total ajustado e os anteriores não ganham o rendimento de agora');
  const HC = E.historico(plans, { patrimonioInicial: 50000, carteira: 70000, hoje: { ano: 2026, mes: 9 } });
  ok(HC.totais.patrimonioAtual === 70000 && HC.anos[1].patrimonioFim === 40000 && HC.anos[2].patrimonioInicio === 40000 && HC.anos[0].patrimonioFim === 16000, 'histórico: termina no total da carteira e os anos seguem encadeados');
  // âncora: patrimônio informado no diagnóstico de 2026; anos anteriores cadastrados depois não inflam o patrimônio de hoje
  const HA = E.historico(plans, { patrimonioInicial: 50000, ancora: 2026, hoje: { ano: 2026, mes: 9 } });
  ok(HA.anos[2].patrimonioInicio === 50000 && HA.anos[2].patrimonioFim === 80000 && HA.anos[0].patrimonioInicio === 50000 - 12000 - 24000 && HA.anos[1].patrimonioFim === 50000, 'âncora: o ano do diagnóstico parte do valor informado e os anos anteriores descontam os aportes');
  const c26a = E.ctxAno({ 2026: plans[2026] }, 2026, 50000, 2026); const c26b = E.ctxAno(plans, 2026, 50000, 2026);
  ok(c26a.prevAplicado === 0 && c26b.prevAplicado === 0 && E.ctxAno(plans, 2027, 50000, 2026).prevAplicado === 36000, 'âncora: registrar 2024 e 2025 não muda o ponto de partida de 2026');
  ok(E.ctxAno(plans, 2024, 10000, 2026).prevAplicado === -10000, 'âncora: antes do diagnóstico, o patrimônio de partida não fica negativo');
  const so = E.historico({ 2026: mk(2026, 1000, 500, 100, 0) }, { patrimonioInicial: 0, hoje: { ano: 2026, mes: 3 } });
  ok(so.anos.length === 1 && !so.temHistorico, 'histórico: um ano só ainda não forma linha do tempo');
  const vazio = mk(2025, 0, 0, 0, 0); const comLacuna = E.historico({ 2023: mk(2023, 0, 0, 0, 0), 2024: mk(2024, 5000, 3000, 500, 0), 2026: mk(2026, 6000, 3000, 500, 0) }, { patrimonioInicial: 1000, hoje: { ano: 2026, mes: 11 } });
  ok(comLacuna.anos[0].ano === 2024 && comLacuna.anos[1].lacuna && JSON.stringify(comLacuna.destaques.lacunas) === '[2026]' && vazio.year === 2025, 'histórico: ignora anos vazios no começo e marca lacunas');
}

// --- Múltiplos objetivos
{
  const leg = E.normObjetivos({ objetivo: { tipo: 'imovel', valor: 500000, ano: 2032 } });
  ok(leg.length === 1 && leg[0].tipo === 'imovel' && leg[0].pct === 100 && leg[0].ano === 2032 && leg[0].id, 'objetivos: perfil antigo vira lista com um objetivo (100%)');
  ok(E.normObjetivos({ objetivo: { tipo: 'imovel', valor: 0 } }).length === 0 && E.normObjetivos({}).length === 0, 'objetivos: objetivo antigo sem valor não é migrado');
  const sobra = E.normObjetivos({ objetivos: [{ id: 'a', tipo: 'xyz', valor: '100', pct: 80 }, { id: 'b', tipo: 'carro', valor: 50, pct: 70, ano: '2030' }] });
  ok(sobra[0].tipo === 'outro' && sobra[0].valor === 100 && sobra[0].pct + sobra[1].pct === 100 && sobra[1].ano === 2030, 'objetivos: limpa tipos e valores e reduz percentuais que passam de 100%');
  const H = { ano: 2026, mes: 9 };
  const objs = [{ id: 'ind', tipo: 'independencia', valor: 2000000, ano: 2045, pct: 60 }, { id: 'car', tipo: 'carro', valor: 90000, ano: 2028, pct: 30 }, { id: 'res', tipo: 'reserva', valor: 20000, ano: 2027, pct: 10 }];
  const A = E.analiseObjetivos({ objetivos: objs, patrimonio: 200000, aporte: 5000, retorno: 10, hoje: H });
  const car = A.itens[1]; const res = A.itens[2];
  ok(Math.abs(car.saldo - 60000) < 0.01 && Math.abs(car.aporte - 1500) < 0.01 && Math.abs(car.progresso - 60000 / 90000) < 1e-9 && car.prazo === 26, 'objetivos: saldo e aporte de cada meta pela fatia');
  ok(res.status === 'concluido' && res.progresso === 1, 'objetivos: meta com saldo suficiente fica concluída');
  ok(A.pctAlocado === 100 && A.livre === 0, 'objetivos: divisão completa');
  // aporte necessário: projetando com ele, chega ao valor no prazo
  const ind = A.itens[0]; const fv = E.projetar(ind.saldo, ind.necessario, 10, ind.prazo).pop();
  ok(Math.abs(fv - 2000000) < 1, `objetivos: aporte necessário cumpre o prazo (${Math.round(fv)})`);
  ok((ind.status === 'atrasado') === (ind.meses > ind.prazo) && (ind.status !== 'atrasado' || ind.extra > 0), 'objetivos: status no prazo/atrasado coerente com a previsão');
  const semDiv = E.analiseObjetivos({ objetivos: [{ id: 'x', tipo: 'viagem', valor: 30000, ano: 2027, pct: 0 }], patrimonio: 100000, aporte: 1000, retorno: 10, hoje: H });
  ok(semDiv.itens[0].status === 'sem-divisao' && semDiv.livre === 100, 'objetivos: meta sem fatia pede divisão');
  const sug = E.sugerirDivisao({ objetivos: objs, retorno: 10, hoje: H });
  ok(sug.ind + sug.car + sug.res === 100 && sug.car > sug.res && Object.values(sug).every((v) => Number.isInteger(v)), `objetivos: divisão sugerida soma 100% e pesa urgência e valor (${JSON.stringify(sug)})`);
  ok(E.aporteNecessario(0, 1200, 0, 12) === 100 && E.aporteNecessario(500, 400, 10, 12) === 0 && E.aporteNecessario(100, 400, 10, 0) === 300, 'objetivos: aporte necessário sem juros, já atingido e prazo vencido');
}

// --- cobranças que se repetem e as marcadas para cancelar (o app não cancela nada: só mostra o que deixa de sair)
{
  const L = []; const poe = (de, ate, dia, valor, desc, area) => { for (let k = de; k <= ate; k++) L.push({ data: `${Math.floor(k / 12)}-${String((k % 12) + 1).padStart(2, '0')}-${dia}`, valor: typeof valor === 'function' ? valor(k) : valor, desc, area }); };
  const jan27 = 2027 * 12; const hoje = { ano: 2027, mes: 0 };
  poe(jan27 - 14, jan27, '05', (k) => (k === jan27 ? 59.9 : 44.9), 'PAG*NETFLIX.COM', 'Assinaturas'); poe(jan27 - 5, jan27 - 1, '10', 120, 'Smart Fit', 'Academia');
  poe(jan27 - 11, jan27, '01', 1500, 'Aluguel Imobiliária', 'Moradia'); poe(jan27 - 11, jan27 - 6, '08', 30, 'Revista Velha', 'Assinaturas');
  poe(jan27 - 11, jan27, '12', 300, 'Mercado Bom', 'Mercado'); poe(jan27 - 11, jan27, '20', 300, 'Mercado Bom', 'Mercado');
  const copia = JSON.stringify(L); const A = E.cobrancas({ lancamentos: L, hoje });
  ok(A.itens.map((x) => x.nome).join() === 'Smart Fit,PAG*NETFLIX.COM,Aluguel Imobiliária', 'cobranças: atravessam a virada do ano; ficam fora a que já parou e o mercado (várias por mês); moradia vai para o fim');
  ok(A.itens[1].valor === 59.9 && A.itens[1].meses === 12 && Math.abs(A.itens[1].pago - (44.9 * 11 + 59.9)) < 0.01 && A.total === 1679.9 && A.sai === 0 && A.fica === A.total, 'cobranças: valem o último preço, com o que já foi pago em 12 meses');
  ok(A.meses.length === 15 && A.meses[0].ano === 2026 && A.meses[0].mes === 1 && A.meses[11].mes === 0 && A.meses[12].frente && A.meses[14].mes === 3 && A.meses[14].fica === 1679.9 && Math.abs(A.meses[11].fica - 1559.9) < 0.01, 'cobranças: 12 meses de verdade e 3 à frente');
  const k = E.nomeEstab('Netflix com'); const B = E.cobrancas({ lancamentos: L, hoje, marcas: { [k]: '2027-01', [E.nomeEstab('Smart Fit')]: '2026-12' } });
  ok(B.marcadas === 2 && B.sai === 179.9 && B.fica === 1500 && B.ano === 2158.8 && B.total === A.total && B.voltaram.length === 0 && B.meses[12].fica === 1500 && B.meses[12].sai === 179.9 && B.meses[11].sai === 59.9, 'cobranças: marcadas saem do que fica, mês a mês e no ano; a do próprio mês da marca não é volta');
  ok(JSON.stringify(L) === copia, 'cobranças: marcar não mexe nos lançamentos');
  poe(jan27 + 1, jan27 + 1, '05', 59.9, 'NETFLIX.COM 2/12', 'Assinaturas'); const C = E.cobrancas({ lancamentos: L, hoje: { ano: 2027, mes: 1 }, marcas: { [k]: '2027-01', [E.nomeEstab('Smart Fit')]: '2026-12' } });
  ok(C.voltaram.length === 1 && C.voltaram[0].chave === k && C.voltaram[0].volta.mes === 1 && C.voltaram[0].volta.valor === 59.9 && C.meses[11].volta === 59.9 && C.meses[11].sai === 0, 'cobranças: a marcada que cobrou de novo num mês seguinte aparece');
  ok(C.itens.find((x) => x.nome === 'Smart Fit').parou === true && !C.itens.find((x) => x.chave === k).parou, 'cobranças: um mês inteiro sem cobrar depois da marca quer dizer que parou');
  const M = E.cobrancas({ lancamentos: L.filter((l) => l.desc !== 'Smart Fit').concat([1, 2, 3, 4, 5].map((i) => ({ data: `2026-${String(i + 7).padStart(2, '0')}-03`, valor: 20, desc: 'Spotify', area: 'Assinaturas' })), [{ data: '2027-01-03', valor: 20, desc: 'Spotify', area: 'Assinaturas' }]), hoje });
  ok(E.horaDeRever(M, null, '2027-01-10') === 'rever' && E.horaDeRever(M, { em: '2026-12' }, '2027-01-10') === null && E.horaDeRever(M, { em: '2026-10' }, '2027-01-10') === 'rever' && E.horaDeRever(M, { dia: '2027-01-10', n: 1 }, '2027-01-10') === null && E.horaDeRever(M, { dia: '2027-01-09', n: 3 }, '2027-01-10') === null, 'cobranças: o Cifrão puxa o assunto a cada 3 meses, uma vez por dia e no máximo 3 tentativas');
  ok(E.horaDeRever(C, { em: '2027-01' }, '2027-02-10') === 'volta' && E.horaDeRever(C, { em: '2027-01', volta: '2027-02' }, '2027-02-11') === null && E.horaDeRever(E.cobrancas({ lancamentos: [], hoje }), null, '2027-01-10') === null, 'cobranças: marcada que cobrou de novo chama uma vez por mês; sem recorrência ele não chama');
  ok(E.cobrancas({ lancamentos: [], hoje }).itens.length === 0 && E.cobrancas({ lancamentos: L, hoje, marcas: { 'sumiu daqui': '2026-01' } }).marcadas === 0, 'cobranças: sem recorrência não há nada, e marca sem cobrança não inventa item');
}

// --- análise dos gastos (aba Gastos)
{
  const cats = E.CATS_DESP(); const fixa = cats.find((c) => c.id === 'fixa').id; const varia = cats.find((c) => c.id !== 'fixa').id;
  const ents = [];
  [0, 1, 2].forEach((m) => {
    ents.push({ m, dia: 0, valor: 2000, cat: fixa, area: 'Moradia', nome: 'Aluguel', tipo: 'prev' });
    ents.push({ m, dia: 5, valor: 39.9, cat: varia, area: 'Assinaturas', nome: `PAG*NETFLIX.COM ${m + 1}/12`, tipo: 'real' });
    ents.push({ m, dia: m === 2 ? 3 : 10, valor: [500, 600, 1300][m], cat: varia, area: 'Mercado', nome: 'SUPERMERCADO BOA VISTA 0412', tipo: 'real' });
  });
  ents.push({ m: 2, dia: 20, valor: 300, cat: varia, area: 'Restaurantes', nome: 'RESTAURANTE SOL', tipo: 'real' });
  ents.push({ m: 2, dia: 21, valor: -40, cat: varia, area: 'Mercado', nome: 'ESTORNO MERCADO', tipo: 'real' });
  const orc = new Array(12).fill(0); orc[2] = 3000;
  const G = E.analiseGastos({ ano: 2026, mes: 2, meses: 3, entradas: ents, catsDesp: cats, orcamento: orc, hoje: { mes: 2, dia: 10 },
    parcelados: [{ nome: 'TV', cat: varia, parcel: { total: 1200, n: 12, ano: 2026, mes: 0 } }] });
  ok(Math.abs(G.total - 3599.9) < 0.01 && Math.abs(G.restante - (3000 - 3599.9)) < 0.01 && G.uso > 1, `gastos: total do mês com estorno e orçamento (${G.total})`);
  ok(Math.abs(G.base - 2589.9) < 0.01 && G.baseMeses === 2 && G.delta > 0.38 && G.delta < 0.40, 'gastos: comparação com a média dos meses anteriores');
  ok(Math.abs(G.pctFixos - 2000 / 3599.9) < 1e-6 && G.porCat[0].k === fixa, 'gastos: peso dos fixos e categoria principal');
  ok(G.ritmo.dias === 31 && Math.abs(G.ritmo.acum[30] - G.total) < 0.01 && Math.abs(G.ritmo.acum[0] - 2000) < 0.01 && G.ritmo.diaAtual === 10, 'gastos: acumulado dia a dia (previstos no dia 1)');
  ok(Math.abs(G.ritmo.projecao - (2000 + (1599.9 / 10) * 31)) < 0.02 && G.ritmo.cabeDia === 0, 'gastos: projeção do mês e folga diária');
  ok(G.mudou.some((x) => x.nome === 'Mercado' && x.dif > 600) && G.mudou.some((x) => x.nome === 'Restaurantes' && x.pct === null) && G.mudou.every((x) => x.dif > 0), 'gastos: o que mudou (só altas no mês corrente)');
  ok(G.recorrentes.length === 1 && /NETFLIX/.test(G.recorrentes[0].nome) && G.recorrentes[0].meses === 3 && Math.abs(G.recorrentes[0].media - 39.9) < 0.01, 'gastos: assinatura detectada, mercado com valor variável não');
  ok(E.nomeEstab('PAG*NETFLIX.COM 3/12') === E.nomeEstab('Compra cartão NETFLIX COM') && E.nomeEstab('PIX 123') === '', 'gastos: nome do estabelecimento normalizado');
  ok(G.estab[0].k === E.nomeEstab('SUPERMERCADO BOA VISTA') && G.estab.length === 3, 'gastos: onde mais compra');
  ok(G.parcelas.length === 1 && G.parcelas[0].i === 3 && Math.abs(G.parcelas[0].valor - 100) < 0.01 && Math.abs(G.parcelas[0].restante - 900) < 0.01, 'gastos: parcelamento em andamento');
  ok(Math.abs(G.semana[new Date(2026, 2, 5).getDay()] - 39.9) < 0.01 && G.top[0].valor === 2000, 'gastos: dia da semana e maiores gastos');
  const A = E.analiseGastos({ ano: 2026, mes: -1, meses: 3, entradas: ents, catsDesp: cats, orcamento: orc });
  ok(Math.abs(A.total - (2539.9 + 2639.9 + 3599.9)) < 0.01 && Math.abs(A.mediaMes - A.total / 3) < 0.01 && A.ritmo === null && A.delta === null, 'gastos: visão do ano');
  ok(Math.abs(E.sum(A.porMes) - A.total) < 0.01 && Math.abs(A.fixosMes[0] - 2000) < 0.01 && Math.abs(A.variaveisMes[2] - 1599.9) < 0.01, 'gastos: fixos e variáveis por mês');
  ok(A.top.filter((e) => e.nome === 'Aluguel').length === 1 && A.top[0].nome === 'Aluguel', 'gastos: no ano, o gasto fixo aparece uma vez só nos maiores gastos');
  const F = E.analiseGastos({ ano: 2026, mes: -1, meses: 3, entradas: ents.concat([{ m: 6, dia: 0, valor: 2000, cat: fixa, area: 'Moradia', nome: 'Aluguel', tipo: 'prev' }]), catsDesp: cats, orcamento: orc });
  ok(Math.abs(F.mediaMes - A.total / 3) < 0.01, 'gastos: média do ano só com os meses decorridos (previsto futuro fora)');
  const Gp = E.analiseGastos({ ano: 2026, mes: -1, de: 1, ate: 2, meses: 3, entradas: ents, catsDesp: cats, orcamento: orc });
  ok(Math.abs(Gp.total - (2639.9 + 3599.9)) < 0.01 && Math.abs(Gp.mediaMes - Gp.total / 2) < 0.01 && Gp.orcamento === 3000, 'gastos: período só com os meses escolhidos');
}

// --- análise da carteira contra o alvo (aba Carteira)
{
  const itens = [{ nome: 'A', classe: 'RF', tipo: 'RENDA FIXA', alvo: 50, valor: 6000, preco: 100 }, { nome: 'B', classe: 'Ações', tipo: 'BOLSA', alvo: 30, valor: 1000, preco: 25 }, { nome: 'C', classe: 'FII', tipo: 'BOLSA', alvo: 20, valor: 3000 }];
  const K = E.analiseCarteira({ itens, aporte: 2000 });
  ok(Math.abs(K.itens[1].sug - 2000) < 0.01 && K.itens[0].sug === 0 && K.itens[1].cotas === 80 && K.itens[2].cotas === null, 'carteira: aporte vai para o que está mais abaixo do alvo, com cotas');
  ok(Math.abs(K.itens[1].pctDepois - 25) < 1e-9 && Math.abs(K.itens[1].desvio + 20) < 1e-9 && Math.abs(K.itens[1].falta - 600) < 0.01, 'carteira: posição depois do aporte e quanto ainda falta');
  ok(Math.abs(K.aderencia - 0.8) < 1e-9 && K.aderenciaDepois > K.aderencia && K.foraDoAlvo === 3 && K.maisLonge[0].nome === 'B', 'carteira: aderência ao alvo e ativos mais longe');
  ok(K.mesesEquilibrio === 3, `carteira: chega ao alvo em 3 aportes sem vender (${K.mesesEquilibrio})`);
  const cls = K.classes.find((c) => c.classe === 'Ações'); ok(Math.abs(cls.atual - 10) < 1e-9 && Math.abs(cls.alvo - 30) < 1e-9 && Math.abs(cls.depois - 25) < 1e-9, 'carteira: equilíbrio por classe');
  const eq = E.analiseCarteira({ itens: [{ nome: 'A', classe: 'RF', alvo: 50, valor: 500 }, { nome: 'B', classe: 'RV', alvo: 50, valor: 500 }], aporte: 100 });
  ok(eq.mesesEquilibrio === 0 && eq.foraDoAlvo === 0 && eq.aderencia === 1, 'carteira: já no alvo');
  const sem = E.analiseCarteira({ itens: [{ nome: 'A', classe: 'RF', alvo: 0, valor: 500 }], aporte: 100 });
  ok(sem.aderencia === null && sem.mesesEquilibrio === null && sem.maisLonge.length === 0, 'carteira: sem alvos definidos');
}

{ // dias úteis no Brasil (Ao vivo do globo)
  ok(E.feriadoBR(2026, 3, 3) && E.feriadoBR(2026, 1, 16) && E.feriadoBR(2026, 1, 17) && E.feriadoBR(2026, 5, 4), 'feriados móveis de 2026: sexta santa, carnaval e Corpus Christi');
  ok(E.feriadoBR(2026, 10, 20) && E.feriadoBR(2025, 11, 25) && !E.feriadoBR(2026, 3, 6), 'feriados fixos e dia comum');
  ok(!E.diaUtilBR(2026, 9, 17) && !E.diaUtilBR(2026, 9, 18) && E.diaUtilBR(2026, 9, 19) && !E.diaUtilBR(2026, 9, 12), 'sábado, domingo, segunda útil e 12 de outubro');
}

{ // objetivo de marco: conta o patrimônio inteiro e não ocupa fatia
  const L = E.normObjetivos({ objetivos: [{ id: 'm', tipo: 'independencia', valor: 1000, modo: 'marco', pct: 40 }, { id: 'f', tipo: 'viagem', valor: 1000, pct: 50, icone: 'cartao!' }] });
  ok(L[0].pct === 0 && L[0].modo === 'marco' && L[1].modo === 'fatia' && L[1].icone === 'cartao', 'objetivos: marco sem fatia e ícone saneado');
  const A = E.analiseObjetivos({ objetivos: L, patrimonio: 800, aporte: 100, retorno: 0, hoje: { ano: 2026, mes: 0 } });
  ok(A.itens[0].saldo === 800 && A.itens[0].status !== 'sem-divisao' && A.itens[1].saldo === 400 && A.pctAlocado === 50, 'objetivos: marco usa o patrimônio total; fatia usa a parte dela');
}

{ // limites de gasto por área
  const plan = { year: 2026, despesas: [], lancamentos: [{ data: '2026-03-02', area: 'Alimentação', valor: 900 }, { data: '2026-03-10', area: 'alimentacao', valor: 400 }, { data: '2026-03-11', area: 'Lazer', valor: 100 }, { data: '2026-02-10', area: 'Lazer', valor: 999 }] };
  const g = E.gastosAreaMes(plan, [], 2);
  ok(g['Alimentação'] === 900 && g.alimentacao === 400 && g.Lazer === 100, 'limites: gasto da área no mês (só março)');
  const L = E.analiseLimites({ 'Alimentação': 1200, Lazer: 500, Casa: 0 }, g);
  ok(L.length === 2 && L[0].area === 'Alimentação' && L[0].gasto === 1300 && L[0].sit === 'passou' && L[1].sit === 'ok', 'limites: junta a área sem acento e marca a que passou');
  ok(E.analiseLimites({ Lazer: 120 }, g)[0].sit === 'perto', 'limites: 80% ou mais fica perto');
}

{ // gastos que se repetem
  const v = E.repetirValores(89.9, 9);
  ok(v[9] === 0 && v[10] === 89.9 && v[11] === 89.9 && v[0] === 0, 'repetir: só os meses seguintes até dezembro');
  ok(E.seguiaMensal(E.repetirValores(55, 2)).every((x) => x === 55), 'virada do ano: o fixo que ia até dezembro segue em janeiro');
  { const so = (...x) => new Array(12 - x.length).fill(0).concat(x); ok(E.seguiaMensal(so(70, 70))[0] === 70 && E.seguiaMensal(so(70), true)[0] === 70 && E.seguiaMensal(so(70))[0] === 0, 'virada do ano: quem começou em novembro ou dezembro não perde o que é mensal'); }
  ok(E.rendaMensal({ cat: 'fixa', nome: 'Salário' }) && !E.rendaMensal({ cat: 'fixa', nome: '13º salário' }) && !E.rendaMensal({ cat: 'extra', nome: 'Freela' }) && E.rendaMensal({ cat: 'extra', nome: 'Freela', mensal: true }) && !E.rendaMensal({ cat: 'fixa', nome: 'Salário', mensal: false }), 'virada do ano: décimo terceiro e bônus não viram renda mensal');
  ok(E.seguiaMensal([0, 0, 0, 0, 0, 0, 0, 0, 0, 80, 90, 90]).every((x) => x === 0) && E.seguiaMensal([]).length === 12, 'virada do ano: valor que mudava começa zerado');
  const desp = [{ id: 'a', nome: 'NETFLIX.COM', valores: E.repetirValores(55, 2) }, { id: 'b', nome: 'Academia', valores: E.repetirValores(120, 0), baixas: { '2026-4': 'x' } }];
  ok(E.acharFixo(desp, 'Netflix.com 03/12', 2026, 5).id === 'a' && !E.acharFixo(desp, 'Netflix', 2026, 2), 'repetir: lançamento cumpre o fixo do mês, não antes dele');
  ok(!E.acharFixo(desp, 'academia', 2026, 4) && E.acharFixo(desp, 'academia', 2026, 5).id === 'b', 'repetir: mês já realizado não concilia de novo');
}

// --- contas do mês (fixos e parcelas), variação e janela anterior
{
  const desp = [
    { id: 'a', nome: 'Aluguel', area: 'Moradia', valores: new Array(12).fill(2000), baixas: { '2026-3': 'l1' } },
    { id: 'b', nome: 'TV', area: 'Casa', inst: 'nubank', parcel: { total: 1200, n: 12, ano: 2026, mes: 0 } },
    { id: 'c', nome: 'Curso', area: 'Educação', valores: [0, 0, 0, 0, 300, 0, 0, 0, 0, 0, 0, 0] },
  ];
  const K = E.contasMes({ despesas: desp, ano: 2026, mes: 3 });
  ok(K.itens.length === 2 && K.total === 2100 && K.pago === 2000 && K.falta === 100 && K.itens[0].nome === 'TV' && K.itens[0].parcela.i === 4 && K.itens[0].parcela.n === 12 && K.itens[1].pago, 'contas do mês: fixos e parcelas, pagos por último');
  ok(E.contasMes({ despesas: desp, ano: 2026, mes: 4 }).itens.length === 3 && E.contasMes({ despesas: [], ano: 2026, mes: 0 }).total === 0, 'contas do mês: item só no mês dele e lista vazia');
  ok(Math.abs(E.variacao(110, 100) - 0.1) < 1e-9 && E.variacao(50, 0) === null && Math.abs(E.variacao(-20, -10) + 1) < 1e-9, 'variação: percentual e sem base');
  const j = E.janelaAnterior(7, 9); ok(j.de === 4 && j.ate === 6 && E.janelaAnterior(0, 2) === null && E.janelaAnterior(5, 5).de === 4, 'janela anterior: mesmo tamanho, logo antes, no mesmo ano');
}

// --- assistente local: reconhece a pergunta e responde com as análises
{
  ok(Object.keys(E.IA_FICHAS).every((id) => E.iaIntencao(E.IA_FICHAS[id]) === id), 'assistente: cada ficha é reconhecida como a sua pergunta');
  const casos = [['Oi!', 'oi'], ['quanto ainda posso gastar hoje?', 'orcamento'], ['Onde vai o meu dinheiro? Gastei muito com o quê', 'gastos'], ['qual ação devo comprar?', 'compra'], ['quero comprar um carro de 80 mil', 'compra'], ['Vou investir 5 mil', 'investir'], ['o que eu faço com a sobra?', 'sobra'], ['Estou devendo no cartão', 'divida'],
    ['vou fechar o mês no vermelho?', 'previsao'], ['como foi o mês passado', 'mes_passado'],
    ['Quanto rende a poupança?', 'recomendar'], ['Bati a meta de aporte?', 'meta'], ['quanto posso aportar este mês', 'aporte'], ['Recebi dividendos?', 'proventos'],
    ['Quando vou conseguir me aposentar?', 'objetivos'], ['reserva de emergência', 'reserva'], ['blá blá', 'nao_entendi'], ['OBRIGADO', 'obrigado'], ['tenho alguma notificação?', 'avisos']];
  ok(casos.every(([t, id]) => E.iaIntencao(t) === id), 'assistente: frases livres viram a intenção certa (sem acento, maiúscula ou pontuação)');
  const pl = { year: 2026, settings: { metaAporte: 1000, orcPadrao: 3000 }, rendaCats: E.CATS_RENDA(), rendas: [{ id: 'r', cat: 'fixa', nome: 'Salário', valores: new Array(12).fill(6000) }],
    catsDesp: E.CATS_DESP(), despesas: [{ id: 'd', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: new Array(12).fill(2000) }], orcamento: new Array(12).fill(null),
    ativos: [{ id: 'a', tipo: 'BOLSA DE VALORES', classe: 'Ações BR', ap: [800, ...new Array(11).fill(0)], pr: [40, ...new Array(11).fill(0)] }] };
  const C2 = E.compute(pl, {}); const rec = { investimentos: true, carteira: true };
  const base = { C: C2, mes: 0, dia: 21, areas: { Moradia: 2000 }, disp: E.disponivelAporte({ C: C2, mes: 0 }), avisos: 2, recursos: rec, meses: 1 };
  const o = E.iaResponder('orcamento', base);
  ok(o.chave === 'ia_orc_ok' && o.vars.restante === 1000 && Math.abs(o.vars.porDia - 1000 / 11) < 0.01 && o.vars.mes === 'janeiro', 'assistente: orçamento com o que resta e quanto por dia até o fim do mês');
  ok(E.iaResponder('orcamento', Object.assign({}, base, { C: E.compute(Object.assign({}, pl, { settings: { orcPadrao: 1500 } }), {}) })).chave === 'ia_orc_passou', 'assistente: orçamento estourado');
  const a = E.iaResponder('aporte', base);
  ok(a.chave === 'ia_disp' && a.vars.valor === 4040 - 800 && a.cta.view === 'inv', 'assistente: disponível para aportar vem de E.disponivelAporte');
  ok(E.iaResponder('meta', base).chave === 'ia_meta_falta' && E.iaResponder('meta', base).vars.falta === 200, 'assistente: falta para a meta de aporte do mês');
  ok(E.iaResponder('gastos', base).vars.area === 'Moradia' && E.iaResponder('gastos', base).vars.pctArea === 1, 'assistente: maior área de gasto do mês');
  const semPlano = E.iaResponder('carteira', Object.assign({}, base, { recursos: { investimentos: false, carteira: false } }));
  ok(semPlano.chave === 'ia_plano' && E.iaResponder('oi', Object.assign({}, base, { recursos: {} })).sug.indexOf('aporte') < 0, 'assistente: recurso fora do plano não responde nem aparece nas fichas');
  const K = E.analiseCarteira({ aporte: 1000, itens: [{ nome: 'BOVA11', alvo: 50, valor: 1000 }, { nome: 'IVVB11', alvo: 50, valor: 3000 }] });
  const c = E.iaResponder('carteira', Object.assign({}, base, { cart: K }));
  ok(c.chave === 'ia_cart_sug' && c.vars.ativo === 'BOVA11' && c.vars.valor === 1000, 'assistente: sugestão de aporte segue o alvo da própria carteira (analiseCarteira)');
  ok(E.iaResponder('resumo', Object.assign({}, base, { C: E.compute({ year: 2026 }, {}) })).chave === 'ia_sem_dados', 'assistente: sem dados, convida a importar o extrato');
  const ob = E.iaResponder('objetivos', Object.assign({}, base, { obj: E.analiseObjetivos({ objetivos: [{ nome: 'Casa', valor: 100000, pct: 100, ano: 2030 }], patrimonio: 20000, aporte: 2000, retorno: 0, hoje: { ano: 2026, mes: 0 } }) }));
  ok(ob.chave === 'ia_obj_prazo' && ob.vars.nome === 'Casa' && ob.vars.pct === 0.2, 'assistente: objetivo no prazo, com progresso');
  ok(E.iaValor('posso comprar um celular de R$ 2.500,90?') === 2500.9 && E.iaValor('carro de 80 mil') === 80000 && E.iaValor('10k') === 10000 && E.iaValor('em 2027 quero 3000') === 3000 && E.iaValor('em 10x') === null && E.iaValor('1.200 em 3x') === 1200,
    'assistente: lê o valor citado (R$, mil, k), ignorando ano e parcelas');
  ok(E.iaParcelas('em 10x') === 10 && E.iaParcelas('12 vezes') === 12 && E.iaParcelas('à vista') === null, 'assistente: lê o número de parcelas');
  ok(E.iaProduto('vale a pena investir em CDB?') === 'cdb' && E.iaProduto('Tesouro Selic') === 'tesouro' && E.iaProduto('fundos imobiliários') === 'fii' && E.iaProduto('comprar um carro') === null, 'assistente: reconhece o produto citado');
  const q = (t) => E.iaResponder(E.iaIntencao(t), Object.assign({}, base, { texto: t }));
  ok(q('qual ação devo comprar?').chave === 'ia_produto_disp' && q('qual ação devo comprar?').cta.acao === 'contact' && q('qual ação devo comprar?').vars.produto === 'acoes', 'assistente: ação citada vira explicação e encaminhamento ao assessor, sem indicar qual');
  ok(q('quero investir 1000 em CDB').chave === 'ia_produto_cabe' && q('quero investir 9 mil no tesouro').chave === 'ia_produto_passa', 'assistente: investimento com produto e valor é comparado com o disponível');
  ok(q('vou investir 1.000').chave === 'ia_inv_cabe' && q('vou investir 1.000').vars.restaria === 2240 && q('quero investir 5 mil').chave === 'ia_inv_passa' && q('quero começar a investir').chave === 'ia_inv_geral', 'assistente: investimento citado comparado com o disponível do mês');
  const bO = Object.assign({}, base, { C: E.compute(Object.assign({}, pl, { orcamento: new Array(12).fill(3000) }), {}) }); const qo = (t) => E.iaResponder(E.iaIntencao(t), Object.assign({}, bO, { texto: t }));
  ok(qo('posso comprar um tênis de 500?').chave === 'ia_compra_cabe' && qo('posso comprar um tênis de 500?').vars.restante === 500, 'assistente: compra que cabe no orçamento');
  ok(['Posso gastar 300 hoje?', 'dá pra gastar 150 no jantar?', 'vale a pena pagar 80 num uber?', 'cabe um celular de R$ 2.500 em 10x?', 'consigo pagar 90 no mercado'].every((t) => E.iaIntencao(t) === 'compra')
    && E.iaIntencao('quanto posso gastar por dia se já gastei 300?') !== 'compra' && E.iaIntencao('vale a pena pagar 80 em ações?') !== 'compra' && E.iaIntencao('posso gastar?') === 'orcamento', 'assistente: gasto com valor responde se cabe');
  ok(E.iaResponder('compra', Object.assign({}, bO, { C: E.compute(Object.assign({}, pl, { orcamento: new Array(12).fill(2000) }), {}), texto: 'posso gastar 300?' })).chave === 'ia_compra_acabou' && q('posso gastar 300?').vars.excesso == null, 'assistente: orçamento já usado é dito com todas as letras');
  ok(qo('posso gastar 700 hoje?').chave === 'ia_compra_aperta' && qo('posso gastar 700 hoje?').vars.porDia === 30, 'assistente: gasto que cabe mas aperta os próximos dias');
  ok(qo('posso comprar uma TV de 2.000?').chave === 'ia_compra_sobra' && qo('posso comprar uma TV de 2.000?').vars.excesso === 1000, 'assistente: compra que passa do orçamento mas cabe na sobra');
  ok(qo('quero comprar um carro de 80 mil').chave === 'ia_compra_grande' && qo('quero comprar um carro de 80 mil').vars.meses === 20 && qo('quero comprar um carro de 80 mil').cta.acao === 'objetivos', 'assistente: compra grande vira objetivo, com os meses de sobra');
  ok(qo('comprar um celular de 6000 em 10x').chave === 'ia_compra_parc_ok' && qo('comprar um celular de 6000 em 10x').vars.parcela === 600 && qo('posso comprar algo?').chave === 'ia_compra_sem_valor', 'assistente: compra parcelada e compra sem valor');
  ok(q('Vou fechar o mês no azul?').chave === 'ia_prev_azul' && q('Quanto são meus gastos fixos?').vars.valor === 2000 && q('o que é LCI?').vars.produto === 'lci' && q('o que é isso?').chave === 'ia_produto_qual', 'assistente: previsão do mês, gastos fixos e produtos');
  ok(E.iaResponder('recomendar', base).chave === 'ia_nao_recomendo', 'assistente: não recomenda ativo nem promete rentabilidade');
  ok(E.iaResponder('reserva', base).vars.alvo === 12000, 'assistente: reserva de 6 meses pela média de gastos');
  ok(['resumo', 'gastos', 'aporte', 'dicas', 'avisos', 'patrimonio', 'proventos'].every((id) => { const x = E.iaResponder(id, base); return x.chave && Object.keys(x.vars).every((k) => typeof x.vars[k] !== 'string' || !/R\$/.test(x.vars[k])); }), 'assistente: valores vão como número (a interface formata e mascara)');
}

{ const S = (t) => JSON.stringify(E.iaSimula(t)); const J = (mensal, inicial, meses) => JSON.stringify({ mensal, inicial, meses });
  ok(S('Se eu guardar 500 por mês?') === J(500, null, null) && S('se eu guardar R$ 1.200 por mês por 5 anos quanto vou ter?') === J(1200, null, 60) && S('e se eu poupar 300?') === J(300, null, null) && S('quero guardar 2 mil todo mês em dez anos') === J(2000, null, 120), 'simulador: valor por mês e prazo lidos da pergunta');
  ok(S('se eu investir 10 mil hoje, quanto terei em 2 anos?') === J(null, 10000, 24) && S('se eu investir 1000 e mais 200 por mês em 18 meses') === J(200, 1000, 18) && S('quanto consigo juntar em 3 anos?') === J(null, null, 36), 'simulador: valor de uma vez, os dois juntos e só o prazo');
  ok(['Quanto posso investir?', 'vou investir 1.000', 'quero investir 5 mil', 'guardei 300 por mês', 'se eu investir 500 em ações', 'Quanto preciso investir para receber R$ 200 de proventos por mês?', 'posso gastar 300 hoje?', 'Se eu aportar mais 10%, Japão sai quando?', 'quanto gastei nos últimos 3 meses?'].every((t) => E.iaSimula(t) === null), 'simulador: não toma as outras perguntas');
  ok(E.iaIntencao('Se eu guardar 500 por mês?') === 'simular' && E.iaIntencao('quanto dá para juntar?') === 'simular' && E.iaIntencao('Quanto posso investir?') === 'aporte' && E.iaIntencao('Quanto devo guardar por mês?') === 'guardar', 'simulador: a suposição vira a intenção simular');
  const C = { despesas: new Array(12).fill(2000), metaAporteMes: new Array(12).fill(700) }; const obj = E.analiseObjetivos({ objetivos: [{ id: 'c', nome: 'Casa', valor: 200000, pct: 60, ano: 2030 }, { id: 'v', nome: 'Japão', valor: 30000, pct: 40, ano: 2027 }], patrimonio: 20000, aporte: 1000, retorno: 10, hoje: { ano: 2026, mes: 0 } });
  const d = { C, mes: 3, meses: 4, disp: { disponivel: 1240 }, obj }; const s = (id, texto) => E.simulaDe(id, Object.assign({ texto }, d));
  ok(s('simular', 'se eu guardar 500 por mês').ap === 500 && s('simular', 'se eu guardar 500 por mês').alvo.id === 'v' && s('simular', 'se eu guardar 500 por mês, quando sai a casa?').alvo.id === 'c' && s('aporte', '').ap === 1200, 'simulador: parte do valor dito ou do disponível, com o sonho citado ou o que chega primeiro');
  ok(s('objetivos', '').ini === obj.itens[0].saldo && s('objetivos', '').alvo.id === 'c' && s('reserva', '').alvo.valor === 12000 && s('simular', 'se eu investir 10 mil').ap === 0 && s('simular', 'se eu investir 10 mil').ini === 10000 && s('gastos', '') === null, 'simulador: sonho, reserva de 6 meses, valor de uma vez e respostas sem simulador');
  ok(E.simulaDe('objetivos', { mes: 0 }) === null && E.simulaDe('reserva', { mes: 0 }) === null && E.simulaDe('simular', { mes: 0, texto: '' }).ap === 500 && E.simulaDe('simular', { mes: 0, texto: '' }).alvo === null, 'simulador: sem dados não quebra');
  const A = ['Alimentação', 'Transporte', 'Lazer', 'Pets'], L = ['Uber', 'Padaria do Zé', 'Netflix']; const V = (t) => JSON.stringify(E.iaViva(t, A, L));
  ok(V('dividir 180 por 4') === '{"tipo":"dividir","valor":180,"n":4,"taxa":false}' && V('racha a conta de R$ 230,50 com mais 3 amigos com 10%') === '{"tipo":"dividir","valor":230.5,"n":4,"taxa":true}' && V('dividir a conta de 90 entre cinco pessoas') === '{"tipo":"dividir","valor":90,"n":5,"taxa":false}' && V('dividir 1200 em 10x') === 'null', 'resposta viva: dividir a conta lê valor, pessoas e os 10%');
  ok(V('E se eu cortar 20% de Alimentação?') === '{"tipo":"cortar","area":"Alimentação","pct":20}' && V('Como gasto menos com uber?') === '{"tipo":"cortar","area":"Transporte","pct":10}' && V('o que eu posso cortar?') === '{"tipo":"cortar","area":null,"pct":10}', 'resposta viva: cortar uma parte de uma categoria');
  ok(V('Quanto gastei com pets?') === '{"tipo":"gasto_em","area":"Pets"}' && V('quanto foi de Netflix este ano?') === '{"tipo":"gasto_em","loja":"Netflix"}' && V('quanto gastei no restaurante') === '{"tipo":"gasto_em","area":"Alimentação"}' && V('Quanto posso gastar com lazer?') === 'null' && V('Onde mais gastei?') === 'null', 'resposta viva: quanto foi para uma categoria ou uma loja');
  ok(V('quando chego a 100 mil?') === '{"tipo":"juntar","valor":100000}' && V('em quanto tempo eu junto R$ 50.000?') === '{"tipo":"juntar","valor":50000}' && V('quando vou viajar?') === 'null' && Object.values(E.IA_FICHAS).every((x) => E.iaViva(x, A, L) === null), 'resposta viva: em quanto tempo junta um valor; as fichas seguem como estão');
  ok(E.simulaAnos(null) === 5 && E.simulaAnos(60, 61) === 10 && E.simulaAnos(130) === 20 && E.simulaAnos(400) === 30, 'simulador: o gráfico cabe o prazo pedido e o sonho');
  ok(E.iaResponder('simular', { mes: 0, texto: 'se eu guardar 500 por mês' }).vars.valor === 500 && E.iaResponder('simular', { mes: 0, texto: 'se eu investir 10 mil' }).chave === 'ia_simula_ini', 'simulador: responde mesmo sem números anotados'); }
{ const pl = { year: 2026, despesas: [{ id: 'f', area: 'Moradia', valores: new Array(12).fill(1000) }], lancamentos: [{ data: '2026-02-10', area: 'Lazer', valor: 50 }, { data: '2026-05-01', area: 'Lazer', valor: 30 }] };
  const g = E.gastosAreaPeriodo(pl, [], 0, 2); ok(g.Moradia === 3000 && g.Lazer === 50, 'gastos por área num período somam os meses'); }
{ const z = () => new Array(12).fill(0); const Cq = { receita: [5000, 5000, 5000, 5000].concat(new Array(8).fill(0)), despesas: [3000, 3000, 3000, 3000].concat(new Array(8).fill(0)), patrimonio: [10000, 11000, 12000, 20000].concat(new Array(8).fill(20000)) };
  const h = E.saudeFinanceira({ C: Cq, ult: 3, fixosMes: 2000, objetivo: { progresso: 0.4, status: 'atrasado' } }); const it = (id) => h.itens.find((x) => x.id === id);
  ok(Math.abs(it('reserva').valor - 6.67) < 0.01 && it('reserva').sit === 'ok' && Math.abs(it('poupanca').valor - 0.4) < 1e-9 && it('poupanca').sit === 'ok' && Math.abs(it('fixos').valor - 0.4) < 1e-9 && it('fixos').sit === 'ok' && it('sonho').sit === 'atencao' && h.nota === 94 && it('sonho').tira === 6 && it('sonho').ganha === 6, 'saúde financeira: reserva, poupança, contas fixas, sonho e a nota');
  const h2 = E.saudeFinanceira({ C: { receita: z(), despesas: z(), patrimonio: z() }, ult: 3, fixosMes: 0 });
  ok(h2.nota === null && h2.itens.every((x) => x.sit === 'sem'), 'saúde financeira: sem dados, sem nota');
  const h3 = E.saudeFinanceira({ C: { receita: [5000, 5000, 5000, 5000].concat(z().slice(4)), despesas: z(), patrimonio: z() }, ult: 3, fixosMes: 0 });
  ok(h3.nota === null, 'saúde financeira: renda sem nenhum gasto não dá nota (era 100, Base sólida)');
  const h4 = E.saudeFinanceira({ C: { receita: Cq.receita, despesas: Cq.despesas, patrimonio: z() }, ult: 3, fixosMes: 0, objetivo: { status: 'no-prazo' } });
  ok(h4.nota != null && h4.nota < 100 && h4.itens[0].sit === 'baixo', 'saúde financeira: reserva zero nunca dá nota máxima');
  const bom = { C: Cq, ult: 3, fixosMes: 2000, objetivo: { progresso: 0.4, status: 'no-prazo' } }, com = (l) => E.saudeFinanceira({ ...bom, limite: l }), lim = (r) => r.itens.find((x) => x.id === 'limite');
  ok(E.saudeFinanceira(bom).nota === 100 && !lim(E.saudeFinanceira(bom)) && !lim(com(0)), 'saúde financeira: sem limite definido, ele não entra na conta');
  ok(com(3500).nota === 100 && lim(com(3500)).sit === 'ok', 'saúde financeira: dentro do limite, a nota segue cheia');
  ok(com(2800).nota === 96 && lim(com(2800)).sit === 'atencao' && com(2000).nota === 69 && lim(com(2000)).sit === 'baixo' && lim(com(2000)).valor === 1.5 && lim(com(2000)).ganha === 31, 'saúde financeira: um ponto grave segura a nota em 69 (era 85, Base sólida)');
  ok(h4.nota <= 59 && !h4.itens.find((x) => x.id === 'fixos').tira && h4.itens.find((x) => x.id === 'fixos').sit === 'sem', 'saúde financeira: reserva grave segura em 59, e sem conta fixa anotada ela não dá ponto');
  const m = E.saudeFinanceira({ ...bom, C: { ...Cq, despesas: [4500, 4500, 4500, 4500].concat(new Array(8).fill(0)) }, limite: 2000 });
  ok(m.nota <= 49 && m.itens.find((x) => x.id === 'poupanca').sit === 'baixo' && m.itens.every((x) => x.ganha >= 0), 'saúde financeira: dois pontos graves seguram em 49'); }

// os scripts da interface dividem o escopo global: um nome de topo repetido entre arquivos derruba o arquivo inteiro no navegador
{ const fs = require('fs'); const path = require('path'); const dir = path.join(__dirname, '..', 'src'); const dono = {}; const rep = [];
  fs.readdirSync(dir, { recursive: true }).map((f) => f.split(path.sep).join('/')).filter((f) => f.endsWith('.js') && !/(engine|ingest|voz-worker)\.js$/.test(f)).forEach((f) => {
    const re = /^(?:const|let|var|function|async function|class)\s+([A-Za-z_$][\w$]*)/gm; const txt = fs.readFileSync(path.join(dir, f), 'utf8'); let m;
    while ((m = re.exec(txt))) { const n = m[1]; if (dono[n] && dono[n] !== f) rep.push(`${n} (${dono[n]} e ${f})`); else dono[n] = f; } });
  ok(!rep.length, 'nomes de topo únicos entre os scripts da interface' + (rep.length ? ': ' + rep.join(', ') : '')); }

// --- calculadora de juros compostos (App: E se eu investir mais?)
{ const J = E.jurosCompostos({ inicial: 1000, aporte: 100, taxa: 0, meses: 12, metas: [{ nome: 'a', valor: 2000 }, { nome: 'b', valor: 0 }] });
  ok(J.final === 2200 && J.aportado === 2200 && J.juros === 0 && J.serie.length === 12, 'juros compostos: sem taxa, só soma os aportes');
  ok(J.metas.length === 1 && J.metas[0].meses === 10, 'juros compostos: meta de 2.000 chega no 10º mês');
  const K = E.jurosCompostos({ inicial: 1000, aporte: 0, taxa: 12, meses: 12 });
  ok(Math.abs(K.final - 1120) < 0.01 && Math.abs(K.juros - 120) < 0.01, 'juros compostos: 12% ao ano em 12 meses');
  const L = E.jurosCompostos({ inicial: 0, aporte: 0, taxa: 10, meses: 0, metas: [{ valor: 100 }] });
  ok(L.serie.length === 1 && L.metas[0].meses === null, 'juros compostos: prazo mínimo de 1 mês e meta impossível sem dinheiro');
}
// --- sequência de meses investindo (App: widget Sequência)
{ const Q = E.sequenciaMeses([100, 0, 50, 80, 90, 0], 5);
  ok(Q.atual === 3 && Q.maior === 3 && !Q.contaHoje, 'sequência: o mês atual sem aporte não quebra; conta os 3 anteriores');
  const R = E.sequenciaMeses([100, 200, 0, 50, 60], 4);
  ok(R.atual === 2 && R.maior === 2 && R.contaHoje, 'sequência: o mês atual com aporte já conta');
  const T = E.sequenciaMeses([10, 20, 30, 0, 0, 5], 4);
  ok(T.atual === 0 && T.maior === 3, 'sequência: dois meses sem aporte zeram, mas a maior fica guardada');
}
// --- entrada só para gastos (vale-refeição): o saldo parado no cartão não vira sobra para investir
{ const v = (j) => { const a = new Array(12).fill(0); Object.keys(j).forEach((k) => { a[k] = j[k]; }); return a; };
  const pl = E.migratePlan({ v: 2, year: 2026, settings: {}, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(), orcamento: [], ativos: [], despesas: [],
    rendas: [{ id: 's', cat: 'fixa', nome: 'Salário', valores: v({ 0: 5000, 1: 5000, 2: 5000 }) }, { id: 'vr', cat: 'fixa', nome: 'Vale-refeição', soGasto: true, inst: 'ifood', valores: v({ 0: 800, 1: 800, 2: 800 }) }],
    lancamentos: [{ id: 'a', data: '2026-01-10', desc: 'Almoço', valor: 500, cat: 'variavel', area: 'Alimentação', inst: 'ifood' }, { id: 'b', data: '2026-01-11', desc: 'Mercado', valor: 1000, cat: 'variavel', area: 'Alimentação', inst: 'itau' },
      { id: 'c', data: '2026-02-10', desc: 'Almoço', valor: 1000, cat: 'variavel', area: 'Alimentação', inst: 'ifood' }] }, id);
  const CB = E.compute(pl, {});
  ok(pl.rendas[1].soGasto === true && pl.rendas[1].inst === 'ifood', 'benefício: o plano guarda que a entrada é só para gastos e o cartão dela');
  ok(Math.abs(CB.investAlocado[0] - 4000) < 0.01 && Math.abs(CB.beneficio[0] - 300) < 0.01, 'benefício: os R$ 300 que sobram no vale não entram na sobra para investir');
  ok(Math.abs(CB.investAlocado[1] - 5000) < 0.01 && Math.abs(CB.beneficio[1] - 100) < 0.01, 'benefício: gastar o saldo do mês anterior no vale libera a sobra do salário');
  ok(Math.abs(CB.investAlocado[2] - 5000) < 0.01 && Math.abs(CB.beneficio[2] - 900) < 0.01, 'benefício: mês sem gasto no vale guarda o saldo inteiro');
  ok(Math.abs(CB.receita[0] - 5800) < 0.01, 'benefício: a entrada continua contando como renda');
}
// --- funcionalidades novas do SaaS reinventado
{
  const pl = { v: 2, year: 2026, settings: { orcPadrao: 4000 }, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(),
    rendas: [{ id: 'r', cat: 'fixa', nome: 'Salário', valores: new Array(12).fill(6000) }],
    despesas: [{ id: 'd', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: new Array(12).fill(2000) }],
    lancamentos: [{ id: 'a', data: '2026-10-05', desc: 'Mercado', valor: 600, cat: 'variavel', area: 'Alimentação' },
      { id: 'b', data: '2026-10-08', desc: 'Restaurante', valor: 400, cat: 'variavel', area: 'Lazer' },
      { id: 'n1', data: '2026-07-03', desc: 'NETFLIX.COM', valor: 39.9, area: 'Lazer' }, { id: 'n2', data: '2026-08-03', desc: 'Netflix.com', valor: 39.9, area: 'Lazer' },
      { id: 'n3', data: '2026-09-03', desc: 'NETFLIX COM', valor: 39.9, area: 'Lazer' }, { id: 'u1', data: '2026-08-10', desc: 'Uber', valor: 20, area: 'Transporte' }],
    ativos: [] };
  const CN = E.compute(pl, {}); const hoje = { ano: 2026, mes: 9, dia: 10 };
  const ps = E.previsaoMes({ C: CN, plan: pl, hoje });
  ok(ps.diasMes === 31 && Math.abs(ps.mes.gastosFim - 5100) < 0.01 && Math.abs(ps.mes.saldoFim - 900) < 0.01, 'previsaoMes: ritmo do mês projeta os gastos do dia até o fim');
  ok(Math.abs(ps.ano.saldoFim - (900 + 2 * 4000)) < 0.01, 'previsaoMes: fim do ano soma a sobra prevista dos meses seguintes');
  const gd = E.livreHoje({ C: CN, hoje });
  ok(gd.base === 'orcamento' && Math.abs(gd.restante - 1000) < 0.01 && gd.diasRestantes === 22 && Math.abs(gd.porDia - 45.45) < 0.01, 'livreHoje: o que resta do orçamento dividido pelos dias que faltam');
  const po = (v, r, d) => E.possoGastar(v, { restante: r, diasRestantes: d });
  ok(po(200, 1068, 14).nivel === 'folga' && po(200, 1068, 14).custa === 3 && po(200, 1006, 14).fica === 62, 'possoGastar: o jantar custa 3 dos 14 dias e ficam 62 por dia a partir de amanhã');
  ok(po(40, 1000, 10).nivel === 'hoje' && po(500, 1000, 10).nivel === 'cabe' && po(900, 1000, 10).nivel === 'aperta' && po(1000, 1000, 10).fica === 0 && po(30, 100, 1).fica === 70, 'possoGastar: cabe hoje, cabe no mês e aperta');
  ok(po(1200, 1000, 10).nivel === 'nao' && po(1200, 1000, 10).passa === 200 && po(50, -80, 10).nivel === 'nao' && po(50, -80, 10).passa === 50 && po(0, 10, 5) === null, 'possoGastar: o que passa do mês, também com o mês já estourado');
  { const c = (x) => JSON.parse(JSON.stringify(x)), o = { lancamentos: [{ id: 'a', v: 1 }, { id: 'b', v: 2 }, { id: 'c', v: 3 }], despesas: [{ id: 'i', baixas: { '2027-0': 'b' }, valores: [5, 5] }], limites: { Lazer: 300 }, orc: [1, null] }, a = c(o);
    o.lancamentos = o.lancamentos.filter((x) => x.id !== 'b'); delete o.despesas[0].baixas['2027-0']; delete o.limites.Lazer; o.orc = [null, null]; const d = c(o); o.lancamentos.push({ id: 'novo', v: 9 }); o.lancamentos[0].v = 7; o.limites.Casa = 50; E.desfaz(o, a, d);
    ok(o.lancamentos.map((x) => x.id + x.v).join() === 'a7,b2,c3,novo9' && o.despesas[0].baixas['2027-0'] === 'b' && JSON.stringify(o.limites) === '{"Casa":50,"Lazer":300}' && o.orc[0] === 1, 'desfaz: volta o apagado no lugar e mantém o que mudou depois');
    const u = { l: [{ id: 'x' }] }, a2 = c(u); u.l = []; E.desfaz(u, a2, { l: [] }); ok(u.l.length === 1 && E.desfaz({ n: 2 }, { n: 1, k: 3 }, { n: 1 }).k === 3, 'desfaz: lista que ficou vazia e campo que sumiu'); }
  { const q = (t) => { const x = E.iaCoisa(t); return x && `${x.art}|${x.nome}`; };
    ok(q('Posso comprar um tênis de R$ 899?') === 'o|tênis' && q('Posso comprar uma geladeira nova por 3.500 reais?') === 'a|geladeira nova' && q('posso gastar 200 no jantar de hoje?') === 'o|jantar' && q('posso gastar 150 reais numa bolsa') === 'a|bolsa' && q('posso comprar fones 450') === '|fones' && q('posso levar os ingressos por 600?') === '|ingressos', 'iaCoisa: o nome do que a pessoa quer comprar');
    ok(q('posso gastar R$ 300?') === null && q('Posso gastar 80 hoje?') === null && q('quanto posso gastar no mês?') === null, 'iaCoisa: sem nome, nada inventado');
    const d = (o) => { const x = E.divideEntrada(o); return [x.contas, x.sonhos, x.livre].join(); };
    ok(d({ v: 6500, contas: 3250, meta: 1700 }) === '3250,1700,1550' && d({ v: 1000, contas: 3250, meta: 1700, folga: 3000 }) === '250,750,0' && d({ v: 1000, contas: 200, meta: 500, folga: 400 }) === '0,300,700' && d({ v: 0 }) === '0,0,0', 'divideEntrada: contas, depois a meta, e o resto é livre');
    const T = (o) => E.tempoMes(Object.assign({ dia: 10, diasMes: 31, porDia: [50, 0, 50, 50, 0, 100, 50, 0, 100, 100] }, o)), nu = T({ restante: 500 }), so = T({ restante: 1200 }); // ritmo de 50 por dia
    ok(nu.tipo === 'nuvem' && nu.ate === 20 && nu.cabe === 23.81 && nu.segura === 26.19 && so.tipo === 'sol' && so.ate === 31 && so.sobra === 150 && T({ restante: 0 }).tipo === 'chuva' && T({ dia: 4 }) === null && T({ restante: 500, porDia: [300, 0, 200] }) === null, 'tempoMes: até que dia o limite dura, e nada sem uma semana de dados');
    const ag = new Date(2027, 0, 1, 23, 30), v = E.pensaVolta(ag), L = [{ id: 'x', volta: v }]; ok(new Date(v).getDate() === 2 && new Date(v).getHours() === 9 && !E.pensaVez(L, ag) && E.pensaVez(L, new Date(2027, 0, 2, 9, 1)).id === 'x' && !E.pensaVez(L, new Date(2027, 0, 12)) && !E.pensaVez([{ id: 'x', volta: v, n: 3 }], new Date(2027, 0, 2, 10)), 'pensaVez: volta às 9h do dia seguinte e some em 7 dias ou depois de três vezes');
    ok(E.converteMoeda({ pensa: [{ valor: 100 }] }, .2).pensa[0].valor === 20, 'pensar até amanhã: o valor acompanha a troca de moeda'); }
  { const C = (d) => ({ orcamento: Array(12).fill(3100), despesas: Array(12).fill(d), receita: [], metaAporteMes: [] }), H = (d, dia, L, K) => E.hojeCabe(C(d), { ano: 2027, mes: 0, dia }, `2027-01-${String(dia).padStart(2, '0')}`, L, K);
    const a = H(0, 1), b = H(40, 1, [{ id: 'x', data: '2027-01-01', valor: 40, desc: 'Bar' }]), c = H(40, 2), d = H(40, 2, [], [{ id: 'k', data: '2027-01-02', valor: 110, loja: 'Loja' }]);
    ok(a.dia === 100 && a.resta === 100 && a.k === 1 && a.amanha === 103.33, 'hojeCabe: o limite em partes iguais, e economizar hoje aumenta amanhã');
    ok(b.dia === 100 && b.resta === 60 && b.k === 0.6 && b.amanha === 102 && c.dia === 102 && c.k === 1 && c.dia > c.normal, 'hojeCabe: o gasto baixa o dia de hoje, e o dia seguinte começa cheio com a parte nova');
    ok(d.resta === -8 && d.k === 0 && d.itens[0].nome === 'Loja' && !d.passouMes, 'hojeCabe: compra ainda não confirmada já conta, e passar do dia não é passar do mês');
    ok(H(3200, 31).passouMes && H(3200, 31).amanha === null && H(60, 1, [{ id: 'f', data: '2027-01-01', valor: 60, itemId: 'i' }]).gasto === 0 && E.hojeCabe({ orcamento: [], despesas: [0], receita: [0], metaAporteMes: [] }, { ano: 2027, mes: 0, dia: 1 }, '2027-01-01') === null, 'hojeCabe: mês estourado, conta fixa fora do dia e sem limite, nada'); }
  const gd2 = E.livreHoje({ C: Object.assign({}, CN, { despesas: CN.despesas.map(() => 5000) }), hoje });
  ok(gd2.porDia === 0 && gd2.restante < 0, 'livreHoje: orçamento estourado dá zero por dia');
  { const z12 = () => Array(12).fill(0); const CV = { receita: [3000, 9000, 0, 6000, 1000, 0, 0, 0, 0, 0, 0, 0], despesas: z12(), orcamento: z12(), metaAporteMes: z12() };
    ok(E.rendaMedia(CV, 4) === 6000 && E.rendaMedia(CV, 0) === 3000 && E.rendaMedia({ receita: z12() }, 3) === 0, 'rendaMedia: média dos meses anteriores com renda (pula meses vazios)');
    const lv = E.livreHoje({ C: CV, varia: true, hoje: { ano: 2026, mes: 4, dia: 1 } }); const lf = E.livreHoje({ C: CV, hoje: { ano: 2026, mes: 4, dia: 1 } });
    ok(lv.limite === 6000 && lv.rendaBase === 6000 && lf.limite === 1000, 'livreHoje: com renda que varia, a base é a média, não o mês fraco');
    const CR = { despesas: [2000, 2000, 2000, 0, 0, 0, 0, 0, 0, 0, 0, 0], despCat: { fixa: z12() } };
    ok(E.metaReserva({ C: CR, patrimonio: 0, hoje: { mes: 2 } }).meta === 12000 && E.metaReserva({ C: CR, varia: true, patrimonio: 0, hoje: { mes: 2 } }).meta === 24000, 'metaReserva: renda que varia pede 12 meses de reserva'); }
  const rc = E.detectarRecorrentes({ lancamentos: pl.lancamentos, ano: 2026 });
  ok(rc.length === 1 && rc[0].meses === 3 && rc[0].assinatura && Math.abs(rc[0].valor - 39.9) < 0.01 && !rc[0].jaFixo, 'detectarRecorrentes: assinatura em 3 meses');
  ok(E.detectarRecorrentes({ lancamentos: pl.lancamentos, ano: 2026, despesas: [{ nome: 'Netflix', valores: [] }] })[0].jaFixo, 'detectarRecorrentes: marca o que já é gasto fixo');
  const pm = E.planoDoMes({ C: CN, mes: 9, contas: E.contasMes({ ano: 2026, mes: 9, despesas: pl.despesas }), objetivos: { itens: [{ id: 'o', nome: 'Casa', status: 'atrasado', extra: 300 }] } });
  ok(pm.length === 3 && pm[0].id === 'contas' && pm.some((a) => a.id === 'objetivo' && a.valor === 300), 'planoDoMes: até 3 ações priorizadas');
  const pmD = E.planoDoMes({ C: Object.assign({}, CN, { investAlocado: CN.investAlocado.map(() => -500), despesas: CN.despesas.map(() => 6500) }), mes: 9 });
  ok(pmD[0].id === 'deficit' && pmD[0].valor === 500, 'planoDoMes: déficit vem primeiro');
  const rx = E.raioXMes({ C: CN, plan: pl, mes: 9 });
  ok(Math.abs(rx.gastos - 3000) < 0.01 && rx.areas[0].area === 'Moradia' && rx.maior.desc === 'Mercado' && rx.lancamentos === 2 && Math.abs(rx.sobra - 3000) < 0.01, 'raioXMes: totais, áreas e maior gasto');
  ok(rx.variacao.gastos != null && rx.variacao.gastos > 0, 'raioXMes: variação contra o mês anterior');
  const et = E.etapasObjetivo({ valor: 10000, saldo: 3000, aporte: 1000, retorno: 0, hoje: { ano: 2026, mes: 9 } });
  ok(et.length === 5 && et[1].atingido && !et[2].atingido && et[2].meses === 2 && et[4].meses === 7 && et[4].previsto.ano === 2027 && et[4].previsto.mes === 4, 'etapasObjetivo: 5 etapas com data prevista');
}
const NV = (() => { const pl = { v: 2, year: 2026, settings: { orcPadrao: 4000, limites: { Lazer: 900 } }, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(),
    rendas: [{ id: 'r', cat: 'fixa', nome: 'Salário', valores: new Array(12).fill(6000) }],
    despesas: [{ id: 'd', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', dia: 10, valores: new Array(12).fill(2000) }],
    lancamentos: [{ id: 'a', data: '2026-10-05', desc: 'Mercado', valor: 600, cat: 'variavel', area: 'Alimentação' }, { id: 'b', data: '2026-10-08', desc: 'Restaurante', valor: 400, cat: 'variavel', area: 'Lazer' }], ativos: [] };
    return { pl, C: E.compute(pl, {}), hoje: { ano: 2026, mes: 9, dia: 10 } }; })();
{ const pa = E.previsaoAno({ C: NV.C, plan: NV.pl, hoje: NV.hoje });
  ok(pa.meses.length === 12 && pa.meses[8].tipo === 'real' && pa.meses[9].tipo === 'agora' && Math.abs(pa.meses[9].sobra - 900) < 0.01 && pa.meses[11].tipo === 'previsto' && Math.abs(pa.total - (9 * 4000 + 900 + 2 * 4000)) < 0.01 && pa.piorMes.mes === 9, 'previsaoAno: mês a mês com o mês de hoje previsto e o acumulado'); }
{ const sd = E.saldoDiario({ plan: NV.pl, hoje: NV.hoje });
  ok(sd.dias.length === 31 && sd.dias[4].saldo === 5400 && sd.dias[9].saldo === 3000 && sd.dias[10].previsto && Math.abs(sd.fim - 900) < 0.01 && sd.menor.dia === 1, 'saldoDiario: entradas, contas no dia, gastos com data e ritmo até o fim do mês'); }
{ const fh = E.faixaHistorica({ serie: [100, 300, 0, 200, 400], atual: 350 });
  ok(fh.min === 100 && fh.max === 400 && fh.mediana === 250 && fh.faixa === 'alto' && Math.abs(fh.pos - 0.8333) < 0.001 && E.faixaHistorica({ serie: [1, 2], atual: 1 }) === null && E.faixaHistorica({ serie: [1, 2, 3], atual: 9 }).faixa === 'acima', 'faixaHistorica: mínimo, mediana, máximo e onde o mês cai'); }
{ const mr = E.metaReserva({ C: NV.C, patrimonio: 6000, hoje: NV.hoje });
  ok(mr.gastoMedio === 2000 && mr.meta === 12000 && mr.cobertos === 3 && mr.falta === 6000 && mr.pct === 0.5 && mr.objetivo.modo === 'marco', 'metaReserva: 6 meses do gasto fixo médio e meses cobertos'); }
{ const rodarN = (pl) => E.notificacoes({ C: E.compute(pl, {}), plan: pl, hoje: { ano: 2026, mes: 9, dia: 10 }, recursos: {} });
  const nl = rodarN(NV.pl).find((n) => n.chave === 'n_lim_ritmo');
  ok(nl && nl.id === 'limprev:2026-10:lazer' && nl.vars.dia === 23 && nl.vars.limite === 900, 'notificações: limite da área passa antes do fim do mês, com o dia provável');
  const pv = JSON.parse(JSON.stringify(NV.pl)); pv.rendas[0].valores = new Array(12).fill(3000); pv.settings.limites = {}; pv.settings.orcPadrao = 0;
  const np = rodarN(pv).find((n) => n.chave === 'n_prev_negativo');
  ok(np && np.id === 'prev:2026-10:negativo' && Math.abs(np.vars.valor - 2100) < 0.01, 'notificações: no ritmo de hoje o mês fecha no vermelho'); }
{ const ri = E.iaResponder(E.iaIntencao('Quanto posso gastar hoje?'), { C: NV.C, mes: 9, dia: 10, ano: 2026, recursos: {} });
  ok(ri.chave === 'ia_livre_hoje' && Math.abs(ri.vars.porDia - 45.45) < 0.01 && ri.vars.dias === 22, 'assistente: posso_gastar responde com o livre de hoje'); }
  { const h = { ano: 2026, mes: 9, dia: 10 }, x = (v) => { const H = E.hojeCabe(NV.C, h, '2026-10-10', [{ id: 'a', data: '2026-10-10', valor: v, desc: 'Bar' }]); return [H, E.iaResponder('posso_gastar', Object.assign({ C: NV.C, recursos: {}, cabeHoje: H }, h))]; }, [a, r] = x(1), [b, q] = x(5000); ok(a && r.vars.porDia === a.resta && q.chave === 'ia_livre_passou' && q.vars.valor === -b.resta, 'assistente: o valor de hoje é o mesmo do tanque'); }
{ const lc = E.livreHoje({ C: NV.C, hoje: NV.hoje, contas: E.contasMes({ ano: 2026, mes: 9, despesas: NV.pl.despesas }) });
  ok(lc.contasAPagar === 2000 && Math.abs(lc.restante - 1000) < 0.01, 'livreHoje: contas não pagas já reservadas no restante');
  const sp = [0, 4, 8].map((mm, i) => ({ id: 's' + i, data: `2026-0${mm + 1}-03`, desc: 'Seguro', valor: 100 }));
  ok(E.detectarRecorrentes({ lancamentos: sp, ano: 2026 }).length === 0, 'detectarRecorrentes: 3 meses sem intervalo de cerca de 30 dias não é recorrente');
  const ea = E.etapasObjetivo({ valor: 10000, saldo: 3000, aporte: 1000, retorno: 0, hoje: { ano: 2026, mes: 9 }, prazo: 14 });
  ok(ea[4].esperado === 14 && ea[4].atraso === -7 && ea[2].atraso === -2 && ea[0].atraso === null, 'etapasObjetivo: adiantado ou atrasado em meses contra o prazo'); }
{ const T0 = E.trilhaComeco({}, {});
  ok(T0.feitas === 0 && T0.total === 5 && T0.proxima.id === 'gasto' && !T0.completa, 'trilhaComeco: conta vazia começa pela primeira missão');
  const pl = { 2026: { lancamentos: [{ valor: 45, origem: 'manual' }, { valor: 20, origem: 'csv' }], rendas: [{ valores: [3000] }], despesas: [] } };
  const T1 = E.trilhaComeco(pl, { objetivos: [{ id: 'o1' }] });
  ok(T1.feitas === 4 && T1.proxima.id === 'captura', 'trilhaComeco: gasto, renda, sonho e extrato vêm dos dados; falta a captura');
  ok(E.trilhaComeco(pl, { objetivos: [{}], capturados: [{ id: 'c' }] }).completa, 'trilhaComeco: com a captura, completa');
  ok(E.trilhaComeco({ 2026: { lancamentos: [], rendas: [{ valores: [0, 0] }], despesas: [{ valores: [0, 80] }] } }, {}).itens[0].feito, 'trilhaComeco: conta fixa também conta como primeiro gasto');
  { const O = E.trilhaComeco(pl, {}, 'organizacao'), I = E.trilhaComeco({ 2026: { ativos: [{}], settings: { metaAporte: 500, orcPadrao: 3000 } } }, {}, 'investidor'), A = E.trilhaComeco({}, { perfilInvestidor: { resultado: 'moderado' }, guiaNathan: 'x' }, 'completo');
    ok(O.itens.map((i) => i.id).join() === 'renda,fixos,limite,gasto,captura,sonho' && O.feitas === 2 && O.proxima.id === 'fixos', 'trilhaComeco: Organizador tem o caminho dele e reconhece renda e gasto');
    ok(I.itens.filter((i) => i.feito).map((i) => i.id).join() === 'invest,meta', 'trilhaComeco: Investidor reconhece a carteira e a meta'); ok(A.proxima.id === 'renda' && A.feitas === 2 && E.trilhaComeco({}, {}, 'gratis').total === 5, 'trilhaComeco: Assessoria começa pelo consultor; sem plano, os passos de sempre'); }
  ok(E.diasDeConta('2026-12-01T00:00:00Z', Date.parse('2026-12-15T12:00:00Z')) === 14 && E.diasDeConta(null) === 9999, 'diasDeConta: dias desde a criação; sem data, conta antiga'); }
  { const L = [900, 1000, 1100, 800, 700, 750, 800].map((v, i) => ({ data: `2026-0${i + 1}-05`, valor: v, origem: i % 2 ? 'pluggy' : 'manual' })).concat({ data: '2026-12-01', valor: 5 }), B = E.balanco({ 2026: { lancamentos: L, ativos: [{ ap: [100, 0, 0, 0, 0, 0, 0, 0, 0, 900], pr: [1, 2] }] } }, { ano: 2026, mes: 7 });
    ok(B.gastos === 7 && B.auto === 3 && B.meses === 7 && B.investido === 100 && B.proventos === 3 && B.economia === 250, 'balanco: conta só até hoje e compara os 3 últimos meses fechados com os 3 primeiros'); ok(E.balanco({ 2026: { lancamentos: L.slice(0, 5) } }, { ano: 2026, mes: 7 }).economia === 0 && E.balanco(null, { ano: 2026, mes: 7 }).meses === 0, 'balanco: pouca história não vira economia'); }
  { const m = (id, u, de, d, texto) => ({ id, user_id: u, de, texto, criado_em: `2026-12-${d}T10:00:00Z` }), L = E.semResposta([m(5, 'b', 'cliente', '23', 'oi de novo'), m(1, 'a', 'cliente', '10', 'oi'), m(2, 'a', 'assessor', '11', 'olá'), m(3, 'b', 'cliente', '20', 'oi'), m(4, 'c', 'cliente', '18', 'e aí?')]);
    ok(L.map((x) => x.id).join() === 'c,b' && L[1].n === 2 && L[1].texto === 'oi de novo' && L[1].desde.includes('-20T') && L[1].msg === 5 && E.semResposta(null).length === 0, 'semResposta: só quem espera, o mais antigo primeiro, com a última mensagem'); }
  { const h = Date.parse('2027-01-31T12:00:00Z'), f = (x) => E.horaDeFeedback(Object.assign({ dias: 30 }, x), h);
    ok(f({}) && !f({ dias: 3 }) && !f({ deu: true }) && !f({ ultima: '2027-01-20T00:00:00Z', vezes: 1 }) && f({ ultima: '2027-01-10T00:00:00Z', vezes: 1 }) && !f({ ultima: '2027-01-10T00:00:00Z', vezes: 2 }) && f({ ultima: '2026-11-20T00:00:00Z', vezes: 3 }) && !f({ ultima: '2026-01-01T00:00:00Z', vezes: 4 }), 'horaDeFeedback: só para quem não deu nota, com intervalos que crescem e no máximo 4 vezes'); }
  { const h = Date.parse('2026-12-25T12:00:00Z'), b = { dias: 20, usos: 30, sobra: 10, aviso: false }, f = (x) => E.horaDeAvaliar(Object.assign({}, b, x), h);
    ok(f({}) && !f({ dias: 3 }) && !f({ usos: 5 }) && !f({ sobra: -1 }) && !f({ aviso: true }) && !f({ vezes: 3 }) && !f({ ultima: '2026-11-25T00:00:00Z' }) && f({ ultima: '2026-06-01T00:00:00Z', vezes: 1 }), 'horaDeAvaliar: só em momento bom, com intervalo e no máximo 3 vezes'); }
{ const tx = E.taxaDoAtivo;
  ok(tx('CDB Banco Inter · 110% CDI · dez/2027').p === 1.1 && tx('Tesouro Selic 2029').tipo === 'cdi' && tx('Tesouro IPCA+ 2035', 'IPCA + 6,5%').x === 0.065 && tx('LCI pré 12% a.a.').x === 0.12 && tx('CDB CDI + 1,5%').tipo === 'cdi+' && tx('ITSA4', '', 'Ação') === null, 'taxaDoAtivo: lê CDI, Selic, IPCA+, pré e CDI+ do nome ou do Open Finance');
  const hoje = Date.parse('2026-12-15T12:00:00Z');
  const V = E.valorMercado({ cdi: 0.12, ipca: 0.05, hoje, itens: [
    { k: 'a', nome: 'CDB 100% CDI', custo: 1000, aportes: [{ ym: '2025-12', v: 1000 }] },
    { k: 'b', nome: 'ITSA4', tipo: 'Ação', custo: 1000, qtd: 100, cotacao: 11, aportes: [{ ym: '2025-12', v: 1000 }] },
    { k: 'c', nome: 'Fundo X', custo: 500, hoje: 480, aportes: [{ ym: '2026-06', v: 500 }] },
    { k: 'd', nome: 'Cripto', custo: 300, aportes: [{ ym: '2026-01', v: 300 }] }] });
  ok(V.itens[0].fonte === 'taxa' && Math.abs(V.itens[0].mercado - 1120) < 0.01, 'valorMercado: renda fixa rende pela taxa (100% do CDI em 12 meses = +12%)');
  ok(V.itens[1].fonte === 'cotacao' && V.itens[1].mercado === 1100 && V.itens[2].fonte === 'hoje' && V.itens[2].mercado === 480 && V.itens[3].fonte === 'custo' && V.itens[3].mercado === 300, 'valorMercado: cotação × quantidade, valor de hoje digitado e, sem dado, o custo');
  ok(V.custo === 2800 && V.mercado === 3000 && Math.abs(V.cobertura - 2500 / 2800) < 1e-9, 'valorMercado: totais a custo e a mercado, e quanto da carteira tem valor de mercado');
  ok(V.pctDoCdi != null && V.pctDoCdi > 0.7 && V.pctDoCdi < 0.8, 'valorMercado: rendimento comparado ao CDI nas mesmas datas (só o que tem valor de mercado)');
  { const F = E.valorMercado({ hoje, itens: [{ k: 'f', nome: 'MXRF11', tipo: 'FII', custo: 1000, qtd: 100, cotacao: 9 }] }).itens[0];
    ok(F.precoMedio === 10 && Math.abs(F.varPreco + 0.1) < 1e-9 && F.ganho === -100 && F.origem === 'vivo', 'valorMercado: FII em queda mostra variação e ganho negativos'); }
  ok(V.itens[1].precoMedio === 10 && Math.abs(V.itens[1].varPreco - 0.1) < 1e-9 && V.itens[1].origem === 'vivo' && V.itens[2].origem === 'inserido' && V.itens[3].origem === 'custo', 'valorMercado: preço médio, variação contra a cotação e origem (ao vivo, inserido ou custo)');
  ok(E.valorMercado({ itens: [{ k: 'x', nome: 'ITSA4', custo: 100 }] }).pctDoCdi === null, 'valorMercado: sem CDI ou sem valor de mercado, não inventa comparação'); }
{ // família: filtro por pessoa e acerto
  const P = { v: 2, year: 2026, settings: { metaAporte: 100, patrimonioInicial: 5000 }, rendaCats: E.CATS_RENDA(), catsDesp: E.CATS_DESP(), orcamento: new Array(12).fill(null),
    rendas: [{ id: 'r1', cat: 'fixa', nome: 'Sal A', valores: E.z().map(() => 3000), pessoa: 'a' }, { id: 'r2', cat: 'fixa', nome: 'Sal B', valores: E.z().map(() => 2000), pessoa: 'b' }],
    despesas: [{ id: 'd1', cat: 'fixa', area: 'Moradia', nome: 'Aluguel', valores: E.z().map(() => 1000) }],
    lancamentos: [{ id: 'l1', data: '2026-03-02', valor: 300, cat: 'variavel', area: 'Lazer', nome: 'Jantar', pessoa: 'a', dividido: true }, { id: 'l2', data: '2026-03-05', valor: 100, cat: 'variavel', area: 'Lazer', nome: 'Cinema', pessoa: 'b' }],
    ativos: [{ nome: 'CDB', tipo: 'RENDA FIXA', ap: E.z().map(() => 50), pr: E.z(), pessoa: 'b' }] };
  ok(E.planoDaPessoa(P, null) === P && E.planoDaPessoa(P, '') === P, 'planoDaPessoa: sem filtro devolve o mesmo plano (números iguais)');
  const A = E.planoDaPessoa(P, 'a'); const CA = E.compute(A, {});
  ok(CA.T.rendas === 36000 && CA.T.despesas === 300 && CA.T.aplicado === 0 && P.rendas.length === 2, 'planoDaPessoa: só o que é da pessoa, sem mudar o original');
  ok(A.rendas[0] === P.rendas[0], 'planoDaPessoa: os itens são os mesmos objetos (editar não se perde)');
  const F = E.planoDaPessoa(P, 'familia'); ok(E.compute(F, {}).T.despesas === 12000 && F.rendas.length === 0, 'planoDaPessoa: "familia" mostra só o compartilhado');
  ok(E.planoDaPessoa(P, []) === P && E.compute(E.planoDaPessoa(P, ['a', 'b']), {}).T.rendas === 60000 && E.compute(E.planoDaPessoa(P, ['a', 'familia']), {}).T.despesas === 12300, 'planoDaPessoa: várias pessoas somadas (e lista vazia = tudo)');
  ok(E.compute(E.planoDaPessoa(P, 'a', 'a'), {}).T.despesas === 12300 && E.compute(E.planoDaPessoa(P, 'b', 'a'), {}).T.despesas === 100, 'planoDaPessoa: com dono, o que não tem pessoa é do titular');
  const D2 = E.divisaoFamilia(P, ['a', 'b'], 2, 2, null, 'a'); ok(D2.porPessoa.a === 1300 && D2.compartilhado === 0 && D2.total === 1400, 'divisaoFamilia: com dono, o sem pessoa vai para o titular');
  const D = E.divisaoFamilia(P, ['a', 'b'], 2, 2);
  ok(D.porPessoa.a === 300 && D.porPessoa.b === 100 && D.compartilhado === 1000 && D.acertos.length === 1 && D.acertos[0].de === 'b' && D.acertos[0].para === 'a' && D.acertos[0].valor === 150, 'divisaoFamilia: quem gastou e quem deve a quem nos divididos');
}
{ // onboarding: mapa financeiro
  const M = E.mapaFinanceiro({ patrimonio: 1500, hoje: 600, renda: 6000, valor: 15000, retorno: 8 });
  ok(M.taxa === 0.1 && M.passa === 720000 && M.em(900) > M.em(600) && Math.abs(M.em(600) - E.jurosCompostos({ inicial: 1500, aporte: 600, taxa: 8, meses: 120 }).final) < 0.01, 'mapaFinanceiro: taxa, o que passa pela conta e 10 anos iguais aos juros compostos');
  ok(M.lista.every((v) => v > 600 && v <= 4200) && M.lista.includes(M.sugerido) && M.sugerido >= 900 && M.meses(900) < M.meses(600), 'mapaFinanceiro: opções acima do que guarda hoje, até 70% da renda, e o sonho chega antes');
  const Z = E.mapaFinanceiro({ patrimonio: 0, hoje: 0, renda: 0, retorno: 8 }); ok(Z.taxa === null && Z.meses(500) === null && Z.em(0) === 0 && Z.lista.length > 5, 'mapaFinanceiro: sem renda e sem sonho não inventa taxa nem data');
  const A = E.mapaFinanceiro({ hoje: 5000, renda: 6000, retorno: 8 }); ok(A.lista.length > 5 && A.sugerido > 5000, 'mapaFinanceiro: quem já guarda muito ainda tem para onde ir');
  const H = { ano: 2026, mes: 11 }, p1 = E.planoInicial({ renda: 6000, aporte: 900, patrimonio: 2000, retorno: 8, hoje: H });
  ok(p1.gastar === 5100 && p1.reserva.n === 6 && p1.reserva.valor === 30600 && p1.reserva.meses > 24 && p1.reserva.meses < 33 && p1.reserva.ano * 12 + p1.reserva.mes === 2026 * 12 + 11 + p1.reserva.meses && Math.abs(p1.dez - E.mapaFinanceiro({ patrimonio: 2000, retorno: 8 }).em(900)) < 0.01, 'planoInicial: limite, data da reserva e 10 anos iguais às outras contas');
  ok(E.planoInicial({ renda: 6000, aporte: 200, retorno: 8, hoje: H }).reserva.n === 1 && E.planoInicial({ renda: 6000, aporte: 900, patrimonio: 90000, hoje: H }).reserva.meses === 0, 'planoInicial: reserva menor quando demora demais, e pronta para quem já tem');
  const p2 = E.planoInicial({ renda: 0, aporte: 300, retorno: 8, hoje: H }); ok(p2.gastar === null && p2.reserva === null && p2.dez > 36000, 'planoInicial: sem renda não inventa limite nem reserva');
  ok(E.telefone('55', '11961234567') === '+55 11 96123-4567' && E.telefone('55', '+55 (11) 96123-4567') === '+55 11 96123-4567' && E.telefone('55', '1132345678') === '+55 11 3234-5678' && !E.telefone('55', '961234567') && !E.telefone('55', '11 1111') && E.telefone('351', '912 345 678') === '+351 912345678' && !E.telefone('1', '123'), 'telefone: Brasil com DDD, outros países e números incompletos');
  ok(E.scorePerfil([3, null, 3, 3]).resultado === 'agressivo' && E.scorePerfil([0, null, 0, 0]).resultado === 'conservador' && E.scorePerfil([]).resultado === 'conservador', 'scorePerfil: vale com parte das perguntas');
}
{ // quem chamar (contas sem plano) e a contagem por tela
  const H = new Date('2026-12-24T12:00:00Z'), c = (o, d) => Object.assign({ plano: 'gratis', criadoEm: '2026-12-20T12:00:00Z', dados: d || {} }, o), k = (x) => (E.leadVenda(x, H) || {}).k;
  ok(k(c({}, { onboarded: true, planoSolicitado: 'investidor' })) === 'pediu' && k(c({}, { onboarded: true, teste: { fim: '2026-12-22T12:00:00Z' } })) === 'acabou' && k(c({}, { onboarded: true })) === 'oferta' && k(c({})) === 'parou' && E.leadVenda(c({}), H).dias === 4, 'leadVenda: cada situação de quem não assina');
  ok(k(c({ plano: 'investidor', origem: 'teste', ate: '2026-12-25T12:00:00Z' })) === 'acabando' && !k(c({ plano: 'investidor', origem: 'teste', ate: '2026-12-30T12:00:00Z' })) && !k(c({ plano: 'completo', origem: 'manual' })) && !k(c({ plano: 'investidor', origem: 'mp', ate: '2026-12-25T12:00:00Z' })), 'leadVenda: teste no fim entra; quem paga fica de fora');
  ok(!k(c({}, { onboarded: true, planoSolicitado: 'investidor', exclusao: { em: '2027-01-10' } })), 'leadVenda: quem pediu para excluir a conta nunca é chamado');
  ok(E.foneLink('+55 11 96123-4567') === '5511961234567' && E.foneLink('(11) 96123-4567') === '5511961234567' && E.foneLink('+1 555 123 4567') === '15551234567' && E.foneLink('123') === '' && E.foneLink(null) === '', 'foneLink: com e sem o código do país');
  const F = E.lerFunil(Object.assign(Object.fromEntries(E.FUNIL.map(([x]) => [x, 10])), { inicio: 50, oi: 40, trava: 30, renda: 29, fica: 12, teste: 4 }));
  ok(F.pior === 'fica' && F.base === 40 && F.passos[2].parte === .75 && F.fim.find((x) => x.k === 'teste').parte === .4 && E.lerFunil({}).pior === '' && E.lerFunil({ oi: 3, trava: 1 }).pior === '', 'lerFunil: a tela que mais perde, e silêncio com pouca gente');
  const sql = require('fs').readFileSync(require('path').join(__dirname, '../supabase/migrations/020_funil.sql'), 'utf8'), L = sql.match(/not in \(([^)]+)\)/)[1].match(/[a-z-]+/g);
  ok(JSON.stringify(L) === JSON.stringify(E.FUNIL.map((x) => x[0])), 'funil: o banco e o app contam as mesmas telas');
}
{ // formas dos widgets do computador
  const soma = (L) => Math.round(L.reduce((a, x) => a + x.v, 0) * 100) / 100, R = E.rioDinheiro({ fontes: [{ n: 'Extra', v: 1000 }, { n: 'Salário', v: 9000 }], proventos: 200, areas: [{ n: 'Casa', v: 3000 }, { n: 'Lazer', v: 500 }], gastos: 4000, investido: 2000 });
  ok(soma(R.fontes) === 10200 && soma(R.destinos) === 10200 && R.fontes[0].n === 'Salário' && R.destinos[0].t === 'investido' && R.destinos.find((d) => d.resto).v === 500 && R.destinos[R.destinos.length - 1].v === 4200, 'rioDinheiro: os dois lados somam o mesmo');
  const F = E.rioDinheiro({ fontes: [{ n: 'Salário', v: 3000 }], areas: [{ n: 'Casa', v: 4000 }], gastos: 4000, investido: 500 });
  ok(F.fontes.find((x) => x.t === 'reserva').v === 1500 && soma(F.fontes) === soma(F.destinos) && !F.destinos.some((d) => d.t === 'parado') && E.rioDinheiro({}).total === 0, 'rioDinheiro: o que faltou saiu do que estava guardado; vazio não desenha');
  ok(soma(E.rioDinheiro({ fontes: [{ n: 'S', v: 100 }], areas: [{ n: 'A', v: 80 }, { n: 'B', v: 40 }], gastos: 60 }).destinos.filter((d) => d.t === 'gasto')) === 60, 'rioDinheiro: estorno sem área não faz as áreas passarem do total');
  const B = E.empacotar([90, 70, 40, 38, 30, 24, 12], 4); let bate = 0; B.forEach((a, i) => B.slice(i + 1).forEach((b) => { if (Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 4 - 0.01) bate++; }));
  ok(B.length === 7 && !bate && E.empacotar([]).length === 0, 'empacotar: nenhuma bolha em cima da outra');
  const MC = E.metaCoberta([100, 0, 200, 100], 350); ok(MC.meses.length === 3 && MC.meses.map((x) => x.p).join() === '1,1,0.5' && MC.extra === 0, 'metaCoberta: enche mês a mês, pula mês sem meta');
  ok(E.metaCoberta([100, 100], 250).extra === 0.5 && E.metaCoberta([0, 0], 250).extra === 0 && E.metaCoberta([], 0).meses.length === 0, 'metaCoberta: o que passa vira meses a mais');
  const MO = E.mesesOrdenados([300, 0, 100, 200, 999], 3); ok(MO.meses.map((x) => x.m).join() === '2,3,0' && MO.caro === 2 && MO.barato === 2 && E.mesesOrdenados([1, 0], 1).caro === null, 'mesesOrdenados: ordem, lugar do mês e mês sem gasto');
  const P = E.seContinuar({ inicial: 100000, aporte: 1000, taxa: 10, anos: 10 }); ok(P.anos.length === 10 && Math.abs(P.anos[9].total - P.final) < 0.01 && P.bolso === 220000 && P.vira > 0 && P.vira < 60, 'seContinuar: soma e o mês da virada');
  ok(E.seContinuar({ inicial: 200000, aporte: 1000, taxa: 10, anos: 5 }).vira === 0 && E.seContinuar({ inicial: 0, aporte: 1000, taxa: 0, anos: 5 }).vira === null, 'seContinuar: já virou, ou nunca vira sem rendimento');
  { const M = E.rioDinheiro({ maxF: 3, fontes: [{ n: 'VR', v: 50 }, { n: 'vr ', v: 10 }, { n: 'A', v: 900 }, { n: 'B', v: 20 }, { n: 'C', v: 15 }, { n: 'D', v: 5 }], gastos: 0, investido: 1000 }); ok(M.fontes.length === 3 && M.fontes[1].n === 'VR' && M.fontes[1].v === 60 && M.fontes[2].resto && M.fontes[2].v === 40 && soma(M.fontes) === 1000, 'rioDinheiro: junta nomes iguais e as menores viram uma linha só'); }
  const G = E.proventosPagam({ mes: 184, contas: [{ nome: 'Plano', valor: 610 }, { nome: 'Streaming', valor: 40 }] }); ok(G.pagas === 1 && G.prox.nome === 'Plano' && G.falta === 466 && E.proventosPagam({ mes: 0, contas: [] }).prox === null, 'proventosPagam: enche da menor para a maior');
}
{ const M = E.marcoPatrimonio(30000); ok(M.de === 25000 && M.ate === 50000 && M.pct === 0.2 && M.falta === 20000 && E.marcoPatrimonio(3e6).ate === 4e6 && E.marcoPatrimonio(1e6).de === 1e6 && E.marcoPatrimonio(-5).ate === 1000, 'marcoPatrimonio: o próximo número redondo'); }
{ const P = E.premios({ gastos: 4, seq: 3, patrimonio: 9999 }, {}); ok(!P.bone.ok && P.bone.tem === 4 && P.bone.pct === 0.4 && P.estrelas.ok && P['w-ceu'].ok && !P['c-facetas'].ok && P['c-facetas'].pct === 0.99, 'premios: o que falta e o que já saiu');
  ok(E.premios({}, { coroa: '2026-01' }).coroa.ok && E.premios(null).bone.tem === 0 && !['boina', 'cartola', 'gravata', 'borboleta', 'lua', 'liso', 'pilula', 'fofo'].some((x) => x in E.PREMIOS), 'premios: o ganho não volta atrás, sem dados não quebra e nada do que já existia ficou travado'); }
{ const P = E.premios({ gastos: 60, mesesProv: 2, sonhoPct: 50, limite: 1 }, { 'seta-bandeira': '2026-12-26' }); ok(P['lampada-cordinha'].ok && P['balao-fone'].ok && !P['mais-meia'].ok && P['lampada-mariposa'].tem === 2 && P['coracao-presente'].ok && !P['cadeado-pingente'].ok && P['balao-sino'].ok && P['seta-bandeira'].ok, 'premios: peças das formas, e a já ganha não volta a travar');
  const nomes = require('fs').readFileSync('src/app/seu-cifrao.js', 'utf8'), pecas = [...nomes.matchAll(/^ .*$/gm)].flatMap((l) => [...l[0].matchAll(/\['(\w+)', '(\w+)', '[^']+', '[^']+', '[\w-]+'\]/g)].map((m) => `${m[1]}-${m[2]}`)), skin = require('fs').readFileSync('src/mascote/cifrao-3d.js', 'utf8'), gestos = require('fs').readFileSync('src/mascote/gestos.js', 'utf8') + require('fs').readFileSync('src/mascote/cifrao.js', 'utf8');
  ok(pecas.length === 24 && pecas.every((x) => skin.includes(`'${x}': {`) && require('fs').existsSync(`assets/3d/pecas/${x}.bin`) && require('fs').existsSync(`assets/img/cif/${x}.webp`)), 'formas: toda peça da tela existe na pele, com malha e miniatura');
  ok(Object.keys(E.PREMIOS).filter((x) => /^(lampada|estrela|moeda|coracao|balao|seta|cadeado|mais)-/.test(x)).every((x) => pecas.includes(x)) && ['cupula', 'touca', 'porquinho', 'curativo', 'lapis', 'cachecol', 'chave', 'broto'].every((x) => !Object.keys(E.PREMIOS).some((y) => y.endsWith('-' + x))), 'formas: nenhuma meta promete peça que não existe, e a primeira de cada forma é livre'); }
{ const t = Date.parse('2026-12-23T20:17:00Z'), n = Date.parse('2026-12-24T01:30:00Z'); ok(E.diaCotacao(t, n).hoje && !E.diaCotacao(t, n + 2 * 3600e3).hoje && E.diaCotacao(t, n).dia === '23/12', 'cotação: o dia vira à meia-noite de Brasília'); }
{ // pedido de análise ao consultor
  const v = (o) => Array.from({ length: 12 }, (_, i) => o[i] || 0), S = E.sugestoesPedido, areas = [{ area: 'Lazer', valores: v({ 9: 200, 10: 200, 11: 400 }) }, { area: 'Casa', valores: v({ 9: 1000, 10: 1000, 11: 1050 }) }, { area: 'Viagem', valores: v({ 11: 5000 }) }];
  const L = S({ mes: 11, livre: 4999, aderencia: .62, areas, reserva: { cobertos: 2.04, meses: 6 } }); ok(L.map((x) => x.id).join() === 'livre,plano,area' && L[2].area === 'Lazer' && L[2].pct === 100 && L[1].pct === 62, 'sugestoesPedido: até três, e só área com história que subiu de verdade');
  ok(S({ mes: 11, livre: 40, aderencia: null, areas: [], reserva: { cobertos: 2.04, meses: 6 } })[0].cobertos === 2 && !S({ mes: 0, livre: 0, areas, reserva: { cobertos: 6, meses: 6 } }).length && !S({ mes: 3 }).length, 'sugestoesPedido: sem número que justifique, não sugere nada');
  const t = (d) => `2026-12-${d}T10:00:00Z`, M = [{ id: 1, de: 'cliente', texto: `${E.PEDIDO}R$ 4.999 livres\nOnde ponho?`, criado_em: t(10) }, { id: 2, de: 'assessor', texto: 'Renda fixa.', criado_em: t(11) }, { id: 3, de: 'cliente', texto: 'Obrigado!', criado_em: t(12) }, { id: 4, de: 'cliente', texto: `${E.PEDIDO}Reserva`, criado_em: t(13) }], P = E.pedidos(M);
  ok(P.length === 2 && P[0].id === 4 && !P[0].resposta && P[0].texto === '' && P[1].assunto === 'R$ 4.999 livres' && P[1].texto === 'Onde ponho?' && P[1].resposta.id === 2 && E.lerPedido('Oi') === null && !E.pedidos(null).length, 'pedidos: enviado e respondido saem dos recados');
}
ok(E.comissaoParceiro(54.75, 20) === 10.95 && E.comissaoParceiro(5.49, 20) === 1.1 && E.comissaoParceiro('', 20) === 0 && E.comissaoParceiro(54.75) === 0, 'comissão do parceiro: porcentagem do preço, ao centavo; sem preço ou sem porcentagem, zero');
{ // aparelho de cada sessão
  const a = (u) => { const x = E.aparelhoDe(u); return [x.pc ? 'pc' : 'cel', x.nome, x.onde].join('|'); }, W = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', I = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)';
  ok(a(W) === 'pc|Windows|Chrome' && a(W + ' Edg/131.0') === 'pc|Windows|Edge' && a(I + ' Version/26.0 Mobile/15E148 Safari/604.1') === 'cel|iPhone|Safari' && a(I + ' Mobile/15E148') === 'cel|iPhone|App do Cifrão' && a('Mozilla/5.0 (Linux; Android 14; SM-S918B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36') === 'cel|Celular Android|App do Cifrão' && a('') === 'pc|Aparelho|', 'acessos: reconhece celular, computador, app e navegador');
}
{ // troca de moeda
  const P = () => ({ settings: { metaAporte: 2600, orcPadrao: 5200, limites: { Lazer: 700 } }, orcamento: [null, 100], metasAporte: [null], rendas: [{ id: 'r', valores: [10500.33, 0] }], despesas: [{ id: 'd', valores: [1], parcel: { total: 1800, n: 10, ano: 2026, mes: 3 } }], ativos: [{ id: 'a', ap: [1303.07], pr: [0], prPartes: { 0: { manual: 5 } } }], lancamentos: [{ id: 'l', data: '2026-01-02', valor: 136.82, estorno: { valor: 136.82 } }] });
  const p = P(), usd = E.trocaMoeda(null, 'USD', 5.4371, true); E.alinhaMoeda(p, usd);
  ok(Math.abs(p.lancamentos[0].valor * 5.4371 - 136.82) < 1e-4 && Math.abs(p.settings.limites.Lazer - 700 / 5.4371) < 1e-5 && p.orcamento[0] === null && p.despesas[0].parcel.n === 10 && p.despesas[0].parcel.ano === 2026 && Math.abs(p.despesas[0].parcel.total * 5.4371 - 1800) < 1e-4 && p.moeda.c === 'USD' && !E.alinhaMoeda(p, usd), 'moeda: converte todo valor, só os valores, e uma vez só');
  const eur = E.trocaMoeda(usd, 'EUR', 6.31, true); E.alinhaMoeda(p, eur); ok(Math.abs(p.rendas[0].valores[0] - 10500.33 / 6.31) < 1e-3, 'moeda: do dólar para o euro');
  const volta = E.trocaMoeda({ ...eur, taxa: 7 }, 'BRL', 0, true); E.alinhaMoeda(p, volta); ok(volta === null && JSON.stringify(p) === JSON.stringify(P()), 'moeda: de volta ao real, os mesmos centavos, mesmo com a cotação mudada');
  const q = P(), so = E.trocaMoeda(null, 'EUR', 6.31, false); E.alinhaMoeda(q, so); ok(so.f === 1 && q.lancamentos[0].valor === 136.82 && q.moeda.c === 'EUR' && E.trocaMoeda(null, 'USD', 0, true) === null, 'moeda: só o símbolo não mexe nos números; sem cotação não troca');
  const srv = P(), loc = P(); E.alinhaMoeda(loc, usd); srv.lancamentos.push({ id: 'n', data: '2026-02-02', valor: 54.371 }); const j = E.juntarPlano(P(), loc, srv); ok(j.conflitos === 0 && j.plano.moeda.c === 'USD' && Math.abs(j.plano.lancamentos[1].valor - 10) < 1e-6 && j.plano.lancamentos.length === 2, 'moeda: outro aparelho ainda em reais junta na moeda nova');
  const j2 = E.juntarPlano(P(), Object.assign(P(), { extra: 1 }), loc); ok(j2.plano.moeda.c === 'USD' && j2.plano.extra === 1 && Math.abs(j2.plano.settings.metaAporte - loc.settings.metaAporte) < 1e-6, 'moeda: este aparelho em reais segue a moeda trocada no outro');
  const f = { patrimonioInicial: 60000, objetivos: [{ valor: 45000, ano: 2027 }], carteira: [{ k: 'x', valor: 10, preco: null, alvo: 50 }], capturados: [{ valor: 5 }], retornoAnual: 10 }; E.converteMoeda(f, .5); ok(f.patrimonioInicial === 30000 && f.objetivos[0].valor === 22500 && f.objetivos[0].ano === 2027 && f.carteira[0].alvo === 50 && f.carteira[0].preco === null && f.capturados[0].valor === 2.5 && f.retornoAnual === 10, 'moeda: perfil converte só o dinheiro');
  const d = E.pluggyNaMoeda({ contas: [{ saldo: 100, credito: { limite: 50 } }], transacoes: [{ amount: -20 }], investimentos: [{ balance: 10, quantity: 3, transactions: [{ amount: 8, quantity: 2 }] }] }, .2); ok(d.contas[0].saldo === 20 && d.contas[0].credito.limite === 10 && d.transacoes[0].amount === -4 && d.investimentos[0].quantity === 3 && d.investimentos[0].transactions[0].amount === 1.6, 'moeda: o que vem do banco em reais entra convertido');
}
// --- limite estourado: o que fazer (conversa)
{
  const L = { Lazer: 500, Mercado: 1000, Casa: 300 }; const s = E.saidasLimite(L, { Lazer: 700, Mercado: 400, Casa: 290 }, 'lazer', 620);
  ok(s.falta === -200 && s.sit === 'passou' && s.novos.map((x) => x.v + x.k).join() === '700mes,650media' && s.doa.area === 'Mercado' && s.doa.valor === 200, 'limite: sobe para cobrir o mês ou o costume, ou recebe de quem tem folga');
  ok(E.saidasLimite(L, { Lazer: 9163, Mercado: 990 }, 'Lazer', 0).doa === null && E.saidasLimite(L, { Lazer: 9163 }, 'Lazer', 0).novos[0].v === 9200, 'limite: folga pequena perto do estouro não vira opção');
  { const h = { ano: 2026, mes: 11, dia: 30 }; ok(E.idadeDe('1992-12-31', h) === 33 && E.idadeDe('1992-12-30', h) === 34 && E.idadeDe('1992', h) === 34 && E.idadeDe('', h) === null && E.idadeDe('2015-01-01', h) === null, 'idade: a data completa conta o dia, só o ano também serve');
    ok(E.lerNascimento('05/03/1992', h) === '1992-03-05' && E.lerNascimento('05031992', h) === '1992-03-05' && E.lerNascimento('1992', h) === '1992' && E.lerNascimento('31/02/1992', h) === null && E.lerNascimento('05/03/2020', h) === null && E.lerNascimento('abc', h) === null && E.nascTxt('1992-03-05') === '05/03/1992', 'data de nascimento digitada');
    const c = (p) => E.cadastroFalta(p, h), ok1 = { nome: 'Ana', nascimento: '1992', dadosEm: '2026-10-01', whatsapp: '1' }; ok(!c(ok1).pede && c({ nome: 'Ana', whatsapp: '1' }).pede && c(Object.assign({}, ok1, { dadosEm: '2025-10-01' })).rever && !c(Object.assign({}, ok1, { whatsapp: '' })).pede, 'cadastro: cobra a idade e a revisão de um ano; o WhatsApp é opcional'); }
  { const T = (d) => E.transferencia(d, 'Carla Mendes Rocha'); ok(T('Pix enviado para Carla Mendes Rocha').eu && T('Pix enviado para Carla Mendes Rocha').n === 'Carla Mendes' && T('Transferência enviada para a conta investimento').eu, 'transferência: para a própria pessoa não é gasto');
    ok(!T('Pix enviado para Carla Souza').eu && !T('PIX - Padaria Boa Vista').eu && T('PIX - Padaria Boa Vista').n === 'Padaria Boa' && T('Mercado Dois Irmãos') === null && T('Transferência enviada').n === 'Outra conta' && !E.transferencia('Pix para Ana', 'Ana').eu, 'transferência: outra pessoa segue como gasto'); }
  ok(E.saidasLimite(L, { Lazer: 450 }, 'Lazer', 0).novos[0].v === 600 && E.saidasLimite(L, { Lazer: 450 }, 'Pets') === null, 'limite: perto do fim sobe 20%; sem limite, nada');
  const V = (t) => (E.iaViva(t, ['Lazer', 'Transferências'], [], ['Lazer', 'Transferências']) || {}); ok(['Passei R$ 8.663 do limite de Transferências. E agora?', 'Como compenso o limite estourado de Transferências?', 'Transferências estourou o limite. Corto de onde?', 'Vale aumentar o limite de Transferências ou segurar?'].every((t) => V(t).tipo === 'limite' && V(t).area === 'Transferências') && V('muda o limite de Lazer para 300').tipo !== 'limite', 'limite: as perguntas do app abrem as saídas; o pedido de mudar, não');
}
{ // situações com desenho próprio na conversa (jeitos.js)
  const V = (t) => (E.iaViva(t, ['Lazer', 'Mercado'], [], []) || {}).tipo; const L = { 'Compare com o mês passado': 'comparar', 'gastei mais que no mês passado?': 'comparar', 'O que mudou neste mês?': 'comparar', 'compara março com abril': undefined, 'Se eu perder o emprego, quanto tempo aguento?': 'folego', 'quantos meses eu vivo sem salário?': 'folego', 'R$ 2.000 são quantos dias de trabalho?': 'trabalho', 'Gastei R$ 500 a mais do que entrou. O que corto primeiro?': 'deficit', 'quanto guardar por mês para ter 50 mil em 2 anos?': 'prazo', 'E se eu guardar R$ 500 por mês?': undefined, 'quando chego a 100 mil?': 'juntar', 'como foi o mês passado?': undefined, 'Quanto gastei com mercado?': 'gasto_em' };
  const ruim = Object.keys(L).filter((q) => V(q) !== L[q]); ok(!ruim.length, 'conversa: cada situação acha o seu desenho ' + ruim.map((q) => `${q} → ${V(q)}`).join('; '));
  const p = E.iaViva('quanto guardar por mês para ter 50 mil em 2 anos?', [], [], []); ok(p.valor === 50000 && p.meses === 24, 'conversa: valor e prazo do alvo');
  const a = E.aportePara(5000, 50000, 24, 10), f = E.jurosCompostos({ inicial: 5000, aporte: a, taxa: 10, meses: 24 }).final; ok(Math.abs(f - 50000) < 1 && E.aportePara(0, 1200, 12, 0) === 100 && E.aportePara(60000, 50000, 24, 10) === 0, 'conversa: quanto guardar por mês fecha com os juros compostos');
}
process.exit(bad ? 1 : 0);
