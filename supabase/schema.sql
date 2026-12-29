-- Financial planning: banco de dados (Supabase / PostgreSQL)
-- Como usar: Supabase > SQL Editor > cole este arquivo inteiro e execute (pode rodar de novo sem problemas).
-- Segurança: cada cliente só enxerga os próprios dados (RLS). O consultor (tabela "consultores") enxerga perfis e assinaturas
-- de todos e, SOMENTE para clientes com o plano Assessoria ativo, também os planejamentos (é a "visão do consultor" do plano).

create table if not exists public.perfis (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nome text,
  email text,
  whatsapp text,
  dados jsonb not null default '{}'::jsonb,   -- preferências, patrimônio inicial, perfil de investidor, objetivo, carteira-alvo
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.planos (
  user_id uuid not null references auth.users(id) on delete cascade,
  ano int not null check (ano between 1990 and 2100),
  dados jsonb not null,                        -- rendas, despesas, orçamento, ativos do ano
  atualizado_em timestamptz not null default now(),
  primary key (user_id, ano)
);

create table if not exists public.assinaturas (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plano text not null default 'gratis' check (plano in ('gratis', 'organizacao', 'investidor', 'completo')), -- completo = plano Assessoria
  status text not null default 'ativo' check (status in ('ativo', 'pendente', 'cancelado')),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.consultores (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- Função auxiliar: o usuário logado é consultor?
create or replace function public.is_consultor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.consultores where user_id = auth.uid());
$$;

-- Todo novo usuário nasce com assinatura gratuita
create or replace function public.nova_assinatura() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.assinaturas (user_id) values (new.id) on conflict do nothing;
  return new;
end $$;
drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users for each row execute function public.nova_assinatura();

-- Regras de acesso (RLS)
alter table public.perfis enable row level security;
alter table public.planos enable row level security;
alter table public.assinaturas enable row level security;
alter table public.consultores enable row level security;

drop policy if exists "perfis: dono" on public.perfis;
create policy "perfis: dono" on public.perfis for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "perfis: consultor le" on public.perfis;
create policy "perfis: consultor le" on public.perfis for select using (public.is_consultor());

drop policy if exists "planos: dono" on public.planos;
create policy "planos: dono" on public.planos for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Assinatura: o cliente só LÊ a própria; quem altera é o consultor (ou o painel do Supabase/webhook de pagamento)
drop policy if exists "assinaturas: dono le" on public.assinaturas;
create policy "assinaturas: dono le" on public.assinaturas for select using (auth.uid() = user_id);
drop policy if exists "assinaturas: consultor" on public.assinaturas;
create policy "assinaturas: consultor" on public.assinaturas for all using (public.is_consultor()) with check (public.is_consultor());

drop policy if exists "consultores: le a propria linha" on public.consultores;
create policy "consultores: le a propria linha" on public.consultores for select using (auth.uid() = user_id);

-- Recomendação do assessor para cada cliente (carteira recomendada e notas). O cliente lê; só o consultor grava.
create table if not exists public.recomendacoes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  carteira jsonb not null default '[]'::jsonb,
  notas text not null default '',
  atualizado_em timestamptz not null default now()
);
alter table public.recomendacoes enable row level security;
drop policy if exists "recomendacoes: dono le" on public.recomendacoes;
create policy "recomendacoes: dono le" on public.recomendacoes for select using (auth.uid() = user_id);
drop policy if exists "recomendacoes: consultor" on public.recomendacoes;
create policy "recomendacoes: consultor" on public.recomendacoes for all using (public.is_consultor()) with check (public.is_consultor());

-- Visão do consultor: lê os planejamentos apenas de clientes com a Assessoria ativa
drop policy if exists "planos: consultor le assessoria" on public.planos;
create policy "planos: consultor le assessoria" on public.planos for select using (
  public.is_consultor() and exists (select 1 from public.assinaturas a where a.user_id = planos.user_id and a.plano = 'completo' and a.status = 'ativo')
);

-- Ingestão por IA: bucket privado; cada usuário só mexe na pasta com o próprio id
insert into storage.buckets (id, name, public) values ('ingestao', 'ingestao', false) on conflict (id) do nothing;
drop policy if exists "ingestao: dono envia" on storage.objects;
create policy "ingestao: dono envia" on storage.objects for insert to authenticated with check (bucket_id = 'ingestao' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "ingestao: dono le" on storage.objects;
create policy "ingestao: dono le" on storage.objects for select to authenticated using (bucket_id = 'ingestao' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "ingestao: dono apaga" on storage.objects;
create policy "ingestao: dono apaga" on storage.objects for delete to authenticated using (bucket_id = 'ingestao' and (storage.foldername(name))[1] = auth.uid()::text);

-- LGPD e segurança (o mesmo da migration 003)
-- 1) Excluir a própria conta (LGPD, art. 18, VI; exigido pela App Store): apaga o usuário de login e, em cascata,
--    perfil, planejamentos, assinatura, recomendação e a linha de consultor. Só a própria conta: usa auth.uid().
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

-- 2) O e-mail do perfil é sempre o da conta de login: o cliente não consegue aparecer para o consultor com outro e-mail.
create or replace function public.perfil_email() returns trigger
language plpgsql security definer set search_path = public, auth as $$
begin
  select u.email into new.email from auth.users u where u.id = new.user_id;
  return new;
end $$;
drop trigger if exists perfis_email on public.perfis;
create trigger perfis_email before insert or update on public.perfis for each row execute function public.perfil_email();

-- 3) Limites de tamanho (evitam abuso de espaço): perfil até 1 MB (inclui a foto), cada ano de planejamento até 5 MB,
--    nome até 200 caracteres e WhatsApp até 40. "not valid": vale para gravações novas sem travar dados antigos.
alter table public.perfis drop constraint if exists perfis_dados_tamanho;
alter table public.perfis add constraint perfis_dados_tamanho check (pg_column_size(dados) < 1048576) not valid;
alter table public.perfis drop constraint if exists perfis_textos;
alter table public.perfis add constraint perfis_textos check (char_length(coalesce(nome, '')) <= 200 and char_length(coalesce(whatsapp, '')) <= 40) not valid;
alter table public.planos drop constraint if exists planos_dados_tamanho;
alter table public.planos add constraint planos_dados_tamanho check (pg_column_size(dados) < 5242880) not valid;

-- 4) Espaço da leitura por IA: só PDF e até 10 MB por arquivo.
update storage.buckets set file_size_limit = 10485760, allowed_mime_types = array['application/pdf'] where id = 'ingestao';

-- DEPOIS de criar a sua conta no site, torne-se consultor (troque pelo seu e-mail):
-- insert into public.consultores (user_id) select id from auth.users where email = 'seu-email@exemplo.com';

-- ===== pagamento automático e origens do plano (igual à migration 008) =====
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
  plano text not null check (plano in ('gratis', 'organizacao', 'investidor', 'completo')),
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

-- ===== conexões de Open Finance (igual à migration 005) =====
-- 005: dono de cada conexão de Open Finance (Pluggy). Pelo MeuPluggy a Pluggy cria a conexão sem dono (clientUserId vazio)
-- e não deixa gravar depois; aqui fica o registro. A Edge Function "pluggy" grava o usuário na primeira leitura de uma
-- conexão nova e sem dono; a chave primária impede que outro usuário tome a mesma conexão. Apagar a conta apaga o registro.
-- Pode rodar de novo sem erro.
create table if not exists public.pluggy_itens (
  item_id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  criado_em timestamptz not null default now()
);
alter table public.pluggy_itens enable row level security;
drop policy if exists "pluggy_itens: dono le" on public.pluggy_itens;
create policy "pluggy_itens: dono le" on public.pluggy_itens for select using (auth.uid() = user_id);
drop policy if exists "pluggy_itens: dono grava" on public.pluggy_itens;
create policy "pluggy_itens: dono grava" on public.pluggy_itens for insert with check (auth.uid() = user_id);
drop policy if exists "pluggy_itens: dono apaga" on public.pluggy_itens;
create policy "pluggy_itens: dono apaga" on public.pluggy_itens for delete using (auth.uid() = user_id);
revoke all on public.pluggy_itens from anon;

-- ===== conversa com o assessor (igual à migration 006) =====
-- Migração 006: conversa entre o cliente e o assessor (página Assessoria do App).
-- O cliente lê só a própria conversa e escreve como "cliente"; o consultor (public.is_consultor) lê e escreve em todas.
-- Relatórios que o assessor manda ficam no bucket privado "assessoria", numa pasta com o id do cliente.
create table if not exists public.assessoria_mensagens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  de text not null check (de in ('assessor', 'cliente')),
  texto text not null default '' check (char_length(texto) <= 4000),
  anexo text,
  anexo_nome text check (anexo_nome is null or char_length(anexo_nome) <= 200),
  criado_em timestamptz not null default now()
);
create index if not exists assessoria_mensagens_user_idx on public.assessoria_mensagens (user_id, criado_em);
alter table public.assessoria_mensagens enable row level security;
drop policy if exists "assessoria: dono le" on public.assessoria_mensagens;
create policy "assessoria: dono le" on public.assessoria_mensagens for select using (auth.uid() = user_id);
drop policy if exists "assessoria: dono escreve" on public.assessoria_mensagens;
create policy "assessoria: dono escreve" on public.assessoria_mensagens for insert with check (auth.uid() = user_id and de = 'cliente' and anexo is null);
drop policy if exists "assessoria: consultor" on public.assessoria_mensagens;
create policy "assessoria: consultor" on public.assessoria_mensagens for all using (public.is_consultor()) with check (public.is_consultor());

insert into storage.buckets (id, name, public) values ('assessoria', 'assessoria', false) on conflict (id) do nothing;
drop policy if exists "assessoria: cliente le os seus" on storage.objects;
create policy "assessoria: cliente le os seus" on storage.objects for select using (bucket_id = 'assessoria' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "assessoria: consultor arquivos" on storage.objects;
create policy "assessoria: consultor arquivos" on storage.objects for all using (bucket_id = 'assessoria' and public.is_consultor()) with check (bucket_id = 'assessoria' and public.is_consultor());

-- ===== excluir a conta com prazo de 30 dias (igual à migration 007) =====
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

-- ===== verificação em duas etapas (igual à migration 009) =====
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


-- funções internas (gatilhos) não podem ser chamadas pela API; is_consultor só para quem está logado (usada nas regras)
revoke all on function public.nova_assinatura() from public, anon, authenticated;
revoke all on function public.origens_gatilho() from public, anon, authenticated;
revoke all on function public.perfil_email() from public, anon, authenticated;
revoke all on function public.is_consultor() from public, anon;
grant execute on function public.is_consultor() to authenticated;
-- 010: códigos de recuperação da verificação em duas etapas. Ao ligar o 2FA, o app gera 10 códigos de uso único, mostra
-- uma vez para o cliente guardar e grava só o resumo (SHA-256 de "<user_id>:<código>"). Perdeu o celular: entra com a
-- senha e um código; a Edge Function "recuperar-2fa" confere, gasta o código e desliga o 2FA para ele ligar de novo.
-- O cliente nunca lê os resumos (só quantos restam). Pode rodar de novo sem erro.
create table if not exists public.mfa_recuperacao (
  user_id uuid not null references auth.users(id) on delete cascade,
  hash text not null check (hash ~ '^[0-9a-f]{64}$'),
  criado_em timestamptz not null default now(),
  primary key (user_id, hash)
);
alter table public.mfa_recuperacao enable row level security;
revoke all on public.mfa_recuperacao from anon;
drop policy if exists "recuperacao: dono grava" on public.mfa_recuperacao;
create policy "recuperacao: dono grava" on public.mfa_recuperacao for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "recuperacao: dono apaga" on public.mfa_recuperacao;
create policy "recuperacao: dono apaga" on public.mfa_recuperacao for delete to authenticated using (auth.uid() = user_id);
-- trocar os códigos exige a sessão com o código do app (mesma regra da 009)
drop policy if exists "2fa: exige o codigo" on public.mfa_recuperacao;
create policy "2fa: exige o codigo" on public.mfa_recuperacao as restrictive for all to authenticated using (public.mfa_ok()) with check (public.mfa_ok());

-- quantos códigos ainda restam (o app mostra "8 de 10")
create or replace function public.mfa_codigos_restantes() returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.mfa_recuperacao where user_id = auth.uid()
$$;
revoke all on function public.mfa_codigos_restantes() from public, anon;
grant execute on function public.mfa_codigos_restantes() to authenticated;

-- tentativas de recuperação (a Edge Function limita a 5 por hora); só o servidor lê e grava
create table if not exists public.mfa_tentativas (
  user_id uuid not null references auth.users(id) on delete cascade,
  em timestamptz not null default now()
);
create index if not exists mfa_tentativas_idx on public.mfa_tentativas (user_id, em);
alter table public.mfa_tentativas enable row level security;
revoke all on public.mfa_tentativas from anon, authenticated;

-- 011: cache das cotações (só a Edge Function cotacoes lê e grava)
create table if not exists public.cotacoes_cache (chave text primary key, valor numeric not null, em timestamptz not null default now());
alter table public.cotacoes_cache enable row level security;
revoke all on public.cotacoes_cache from anon, authenticated;

-- ===== Família: juntar contas (igual à migration 012) =====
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

-- ===== Família: plano de família por 1/3 do preço (igual à migration 013) =====
-- 013: plano de família. Quem entra na família por convite assina o MESMO plano de quem convidou por 1/3 do preço
-- (produto próprio na App Store/Google Play, no Mercado Pago, ou liberado à mão pelo consultor). Essas origens
-- (loja_familia, mp_familia, manual_familia) só valem enquanto: a pessoa está numa família (ligação aceita) E quem
-- convidou tem o plano ativo por uma origem própria. O plano dado é o menor entre o pago e o de quem convidou.
-- Quem convidou parou de pagar: o membro cai na hora (o app avisa os dois). O membro parou: só ele cai, segue na família.
-- Saiu da família (qualquer um desfez): o preço de família deixa de valer. Uma família por pessoa, sem cadeia.
-- Convite com código curto de 8 letras (para digitar) e no máximo 10 tentativas erradas por hora. Pode rodar de novo.
alter table public.assinaturas_origens drop constraint if exists assinaturas_origens_origem_check;
alter table public.assinaturas_origens add constraint assinaturas_origens_origem_check
  check (origem in ('mp_mensal', 'mp_pacote', 'loja', 'manual', 'loja_familia', 'mp_familia', 'manual_familia', 'teste'));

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
create or replace function public.familia_codigo_norm(c text) returns text language sql immutable set search_path = public as $$ select upper(regexp_replace(coalesce(c, ''), '[^0-9A-Za-z]', '', 'g')) $$;
revoke all on function public.familia_codigo_norm(text) from public, anon, authenticated;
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
-- 014: o consultor conta como Assessoria na Família (convida, e quem entra recebe o plano de família).
-- Antes, o consultor sem assinatura própria via "Juntar contas é do plano Assessoria". Pode rodar de novo.
create or replace function public.familia_plano_dono(d uuid) returns text
language sql stable security definer set search_path = public as $$
  select case when exists (select 1 from public.consultores c where c.user_id = d) then 'completo' else
    coalesce((select a.plano from public.assinaturas a where a.user_id = d and a.plano <> 'gratis' and a.status = 'ativo'
      and a.origem not like '%familia' and (a.valido_ate is null or a.valido_ate > now())), 'gratis') end
$$;
revoke all on function public.familia_plano_dono(uuid) from public, anon, authenticated;

-- 016: a tela de entrada do App pergunta se um e-mail já tem conta, para pedir a senha ou começar o cadastro. Pode rodar de novo.
-- Responde só 'senha' (tem conta com senha), 'social' (entra só com Google/Apple) ou 'nao'; sem resposta (null) quando passa do limite.
-- Quem pergunta não está logado, então há limite por endereço de rede (20 por hora) e geral (600 por hora). Do endereço fica só um resumo, apagado em 24 h.
create table if not exists public.conta_consultas (origem text not null, em timestamptz not null default now());
create index if not exists conta_consultas_idx on public.conta_consultas (em, origem);
alter table public.conta_consultas enable row level security;
revoke all on public.conta_consultas from anon, authenticated;

create or replace function public.conta_existe(p_email text) returns text
language plpgsql volatile security definer set search_path = public as $$
declare h jsonb := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb; o text; s text; achou boolean;
begin
  if p_email is null or length(p_email) > 254 or p_email !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]{2,}$' then return null; end if;
  -- cf-connecting-ip vem da rede do Supabase; o x-forwarded-for pode ser inventado por quem chama, então só serve de reserva
  o := encode(sha256(convert_to(coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', '?') || current_date::text, 'UTF8')), 'hex');
  delete from public.conta_consultas where em < now() - interval '24 hours';
  if (select count(*) from public.conta_consultas where origem = o and em > now() - interval '1 hour') >= 20
    or (select count(*) from public.conta_consultas where em > now() - interval '1 hour') >= 600 then return null; end if;
  insert into public.conta_consultas (origem) values (o);
  select coalesce(u.encrypted_password, ''), true into s, achou from auth.users u where lower(u.email) = lower(trim(p_email)) limit 1;
  return case when achou is null then 'nao' when s = '' then 'social' else 'senha' end;
end $$;
revoke all on function public.conta_existe(text) from public;
grant execute on function public.conta_existe(text) to anon, authenticated;

-- 017: teste grátis do plano Investidor (7 dias, sem cartão, uma vez por conta). Pode rodar de novo.
-- É mais uma origem de plano (008/013): vale até "ate" e some sozinha, sem derrubar um plano pago por outra origem.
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

-- ===== o consultor vê só o necessário (igual à migration 019) =====
-- 019: o consultor só lê o perfil COMPLETO (gastos vistos no celular, saldos dos bancos, carteira) de quem tem a Assessoria ativa.
-- Dos outros clientes ele recebe só o cadastro e o diagnóstico, pela função clientes_lista(). Antes, a regra "perfis: consultor le"
-- entregava o perfil inteiro de todos, e o Aviso de privacidade diz que não. Também: o cliente pode apagar os arquivos que recebeu do consultor
-- (usado ao excluir a conta). Pode rodar de novo sem erro.

drop policy if exists "perfis: consultor le" on public.perfis;
create policy "perfis: consultor le" on public.perfis for select using (
  public.is_consultor() and exists (select 1 from public.assinaturas a where a.user_id = perfis.user_id and a.plano = 'completo' and a.status = 'ativo' and (a.valido_ate is null or a.valido_ate > now()))
);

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

drop policy if exists "assessoria: cliente apaga os seus" on storage.objects;
create policy "assessoria: cliente apaga os seus" on storage.objects for delete to authenticated using (bucket_id = 'assessoria' and (storage.foldername(name))[1] = auth.uid()::text);

-- 020: quantos aparelhos chegam a cada tela até a compra. Só um total por dia e por tela: nada identifica a pessoa. As chaves são as de E.FUNIL (engine.js).
-- Quem visita só soma 1 a uma tela conhecida; só o consultor lê. Pode rodar de novo sem erro.
create table if not exists public.funil (dia date not null, passo text not null, n integer not null default 0, primary key (dia, passo));
alter table public.funil enable row level security; -- sem política: ninguém lê nem grava direto, só pelas funções abaixo
revoke all on public.funil from public, anon, authenticated;

create or replace function public.funil_conta(p_passo text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_passo is null or p_passo not in ('inicio', 'oi', 'trava', 'renda', 'fica', 'guardado', 'quero', 'verdade', 'virada', 'acordo', 'ver', 'plano', 'c-nova', 'c-fone', 'c-pais', 'oferta', 'ultima', 'convite', 'teste', 'assinar') then return; end if;
  -- shortcut: sem limite por visitante, alguém mal-intencionado pode inflar os totais; se acontecer, contar por uma Edge Function com limite por IP
  insert into public.funil as f (dia, passo, n) values ((now() at time zone 'America/Sao_Paulo')::date, p_passo, 1) on conflict (dia, passo) do update set n = f.n + 1;
end $$;
revoke all on function public.funil_conta(text) from public;
grant execute on function public.funil_conta(text) to anon, authenticated;

create or replace function public.funil_le(p_dias integer default 30) returns table (passo text, n bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_consultor() or not public.mfa_ok() then raise exception 'só o consultor'; end if;
  return query select f.passo, sum(f.n)::bigint from public.funil f where f.dia > (now() at time zone 'America/Sao_Paulo')::date - greatest(1, least(p_dias, 366)) group by f.passo;
end $$;
revoke all on function public.funil_le(integer) from public, anon;
grant execute on function public.funil_le(integer) to authenticated;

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
