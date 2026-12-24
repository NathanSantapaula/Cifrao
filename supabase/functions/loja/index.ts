// Supabase Edge Function: loja  (MODELO: revise, publique e teste antes de ligar em produção)
// Recebe o webhook do RevenueCat (compras dentro do app na App Store e no Google Play) e grava o plano em public.assinaturas.
// O app usa o id do usuário do Supabase como App User ID no RevenueCat; os ids dos direitos são os dos planos: organizacao, investidor, completo.
// Publicar SEM checar o JWT do Supabase (quem chama é o RevenueCat): supabase functions deploy loja --no-verify-jwt
// Segredo: supabase secrets set REVENUECAT_WEBHOOK_AUTH=<o mesmo texto do campo Authorization do webhook no RevenueCat>
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const RANK: Record<string, number> = { organizacao: 1, investidor: 2, completo: 3 };
// eventos que deixam o direito ativo; EXPIRATION tira. Os demais (CANCELLATION = só desligou a renovação) não mudam nada.
const ATIVA = new Set(['INITIAL_PURCHASE', 'RENEWAL', 'PRODUCT_CHANGE', 'UNCANCELLATION', 'NON_RENEWING_PURCHASE', 'TRANSFER']);

// plano de família (1/3 do preço, migration 013): produto com "familia" no id e direitos familia_investidor / familia_completo
export const ehFamilia = (ev: { product_id?: string; entitlement_ids?: string[] | null }) => /familia/.test(String(ev.product_id ?? '')) || (ev.entitlement_ids ?? []).some((k) => k.startsWith('familia_'));
export function planoDoEvento(ev: { type?: string; entitlement_ids?: string[] | null }): string | null {
  if (ev.type === 'EXPIRATION') return 'gratis';
  if (!ATIVA.has(String(ev.type))) return null;
  const ids = (ev.entitlement_ids ?? []).map((k) => k.replace(/^familia_/, '')).filter((k) => RANK[k]);
  return ids.length ? ids.sort((a, b) => RANK[b] - RANK[a])[0] : null;
}

Deno.serve(async (req) => {
  const auth = Deno.env.get('REVENUECAT_WEBHOOK_AUTH');
  if (!auth || req.headers.get('authorization') !== auth) return new Response('nao autorizado', { status: 401 });
  const ev = (await req.json().catch(() => ({})))?.event ?? {};
  const plano = planoDoEvento(ev);
  // TRANSFER traz os ids em transferred_to; os demais, em app_user_id
  const uid = ev.type === 'TRANSFER' ? (ev.transferred_to ?? []).find((x: string) => UUID.test(x)) : ev.app_user_id;
  if (!plano || !UUID.test(String(uid))) return new Response('ignorado'); // 200: o RevenueCat não reenvia
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  // grava só a origem "loja"; o gatilho do banco (migration 008) recalcula o plano da conta: o fim da loja não derruba um plano pago no site
  // a de família vira a origem loja_familia: o banco só a conta enquanto a pessoa estiver na família e quem convidou pagar
  const { error } = await sb.from('assinaturas_origens').upsert({ user_id: uid, origem: ehFamilia(ev) ? 'loja_familia' : 'loja', plano, ativo: plano !== 'gratis', ate: null, atualizado_em: new Date().toISOString() }, { onConflict: 'user_id,origem' });
  if (error) return new Response('erro', { status: 500 }); // 500: o RevenueCat tenta de novo
  return new Response('ok');
});
