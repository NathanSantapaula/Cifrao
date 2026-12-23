// conta_existe (migration 016): resposta certa, limite por endereço e tabela fechada.
// Precisa do PGlite (Postgres em Node): PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/conta-existe.mjs
const { PGlite } = await import('file:///' + (process.env.PGLITE || 'E:/tools/pglite/node_modules/@electric-sql/pglite') + '/dist/index.js');
import fs from 'fs'; import { fileURLToPath } from 'url';
const db = new PGlite(); await db.exec(`create schema auth; create table auth.users (id uuid primary key default gen_random_uuid(), email text, encrypted_password text); create role anon; create role authenticated;
  insert into auth.users (email, encrypted_password) values ('ana@x.com', '$2a$x'), ('bia@x.com', null);`);
const sql = fs.readFileSync(fileURLToPath(new URL('../../supabase/migrations/016_conta_existe.sql', import.meta.url)), 'utf8'); await db.exec(sql); await db.exec(sql); await db.exec('grant usage on schema public to anon');
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; };
const de = async (ip, mail, forjado = '') => { await db.exec(`set role anon; set request.headers = '${JSON.stringify({ 'cf-connecting-ip': ip, 'x-forwarded-for': forjado })}'`); try { return (await db.query('select public.conta_existe($1) r', [mail])).rows[0].r; } finally { await db.exec('reset role'); } };
ok(await de('1.1.1.1', ' ANA@x.com'.trim()) === 'senha', 'conta com senha, sem ligar para maiúsculas');
ok(await de('1.1.1.1', 'bia@x.com') === 'social', 'conta só com Google ou Apple');
ok(await de('1.1.1.1', 'ze@x.com') === 'nao', 'e-mail sem conta');
ok(await de('1.1.1.1', "x' or 1=1") === null, 'texto que não é e-mail fica sem resposta');
for (let i = 0; i < 17; i++) await de('1.1.1.1', `t${i}@x.com`, `9.9.9.${i}`);
ok(await de('1.1.1.1', 'ana@x.com', '8.8.8.8') === null, 'passou de 20 na hora: sem resposta, mesmo com endereço forjado');
ok(await de('2.2.2.2', 'ana@x.com') === 'senha', 'outro endereço continua funcionando');
let e = ''; await db.exec('set role anon'); try { await db.query('select * from public.conta_consultas'); } catch (x) { e = x.message; } await db.exec('reset role'); ok(/permission denied/.test(e), 'ninguém de fora lê as consultas');
ok(!(await db.query('select origem from public.conta_consultas')).rows.some((r) => /1\.1\.1\.1/.test(r.origem)), 'o endereço não fica guardado, só o resumo');
process.exit(falhou ? 1 : 0);
