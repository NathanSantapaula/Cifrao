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
