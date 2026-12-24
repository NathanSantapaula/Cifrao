// Teste grátis (migration 017): 7 dias de Investidor, uma vez por conta, sem derrubar plano pago.
// Precisa do PGlite (Postgres em Node): PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/teste-gratis.mjs
const { PGlite } = await import('file:///' + (process.env.PGLITE || 'E:/tools/pglite/node_modules/@electric-sql/pglite') + '/dist/index.js');
import fs from 'fs'; import { fileURLToPath } from 'url';
const RAIZ = fileURLToPath(new URL('../../supabase/', import.meta.url));
const db = new PGlite();
const q = (s, p) => db.query(s, p);
// o que o Supabase já tem: esquema auth, papéis, auth.uid() e storage
await db.exec(`
  create schema auth; create table auth.users (id uuid primary key, email text);
  create role anon; create role authenticated; create role service_role;
  create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create table auth.mfa_factors (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade, status text);
  create or replace function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('aal', coalesce(nullif(current_setting('test.aal', true), ''), 'aal1')) $$;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid, bucket_id text, name text, owner uuid);
  create or replace function storage.foldername(name text) returns text[] language sql as $$ select string_to_array(name, '/') $$;
`);
const run = async (f) => { try { await db.exec(fs.readFileSync(f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '-- (pg_cron fora do teste)')); console.log('ok  ', f.split('/').pop()); } catch (e) { console.log('ERRO', f.split('/').pop(), e.message); process.exit(1); } };
await run(RAIZ + 'schema.sql');
await run(RAIZ + 'migrations/017_teste_gratis.sql');
const ids = [0, 1, 2, 3].map((n) => `${n}b8a6a3e-1f2d-4c5b-9a7e-123456789abc`), [U, V, W, X] = ids; for (const i of ids) await q('insert into auth.users values ($1, $2)', [i, i.slice(0, 1) + '@x.com']);
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; };
const como = async (u, s) => { await db.exec(`set test.uid = '${u || ''}'; set role ${u ? 'authenticated' : 'anon'}`); try { return (await q(s)).rows; } catch (e) { return e.message; } finally { await db.exec("reset role; set test.uid = ''"); } };
const teste = async (u) => { const r = await como(u, 'select public.comecar_teste() t'); return Array.isArray(r) ? r[0].t : r; }, plano = async (u) => (await q('select plano, origem, valido_ate from public.assinaturas where user_id = $1', [u])).rows[0];
const dias = (d) => (new Date(d) - Date.now()) / 864e5;
const t = await teste(U); ok(t && Math.abs(dias(t) - 7) < .01, 'libera por 7 dias'); const p = await plano(U); ok(p.plano === 'investidor' && p.origem === 'teste' && p.valido_ate, 'a conta vira Investidor, com data para acabar');
ok((await teste(U)) === null, 'só uma vez por conta');
await q("update public.assinaturas_origens set ate = now() - interval '1 minute' where user_id = $1", [U]); await como(U, 'select public.atualizar_meu_plano()'); ok((await plano(U)).plano === 'gratis', 'acabou o prazo: volta ao gratuito'); ok((await teste(U)) === null, 'teste vencido não recomeça');
await q("insert into public.assinaturas_origens (user_id, origem, plano) values ($1, 'manual', 'completo')", [V]); ok((await teste(V)) === null && (await plano(V)).plano === 'completo', 'quem já paga não troca o plano pelo teste');
await teste(W); await q("insert into public.assinaturas_origens (user_id, origem, plano) values ($1, 'manual', 'investidor')", [W]); ok((await plano(W)).origem === 'manual' && !(await plano(W)).valido_ate, 'pagou durante o teste: vale o pago, sem data para acabar');
ok(/permission denied/.test(await teste(null)), 'sem login não começa');
const forja = await como(X, `insert into public.assinaturas_origens (user_id, origem, plano) values ('${X}', 'teste', 'completo') returning 1`); ok(typeof forja === 'string' && (await plano(X)).plano === 'gratis', 'o cliente não grava o próprio plano');
await q("insert into auth.mfa_factors (user_id, status) values ($1, 'verified')", [X]); ok((await teste(X)) === null, 'com 2FA pendente não começa');
await q('delete from auth.mfa_factors'); await q("delete from public.assinaturas_origens where user_id = $1", [X]); await q("insert into public.assinaturas (user_id, plano, status) values ($1, 'completo', 'ativo') on conflict (user_id) do update set plano = 'completo'", [X]); ok((await teste(X)) === null && (await plano(X)).plano === 'completo', 'conta paga antiga, sem origem gravada, não é rebaixada');
await run(RAIZ + 'schema.sql'); await run(RAIZ + 'migrations/017_teste_gratis.sql'); ok(true, 'schema e migration rodam de novo com testes gravados');
process.exit(falhou ? 1 : 0);
