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
