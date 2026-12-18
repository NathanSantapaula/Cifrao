// Roda schema.sql (que já inclui a 012) duas vezes num Postgres embutido e confere o "Juntar contas" da Família:
// convite só com Assessoria, aceitar pelo código, leitura nos dois sentidos, ninguém grava no plano do outro, 2FA e desfazer.
// Precisa do PGlite (Postgres em Node): PGLITE=<pasta do pacote @electric-sql/pglite> node tests/banco/familia.mjs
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
for (const f of ['schema.sql', 'schema.sql', 'migrations/012_familia_contas.sql', 'migrations/013_familia_plano.sql', 'migrations/014_familia_consultor.sql'])
  try { await db.exec(fs.readFileSync(RAIZ + f, 'utf8').replace(/^(create extension if not exists pg_cron|select cron.).*$/gm, '-- (pg_cron fora do teste)')); console.log('ok  ', f); } catch (e) { console.log('ERRO', f, e.message); process.exit(1); }
await db.exec(`grant usage on schema public to authenticated; grant select, insert, update, delete on all tables in schema public to authenticated;
  revoke insert, update on public.familia_ligacoes from authenticated;`);
const A = '0b8a6a3e-1f2d-4c5b-9a7e-123456789abc', B = '1b8a6a3e-1f2d-4c5b-9a7e-123456789abc', C = '2b8a6a3e-1f2d-4c5b-9a7e-123456789abc';
await q(`insert into auth.users values ($1, 'a@x.com'), ($2, 'b@x.com'), ($3, 'c@x.com')`, [A, B, C]);
for (const [u, n] of [[A, 'Ana'], [B, 'Bruno'], [C, 'Caio']]) { await q(`insert into public.perfis (user_id, nome) values ($1, $2)`, [u, n]); await q(`insert into public.planos (user_id, ano, dados) values ($1, 2026, '{}')`, [u]); }
const assessoria = (u, sim) => q(`insert into public.assinaturas_origens (user_id, origem, plano, ativo) values ($1, 'manual', 'completo', $2) on conflict (user_id, origem) do update set ativo = excluded.ativo`, [u, sim]);
let falhou = 0; const ok = (c, m, x) => { console.log(c ? '✓' : '✗', m, c || x === undefined ? '' : JSON.stringify(x)); if (!c) falhou++; };
const como = async (uid, fn, aal = 'aal1') => { await db.exec(`set role authenticated; set test.uid = '${uid}'; set test.aal = '${aal}';`); try { return await fn(); } catch (e) { return { erro: e.message }; } finally { await db.exec(`reset role; set test.uid = ''; set test.aal = '';`); } };
const ve = (uid, aal) => como(uid, async () => (await q(`select user_id from public.planos order by user_id`)).rows.map((r) => r.user_id), aal);
const conv = (uid) => como(uid, async () => (await q(`select public.familia_convidar() c`)).rows[0].c);
const aceita = (uid, c, conf = true) => como(uid, async () => { const r = (await q(`select public.familia_aceitar($1, $2) r`, [c, conf])).rows[0].r; if (r.erro) throw new Error(r.erro); return r.nome; });

let r = await conv(A); ok(r.erro && /Assessoria/.test(r.erro), 'sem Assessoria não dá para convidar', r);
await assessoria(A, true);
const cod = await conv(A); ok(/^[A-HJ-NP-Z2-9]{8}$/.test(cod), 'com Assessoria o convite devolve um código curto de 8 letras (sem 0, O, 1, I, L)', cod);
ok(!(await q(`select 1 from public.familia_ligacoes where codigo_hash = $1`, [cod])).rows.length, 'o banco guarda só o resumo do código, nunca o código');
ok((await ve(B)).join() === B, 'antes de aceitar, Bruno só vê o próprio plano');
r = await aceita(A, cod); ok(r.erro && /seu/.test(r.erro), 'quem convidou não aceita o próprio convite', r);
r = await aceita(B, 'AAAA2222'); ok(r.erro && /inválido/.test(r.erro), 'código errado é recusado', r);
r = await aceita(B, cod.toLowerCase().replace(/(.{4})/, '$1-'), false); ok(r === 'Ana' && (await q(`select membro from public.familia_ligacoes`)).rows[0].membro === null, 'ver o convite (com minúsculas e traço) mostra quem convidou sem aceitar', r);
r = await aceita(B, cod); ok(r === 'Ana', 'Bruno aceita e fica sabendo que é a Ana', r);
r = await aceita(C, cod); ok(r.erro, 'o mesmo link não serve de novo (outra pessoa)', r);
ok((await ve(B)).sort().join() === [A, B].sort().join(), 'Bruno lê o plano da Ana');
ok((await ve(A)).sort().join() === [A, B].sort().join(), 'Ana lê o plano do Bruno (nos dois sentidos)');
ok((await ve(C)).join() === C, 'Caio, de fora, não lê ninguém');
r = await como(B, async () => (await q(`update public.planos set dados = '{"x":1}' where user_id = $1`, [A])).affectedRows);
ok(r === 0 || r.erro, 'Bruno não grava no plano da Ana', r);
r = await como(B, async () => (await q(`delete from public.planos where user_id = $1`, [A])).affectedRows);
ok(r === 0 || r.erro, 'Bruno não apaga o plano da Ana', r);
r = await como(B, () => q(`insert into public.familia_ligacoes (dono, membro) values ($1, $2)`, [A, C]));
ok(!!r.erro, 'ninguém cria ligação direto na tabela (só pela função)', r);
r = await como(C, async () => (await q(`select count(*)::int n from public.familia_ligacoes`)).rows[0].n);
ok(r === 0, 'Caio não enxerga as ligações dos outros', r);
// 2FA: Bruno liga o código; com sessão só de senha não lê nada, nem o da Ana
await q(`insert into auth.mfa_factors (user_id, status) values ($1, 'verified')`, [B]);
ok((await ve(B, 'aal1')).length === 0, '2FA ligado: sessão só com senha não lê o plano da Ana');
ok((await ve(B, 'aal2')).length === 2, '2FA ligado: com o código volta a ler os dois');
await q(`delete from auth.mfa_factors where user_id = $1`, [B]);
// a Assessoria de quem convidou acaba: a leitura para (sem apagar a ligação)
await assessoria(A, false);
ok((await ve(B)).join() === B, 'Assessoria da Ana acabou: Bruno deixa de ler o plano dela');
await assessoria(A, true);
ok((await ve(B)).length === 2, 'Assessoria de volta: a leitura volta');
// desfazer: qualquer um dos dois
r = await como(B, async () => (await q(`delete from public.familia_ligacoes where dono = $1`, [A])).affectedRows);
ok(r === 1, 'Bruno desfaz a ligação', r);
ok((await ve(A)).join() === A && (await ve(B)).join() === B, 'desfeita: cada um volta a ver só o seu');
// apagar a conta apaga a ligação
const c2 = await conv(A); await aceita(C, c2);
await q(`delete from auth.users where id = $1`, [C]);
ok(!(await q(`select 1 from public.familia_ligacoes where membro = $1`, [C])).rows.length, 'apagar a conta de quem aceitou apaga a ligação');
// plano de família: Bruno paga 1/3 (origem loja_familia) e ganha a Assessoria enquanto estiver na família da Ana
const pl = async (u) => (await q(`select plano, origem from public.assinaturas where user_id = $1`, [u])).rows[0];
const ori = (u, o, p, at) => q(`insert into public.assinaturas_origens (user_id, origem, plano, ativo) values ($1,$2,$3,$4) on conflict (user_id, origem) do update set plano = excluded.plano, ativo = excluded.ativo`, [u, o, p, at]);
const D = '4b8a6a3e-1f2d-4c5b-9a7e-123456789abc', E2 = '5b8a6a3e-1f2d-4c5b-9a7e-123456789abc';
await q(`insert into auth.users values ($1, 'd@x.com'), ($2, 'e@x.com')`, [D, E2]); await q(`insert into public.planos (user_id, ano, dados) values ($1, 2026, '{}')`, [D]); await ori(D, 'manual', 'completo', true);
await ori(E2, 'loja_familia', 'completo', true);
ok((await pl(E2)).plano === 'gratis', 'pagar o plano de família sem estar numa família não dá plano nenhum');
await aceita(E2, await conv(D)); let pe = await pl(E2);
ok(pe.plano === 'completo' && pe.origem === 'loja_familia', 'entrou na família: o plano de família vale (Assessoria)', pe);
r = await conv(E2); ok(r.erro && /convite|Assessoria/.test(r.erro), 'quem entrou por convite não convida outros (sem cadeia)', r);
r = await aceita(E2, await conv(A)); ok(r.erro && /outra família/.test(r.erro), 'uma família por pessoa', r);
await ori(D, 'manual', 'completo', false); ok((await pl(E2)).plano === 'gratis', 'quem convidou parou de pagar: o membro cai na hora');
await ori(D, 'manual', 'completo', true); ok((await pl(E2)).plano === 'completo', 'voltou a pagar: o membro volta junto');
await ori(D, 'manual', 'investidor', true); ok((await pl(E2)).plano === 'investidor', 'plano de quem convidou caiu para Investidor: o membro fica no mesmo (o menor)');
await ori(D, 'manual', 'completo', true);
await ori(E2, 'manual', 'investidor', true); await ori(E2, 'loja_familia', 'completo', false);
ok((await pl(E2)).plano === 'investidor', 'membro parou de pagar a família: fica só com o que paga por conta própria');
r = await como(E2, async () => (await q(`select count(*)::int n from public.planos where user_id = $1`, [D])).rows[0].n);
ok(r === 1, 'mesmo sem pagar a parte dele, segue na família (lê a soma)');
await ori(E2, 'loja_familia', 'completo', true); ok((await pl(E2)).plano === 'completo', 'renovou a parte da família: Assessoria de novo');
await q(`delete from public.familia_ligacoes where membro = $1`, [E2]); pe = await pl(E2);
ok(pe.plano === 'investidor' && pe.origem === 'manual', 'saiu da família: o preço de família deixa de valer', pe);
r = await como(E2, async () => (await q(`select public.familia_aceitar('ZZZZ9999') r`)).rows[0].r);
for (let i = 0; i < 10; i++) await como(E2, () => q(`select public.familia_aceitar('ZZZZ9999')`));
r = await como(E2, async () => (await q(`select public.familia_aceitar('ZZZZ9999') r`)).rows[0].r); ok(/tentativas/.test(r.erro || ''), 'mais de 10 códigos errados na hora: bloqueia', r);
// consultor sem assinatura própria convida como Assessoria
const K = '6b8a6a3e-1f2d-4c5b-9a7e-123456789abc'; await q(`insert into auth.users values ($1, 'k@x.com')`, [K]); await q(`insert into public.consultores (user_id) values ($1)`, [K]);
r = await conv(K); ok(typeof r === 'string' && r.length === 8, 'o consultor (sem assinatura) cria convite', r);
// limite
for (let i = 0; i < 5; i++) { const u = `3b8a6a3e-1f2d-4c5b-9a7e-12345678900${i}`; await q(`insert into auth.users values ($1, $2)`, [u, i + '@x.com']); await aceita(u, await conv(A)); }
r = await conv(A); ok(r.erro && /limite/.test(r.erro), 'até 5 contas juntas', r);
process.exit(falhou ? 1 : 0);
