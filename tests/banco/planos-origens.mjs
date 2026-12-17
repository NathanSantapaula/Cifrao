// Roda schema.sql + migration 008 num Postgres embutido e confere o recálculo do plano por origens.
// Precisa do PGlite (Postgres em Node): PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/<arquivo>.mjs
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
  create or replace function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('aal', 'aal1') $$;
  create schema storage; create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid, bucket_id text, name text, owner uuid);
  create or replace function storage.foldername(name text) returns text[] language sql as $$ select string_to_array(name, '/') $$;
`);
const run = async (f) => { try { await db.exec(fs.readFileSync(f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '-- (pg_cron fora do teste)')); console.log('ok  ', f.split('/').pop()); } catch (e) { console.log('ERRO', f.split('/').pop(), e.message); process.exit(1); } };
await run(RAIZ + 'schema.sql');
await run(RAIZ + 'migrations/008_pagamento_automatico.sql');
await run(RAIZ + 'schema.sql'); // de novo, sem erro (schema já inclui a 008)
const U = '0b8a6a3e-1f2d-4c5b-9a7e-123456789abc', V = '1b8a6a3e-1f2d-4c5b-9a7e-123456789abc';
await q(`insert into auth.users values ($1, 'a@x.com'), ($2, 'b@x.com')`, [U, V]);
const plano = async (u) => (await q(`select plano, origem, valido_ate from public.assinaturas where user_id = $1`, [u])).rows[0];
const origem = (u, o, pl, ativo, ate) => q(`insert into public.assinaturas_origens (user_id, origem, plano, ativo, ate) values ($1,$2,$3,$4,$5)
  on conflict (user_id, origem) do update set plano = excluded.plano, ativo = excluded.ativo, ate = excluded.ate`, [u, o, pl, ativo, ate]);
let falhou = 0; const ok = (c, m) => { console.log(c ? '✓' : '✗', m); if (!c) falhou++; };

ok((await plano(U)).plano === 'gratis', 'conta nova começa no gratuito (gatilho do cadastro)');
await origem(U, 'loja', 'investidor', true, null); ok((await plano(U)).plano === 'investidor', 'compra na loja libera o Investidor');
await origem(U, 'mp_mensal', 'completo', true, null); ok((await plano(U)).plano === 'completo', 'assinatura no site do plano maior vence');
await origem(U, 'loja', 'gratis', false, null); ok((await plano(U)).plano === 'completo', 'fim da loja NÃO derruba o plano pago no site');
await origem(U, 'mp_mensal', 'completo', false, null); ok((await plano(U)).plano === 'gratis', 'sem nenhuma origem ativa, volta ao gratuito');
const futuro = new Date(Date.now() + 864e5 * 300).toISOString(), passado = new Date(Date.now() - 864e5).toISOString();
await origem(U, 'mp_pacote', 'investidor', true, futuro); const p = await plano(U);
ok(p.plano === 'investidor' && p.origem === 'mp_pacote' && p.valido_ate, 'pacote (Pix ou parcelado) libera com data de validade');
await origem(U, 'mp_pacote', 'investidor', true, passado); ok((await plano(U)).plano === 'gratis', 'pacote vencido não conta');
await origem(U, 'manual', 'completo', true, null); ok((await plano(U)).plano === 'completo', 'consultor liberou à mão (origem manual)');

// acesso do consultor: só Assessoria ativa e dentro da validade
await q(`insert into public.consultores (user_id) values ($1)`, [V]);
await q(`insert into public.planos (user_id, ano, dados) values ($1, 2026, '{}')`, [U]);
await db.exec(`grant usage on schema public to authenticated; grant select on all tables in schema public to authenticated;`);
const ve = async () => { await db.exec(`set role authenticated; set test.uid = '${V}';`); const n = (await q(`select count(*)::int n from public.planos`)).rows[0].n; await db.exec(`reset role; set test.uid = '';`); return n; };
ok(await ve() === 1, 'consultor lê o planejamento de quem tem Assessoria');
await origem(U, 'manual', 'gratis', false, null); await origem(U, 'mp_pacote', 'completo', true, futuro);
await q(`update public.assinaturas set valido_ate = $2 where user_id = $1`, [U, passado]); // validade passou e ninguém recalculou ainda
ok(await ve() === 0, 'Assessoria vencida: o consultor deixa de ler, mesmo antes do recálculo');
await db.exec(`set role authenticated; set test.uid = '${U}';`); await q(`select public.atualizar_meu_plano()`); await db.exec(`reset role;`);
ok((await plano(U)).plano === 'completo', 'o cliente recalcula ao entrar (pacote ainda válido volta a valer)');
let negado = false; try { await db.exec(`set role authenticated; set test.uid = '${U}';`); await q(`insert into public.assinaturas_origens (user_id, origem, plano) values ($1, 'manual', 'completo') on conflict do nothing`, [U]); } catch (e) { negado = true; } await db.exec(`reset role;`);
ok(negado, 'cliente não consegue se dar um plano (sem permissão de gravar a origem)');
process.exit(falhou ? 1 : 0);
