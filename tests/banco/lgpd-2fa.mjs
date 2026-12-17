// Roda schema + 003 + 005 + 006 + 008 + 009 num Postgres embutido e confere: LGPD da 003 e a exigência do código (2FA) da 009.
// Precisa do PGlite (Postgres em Node): PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/<arquivo>.mjs
const { PGlite } = await import('file:///' + (process.env.PGLITE || 'E:/tools/pglite/node_modules/@electric-sql/pglite') + '/dist/index.js');
import fs from 'fs'; import { fileURLToPath } from 'url';
const RAIZ = fileURLToPath(new URL('../../supabase/', import.meta.url));
const db = new PGlite(); const q = (s, p) => db.query(s, p);
await db.exec(`
  create schema auth; create table auth.users (id uuid primary key, email text);
  create table auth.mfa_factors (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade, status text);
  create role anon; create role authenticated; create role service_role;
  create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create or replace function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('aal', coalesce(nullif(current_setting('test.aal', true), ''), 'aal1')) $$;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid, bucket_id text, name text, owner uuid); alter table storage.objects enable row level security;
  create or replace function storage.foldername(name text) returns text[] language sql as $$ select string_to_array(name, '/') $$;
`);
const M = RAIZ;
for (const f of ['schema.sql', 'migrations/003_lgpd_seguranca.sql', 'migrations/005_pluggy_itens.sql', 'migrations/006_assessoria_mensagens.sql', 'migrations/008_pagamento_automatico.sql', 'migrations/009_verificacao_duas_etapas.sql', 'migrations/009_verificacao_duas_etapas.sql'])
  try { await db.exec(fs.readFileSync(M + f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '-- (pg_cron fora do teste)')); console.log('ok  ', f); } catch (e) { console.log('ERRO', f, e.message); process.exit(1); }
await db.exec(`grant usage on schema public, storage to authenticated; grant select, insert, update, delete on all tables in schema public to authenticated; grant select, insert, delete on storage.objects to authenticated;`);
const U = '0b8a6a3e-1f2d-4c5b-9a7e-123456789abc', V = '1b8a6a3e-1f2d-4c5b-9a7e-123456789abc';
await q(`insert into auth.users values ($1, 'cliente@x.com'), ($2, 'consultor@x.com')`, [U, V]);
await q(`insert into public.consultores (user_id) values ($1)`, [V]);
await q(`insert into public.planos (user_id, ano, dados) values ($1, 2026, '{}')`, [U]);
await q(`insert into public.assinaturas_origens (user_id, origem, plano) values ($1, 'manual', 'completo') on conflict (user_id, origem) do update set plano = 'completo', ativo = true`, [U]);
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; };
const como = async (uid, aal, fn) => { await db.exec(`set role authenticated; set test.uid = '${uid}'; set test.aal = '${aal}';`); try { return await fn(); } catch (e) { return { erro: e.message }; } finally { await db.exec(`reset role; set test.uid = ''; set test.aal = '';`); } };
const n = async (uid, aal) => como(uid, aal, async () => (await q(`select count(*)::int n from public.planos`)).rows[0].n);

// 003: LGPD
await q(`insert into public.perfis (user_id, email, nome, dados) values ($1, 'falso@golpe.com', 'Ana', '{}')`, [U]);
ok((await q(`select email from public.perfis where user_id = $1`, [U])).rows[0].email === 'cliente@x.com', '003: o e-mail do perfil é sempre o da conta de login');
let r = await como(U, 'aal1', () => q(`update public.perfis set nome = $2 where user_id = $1`, [U, 'x'.repeat(201)]));
ok(!!r.erro, '003: nome com mais de 200 caracteres é recusado');
// 009: sem 2FA ligado, nada muda
ok(await n(U, 'aal1') === 1, '009: sem verificação ligada, a senha basta (vê o próprio planejamento)');
ok(await n(V, 'aal1') === 1, '009: consultor sem verificação ligada lê o cliente Assessoria');
// liga o 2FA do cliente
await q(`insert into auth.mfa_factors (user_id, status) values ($1, 'unverified')`, [U]);
ok(await n(U, 'aal1') === 1, '009: fator ainda não confirmado não muda nada');
await q(`update auth.mfa_factors set status = 'verified' where user_id = $1`, [U]);
ok(await n(U, 'aal1') === 0, '009: com verificação ligada, só a senha não lê nada');
r = await como(U, 'aal1', () => q(`insert into public.planos (user_id, ano, dados) values ($1, 2027, '{}')`, [U])); ok(!!r.erro, '009: só a senha também não grava');
r = await como(U, 'aal1', () => q(`select public.excluir_minha_conta()`)); ok(!!r.erro, '009: só a senha não consegue excluir a conta');
ok(await n(U, 'aal2') === 1, '009: com o código (aal2), lê normalmente');
ok(await n(V, 'aal1') === 1, '009: o 2FA do cliente não bloqueia o consultor (é a sessão de quem lê que conta)');
await q(`insert into auth.mfa_factors (user_id, status) values ($1, 'verified')`, [V]);
ok(await n(V, 'aal1') === 0 && await n(V, 'aal2') === 1, '009: consultor com verificação ligada precisa do código dele');
r = await como(U, 'aal1', () => q(`select public.atualizar_meu_plano()`)); ok(!r.erro, '009: recálculo do plano sem código não dá erro (só não faz nada)');
r = await como(U, 'aal2', () => q(`select public.excluir_minha_conta()`)); console.log('   ', r.erro || ''); ok(!r.erro, '003/009: com o código, excluir a conta funciona');
ok((await q(`select count(*)::int n from public.planos where user_id = $1`, [U])).rows[0].n === 0 && (await q(`select count(*)::int n from public.perfis where user_id = $1`, [U])).rows[0].n === 0, '003: excluir apaga perfil e planejamentos em cascata');
process.exit(falhou ? 1 : 0);
