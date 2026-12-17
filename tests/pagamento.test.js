// Regras do webhook do Mercado Pago (supabase/functions/pagamento): o que cada assinatura e cada pagamento único gravam.
const fs = require('fs'); const path = require('path'); const { stripTypeScriptTypes } = require('module'); const assert = require('assert');
const ts = fs.readFileSync(path.join(__dirname, '../supabase/functions/pagamento/index.ts'), 'utf8');
const trecho = ts.slice(ts.indexOf('const UUID'), ts.indexOf('const MP =')).replace(/export function/g, 'function');
const { planoDaAssinatura, pacoteDoPagamento } = new Function(stripTypeScriptTypes(trecho) + '; return { planoDaAssinatura, pacoteDoPagamento };')();
const U = '0b8a6a3e-1f2d-4c5b-9a7e-123456789abc'; const ok = (c, m) => { assert.ok(c, m); console.log('✓ pagamento:', m); };

// assinatura mensal
const A = (status, ref) => planoDaAssinatura({ status, external_reference: ref });
ok(assert.deepStrictEqual(A('authorized', U + ':completo'), { uid: U, plano: 'completo', ativo: true }) === undefined, 'mensal autorizada liga o plano');
ok(A('paused', U + ':investidor').ativo === true, 'mensal pausada (cartão recusado, Mercado Pago tentando de novo) segue ativa');
ok(A('cancelled', U + ':completo').ativo === false, 'mensal cancelada desliga só esta origem');
ok(A('pending', U + ':completo') === null && A('authorized', U + ':gratis') === null && A('authorized', 'x:completo') === null && A('authorized') === null, 'mensal: pendente, plano inválido ou sem dono não grava');

// pagamento único (Pix, cartão parcelado, boleto)
const agora = Date.parse('2026-12-17T12:00:00Z'); const dia = 864e5;
const p1 = pacoteDoPagamento({ id: 11, status: 'approved', external_reference: U + ':investidor:12' }, null, agora);
ok(p1.ativo && p1.plano === 'investidor' && Math.round((Date.parse(p1.ate) - agora) / dia) === 360 && p1.ref === '11', 'pacote aprovado vale 12 meses a partir de hoje');
const p2 = pacoteDoPagamento({ id: 12, status: 'approved', external_reference: U + ':investidor:12' }, { ate: p1.ate, ref: '11' }, agora + 100 * dia);
ok(Math.round((Date.parse(p2.ate) - agora) / dia) === 720, 'renovar antes de vencer soma ao que faltava (não perde dias)');
ok(pacoteDoPagamento({ id: 11, status: 'approved', external_reference: U + ':investidor:12' }, { ate: p1.ate, ref: '11' }, agora) === null, 'o mesmo aviso de pagamento duas vezes não soma de novo');
ok(pacoteDoPagamento({ id: 11, status: 'refunded', external_reference: U + ':investidor:12' }, { ate: p1.ate, ref: '11' }, agora).ativo === false, 'estorno ou chargeback desliga o pacote');
ok(pacoteDoPagamento({ id: 11, status: 'refunded', external_reference: U + ':investidor:12' }, { ate: p1.ate, ref: '99' }, agora) === null, 'estorno de um pagamento antigo não desliga o pacote atual');
ok(pacoteDoPagamento({ id: 13, status: 'pending', external_reference: U + ':completo:12' }, null, agora) === null && pacoteDoPagamento({ id: 13, status: 'approved', external_reference: U + ':completo' }, null, agora) === null && pacoteDoPagamento({ id: 13, status: 'approved', external_reference: U + ':completo:99' }, null, agora) === null, 'pacote: Pix ainda não pago, sem meses ou meses fora do limite não grava');
