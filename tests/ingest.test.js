// Testes da ingestão (CSV/OFX, categorização, duplicidade, conciliação e IA). Rode com: npm test
const E = require('../src/nucleo/engine.js');
const I = require('../src/nucleo/ingest.js');
let bad = 0; const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } else console.log('✓', m); };
let n = 0; const newId = () => 'id' + (++n);

// ---- números e datas
ok(I.numeroBR('R$ 1.234,56') === 1234.56 && I.numeroBR('-1.234,56') === -1234.56 && I.numeroBR('1,234.56') === 1234.56 && I.numeroBR('(123,45)') === -123.45 && I.numeroBR('123,45-') === -123.45 && I.numeroBR('1234.5') === 1234.5 && I.numeroBR('200,00 D') === -200, 'numeroBR: formatos brasileiros e americanos');
ok(I.parseData('15/03/2026') === '2026-03-15' && I.parseData('2026-03-15') === '2026-03-15' && I.parseData('15-03-26') === '2026-03-15' && I.parseData('03/25/2026') === '2026-03-25' && I.parseData('15/03', 2026) === '2026-03-15' && I.parseData('5 de março de 2026') === '2026-03-05' && I.parseData('31/02/2026') === null, 'parseData: formatos e datas impossíveis');

// ---- CSV de banco brasileiro (BOM, linhas antes do cabeçalho, ponto e vírgula, saldo)
const csvBanco = '\uFEFFExtrato da conta;;;\nPeríodo: 01/03/2026 a 31/03/2026;;;\nData;Histórico;Valor;Saldo\n01/03/2026;SALDO ANTERIOR;;5.000,00\n02/03/2026;PIX ALUGUEL IMOBILIARIA;-2.500,00;2.500,00\n05/03/2026;SALARIO EMPRESA XYZ;8.000,00;10.500,00\n06/03/2026;SUPERMERCADO EXTRA 0345;-210,45;10.289,55\n07/03/2026;UBER *TRIP;-23,90;10.265,65\n';
let p = I.parseCSV(csvBanco, { anoPadrao: 2026, nomeArquivo: 'extrato.csv' });
ok(p.delimitador === ';' && p.transacoes.length === 4 && p.transacoes[0].valor === -2500 && p.transacoes[1].valor === 8000 && p.tipoConta === 'extrato', 'CSV de banco: delimitador, cabeçalho e saldo ignorado');

// ---- CSV com colunas de débito e crédito
const csvDC = 'Data,Descrição,Débito,Crédito\n03/04/2026,ACADEMIA SMART FIT,119.90,\n10/04/2026,DIVIDENDOS ITSA4,,35.20\n';
p = I.parseCSV(csvDC, { anoPadrao: 2026 }); ok(p.transacoes.length === 2 && p.transacoes[0].valor === -119.9 && p.transacoes[1].valor === 35.2, 'CSV com débito e crédito separados');

// ---- fatura de cartão (positivo = compra)
const csvCartao = 'date,category,title,amount\n2026-03-02,restaurante,iFood *Pedido,45.90\n2026-03-04,transporte,Uber *Trip,19.80\n2026-03-10,pagamento,Pagamento recebido,-1500.00\n';
p = I.parseCSV(csvCartao, { anoPadrao: 2026, nomeArquivo: 'nubank-fatura.csv' });
ok(p.tipoConta === 'cartao' && p.transacoes[0].valor === -45.9 && p.transacoes[2].valor === 1500, 'CSV de fatura: compras viram saídas');
let r = I.processar(p, { planos: {}, ativos: [] }); ok(r.transacoes[2].destino === 'ignorar' && r.transacoes[0].area === 'Alimentação', 'fatura: pagamento recebido é ignorado e iFood vai para Alimentação');

// ---- CSV sem cabeçalho (inferência)
p = I.parseCSV('01/05/2026;PADARIA CENTRAL;-12,50\n02/05/2026;FARMACIA POPULAR;-45,00\n03/05/2026;PIX RECEBIDO JOAO;300,00\n', { anoPadrao: 2026 });
ok(p.transacoes.length === 3 && p.confianca < 1, 'CSV sem cabeçalho: colunas inferidas pelo conteúdo');

// ---- OFX 1.x (SGML) em Windows-1252, e OFX 2.x (XML)
const ofx1 = 'OFXHEADER:100\r\nDATA:OFXSGML\r\nCHARSET:1252\r\n\r\n<OFX><BANKMSGSRSV1><STMTTRNRS><STMTRS><CURDEF>BRL<BANKACCTFROM><BANKID>341<ACCTID>12345-6</BANKACCTFROM><BANKTRANLIST>\r\n<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260311120000[-3:BRT]<TRNAMT>-89,90<FITID>A1<MEMO>FARMÁCIA PACHECO</STMTTRN>\r\n<STMTTRN><TRNTYPE>CREDIT<DTPOSTED>20260312<TRNAMT>1500.00<FITID>A2<MEMO>SALÁRIO EMPRESA</STMTTRN>\r\n</BANKTRANLIST></STMTRS></STMTTRNRS></BANKMSGSRSV1></OFX>';
const txt1 = I.decodeBytes(Buffer.from(ofx1, 'latin1')); ok(/FARMÁCIA/.test(txt1), 'OFX: texto Windows-1252 decodificado com acentos');
p = I.parseOFX(txt1); ok(p.transacoes.length === 2 && p.transacoes[0].valor === -89.9 && p.transacoes[0].data === '2026-03-11' && p.transacoes[1].valor === 1500 && p.conta.id === '12345-6', 'OFX 1.x (SGML): datas, valores e conta');
const ofx2 = '<?xml version="1.0"?><OFX><CREDITCARDMSGSRSV1><CCSTMTTRNRS><CCSTMTRS><BANKTRANLIST><STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20260320</DTPOSTED><TRNAMT>54.30</TRNAMT><FITID>X9</FITID><MEMO>NETFLIX.COM</MEMO></STMTTRN></BANKTRANLIST></CCSTMTRS></CCSTMTTRNRS></CREDITCARDMSGSRSV1></OFX>';
p = I.parseOFX(ofx2); ok(p.tipoConta === 'cartao' && p.transacoes[0].valor === -54.3, 'OFX 2.x (XML) de cartão: tipo DEBIT manda no sinal');

// ---- classificação automática
const cls = (d, v) => I.classificar({ descricao: d, valor: v }, { ativos: [] });
ok(cls('SALARIO EMPRESA XYZ', 8000).destino === 'renda' && cls('SALARIO EMPRESA XYZ', 8000).catTipo === 'fixa', 'salário vira renda fixa');
ok(cls('PIX RECEBIDO MARIA', 300).catTipo === 'extra', 'entrada genérica vira renda extra (baixa confiança)');
ok(cls('DIVIDENDOS ITSA4', 35.2).destino === 'provento' && cls('DIVIDENDOS ITSA4', 35.2).ativo.nome === 'ITSA4', 'dividendo vira provento do ativo certo');
ok(cls('COMPRA HGLG11 B3', -1000).destino === 'investimento' && cls('COMPRA HGLG11 B3', -1000).ativo.classe === 'Fundos Imobiliários', 'compra de FII vira aporte em Fundos Imobiliários');
ok(cls('APLICACAO CDB BANCO X', -2000).destino === 'investimento' && cls('RESGATE CDB', 500).destino === 'investimento', 'aplicação e resgate vão para Investimentos');
ok(cls('PAGAMENTO DE FATURA CARTAO', -1500).destino === 'ignorar', 'pagamento de fatura é ignorado (evita contar em dobro)');
ok(cls('NETFLIX.COM', -55.9).area === 'Assinaturas' && cls('ENEL DISTRIBUICAO', -180).area === 'Moradia' && cls('DROGASIL 123', -40).sub === 'Farmácia', 'despesas reconhecidas por palavra-chave');
ok(cls('ESTORNO COMPRA', 30).destino === 'despesa', 'estorno reduz gasto');
ok(cls('XPTO COMERCIO LTDA', -50).confianca <= 0.3, 'sem correspondência: confiança baixa para revisão');
const regras = I.aprenderRegra([], Object.assign({ descricao: 'PADARIA SAO JORGE 123' }, { destino: 'despesa', catTipo: 'fixa', area: 'Casa', sub: 'Pão', ativo: null }));
const aprend = I.classificar({ descricao: 'PADARIA SAO JORGE 456', valor: -12 }, { regrasUsuario: regras }); ok(aprend.area === 'Casa' && aprend.confianca === 1, 'regra aprendida com a correção do usuário');

// ---- processar + aplicar + duplicidade + conciliação
const plano = { v: 2, year: 2026, settings: {}, rendaCats: E.CATS_RENDA(), rendas: [], catsDesp: E.CATS_DESP(), orcamento: new Array(12).fill(null), ativos: [],
  despesas: [{ id: 'alu', cat: 'fixa', area: 'Moradia', sub: '', nome: 'Aluguel', valores: [0, 0, 2500, 0, 0, 0, 0, 0, 0, 0, 0, 0] }], lancamentos: [] };
const planos = { 2026: plano };
const ctxP = { planos, ativos: [], permiteInvest: true, regrasUsuario: [] };
p = I.parseCSV(csvBanco, { anoPadrao: 2026 }); r = I.processar(p, ctxP);
const alu = r.transacoes.find((t) => /ALUGUEL/.test(t.descricao)); ok(alu.conciliar && alu.conciliar.itemId === 'alu', 'conciliação sugere casar o PIX do aluguel com o gasto previsto');
ok(r.resumo.incluidas === 4 && r.resumo.porDestino.renda.valor === 8000, 'resumo da prévia');
r.transacoes.filter((t) => t.destino === 'despesa').forEach((t) => { t.inst = 'ifood'; }); // cartão escolhido na prévia
let res = I.aplicar(r.transacoes, { ensurePlan: (y) => planos[y], newId, nomeArquivo: 'extrato.csv' });
ok(res.despesas === 3 && res.rendas === 1 && res.conciliados === 1, `aplicado: ${JSON.stringify({ d: res.despesas, r: res.rendas, c: res.conciliados })}`);
ok(plano.lancamentos.filter((l) => l.origem !== 'manual').every((l) => l.inst === 'ifood'), 'importação: o cartão escolhido na prévia fica gravado no gasto');
let C = E.compute(plano, {});
ok(Math.abs(C.despesas[2] - (2500 + 210.45 + 23.9)) < 0.01, 'conciliado: março soma 2.500 uma vez só (não conta o previsto e o real)');
ok(Math.abs(C.rendas[2] - 8000) < 0.01, 'salário importado entra em Rendas no mês certo');
const r2x = I.processar(I.parseCSV(csvBanco, { anoPadrao: 2026 }), ctxP); ok(r2x.resumo.duplicadas === 4 && r2x.resumo.incluidas === 0, 'reimportar o mesmo arquivo: tudo marcado como duplicado');
res = I.aplicar(r2x.transacoes, { ensurePlan: (y) => planos[y], newId }); ok(res.despesas === 0 && plano.lancamentos.length === 3, 'reimportação não duplica lançamentos');
// duas compras idênticas no mesmo dia não são tratadas como duplicadas entre si
p = I.parseCSV('Data;Descrição;Valor\n10/05/2026;CAFE CENTRAL;-5,00\n10/05/2026;CAFE CENTRAL;-5,00\n', { anoPadrao: 2026 }); r = I.processar(p, ctxP); ok(new Set(r.transacoes.map((t) => t.chave)).size === 2 && r.resumo.incluidas === 2, 'duas compras iguais no mesmo dia continuam sendo duas');
// investimentos: bloqueado no plano gratuito, liberado no investidor
p = { transacoes: [{ data: '2026-06-10', descricao: 'COMPRA HGLG11', valor: -1000, origem: 'csv' }, { data: '2026-06-15', descricao: 'DIVIDENDOS HGLG11', valor: 8.5, origem: 'csv' }] };
r = I.processar(p, { planos, ativos: [], permiteInvest: false }); ok(r.resumo.bloqueadas === 2 && r.transacoes.every((t) => !t.incluir), 'plano gratuito: aportes e proventos ficam bloqueados na prévia');
r = I.processar(p, { planos, ativos: [], permiteInvest: true }); I.aplicar(r.transacoes, { ensurePlan: (y) => planos[y], newId });
ok(plano.ativos.length === 1 && plano.ativos[0].nome === 'HGLG11' && plano.ativos[0].ap[5] === 1000 && plano.ativos[0].pr[5] === 8.5, 'plano investidor: aporte e provento no ativo HGLG11');
// ano que ainda não tem planejamento
p = { transacoes: [{ data: '2025-12-20', descricao: 'RESTAURANTE X', valor: -80, origem: 'csv' }] }; r = I.processar(p, ctxP); ok(r.transacoes[0].planoNovo && r.resumo.anos[0] === 2025, 'ano sem planejamento é sinalizado na prévia');
res = I.aplicar(r.transacoes, { ensurePlan: (y) => (planos[y] = planos[y] || { v: 2, year: y, settings: {}, rendaCats: E.CATS_RENDA(), rendas: [], catsDesp: E.CATS_DESP(), despesas: [], orcamento: [], ativos: [] }), newId });
ok(planos[2025] && planos[2025].lancamentos.length === 1, 'planejamento do ano anterior criado ao importar');

// ---- IA: payload e validação da resposta
const pay = I.montarPayloadIA({ modo: 'extrair', arquivo: { nome: 'fatura.pdf', tamanho: 1234, caminho: 'u1/fatura.pdf' }, ano: 2026, categoriasDespesa: ['Despesa fixa'], ativos: ['HGLG11'] });
ok(pay.versao === 1 && pay.arquivo.caminho === 'u1/fatura.pdf' && pay.contexto.moeda === 'BRL' && Array.isArray(pay.transacoes), 'payload da IA estruturado');
const v = I.validarRespostaIA({ transacoes: [{ data: '2026-07-01', descricao: 'Mercado', valor: -90, destino: 'despesa', catTipo: 'variavel', area: 'Alimentação', confianca: 0.9 }, { data: 'x', descricao: 'Lixo', valor: 1 }, { data: '2026-07-02', descricao: 'Dividendo ABCD3', valor: 12, destino: 'provento', ativo: 'ABCD3' }] }, { anoPadrao: 2026 });
ok(v.ok && v.transacoes.length === 2 && v.avisos.length === 1 && v.transacoes[0].preclassificado && v.transacoes[1].ativo.nome === 'ABCD3', 'resposta da IA validada e linhas inválidas descartadas');
ok(!I.validarRespostaIA({}).ok, 'resposta da IA sem transações é recusada');
r = I.processar({ transacoes: [{ data: '2026-07-03', descricao: 'XPTO LTDA', valor: -50, origem: 'csv' }] }, ctxP); const alvo = r.transacoes[0];
const nref = I.aplicarRefinoIA(r.transacoes, { transacoes: [{ id: alvo.chave, destino: 'despesa', catTipo: 'variavel', area: 'Pets', sub: '', confianca: 0.8 }] }); ok(nref === 1 && alvo.area === 'Pets', 'refino por IA atualiza só as linhas de baixa confiança');

// ---- B3 (Área do Investidor): movimentação, negociação e planilha
const csvB3 = 'Entrada/Saída;Data;Movimentação;Produto;Instituição;Quantidade;Preço unitário;Valor da Operação\n'
  + 'Credito;15/03/2026;Transferência - Liquidação;HGLG11 - CSHG LOGÍSTICA FUNDO DE INVESTIMENTO IMOBILIÁRIO - FII;XP;10;160,50;1.605,00\n'
  + 'Credito;14/03/2026;Rendimento;HGLG11 - CSHG LOGÍSTICA FUNDO DE INVESTIMENTO IMOBILIÁRIO - FII;XP;10;1,10;11,00\n'
  + 'Credito;10/03/2026;Juros Sobre Capital Próprio;BBAS3 - BANCO DO BRASIL S.A.;XP;50;0,40;20,00\n'
  + 'Debito;05/03/2026;Transferência - Liquidação;PETR4 - PETROBRAS;XP;20;38,00;760,00\n'
  + 'Credito;03/03/2026;Atualização;HGLG11 - CSHG LOGÍSTICA;XP;10;-;-\n'
  + 'Credito;01/03/2026;Compra;Tesouro IPCA+ 2035;XP;0,5;2.000,00;1.000,00\n'
  + 'Credito;01/03/2026;Transferência - Liquidação;BOVA11 - ISHARES BOVA FUNDO DE INDICE;XP;3;120,00;360,00\n'
  + 'Credito;01/03/2026;Transferência - Liquidação;AAPL34 - APPLE INC DRN;XP;2;60,00;120,00\n';
p = I.parseCSV(csvB3, { anoPadrao: 2026 });
const tx = (nome, dest) => p.transacoes.find((t) => t.ativo.nome === nome && t.destino === dest);
ok(p.formato === 'b3' && p.relatorio === 'movimentacao' && p.transacoes.length === 7 && p.avisos.length === 1, 'B3 movimentação reconhecida e evento sem valor ignorado');
ok(tx('HGLG11', 'investimento').valor === -1605 && tx('PETR4', 'investimento').valor === 760 && tx('HGLG11', 'provento').valor === 11 && tx('BBAS3', 'provento').valor === 20, 'B3: compra sai, venda entra, rendimento e JCP viram proventos');
ok(tx('HGLG11', 'investimento').ativo.classe === 'Fundos Imobiliários' && tx('BOVA11', 'investimento').ativo.classe === "ETF's" && tx('AAPL34', 'investimento').ativo.classe === 'Ações EUA'
  && tx('PETR4', 'investimento').ativo.classe === 'Ações BR' && p.transacoes.find((t) => /Tesouro/.test(t.ativo.nome)).ativo.classe === 'Tesouro Direto', 'B3: classe por ticker e produto (FII, ETF, BDR, ação, Tesouro)');
const pB3 = { 2026: E.migratePlan({ year: 2026, ativos: [{ id: 'x1', tipo: 'BOLSA DE VALORES', classe: 'Fundos Imobiliários', nome: 'HGLG11', ap: E.z(), pr: E.z() }] }, newId) };
r = I.processar(p, { planos: pB3, ativos: pB3[2026].ativos, permiteInvest: true });
res = I.aplicar(r.transacoes, { ensurePlan: (y) => pB3[y], newId });
const hg = pB3[2026].ativos.filter((a) => a.nome === 'HGLG11');
ok(hg.length === 1 && hg[0].ap[2] === 1605 && hg[0].pr[2] === 11 && pB3[2026].ativos.find((a) => a.nome === 'PETR4').ap[2] === -760 && res.investimentos === 5 && res.proventos === 2, 'B3: aplica no ativo existente, cria os novos, venda reduz aporte');
r = I.processar(I.parseCSV(csvB3, { anoPadrao: 2026 }), { planos: pB3, ativos: pB3[2026].ativos, permiteInvest: true });
ok(r.resumo.duplicadas === 7 && r.resumo.incluidas === 0, 'B3: reimportar o mesmo relatório não duplica');
ok(I.processar(I.parseCSV(csvB3, { anoPadrao: 2026 }), { planos: {}, ativos: [], permiteInvest: false }).resumo.bloqueadas === 7, 'B3: plano Organizador vê, mas não importa investimentos');
const neg = I.parseTabela([['Data do Negócio', 'Tipo de Movimentação', 'Mercado', 'Prazo/Vencimento', 'Instituição', 'Código de Negociação', 'Quantidade', 'Preço', 'Valor'],
  [new Date(2026, 4, 6), 'Compra', 'Mercado à Vista', '-', 'XP', 'ITSA4', 100, 10.5, 1050], ['07/05/2026', 'Venda', 'Mercado Fracionário', '-', 'XP', 'PETR4F', 3, 40, 120]], { anoPadrao: 2026 });
ok(neg.formato === 'b3' && neg.relatorio === 'negociacao' && neg.transacoes[0].data === '2026-05-06' && neg.transacoes[0].valor === -1050 && neg.transacoes[1].valor === 120 && neg.transacoes[1].ativo.nome === 'PETR4', 'B3 negociação em planilha: datas do Excel, fracionário sem F');
const planilha = I.parseTabela([['Data', 'Descrição', 'Valor'], [new Date(2026, 2, 2), 'SUPERMERCADO EXTRA', -210.45], ['05/03/2026', 'SALARIO', 8000]], { anoPadrao: 2026 });
ok(planilha.formato === 'csv' && planilha.transacoes.length === 2 && planilha.transacoes[0].valor === -210.45 && planilha.transacoes[0].data === '2026-03-02', 'planilha .xlsx de extrato comum usa o mesmo caminho do CSV');
// Open Finance (Pluggy): conta, cartão e investimentos no formato dos outros leitores
const pg = I.parsePluggy({ banco: 'Pluggy Bank', transacoes: [
  { id: 'a1', date: '2026-05-10T00:00:00.000Z', description: 'SUPERMERCADO', amount: -120.5, type: 'DEBIT', contaTipo: 'BANK' },
  { id: 'a2', date: '2026-05-11T00:00:00.000Z', description: 'SALARIO', amount: 5000, type: 'CREDIT', contaTipo: 'BANK' },
  { id: 'c1', date: '2026-05-12T00:00:00.000Z', description: 'NETFLIX.COM', amount: 55.9, type: 'DEBIT', contaTipo: 'CREDIT' }],
  investimentos: [{ name: 'CDB Banco X', code: '', transactions: [{ id: 'i1', date: '2026-05-13', type: 'BUY', amount: 1000 }, { id: 'i2', date: '2026-05-20', type: 'SELL', amount: 300 }] }] });
ok(pg.formato === 'pluggy' && pg.transacoes.length === 5, 'Pluggy: lê transações e movimentações de investimento');
ok(pg.transacoes[0].valor === -120.5 && pg.transacoes[1].valor === 5000 && pg.transacoes[2].valor === -55.9 && pg.transacoes[0].data === '2026-05-10', 'Pluggy: sinais de conta e cartão (compra no cartão é saída)');
ok(pg.transacoes[3].valor === -1000 && pg.transacoes[3].destino === 'investimento' && pg.transacoes[3].ativo.classe === "CDB's" && pg.transacoes[4].valor === 300, 'Pluggy: aplicação é aporte, resgate reduz o aporte');
ok(pg.transacoes[0].fitid === 'pluggy:a1' && I.parsePluggy({}).avisos.length === 1, 'Pluggy: id estável contra duplicidade e aviso sem dados');
// Contas conectadas: pendente fica de fora; conta e cartão vêm junto; a chave é o id do banco, mesmo se a descrição mudar
// a saída da conta para aplicar e a compra informada pelo investimento são o mesmo dinheiro: a da conta é ignorada
const pgd = I.parsePluggy({ transacoes: [{ id: 'c1', date: '2026-10-03', description: 'APLICACAO CDB', amount: 1000, type: 'DEBIT', contaId: 'cc', contaTipo: 'BANK' }, { id: 'c2', date: '2026-10-03', description: 'APLICACAO CDB', amount: 300, type: 'DEBIT', contaId: 'cc', contaTipo: 'BANK' }],
  investimentos: [{ id: 'i1', name: 'CDB X', type: 'FIXED_INCOME', subtype: 'CDB', balance: 1010, transactions: [{ id: 'm1', date: '2026-10-04', type: 'BUY', amount: 1000 }] }] });
ok(pgd.transacoes.find((t) => t.fitid === 'pluggy:c1').destino === 'ignorar' && /contado/.test(pgd.transacoes.find((t) => t.fitid === 'pluggy:c1').motivo), 'Pluggy: aplicação da conta já contada no investimento não entra de novo');
ok(pgd.transacoes.find((t) => t.fitid === 'pluggy:c2').destino === 'ignorar' && !pgd.transacoes.find((t) => t.fitid === 'pluggy:c2').ativo, 'Pluggy: aplicação da conta sem investimento não vira ativo "Aportes"');
// FII: venda, amortização e aluguel (INTEREST) entram como resgate, resgate e provento
const pgf = I.parsePluggy({ investimentos: [{ id: 'f1', name: 'MXRF11', code: 'MXRF11', type: 'EQUITY', subtype: 'REAL_ESTATE_FUND', balance: 0, transactions: [
  { id: 's1', date: '2026-09-02', type: 'SELL', movementType: 'DEBIT', amount: 500 }, { id: 'a1', date: '2026-09-05', type: 'AMORTIZATION', amount: 20 }, { id: 'i1', date: '2026-09-15', type: 'INTEREST', amount: 9.5 }] }] });
const fx = (id) => pgf.transacoes.find((t) => t.fitid === 'pluggy:' + id);
ok(fx('s1').destino === 'investimento' && fx('s1').valor === 500 && fx('a1').destino === 'investimento' && fx('a1').valor === 20 && fx('i1').destino === 'provento' && fx('i1').valor === 9.5, 'Pluggy: venda, amortização e aluguel de FII contam');
// parcela do cartão com a data da compra vai para o mês da parcela, com "parcela n de N"
const pgpc = I.parsePluggy({ transacoes: [{ id: 'pp3', date: '2026-08-10', description: 'LOJA X', amount: 50, contaId: 'k', contaTipo: 'CREDIT', creditCardMetadata: { installmentNumber: 3, totalInstallments: 10, purchaseDate: '2026-08-10' } }] });
ok(pgpc.transacoes[0].data === '2026-10-10' && /parcela 3 de 10/.test(pgpc.transacoes[0].descricao) && pgpc.transacoes[0].parcelas === 10, 'Pluggy: parcela do cartão no mês certo');
const pgc = I.parsePluggy({ transacoes: [{ id: 'p1', date: '2026-05-10', description: 'MERCADO', amount: 50, type: 'DEBIT', status: 'PENDING', contaId: 'k', contaTipo: 'CREDIT' }, { id: 'p2', date: '2026-05-10', description: 'IFOOD', amount: 40, type: 'DEBIT', contaId: 'k', contaTipo: 'CREDIT' }] });
const pgk = (d) => I.processar(I.parsePluggy({ transacoes: [{ id: 'p2', date: '2026-05-10', description: d, amount: 40, type: 'DEBIT', contaId: 'k', contaTipo: 'CREDIT' }] }), { planos: {} }).transacoes[0].chave;
ok(pgc.transacoes.length === 1 && pgc.transacoes[0].conta === 'k' && pgc.transacoes[0].cartao === true && pgk('IFOOD') === pgk('IFOOD *RESTAURANTE SP'), 'Pluggy: pula pendente, guarda conta e cartão, chave pelo id');
// aviso de compra do celular
const av = (x) => I.lerAvisoGasto(x);
ok(av('Compra aprovada de R$ 58,90 em IFOOD *RESTAURANTE.').valor === 58.9 && av('Compra aprovada de R$ 58,90 em IFOOD *RESTAURANTE.').loja === 'IFOOD *RESTAURANTE', 'Aviso: valor e loja da compra aprovada');
ok(av('Apple Pay: R$ 1.234,50 em Uber').valor === 1234.5 && av('Apple Pay: R$ 1.234,50 em Uber').loja === 'Uber', 'Aviso: milhar e loja no fim');
ok(av('Compra de R$ 23,50 APROVADA em PADARIA SOL com o cartão final 1234').loja === 'PADARIA SOL', 'Aviso: corta o final do cartão');
ok(av('Compra de R$ 58,90 APROVADA em IFOOD para o cartão com final 1234').loja === 'IFOOD' && av('IFOOD R$ 58,90 com Nubank •••• 9876').loja === 'IFOOD' && av('Google Wallet: R$ 12,00').loja === 'Compra no cartão', 'Aviso: formato Nubank e carteira digital');
// textos de notificação de cada banco (formato de cada app; a loja é o que vai para a caixa A confirmar)
[['Nubank', 'Compra de R$ 58,90 APROVADA em IFOOD *RESTAURANTE para o cartão com final 1234.', 58.9, 'IFOOD *RESTAURANTE'],
  ['Itaú', 'Itaú Cartões: Compra aprovada no cartão final 1234, de R$ 45,90, em 18/12/2026 às 12:34, em PADARIA BOM PAO.', 45.9, 'PADARIA BOM PAO'],
  ['Bradesco', 'BRADESCO CARTOES: COMPRA APROVADA NO CARTAO FINAL 1234 EM 18/12/2026 12:34. VALOR DE R$ 89,90 NO(A) DROGASIL 123.', 89.9, 'DROGASIL 123'],
  ['Santander', 'Santander: Compra aprovada no cartão final 1234, valor R$ 32,00, em UBER *TRIP, dia 18/12 às 21:10.', 32, 'UBER *TRIP'],
  ['BB', 'Ourocard: Compra de R$ 150,00 aprovada em POSTO SHELL, cartão final 1234.', 150, 'POSTO SHELL'],
  ['Caixa', 'CAIXA: Compra aprovada no valor de R$ 75,40 em CARREFOUR com o cartão final 1234.', 75.4, 'CARREFOUR'],
  ['Inter', 'Compra aprovada! R$ 19,90 em NETFLIX.COM no cartão final 1234.', 19.9, 'NETFLIX.COM'],
  ['C6', 'Compra de R$ 42,00 aprovada no cartão final 1234 em STARBUCKS.', 42, 'STARBUCKS'],
  ['PicPay', 'Você pagou R$ 25,00 para Restaurante Sabor', 25, 'Restaurante Sabor'],
  ['Mercado Pago', 'Você pagou R$ 37,80 a MERCADOLIVRE*LOJA.', 37.8, 'MERCADOLIVRE*LOJA'],
  ['XP', 'Compra aprovada no cartão XP final 1234: R$ 210,00 em AMAZON BR.', 210, 'AMAZON BR'],
  ['BTG', 'Compra de R$ 66,00 aprovada em RAPPI no seu cartão BTG.', 66, 'RAPPI'],
  ['Neon', 'Compra aprovada: R$ 12,50 em PADARIA.', 12.5, 'PADARIA'],
  ['Next', 'Compra de R$ 30,00 no débito em ACADEMIA SMART FIT aprovada.', 30, 'ACADEMIA SMART FIT'],
  ['PagBank', 'Compra aprovada de R$ 14,99 em SPOTIFY no cartão PagBank.', 14.99, 'SPOTIFY'],
  ['Google Carteira', 'IFOOD R$ 58,90 com Nubank •••• 1234', 58.9, 'IFOOD']].forEach(([b, t, v, l]) => { const a = av(t); ok(a && a.valor === v && a.loja === l, `Aviso ${b}: ${a ? a.valor + ' / ' + a.loja : 'null'}`); });
ok(av('Estorno de R$ 20,00 em LOJA') === null && av('Transferência recebida de R$ 500,00') === null && av('Sua fatura fechou: R$ 1.234,56') === null && av('Compra negada de R$ 9,90 em LOJA') === null, 'Aviso: estorno, recebido, fatura e negada ficam de fora');
ok(av('Pix recebido de R$ 100,00') === null && av('Compra recusada R$ 50,00 em Loja') === null && av('Sua fatura fechou') === null, 'Aviso: ignora o que não é compra');
// nomes claros dos investimentos do Open Finance
const npl = (o) => I.ativoPluggy(o);
ok(npl({ code: 'BRINTCDB0X12', name: 'CDB BANCO INTER S.A.', type: 'FIXED_INCOME', subtype: 'CDB', issuer: 'BANCO INTER S.A.', rate: 110, rateType: 'CDI', dueDate: '2027-12-15' }).nome === 'CDB Banco Inter · 110% CDI · dez/2027', 'Pluggy: CDB com emissor, taxa e vencimento');
ok(npl({ code: 'X', name: 'TESOURO IPCA+ 2029', type: 'FIXED_INCOME', subtype: 'TREASURY' }).classe === 'Tesouro Direto' && npl({ code: 'X', name: 'TESOURO IPCA+ 2029', subtype: 'TREASURY' }).nome === 'Tesouro IPCA+ 2029', 'Pluggy: Tesouro pelo nome');
ok(npl({ code: 'PETR4', name: 'PETROBRAS PN', type: 'EQUITY', subtype: 'STOCK' }).nome === 'PETR4' && npl({ code: 'ABC123', name: 'TREND DI FIC RENDA FIXA', type: 'MUTUAL_FUND' }).classe === 'Fundos de investimento', 'Pluggy: ação pelo ticker e fundo pela classe');
const pgp = I.processar(I.parsePluggy({ transacoes: [{ id: 'z', date: '2026-05-10', description: 'UBER TRIP', amount: -30, type: 'DEBIT', contaTipo: 'BANK' }] }), { planos: {}, permiteInvest: true });
ok(pgp.transacoes[0].destino === 'despesa', 'Pluggy: passa pela mesma categorização dos extratos');
const pos = I.posicoesPluggy({ investimentos: [{ name: 'CDB Banco X', balance: 1234.567, status: 'ACTIVE', type: 'FIXED_INCOME' }, { name: 'Fundo Y', balance: 500, type: 'MUTUAL_FUND' }, { name: 'PGBL Z', balance: 900, type: 'SECURITY', subtype: 'PGBL' }, { name: 'Resgatado', balance: 0, status: 'TOTAL_WITHDRAWAL' }] });
ok(pos.length === 3 && pos[0].valor === 1234.57 && pos[0].ativo.classe === "CDB's" && pos[1].ativo.classe === 'Fundos de investimento' && pos[2].ativo.classe === 'Previdência', 'Pluggy: posição de hoje por ativo, sem os resgatados');
const pgm = I.parsePluggy({ investimentos: [{ name: 'Fundo Y', type: 'MUTUAL_FUND', balance: 500, transactions: [{ id: 'm', date: '2026-05-02', type: 'BUY', amount: 200 }] }] });
ok(pgm.posicoes.length === 1 && pgm.transacoes[0].ativo.classe === pgm.posicoes[0].ativo.classe && pgm.avisos.length === 0, 'Pluggy: movimentação e posição caem no mesmo ativo');
// o mesmo ativo com o nome de cadastro do banco cai no ativo que já existia
ok(I.nucleoNome('XP Office Prime FII RI') === I.nucleoNome('XP Office Prime') && I.nucleoNome('MXRF11') !== I.nucleoNome('XPML11'), 'Ingest: nome do banco casa com o ativo anotado');
{ const pl = { ativos: [{ id: 'a', tipo: 'BOLSA DE VALORES', classe: 'Fundos Imobiliários', nome: 'XP Office Prime', ap: [], pr: [] }] }; ok(I.garantirAtivo(pl, { tipo: 'FUNDOS', classe: 'Fundos de investimento', nome: 'XP Office Prime FII RI' }, () => 'n').id === 'a' && pl.ativos.length === 1, 'Ingest: posição do banco vai para o ativo que já existe'); }
// Pix devolvido: o gasto fica estornado (valor 0) e o crédito não vira entrada
{ const plans = {}; const ens = (y) => (plans[y] = plans[y] || { year: y, lancamentos: [], despesas: [], rendas: [], ativos: [], catsDesp: [], rendaCats: [] });
  const tx = I.parsePluggy({ transacoes: [{ id: 'e1', date: '2026-12-06', description: 'Pix enviado BRUNA CALLEJON GRECHI', amount: 150, type: 'DEBIT', contaId: 'c', contaTipo: 'BANK' }, { id: 'e2', date: '2026-12-07', description: 'Pix recebido BRUNA CALLEJON GRECHI', amount: 150, type: 'CREDIT', contaId: 'c', contaTipo: 'BANK' }] });
  const r = I.processar(tx, { planos: {} }); r.transacoes.forEach((t) => { t.incluir = true; t.destino = t.valor < 0 ? 'despesa' : 'renda'; });
  const res = I.aplicar(r.transacoes, { ensurePlan: ens, newId: (() => { let i = 0; return () => 'id' + i++; })(), nomeArquivo: 'x' }); const l = plans[2026].lancamentos;
  ok(l.length === 1 && l[0].valor === 0 && l[0].estorno && l[0].estorno.valor === 150 && !plans[2026].rendas.length && res.estornos === 1, 'Estorno: Pix devolvido não conta como gasto nem entrada'); }
{ const pl = { lancamentos: [{ id: 'a', data: '2026-11-02', desc: 'COMPRA LOJA X', valor: 80 }, { id: 'b', data: '2026-11-10', desc: 'ESTORNO COMPRA LOJA X', valor: -80 }, { id: 'c', data: '2026-11-03', desc: 'MERCADO', valor: 80 }] };
  ok(I.casarEstornos(pl) === 1 && pl.lancamentos.length === 2 && pl.lancamentos.find((x) => x.id === 'a').estorno && pl.lancamentos.find((x) => x.id === 'c').valor === 80, 'Estorno: casa o que já tinha entrado como gasto negativo'); }
{ const pl = { year: 2026, lancamentos: [{ id: 'p', data: '2026-12-06', desc: 'Pix enviado BRUNA CALLEJON GRECHI', valor: 150 }], rendas: [{ id: 'r', nome: 'Devolvido Bruna Callejon', valores: [0,0,0,0,0,0,0,0,0,0,0,150], org: { 11: 'pluggy' } }, { id: 'f', nome: 'Salário', valores: Array(12).fill(0) }] };
  ok(I.casarEstornos(pl) === 1 && pl.lancamentos[0].estorno && pl.rendas.length === 1 && pl.rendas[0].id === 'f', 'Estorno: devolução que virou entrada sai da entrada'); }
{ const pl = { ativos: [{ id: 'a', tipo: 'BOLSA DE VALORES', classe: 'Fundos Imobiliários', nome: 'XP Office Prime', ap: [], pr: [] }] }; ok(I.garantirAtivo(pl, { tipo: 'FUNDOS', classe: 'Fundos de investimento', nome: 'XP Office Prime FII RI', banco: true }, () => 'n').id === 'n' && pl.ativos.length === 2, 'Ingest: ativo do banco não cai no anotado à mão (o do banco é o principal)'); }
process.exit(bad ? 1 : 0);
