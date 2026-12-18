-- 013: plano de família. Quem entra na família por convite assina o MESMO plano de quem convidou por 1/3 do preço
-- (produto próprio na App Store/Google Play, no Mercado Pago, ou liberado à mão pelo consultor). Essas origens
-- (loja_familia, mp_familia, manual_familia) só valem enquanto: a pessoa está numa família (ligação aceita) E quem
-- convidou tem o plano ativo por uma origem própria. O plano dado é o menor entre o pago e o de quem convidou.
-- Quem convidou parou de pagar: o membro cai na hora (o app avisa os dois). O membro parou: só ele cai, segue na família.
-- Saiu da família (qualquer um desfez): o preço de família deixa de valer. Uma família por pessoa, sem cadeia.
-- Convite com código curto de 8 letras (para digitar) e no máximo 10 tentativas erradas por hora. Pode rodar de novo.
alter table public.assinaturas_origens drop constraint if exists assinaturas_origens_origem_check;
alter table public.assinaturas_origens add constraint assinaturas_origens_origem_check
  check (origem in ('mp_mensal', 'mp_pacote', 'loja', 'manual', 'loja_familia', 'mp_familia', 'manual_familia'));

-- plano de quem convidou, só pelas origens próprias (nunca por outra família)
create or replace function public.familia_plano_dono(d uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce((select a.plano from public.assinaturas a where a.user_id = d and a.plano <> 'gratis' and a.status = 'ativo'
    and a.origem not like '%familia' and (a.valido_ate is null or a.valido_ate > now())), 'gratis')
$$;
revoke all on function public.familia_plano_dono(uuid) from public, anon, authenticated;

create or replace function public.recalcular_plano(uid uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
declare v record; dono_pl text := 'gratis';
begin
  if not exists (select 1 from auth.users u where u.id = uid) then return; end if; -- conta sendo excluída (cascata): nada a recalcular
  select public.familia_plano_dono(l.dono) into dono_pl from public.familia_ligacoes l where l.membro = uid limit 1;
  dono_pl := coalesce(dono_pl, 'gratis');
  select x.plano, x.origem, x.ate into v from (
    select case when o.origem like '%familia' then
             case when dono_pl = 'gratis' then 'gratis' when o.plano = 'completo' and dono_pl = 'completo' then 'completo' else 'investidor' end
           else o.plano end as plano, o.origem, o.ate
    from public.assinaturas_origens o
    where o.user_id = uid and o.ativo and o.plano <> 'gratis' and (o.ate is null or o.ate > now())) x
    where x.plano <> 'gratis'
    order by case x.plano when 'completo' then 2 when 'investidor' then 1 else 0 end desc, (x.origem like '%familia'), x.ate desc nulls first
    limit 1;
  insert into public.assinaturas (user_id, plano, status, origem, valido_ate, atualizado_em)
    values (uid, coalesce(v.plano, 'gratis'), 'ativo', coalesce(v.origem, 'manual'), v.ate, now())
    on conflict (user_id) do update set plano = excluded.plano, status = 'ativo', origem = excluded.origem, valido_ate = excluded.valido_ate, atualizado_em = now()
    where (assinaturas.plano, assinaturas.origem, assinaturas.valido_ate) is distinct from (excluded.plano, excluded.origem, excluded.valido_ate);
end $$;
revoke all on function public.recalcular_plano(uuid) from public, anon, authenticated;

-- o plano de quem convidou mudou: recalcula os membros. A ligação entrou ou saiu: recalcula o membro.
create or replace function public.familia_gatilho_dono() returns trigger
language plpgsql security definer set search_path = public as $$
declare m uuid;
begin
  for m in select l.membro from public.familia_ligacoes l where l.dono = new.user_id and l.membro is not null loop perform public.recalcular_plano(m); end loop;
  return null;
end $$;
revoke all on function public.familia_gatilho_dono() from public, anon, authenticated;
drop trigger if exists familia_dono_recalcula on public.assinaturas;
create trigger familia_dono_recalcula after insert or update on public.assinaturas for each row execute function public.familia_gatilho_dono();

create or replace function public.familia_gatilho_ligacao() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op <> 'INSERT' and old.membro is not null then perform public.recalcular_plano(old.membro); end if;
  if tg_op <> 'DELETE' and new.membro is not null and new.membro is distinct from old.membro then perform public.recalcular_plano(new.membro); end if;
  return null;
end $$;
revoke all on function public.familia_gatilho_ligacao() from public, anon, authenticated;
drop trigger if exists familia_ligacao_recalcula on public.familia_ligacoes;
create trigger familia_ligacao_recalcula after insert or update or delete on public.familia_ligacoes for each row execute function public.familia_gatilho_ligacao();

-- tentativas de código erradas (máx. 10 por hora); só o servidor lê e grava
create table if not exists public.familia_tentativas (user_id uuid not null references auth.users(id) on delete cascade, em timestamptz not null default now());
create index if not exists familia_tentativas_idx on public.familia_tentativas (user_id, em);
alter table public.familia_tentativas enable row level security;
revoke all on public.familia_tentativas from anon, authenticated;

-- código curto: 8 letras e números sem os que se confundem (0/O, 1/I/L); guardado só o resumo
create or replace function public.familia_codigo_norm(c text) returns text language sql immutable as $$ select upper(regexp_replace(coalesce(c, ''), '[^0-9A-Za-z]', '', 'g')) $$;
create or replace function public.familia_convidar() returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); alf text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; h text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''); cod text := ''; i int;
begin
  if uid is null then raise exception 'não autenticado'; end if;
  if not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if;
  if public.familia_plano_dono(uid) <> 'completo' then raise exception 'juntar contas é do plano Assessoria'; end if;
  if exists (select 1 from public.familia_ligacoes where membro = uid) then raise exception 'quem entrou por convite não convida: só quem começou a família'; end if;
  delete from public.familia_ligacoes where dono = uid and membro is null;
  if (select count(*) from public.familia_ligacoes where dono = uid) >= 5 then raise exception 'limite de 5 contas juntas'; end if;
  for i in 0..7 loop cod := cod || substr(alf, 1 + (('x' || substr(h, i * 4 + 1, 4))::bit(16)::int % length(alf)), 1); end loop;
  insert into public.familia_ligacoes (dono, codigo_hash, nome_dono)
    values (uid, encode(sha256(convert_to(cod, 'UTF8')), 'hex'), left((select nome from public.perfis where user_id = uid), 80));
  return cod;
end $$;
revoke all on function public.familia_convidar() from public, anon;
grant execute on function public.familia_convidar() to authenticated;

-- ver (confirmar = false) ou aceitar o convite. Devolve { ok, nome, plano } ou { erro }; erro conta como tentativa
drop function if exists public.familia_aceitar(text);
create or replace function public.familia_aceitar(codigo text, confirmar boolean default true) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); l public.familia_ligacoes; c text := public.familia_codigo_norm(codigo); pl text;
begin
  if uid is null then return jsonb_build_object('erro', 'não autenticado'); end if;
  if not public.mfa_ok() then return jsonb_build_object('erro', 'verificação em duas etapas pendente'); end if;
  if (select count(*) from public.familia_tentativas where user_id = uid and em > now() - interval '1 hour') >= 10 then return jsonb_build_object('erro', 'muitas tentativas: espere uma hora'); end if;
  select * into l from public.familia_ligacoes where codigo_hash = encode(sha256(convert_to(c, 'UTF8')), 'hex') and membro is null for update;
  if not found or l.expira_em < now() then insert into public.familia_tentativas (user_id) values (uid); return jsonb_build_object('erro', 'convite inválido ou vencido'); end if;
  if l.dono = uid then return jsonb_build_object('erro', 'esse convite é seu: envie para a outra pessoa'); end if;
  if exists (select 1 from public.familia_ligacoes where membro = uid and dono <> l.dono) then return jsonb_build_object('erro', 'você já está em outra família: saia dela antes'); end if;
  if exists (select 1 from public.familia_ligacoes where dono = uid and membro is not null) then return jsonb_build_object('erro', 'você já começou uma família: desfaça antes de entrar em outra'); end if;
  pl := public.familia_plano_dono(l.dono);
  if not confirmar then return jsonb_build_object('ok', true, 'nome', l.nome_dono, 'plano', pl); end if;
  if exists (select 1 from public.familia_ligacoes where membro = uid and dono = l.dono) then delete from public.familia_ligacoes where id = l.id; return jsonb_build_object('ok', true, 'nome', l.nome_dono, 'plano', pl); end if;
  update public.familia_ligacoes set membro = uid, codigo_hash = null, aceito_em = now(),
    nome_membro = left((select nome from public.perfis where user_id = uid), 80) where id = l.id;
  return jsonb_build_object('ok', true, 'nome', l.nome_dono, 'plano', pl);
end $$;
revoke all on function public.familia_aceitar(text, boolean) from public, anon;
grant execute on function public.familia_aceitar(text, boolean) to authenticated;

-- o membro sabe se o plano de quem convidou está valendo (para o aviso "a família está pausada")
create or replace function public.familia_estado() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce((select jsonb_build_object('dono', l.dono, 'plano_dono', public.familia_plano_dono(l.dono)) from public.familia_ligacoes l where l.membro = auth.uid() limit 1), '{}'::jsonb)
$$;
revoke all on function public.familia_estado() from public, anon;
grant execute on function public.familia_estado() to authenticated;

-- a leitura dos planos segue a mesma regra do plano de quem convidou (só origens próprias)
create or replace function public.familia_le(alvo uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.familia_ligacoes l
    where l.membro is not null and ((l.dono = auth.uid() and l.membro = alvo) or (l.membro = auth.uid() and l.dono = alvo))
      and public.familia_plano_dono(l.dono) = 'completo')
$$;
