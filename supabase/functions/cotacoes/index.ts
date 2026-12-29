// Supabase Edge Function: cotacoes
// Entrada: { tickers: ['ITSA4', 'KNRI11', ...] } (até 60). Saída: { precos: { ITSA4: { preco, em } }, cdi, ipca, em }.
// Preços: Yahoo Finance (B3, sufixo .SA), sem chave; se BRAPI_TOKEN existir, usa a brapi.dev antes. Cache de 6 h no pregão.
// Índices oficiais do Banco Central (SGS): CDI ao ano (série 4389) e IPCA em 12 meses (série 13522). Cache de 3 h.
// mercado: { dolar, ibov } = { v: agora, ant: fechamento anterior, t: hora do mercado em segundos }, cache de 5 min; ipcaMes = mês do último IPCA.
// { moedas: ['EUR'] } (até 5, código de 3 letras): devolve moedas: { EUR: quantos reais vale 1 }, cache de 1 h.
// Só para quem está logado (JWT ligado): supabase functions deploy cotacoes
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'content-type': 'application/json' } });
export const tickerOk = (t: string) => /^[A-Z]{4}\d{1,2}[A-Z]?$/.test(t); // padrão da B3: 4 letras + número (ITSA4, KNRI11, BOVA11, AAPL34)
const H6 = 6 * 3600e3, H3 = 3 * 3600e3, M5 = 5 * 60e3;

async function yahoo(t: string): Promise<number | null> {
  const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${t}.SA?range=1d&interval=1d`, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(6000) }).catch(() => null);
  if (!r || !r.ok) return null; const d = await r.json().catch(() => null); const p = d?.chart?.result?.[0]?.meta?.regularMarketPrice;
  return Number.isFinite(p) && p > 0 ? p : null;
}
// dólar e Ibovespa, com o fechamento anterior e a hora do próprio mercado
async function indice(s: string): Promise<[number, number, number] | null> {
  const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?range=1d&interval=1d`, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(6000) }).catch(() => null);
  const m = r && r.ok ? (await r.json().catch(() => null))?.chart?.result?.[0]?.meta : null; const v = [m?.regularMarketPrice, m?.chartPreviousClose, m?.regularMarketTime];
  return v.every((x) => Number.isFinite(x) && x > 0) ? v as [number, number, number] : null;
}
async function brapi(ts: string[]): Promise<Record<string, number>> {
  const tok = Deno.env.get('BRAPI_TOKEN'); if (!tok || !ts.length) return {};
  const r = await fetch(`https://brapi.dev/api/quote/${ts.join(',')}?token=${tok}`, { signal: AbortSignal.timeout(8000) }).catch(() => null);
  const d = r && r.ok ? await r.json().catch(() => null) : null; const out: Record<string, number> = {};
  for (const q of d?.results ?? []) if (q?.symbol && q.regularMarketPrice > 0) out[q.symbol] = q.regularMarketPrice;
  return out;
}
async function sgs(serie: number): Promise<[number, number] | null> { // [valor, mês do dado como AAAAMM]
  const r = await fetch(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados/ultimos/1?formato=json`, { signal: AbortSignal.timeout(8000) }).catch(() => null);
  const d = r && r.ok ? await r.json().catch(() => null) : null; const v = Number(String(d?.[0]?.valor ?? '').replace(',', '.'));
  const [, m, a] = String(d?.[0]?.data ?? '').split('/'); return d?.[0] && Number.isFinite(v) && v !== 0 ? [v / 100, +`${a}${m}` || 0] : null;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: u } = await admin.auth.getUser((req.headers.get('Authorization') ?? '').replace(/^Bearer /i, ''));
    if (!u?.user) return json({ erro: 'Não autenticado.' }, 401);
    const p = await req.json().catch(() => ({}));
    const tickers = [...new Set((Array.isArray(p?.tickers) ? p.tickers : []).map((t: unknown) => String(t).toUpperCase().trim()).filter(tickerOk))].slice(0, 60) as string[];
    const moedas = [...new Set((Array.isArray(p?.moedas) ? p.moedas : []).map((m: unknown) => String(m).toUpperCase()).filter((m: string) => /^[A-Z]{3}$/.test(m) && m !== 'BRL'))].slice(0, 5) as string[];
    const chaves = tickers.concat(moedas.map((m) => '_m' + m), ['_cdi', '_ipca', '_ipcam', '_usd', '_usd0', '_usdt', '_ibov', '_ibov0', '_ibovt']);
    const { data: cache } = await admin.from('cotacoes_cache').select('chave,valor,em').in('chave', chaves);
    const agora = Date.now(); const C: Record<string, { valor: number; em: string }> = {};
    for (const c of cache ?? []) C[c.chave] = { valor: +c.valor, em: c.em };
    const velho = (k: string, ttl: number) => !C[k] || agora - Date.parse(C[k].em) > ttl;
    const novos: { chave: string; valor: number; em: string }[] = []; const em = new Date().toISOString();
    const faltam = tickers.filter((t) => velho(t, H6));
    const bp = await brapi(faltam);
    await Promise.all(faltam.map(async (t) => { const v = bp[t] ?? (await yahoo(t)); if (v != null) { C[t] = { valor: v, em }; novos.push({ chave: t, valor: v, em }); } }));
    const poe = (k: string, valor: number) => { C[k] = { valor, em }; novos.push({ chave: k, valor, em }); };
    await Promise.all([
      ...([['_cdi', 4389], ['_ipca', 13522]] as [string, number][]).filter(([k]) => velho(k, H3) || (k === '_ipca' && !C._ipcam)).map(async ([k, s]) => { const r = await sgs(s); if (r) { poe(k, r[0]); if (k === '_ipca') poe('_ipcam', r[1]); } }),
      ...([['_usd', 'USDBRL=X'], ['_ibov', '^BVSP']] as [string, string][]).filter(([k]) => velho(k, M5)).map(async ([k, s]) => { const r = await indice(s); if (r) { poe(k, r[0]); poe(k + '0', r[1]); poe(k + 't', r[2]); } }),
    ]);
    // moedas: pelo dólar (USDJPY e USDBRL), que cobre as que não têm par com o real e tem mais casas nas de valor pequeno
    if (C._usd) await Promise.all(moedas.filter((m) => velho('_m' + m, 3600e3)).map(async (m) => { if (m === 'USD') return poe('_mUSD', C._usd.valor); const r = await indice(`USD${m}=X`); if (r) poe('_m' + m, C._usd.valor / r[0]); }));
    const par = (k: string) => (C[k] && C[k + '0'] && C[k + 't'] ? { v: C[k].valor, ant: C[k + '0'].valor, t: C[k + 't'].valor } : null);
    if (novos.length) await admin.from('cotacoes_cache').upsert(novos, { onConflict: 'chave' });
    const precos: Record<string, { preco: number; em: string }> = {}; for (const t of tickers) if (C[t]) precos[t] = { preco: C[t].valor, em: C[t].em };
    return json({ precos, cdi: C._cdi?.valor ?? null, ipca: C._ipca?.valor ?? null, ipcaMes: C._ipcam?.valor ?? null, mercado: { dolar: par('_usd'), ibov: par('_ibov') }, moedas: Object.fromEntries(moedas.filter((m) => C['_m' + m]).map((m) => [m, C['_m' + m].valor])), em });
  } catch (e) { console.error(e); return json({ erro: 'servidor' }, 500); }
});
