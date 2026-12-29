-- 022: Acessos e dispositivos (Perfil > Segurança). A pessoa vê onde a própria conta está aberta e fecha a sessão que quiser.
-- Lê auth.sessions só da conta de quem chama; não devolve o IP. Pode rodar de novo sem erro.
create or replace function public.meus_acessos() returns table (id uuid, visto timestamptz, agente text, atual boolean)
language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'não autenticado'; end if;
  if not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if;
  return query select s.id, greatest(s.created_at, s.updated_at, s.refreshed_at at time zone 'utc'), left(s.user_agent, 300), s.id::text = coalesce(auth.jwt() ->> 'session_id', '')
    from auth.sessions s where s.user_id = auth.uid() and (s.not_after is null or s.not_after > now()) order by 4 desc, 2 desc limit 40;
end $$;
-- fecha uma sessão da própria conta, nunca a que está em uso (para essa existe o Sair)
create or replace function public.encerrar_acesso(p uuid) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'não autenticado'; end if;
  if not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if;
  delete from auth.sessions s where s.id = p and s.user_id = auth.uid() and s.id::text <> coalesce(auth.jwt() ->> 'session_id', '');
  return found;
end $$;
revoke all on function public.meus_acessos() from public, anon;
revoke all on function public.encerrar_acesso(uuid) from public, anon;
grant execute on function public.meus_acessos() to authenticated;
grant execute on function public.encerrar_acesso(uuid) to authenticated;
