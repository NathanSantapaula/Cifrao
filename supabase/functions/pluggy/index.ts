// Supabase Edge Function: pluggy  (MODELO: revise, publique e teste antes de ligar em produção)
// Open Finance pela Pluggy, só para planos pagos (Investidor e Assessoria).
//   acao "token": cria um Connect Token para o front abrir o Pluggy Connect sem expor o clientSecret.
//   acao "dados": lê contas, transações e investimentos de uma conexão (itemId) DO PRÓPRIO usuário.
//   acao "atualizar": pede ao banco dados novos (PATCH do item) e espera até ~30 s a coleta terminar.
//   acao "remover": apaga a conexão na Pluggy (desconectar banco).
// Nada é gravado aqui: o front grava os lançamentos (Contas conectadas, sem prévia; a chave de cada transação impede repetir).
// Segredos (supabase secrets set ...): PLUGGY_CLIENT_ID e PLUGGY_CLIENT_SECRET. Nunca no repositório (é público).
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'content-type': 'application/json' } });
const PLUGGY = 'https://api.pluggy.ai';
const UUID = /^[0-9a-f-]{36}$/i;

async function apiKey(): Promise<string> {
  const r = await fetch(PLUGGY + '/auth', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ clientId: Deno.env.get('PLUGGY_CLIENT_ID'), clientSecret: Deno.env.get('PLUGGY_CLIENT_SECRET') }),
  });
  if (!r.ok) throw new Error('auth');
  return (await r.json()).apiKey;
}
async function get(key: string, caminho: string) {
  const r = await fetch(PLUGGY + caminho, { headers: { 'X-API-KEY': key } });
  if (!r.ok) throw new Error('get ' + r.status);
  return r.json();
}
// páginas de 500; para em 20 páginas (10 mil linhas) para não estourar o tempo da função
async function todas(key: string, caminho: string, campoPagina: 'page' | 'after') {
  const out: unknown[] = []; let pag: string | number | null = 1;
  for (let i = 0; i < 20 && pag != null; i++) {
    const sep = caminho.includes('?') ? '&' : '?';
    const d = await get(key, campoPagina === 'page' ? `${caminho}${sep}pageSize=500&page=${pag}` : i ? `${caminho}${sep}after=${encodeURIComponent(String(pag))}` : caminho);
    out.push(...(d.results ?? []));
    if (campoPagina === 'page') pag = d.page < d.totalPages ? d.page + 1 : null;
    else pag = d.next ? new URLSearchParams(String(d.next).replace(/^\?/, '')).get('after') : null;
  }
  return out;
}

// A conexão é do usuário? Pelo MeuPluggy a Pluggy cria a conexão sem dono (clientUserId vazio) e não deixa gravar depois.
// O dono fica na tabela pluggy_itens (migration 005, RLS): a primeira leitura de uma conexão nova (menos de 24 h) e sem dono
// registra o usuário; a chave primária impede outro de tomar. O id é um UUID que só o navegador de quem conectou recebeu.
// deno-lint-ignore no-explicit-any
async function dono(sb: any, key: string, itemId: string, uid: string): Promise<boolean> {
  const meu = async () => !!(await sb.from('pluggy_itens').select('item_id').eq('item_id', itemId).maybeSingle()).data;
  if (await meu()) return true;
  const item = await get(key, '/items/' + itemId);
  if (item.clientUserId === uid) return true;
  if (item.clientUserId || Date.now() - Date.parse(item.createdAt) > 864e5) return false;
  const { error } = await sb.from('pluggy_itens').insert({ item_id: itemId, user_id: uid });
  return !error || (await meu()); // duas leituras ao mesmo tempo: a segunda encontra o registro da primeira
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } });
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return json({ erro: 'Não autenticado.' }, 401);
    const p = await req.json().catch(() => ({}));
    // desconectar vale para qualquer plano: quem deixou de pagar também precisa poder apagar a conexão (LGPD)
    const { data: ass } = await sb.from('assinaturas').select('plano,status').eq('user_id', user.id).maybeSingle();
    const pago = !!ass && ['investidor', 'completo'].includes(ass.plano) && ass.status === 'ativo';
    const consultor = pago ? false : !!(await sb.rpc('is_consultor')).data; // o consultor vê tudo no app; aqui também
    if (p.acao !== 'remover' && !pago && !consultor) return json({ erro: 'Conectar banco é recurso dos planos pagos.' }, 403);

    const key = await apiKey();
    const itemId = typeof p.itemId === 'string' && UUID.test(p.itemId) ? p.itemId : '';

    if (p.acao === 'token') {
      // itemId opcional: reabre uma conexão existente para renovar o consentimento (só a do próprio usuário)
      if (itemId && !(await dono(sb, key, itemId, user.id))) return json({ erro: 'Conexão de outro usuário.' }, 403);
      const r = await fetch(PLUGGY + '/connect_token', {
        method: 'POST', headers: { 'content-type': 'application/json', 'X-API-KEY': key },
        body: JSON.stringify({ clientUserId: user.id, ...(itemId ? { itemId } : {}) }),
      });
      if (!r.ok) return json({ erro: 'A Pluggy não gerou o token.' }, 502);
      return json({ accessToken: (await r.json()).accessToken });
    }

    if (p.acao === 'dados') {
      if (!itemId) return json({ erro: 'Conexão inválida.' }, 400);
      if (!(await dono(sb, key, itemId, user.id))) return json({ erro: 'Conexão de outro usuário.' }, 403); // o itemId vem do navegador: nunca confiar nele sozinho
      const item = await get(key, '/items/' + itemId);
      const desde = /^\d{4}-\d{2}-\d{2}$/.test(p.desde ?? '') ? p.desde : new Date(Date.now() - 365 * 864e5).toISOString().slice(0, 10);
      const ate = /^\d{4}-\d{2}-\d{2}$/.test(p.ate ?? '') ? p.ate : ''; // período escolhido no calendário (opcional)
      // deno-lint-ignore no-explicit-any
      const contas = (await todas(key, '/accounts?itemId=' + itemId, 'page')) as any[];
      const transacoes: unknown[] = [];
      // deno-lint-ignore no-explicit-any
      const faturas: Record<string, any[]> = {};
      for (const c of contas) {
        const t = await todas(key, `/v2/transactions?accountId=${c.id}&dateFrom=${desde}${ate ? `&dateTo=${ate}` : ''}`, 'after');
        transacoes.push(...t.map((x) => ({ ...(x as object), contaId: c.id, contaTipo: c.type, contaNome: c.name })));
        // deno-lint-ignore no-explicit-any
        if (c.type === 'CREDIT') faturas[c.id] = ((await get(key, '/bills?accountId=' + c.id).catch(() => ({ results: [] }))).results ?? []).slice(-3).map((b: any) => ({ vencimento: String(b.dueDate ?? '').slice(0, 10), valor: b.totalAmount ?? null, minimo: b.minimumPaymentAmount ?? null }));
      }
      // investimentos já vêm com as movimentações embutidas (transactions[])
      const investimentos = await todas(key, '/investments?itemId=' + itemId, 'page').catch(() => []);
      // as movimentações embutidas estão obsoletas e costumam vir vazias: busca no endpoint próprio (aportes e resgates de cada mês)
      // deno-lint-ignore no-explicit-any
      for (const inv of investimentos as any[]) { // a lista própria é a completa; junta com a embutida sem repetir id
        const proprias = await todas(key, `/investments/${inv.id}/transactions`, 'page').catch(() => []) as any[];
        const ids = new Set(proprias.map((m) => m.id)); inv.transactions = proprias.concat((inv.transactions ?? []).filter((m: any) => !ids.has(m.id))); }
      // conferência sem dado pessoal: quantos movimentos de cada tipo por tipo de investimento
      const tiposMov: Record<string, number> = {}; for (const inv of investimentos as any[]) for (const m of inv.transactions ?? []) { const k = `${inv.type}/${inv.subtype ?? ''}:${m.type}/${m.movementType ?? ''}`; tiposMov[k] = (tiposMov[k] ?? 0) + 1; }
      console.log('pluggy movimentos', JSON.stringify({ porTipo: tiposMov, invPorStatus: (investimentos as any[]).reduce((o: any, i: any) => { o[`${i.type}:${i.status}`] = (o[`${i.type}:${i.status}`] ?? 0) + 1; return o; }, {}) }));
      // conferência: onde a Pluggy diz em qual instituição está cada investimento (só nomes de campos e de instituições, nada pessoal)
      // deno-lint-ignore no-explicit-any
      const invs = investimentos as any[]; const campos = [...new Set(invs.flatMap((i) => Object.keys(i)))];
      // deno-lint-ignore no-explicit-any
      const instDe = (i: any) => Object.fromEntries(Object.entries(i).filter(([k, v]) => /inst|bank|broker|custod|provider|connector|origin/i.test(k) && v != null).map(([k, v]) => [k, typeof v === 'object' ? JSON.stringify(v).slice(0, 80) : String(v).slice(0, 40)]));
      console.log('pluggy invinst', JSON.stringify({ conector: item.connector?.name ?? '', campos, ex: invs.slice(0, 8).map((i) => ({ t: `${i.type}/${i.subtype ?? ''}`, ...instDe(i) })) }));
      // conferência das parcelas do cartão (só contagens): quantas vêm parceladas e se a data é a da compra ou a da fatura
      // deno-lint-ignore no-explicit-any
      const parc = (transacoes as any[]).filter((t) => t.contaTipo === 'CREDIT' && +(t.creditCardMetadata?.totalInstallments ?? 0) > 1);
      console.log('pluggy parcelas', JSON.stringify({ cartao: (transacoes as any[]).filter((t) => t.contaTipo === 'CREDIT').length, parceladas: parc.length, dataIgualCompra: parc.filter((t) => String(t.date).slice(0, 10) === String(t.creditCardMetadata?.purchaseDate ?? '').slice(0, 10)).length, statusCartoes: contas.filter((c) => c.type === 'CREDIT').map((c) => c.creditData?.status ?? null) }));
      console.log('pluggy dados', JSON.stringify({ status: item.status, exec: item.executionStatus, produtos: item.products, coletado: item.resourcesCollectedAt, contas: contas.length, tipos: contas.map((c) => c.type), transacoes: transacoes.length, investimentos: (investimentos as unknown[]).length }));
      // deno-lint-ignore no-explicit-any
      const cd = (c: any) => c.creditData ? { limite: c.creditData.creditLimit ?? null, disponivel: c.creditData.availableCreditLimit ?? null, fechamento: String(c.creditData.balanceCloseDate ?? '').slice(0, 10), vencimento: String(c.creditData.balanceDueDate ?? '').slice(0, 10), bandeira: c.creditData.brand ?? '', status: c.creditData.status ?? '' } : null;
      return json({ banco: item.connector?.name ?? '', status: item.status, atualizadoEm: item.lastUpdatedAt ?? null, desde, transacoes, investimentos,
        contas: contas.map((c) => ({ id: c.id, tipo: c.type, subtipo: c.subtype, nome: c.marketingName || c.name, numero: c.number ?? '', saldo: c.balance ?? null, credito: cd(c), faturas: faturas[c.id] ?? [] })) });
    }
    if (p.acao === 'atualizar') { // o banco coleta de novo; a espera é curta para caber no tempo da função
      if (!itemId) return json({ erro: 'Conexão inválida.' }, 400);
      if (!(await dono(sb, key, itemId, user.id))) return json({ erro: 'Conexão de outro usuário.' }, 403);
      const r = await fetch(PLUGGY + '/items/' + itemId, { method: 'PATCH', headers: { 'content-type': 'application/json', 'X-API-KEY': key }, body: '{}' });
      let item = r.ok ? await r.json() : await get(key, '/items/' + itemId);
      for (let i = 0; i < 10 && item.status === 'UPDATING'; i++) { await new Promise((ok) => setTimeout(ok, 3000)); item = await get(key, '/items/' + itemId); }
      return json({ status: item.status, atualizadoEm: item.lastUpdatedAt ?? null });
    }
    if (p.acao === 'remover') { // LGPD: desconectar apaga a conexão na Pluggy, não só no Cifrão
      if (!itemId) return json({ erro: 'Conexão inválida.' }, 400);
      if (!(await dono(sb, key, itemId, user.id))) return json({ erro: 'Conexão de outro usuário.' }, 403);
      const r = await fetch(PLUGGY + '/items/' + itemId, { method: 'DELETE', headers: { 'X-API-KEY': key } });
      if (!r.ok) return json({ erro: 'A Pluggy não desconectou agora.' }, 502);
      await sb.from('pluggy_itens').delete().eq('item_id', itemId);
      return json({ ok: true });
    }
    return json({ erro: 'Ação inválida.' }, 400);
  } catch (_e) {
    return json({ erro: 'A Pluggy não respondeu agora.' }, 502);
  }
});
