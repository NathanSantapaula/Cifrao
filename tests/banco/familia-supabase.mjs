// "Juntar contas" (migration 012) de ponta a ponta num projeto Supabase DE TESTE (nunca o de produção).
// Uso: SB_URL=... SB_ANON=... SB_SENHA=... node tests/banco/familia-supabase.mjs   (SB_JS = pasta do @supabase/supabase-js)
// Contas: familia.ana@cifrao.test (Assessoria) e familia.bruno@cifrao.test (gratuito), criadas no projeto de teste.
const { createClient } = await import('file:///' + (process.env.SB_JS || 'E:/tools/sbtest/node_modules/@supabase/supabase-js') + '/dist/index.mjs');
const URL_ = process.env.SB_URL, ANON = process.env.SB_ANON, SENHA = process.env.SB_SENHA;
if (!URL_ || !ANON || !SENHA) { console.log('defina SB_URL, SB_ANON e SB_SENHA'); process.exit(2); }
let falhou = 0; const ok = (c, m, x) => { console.log(c ? '✓' : '✗', m, c || x === undefined ? '' : JSON.stringify(x)); if (!c) falhou++; };
const entra = async (email) => { const sb = createClient(URL_, ANON, { auth: { persistSession: false, autoRefreshToken: false } }); const r = await sb.auth.signInWithPassword({ email, password: SENHA }); if (r.error) throw r.error; return { sb, id: r.data.user.id }; };
const A = await entra('familia.ana@cifrao.test'), B = await entra('familia.bruno@cifrao.test');
// limpa rodadas anteriores e garante um plano de 2026 em cada conta
for (const x of [A, B]) { const ls = (await x.sb.from('familia_ligacoes').select('id')).data || []; for (const l of ls) await x.sb.from('familia_ligacoes').delete().eq('id', l.id); }
const ano = 2026;
await A.sb.from('planos').upsert({ user_id: A.id, ano, dados: { year: ano, lancamentos: [{ id: 'a1', nome: 'Mercado', valor: 320, data: '2026-12-05', area: 'Alimentação' }] } }, { onConflict: 'user_id,ano' });
await B.sb.from('planos').upsert({ user_id: B.id, ano, dados: { year: ano, lancamentos: [{ id: 'b1', nome: 'Academia', valor: 120, data: '2026-12-03', area: 'Saúde' }] } }, { onConflict: 'user_id,ano' });
const donos = async (x) => [...new Set(((await x.sb.from('planos').select('user_id')).data || []).map((r) => r.user_id))].sort().join();

ok(await donos(B) === B.id, 'antes: Bruno só lê o próprio plano');
let r = await B.sb.rpc('familia_convidar'); ok(!!r.error && /Assessoria/.test(r.error.message), 'Bruno (gratuito) não consegue convidar', r.error);
r = await A.sb.rpc('familia_convidar'); const cod = r.data; ok(!r.error && /^[A-HJ-NP-Z2-9]{8}$/.test(cod), 'Ana (Assessoria) cria o convite com código curto', r.error || cod);
r = await A.sb.rpc('familia_aceitar', { codigo: cod }); ok(!!(r.data && r.data.erro), 'Ana não aceita o próprio convite', r.data);
r = await B.sb.rpc('familia_aceitar', { codigo: cod.slice(0, 4) + '-' + cod.slice(4).toLowerCase(), confirmar: false }); ok(r.data && r.data.nome === 'Ana Teste' && r.data.plano === 'completo' && await donos(B) === B.id, 'Bruno vê de quem é o convite (Ana, Assessoria) antes de aceitar', r.data || r.error);
r = await B.sb.rpc('familia_aceitar', { codigo: cod }); ok(!r.error && r.data && r.data.nome === 'Ana Teste', 'Bruno aceita e recebe o nome da Ana', r.error || r.data);
ok(await donos(B) === [A.id, B.id].sort().join(), 'Bruno lê o plano da Ana');
ok(await donos(A) === [A.id, B.id].sort().join(), 'Ana lê o plano do Bruno');
r = await B.sb.from('planos').update({ dados: { hack: 1 } }).eq('user_id', A.id).select(); ok(!r.data || r.data.length === 0, 'Bruno não grava no plano da Ana', r.data);
r = await B.sb.from('planos').delete().eq('user_id', A.id).select(); ok(!r.data || r.data.length === 0, 'Bruno não apaga o plano da Ana', r.data);
r = await B.sb.from('familia_ligacoes').insert({ dono: A.id, membro: B.id }); ok(!!r.error, 'ninguém cria ligação direto na tabela', r.error);
r = await B.sb.from('familia_ligacoes').update({ dono: B.id }).eq('membro', B.id).select(); ok(!!r.error || !r.data || !r.data.length, 'ninguém troca o dono da ligação', r.data);
r = await A.sb.from('perfis').select('user_id').eq('user_id', B.id); ok(!(r.data || []).length, 'o perfil do Bruno (e-mail, WhatsApp) continua fechado para a Ana');
r = await B.sb.rpc('familia_estado'); ok(r.data && r.data.plano_dono === 'completo', 'Bruno sabe que o plano da família está valendo', r.data);
const l = (await B.sb.from('familia_ligacoes').select('id,nome_dono,nome_membro').single()).data; ok(l && l.nome_dono === 'Ana Teste' && l.nome_membro === 'Bruno Teste', 'a ligação mostra os dois nomes', l);
// deixa ligado se pedido (para olhar no app); senão desfaz
if (!process.env.MANTER) { r = await B.sb.from('familia_ligacoes').delete().eq('id', l.id).select(); ok((r.data || []).length === 1, 'Bruno desfaz');
  ok(await donos(A) === A.id && await donos(B) === B.id, 'desfeita: cada um volta a ver só o seu'); }
process.exit(falhou ? 1 : 0);
