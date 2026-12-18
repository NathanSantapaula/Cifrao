-- 014: o consultor conta como Assessoria na Família (convida, e quem entra recebe o plano de família).
-- Antes, o consultor sem assinatura própria via "Juntar contas é do plano Assessoria". Pode rodar de novo.
create or replace function public.familia_plano_dono(d uuid) returns text
language sql stable security definer set search_path = public as $$
  select case when exists (select 1 from public.consultores c where c.user_id = d) then 'completo' else
    coalesce((select a.plano from public.assinaturas a where a.user_id = d and a.plano <> 'gratis' and a.status = 'ativo'
      and a.origem not like '%familia' and (a.valido_ate is null or a.valido_ate > now())), 'gratis') end
$$;
revoke all on function public.familia_plano_dono(uuid) from public, anon, authenticated;
