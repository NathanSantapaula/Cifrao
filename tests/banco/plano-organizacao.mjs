// Plano Organizador pago (migration 018): o banco aceita, respeita a ordem dos planos e não dá família.
// Precisa do PGlite (Postgres em Node): PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/plano-organizacao.mjs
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
await run(RAIZ + 'schema.sql'); await run(RAIZ + 'migrations/018_plano_organizacao.sql');
const ids = [0, 1, 2].map((n) => `${n}b8a6a3e-1f2d-4c5b-9a7e-123456789abc`), [U, V, W] = ids; for (const i of ids) await q('insert into auth.users values ($1, $2)', [i, i.slice(0, 1) + '@x.com']);
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; }, plano = async (u) => (await q('select plano from public.assinaturas where user_id = $1', [u])).rows[0].plano;
const grava = (u, o, p) => q('insert into public.assinaturas_origens (user_id, origem, plano) values ($1, $2, $3) on conflict (user_id, origem) do update set plano = excluded.plano', [u, o, p]);
await grava(U, 'loja', 'organizacao'); ok((await plano(U)) === 'organizacao', 'compra do Organizador vale');
await grava(U, 'manual', 'investidor'); ok((await plano(U)) === 'investidor', 'com duas origens, vale o plano maior');
await q("update public.assinaturas_origens set ativo = false where user_id = $1 and origem = 'manual'", [U]); ok((await plano(U)) === 'organizacao', 'acabou o maior: volta para o Organizador, não para sem plano');
await q("update public.assinaturas_origens set ativo = false where user_id = $1", [U]); ok((await plano(U)) === 'gratis', 'acabou tudo: sem plano');
await grava(V, 'manual', 'organizacao'); await q("insert into public.familia_ligacoes (dono, membro, codigo_hash, expira_em, aceito_em) values ($1, $2, repeat('a', 64), now() + interval '7 days', now())", [V, W]).catch(async () => console.log('   colunas:', (await q("select column_name from information_schema.columns where table_name = 'familia_ligacoes'")).rows.map((r) => r.column_name).join()));
await grava(W, 'loja_familia', 'completo'); ok((await plano(W)) === 'gratis', 'quem convida com o Organizador não dá plano de família');
await q("insert into public.assinaturas_origens (user_id, origem, plano) values ($1, 'manual', 'xis')", [W]).then(() => ok(false, 'plano inválido')).catch(() => ok(true, 'plano inválido é recusado'));
await run(RAIZ + 'schema.sql'); await run(RAIZ + 'migrations/018_plano_organizacao.sql'); ok(true, 'roda de novo com dados gravados');
process.exit(falhou ? 1 : 0);
