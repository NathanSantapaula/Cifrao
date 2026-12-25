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
