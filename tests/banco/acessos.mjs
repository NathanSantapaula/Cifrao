// Migration 022: cada um vê e fecha só as sessões da própria conta.
// PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/acessos.mjs
const { PGlite } = await import('file:///' + (process.env.PGLITE || 'E:/tools/pglite/node_modules/@electric-sql/pglite') + '/dist/index.js');
import fs from 'fs'; import { fileURLToPath } from 'url';
const R = fileURLToPath(new URL('../../supabase/', import.meta.url)); const db = new PGlite(); const q = (s, p) => db.query(s, p);
await db.exec(`
  create schema auth; create table auth.users (id uuid primary key, email text);
  create table auth.mfa_factors (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade, status text);
  create table auth.sessions (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade, created_at timestamptz default now(), updated_at timestamptz, refreshed_at timestamp, not_after timestamptz, user_agent text, ip inet);
  create role anon; create role authenticated; create role service_role;
  create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create or replace function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('aal', 'aal1', 'session_id', current_setting('test.sid', true)) $$;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid, bucket_id text, name text, owner uuid); alter table storage.objects enable row level security;
  create or replace function storage.foldername(name text) returns text[] language sql as $$ select string_to_array(name, '/') $$;`);
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; };
for (const f of ['schema.sql', 'migrations/022_acessos.sql', 'migrations/022_acessos.sql'])
  try { await db.exec(fs.readFileSync(R + f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '')); } catch (e) { console.log('✗ ERRO', f, e.message); process.exit(1); }
await db.exec('grant usage on schema public to authenticated, anon');
const [A, B] = [0, 2].map((n) => `${n}b8a6a3e-1f2d-4c5b-9a7e-123456789abc`), s = (n) => `${n}aaaaaaa-1f2d-4c5b-9a7e-123456789abc`; for (const u of [A, B]) await q('insert into auth.users values ($1, $2)', [u, u[0] + '@x.com']);
await q(`insert into auth.sessions (id, user_id, user_agent, ip, not_after) values ('${s(1)}', '${A}', 'iPhone', '1.2.3.4', null), ('${s(2)}', '${A}', 'Windows', null, null), ('${s(3)}', '${A}', 'velha', null, now() - interval '1 day'), ('${s(4)}', '${B}', 'outra conta', null, null)`);
const como = async (u, sid, x) => { await db.exec(`set test.uid = '${u || ''}'; set test.sid = '${sid || ''}'; set role ${u ? 'authenticated' : 'anon'}`); try { return (await q(x)).rows; } catch (e) { return e.message; } finally { await db.exec('reset role'); } };
let r = await como(A, s(1), 'select * from public.meus_acessos()'); ok(r.length === 2 && r[0].agente === 'iPhone' && r[0].atual && !r[1].atual && !('ip' in r[0]), 'vê só as próprias sessões abertas, a atual primeiro e sem IP');
ok(typeof (await como(null, '', 'select * from public.meus_acessos()')) === 'string' && typeof (await como(null, '', `select public.encerrar_acesso('${s(2)}')`)) === 'string', 'visitante não vê nem fecha');
ok((await como(B, s(4), `select public.encerrar_acesso('${s(2)}') f`))[0].f === false && (await como(A, s(1), `select public.encerrar_acesso('${s(1)}') f`))[0].f === false, 'não fecha a sessão de outra conta nem a atual');
ok((await como(A, s(1), `select public.encerrar_acesso('${s(2)}') f`))[0].f === true && (await como(A, s(1), 'select * from public.meus_acessos()')).length === 1 && (await q('select 1 from auth.sessions')).rows.length === 3, 'fecha só a escolhida');
await q('insert into auth.mfa_factors (user_id, status) values ($1, $2)', [A, 'verified']); ok(typeof (await como(A, s(1), 'select * from public.meus_acessos()')) === 'string', 'com duas etapas ligadas, exige o código');
if (falhou) process.exit(1);
