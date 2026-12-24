-- 017: teste grátis do plano Investidor (7 dias, sem cartão, uma vez por conta). Pode rodar de novo.
-- É mais uma origem de plano (008/013): vale até "ate" e some sozinha, sem derrubar um plano pago por outra origem.
alter table public.assinaturas_origens drop constraint if exists assinaturas_origens_origem_check;
alter table public.assinaturas_origens add constraint assinaturas_origens_origem_check
  check (origem in ('mp_mensal', 'mp_pacote', 'loja', 'manual', 'loja_familia', 'mp_familia', 'manual_familia', 'teste'));

-- começa o teste de quem está logado e devolve até quando vale; null quando não pode (já testou ou já teve plano pago)
create or replace function public.comecar_teste() returns timestamptz
language plpgsql volatile security definer set search_path = public as $$
declare fim timestamptz := now() + interval '7 days'; n int;
begin
  if auth.uid() is null or not public.mfa_ok() then return null; end if;
  if exists (select 1 from public.assinaturas_origens where user_id = auth.uid() and (origem = 'teste' or plano <> 'gratis')) then return null; end if;
  if exists (select 1 from public.assinaturas where user_id = auth.uid() and plano <> 'gratis') then return null; end if; -- conta paga antiga, sem linha de origem: o teste não pode rebaixar
  insert into public.assinaturas_origens (user_id, origem, plano, ativo, ate) values (auth.uid(), 'teste', 'investidor', true, fim) on conflict (user_id, origem) do nothing;
  get diagnostics n = row_count; return case when n = 1 then fim end;
end $$;
revoke all on function public.comecar_teste() from public, anon;
grant execute on function public.comecar_teste() to authenticated;
