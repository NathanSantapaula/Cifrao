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
      ('avatar', 'onboarded', 'planoSolicitado', 'perfilInvestidor', 'patrimonioInicial', 'patrimonioAno', 'rendaMensal', 'objetivo', 'objetivos', 'objetivoFoco', 'pais', 'criadoEm', 'teste', 'exclusao')), '{}'::jsonb),
    p.criado_em from public.perfis p order by p.criado_em desc;
end $$;
revoke all on function public.clientes_lista() from public, anon;
grant execute on function public.clientes_lista() to authenticated;

drop policy if exists "assessoria: cliente apaga os seus" on storage.objects;
create policy "assessoria: cliente apaga os seus" on storage.objects for delete to authenticated using (bucket_id = 'assessoria' and (storage.foldername(name))[1] = auth.uid()::text);
