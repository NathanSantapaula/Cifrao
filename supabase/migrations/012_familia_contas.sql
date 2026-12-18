-- 012: Família, "Juntar contas". Cada pessoa continua com o próprio login; quem tem o plano Assessoria convida por link
-- e, depois que o convidado aceita, os dois LEEM os planejamentos um do outro (só leitura: ninguém grava no plano do
-- outro, porque a única regra de escrita em planos segue sendo "planos: dono"). O link leva um código aleatório; o banco
-- guarda só o resumo SHA-256. Vale enquanto quem convidou tiver a Assessoria ativa. Qualquer um dos dois desfaz.
-- Apagar uma das contas apaga a ligação. Exige o código do app (2FA) como as outras tabelas. Pode rodar de novo sem erro.
create table if not exists public.familia_ligacoes (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null references auth.users(id) on delete cascade,      -- quem convidou (paga a Assessoria)
  membro uuid references auth.users(id) on delete cascade,             -- quem aceitou (vazio enquanto o convite está aberto)
  codigo_hash text unique check (codigo_hash ~ '^[0-9a-f]{64}$'),      -- resumo do código do link; apagado ao aceitar
  nome_dono text check (char_length(nome_dono) <= 80),
  nome_membro text check (char_length(nome_membro) <= 80),
  criado_em timestamptz not null default now(),
  expira_em timestamptz not null default now() + interval '7 days',
  aceito_em timestamptz,
  check (membro is null or membro <> dono)
);
create unique index if not exists familia_ligacoes_par on public.familia_ligacoes (least(dono, membro), greatest(dono, membro)) where membro is not null;
alter table public.familia_ligacoes enable row level security;
revoke all on public.familia_ligacoes from anon;
revoke insert, update on public.familia_ligacoes from authenticated; -- criar e aceitar só pelas funções abaixo
drop policy if exists "familia: os dois leem" on public.familia_ligacoes;
create policy "familia: os dois leem" on public.familia_ligacoes for select to authenticated using (auth.uid() = dono or auth.uid() = membro);
drop policy if exists "familia: os dois desfazem" on public.familia_ligacoes;
create policy "familia: os dois desfazem" on public.familia_ligacoes for delete to authenticated using (auth.uid() = dono or auth.uid() = membro);
drop policy if exists "2fa: exige o codigo" on public.familia_ligacoes;
create policy "2fa: exige o codigo" on public.familia_ligacoes as restrictive for all to authenticated using (public.mfa_ok()) with check (public.mfa_ok());

-- quem está logado pode ler o planejamento de "alvo"? (ligação aceita nos dois sentidos e a Assessoria de quem convidou ativa)
create or replace function public.familia_le(alvo uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.familia_ligacoes l join public.assinaturas a on a.user_id = l.dono
    where l.membro is not null and ((l.dono = auth.uid() and l.membro = alvo) or (l.membro = auth.uid() and l.dono = alvo))
      and a.plano = 'completo' and a.status = 'ativo' and (a.valido_ate is null or a.valido_ate > now()))
$$;
revoke all on function public.familia_le(uuid) from public, anon;
grant execute on function public.familia_le(uuid) to authenticated;

drop policy if exists "planos: familia le" on public.planos;
create policy "planos: familia le" on public.planos for select to authenticated using (public.familia_le(user_id));

-- cria o convite e devolve o código (só aparece aqui, uma vez). Até 5 ligações por conta; convites velhos e abertos somem.
create or replace function public.familia_convidar() returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); cod text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if uid is null then raise exception 'não autenticado'; end if;
  if not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if;
  if not exists (select 1 from public.assinaturas a where a.user_id = uid and a.plano = 'completo' and a.status = 'ativo' and (a.valido_ate is null or a.valido_ate > now()))
    then raise exception 'juntar contas é do plano Assessoria'; end if;
  delete from public.familia_ligacoes where dono = uid and membro is null;
  if (select count(*) from public.familia_ligacoes where dono = uid or membro = uid) >= 5 then raise exception 'limite de 5 contas juntas'; end if;
  insert into public.familia_ligacoes (dono, codigo_hash, nome_dono)
    values (uid, encode(sha256(convert_to(cod, 'UTF8')), 'hex'), left((select nome from public.perfis where user_id = uid), 80));
  return cod;
end $$;
revoke all on function public.familia_convidar() from public, anon;
grant execute on function public.familia_convidar() to authenticated;

-- aceita o convite do link; devolve o nome de quem convidou
create or replace function public.familia_aceitar(codigo text) returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); l public.familia_ligacoes;
begin
  if uid is null then raise exception 'não autenticado'; end if;
  if not public.mfa_ok() then raise exception 'verificação em duas etapas pendente'; end if;
  select * into l from public.familia_ligacoes where codigo_hash = encode(sha256(convert_to(coalesce(codigo, ''), 'UTF8')), 'hex') and membro is null for update;
  if not found or l.expira_em < now() then raise exception 'convite inválido ou vencido'; end if;
  if l.dono = uid then raise exception 'esse convite é seu: envie o link para a outra pessoa'; end if;
  if exists (select 1 from public.familia_ligacoes where membro is not null and least(dono, membro) = least(l.dono, uid) and greatest(dono, membro) = greatest(l.dono, uid))
    then delete from public.familia_ligacoes where id = l.id; return l.nome_dono; end if;
  update public.familia_ligacoes set membro = uid, codigo_hash = null, aceito_em = now(),
    nome_membro = left((select nome from public.perfis where user_id = uid), 80) where id = l.id;
  return l.nome_dono;
end $$;
revoke all on function public.familia_aceitar(text) from public, anon;
grant execute on function public.familia_aceitar(text) to authenticated;
