// Migrations 019 e 021: fora da Assessoria, o consultor só recebe cadastro e diagnóstico; o perfil completo só com a Assessoria ativa.
// PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/consultor-minimo.mjs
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
for (const f of ['schema.sql', 'migrations/019_consultor_ve_so_o_necessario.sql', 'migrations/019_consultor_ve_so_o_necessario.sql', 'migrations/021_indicado_por.sql', 'migrations/021_indicado_por.sql'])
  try { await db.exec(fs.readFileSync(R + f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '')); } catch (e) { console.log('✗ ERRO', f, e.message); process.exit(1); }
await db.exec('grant usage on schema public, storage to authenticated, anon; grant select, insert, update, delete on all tables in schema public to authenticated; grant select, delete on storage.objects to authenticated;');
const [A, B, C] = [0, 1, 2].map((n) => `${n}b8a6a3e-1f2d-4c5b-9a7e-123456789abc`); // A: Investidor, B: Assessoria, C: consultor
for (const u of [A, B, C]) await q('insert into auth.users values ($1, $2)', [u, u[0] + '@x.com']); await q('insert into public.consultores values ($1)', [C]);
for (const u of [A, B]) await q('insert into public.perfis (user_id, nome, dados) values ($1, $2, $3)', [u, 'Nome' + u[0], JSON.stringify({ patrimonioInicial: 1000, onboarded: true, indicadoPor: { codigo: 'ABC234' }, capturados: [{ valor: 45 }], pluggyItens: [{ contas: [{ saldo: 999 }] }], carteira: [{ k: 'PETR4' }] })]);
await q("insert into public.assinaturas_origens (user_id, origem, plano) values ($1, 'manual', 'investidor'), ($2, 'manual', 'completo')", [A, B]);
await q("insert into storage.objects values (gen_random_uuid(), 'assessoria', $1), (gen_random_uuid(), 'assessoria', $2)", [A + '/r.pdf', B + '/r.pdf']);
const como = async (u, s) => { await db.exec(`set test.uid = '${u || ''}'; set role ${u ? 'authenticated' : 'anon'}`); try { return (await q(s)).rows; } catch (e) { return e.message; } finally { await db.exec("reset role; set test.uid = ''"); } };
let r = await como(C, 'select user_id from public.perfis'); ok(r.length === 1 && r[0].user_id === B, 'o consultor lê o perfil inteiro só de quem tem a Assessoria');
r = await como(C, 'select * from public.clientes_lista()'); const a = r.find((x) => x.user_id === A).dados;
ok(r.length === 2 && a.patrimonioInicial === 1000 && a.onboarded === true, 'a lista traz cadastro e diagnóstico de todos'); ok(a.indicadoPor.codigo === 'ABC234', 'a lista traz o código de quem indicou (021)'); ok(!a.capturados && !a.pluggyItens && !a.carteira, 'a lista não traz gastos, saldos nem carteira');
ok(typeof (await como(A, 'select * from public.clientes_lista()')) === 'string', 'cliente não consegue listar clientes'); ok(typeof (await como(null, 'select * from public.clientes_lista()')) === 'string', 'visitante também não');
ok((await como(A, 'select dados from public.perfis'))[0].dados.pluggyItens.length === 1, 'o dono continua vendo tudo o que é dele');
await q("update public.assinaturas_origens set ativo = false where user_id = $1", [B]); ok((await como(C, 'select user_id from public.perfis')).length === 0, 'acabou a Assessoria: o consultor perde o acesso na hora');
await como(A, "delete from storage.objects where bucket_id = 'assessoria'"); r = (await q('select name from storage.objects')).rows; ok(r.length === 1 && r[0].name.startsWith(B), 'cada um apaga só os próprios arquivos');
if (falhou) process.exit(1);
