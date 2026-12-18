-- 011: cache das cotações (ações, FIIs, ETFs) e dos índices (CDI e IPCA ao ano) usados no valor a mercado da carteira.
-- Só a Edge Function "cotacoes" (chave de serviço) lê e grava; o app recebe pela função. Pode rodar de novo sem erro.
create table if not exists public.cotacoes_cache (
  chave text primary key,            -- ticker (ex.: ITSA4) ou índice (_cdi, _ipca)
  valor numeric not null,
  em timestamptz not null default now()
);
alter table public.cotacoes_cache enable row level security;
revoke all on public.cotacoes_cache from anon, authenticated;
