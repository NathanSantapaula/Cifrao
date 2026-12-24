// Regra do webhook das lojas (supabase/functions/loja): que plano cada evento do RevenueCat grava.
const fs = require('fs'); const path = require('path'); const { stripTypeScriptTypes } = require('module'); const assert = require('assert');
const ts = fs.readFileSync(path.join(__dirname, '../supabase/functions/loja/index.ts'), 'utf8');
const trecho = ts.slice(ts.indexOf('const RANK'), ts.indexOf('Deno.serve')).replace(/\bexport /g, '');
const planoDoEvento = new Function(stripTypeScriptTypes(trecho) + '; return planoDoEvento;')();
const casos = [
  [{ type: 'INITIAL_PURCHASE', entitlement_ids: ['investidor'] }, 'investidor'],
  [{ type: 'INITIAL_PURCHASE', entitlement_ids: ['organizacao'] }, 'organizacao'],
  [{ type: 'RENEWAL', entitlement_ids: ['investidor', 'completo'] }, 'completo'],
  [{ type: 'EXPIRATION', entitlement_ids: ['completo'] }, 'gratis'],
  [{ type: 'CANCELLATION', entitlement_ids: ['completo'] }, null],
  [{ type: 'INITIAL_PURCHASE', entitlement_ids: ['outro'] }, null],
  [{ type: 'TEST' }, null],
];
for (const [ev, esperado] of casos) { assert.strictEqual(planoDoEvento(ev), esperado, JSON.stringify(ev)); console.log('✓ loja:', ev.type, '->', esperado); }
