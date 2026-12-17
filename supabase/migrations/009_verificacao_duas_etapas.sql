-- 009: verificação em duas etapas (2FA). Quem ligou o app autenticador só lê e grava os próprios dados depois de digitar o
-- código (sessão com nível aal2). Senha vazada sozinha não abre a conta. Quem não ligou segue igual (aal1 basta).
-- Vale também para o consultor: se ele ligar a verificação, o acesso dele aos clientes passa a exigir o código.
-- As políticas são RESTRITIVAS: somam-se às de dono e de consultor que já existem (e nunca liberam nada sozinhas).
-- Pode rodar de novo sem erro.

-- true quando a sessão pode ver os dados: já passou pelo código (aal2) ou a conta não tem fator verificado
create or replace function public.mfa_ok() returns boolean
language sql stable security definer set search_path = public, auth as $$
  select coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2'
      or not exists (select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status = 'verified')
$$;
revoke all on function public.mfa_ok() from public, anon;
grant execute on function public.mfa_ok() to authenticated;

do $$
declare t text;
begin
  foreach t in array array['perfis', 'planos', 'assinaturas', 'assinaturas_origens', 'recomendacoes', 'consultores', 'pluggy_itens', 'assessoria_mensagens'] loop
    if to_regclass('public.' || t) is not null then
      execute format('drop policy if exists "2fa: exige o codigo" on public.%I', t);
      execute format('create policy "2fa: exige o codigo" on public.%I as restrictive for all to authenticated using (public.mfa_ok()) with check (public.mfa_ok())', t);
    end if;
  end loop;
end $$;

-- arquivos (extratos da importação e relatórios do assessor)
drop policy if exists "2fa: exige o codigo" on storage.objects;
create policy "2fa: exige o codigo" on storage.objects as restrictive for all to authenticated using (public.mfa_ok()) with check (public.mfa_ok());

-- funções que o app chama direto também pedem o código: excluir a conta com uma senha vazada seria o pior caso
create or replace function public.excluir_minha_conta() returns void
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'não autenticado'; end if;
  if not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if;
  delete from auth.users where id = uid;
end $$;
revoke all on function public.excluir_minha_conta() from public, anon;
grant execute on function public.excluir_minha_conta() to authenticated;

create or replace function public.atualizar_meu_plano() returns void
language plpgsql security definer set search_path = public as $$
begin if auth.uid() is null or not public.mfa_ok() then return; end if; perform public.recalcular_plano(auth.uid()); end $$;
revoke all on function public.atualizar_meu_plano() from public, anon;
grant execute on function public.atualizar_meu_plano() to authenticated;

-- correção da 008: excluir a conta apagava as origens em cascata e o gatilho tentava recriar a assinatura de quem já não existe
create or replace function public.recalcular_plano(uid uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
declare v record;
begin
  if not exists (select 1 from auth.users u where u.id = uid) then return; end if; -- conta sendo excluída (cascata): nada a recalcular
  select o.plano, o.origem, o.ate into v from public.assinaturas_origens o
    where o.user_id = uid and o.ativo and o.plano <> 'gratis' and (o.ate is null or o.ate > now())
    order by case o.plano when 'completo' then 2 when 'investidor' then 1 else 0 end desc, o.ate desc nulls first
    limit 1;
  insert into public.assinaturas (user_id, plano, status, origem, valido_ate, atualizado_em)
    values (uid, coalesce(v.plano, 'gratis'), 'ativo', coalesce(v.origem, 'manual'), v.ate, now())
    on conflict (user_id) do update set plano = excluded.plano, status = 'ativo', origem = excluded.origem, valido_ate = excluded.valido_ate, atualizado_em = now();
end $$;
revoke all on function public.recalcular_plano(uuid) from public, anon, authenticated;

-- funções internas (gatilhos) não podem ser chamadas pela API; is_consultor só para quem está logado (usada nas regras)
revoke all on function public.nova_assinatura() from public, anon, authenticated;
revoke all on function public.origens_gatilho() from public, anon, authenticated;
revoke all on function public.perfil_email() from public, anon, authenticated;
revoke all on function public.is_consultor() from public, anon;
grant execute on function public.is_consultor() to authenticated;
