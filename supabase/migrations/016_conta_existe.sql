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
