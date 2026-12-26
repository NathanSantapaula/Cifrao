-- 021: programa de parceiros. A lista de clientes do consultor passa a trazer o código de quem indicou cada pessoa ('indicadoPor', do link ?ind=),
-- porque é ele quem confere e paga a comissão. Nada mais muda. Pode rodar de novo sem erro.

create or replace function public.clientes_lista() returns table (user_id uuid, nome text, email text, whatsapp text, dados jsonb, criado_em timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_consultor() or not public.mfa_ok() then raise exception 'só o consultor'; end if;
  return query select p.user_id, p.nome, p.email, p.whatsapp,
    coalesce((select jsonb_object_agg(k.key, k.value) from jsonb_each(p.dados) k where k.key in
      ('avatar', 'onboarded', 'planoSolicitado', 'perfilInvestidor', 'patrimonioInicial', 'patrimonioAno', 'rendaMensal', 'objetivo', 'objetivos', 'objetivoFoco', 'pais', 'criadoEm', 'teste', 'exclusao', 'indicadoPor')), '{}'::jsonb),
    p.criado_em from public.perfis p order by p.criado_em desc;
end $$;
revoke all on function public.clientes_lista() from public, anon;
grant execute on function public.clientes_lista() to authenticated;
