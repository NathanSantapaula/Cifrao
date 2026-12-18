-- 015: familia_codigo_norm com search_path fixo (aviso de segurança do Supabase) e fora da API. Pode rodar de novo.
create or replace function public.familia_codigo_norm(c text) returns text language sql immutable set search_path = public as $$ select upper(regexp_replace(coalesce(c, ''), '[^0-9A-Za-z]', '', 'g')) $$;
revoke all on function public.familia_codigo_norm(text) from public, anon, authenticated;
