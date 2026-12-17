-- 008: pagamento automático (Mercado Pago) e várias origens de plano. Pode rodar de novo sem erro.
-- Cada forma de pagamento tem a sua linha em assinaturas_origens:
--   mp_mensal (assinatura mensal no cartão), mp_pacote (pagamento único: Pix, cartão parcelado ou boleto, vale até "ate"),
--   loja (App Store / Google Play) e manual (o consultor liberou).
-- O plano da conta (public.assinaturas) é recalculado por gatilho: o maior plano entre as origens ativas e dentro da validade.
-- Assim, o fim de uma origem não derruba o plano pago por outra.

alter table public.assinaturas add column if not exists origem text not null default 'manual';
alter table public.assinaturas add column if not exists valido_ate timestamptz; -- vazio = sem data (renovação automática)

create table if not exists public.assinaturas_origens (
  user_id uuid not null references auth.users(id) on delete cascade,
  origem text not null check (origem in ('mp_mensal', 'mp_pacote', 'loja', 'manual')),
  plano text not null check (plano in ('gratis', 'investidor', 'completo')),
  ativo boolean not null default true,
  ate timestamptz,             -- fim da validade (pacote); vazio = enquanto estiver ativo
  ref text,                    -- id no Mercado Pago (assinatura ou último pagamento), para não aplicar o mesmo aviso duas vezes
  atualizado_em timestamptz not null default now(),
  primary key (user_id, origem)
);
alter table public.assinaturas_origens enable row level security;
drop policy if exists "origens: dono le" on public.assinaturas_origens;
create policy "origens: dono le" on public.assinaturas_origens for select using (auth.uid() = user_id);
drop policy if exists "origens: consultor" on public.assinaturas_origens;
create policy "origens: consultor" on public.assinaturas_origens for all using (public.is_consultor()) with check (public.is_consultor());

-- quem já tem plano pago hoje (liberado à mão) vira uma origem "manual", para não perder o plano no primeiro recálculo
insert into public.assinaturas_origens (user_id, origem, plano, ativo)
  select user_id, 'manual', plano, status = 'ativo' from public.assinaturas where plano <> 'gratis'
  on conflict (user_id, origem) do nothing;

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

create or replace function public.origens_gatilho() returns trigger
language plpgsql security definer set search_path = public as $$
begin perform public.recalcular_plano(coalesce(new.user_id, old.user_id)); return null; end $$;
drop trigger if exists origens_recalcula on public.assinaturas_origens;
create trigger origens_recalcula after insert or update or delete on public.assinaturas_origens for each row execute function public.origens_gatilho();

-- o cliente pede o recálculo ao entrar (um pacote venceu e há outra origem ativa, por exemplo)
create or replace function public.atualizar_meu_plano() returns void
language plpgsql security definer set search_path = public as $$
begin if auth.uid() is null then return; end if; perform public.recalcular_plano(auth.uid()); end $$;
revoke all on function public.atualizar_meu_plano() from public, anon;
grant execute on function public.atualizar_meu_plano() to authenticated;

-- acesso do consultor aos planejamentos: plano Assessoria ativo e dentro da validade
drop policy if exists "planos: consultor le assessoria" on public.planos;
create policy "planos: consultor le assessoria" on public.planos for select using (
  public.is_consultor() and exists (select 1 from public.assinaturas a where a.user_id = planos.user_id and a.plano = 'completo' and a.status = 'ativo' and (a.valido_ate is null or a.valido_ate > now()))
);
