/* Ponte entre o app nativo (SwiftUI) e o motor do site (engine.js), rodando no JavaScriptCore.
   Entrada e saída em JSON: o Swift só decodifica, nenhum cálculo é refeito em Swift. Testada em tests/ponte.test.js. */
(function (root) {
  'use strict';
  const E = root.FPEngine || (typeof require !== 'undefined' ? require('../../../src/nucleo/engine.js') : null);

  // o = { plans: { ano: plano }, profile, ano, mes (0 a 11) } -> resumo do mês para o Início
  function resumo(o) {
    const ano = +o.ano; const m = +o.mes; const plans = o.plans || {}; const p = o.profile || {};
    const plan = plans[ano]; if (!plan) return { ok: false, erro: 'Sem planejamento em ' + ano };
    const ctx = E.ctxAno(plans, ano, p.patrimonioInicial || 0, p.patrimonioAno);
    const C = E.compute(plan, ctx);
    const disp = E.disponivelAporte({ C, mes: m, metaMes: C.metaAporteMes });
    const contas = E.contasMes({ ano, mes: m, despesas: plan.despesas, carry: ctx.carry });
    const areas = Object.entries(E.gastosAreaMes(plan, ctx.carry, m)).map(([nome, valor]) => ({ nome, valor })).sort((a, b) => b.valor - a.valor);
    return { ok: true, ano, mes: m, mesNome: E.MES_LONGO[m],
      entrou: E.r2(C.receita[m]), saiu: E.r2(C.despesas[m]), sobrou: E.r2(C.receita[m] - C.despesas[m]),
      patrimonio: E.r2(C.patrimonio[m]), disponivel: disp.disponivel, aportado: disp.aportado,
      contas: contas.itens || [], areas };
  }

  // chamada do Swift: string JSON entra, string JSON sai (erros viram { ok: false })
  function resumoJSON(s) { try { return JSON.stringify(resumo(JSON.parse(s))); } catch (e) { return JSON.stringify({ ok: false, erro: String(e && e.message || e) }); } }

  const api = { resumo, resumoJSON };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CifraoPonte = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
