// Migration 020: qualquer visita soma 1 a uma tela conhecida, sem dizer quem; só o consultor lê os totais.
// PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/funil.mjs
const { PGlite } = await import('file:///' + (process.env.PGLITE || 'E:/tools/pglite/node_modules/@electric-sql/pglite') + '/dist/index.js');
import fs from 'fs'; import { fileURLToPath } from 'url';
const R = fileURLToPath(new URL('../../supabase/', import.meta.url)); const db = new PGlite(); const q = (s, p) => db.query(s, p);
await db.exec(`
  create schema auth; create table auth.users (id uuid primary key, email text);
  create table auth.mfa_factors (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade, status text);
  create role anon; create role authenticated; create role service_role;
  create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create or replace function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('aal', 'aal1') $$;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid, bucket_id text, name text, owner uuid); alter table storage.objects enable row level security;
  create or replace function storage.foldername(name text) returns text[] language sql as $$ select string_to_array(name, '/') $$;`);
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; };
for (const f of ['schema.sql', 'migrations/020_funil.sql', 'migrations/020_funil.sql'])
  try { await db.exec(fs.readFileSync(R + f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '')); } catch (e) { console.log('✗ ERRO', f, e.message); process.exit(1); }
await db.exec('grant usage on schema public to authenticated, anon');
const [A, C] = [0, 2].map((n) => `${n}b8a6a3e-1f2d-4c5b-9a7e-123456789abc`); for (const u of [A, C]) await q('insert into auth.users values ($1, $2)', [u, u[0] + '@x.com']); await q('insert into public.consultores values ($1)', [C]);
const como = async (u, s) => { await db.exec(`set test.uid = '${u || ''}'; set role ${u ? 'authenticated' : 'anon'}`); try { return (await q(s)).rows; } catch (e) { return e.message; } finally { await db.exec('reset role'); } };
for (const u of [null, null, A]) await como(u, "select public.funil_conta('oferta')"); await como(null, "select public.funil_conta('inventada')"); await como(null, 'select public.funil_conta(null)');
let r = await como(C, 'select * from public.funil_le(30)'); ok(r.length === 1 && r[0].passo === 'oferta' && +r[0].n === 3, 'soma visitante e conta; tela desconhecida não entra');
for (const [u, n] of [[A, 'cliente'], [null, 'visitante']]) { ok(typeof (await como(u, 'select * from public.funil_le(30)')) === 'string', n + ' não lê os totais'); ok(typeof (await como(u, 'select * from public.funil')) === 'string' && typeof (await como(u, "insert into public.funil values (current_date, 'oferta', 999)")) === 'string', n + ' não mexe na tabela'); }
await q("update public.funil set dia = dia - 40"); ok((await como(C, 'select * from public.funil_le(30)')).length === 0 && (await como(C, 'select * from public.funil_le(90)')).length === 1, 'respeita o período');
ok((await q("select column_name from information_schema.columns where table_name = 'funil'")).rows.map((x) => x.column_name).sort().join() === 'dia,n,passo', 'a tabela não guarda quem foi');
if (falhou) process.exit(1);
