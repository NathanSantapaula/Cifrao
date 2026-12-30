/* Central de notificações: sino com contador, lista flutuante e ações diretas.
   As regras (gatilhos) ficam em E.notificacoes, no engine.js, e são testadas no Node.
   Aqui só montamos o contexto do ano corrente, aplicamos a voz escolhida e guardamos o que foi lido ou dispensado
   (em S.profile.notif, que acompanha a conta em qualquer aparelho). Nada exige configuração do cliente. */
'use strict';

/* ---------- textos ---------- */
const NOTIF_TIT = {
  n_comecar: 'Vamos começar o seu planejamento', n_idade: '{oi}quantos anos você tem?', n_cadastro: '{oi}confira os seus dados',
  n_lim_passou: '{area} passou do limite', n_lim_perto: '{area} perto do limite', n_prev_negativo: 'O mês pode fechar no vermelho', n_lim_ritmo: '{area} pode passar do limite',
  n_orc_estouro: 'Orçamento de {mes} estourado', n_orc_90: 'Orçamento de {mes} quase no limite', n_orc_ritmo: 'Gastos acima do ritmo do mês',
  n_orc_75: '{pct} do orçamento de {mes} usado', n_orc_definir: 'Defina o orçamento de {mes}', n_area_alta: 'Gasto fora do padrão em {area}',
  n_entradas_falta: 'Hora de registrar as entradas', n_entradas_conferir: 'Confira as entradas de {mes}', n_extrato: 'Importe o extrato de {mes}',
  n_fechamento: 'Fechamento de {mes} chegando', n_fechamento_livre: 'Fechamento de {mes} chegando',
  n_resumo_sobra: '{MesAnt} fechou no azul', n_resumo_deficit: '{MesAnt} fechou no vermelho',
  n_aporte: 'Lembrete de aporte', n_aporte_meta: 'Lembrete de aporte', n_aporte_sobra: 'Sobra pronta para investir', n_aporte_falta: 'Falta pouco para a meta de aporte',
  n_meta_batida: 'Meta de aporte batida', n_proventos: 'Proventos de {mes}',
  n_economia: '{oi}você está gastando menos', n_contas: '{contas} para pagar em {mes}', n_sem_anotar: '{oi}faltou anotar alguma coisa?', n_assinatura: '{nome} ficou mais caro', n_repetida: '{nome} cobrou duas vezes?', n_sincero: '{oi}vou ser sincero sobre {mes}',
  n_patr_marco: '{oi}você passou de {valor}', n_sonho_marco: '{sonho}: já são {pct}', n_sonho_ok: '{sonho} está ao seu alcance',
  n_cart_sem_alvo: 'Defina o alvo da sua carteira', n_cart_alvo: 'Alvos da carteira somam {soma}', n_cart_abaixo: 'Oportunidade em {ativo}', n_cart_abaixo_sug: 'Oportunidade em {ativo}', n_cart_acima: '{ativo} acima do alvo',
};
const NOTIF_VOZ = {
  consultivo: {
    n_economia: 'Até o mesmo dia de {mesAnt}, os gastos eram {valor} maiores. Se o ritmo seguir, sobra mais para os seus planos.',
    n_contas: 'Ainda {faltaPl} {valor} em contas de {mes}. A maior é {conta}.',
    n_sem_anotar: 'O último gasto anotado foi há {parado} dias. Leva um minuto para deixar {mes} em dia.',
    n_assinatura: 'A cobrança passou de {antes} para {valor}. No ano, são {porAno} a mais. Ainda vale a pena?',
    n_repetida: 'Há duas compras iguais de {valor}, com até um dia de diferença. Vale conferir no extrato se uma delas foi engano.',
    n_idade: 'Falta a sua idade no cadastro. Leva um minuto para completar.', n_cadastro: 'Faz mais de um ano que o seu cadastro não é conferido, ou falta um dado. Leva um minuto.',
    n_sincero: '{area} ficou com {pct} do que você gastou até aqui: {valor}. Se fosse funcionário, já merecia um crachá.',
    n_patr_marco: 'O seu patrimônio passou dessa marca em {mes}. É o resultado da sua constância.',
    n_sonho_marco: 'Faltam {falta} para chegar lá. Cada aporte encurta o caminho.', n_sonho_ok: 'O valor que você definiu já foi alcançado. Hora de planejar o próximo passo.',
    n_comecar: 'Importe o extrato do banco ou cadastre suas rendas. A partir daí eu acompanho orçamento, aportes e carteira e aviso você por aqui.',
    n_lim_passou: 'Os gastos com {area} em {mes} passaram do limite de {limite} em {valor}. Vale ver o que dá para segurar até o fim do mês.',
    n_lim_perto: 'Você já usou {pct} do limite de {area} em {mes}. Restam {restante}.',
    n_prev_negativo: 'No ritmo atual, {mes} fecharia {valor} no vermelho. Vale segurar os gastos do dia a dia até o fim do mês.',
    n_lim_ritmo: 'No ritmo atual, {area} passa do limite de {limite} por volta do dia {dia} e fecharia {mes} em {projecao}.',
    n_orc_estouro: 'Os gastos de {mes} passaram do orçamento em {valor} ({pct} usado). Vale olhar onde dá para segurar até o fim do mês.',
    n_orc_90: 'Você já usou {pct} do orçamento de {mes}. Restam {restante}, e {prazo}.',
    n_orc_ritmo: 'No ritmo atual, {mes} fecharia em {projecao}, {excesso} acima do orçamento. Para ficar no limite, o ideal é gastar até {porDia} por dia.',
    n_orc_75: 'Restam {restante} do orçamento de {mes}, e {prazo}.',
    n_orc_definir: 'Já há gastos em {mes}, mas nenhum orçamento definido. Com um limite, eu aviso antes de ele estourar.',
    n_area_alta: '{area} somou {valor} em {mes}, {pct} acima da sua média de {media}. Foi algo pontual?',
    n_entradas_falta: 'Já passamos do dia 5 e não há entradas registradas em {mes}. Registre salário e outras rendas para eu calcular a sua sobra.',
    n_entradas_conferir: 'Há {valor} em entradas registradas em {mes}. Confira se bate com o que caiu na conta.',
    n_extrato: 'Ainda não há lançamentos em {mes}. Importe o extrato e eu separo os gastos por categoria.',
    n_fechamento: '{Prazo} para fechar {mes}. Restam {restante} do orçamento, cerca de {porDia} por dia.',
    n_fechamento_livre: '{Prazo} para fechar {mes}, e os gastos somam {valor}. Com um orçamento, eu acompanho o ritmo por você.',
    n_resumo_sobra: '{MesAnt} fechou com {valor} de sobra ({pct} das entradas). Bom momento para decidir o destino desse valor.',
    n_resumo_deficit: '{MesAnt} fechou com {valor} de gastos acima das entradas. Vale revisar o mês com calma.',
    n_aporte: 'Ainda não há aporte registrado em {mes}. Já investiu? Registre para acompanhar o patrimônio.',
    n_aporte_meta: 'Sua meta é aportar {meta} por mês, e {mes} ainda está sem aporte registrado.',
    n_aporte_sobra: '{MesAnt} deixou {sobra} de sobra e {mes} ainda não tem aporte. Que tal colocar esse dinheiro para trabalhar?',
    n_aporte_falta: 'Você aportou {valor} em {mes}. Faltam {falta} para a meta de {meta}.',
    n_meta_batida: 'Você aportou {valor} em {mes} e bateu a meta de {meta}. É a constância que constrói patrimônio.',
    n_proventos: 'Seus investimentos pagaram {valor} em proventos em {mes}.',
    n_cart_sem_alvo: 'Defina o percentual-alvo de cada ativo e eu indico onde investir a cada aporte.',
    n_cart_alvo: 'Os alvos da carteira somam {soma}. Ajuste para 100% e as sugestões de aporte ficam precisas.',
    n_cart_abaixo: '{ativo} está {pp} abaixo do alvo. O próximo aporte deve priorizá-lo.',
    n_cart_abaixo_sug: '{ativo} está {pp} abaixo do alvo. No próximo aporte, a sugestão é colocar {valor} nele.',
    n_cart_acima: '{ativo} está {pp} acima do alvo. Sem vender nada: direcione os próximos aportes para os demais ativos.',
  },
  direto: {
    n_economia: '{valor} a menos que no mesmo dia de {mesAnt}.', n_contas: '{valor} em aberto. A maior é {conta}.', n_sem_anotar: 'Último gasto anotado há {parado} dias.', n_repetida: 'Duas de {valor} em até um dia. Confira.', n_sincero: '{area} levou {pct} do mês. Quase virou sócio.', n_idade: 'Falta a sua idade no cadastro. Leva um minuto.', n_cadastro: 'Faz tempo que você não confere os seus dados. Leva um minuto.',
    n_assinatura: 'De {antes} para {valor}. No ano, {porAno} a mais.', n_patr_marco: 'Marca alcançada em {mes}.', n_sonho_marco: 'Faltam {falta}.', n_sonho_ok: 'Valor alcançado.',
    n_comecar: 'Importe o extrato ou cadastre rendas. O resto eu acompanho.',
    n_lim_passou: '{area}: {valor} acima do limite de {limite}.',
    n_lim_perto: '{area}: {pct} do limite usado. Restam {restante}.',
    n_prev_negativo: 'Nesse ritmo, {mes} fecha {valor} no vermelho.',
    n_lim_ritmo: '{area}: nesse ritmo, passa do limite ({limite}) no dia {dia}.',
    n_orc_estouro: '{mes}: {valor} acima do orçamento. Segure os gastos.',
    n_orc_90: '{pct} do orçamento de {mes} usado. Restam {restante}.',
    n_orc_ritmo: 'Nesse ritmo, {mes} fecha em {projecao} ({excesso} acima). Limite: {porDia} por dia.',
    n_orc_75: 'Restam {restante} em {mes}.',
    n_orc_definir: 'Gastos em {mes} sem orçamento. Defina um.',
    n_area_alta: '{area}: {valor} em {mes}, {pct} acima da média.',
    n_entradas_falta: 'Sem entradas em {mes}. Registre.',
    n_entradas_conferir: '{valor} de entradas em {mes}. Confira com o banco.',
    n_extrato: '{mes} sem lançamentos. Importe o extrato.',
    n_fechamento: '{Prazo} para fechar {mes}. Restam {restante} ({porDia} por dia).',
    n_fechamento_livre: '{Prazo} para fechar {mes}. Gastos: {valor}.',
    n_resumo_sobra: '{MesAnt}: sobra de {valor}.',
    n_resumo_deficit: '{MesAnt}: {valor} no vermelho.',
    n_aporte: 'Sem aporte em {mes}. Registre.',
    n_aporte_meta: 'Meta: {meta}. {mes} sem aporte.',
    n_aporte_sobra: '{sobra} sobraram em {mesAnt}. Invista.',
    n_aporte_falta: 'Faltam {falta} para a meta de {meta}.',
    n_meta_batida: 'Meta batida: {valor} em {mes}.',
    n_proventos: '{valor} em proventos em {mes}.',
    n_cart_sem_alvo: 'Defina o alvo da carteira.',
    n_cart_alvo: 'Alvos somam {soma}. Ajuste para 100%.',
    n_cart_abaixo: '{ativo}: {pp} abaixo do alvo. Priorize.',
    n_cart_abaixo_sug: '{ativo}: {pp} abaixo do alvo. Aporte {valor} nele.',
    n_cart_acima: '{ativo}: {pp} acima do alvo. Aporte nos outros.',
  },
  acolhedor: {
    n_economia: 'Que bom! Você gastou {valor} a menos do que no mesmo dia de {mesAnt}. Esse dinheiro já pode virar sonho.',
    n_contas: 'Ainda {faltaPl} {valor} em contas de {mes}. A maior é {conta}. Quando pagar, é só marcar aqui.',
    n_sem_anotar: 'Faz {parado} dias que você não anota nenhum gasto. Vamos colocar {mes} em dia juntos?',
    n_assinatura: 'A cobrança subiu de {antes} para {valor}. No ano, são {porAno} a mais. Você ainda usa bastante?',
    n_repetida: 'Encontrei duas compras iguais de {valor}, quase juntas. Pode ser só coincidência, mas dá uma olhada?',
    n_idade: 'Falta só a sua idade no cadastro. Vamos completar juntos?', n_cadastro: 'Já faz tempo que a gente não confere os seus dados. Vamos dar uma olhada juntos?',
    n_sincero: 'Com carinho: {area} levou {pct} do que você gastou, {valor}. Se fez você feliz, tudo bem. Só não deixa virar aluguel.',
    n_patr_marco: 'Seu patrimônio passou dessa marca em {mes}. Que orgulho de ver você chegar até aqui!',
    n_sonho_marco: 'Faltam só {falta}. Olha o quanto você já caminhou!', n_sonho_ok: 'Você juntou o valor que queria. Que conquista! Bora realizar?',
    n_comecar: 'Vamos começar? Importe o extrato ou cadastre suas rendas e, daqui em diante, eu fico de olho em tudo para você.',
    n_lim_passou: '{area} passou um pouco do combinado: {valor} acima do limite de {limite}. Sem culpa, dá para equilibrar nas próximas semanas.',
    n_lim_perto: 'Só um toque: {area} já está em {pct} do limite deste mês. Ainda há {restante}.',
    n_prev_negativo: 'Ainda dá tempo: se o ritmo continuar, {mes} fecharia {valor} no vermelho. Segurando um pouco agora, o mês termina bem.',
    n_lim_ritmo: 'Um aviso com carinho: no ritmo de agora, {area} passaria do limite de {limite} lá pelo dia {dia}. Dá para ajustar com calma.',
    n_orc_estouro: 'O orçamento de {mes} passou em {valor}. Acontece! Vamos olhar juntos onde dá para ajustar até o fim do mês?',
    n_orc_90: 'Atenção carinhosa: {pct} do orçamento de {mes} já foi usado. Ainda há {restante}, e {prazo}.',
    n_orc_ritmo: 'Se o ritmo continuar, {mes} fecharia em {projecao}, {excesso} acima do planejado. Gastando até {porDia} por dia, você chega lá tranquilo.',
    n_orc_75: 'Tudo sob controle: ainda há {restante} no orçamento de {mes}, e {prazo}.',
    n_orc_definir: 'Que tal definir um orçamento para {mes}? Assim eu aviso você antes de qualquer aperto.',
    n_area_alta: '{area} somou {valor} em {mes}, {pct} acima da sua média de {media}. Foi algo especial?',
    n_entradas_falta: 'Seu salário já caiu? Registre as entradas de {mes} para eu calcular quanto vai sobrar.',
    n_entradas_conferir: 'Já há {valor} em entradas em {mes}. Que tal conferir se está tudo certinho com o banco?',
    n_extrato: '{mes} ainda está em branco. Importe o extrato e eu organizo tudo por categoria para você.',
    n_fechamento: '{Prazo} para fechar {mes}. Ainda há {restante} no orçamento, cerca de {porDia} por dia. Você está indo bem!',
    n_fechamento_livre: '{Prazo} para fechar {mes}. Os gastos somam {valor}. Um orçamento ajudaria a acompanhar com mais tranquilidade.',
    n_resumo_sobra: 'Parabéns! {MesAnt} fechou com {valor} de sobra ({pct} das entradas).',
    n_resumo_deficit: '{MesAnt} fechou {valor} no vermelho. Sem drama: vamos revisar juntos e ajustar o próximo mês.',
    n_aporte: '{mes} ainda está sem aporte registrado. Cada aporte, mesmo pequeno, faz diferença!',
    n_aporte_meta: 'Sua meta é aportar {meta} por mês. Que tal registrar o aporte de {mes}?',
    n_aporte_sobra: '{MesAnt} deixou {sobra} de sobra! Que tal colocar esse dinheiro para trabalhar por você?',
    n_aporte_falta: 'Você já aportou {valor} em {mes}. Faltam só {falta} para a meta de {meta}!',
    n_meta_batida: 'Que orgulho! Você aportou {valor} em {mes} e bateu a meta de {meta}.',
    n_proventos: 'Seus investimentos trabalharam por você: {valor} em proventos em {mes}!',
    n_cart_sem_alvo: 'Vamos definir o alvo de cada ativo? Assim eu mostro onde investir a cada aporte.',
    n_cart_alvo: 'Os alvos somam {soma}. Um ajuste para 100% e as sugestões ficam certinhas.',
    n_cart_abaixo: '{ativo} está {pp} abaixo do alvo. No próximo aporte, ele merece uma atenção especial.',
    n_cart_abaixo_sug: '{ativo} está {pp} abaixo do alvo. No próximo aporte, a sugestão é colocar {valor} nele.',
    n_cart_acima: '{ativo} está {pp} acima do alvo. Sem precisar vender nada, é só direcionar os próximos aportes para os outros ativos.',
  },
};
Object.keys(NOTIF_VOZ).forEach((t) => { if (VOZ[t]) Object.assign(VOZ[t], NOTIF_VOZ[t]); });

// no bloco do aviso cabem duas linhas curtas: sem repetir o título (o que falta aqui usa a voz direta)
const NOTIF_CURTO = {
  n_idade: 'Falta esse dado no seu cadastro.', n_cadastro: 'Leva um minuto e deixa tudo certo.',
  n_orc_estouro: 'Passou {valor}. Dá para segurar até o fim do mês.', n_orc_90: 'Restam {restante}, e {prazo}.', n_orc_ritmo: 'Nesse ritmo, passa {excesso}. O ideal é {porDia} por dia.', n_orc_75: 'Restam {restante}, e {prazo}.', n_orc_definir: 'Com um limite, eu aviso antes de estourar.',
  n_area_alta: 'Foram {valor}, {pct} acima da média.', n_lim_passou: 'Foram {valor} além dos {limite}.', n_lim_perto: '{pct} usado. Restam {restante}.', n_lim_ritmo: 'Nesse ritmo, os {limite} acabam no dia {dia}.', n_prev_negativo: 'Nesse ritmo, faltariam {valor}.', n_assinatura: 'No ano, são {porAno} a mais.', n_repetida: 'Duas de {valor} em até um dia. Vale conferir.', n_sincero: '{area} levou {pct}. Quase virou sócio.',
  n_entradas_falta: 'Nada entrou em {mes} ainda. Já recebeu?', n_entradas_conferir: 'São {valor}. Bate com o banco?', n_extrato: 'Eu separo tudo por categoria.', n_fechamento: 'Restam {restante}, cerca de {porDia} por dia.', n_fechamento_livre: '{Prazo}. Os gastos somam {valor}.',
  n_resumo_sobra: 'Sobraram {valor}. Qual vai ser o destino?', n_resumo_deficit: 'Faltaram {valor}. Vamos ajustar o próximo.', n_aporte: '{mes} ainda está sem aporte.', n_aporte_meta: 'A meta é {meta}, e {mes} ainda está sem aporte.', n_aporte_sobra: '{sobra} de {mesAnt} podem trabalhar por você.',
  n_meta_batida: 'Você investiu {valor} em {mes}.', n_proventos: 'Seus investimentos pagaram {valor}.', n_economia: '{valor} a menos que no mesmo dia de {mesAnt}.', n_contas: '{valor} em aberto. A maior é {conta}.', n_patr_marco: 'Marca alcançada em {mes}.', n_sonho_marco: 'Faltam {falta} para chegar lá.', n_sonho_ok: 'O valor está completo. Bora realizar?',
  n_cart_sem_alvo: 'Aí eu mostro onde investir a cada aporte.', n_cart_alvo: 'Ajuste para fechar em 100%.', n_cart_abaixo: 'Está {pp} abaixo do alvo.', n_cart_abaixo_sug: 'Está {pp} abaixo do alvo. Aporte {valor} nele.', n_cart_acima: 'Está {pp} a mais. Aporte nos outros.',
};
const NOTIF_GRUPOS = {
  orcamento: { nome: 'Orçamento' },
  lembrete: { nome: 'Lembrete' },
  oportunidade: { nome: 'Oportunidade' },
  conquista: { nome: 'Conquista' },
};
const NOTIF_FILTROS = [['todas', 'Todas'], ['orcamento', 'Orçamento'], ['lembrete', 'Lembretes'], ['oportunidade', 'Carteira']];
const NOTIF_MOEDA = ['limite', 'valor', 'restante', 'projecao', 'excesso', 'media', 'meta', 'falta', 'sobra', 'porDia', 'aporte', 'antes', 'porAno'];

/* ---------- estado (lido, dispensado) ---------- */
// valores e percentuais em destaque no meio do texto
const notifTexto = (t) => esc(typeof trd === 'function' ? trd(t || '') : t || '').replace(/R\$\s?[\d.,•]*[\d•]|\d+(?:\.\d{3})*(?:,\d+)?%/g, '<strong>$&</strong>');
const hojeISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function notifEstado() {
  const p = S.profile; if (!p.notif || typeof p.notif !== 'object') p.notif = { lidas: {}, ocultas: {} };
  return p.notif;
}
function notifMarcar(campo, ids) {
  const st = notifEstado(); const d = hojeISO(); let mudou = false;
  ids.forEach((id) => { if (!st[campo][id]) { st[campo][id] = d; mudou = true; } });
  if (mudou) { podarNotif(st); touch('profile'); }
}
// guarda no máximo 300 marcações por tipo, mantendo as mais recentes (os ids têm o mês, então os antigos deixam de importar)
function podarNotif(st) { ['lidas', 'ocultas'].forEach((k) => { const e = Object.entries(st[k]); if (e.length > 300) st[k] = Object.fromEntries(e.sort((a, b) => (a[1] < b[1] ? 1 : -1)).slice(0, 300)); }); }

/* ---------- contexto do ano corrente e geração ---------- */
function notifContexto() {
  const hoje = new Date(); const ano = hoje.getFullYear(); const plan = S.plans && S.plans[ano];
  if (!plan || !S.profile) return null;
  const ctx = planCtx(ano); const C = S.year === ano && S.C ? S.C : E.compute(plan, ctx);
  let carteira = null;
  if (temRecurso('carteira') && (plan.ativos || []).length) {
    try {
      const m = hoje.getMonth();
      const M = cartModel({ plan, C, mes: m, aporte: E.disponivelAporte({ C, mes: m }).disponivel });
      carteira = { somaAlvo: M.sumAlvo, aporte: M.aporte, itens: M.items.map((i) => ({ nome: i.a.nome, pctAtual: i.pctAtual, pctAlvo: i.pctAlvo, sug: i.sug })) };
    } catch (e) { carteira = null; }
  }
  return { C, plan, cadastro: basCadastro(), carry: ctx.carry, hoje, carteira, objetivos: objAnalise().itens.map((g) => Object.assign({}, g, { nome: objNomeDe(g) })), recursos: { investimentos: temRecurso('investimentos'), carteira: temRecurso('carteira') } };
}
function notifVars(v) {
  const o = {};
  Object.keys(v).forEach((k) => {
    const x = v[k];
    if (NOTIF_MOEDA.includes(k)) o[k] = v.porAno != null && k !== 'porAno' ? brl(x) : brl0(x); // assinatura: os centavos importam
    else if (k === 'pct') o[k] = pct(x);
    else if (k === 'pp') o[k] = (+x).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' p.p.';
    else if (k === 'soma') o[k] = (+x).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
    else o[k] = x;
  });
  const nome = String((S.profile && (S.profile.apelido || S.profile.nome)) || '').trim().split(/\s+/)[0]; o.oi = nome ? nome + ', ' : '';
  if (v.qtd != null) { o.contas = v.qtd === 1 ? '1 conta' : `${v.qtd} contas`; o.faltaPl = v.valor === 1 ? 'falta' : 'faltam'; }
  if (v.mesAnt) o.MesAnt = v.mesAnt.charAt(0).toUpperCase() + v.mesAnt.slice(1);
  if (v.dias != null) { const d = v.dias; o.prazo = d <= 0 ? 'hoje é o último dia' : d === 1 ? 'falta 1 dia' : `faltam ${d} dias`; o.Prazo = o.prazo.charAt(0).toUpperCase() + o.prazo.slice(1); }
  return o;
}
const preencher = (t, vars) => String(t || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));

// Gera a lista atual (chamada a cada renderização: os avisos acompanham os dados em tempo real)
// de qual chave de Avisos e sons é cada aviso (pelo começo do id); fora daqui (primeiros passos, registrar entradas, extrato) sempre aparece
const AV_DE = { orc: 'limite', orcdef: 'limite', area: 'limite', lim: 'limite', limprev: 'limite', prev: 'limite', contas: 'contas', rep: 'repetida', assin: 'assin', resumo: 'resumo', 'lem:fech': 'resumo', sincero: 'sincero', prov: 'prov', meta: 'conq', econ: 'conq', patr: 'conq', sonho: 'conq', cart: 'carteira', 'lem:ap': 'carteira', 'lem:apfalta': 'carteira' };
const avisoQuer = (id) => { const p = String(id).split(':'), k = AV_DE[`${p[0]}:${p[1]}`] || AV_DE[p[0]]; return !k || typeof basCf !== 'function' || !!basCf().avisos[k]; };
function notifLista() {
  if (S.screen !== 'app' || !S.profile) return [];
  const ctx = notifContexto(); if (!ctx) return [];
  const st = notifEstado(); const abas = navItems().map((i) => i[0]);
  return E.notificacoes(ctx).filter((n) => !st.ocultas[n.id] && avisoQuer(n.id)).map((n) => {
    const vars = notifVars(n.vars);
    const cta = n.cta && (n.cta.acao !== 'nav' || abas.includes(n.cta.view)) ? n.cta : null;
    return Object.assign({}, n, { lida: !!st.lidas[n.id], titulo: preencher(NOTIF_TIT[n.chave], vars).replace(/^./, (c) => c.toUpperCase()), texto: voz(n.chave, vars), curto: preencher(NOTIF_CURTO[n.chave] || NOTIF_VOZ.direto[n.chave], vars).replace(/^./, (c) => c.toUpperCase()), cta, ano: ctx.hoje.getFullYear() });
  });
}

/* ---------- interface ---------- */
function sinoHtml() {
  const lista = notifLista(); S.notifs = lista;
  const novas = lista.filter((n) => !n.lida); const qtd = novas.length;
  // pulso discreto quando surge um aviso novo durante a sessão (não na primeira carga)
  const vistos = S.notifVistos; let pulso = false;
  if (vistos) novas.forEach((n) => { if (!vistos.has(n.id)) pulso = true; });
  S.notifVistos = new Set(lista.map((n) => n.id).concat(vistos ? [...vistos] : []));
  const rotulo = qtd ? `Assistente: ${qtd} ${qtd === 1 ? 'aviso não lido' : 'avisos não lidos'}` : 'Assistente';
  const grave = novas.some((n) => n.nivel === 'critico') ? ' crit' : '';
  // o sino deu lugar ao assistente (ia.js): o mesmo botão abre a conversa, com os avisos numa aba
  return `<div class="notif"><label class="ia-cmd">${icn('lupa')}<input class="ia-cmd-in" type="search" data-ia-busca placeholder="Busque um gasto, um ativo ou pergunte ao Cifrão" autocomplete="off" aria-label="Pesquisar ou perguntar ao assistente"><kbd aria-hidden="true">Ctrl K</kbd></label></div>`;
}
// os avisos no topo do computador: abre a Central na folha ao lado
function topoAvHtml() {
  const n = (S.notifs || []).filter((x) => !x.lida); const g = n.some((x) => x.nivel === 'critico');
  const r = n.length ? `${n.length} ${n.length === 1 ? 'aviso novo' : 'avisos novos'}` : 'Avisos';
  return `<button type="button" class="olho topo-av" ${basIr('avisos-tela')} aria-label="${r}" title="${r}">${icn('sino')}${n.length ? `<b class="${g ? 'crit' : ''}" aria-hidden="true">${n.length > 9 ? '9+' : n.length}</b>` : ''}</button>`;
}
// lista de avisos (aba Avisos do assistente)
function notifCorpo(lista) {
  const f = S.notifFiltro || 'todas'; const vis = f === 'todas' ? lista : lista.filter((n) => n.grupo === f || (f === 'lembrete' && n.grupo === 'conquista'));
  const chips = NOTIF_FILTROS.map(([k, l]) => { const c = k === 'todas' ? lista.length : lista.filter((n) => n.grupo === k || (k === 'lembrete' && n.grupo === 'conquista')).length; return `<button class="np-chip" data-act="notif-filtro" data-f="${k}" aria-pressed="${f === k}">${l}${c ? `<em>${c}</em>` : ''}</button>`; }).join('');
  const item = (n) => { const g = NOTIF_GRUPOS[n.grupo] || NOTIF_GRUPOS.lembrete;
    return `<li class="ni cena ${n.nivel}${n.lida ? '' : ' nova'}">
      <div class="ni-b" data-act="notif-ler" data-id="${esc(n.id)}">${avCartao(n)}<p>${notifTexto(n.texto)}</p>
      <div class="ni-a">${n.cta ? `<button class="btn sm${n.nivel === 'critico' || n.nivel === 'alerta' || n.nivel === 'oportunidade' ? ' primary' : ''}" data-act="notif-go" data-id="${esc(n.id)}">${esc(n.cta.rotulo)}</button>` : ''}${waDigits() ? `<a class="btn sm ghost ni-wa" href="${esc(notifWa(n))}" ${ext}>${NOTIF_WA_IC}Falar com o ${esc(primeiroNome())}</a>` : ''}<span class="ni-m">${esc(g.nome)} · ${esc(MES_LONGO[+n.periodo.slice(5) - 1])}</span></div></div>
      <button class="icon-btn sm ni-x" data-act="notif-ocultar" data-id="${esc(n.id)}" aria-label="Dispensar: ${esc(n.titulo)}" title="Dispensar">${I.x}</button></li>`; };
  const vazio = lista.length ? '<p class="np-vazio">Nada nesta categoria agora.</p>'
    : `<div class="np-vazio"><span class="np-ok" aria-hidden="true">${I.check}</span><b>Tudo em dia</b><p>Eu acompanho o seu planejamento e aviso por aqui sobre orçamento, entradas, aportes e oportunidades na carteira.</p></div>`;
  return `${lista.length > 1 ? `<div class="np-chips" role="group" aria-label="Filtrar avisos">${chips}</div>` : ''}
    ${vis.length ? `<ul class="np-l">${vis.map(item).join('')}</ul>` : vazio}
    <p class="np-foot">Avisos automáticos, calculados a partir do seu planejamento de ${new Date().getFullYear()}.</p>`;
}

// ponte com o assessor: o aviso vira o começo de uma conversa no WhatsApp, com o contexto pronto
const notifWa = (n) => waLink(baseMsg(`Vi este aviso no app e queria conversar: "${n.titulo}${n.texto ? '. ' + n.texto : ''}"`));
const NOTIF_WA_IC = icn('whats');

/* ---------- ações ---------- */
const notifPorId = (id) => (S.notifs || []).find((n) => n.id === id);
async function notifIr(id) {
  const n = notifPorId(id); if (!n) return;
  notifMarcar('lidas', [id]); S.notifOpen = false;
  const c = n.cta; if (!c) { render(); return; }
  if (c.acao === 'dados') { render(); basAbrir('perfil', { op: 'nascimento' }); return; }
  if (c.acao === 'ingest') { render(); abrirIngestao(); return; }
  if (c.acao === 'objetivos') { render(); objAcao('objetivos-abrir', {}); return; }
  if (c.acao !== 'nav') { render(); return; }
  if (S.year !== n.ano && S.plans[n.ano]) await switchYear(n.ano);
  S.view = c.view; S.maisOpen = false; if (typeof closeAdmin === 'function') closeAdmin();
  if (c.mes != null) { if (c.view === 'despesas') gIrMes(c.mes); else S.mes = c.mes; }
  render();
}
// Atualiza só o sino e a lista, sem redesenhar a página (a tela não "pisca" a cada clique na central)
function notifRefresh(foco) {
  document.querySelectorAll('.notif').forEach((el) => { el.outerHTML = sinoHtml(); }); document.querySelectorAll('.topo-av').forEach((el) => { el.outerHTML = topoAvHtml(); });
  notifTitulo(); S.notifAnim = false; iaRolar(); if (typeof iaDvLigar === 'function') iaDvLigar();
  if (foco) { const el = document.querySelector(foco); if (el) el.focus(); }
}
function notifAcao(act, ds) {
  switch (act) {
    case 'notif-toggle': {
      const abrir = !S.notifOpen; S.notifOpen = abrir; S.notifAnim = abrir; if (typeof basSom === 'function') basSom(abrir ? 'ia-abre' : 'fecha');
      if (S.yearOpen) { S.yearOpen = false; render(); } else notifRefresh(abrir ? '.npop' : '.bell');
      return true;
    }
    case 'notif-fechar': S.notifOpen = false; notifRefresh('.bell'); return true;
    case 'notif-go': notifIr(ds.id); return true;
    case 'notif-ler': notifMarcar('lidas', [ds.id]); notifRefresh(); return true;
    case 'notif-todas': notifMarcar('lidas', (S.notifs || []).map((n) => n.id)); notifRefresh('.npop'); return true;
    case 'notif-filtro': S.notifFiltro = ds.f; notifRefresh(`.np-chip[data-f="${ds.f}"]`); return true;
    case 'notif-ocultar': {
      const id = ds.id; notifMarcar('ocultas', [id]); notifRefresh('.npop');
      toastAcao('Aviso dispensado. Ele volta se a situação mudar.', 'Desfazer', () => { delete notifEstado().ocultas[id]; touch('profile'); notifRefresh(); });
      return true;
    }
    default: return false;
  }
}
// contador no título da aba (útil com a aba em segundo plano)
function notifTitulo() {
  const base = document.title.replace(/^\(\d+\+?\)\s*/, '');
  const q = S.screen === 'app' ? (S.notifs || []).filter((n) => !n.lida).length : 0;
  document.title = q ? `(${q > 9 ? '9+' : q}) ${base}` : base;
}
