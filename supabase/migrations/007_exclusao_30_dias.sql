-- 007: excluir a conta com 30 dias de prazo. O app grava perfis.dados.exclusao = { pedida, em } e sai da conta;
-- entrando de novo antes da data, a pessoa pode cancelar. Passada a data, uma tarefa diária apaga o usuário de login
-- e, em cascata, perfil, planejamentos, assinatura, conexões e mensagens. Pode rodar de novo sem erro.

-- 1) Excluir a própria conta na hora (vinha da 003, que não tinha sido aplicada): só a própria conta, por auth.uid().
create or replace function public.excluir_minha_conta() returns void
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'não autenticado'; end if;
  if to_regprocedure('public.mfa_ok()') is not null and not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if; -- 009 (2FA)
  delete from auth.users where id = uid;
end $$;
revoke all on function public.excluir_minha_conta() from public, anon;
grant execute on function public.excluir_minha_conta() to authenticated;

-- 2) Apaga quem pediu a exclusão e passou do prazo. Só roda pelo agendador (sem acesso para o app).
create or replace function public.excluir_contas_vencidas() returns integer
language plpgsql security definer set search_path = public, auth as $$
declare n integer;
begin
  with alvo as (
    select p.user_id from public.perfis p
    where jsonb_typeof(p.dados -> 'exclusao') = 'object'
      and (p.dados -> 'exclusao' ->> 'em') ~ '^\d{4}-\d{2}-\d{2}'
      and (p.dados -> 'exclusao' ->> 'em')::timestamptz <= now()
  )
  delete from auth.users u using alvo where u.id = alvo.user_id;
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.excluir_contas_vencidas() from public, anon, authenticated;

-- 3) Todo dia às 03:15 (UTC).
create extension if not exists pg_cron;
select cron.unschedule('excluir-contas-vencidas') where exists (select 1 from cron.job where jobname = 'excluir-contas-vencidas');
select cron.schedule('excluir-contas-vencidas', '15 3 * * *', $$select public.excluir_contas_vencidas()$$);
