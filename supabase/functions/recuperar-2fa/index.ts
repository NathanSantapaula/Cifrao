// Supabase Edge Function: recuperar-2fa
// O cliente perdeu o celular do app autenticador: entra com a senha (sessão aal1) e manda um código de recuperação.
// Aqui: confere o código (resumo SHA-256 em public.mfa_recuperacao, migration 010), gasta o código, apaga os fatores de 2FA
// da conta e os códigos restantes. O cliente entra e liga a verificação de novo no celular novo.
// Limite: 5 tentativas erradas por hora por conta. Publicar com o JWT ligado (padrão): supabase functions deploy recuperar-2fa
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'content-type': 'application/json' } });

// mesmo formato do app: só letras e números, maiúsculas, sem hífen
export const normalizar = (c: string) => String(c ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '');
export async function resumo(uid: string, codigo: string): Promise<string> {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${uid}:${normalizar(codigo)}`));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const jwt = (req.headers.get('Authorization') ?? '').replace(/^Bearer /i, '');
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: u } = await admin.auth.getUser(jwt);
    const uid = u?.user?.id; if (!uid) return json({ erro: 'Não autenticado.' }, 401);
    const p = await req.json().catch(() => ({}));
    const cod = normalizar(p?.codigo); if (cod.length !== 10) return json({ erro: 'codigo' }, 400);

    const umaHora = new Date(Date.now() - 3600e3).toISOString();
    const { count } = await admin.from('mfa_tentativas').select('*', { count: 'exact', head: true }).eq('user_id', uid).gte('em', umaHora);
    if ((count ?? 0) >= 5) return json({ erro: 'limite' }, 429);

    const { data: gasto } = await admin.from('mfa_recuperacao').delete().eq('user_id', uid).eq('hash', await resumo(uid, cod)).select('hash');
    if (!gasto || !gasto.length) { await admin.from('mfa_tentativas').insert({ user_id: uid }); return json({ erro: 'codigo' }, 400); }

    const { data: fs } = await admin.auth.admin.mfa.listFactors({ userId: uid });
    for (const f of fs?.factors ?? []) await admin.auth.admin.mfa.deleteFactor({ id: f.id, userId: uid });
    await admin.from('mfa_recuperacao').delete().eq('user_id', uid);
    await admin.from('mfa_tentativas').delete().eq('user_id', uid);
    return json({ ok: true });
  } catch (e) {
    console.error(e); return json({ erro: 'servidor' }, 500);
  }
});
