-- 018: o Organizador vira plano pago (id 'organizacao'). 'gratis' continua sendo o valor de quem tem conta e não assina (o app aparece travado).
-- Só acrescenta um valor aceito e a ordem dos planos; nenhuma conta muda. Família segue só para quem convida com Investidor ou Assessoria. Pode rodar de novo.
alter table public.assinaturas drop constraint if exists assinaturas_plano_check;
alter table public.assinaturas add constraint assinaturas_plano_check check (plano in ('gratis', 'organizacao', 'investidor', 'completo'));
alter table public.assinaturas_origens drop constraint if exists assinaturas_origens_plano_check;
alter table public.assinaturas_origens add constraint assinaturas_origens_plano_check check (plano in ('gratis', 'organizacao', 'investidor', 'completo'));

create or replace function public.recalcular_plano(uid uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
declare v record; dono_pl text := 'gratis';
begin
  if not exists (select 1 from auth.users u where u.id = uid) then return; end if; -- conta sendo excluída (cascata): nada a recalcular
  select public.familia_plano_dono(l.dono) into dono_pl from public.familia_ligacoes l where l.membro = uid limit 1;
  dono_pl := coalesce(dono_pl, 'gratis');
  select x.plano, x.origem, x.ate into v from (
    select case when o.origem like '%familia' then
             case when dono_pl in ('gratis', 'organizacao') then 'gratis' when o.plano = 'completo' and dono_pl = 'completo' then 'completo' else 'investidor' end
           else o.plano end as plano, o.origem, o.ate
    from public.assinaturas_origens o
    where o.user_id = uid and o.ativo and o.plano <> 'gratis' and (o.ate is null or o.ate > now())) x
    where x.plano <> 'gratis'
    order by case x.plano when 'completo' then 3 when 'investidor' then 2 when 'organizacao' then 1 else 0 end desc, (x.origem like '%familia'), x.ate desc nulls first
    limit 1;
  insert into public.assinaturas (user_id, plano, status, origem, valido_ate, atualizado_em)
    values (uid, coalesce(v.plano, 'gratis'), 'ativo', coalesce(v.origem, 'manual'), v.ate, now())
    on conflict (user_id) do update set plano = excluded.plano, status = 'ativo', origem = excluded.origem, valido_ate = excluded.valido_ate, atualizado_em = now()
    where (assinaturas.plano, assinaturas.origem, assinaturas.valido_ate) is distinct from (excluded.plano, excluded.origem, excluded.valido_ate);
end $$;
revoke all on function public.recalcular_plano(uuid) from public, anon, authenticated;
