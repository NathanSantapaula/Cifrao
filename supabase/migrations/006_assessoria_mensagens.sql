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
