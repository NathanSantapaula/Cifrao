// Mesma conta em dois aparelhos (celular e computador): store.js de verdade, em dois contextos separados, contra um Supabase de mentira em memória
'use strict';
const fs = require('fs'); const vm = require('vm'); const path = require('path');
const E = require('../src/nucleo/engine.js');
let ruim = 0; const ok = (c, m) => { if (!c) { ruim++; console.log('✗ ' + m); } else console.log('✓ ' + m); };
const copia = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
// o jsonb do Postgres devolve as chaves noutra ordem: aqui, em ordem inversa
const jsonb = (x) => (Array.isArray(x) ? x.map(jsonb) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().reverse().map((k) => [k, jsonb(x[k])])) : x);
const banco = { perfis: [], planos: [], assinaturas: [], consultores: [], recomendacoes: [] };
function consulta(t) {
  const q = { op: 'select', filtros: [], um: false, volta: false };
  const roda = () => {
    const casa = (l) => q.filtros.every((f) => f(l)); const T = banco[t]; let r = [];
    if (q.op === 'select') r = T.filter(casa);
    if (q.op === 'update') { r = T.filter(casa); r.forEach((l) => Object.assign(l, copia(q.v))); }
    if (q.op === 'insert') { if (T.some((l) => l.user_id === q.v.user_id && l.ano === q.v.ano)) return { data: null, error: { code: '23505' } }; const l = copia(q.v); T.push(l); r = [l]; }
    if (q.op === 'upsert') { let l = T.find((x) => x.user_id === q.v.user_id && x.ano === q.v.ano); if (l) Object.assign(l, copia(q.v)); else { l = Object.assign({ criado_em: '2026-01-01' }, copia(q.v)); T.push(l); } r = [l]; }
    if (q.op === 'delete') { banco[t] = T.filter((l) => !casa(l)); r = []; }
    r = r.map((l) => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, jsonb(copia(v))]))); return { data: q.um ? r[0] || null : r, error: null };
  };
  const o = { select() { return o; }, update(v) { q.op = 'update'; q.v = v; return o; }, insert(v) { q.op = 'insert'; q.v = v; return o; }, upsert(v) { q.op = 'upsert'; q.v = v; return o; }, delete() { q.op = 'delete'; return o; },
    eq(k, v) { q.filtros.push((l) => l[k] === v); return o; }, in(k, vs) { q.filtros.push((l) => vs.includes(l[k])); return o; }, order() { return o; }, maybeSingle() { q.um = true; return o; }, single() { q.um = true; return o; }, then(f, g) { return Promise.resolve().then(roda).then(f, g); } };
  return o;
}
let relogio = Date.parse('2026-12-26T10:00:00Z');
function aparelho() {
  class Agora extends Date { constructor(...a) { if (a.length) super(...a); else super(relogio += 1000); } }
  const win = { FP_CONFIG: { supabase: { url: 'https://x', anonKey: 'k' } }, supabase: { createClient: () => ({ from: consulta, rpc: async () => ({ data: null, error: null }), auth: { getSession: async () => ({ data: {} }), onAuthStateChange() {} } }) } };
  const ctx = vm.createContext({ window: win, FPEngine: E, localStorage: { getItem: () => null, setItem() {}, removeItem() {}, length: 0 }, document: {}, location: { origin: '', pathname: '' }, console, Date: Agora, setTimeout, URL });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/nucleo/store.js'), 'utf8') + '\n;this.Store = Store;', ctx); return ctx.Store;
}
(async () => {
  const eu = { id: 'u1', email: 'a@b.c' }; const L = (id, v) => ({ id, desc: 'x' + id, valor: v });
  banco.perfis.push({ user_id: 'u1', nome: 'Ana', email: 'a@b.c', whatsapp: '', criado_em: '2026-01-01', atualizado_em: '2026-01-01', dados: { prefs: { tema: 'light', sons: true }, objetivos: [{ id: 'o1', valor: 100 }], carteira: [{ k: 'CDB', alvo: 50 }, { k: 'FII', alvo: 50 }], pluggyItens: [{ id: 'p1' }] } });
  banco.planos.push({ user_id: 'u1', ano: 2026, atualizado_em: '2026-01-01', dados: { year: 2026, settings: { metaAporte: 10 }, lancamentos: [L(1, 5)] } });
  const cel = aparelho(); const pc = aparelho(); await cel.init(); await pc.init();
  const c = await cel.loadAll(eu); const p = await pc.loadAll(eu);
  ok(await pc.novidades(eu).then((n) => !Object.keys(n.planos).length && !n.perfil && !n.sairam.length), 'nada mudou: nada a buscar');
  // celular anota um gasto e cria um sonho; o computador, aberto, recebe
  c.planos[2026].lancamentos.push(L(2, 30)); await cel.savePlan(2026, c.planos[2026], eu);
  c.perfil.objetivos.push({ id: 'o2', valor: 900 }); c.perfil.prefs.sons = false; await cel.saveProfile(copia(c.perfil), eu);
  let n = await pc.novidades(eu);
  ok(n.planos[2026] && n.planos[2026].dados.lancamentos.length === 2, 'gasto do celular chega ao computador aberto');
  ok(n.perfil && n.perfil.dados.objetivos.length === 2 && n.perfil.dados.prefs.sons === false, 'sonho e preferência do celular chegam ao computador');
  ok(E.juntarPlano(n.perfil.base, p.perfil, n.perfil.dados).conflitos === 0, 'a ordem das chaves do banco não vira conflito');
  ok(await pc.novidades(eu).then((x) => !x.perfil && !Object.keys(x.planos).length), 'a mesma novidade não chega duas vezes');
  p.perfil = n.perfil.dados;
  // os dois mexem no perfil ao mesmo tempo, em coisas diferentes: nada se perde
  const a = copia(c.perfil); a.carteira.find((x) => x.k === 'CDB').alvo = 70; await cel.saveProfile(a, eu);
  const b = copia(p.perfil); b.carteira.find((x) => x.k === 'FII').alvo = 20; b.prefs.tema = 'oled'; b.objetivos.find((x) => x.id === 'o1').valor = 555;
  const r = await pc.saveProfile(b, eu); const d = banco.perfis[0].dados; const alvo = (k) => d.carteira.find((x) => x.k === k).alvo;
  ok(alvo('CDB') === 70 && alvo('FII') === 20, 'alvos mudados nos dois aparelhos: valem os dois'); ok(d.prefs.tema === 'oled' && d.prefs.sons === false && d.objetivos.find((x) => x.id === 'o1').valor === 555, 'preferência e sonho continuam');
  ok(r && r.juntou && r.conflitos === 0, 'a tela é avisada da junção, sem conflito');
  // conexão do banco: cópia antiga não apaga; desligar de propósito tira
  n = await cel.novidades(eu); const x = n.perfil.dados; x.pluggyItens = []; await cel.saveProfile(copia(x), eu); ok(banco.perfis[0].dados.pluggyItens.length === 1, 'cópia sem a conexão não desliga o banco');
  x.pluggyRemovidos = ['p1']; x.pluggyItens = []; await cel.saveProfile(copia(x), eu); ok(!banco.perfis[0].dados.pluggyItens.length, 'desconectar de propósito vale');
  await pc.saveProfile(copia(b), eu); ok(!banco.perfis[0].dados.pluggyItens.length, 'e o outro aparelho não traz a conexão de volta');
  // ano apagado num aparelho some do outro
  await cel.deletePlan(2026, eu); n = await pc.novidades(eu); ok(n.sairam.join() === '2026', 'ano apagado no celular é avisado ao computador');
  process.exit(ruim ? 1 : 0);
})().catch((e) => { console.log('✗', e); process.exit(1); });
