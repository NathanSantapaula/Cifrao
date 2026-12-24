// Supabase Edge Function: pagamento (MODELO: revise, publique e teste no modo de teste do Mercado Pago antes de ligar em produção)
// Duas formas, ambas no Mercado Pago:
//  - acao "assinar": assinatura mensal no cartão (Assinaturas / preapproval), renovada sozinha. Origem mp_mensal.
//  - acao "pacote": pagamento único de N meses pelo Checkout Pro: Pix, cartão em até 12x ou boleto. Origem mp_pacote, vale até a data.
// Avisos do Mercado Pago (webhook): subscription_preapproval e payment. A função confere a assinatura do aviso, busca o objeto na
// API (nunca confia no corpo) e grava em public.assinaturas_origens; um gatilho no banco recalcula o plano da conta.
// Publicar SEM checar o JWT (o Mercado Pago chama sem login; "assinar" e "pacote" conferem o login aqui dentro):
//   supabase functions deploy pagamento --no-verify-jwt
// Segredos: MP_ACCESS_TOKEN, MP_WEBHOOK_SECRET, SITE_URL, PRECO_ORGANIZACAO, PRECO_INVESTIDOR, PRECO_COMPLETO (mensal) e, opcionais,
//           PACOTE_MESES (padrão 12) e DESCONTO_PACOTE (0 a 0.5; padrão 0). O preço vem daqui, nunca do app.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PLANOS = new Set(['organizacao', 'investidor', 'completo']);
const MES = 30 * 864e5;

// assinatura mensal -> linha da origem mp_mensal. external_reference = "<user_id>:<plano>".
// authorized: em dia. paused: cobrança falhou e o Mercado Pago ainda tenta (carência): segue ativo. cancelled: acabou. pending: nada.
export function planoDaAssinatura(pre: { status?: string; external_reference?: string | null }): { uid: string; plano: string; ativo: boolean } | null {
  const [uid, plano] = String(pre.external_reference ?? '').split(':');
  if (!UUID.test(uid) || !PLANOS.has(plano)) return null;
  if (pre.status === 'authorized' || pre.status === 'paused') return { uid, plano, ativo: true };
  if (pre.status === 'cancelled') return { uid, plano, ativo: false };
  return null;
}

// pagamento único -> linha da origem mp_pacote. external_reference = "<user_id>:<plano>:<meses>".
// approved: soma os meses a partir do que já valia (renovar antes de vencer não perde dias). refunded/charged_back: desliga.
// atual = linha que já existe (ou null). Mesmo pagamento duas vezes não soma de novo (ref).
export function pacoteDoPagamento(pay: { id?: number | string; status?: string; external_reference?: string | null }, atual: { ate?: string | null; ref?: string | null; plano?: string } | null, agora: number): { uid: string; plano: string; ativo: boolean; ate: string | null; ref: string } | null {
  const [uid, plano, m] = String(pay.external_reference ?? '').split(':'); const meses = Math.round(Number(m));
  if (!UUID.test(uid) || !PLANOS.has(plano) || !(meses >= 1 && meses <= 24)) return null;
  const ref = String(pay.id ?? '');
  if (pay.status === 'approved') {
    if (atual && atual.ref === ref) return null; // aviso repetido
    const base = Math.max(agora, atual && atual.ate ? Date.parse(atual.ate) : 0);
    return { uid, plano, ativo: true, ate: new Date(base + meses * MES).toISOString(), ref };
  }
  if ((pay.status === 'refunded' || pay.status === 'charged_back') && atual && atual.ref === ref) return { uid, plano, ativo: false, ate: atual.ate ?? null, ref };
  return null;
}

// conta com verificação em duas etapas: só aceita a sessão que já passou pelo código (aal2), como o banco (migration 009)
const sem2fa = (user: { factors?: { status?: string }[] } | null, jwt: string) => {
  if (!(user?.factors ?? []).some((f) => f.status === 'verified')) return false;
  try { return JSON.parse(atob(jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).aal !== 'aal2'; } catch { return true; }
};
const MP = 'https://api.mercadopago.com';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
const mp = (path: string, init: RequestInit = {}) => fetch(MP + path, { ...init, headers: { Authorization: `Bearer ${Deno.env.get('MP_ACCESS_TOKEN')}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } });
const dois = (v: number) => Math.round(v * 100) / 100;

// x-signature: "ts=...,v1=..."; manifesto "id:<data.id>;request-id:<x-request-id>;ts:<ts>;" assinado com HMAC-SHA256
async function avisoValido(req: Request, dataId: string): Promise<boolean> {
  const segredo = Deno.env.get('MP_WEBHOOK_SECRET'); const sig = req.headers.get('x-signature') ?? ''; const rid = req.headers.get('x-request-id') ?? '';
  const p = Object.fromEntries(sig.split(',').map((x) => x.trim().split('=') as [string, string]));
  if (!segredo || !p.ts || !p.v1) return false;
  const chave = await crypto.subtle.importKey('raw', new TextEncoder().encode(segredo), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', chave, new TextEncoder().encode(`id:${dataId.toLowerCase()};request-id:${rid};ts:${p.ts};`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return hex.length === p.v1.length && hex.split('').every((c, i) => c === p.v1[i]);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const url = new URL(req.url);
  const corpo = await req.json().catch(() => ({}));
  const agoraIso = () => new Date().toISOString();

  // ---------- avisos do Mercado Pago
  const topico = url.searchParams.get('type') ?? url.searchParams.get('topic') ?? corpo?.type;
  if (topico) {
    if (topico !== 'subscription_preapproval' && topico !== 'payment') return new Response('ignorado');
    const id = String(url.searchParams.get('data.id') ?? corpo?.data?.id ?? '');
    if (!id || !(await avisoValido(req, id))) return new Response('nao autorizado', { status: 401 });

    if (topico === 'subscription_preapproval') {
      const r = await mp(`/preapproval/${encodeURIComponent(id)}`); if (!r.ok) return new Response('erro', { status: 500 }); // 500: o Mercado Pago tenta de novo
      const pre = await r.json(); const g = planoDaAssinatura(pre); if (!g) return new Response('ignorado');
      const { data: ant } = await admin.from('assinaturas_origens').select('ref,ativo').eq('user_id', g.uid).eq('origem', 'mp_mensal').maybeSingle();
      const { error } = await admin.from('assinaturas_origens').upsert({ user_id: g.uid, origem: 'mp_mensal', plano: g.plano, ativo: g.ativo, ate: null, ref: pre.id, atualizado_em: agoraIso() }, { onConflict: 'user_id,origem' });
      if (error) return new Response('erro', { status: 500 });
      // trocou de plano (assinatura nova autorizada): cancela a antiga, para não cobrar duas vezes
      if (g.ativo && ant && ant.ref && ant.ref !== pre.id) await mp(`/preapproval/${encodeURIComponent(ant.ref)}`, { method: 'PUT', body: JSON.stringify({ status: 'cancelled' }) }).catch(() => null);
      return new Response('ok');
    }

    const r = await mp(`/v1/payments/${encodeURIComponent(id)}`); if (!r.ok) return new Response('erro', { status: 500 });
    const pay = await r.json(); const [uid] = String(pay.external_reference ?? '').split(':');
    if (!UUID.test(uid) || String(pay.external_reference).split(':').length !== 3) return new Response('ignorado'); // cobrança mensal da assinatura: o status dela é o que vale
    const { data: atual } = await admin.from('assinaturas_origens').select('ate,ref,plano').eq('user_id', uid).eq('origem', 'mp_pacote').maybeSingle();
    const g = pacoteDoPagamento(pay, atual, Date.now()); if (!g) return new Response('ignorado');
    const { error } = await admin.from('assinaturas_origens').upsert({ user_id: g.uid, origem: 'mp_pacote', plano: g.plano, ativo: g.ativo, ate: g.ate, ref: g.ref, atualizado_em: agoraIso() }, { onConflict: 'user_id,origem' });
    return error ? new Response('erro', { status: 500 }) : new Response('ok');
  }

  // ---------- pedidos do app: só com o login do cliente
  const jwt = (req.headers.get('authorization') ?? '').replace(/^Bearer /i, '');
  const { data: u } = await admin.auth.getUser(jwt);
  if (!u?.user) return json({ erro: 'login' }, 401);
  if (sem2fa(u.user, jwt)) return json({ erro: '2fa' }, 401);
  const plano = String(corpo?.plano); if (!PLANOS.has(plano)) return json({ erro: 'plano' }, 400);
  const mensal = Number(Deno.env.get(`PRECO_${plano.toUpperCase()}`));
  if (!(mensal > 0)) return json({ erro: 'preco' }, 500);
  const nome = plano === 'completo' ? 'Plano Assessoria' : 'Plano Investidor';
  // assinatura pela loja ativa: não abre outra cobrança no site (o cliente pagaria duas vezes)
  const { data: loja } = await admin.from('assinaturas_origens').select('ativo').eq('user_id', u.user.id).eq('origem', 'loja').maybeSingle();
  if (loja?.ativo) return json({ erro: 'loja' }, 409);

  if (corpo?.acao === 'assinar') {
    const r = await mp('/preapproval', { method: 'POST', body: JSON.stringify({
      reason: `${nome} (mensal)`, external_reference: `${u.user.id}:${plano}`, payer_email: u.user.email, status: 'pending',
      back_url: `${Deno.env.get('SITE_URL')}?assinatura=ok`,
      auto_recurring: { frequency: 1, frequency_type: 'months', transaction_amount: mensal, currency_id: 'BRL' } }) });
    const pre = await r.json().catch(() => ({}));
    return r.ok && pre.init_point ? json({ url: pre.init_point }) : json({ erro: 'mercadopago' }, 502);
  }

  if (corpo?.acao === 'pacote') {
    const meses = Math.min(24, Math.max(1, Math.round(Number(Deno.env.get('PACOTE_MESES') ?? 12))));
    const desc = Math.min(0.5, Math.max(0, Number(Deno.env.get('DESCONTO_PACOTE') ?? 0)));
    const total = dois(mensal * meses * (1 - desc));
    const r = await mp('/checkout/preferences', { method: 'POST', body: JSON.stringify({
      items: [{ id: `${plano}-${meses}m`, title: `${nome} · ${meses} meses`, quantity: 1, unit_price: total, currency_id: 'BRL' }],
      payer: { email: u.user.email }, external_reference: `${u.user.id}:${plano}:${meses}`,
      payment_methods: { installments: 12 }, // Pix e boleto entram por padrão no Checkout Pro
      back_urls: { success: `${Deno.env.get('SITE_URL')}?assinatura=ok`, pending: `${Deno.env.get('SITE_URL')}?assinatura=pendente`, failure: `${Deno.env.get('SITE_URL')}?assinatura=falhou` },
      auto_return: 'approved', notification_url: `${Deno.env.get('SUPABASE_URL')}/functions/v1/pagamento` }) });
    const pref = await r.json().catch(() => ({}));
    return r.ok && pref.init_point ? json({ url: pref.init_point, total, meses }) : json({ erro: 'mercadopago' }, 502);
  }
  return json({ erro: 'acao' }, 400);
});
