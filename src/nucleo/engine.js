/* Financial planning: motor de cálculo (puro, sem DOM). Roda no navegador e no Node (testes). */
(function (root) {
  'use strict';
  const MES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const MES_LONGO = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const z = () => new Array(12).fill(0);
  const add = (a, b) => a.map((x, i) => x + (+b[i] || 0));
  const sub = (a, b) => a.map((x, i) => x - (+b[i] || 0));
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const r2 = (x) => Math.round(x * 100) / 100;
  const norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  const MKEYS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  function monthIndex(s) {
    const n = norm(s);
    if (!n) return -1;
    const i = MKEYS.indexOf(n.slice(0, 3));
    if (i >= 0 && /^[a-z]/.test(n)) return i;
    const k = parseInt(n, 10);
    return k >= 1 && k <= 12 && /^\d+$/.test(n) ? k - 1 : -1;
  }

  /* ---------- valores digitados: "1.234,56", "1234.56", "=100,50+20" ---------- */
  function parseValor(str) {
    if (typeof str === 'number') return isFinite(str) ? str : NaN;
    const s = String(str == null ? '' : str).replace(/R\$|\s/g, '').replace(/^=/, '');
    if (s === '' || s === '-') return 0;
    const parts = s.split(/(?=[+-])/).filter(Boolean);
    let total = 0;
    for (const p of parts) {
      let t = p;
      if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
      else if ((t.match(/\./g) || []).length > 1) t = t.replace(/\./g, '');
      const n = Number(t);
      if (!isFinite(n) || t === '' || t === '+' || t === '-') return NaN;
      total += n;
    }
    return r2(total);
  }

  /* ---------- parcelamento: um único item, valor distribuído pelos meses ---------- */
  function distribuir(total, n) {
    const cents = Math.round(total * 100); const base = Math.trunc(cents / n); let rem = cents - base * n;
    return Array.from({ length: n }, () => { const extra = rem > 0 ? 1 : rem < 0 ? -1 : 0; rem -= extra; return (base + extra) / 100; });
  }
  // devolve os 12 valores do ano `ano` para um parcelamento {total, n, ano, mes}
  function parcelaMeses(p, ano) {
    const out = z(); const parts = distribuir(+p.total || 0, Math.max(1, p.n | 0));
    parts.forEach((v, i) => { const idx = p.ano * 12 + p.mes + i; if (Math.floor(idx / 12) === ano) out[idx % 12] += v; });
    return out.map(r2);
  }
  function parcelaFim(p) { const idx = p.ano * 12 + p.mes + Math.max(1, p.n | 0) - 1; return { ano: Math.floor(idx / 12), mes: idx % 12 }; }
  const parcelaIndice = (p, ano, mes) => { const i = ano * 12 + mes - (p.ano * 12 + p.mes) + 1; return i >= 1 && i <= p.n ? i : 0; };
  const itemValores = (it, ano) => {
    const v = it.parcel ? parcelaMeses(it.parcel, ano) : (it.valores || z()); const b = it.baixas;
    return b ? v.map((x, m) => (b[ano + '-' + m] ? 0 : x)) : v; // baixa = mês já realizado por um lançamento real
  };
  const parseDataISO = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? { ano: +m[1], mes: +m[2] - 1, dia: +m[3] } : null; };
  // parcelas de anos anteriores que ainda correm no ano `ano` (somente leitura)
  function carryItems(plans, ano) {
    const out = [];
    Object.keys(plans).map(Number).filter((y) => y < ano).sort().forEach((y) => {
      (plans[y].despesas || []).forEach((it) => {
        if (!it.parcel) return;
        const v = parcelaMeses(it.parcel, ano);
        if (v.some((x) => x !== 0)) out.push(Object.assign({}, it, { id: 'carry:' + it.id, herdado: y, valores: v }));
      });
    });
    return out;
  }

  /* ---------- contas do mês: gastos fixos e parcelas que caem no mês, pagos (baixa de um lançamento real) ou previstos ---------- */
  function contasMes(o) {
    const ano = +o.ano; const m = +o.mes; const itens = [];
    (o.despesas || []).concat(o.carry || []).forEach((it) => {
      const v = it.parcel ? parcelaMeses(it.parcel, ano)[m] : +((it.valores || [])[m]) || 0; if (!(v > 0.005)) return;
      itens.push({ id: it.id, nome: it.nome, area: it.area || '', inst: it.inst || '', valor: r2(v), pago: !!(it.baixas && it.baixas[ano + '-' + m]),
        parcela: it.parcel ? { i: parcelaIndice(it.parcel, ano, m), n: it.parcel.n } : null, herdado: it.herdado || null });
    });
    itens.sort((a, b) => a.pago - b.pago || b.valor - a.valor); // o que falta pagar primeiro
    const total = r2(itens.reduce((t, x) => t + x.valor, 0)); const pago = r2(itens.filter((x) => x.pago).reduce((t, x) => t + x.valor, 0));
    return { itens, total, pago, falta: r2(total - pago) };
  }
  // gasto por instituição de pagamento ("Meus cartões"): soma os valores positivos de cada entrada pela instituição (vazia = sem instituição)
  function gastosPorInst(entradas) {
    const soma = {}; (entradas || []).forEach((e) => { const v = +e.valor || 0; if (!(v > 0)) return; const k = e.inst || ''; soma[k] = r2((soma[k] || 0) + v); });
    return Object.keys(soma).map((k) => ({ k, v: soma[k] })).sort((a, b) => b.v - a.v);
  }
  // variação de um período para o anterior (null sem base para comparar)
  const variacao = (atual, anterior) => (Math.abs(+anterior || 0) > 0.005 ? ((+atual || 0) - anterior) / Math.abs(anterior) : null);
  // os meses logo antes de um período, do mesmo tamanho, dentro do mesmo ano (null se não couber)
  function janelaAnterior(de, ate) { const n = ate - de + 1; return de - n >= 0 ? { de: de - n, ate: de - 1 } : null; }

  /* ---------- carteira ---------- */
  const TAXONOMIA = {
    'RENDA FIXA': { "CDB's": {}, 'Tesouro Direto': {} },
    'BOLSA DE VALORES': {
      'Ações BR': { Financeiro: [], Utilities: [], Commodities: [] },
      'Ações EUA': {}, Criptoativos: {}, "ETF's": {},
      'Fundos Imobiliários': { 'Fundo de Papel (CRI)': ['High Yield', 'High Grade'], 'Fundo de Tijolo': ['Shoppings Centers', 'Lajes Corporativas', 'Galpões Logísticos'], 'Híbridos': [], FoFs: [] },
    },
  };
  const ASSET_LEVELS = ['tipo', 'classe', 'grupo', 'subgrupo'];
  const ativoKey = (a) => [norm(a.tipo), norm(a.classe), norm(a.grupo), norm(a.subgrupo), norm(a.nome)].join('|');

  function buildAssetTree(ativos, field) {
    const root = { children: [], map: new Map() };
    for (const a of ativos) {
      let node = root, key = '';
      for (const lv of ASSET_LEVELS) {
        const lab = a[lv]; if (!lab) continue;
        key += '/' + lab;
        let ch = node.map.get(lab);
        if (!ch) { ch = { key, label: lab, level: lv, depth: ASSET_LEVELS.indexOf(lv), children: [], map: new Map(), v: z() }; node.map.set(lab, ch); node.children.push(ch); }
        ch.v = add(ch.v, a[field]); node = ch;
      }
      node.children.push({ leaf: true, key: key + '/#' + a.id, label: a.nome, asset: a, v: a[field] });
    }
    return root.children;
  }

  // só compra, nunca vende: o aporte vai primeiro para o que está abaixo do alvo
  function rebalance(items, aporte) {
    const n = items.length;
    const w = items.map((i) => Math.max(0, +i.w || 0)); const v = items.map((i) => Math.max(0, +i.v || 0));
    const W = sum(w); const total = sum(v);
    const zero = { alloc: new Array(n).fill(0), W, total, T: total + Math.max(0, aporte) };
    if (!(aporte > 0) || W <= 0 || n === 0) return zero;
    const T = total + aporte;
    const need = w.map((x, i) => Math.max(0, (x / W) * T - v[i])); const N = sum(need);
    let raw;
    if (N <= 0) raw = w.map((x) => (aporte * x) / W);
    else if (N >= aporte) raw = need.map((x) => (aporte * x) / N);
    else raw = need.map((x, i) => x + ((aporte - N) * w[i]) / W);
    const cents = raw.map((x) => Math.floor(x * 100 + 1e-7));
    let left = Math.round(aporte * 100) - sum(cents);
    const order = raw.map((x, i) => [x * 100 - Math.floor(x * 100 + 1e-7), i]).sort((a, b) => b[0] - a[0]);
    for (let k = 0; left > 0 && order.length; k = (k + 1) % order.length) { cents[order[k][1]]++; left--; }
    return { alloc: cents.map((c) => c / 100), W, total, T };
  }

  /* ---------- perfil de investidor (questionário simplificado) ---------- */
  const QUIZ = [
    { q: 'Por quanto tempo você pretende manter esse dinheiro investido?', o: [['Menos de 1 ano', 1], ['De 1 a 3 anos', 2], ['De 3 a 7 anos', 3], ['Mais de 7 anos', 4]] },
    { q: 'Qual é o seu principal objetivo ao investir?', o: [['Preservar o que já tenho', 1], ['Ganhar um pouco acima da renda fixa', 2], ['Crescer de forma equilibrada', 3], ['Maximizar o retorno, aceitando oscilações', 4]] },
    { q: 'Sua carteira cai 15% em um mês. O que você faz?', o: [['Vendo tudo para evitar mais perdas', 1], ['Vendo uma parte', 2], ['Mantenho e espero', 3], ['Aproveito para comprar mais', 4]] },
    { q: 'Qual é a sua experiência com investimentos?', o: [['Só poupança', 1], ['Renda fixa: CDB e Tesouro', 2], ['Também ações, FIIs e fundos', 3], ['Diversos ativos de risco, incluindo exterior e cripto', 4]] },
    { q: 'Que parcela do seu patrimônio financeiro esse dinheiro representa?', o: [['Mais de 70%', 1], ['Entre 40% e 70%', 2], ['Entre 10% e 40%', 3], ['Menos de 10%', 4]] },
    { q: 'Você tem reserva de emergência?', o: [['Não tenho', 1], ['Cobre menos de 6 meses de gastos', 2], ['Cobre de 6 a 12 meses', 3], ['Cobre mais de 12 meses', 4]] },
    { q: 'Qual queda anual da carteira você toleraria sem desistir da estratégia?', o: [['Nenhuma', 1], ['Até 5%', 2], ['Até 15%', 3], ['Mais de 15%', 4]] },
  ];
  const PERFIS = {
    conservador: { nome: 'Conservador', desc: 'Você prioriza segurança e previsibilidade. Prefere abrir mão de parte do retorno para não ver o patrimônio oscilar.', alvo: { rendaFixa: 80, bolsa: 20 } },
    moderado: { nome: 'Moderado', desc: 'Você busca equilíbrio entre proteção e crescimento e aceita oscilações moderadas em nome de um retorno maior no longo prazo.', alvo: { rendaFixa: 60, bolsa: 40 } },
    agressivo: { nome: 'Agressivo', desc: 'Você foca em crescimento no longo prazo e tolera oscilações relevantes, entendendo que perdas temporárias fazem parte do caminho.', alvo: { rendaFixa: 30, bolsa: 70 } },
  };
  // vale também com parte das perguntas respondidas (o onboarding faz três das sete)
  function scorePerfil(resp) {
    const min = QUIZ.filter((q, k) => q.o[resp[k]]).length || 1; const max = min * 4;
    const pontos = resp.reduce((s, i, q) => s + (QUIZ[q] && QUIZ[q].o[i] ? QUIZ[q].o[i][1] : 0), 0);
    const f = (pontos - min) / (max - min);
    return { pontos, resultado: f < 0.34 ? 'conservador' : f < 0.67 ? 'moderado' : 'agressivo' };
  }
  const RETORNO_PADRAO = { conservador: 8, moderado: 10, agressivo: 12 }; // hipóteses editáveis, % ao ano

  /* ---------- projeção de patrimônio (ilustrativa) ---------- */
  function projetar(patr, aporte, retornoAnual, meses) {
    const r = Math.pow(1 + (+retornoAnual || 0) / 100, 1 / 12) - 1; let v = +patr || 0; const out = [];
    for (let i = 1; i <= meses; i++) { v = v * (1 + r) + (+aporte || 0); out.push(v); }
    return out;
  }
  // sequência de meses investindo: valores mês a mês em ordem e o índice do mês atual; o mês atual sem aporte ainda não quebra
  // a sequência (o mês não acabou). Devolve a sequência atual, a maior já feita e se o mês atual já conta
  function sequenciaMeses(valores, atual) {
    const v = (valores || []).map((x) => +x || 0); const i0 = Math.min(atual == null ? v.length - 1 : atual, v.length - 1);
    const contaHoje = v[i0] > 0; let i = contaHoje ? i0 : i0 - 1; let atualN = 0; while (i >= 0 && v[i] > 0) { atualN++; i--; }
    let maior = 0; let run = 0; for (let k = 0; k <= i0; k++) { run = v[k] > 0 ? run + 1 : 0; if (run > maior) maior = run; }
    return { atual: atualN, maior: Math.max(maior, atualN), contaHoje };
  }
  // o próximo número redondo do patrimônio e quanto do caminho já foi feito desde o anterior
  function marcoPatrimonio(v) {
    const M = [0, 1000, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1e6], x = Math.max(0, +v || 0); while (M[M.length - 1] <= x) M.push(M[M.length - 1] * 2);
    const k = M.findIndex((m) => m > x), de = M[k - 1], ate = M[k]; return { de, ate, falta: r2(ate - x), pct: (x - de) / (ate - de) };
  }
  /* itens que a pessoa ganha usando o app (peças do Seu Cifrão e widgets). Cada um: [dado, quanto precisa, o que fazer, a unidade do que falta].
     O que já existia antes das metas (boina, cartola, gravata, lua...) nunca entra aqui: não se tira nada de ninguém */
  const PREMIOS = {
    bone: ['gastos', 10, 'Anote 10 gastos', 'anotados'],
    gorro: ['limite', 3, 'Feche 3 meses dentro do limite', 'meses'],
    capelo: ['passos', 100, 'Complete os primeiros passos', '%'], laco: ['sonhos', 2, 'Crie 2 sonhos', 'criados'],
    coracoes: ['sonhoPct', 100, 'Realize um sonho', '%'],
    estrelas: ['seq', 3, 'Invista 3 meses seguidos', 'meses'], medalha: ['seq', 6, 'Invista 6 meses seguidos', 'meses'], coroa: ['seq', 12, 'Invista 12 meses seguidos', 'meses'],
    moedas: ['proventos', 1, 'Receba o seu primeiro provento', ''],
    // peças das outras formas (Seu Cifrão): em cada forma a primeira é livre, estas se ganham
    'lampada-cordinha': ['gastos', 25, 'Anote 25 gastos', 'anotados'], 'lampada-mariposa': ['mesesProv', 3, 'Receba proventos em 3 meses', 'meses'],
    'estrela-cometa': ['seq', 4, 'Invista 4 meses seguidos', 'meses'], 'estrela-anel': ['seq', 9, 'Invista 9 meses seguidos', 'meses'],
    'moeda-louros': ['patrimonio', 5000, 'Chegue a R$ 5 mil investidos', 'reais'], 'moeda-roseta': ['limite', 6, 'Feche 6 meses dentro do limite', 'meses'],
    'coracao-asinhas': ['sonhos', 3, 'Crie 3 sonhos', 'criados'], 'coracao-presente': ['sonhoPct', 50, 'Chegue à metade de um sonho', '%'],
    'balao-fone': ['gastos', 50, 'Anote 50 gastos', 'anotados'], 'balao-sino': ['limite', 1, 'Feche um mês dentro do limite', 'mês'],
    'seta-fogo': ['seq', 2, 'Invista 2 meses seguidos', 'meses'], 'seta-bandeira': ['patrimonio', 10000, 'Chegue a R$ 10 mil investidos', 'reais'],
    'cadeado-pingente': ['sonhoPct', 100, 'Realize um sonho', '%'], 'cadeado-corrente': ['limite', 3, 'Feche 3 meses dentro do limite', 'meses'],
    'mais-meia': ['gastos', 100, 'Anote 100 gastos', 'anotados'], 'mais-helice': ['passos', 100, 'Complete os primeiros passos', '%'],
    'c-facetas': ['patrimonio', 10000, 'Chegue a R$ 10 mil investidos', 'reais'], // relevo do cartão (cartoes.js)
    'w-ceu': ['seq', 3, 'Invista 3 meses seguidos', 'meses'], 'w-medalhas': ['seq', 6, 'Invista 6 meses seguidos', 'meses'], 'w-marco': ['patrimonio', 1000, 'Registre R$ 1.000 investidos', 'reais'],
  };
  // situação de cada prêmio: d = { gastos, limite, passos, sonhos, sonhoPct, seq, proventos, mesesProv, patrimonio }; ganhos = os que já foram dados (não voltam atrás se o número cair)
  function premios(d, ganhos) {
    const g = ganhos || {}, o = {};
    for (const id in PREMIOS) { const [k, meta, como, un] = PREMIOS[id], v = Math.max(0, +(d || {})[k] || 0), ok = !!g[id] || v >= meta; o[id] = { id, ok, tem: Math.min(v, meta), meta, pct: ok ? 1 : Math.min(.99, v / meta), como, un }; }
    return o;
  }
  // calculadora de juros compostos: valor inicial, aporte mensal, taxa ao ano (%) e prazo em meses; série mês a mês
  // (total e quanto saiu do bolso) e, para cada meta, em quantos meses ela é alcançada (null se passar de 100 anos)
  function jurosCompostos(o) {
    const ini = Math.max(0, +o.inicial || 0); const ap = Math.max(0, +o.aporte || 0); const tx = +o.taxa || 0; const n = Math.max(1, Math.min(1200, Math.round(+o.meses || 0)));
    const tot = projetar(ini, ap, tx, n); const serie = tot.map((v, i) => ({ total: r2(v), aportado: r2(ini + ap * (i + 1)) }));
    const fim = serie[serie.length - 1];
    return { serie, final: fim.total, aportado: fim.aportado, juros: r2(fim.total - fim.aportado), metas: (o.metas || []).filter((m) => +m.valor > 0).map((m) => Object.assign({}, m, { meses: mesesAteMeta(ini, ap, tx, +m.valor, 1200) })) };
  }
  function mesesAteMeta(patr, aporte, retornoAnual, alvo, limite) {
    if (!(alvo > 0)) return null;
    if (patr >= alvo) return 0;
    const r = Math.pow(1 + (+retornoAnual || 0) / 100, 1 / 12) - 1; let v = +patr || 0;
    for (let i = 1; i <= (limite || 1200); i++) { v = v * (1 + r) + (+aporte || 0); if (v >= alvo) return i; }
    return null;
  }
  /* Simulador "E se?": compara o cenário atual com outro aporte e outro retorno, mês a mês (juros compostos).
     o: { patrimonio, aporte (atual, por mês), extra (somado ao aporte), retornoBase e retorno (% ao ano), alvo, limite (meses, padrão 600) } */
  function simularObjetivo(o) {
    const lim = Math.max(12, o.limite || 600); const alvo = +o.alvo || 0; const p = Math.max(0, +o.patrimonio || 0);
    const cen = (aporte, ret) => {
      aporte = Math.max(0, +aporte || 0); ret = +ret || 0;
      const meses = mesesAteMeta(p, aporte, ret, alvo, lim); const c = { aporte, retorno: ret, meses, aportado: null, juros: null, final: null };
      if (meses > 0) { const f = projetar(p, aporte, ret, meses)[meses - 1]; c.final = f; c.aportado = p + aporte * meses; c.juros = f - c.aportado; }
      return c;
    };
    const base = cen(o.aporte, o.retornoBase); const sim = cen((+o.aporte || 0) + (+o.extra || 0), o.retorno);
    const maior = Math.max(base.meses || 0, sim.meses || 0);
    const anos = base.meses == null && sim.meses == null ? 30 : Math.min(Math.ceil(lim / 12), Math.max(5, Math.ceil(maior / 12) + 1));
    const serie = (c) => { const pr = projetar(p, c.aporte, c.retorno, anos * 12); return [p].concat(pr.filter((_, i) => i % 12 === 11)); };
    return { alvo, patrimonio: p, base, sim, anos, serieBase: serie(base), serieSim: serie(sim), limite: lim,
      diferenca: base.meses != null && sim.meses != null ? base.meses - sim.meses : null };
  }

  /* ---------- plano: modelo v2, migração do v1 e cálculo ---------- */
  const CATS_DESP = () => [{ id: 'fixa', nome: 'Despesa fixa' }, { id: 'variavel', nome: 'Despesa variável' }];
  const CATS_RENDA = () => [{ id: 'fixa', nome: 'Renda fixa' }, { id: 'extra', nome: 'Renda extra' }];

  function migratePlan(p, newId) {
    if ((p.v | 0) >= 2) return p;
    const st = p.settings || {};
    const out = { v: 2, year: p.year, updatedAt: p.updatedAt || 0, settings: { metaAporte: +st.metaBase || 0, metaInvAno: +st.metaInvAno || 0, orcPadrao: 0 },
      rendaCats: CATS_RENDA(), rendas: [], catsDesp: CATS_DESP(), despesas: [], orcamento: new Array(12).fill(null), ativos: p.ativos || [] };
    (p.rendas || []).forEach((r) => out.rendas.push({ id: r.id || newId(), cat: r.cat === 'FIXA' ? 'fixa' : 'extra', nome: r.detalhe, fonte: r.area || '', valores: r.v }));
    if ((p.outros || []).some((x) => +x)) { out.rendaCats.push({ id: 'outros', nome: 'Outros' }); out.rendas.push({ id: newId(), cat: 'outros', nome: 'Outros', fonte: '', valores: p.outros }); }
    (p.despesas || []).forEach((d) => {
      const byDesc = new Map();
      (d.lanc || []).forEach((l) => { const k = norm(l.d); if (!byDesc.has(k)) byDesc.set(k, { nome: l.d, valores: z() }); byDesc.get(k).valores[l.m] += +l.v || 0; });
      byDesc.forEach((x) => out.despesas.push({ id: newId(), cat: d.cat === 'FIXA' ? 'fixa' : 'variavel', area: d.area, sub: d.nome, nome: x.nome, valores: x.valores.map(r2) }));
    });
    return out;
  }

  function compute(plan, ctx) {
    ctx = ctx || {};
    const st = plan.settings || {};
    const metaAporte = +st.metaAporte || 0; const orcPad = +st.orcPadrao || 0;
    const rendaCat = {}; (plan.rendaCats || []).forEach((c) => { rendaCat[c.id] = z(); });
    let rendas = z();
    (plan.rendas || []).forEach((r) => { rendaCat[r.cat] = add(rendaCat[r.cat] || z(), r.valores); rendas = add(rendas, r.valores); });
    let dividendos = z(), rentab = z(), aplicado = z();
    (plan.ativos || []).forEach((a) => { aplicado = add(aplicado, a.ap); if (a.tipo === 'RENDA FIXA') rentab = add(rentab, a.pr); else dividendos = add(dividendos, a.pr); });
    const receita = add(rendas, dividendos);
    const despCat = {}; (plan.catsDesp || []).forEach((c) => { despCat[c.id] = z(); });
    let despesas = z();
    (plan.despesas || []).concat(ctx.carry || []).forEach((it) => { const v = itemValores(it, plan.year); despCat[it.cat] = add(despCat[it.cat] || z(), v); despesas = add(despesas, v); });
    const lancQtd = new Array(12).fill(0); let despReais = z();
    (plan.lancamentos || []).forEach((l) => {
      const d = parseDataISO(l.data); if (!d || d.ano !== plan.year) return;
      const vec = z(); vec[d.mes] = +l.valor || 0; despCat[l.cat] = add(despCat[l.cat] || z(), vec); despesas = add(despesas, vec); despReais = add(despReais, vec); lancQtd[d.mes]++;
    });
    const orcamento = z().map((_, m) => (plan.orcamento && plan.orcamento[m] != null ? +plan.orcamento[m] : orcPad));
    const restante = orcamento.map((o, m) => o - despesas[m]);
    const usoOrc = orcamento.map((o, m) => (o > 0 ? despesas[m] / o : null));
    // entrada só para gastos (vale-refeição, benefício): o saldo que sobra no cartão dela não pode ser investido.
    // Os gastos pagos com esse cartão (mesmo inst) usam o saldo; o que fica (ou volta a ser usado depois) sai (ou entra) na sobra do mês.
    const benInst = new Set((plan.rendas || []).filter((r) => r.soGasto && r.inst).map((r) => r.inst)); let benEntra = z(); let benGasto = z();
    (plan.rendas || []).forEach((r) => { if (r.soGasto) benEntra = add(benEntra, r.valores); });
    if (benInst.size) {
      (plan.despesas || []).concat(ctx.carry || []).forEach((it) => { if (benInst.has(it.inst)) benGasto = add(benGasto, itemValores(it, plan.year)); });
      (plan.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); if (d && d.ano === plan.year && benInst.has(l.inst)) benGasto[d.mes] += +l.valor || 0; });
    }
    let benAnt = 0; const beneficio = z().map((_, m) => (benAnt = Math.max(0, benAnt + (+benEntra[m] || 0) - Math.max(0, +benGasto[m] || 0))));
    const benParado = beneficio.map((b, m) => b - (m ? beneficio[m - 1] : 0));
    const investAlocado = sub(sub(receita, despesas), benParado);
    const poupanca = receita.map((r, m) => (r > 0 ? investAlocado[m] / r : null));
    const aportes = sub(aplicado, dividendos);
    const diferenca = sub(investAlocado, aplicado); // sobra que ficou sem aplicar (o mesmo que o Disponível para aportar)
    const metaAporteMes = z().map((_, m) => (plan.metasAporte && plan.metasAporte[m] != null ? +plan.metasAporte[m] : metaAporte)); // meta de aporte de cada mês (ajuste do mês ou a padrão)
    const meta = metaAporteMes.slice(); // dividendo reinvestido já conta no aplicado, então a meta não soma dividendos
    const faturamento = add(dividendos, rentab);
    const patrimonioAnoCustom = st.patrimonioInicial != null && st.patrimonioInicial !== '' ? (+st.patrimonioInicial || 0) : null;
    const base = patrimonioAnoCustom !== null ? patrimonioAnoCustom : ((+ctx.patrimonioInicial || 0) + (+ctx.prevAplicado || 0));

    let acc = base; const patrimonio = aplicado.map((a) => (acc += a));
    const out = { rendaCat, rendas, dividendos, rentab, receita, despCat, despesas, orcamento, restante, usoOrc, investAlocado, poupanca, aplicado, aportes, diferenca, meta, metaAporteMes, faturamento, patrimonio, patrimonioBase: base, lancQtd, despReais, beneficio };
    const T = {};
    ['rendas', 'dividendos', 'rentab', 'receita', 'despesas', 'orcamento', 'restante', 'investAlocado', 'aplicado', 'aportes', 'diferenca', 'meta', 'faturamento'].forEach((k) => { T[k] = sum(out[k]); });
    T.poupanca = T.receita > 0 ? T.investAlocado / T.receita : null;
    T.usoOrc = T.orcamento > 0 ? T.despesas / T.orcamento : null;
    T.patrimonio = patrimonio[11];
    out.T = T;
    const ma = +st.metaInvAno || 0;
    out.metaAno = ma > 0 ? ma : T.meta; out.metaAnoDefinida = ma > 0;
    return out;
  }

  /* ---------- família: filtro por pessoa ----------
     pessoa: id do membro, 'familia' (só o compartilhado, sem dono), uma lista deles ou vazio (tudo, o próprio plano).
     Devolve uma cópia rasa: as listas são novas, os itens são os mesmos objetos. */
  function planoDaPessoa(plan, pessoa, dono) { // dono: quem fica com o que não tem pessoa (o titular); sem ele, é 'familia'
    const qs = (Array.isArray(pessoa) ? pessoa : [pessoa]).filter(Boolean); if (!qs.length || !plan) return plan; // várias pessoas: a soma delas
    const ok = (x) => qs.includes(x.pessoa || dono || 'familia');
    const settings = Object.assign({}, plan.settings); delete settings.patrimonioInicial; // o patrimônio de partida é da família
    return Object.assign({}, plan, { settings, rendas: (plan.rendas || []).filter(ok), despesas: (plan.despesas || []).filter(ok), lancamentos: (plan.lancamentos || []).filter(ok), ativos: (plan.ativos || []).filter(ok) });
  }
  /* Quem gastou o quê entre os meses de..ate: gasto de cada pessoa, o compartilhado (sem dono) e o acerto dos gastos marcados como divididos
     (divididos em partes iguais entre os membros; quem pagou é o dono). */
  function divisaoFamilia(plan, membros, de, ate, carry, dono) {
    de = de == null ? 0 : de; ate = ate == null ? 11 : ate;
    const porPessoa = {}; const saldo = {}; membros.forEach((m) => { porPessoa[m] = 0; saldo[m] = 0; }); let compartilhado = 0;
    const conta = (x, v) => {
      if (!(v > 0)) return;
      const p = x.pessoa && x.pessoa in porPessoa ? x.pessoa : dono in porPessoa ? dono : null;
      if (!p) { compartilhado += v; return; }
      porPessoa[p] += v;
      if (x.dividido && membros.length > 1) { const parte = v / membros.length; membros.forEach((m) => { saldo[m] -= parte; }); saldo[p] += v; }
    };
    (plan.despesas || []).concat(carry || []).forEach((it) => { const v = itemValores(it, plan.year); conta(it, v.slice(de, ate + 1).reduce((s, n) => s + (+n || 0), 0)); });
    (plan.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); if (d && d.ano === plan.year && d.mes >= de && d.mes <= ate) conta(l, +l.valor || 0); });
    const cred = membros.filter((m) => saldo[m] > 0.005).map((m) => ({ m, v: saldo[m] })); const deb = membros.filter((m) => saldo[m] < -0.005).map((m) => ({ m, v: -saldo[m] }));
    const acertos = []; let i = 0, j = 0;
    while (i < deb.length && j < cred.length) { const v = Math.min(deb[i].v, cred[j].v); acertos.push({ de: deb[i].m, para: cred[j].m, valor: r2(v) }); deb[i].v -= v; cred[j].v -= v; if (deb[i].v < 0.005) i++; if (cred[j].v < 0.005) j++; }
    Object.keys(porPessoa).forEach((k) => { porPessoa[k] = r2(porPessoa[k]); });
    return { porPessoa, compartilhado: r2(compartilhado), acertos, total: r2(compartilhado + sum(Object.values(porPessoa))) };
  }

  /* ---------- backup ---------- */
  const FORMATO_BACKUP = 2;
  function makeBackup(perfil, planos) { return { app: 'financial-planning', formato: FORMATO_BACKUP, exportadoEm: new Date().toISOString(), perfil, planos }; }
  function parseBackup(obj, newId) {
    const avisos = [];
    if (!obj || typeof obj !== 'object') return { ok: false, erro: 'O arquivo não é um backup do Cifrão.' };
    let planos = {}; let perfil = null;
    if (obj.app === 'financial-planning' && obj.planos) {
      if ((obj.formato | 0) > FORMATO_BACKUP) return { ok: false, erro: 'Este backup é de uma versão mais nova do sistema.' };
      perfil = obj.perfil || null;
      Object.keys(obj.planos).forEach((y) => { if (obj.planos[y] && Array.isArray(obj.planos[y].ativos || [])) planos[+y] = migratePlan(Object.assign({}, obj.planos[y], { year: +y }), newId); });
    } else if (obj.year && (obj.rendas || obj.ativos)) { // JSON de um único ano (versão anterior)
      planos[+obj.year] = migratePlan(obj, newId); avisos.push('Arquivo de um único ano (versão anterior): somente o planejamento de ' + obj.year + ' será restaurado.');
    } else return { ok: false, erro: 'O arquivo não é um backup do Cifrão.' };
    if (!Object.keys(planos).length) return { ok: false, erro: 'O backup não contém nenhum planejamento.' };
    return { ok: true, perfil, planos, avisos };
  }

  /* ---------- modelo de planilha e importação (.xlsx) ---------- */
  function templateSheets(ano) {
    ano = ano || new Date().getFullYear();
    const M = MES.slice(); const flat = (x) => new Array(12).fill(x); const ramp = (a) => a.concat(new Array(12 - a.length).fill(0));
    return [
      { name: 'Instruções', rows: [
        ['Cifrão: modelo de importação'], [''],
        ['Como usar'],
        ['1. Preencha as abas que quiser: Rendas, Despesas, Parcelados, Investimentos, Proventos e Carteira. Só as abas encontradas são importadas.'],
        ['2. Não altere os nomes das abas nem os cabeçalhos da primeira linha de cada aba.'],
        ['3. Apague as linhas de exemplo antes de preencher com os seus dados. Os exemplos são fictícios e não são recomendação de investimento.'],
        ['4. Números: use ponto ou vírgula como separador decimal (por exemplo, 1234,56). Células vazias contam como zero.'],
        ['5. Ao importar, escolha Mesclar (atualiza e acrescenta) ou Substituir (troca o conteúdo das seções enviadas).'],
        [''], ['O que vai em cada aba'],
        ['Rendas: Categoria (qualquer nome, como Renda fixa, Renda extra ou Aluguéis), Fonte (opcional), Item e o valor de cada mês.'],
        ['Despesas: Categoria (como Despesa fixa ou Despesa variável), Área, Subárea (opcional), Item e o valor de cada mês.'],
        ['Parcelados: um item por linha, com Valor total, número de Parcelas, Mês inicial (Jan a Dez ou 1 a 12) e Ano inicial. O sistema distribui o valor pelos meses.'],
        ['Investimentos: valor aplicado em cada ativo por mês. Negativo é resgate. Tipo: Renda fixa ou Bolsa de valores. Grupo e Subgrupo são opcionais.'],
        ['Proventos: dividendos e rendimentos por ativo e mês, com as mesmas colunas de Investimentos.'],
        ['Carteira: percentual-alvo de cada ativo (Alvo %, somando 100). Valor atual (R$) e Preço (R$) são opcionais.'],
      ] },
      { name: 'Rendas', rows: [['Categoria', 'Fonte', 'Item', ...M],
        ['Renda fixa', 'Empresa Exemplo', 'Salário', ...flat(8000)], ['Renda extra', 'Consultoria', 'Projeto avulso', ...ramp([0, 0, 1500, 0, 0, 2000])]] },
      { name: 'Despesas', rows: [['Categoria', 'Área', 'Subárea', 'Item', ...M],
        ['Despesa fixa', 'Moradia', '', 'Aluguel', ...flat(2200)], ['Despesa fixa', 'Moradia', 'Contas', 'Energia', ...flat(180)],
        ['Despesa variável', 'Pessoal', 'Vestuário', 'Camiseta', ...ramp([90])], ['Despesa variável', 'Lazer', '', 'Restaurantes', ...flat(450)]] },
      { name: 'Parcelados', rows: [['Categoria', 'Área', 'Subárea', 'Item', 'Valor total', 'Parcelas', 'Mês inicial', 'Ano inicial'],
        ['Despesa variável', 'Pessoal', 'Eletrônicos', 'Notebook', 6000, 10, 'Mar', ano]] },
      { name: 'Investimentos', rows: [['Tipo', 'Classe', 'Grupo', 'Subgrupo', 'Ativo', ...M],
        ['Renda fixa', "CDB's", '', '', 'CDB Banco Exemplo', ...ramp([1000, 1000, 1000, 1000])],
        ['Renda fixa', 'Tesouro Direto', '', '', 'Tesouro Selic', ...ramp([800, 800, 800, 800])],
        ['Bolsa de valores', 'Ações BR', 'Financeiro', '', 'ABCD3', ...ramp([0, 600, 0, 600])],
        ['Bolsa de valores', 'Fundos Imobiliários', 'Fundo de Tijolo', 'Galpões Logísticos', 'WXYZ11', ...ramp([400, 400, 400, 400])]] },
      { name: 'Proventos', rows: [['Tipo', 'Classe', 'Grupo', 'Subgrupo', 'Ativo', ...M],
        ['Bolsa de valores', 'Ações BR', 'Financeiro', '', 'ABCD3', ...ramp([0, 0, 12.5, 0, 0, 12.5])],
        ['Bolsa de valores', 'Fundos Imobiliários', 'Fundo de Tijolo', 'Galpões Logísticos', 'WXYZ11', ...ramp([1.8, 1.8, 1.8, 1.8, 1.8, 1.8])]] },
      { name: 'Carteira', rows: [['Tipo', 'Classe', 'Grupo', 'Subgrupo', 'Ativo', 'Alvo %', 'Valor atual (R$)', 'Preço (R$)'],
        ['Renda fixa', "CDB's", '', '', 'CDB Banco Exemplo', 30, '', ''], ['Renda fixa', 'Tesouro Direto', '', '', 'Tesouro Selic', 30, '', ''],
        ['Bolsa de valores', 'Ações BR', 'Financeiro', '', 'ABCD3', 15, '', 32.4], ['Bolsa de valores', 'Fundos Imobiliários', 'Fundo de Tijolo', 'Galpões Logísticos', 'WXYZ11', 25, '', 98.7]] },
    ];
  }

  const normTipo = (s) => {
    const n = norm(s); if (!n) return '';
    if (n.includes('fixa')) return 'RENDA FIXA';
    if (n.includes('bolsa') || n.includes('variavel') || n.includes('acoes') || n.includes('renda var')) return 'BOLSA DE VALORES';
    return String(s).trim().toUpperCase();
  };
  const cellNum = (v, avisos, where) => {
    if (v === '' || v == null) return 0;
    const r = parseValor(typeof v === 'string' ? v.replace('%', '') : v);
    if (Number.isNaN(r)) { avisos.push(`${where}: valor inválido “${v}” foi tratado como zero.`); return 0; }
    return r;
  };
  const sheetByName = (sheets, names) => sheets.find((s) => names.includes(norm(s.name)));
  function readTable(sheet, firstHeader) {
    const rows = sheet.rows || []; const hi = rows.findIndex((r) => norm(r[0]) === firstHeader);
    if (hi < 0) return null;
    return { head: rows[hi], body: rows.slice(hi + 1).map((r, i) => ({ r, line: hi + 2 + i })).filter(({ r }) => r.some((c) => String(c).trim() !== '')) };
  }
  function monthCols(head, from) {
    const cols = new Array(12).fill(-1);
    head.forEach((h, c) => { if (c >= from) { const m = monthIndex(h); if (m >= 0 && cols[m] < 0) cols[m] = c; } });
    if (cols.every((c) => c < 0)) for (let m = 0; m < 12; m++) cols[m] = from + m;
    return cols;
  }

  function parseImport(sheets) {
    const avisos = []; const out = { found: {}, rendas: [], desp: [], parc: [], inv: [], prov: [], cart: [], avisos };
    const tab = (names, first, key, label) => { const sh = sheetByName(sheets, names); const t = sh && readTable(sh, first); if (t) out.found[key] = true; else if (sh) avisos.push(`Aba ${label} encontrada, mas sem o cabeçalho “${first[0].toUpperCase() + first.slice(1)}” na primeira coluna. Aba ignorada.`); return t; };

    let t = tab(['rendas'], 'categoria', 'rendas', 'Rendas');
    if (t) { const cols = monthCols(t.head, 3); t.body.forEach(({ r, line }) => {
      const where = `Rendas, linha ${line}`; const cat = String(r[0]).trim(); const nome = String(r[2]).trim();
      if (!cat || !nome) { avisos.push(`${where}: categoria e item são obrigatórios. Linha ignorada.`); return; }
      out.rendas.push({ cat, fonte: String(r[1]).trim(), nome, v: cols.map((ci) => cellNum(r[ci], avisos, where)) }); }); }

    t = tab(['despesas'], 'categoria', 'desp', 'Despesas');
    if (t) { const cols = monthCols(t.head, 4); t.body.forEach(({ r, line }) => {
      const where = `Despesas, linha ${line}`; const cat = String(r[0]).trim(); const area = String(r[1]).trim(); const nome = String(r[3]).trim();
      if (!cat || !area || !nome) { avisos.push(`${where}: categoria, área e item são obrigatórios. Linha ignorada.`); return; }
      out.desp.push({ cat, area, sub: String(r[2]).trim(), nome, v: cols.map((ci) => cellNum(r[ci], avisos, where)) }); }); }

    t = tab(['parcelados'], 'categoria', 'parc', 'Parcelados');
    if (t) t.body.forEach(({ r, line }) => {
      const where = `Parcelados, linha ${line}`; const cat = String(r[0]).trim(); const area = String(r[1]).trim(); const nome = String(r[3]).trim();
      const total = cellNum(r[4], avisos, where); const n = Math.round(cellNum(r[5], avisos, where)); const mes = monthIndex(r[6]); const ano = parseInt(r[7], 10);
      if (!cat || !area || !nome) { avisos.push(`${where}: categoria, área e item são obrigatórios. Linha ignorada.`); return; }
      if (!(total !== 0) || !(n >= 1 && n <= 120)) { avisos.push(`${where}: informe valor total e parcelas (de 1 a 120). Linha ignorada.`); return; }
      if (mes < 0 || !(ano >= 1990 && ano <= 2100)) { avisos.push(`${where}: mês inicial ou ano inicial inválido. Linha ignorada.`); return; }
      out.parc.push({ cat, area, sub: String(r[2]).trim(), nome, total, n, mes, ano }); });

    const assets = (names, key, label) => {
      const tt = tab(names, 'tipo', key, label); if (!tt) return; const cols = monthCols(tt.head, 5);
      tt.body.forEach(({ r, line }) => {
        const where = `${label}, linha ${line}`; const tipo = normTipo(r[0]); const classe = String(r[1]).trim(); const nome = String(r[4]).trim();
        if (!tipo || !classe || !nome) { avisos.push(`${where}: tipo, classe e ativo são obrigatórios. Linha ignorada.`); return; }
        const grupo = String(r[2]).trim() || null; const subgrupo = String(r[3]).trim() || null;
        if (subgrupo && !grupo) { avisos.push(`${where}: subgrupo sem grupo. Linha ignorada.`); return; }
        out[key].push({ tipo, classe, grupo, subgrupo, nome, v: cols.map((ci) => cellNum(r[ci], avisos, where)) });
      });
    };
    assets(['investimentos'], 'inv', 'Investimentos'); assets(['proventos'], 'prov', 'Proventos');

    const tc = tab(['carteira'], 'tipo', 'cart', 'Carteira');
    if (tc) {
      const hc = (name, d) => { const i = tc.head.findIndex((h) => norm(h).startsWith(name)); return i >= 0 ? i : d; };
      const ci = { alvo: hc('alvo', 5), valor: hc('valor', 6), preco: hc('preco', 7) };
      tc.body.forEach(({ r, line }) => {
        const where = `Carteira, linha ${line}`; const tipo = normTipo(r[0]); const classe = String(r[1]).trim(); const nome = String(r[4]).trim();
        if (!tipo || !classe || !nome) { avisos.push(`${where}: tipo, classe e ativo são obrigatórios. Linha ignorada.`); return; }
        const opt = (c) => (r[c] === '' || r[c] == null ? null : cellNum(r[c], avisos, where));
        out.cart.push({ tipo, classe, grupo: String(r[2]).trim() || null, subgrupo: String(r[3]).trim() || null, nome, alvo: cellNum(r[ci.alvo], avisos, where), valor: opt(ci.valor), preco: opt(ci.preco) });
      });
      const a = out.cart.map((x) => x.alvo);
      if (a.length && Math.max(...a) <= 1 && sum(a) <= 1.0001) { out.cart.forEach((x) => { x.alvo = r2(x.alvo * 100); }); avisos.push('Alvo % estava em fração (0,25 = 25%); foi convertido para percentual.'); }
      else if (a.length && Math.abs(sum(out.cart.map((x) => x.alvo)) - 100) > 0.5) avisos.push(`Os alvos da carteira somam ${r2(sum(out.cart.map((x) => x.alvo)))}%, não 100%. Você poderá normalizar na aba Carteira.`);
    }
    out.counts = { rendas: out.rendas.length, despesas: out.desp.length, parcelados: out.parc.length, investimentos: out.inv.length, proventos: out.prov.length, carteira: out.cart.length };
    out.vazio = !Object.values(out.counts).some((n) => n > 0);
    return out;
  }

  function applyImport(plan, carteira, parsed, mode, newId) {
    const replace = mode === 'replace'; const res = { rendas: 0, despesas: 0, parcelados: 0, ativos: 0, carteira: 0 };
    const cat = (list, nome) => { let c = list.find((x) => norm(x.nome) === norm(nome)); if (!c) { c = { id: newId(), nome }; list.push(c); } return c.id; };
    if (parsed.found.rendas) {
      if (replace) plan.rendas = [];
      parsed.rendas.forEach((x) => {
        const cid = cat(plan.rendaCats, x.cat);
        let r = plan.rendas.find((y) => y.cat === cid && norm(y.nome) === norm(x.nome) && norm(y.fonte) === norm(x.fonte));
        if (!r) { r = { id: newId(), cat: cid, nome: x.nome, fonte: x.fonte, valores: z() }; plan.rendas.push(r); }
        r.valores = x.v.slice(); res.rendas++;
      });
    }
    if (parsed.found.desp || parsed.found.parc) {
      if (replace) plan.despesas = [];
      const find = (cid, x) => plan.despesas.find((y) => y.cat === cid && norm(y.area) === norm(x.area) && norm(y.sub) === norm(x.sub) && norm(y.nome) === norm(x.nome));
      parsed.desp.forEach((x) => {
        const cid = cat(plan.catsDesp, x.cat); let d = find(cid, x);
        if (!d) { d = { id: newId(), cat: cid, area: x.area, sub: x.sub || '', nome: x.nome, valores: z() }; plan.despesas.push(d); }
        delete d.parcel; d.valores = x.v.slice(); res.despesas++;
      });
      parsed.parc.forEach((x) => {
        const cid = cat(plan.catsDesp, x.cat); let d = find(cid, x);
        if (!d) { d = { id: newId(), cat: cid, area: x.area, sub: x.sub || '', nome: x.nome, valores: z() }; plan.despesas.push(d); }
        d.parcel = { total: x.total, n: x.n, ano: x.ano, mes: x.mes }; res.parcelados++;
      });
    }
    const upsert = (x) => {
      const k = ativoKey(x); let a = plan.ativos.find((y) => ativoKey(y) === k);
      if (!a) { a = { id: newId(), tipo: x.tipo, classe: x.classe, grupo: x.grupo || null, subgrupo: x.subgrupo || null, nome: x.nome, ap: z(), pr: z() }; plan.ativos.push(a); res.ativos++; }
      return a;
    };
    if (replace && parsed.found.inv) plan.ativos.forEach((a) => { a.ap = z(); });
    if (replace && parsed.found.prov) plan.ativos.forEach((a) => { a.pr = z(); });
    parsed.inv.forEach((x) => { upsert(x).ap = x.v.slice(); });
    parsed.prov.forEach((x) => { upsert(x).pr = x.v.slice(); });
    if (parsed.found.cart) {
      if (replace) carteira.length = 0;
      parsed.cart.forEach((x) => {
        const a = upsert(x); const k = ativoKey(a); let e = carteira.find((y) => y.k === k);
        if (!e) { e = { k, alvo: 0, valor: null, preco: null }; carteira.push(e); }
        e.alvo = x.alvo; e.valor = x.valor; e.preco = x.preco; res.carteira++;
      });
    }
    return res;
  }

  /* ---------- planos e permissões ---------- */
  const PLANOS = {
    gratis: { id: 'gratis', rank: 0, nome: 'Sem plano', slogan: 'O app aparece travado até escolher um plano' }, // o id fica por causa do banco: é quem tem conta e não assina
    organizacao: { id: 'organizacao', rank: 1, nome: 'Organizador', slogan: 'Fluxo de caixa simples' },
    investidor: { id: 'investidor', rank: 2, nome: 'Investidor', slogan: 'Organizador mais investimentos' },
    completo: { id: 'completo', rank: 3, nome: 'Assessoria', slogan: 'Ecossistema com o seu assessor' },
  };
  // recurso -> plano mínimo que o libera
  const RECURSOS = {
    backup: 'gratis', // baixar os próprios dados é direito do titular (LGPD): vale até sem plano
    fluxo: 'organizacao', orcamento: 'organizacao', ingestao: 'organizacao',
    investimentos: 'investidor', proventos: 'investidor', patrimonio: 'investidor', carteira: 'investidor', ingestao_invest: 'investidor', importar: 'investidor', open_finance: 'investidor',
    carteira_recomendada: 'completo', relatorios: 'completo', ia_pdf: 'completo', visao_consultor: 'completo', familia: 'completo',
    aporte_simples: 'organizacao', // registrar aporte no App
    personalizar: 'investidor', // mudar o Cifrão, as cores, a barra, o ícone, os cartões e a ordem das telas (tinta.js)
  };
  const ABA_RECURSO = { geral: 'fluxo', rendas: 'fluxo', despesas: 'fluxo', inv: 'investimentos', pro: 'proventos', cart: 'carteira', relatorio: 'relatorios' };
  const planoNorm = (p) => (PLANOS[p] ? p : 'gratis');
  const planoPermite = (plano, recurso) => !RECURSOS[recurso] || PLANOS[planoNorm(plano)].rank >= PLANOS[RECURSOS[recurso]].rank;
  const planoMinimo = (recurso) => RECURSOS[recurso] || 'gratis';
  // interface do painel: sem plano ou no Organizador, só o App; Investidor e Assessoria escolhem (perfil.interface), se o Básico estiver liberado para eles
  const interfaceDe = (plano, escolha, pagantesBasico) => (PLANOS[planoNorm(plano)].rank < PLANOS.investidor.rank || (pagantesBasico !== false && escolha === 'basico') ? 'basico' : 'completo');

  /* ---------- Análise de investimentos e proventos (métricas de estudo) ----------
     itens: [{ nome, tipo, classe, valor (posição atual), ap[12], pr[12] }]
     C: saída de compute() do ano. meses: meses já decorridos no ano (1 a 12). Tudo a custo, sem cotação de mercado. */
  function analiseInvest(o) {
    const C = o.C; const meses = Math.max(1, Math.min(12, o.meses || 12)); const meta = +o.metaAporte || 0; const de = Math.max(0, Math.min(meses - 1, +o.de || 0)); const N = meses - de; const fim = o.ate == null ? 11 : Math.max(de, Math.min(11, +o.ate)); // período: de..fim (meses decorridos até meses - 1)
    const noPer = (arr) => (arr || []).slice(de, fim + 1).reduce((s, v) => s + (+v || 0), 0);
    const ate = (arr) => arr.slice(de, meses).reduce((s, v) => s + (+v || 0), 0);
    const itens = (o.itens || []).map((i) => ({ nome: i.nome, tipo: i.tipo, classe: i.classe || 'Outros', valor: Math.max(0, +i.valor || 0), ap: i.ap || z(), pr: i.pr || z() }));
    const total = itens.reduce((s, i) => s + i.valor, 0);
    // aportes
    const aportesAte = ate(C.aplicado); const mesesComAporte = C.aplicado.slice(de, meses).filter((v) => v > 0.5).length; // aportado = tudo o que foi aplicado (bolso + dividendos reinvestidos)
    const deDividendos = r2(Math.max(0, Math.min(ate(C.dividendos), aportesAte))); const doBolso = r2(aportesAte - deDividendos);
    const metaMes = o.metaMes || z().map(() => meta); const metaAte = r2(metaMes.slice(de, meses).reduce((s, v) => s + (+v || 0), 0));
    const aporte = { ano: r2(noPer(C.aplicado)), ateAgora: r2(aportesAte), doBolso, deDividendos, mediaMes: r2(aportesAte / N), mesesComAporte, meses: N, constancia: mesesComAporte / N,
      meta, metaAte, ritmo: metaAte > 0 ? aportesAte / metaAte : null, faltaMeta: metaAte > 0 ? r2(Math.max(0, metaAte - aportesAte)) : null,
      porMes: C.aplicado.map((v, m) => m >= de && m < meses && v > 0.5), metaMes, taxaRenda: ate(C.receita) > 0 ? aportesAte / ate(C.receita) : null };
    const apCls = {}; itens.forEach((i) => { apCls[i.classe] = (apCls[i.classe] || 0) + noPer(i.ap); });
    aporte.porClasse = Object.keys(apCls).map((k) => ({ label: k, value: r2(apCls[k]) })).filter((c) => c.value > 0.005).sort((a, b) => b.value - a.value);
    // composição e concentração
    const pos = itens.filter((i) => i.valor > 0).map((i) => Object.assign(i, { peso: total > 0 ? i.valor / total : 0 })).sort((a, b) => b.valor - a.valor);
    const hhi = pos.reduce((s, i) => s + i.peso * i.peso, 0);
    const classes = {}; pos.forEach((i) => { classes[i.classe] = (classes[i.classe] || 0) + i.valor; });
    const porClasse = Object.keys(classes).map((k) => ({ label: k, value: classes[k], peso: total > 0 ? classes[k] / total : 0 })).sort((a, b) => b.value - a.value);
    const rf = pos.filter((i) => i.tipo === 'RENDA FIXA').reduce((s, i) => s + i.valor, 0);
    const carteira = { total: r2(total), n: pos.length, posicoes: pos, porClasse, maior: pos[0] || null, hhi, nEfetivo: hhi > 0 ? 1 / hhi : 0, pesoRF: total > 0 ? rf / total : 0, pesoBolsa: total > 0 ? 1 - rf / total : 0 };
    // proventos
    const provAte = ate(C.faturamento); const despAte = ate(C.despesas);
    const mediaProv = provAte / N; const mediaDesp = despAte / N; const anual = mediaProv * 12;
    const yoc = total > 0 && anual > 0 ? anual / total : null;
    const pagadores = itens.map((i) => { const recebido = noPer(i.pr); const ateI = ate(i.pr);
      return { nome: i.nome, tipo: i.tipo, classe: i.classe, recebido: r2(recebido), mesesPagos: i.pr.slice(de, fim + 1).filter((v) => v > 0).length, pr: i.pr, yoc: i.valor > 0 && ateI > 0 ? (ateI / N * 12) / i.valor : null }; })
      .filter((x) => x.recebido > 0).sort((a, b) => b.recebido - a.recebido);
    const proventos = { ano: r2(noPer(C.faturamento)), dividendos: r2(noPer(C.dividendos)), rentab: r2(noPer(C.rentab)), ateAgora: r2(provAte), mediaMes: r2(mediaProv), porDia: r2(mediaProv / 30),
      anualizado: r2(anual), yoc, cobertura: mediaDesp > 0 ? mediaProv / mediaDesp : null, gastoMedio: r2(mediaDesp),
      capitalLiberdade: yoc && mediaDesp > 0 ? r2((mediaDesp * 12) / yoc) : null, pagadores,
      mesesComProvento: C.faturamento.slice(de, meses).filter((v) => v > 0).length };
    return { aporte, carteira, proventos };
  }

  /* Disponível para aportar no mês: sobra (entradas menos gastos) menos o já aplicado nele. A meta só serve de referência.
     aplicado inclui os dividendos reinvestidos, que já entram na sobra; a falta para a meta usa os aportes (dinheiro novo), como o ritmo. */
  function disponivelAporte(o) {
    const de = o.mes; const ate = o.ate == null ? de : Math.max(de, o.ate); const n = ate - de + 1; // um mês ou um intervalo (soma os meses)
    const tot = (arr) => (arr || []).slice(de, ate + 1).reduce((s, v) => s + (+v || 0), 0);
    const sobra = r2(tot(o.C.investAlocado)); const aportado = r2(tot(o.C.aplicado)); const meta = o.metaMes ? r2(tot(o.metaMes)) : (+o.meta || 0) * n;
    return { sobra, aportado, disponivel: r2(Math.max(0, sobra - aportado)), excedente: r2(Math.max(0, aportado - Math.max(0, sobra))), meta, meses: n, faltaMeta: meta > 0 ? r2(Math.max(0, meta - aportado)) : null, acimaMeta: meta > 0 ? r2(Math.max(0, aportado - meta)) : null };
  }

  /* ---------- Análise da renda: fontes, previsibilidade, estabilidade, poupança e comprometimento ----------
     C: compute() do ano; rendas/rendaCats: do plano; meses: meses decorridos (1 a 12). */
  function analiseRenda(o) {
    const C = o.C; const meses = Math.max(1, Math.min(12, o.meses || 12)); const de = Math.max(0, Math.min(meses - 1, +o.de || 0)); const N = meses - de; const fim = o.ate == null ? 11 : Math.max(de, Math.min(11, +o.ate)); // período: de..fim (meses decorridos até meses - 1)
    const noPer = (arr) => (arr || []).slice(de, fim + 1).reduce((s, v) => s + (+v || 0), 0);
    const ate = (arr) => (arr || []).slice(de, meses).reduce((s, v) => s + (+v || 0), 0);
    const cats = {}; (o.rendaCats || []).forEach((c) => { cats[c.id] = c.nome; });
    const minRec = Math.max(1, Math.ceil(N * 0.75));
    const fontes = (o.rendas || []).map((r) => { const v = r.valores || z(); const a = ate(v); const n = v.slice(de, meses).filter((x) => x > 0).length; const seguidos = N >= 3 && v.slice(meses - 3, meses).every((x) => x > 0);
      return { id: r.id, nome: r.nome, cat: r.cat, catNome: cats[r.cat] || 'Outras', total: r2(noPer(v)), ate: r2(a), mesesCom: n, recorrente: n >= minRec || seguidos, valores: v }; })
      .filter((f) => f.total > 0 || f.ate > 0).sort((a, b) => b.ate - a.ate || b.total - a.total);
    const rendasAte = ate(C.rendas); const divAte = ate(C.dividendos); const receitaAte = ate(C.receita); const despAte = ate(C.despesas);
    const recorrenteAte = fontes.filter((f) => f.recorrente).reduce((s, f) => s + f.ate, 0);
    const mensal = C.receita.slice(de, meses); const comRenda = mensal.filter((v) => v > 0);
    const media = comRenda.length ? comRenda.reduce((s, v) => s + v, 0) / comRenda.length : 0;
    const dp = comRenda.length ? Math.sqrt(comRenda.reduce((s, v) => s + (v - media) * (v - media), 0) / comRenda.length) : 0;
    const fixaAte = ate((C.despCat || {}).fixa); const gastoMedio = despAte / N; const recMes = recorrenteAte / N;
    return {
      meses: N, ateAgora: r2(receitaAte), rendasAte: r2(rendasAte), dividendosAte: r2(divAte), mediaMes: r2(receitaAte / N), anoPrevisto: r2(noPer(C.receita)),
      fontes, nFontes: fontes.length, maior: fontes[0] || null, pesoMaior: fontes[0] && rendasAte > 0 ? fontes[0].ate / rendasAte : null,
      previsibilidade: rendasAte > 0 ? recorrenteAte / rendasAte : null, recorrenteMes: r2(recMes),
      min: comRenda.length ? Math.min(...comRenda) : 0, max: comRenda.length ? Math.max(...comRenda) : 0, media: r2(media),
      cv: comRenda.length >= 3 && media > 0 ? dp / media : null, mesesSemRenda: mensal.filter((v) => !(v > 0)).length,
      poupanca: receitaAte > 0 ? (receitaAte - despAte) / receitaAte : null, sobraMes: r2((receitaAte - despAte) / N),
      passiva: receitaAte > 0 ? divAte / receitaAte : null, passivaMes: r2(divAte / N), coberturaPassiva: despAte > 0 ? divAte / despAte : null,
      comprometimento: recMes > 0 && fixaAte > 0 ? (fixaAte / N) / recMes : null, fixosMes: r2(fixaAte / N),
      gastoMedio: r2(gastoMedio), reserva: [r2(gastoMedio * 6), r2(gastoMedio * 12)],
      porCat: (o.rendaCats || []).map((c) => ({ id: c.id, nome: c.nome, valores: (C.rendaCat || {})[c.id] || z() })).filter((c) => sum(c.valores) > 0),
    };
  }

  /* ---------- Múltiplos objetivos ----------
     Cada objetivo: { id, tipo, nome, valor, ano (limite), pct }. pct é a fatia (0 a 100) do patrimônio e do aporte mensal
     reservada para ele; a soma fica em até 100% e o que sobra aparece como "sem destino". */
  const OBJ_TIPOS = [['independencia', 'Independência financeira'], ['aposentadoria', 'Aposentadoria'], ['imovel', 'Imóvel'], ['carro', 'Veículo'], ['viagem', 'Viagem'],
    ['filhos', 'Filhos'], ['educacao', 'Educação'], ['reserva', 'Reserva de emergência'], ['casamento', 'Casamento'], ['negocio', 'Negócio próprio'], ['outro', 'Outro objetivo']];
  const tipoObjValido = (t) => OBJ_TIPOS.some((x) => x[0] === t);
  // reparte 100 (ou o total pedido) em inteiros proporcionais aos pesos, sem perder unidades (maiores restos)
  function repartir(pesos, total) {
    const W = sum(pesos); if (!(W > 0)) return pesos.map(() => 0);
    const raw = pesos.map((w) => (w / W) * total); const out = raw.map(Math.floor); let falta = total - sum(out);
    raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (falta > 0) { out[i]++; falta--; } });
    return out;
  }
  function normObjetivos(perfil, newId) {
    perfil = perfil || {}; newId = newId || (() => 'o' + Math.random().toString(36).slice(2, 10));
    let lista = Array.isArray(perfil.objetivos) ? perfil.objetivos : null;
    if (!lista) { const o = perfil.objetivo; lista = o && +o.valor > 0 ? [{ tipo: o.tipo, valor: o.valor, ano: o.ano, pct: 100 }] : []; } // perfil antigo: um objetivo só
    const out = lista.filter((x) => x && typeof x === 'object').slice(0, 12).map((x) => ({
      id: typeof x.id === 'string' && x.id ? x.id.slice(0, 40) : newId(), tipo: tipoObjValido(x.tipo) ? x.tipo : 'outro',
      nome: typeof x.nome === 'string' ? x.nome.trim().slice(0, 60) : '', valor: Math.max(0, +x.valor || 0),
      ano: Number.isInteger(+x.ano) && +x.ano >= 1990 && +x.ano <= 2100 && x.ano !== null && x.ano !== '' ? +x.ano : null,
      // modo "marco": basta o patrimônio total chegar ao valor (não separa fatia); "fatia": reserva uma parte do patrimônio e do aporte
      modo: x.modo === 'marco' ? 'marco' : 'fatia', icone: typeof x.icone === 'string' ? x.icone.replace(/[^a-z]/g, '').slice(0, 20) : '', modelo: typeof x.modelo === 'string' ? x.modelo.replace(/[^a-z-]/g, '').slice(0, 30) : '',
      pct: x.modo === 'marco' ? 0 : Math.max(0, Math.min(100, Math.round(+x.pct || 0))) }));
    const tot = sum(out.map((x) => x.pct)); if (tot > 100) { const nv = repartir(out.map((x) => x.pct), 100); out.forEach((x, i) => { x.pct = nv[i]; }); }
    return out;
  }
  const prazoMeses = (ano, h) => (ano ? (ano - h.ano) * 12 + (11 - h.mes) : null); // até dezembro do ano limite
  // aporte mensal que leva "saldo" a "valor" em n meses, com juros compostos
  function aporteNecessario(saldo, valor, ret, n) {
    if (!(valor > saldo)) return 0; if (!(n > 0)) return valor - saldo;
    const r = Math.pow(1 + (+ret || 0) / 100, 1 / 12) - 1; const f = Math.pow(1 + r, n);
    return r === 0 ? (valor - saldo) / n : Math.max(0, ((valor - saldo * f) * r) / (f - 1));
  }
  /* o: { objetivos, patrimonio, aporte (mensal), retorno (% a.a.), hoje: Date | {ano, mes} } */
  function analiseObjetivos(o) {
    const h = o.hoje instanceof Date ? { ano: o.hoje.getFullYear(), mes: o.hoje.getMonth() } : (o.hoje || { ano: 2000, mes: 0 });
    const patr = Math.max(0, +o.patrimonio || 0); const ap = Math.max(0, +o.aporte || 0); const ret = +o.retorno || 0;
    const itens = (o.objetivos || []).map((g) => {
      const marco = g.modo === 'marco'; const f = marco ? 1 : (+g.pct || 0) / 100; const saldo = patr * f; const aporte = ap * f; const valor = +g.valor || 0; const prazo = prazoMeses(g.ano, h);
      const meses = valor > 0 ? mesesAteMeta(saldo, aporte, ret, valor, 1200) : null;
      const prev = meses != null ? { ano: h.ano + Math.floor((h.mes + meses) / 12), mes: (h.mes + meses) % 12 } : null;
      const necessario = valor > 0 && prazo != null ? aporteNecessario(saldo, valor, ret, prazo) : null;
      let status;
      if (!(valor > 0)) status = 'sem-valor'; else if (saldo >= valor) status = 'concluido'; else if (!marco && !(f > 0)) status = 'sem-divisao';
      else if (meses == null) status = 'fora'; else if (prazo == null) status = 'sem-prazo'; else if (meses <= prazo) status = 'no-prazo'; else status = 'atrasado';
      return Object.assign({}, g, { saldo: r2(saldo), aporte: r2(aporte), progresso: valor > 0 ? Math.min(1, saldo / valor) : 0, falta: r2(Math.max(0, valor - saldo)), prazo, meses, previsto: prev,
        necessario: necessario == null ? null : r2(necessario), extra: necessario == null ? null : r2(Math.max(0, necessario - aporte)), status,
        atraso: status === 'atrasado' ? meses - prazo : 0, folga: status === 'no-prazo' ? prazo - meses : 0 });
    });
    const pctAlocado = sum(itens.map((g) => +g.pct || 0));
    return { itens, pctAlocado, livre: Math.max(0, 100 - pctAlocado), valorTotal: r2(sum(itens.map((g) => +g.valor || 0))),
      noPrazo: itens.filter((g) => g.status === 'no-prazo' || g.status === 'concluido').length,
      atrasados: itens.filter((g) => g.status === 'atrasado' || g.status === 'fora').length,
      extraTotal: r2(sum(itens.map((g) => g.extra || 0))) };
  }
  /* Divisão sugerida: proporcional ao aporte mensal que cada objetivo pediria partindo do zero até o prazo
     (o mais urgente e mais caro recebe mais). Sem prazo, considera 20 anos. Devolve { id: pct } somando 100. */
  function sugerirDivisao(o) {
    const h = o.hoje instanceof Date ? { ano: o.hoje.getFullYear(), mes: o.hoje.getMonth() } : (o.hoje || { ano: 2000, mes: 0 });
    const lista = o.objetivos || [];
    const pesos = lista.map((g) => { const v = +g.valor || 0; if (!(v > 0) || g.modo === 'marco') return 0; const n = prazoMeses(g.ano, h); return aporteNecessario(0, v, o.retorno, n == null ? 240 : Math.max(1, n)); });
    const pct = repartir(pesos, 100); const out = {}; lista.forEach((g, i) => { out[g.id] = pct[i]; }); return out;
  }

  /* Contexto de cálculo de um ano: parcelas herdadas e patrimônio de partida.
     O patrimônio informado no diagnóstico vale para o início do "ano âncora" (o ano do diagnóstico).
     Anos seguintes somam os aportes registrados desde a âncora; anos anteriores (cadastrados depois) descontam os aportes
     até a âncora. Assim, registrar um ano passado não infla o patrimônio de hoje. */
  function aplicadoDoAno(plan) { return ((plan && plan.ativos) || []).reduce((s, a) => s + sum(a.ap || []), 0); }
  function ctxAno(plans, ano, patrimonioInicial, ancora) {
    const anos = Object.keys(plans || {}).map(Number).filter((y) => Number.isFinite(y));
    const a = Number.isFinite(+ancora) && ancora !== null && ancora !== '' ? +ancora : (anos.length ? Math.min(...anos) : ano);
    const pi = +patrimonioInicial || 0; let prev = 0;
    anos.forEach((y) => { const ap = aplicadoDoAno(plans[y]); if (y >= a && y < ano) prev += ap; else if (y >= ano && y < a) prev -= ap; });
    if (pi + prev < 0) prev = -pi; // antes da âncora, o patrimônio de partida não fica negativo
    return { carry: carryItems(plans, ano), prevAplicado: prev, patrimonioInicial: pi };
  }

  /* ---------- Linha do tempo multi-anos (histórico consolidado) ----------
     plans: { ano: plano }, o: { patrimonioInicial (do diagnóstico), ancora (ano do diagnóstico), hoje: Date | {ano, mes} }.
     Encadeia os anos em ordem (o patrimônio de cada ano parte do anterior, como em compute), corta o ano corrente
     no mês de hoje e ignora anos futuros. Valores a custo (patrimônio = inicial + aportes), sem variação de mercado. */
  const partidaDe = (plan, inicial) => { const v = plan && plan.settings ? plan.settings.patrimonioInicial : null; return v != null && v !== '' ? +v || 0 : +inicial || 0; }; // o que a pessoa disse que tinha
  /* patrimônio = carteira: hoje ele é a soma dos ativos (total). O que a pessoa contou que tinha (inicial) e ainda não está em nenhum ativo
     sai igual de todos os meses e anos (u); o resto da diferença, rendimento ou venda, entra aos poucos no ano de hoje (g).
     aplicaCarteira(C, ajuste, quando): quando = -1 (ano anterior), 0 (o de hoje) ou 1 (ano seguinte). */
  function ajusteCarteira(C, total, mes, inicial) {
    const d = total - C.patrimonio[mes]; if (Math.abs(d) < 0.005) return null;
    const u = d < 0 ? -Math.min(-d, Math.max(0, +inicial || 0)) : 0; return { u: r2(u), g: r2(d - u), mes };
  }
  function aplicaCarteira(C, a, quando) {
    if (!a) return C; const g = (k) => (quando < 0 ? 0 : quando > 0 ? a.g : a.g * Math.min(1, (k + 1) / (a.mes + 1)));
    for (let k = 0; k < 12; k++) C.patrimonio[k] = Math.max(0, C.patrimonio[k] + a.u + g(k));
    C.patrimonioBase = Math.max(0, C.patrimonioBase + a.u + (quando > 0 ? a.g : 0)); C.T.patrimonio = C.patrimonio[11]; return C;
  }
  function historico(plans, o) {
    o = o || {}; plans = plans || {};
    const h = o.hoje instanceof Date ? { ano: o.hoje.getFullYear(), mes: o.hoje.getMonth() } : (o.hoje || { ano: 9999, mes: 11 });
    const anosTodos = Object.keys(plans).map(Number).filter((y) => Number.isFinite(y)).sort((a, b) => a - b);
    const linhas = []; const ph = plans[h.ano]; const conta = (y) => compute(plans[y], ctxAno(plans, y, o.patrimonioInicial, o.ancora));
    const aj = o.carteira != null && ph ? ajusteCarteira(conta(h.ano), +o.carteira, h.mes, partidaDe(ph, o.patrimonioInicial)) : null;
    anosTodos.forEach((ano) => {
      const plan = plans[ano]; if (!plan) return;
      const C = conta(ano); if (ano <= h.ano) aplicaCarteira(C, aj, ano - h.ano);
      if (ano > h.ano) return;
      const ult = ano === h.ano ? h.mes : 11; const fat = (arr) => (arr || []).slice(0, ult + 1).reduce((a, v) => a + (+v || 0), 0);
      const entradas = fat(C.receita); const gastos = fat(C.despesas); const aplicado = fat(C.aplicado); const proventos = fat(C.faturamento);
      const preenchido = entradas > 0 || gastos > 0 || aplicado > 0 || proventos > 0;
      const st = plan.settings || {}; const ajuste = st.patrimonioInicial != null && st.patrimonioInicial !== '';
      linhas.push({ ano, C, ult, parcial: ano === h.ano && ult < 11, meses: ult + 1, preenchido, ajuste,
        entradas: r2(entradas), rendas: r2(fat(C.rendas)), proventos: r2(proventos), gastos: r2(gastos), sobra: r2(entradas - gastos),
        poupanca: entradas > 0 ? (entradas - gastos) / entradas : null, aportes: r2(fat(C.aportes)), aplicado: r2(aplicado),
        patrimonioInicio: r2(C.patrimonioBase), patrimonioFim: r2(C.patrimonio[ult]) });
    });
    // anos vazios antes do primeiro ano com dados não entram na linha do tempo
    const i0 = linhas.findIndex((l) => l.preenchido); const anos = i0 < 0 ? [] : linhas.slice(i0);
    anos.forEach((l, i) => {
      const ant = anos[i - 1]; l.variacao = r2(l.patrimonioFim - (ant ? ant.patrimonioFim : l.patrimonioInicio));
      const baseV = ant ? ant.patrimonioFim : l.patrimonioInicio; l.variacaoPct = baseV > 0 ? l.variacao / baseV : null;
      l.lacuna = !!(ant && l.ano - ant.ano > 1);
      if (ant) { l.entradasVar = ant.entradas > 0 && !l.parcial && !ant.parcial ? l.entradas / ant.entradas - 1 : null; l.gastosVar = ant.gastos > 0 && !l.parcial && !ant.parcial ? l.gastos / ant.gastos - 1 : null; }
    });
    const serie = []; anos.forEach((l) => { for (let m = 0; m <= l.ult; m++) serie.push({ ano: l.ano, mes: m, patrimonio: r2(l.C.patrimonio[m]), entradas: r2(l.C.receita[m]), gastos: r2(l.C.despesas[m]), aplicado: r2(l.C.aplicado[m]), proventos: r2(l.C.faturamento[m]) }); delete l.C; });
    linhas.forEach((l) => { delete l.C; });
    const tot = (k) => r2(anos.reduce((a, l) => a + (l[k] || 0), 0));
    const totais = { anos: anos.length, meses: serie.length, entradas: tot('entradas'), gastos: tot('gastos'), sobra: tot('sobra'), aportes: tot('aportes'), aplicado: tot('aplicado'), proventos: tot('proventos'),
      patrimonioInicio: anos.length ? anos[0].patrimonioInicio : 0, patrimonioAtual: anos.length ? anos[anos.length - 1].patrimonioFim : 0 };
    totais.poupanca = totais.entradas > 0 ? totais.sobra / totais.entradas : null;
    totais.crescimento = r2(totais.patrimonioAtual - totais.patrimonioInicio); totais.crescimentoPct = totais.patrimonioInicio > 0 ? totais.crescimento / totais.patrimonioInicio : null;
    const completos = anos.filter((l) => !l.parcial && l.preenchido);
    const melhor = (k) => completos.concat(anos.filter((l) => l.parcial && l.preenchido)).reduce((b, l) => (l[k] != null && (!b || l[k] > b[k]) ? l : b), null);
    const mp = melhor('poupanca'); const ma = melhor('aportes');
    const destaques = { melhorPoupanca: mp ? { ano: mp.ano, v: mp.poupanca, parcial: mp.parcial } : null, maiorAporte: ma && ma.aportes > 0 ? { ano: ma.ano, v: ma.aportes, parcial: ma.parcial } : null,
      rendaCresc: completos.length >= 2 && completos[0].entradas > 0 ? { de: completos[0].ano, para: completos[completos.length - 1].ano, pct: completos[completos.length - 1].entradas / completos[0].entradas - 1 } : null,
      gastosCresc: completos.length >= 2 && completos[0].gastos > 0 ? { de: completos[0].ano, para: completos[completos.length - 1].ano, pct: completos[completos.length - 1].gastos / completos[0].gastos - 1 } : null,
      lacunas: anos.filter((l) => l.lacuna).map((l) => l.ano) };
    return { anos, serie, totais, destaques, temHistorico: anos.filter((l) => l.preenchido).length >= 2, anosFuturos: anosTodos.filter((y) => y > h.ano) };
  }

  /* ---------- Central de notificações: regras automáticas (puro, sem DOM) ----------
     o: { C: compute() do ano corrente, plan, carry (parcelas herdadas), hoje: Date | {ano, mes, dia}, recursos: {investimentos, carteira},
          carteira: {itens: [{nome, pctAtual, pctAlvo, sug}], somaAlvo, aporte} | null }
     Cada aviso tem id estável no período (o mesmo aviso não volta como novo no mesmo mês; se a situação piora, o id muda),
     uma chave de texto com variáveis numéricas (a interface formata e aplica a voz) e uma ação direta (cta). */
  const NIVEL_PESO = { critico: 5, alerta: 4, oportunidade: 3, info: 2, positivo: 1 };
  /* gastos fixos que se repetem (itens previstos em plan.despesas) */
  // valor repetido do mês seguinte até dezembro
  const repetirValores = (valor, mesDe) => z().map((_, m) => (m > mesDe ? r2(valor) : 0));
  // virada do ano: o que se repetiu igual em outubro, novembro e dezembro segue no ano novo; o resto começa zerado.
  // Quem começou há pouco (nada antes): dois meses iguais bastam, e um só dezembro segue quando é mensal de nascença (so1)
  const seguiaMensal = (v, so1) => { const L = z().map((_, m) => +((v || [])[m]) || 0), c = L[11]; let n = 0; while (n < 12 && c > 0 && L[11 - n] === c) n++; const novo = L.slice(0, 12 - n).every((x) => !x); return new Array(12).fill(n >= 3 || (novo && (n === 2 || (n === 1 && so1))) ? c : 0); };
  // renda só de dezembro: segue se foi marcada como mensal ou, sem a marca (dados antigos), se é fixa e não tem cara de extra
  const rendaMensal = (r) => (r.mensal != null ? !!r.mensal : r.cat === 'fixa' && !r.org /* veio do banco: não dá para saber */ && !/\b13|decimo|bonus|ferias|\bplr\b|premio|natal/.test(norm(r.nome)));
  // gasto fixo que um lançamento real cumpre: mesmo estabelecimento, valor previsto no mês e mês ainda não realizado
  function acharFixo(despesas, desc, ano, m) {
    const k = nomeEstab(desc); if (!k) return null;
    return (despesas || []).find((it) => !it.parcel && nomeEstab(it.nome) === k && +(it.valores || [])[m] > 0 && !(it.baixas && it.baixas[ano + '-' + m])) || null;
  }
  /* limites de gasto por área (plan.settings.limites = { 'Alimentação': 1500 }, valor por mês) */
  // gasto de cada área num mês: previstos, parcelas e lançamentos reais
  function gastosAreaMes(plan, carry, m) {
    const out = {}; const somar = (nome, v) => { const k = nome || 'Outros'; if (v) out[k] = r2((out[k] || 0) + v); };
    (plan.despesas || []).concat(carry || []).forEach((it) => somar(it.area, itemValores(it, plan.year)[m]));
    (plan.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); if (d && d.ano === plan.year && d.mes === m) somar(l.area, +l.valor || 0); });
    return out;
  }
  // gasto de cada área num intervalo de meses (de..ate), somando gastosAreaMes mês a mês
  function gastosAreaPeriodo(plan, carry, de, ate) {
    const out = {}; for (let m = Math.max(0, de); m <= Math.min(11, ate); m++) { const g = gastosAreaMes(plan, carry, m); Object.keys(g).forEach((k) => { out[k] = r2((out[k] || 0) + g[k]); }); }
    return out;
  }
  /* saúde financeira do App: até cinco indicadores com situação (ok, atencao, baixo) e uma nota de 0 a 100, até o mês ult. Rígida de propósito (pedido do Nathan, 29/12/2026):
     a nota de cada um é proporcional, reserva e sobra pesam mais, e um ponto grave segura a nota inteira (SAUDE_TETO), por melhor que esteja o resto.
     o: { C (compute), ult, fixosMes (contas fixas e parcelas do mês ult), objetivo (o principal, de analiseObjetivos), limite (o do mês ult; só entra na conta se existir) } */
  const SAUDE_PESO = { reserva: 30, poupanca: 30, fixos: 15, limite: 15, sonho: 10 }, SAUDE_TETO = { um: 69, base: 59, dois: 49 };
  function saudeFinanceira(o) {
    const C = o.C || {}; const ult = Math.max(0, Math.min(11, o.ult == null ? 11 : o.ult)); const ate = (a) => (a || []).slice(0, ult + 1);
    const rec = ate(C.receita); const gas = ate(C.despesas); const recT = sum(rec); const gasT = sum(gas);
    const mesesGasto = gas.filter((v) => v > 0.005); const mediaGasto = mesesGasto.length ? sum(mesesGasto) / mesesGasto.length : 0;
    const mesesRenda = rec.filter((v) => v > 0.005); const mediaRenda = mesesRenda.length ? sum(mesesRenda) / mesesRenda.length : 0;
    const patr = (C.patrimonio || [])[ult] || 0; const faixa = (v) => (v == null ? null : r2(Math.max(0, Math.min(1, v))));
    const sit = (n) => (n == null ? 'sem' : n >= 0.9 ? 'ok' : n >= 0.5 ? 'atencao' : 'baixo');
    const reserva = mediaGasto > 0 ? patr / mediaGasto : null; const poupanca = recT > 0 ? (recT - gasT) / recT : null;
    const fixos = mediaRenda > 0 && o.fixosMes > 0 ? /* sem conta fixa anotada não há o que medir (dava ponto de graça) */ o.fixosMes / mediaRenda : null; const g = o.objetivo || null;
    const nR = faixa(reserva == null ? null : reserva / 6); const nP = faixa(poupanca == null ? null : poupanca / 0.3); const nF = faixa(fixos == null ? null : (0.8 - fixos) / 0.4);
    const nS = !g ? null : g.status === 'concluido' || g.status === 'no-prazo' ? 1 : g.status === 'sem-prazo' ? 0.6 : g.status === 'atrasado' ? 0.5 : 0;
    const itens = [
      { id: 'reserva', valor: reserva == null ? null : r2(reserva), meta: 6, nota: nR, sit: sit(nR) },
      { id: 'poupanca', valor: poupanca, meta: 0.3, nota: nP, sit: sit(nP) },
      { id: 'fixos', valor: fixos, meta: 0.4, nota: nF, sit: sit(nF) },
      { id: 'sonho', valor: g ? g.progresso : null, status: g ? g.status : null, nota: nS, sit: sit(nS) },
    ];
    if (+o.limite > 0) { const uso = (gas[ult] || 0) / o.limite, nL = faixa(1 - (uso - 1) * 4); itens.splice(3, 0, { id: 'limite', valor: r2(uso), meta: 1, nota: nL, sit: sit(nL) }); }
    const com = itens.filter((x) => x.nota != null);
    // tira = quanto ele tira da nota; ganha = quanto a nota sobe de verdade se só ele ficar em dia (já com o teto)
    const total = sum(com.map((x) => SAUDE_PESO[x.id])); const conta = (L) => { const graves = L.filter((x) => x.sit === 'baixo');
      const teto = !graves.length ? 100 : graves.length > 1 ? SAUDE_TETO.dois : graves[0].id === 'reserva' || graves[0].id === 'poupanca' ? SAUDE_TETO.base : SAUDE_TETO.um;
      return Math.min(teto, Math.round((sum(L.map((x) => x.nota * SAUDE_PESO[x.id])) / total) * 100)); };
    const n0 = com.length ? conta(com) : null; itens.forEach((x) => { const v = x.nota != null; x.tira = v ? Math.round(((1 - x.nota) * SAUDE_PESO[x.id] * 100) / total) : 0; x.ganha = v ? conta(com.map((y) => (y === x ? { id: x.id, nota: 1, sit: 'ok' } : y))) - n0 : 0; });
    return { itens, nota: mediaGasto > 0 ? n0 : null, mediaGasto: r2(mediaGasto), mediaRenda: r2(mediaRenda) };
  }
  // cada limite com o gasto da área (nome comparado sem acento nem maiúscula); 80% ou mais = perto, acima de 100% = passou
  function analiseLimites(limites, gastos) {
    const g = {}; Object.keys(gastos || {}).forEach((k) => { g[norm(k)] = (g[norm(k)] || 0) + gastos[k]; });
    return Object.keys(limites || {}).filter((a) => +limites[a] > 0).map((area) => { const limite = +limites[area]; const gasto = r2(g[norm(area)] || 0); const uso = gasto / limite;
      return { area, limite, gasto, uso, falta: r2(limite - gasto), sit: uso > 1 ? 'passou' : uso >= 0.8 ? 'perto' : 'ok' }; }).sort((a, b) => b.uso - a.uso);
  }
  /* o que fazer com um limite apertado ou estourado, com os números da pessoa: { area, limite, gasto, falta, sit, novos: [{ v, k }] (para onde subir: 'mes' cobre o que já saiu, 'media' o costume),
     doa: { area, valor, limite } | null (outra categoria com folga que valha a pena) }. null = a categoria não tem limite */
  function saidasLimite(limites, gastos, area, media) {
    const L = analiseLimites(limites, gastos), x = L.find((l) => norm(l.area) === norm(area)); if (!x) return null;
    const cima = (v) => { const p = v < 500 ? 10 : v < 2000 ? 50 : v < 20000 ? 100 : 1000; return Math.ceil(v / p - 1e-9) * p; };
    const quer = x.falta < 0 ? -x.falta : x.limite * 0.2; const novos = [{ v: cima(x.falta < 0 ? x.gasto : x.limite * 1.2), k: x.falta < 0 ? 'mes' : 'folga' }];
    const m = cima(+media || 0); if (m > x.limite * 1.05 && Math.abs(m / novos[0].v - 1) > 0.05) novos.push({ v: m, k: 'media' });
    const d = L.filter((l) => l !== x && l.falta > 0).sort((a, b) => b.falta - a.falta)[0], v = d ? Math.floor(Math.min(quer, d.falta)) : 0;
    return { area: x.area, limite: x.limite, gasto: x.gasto, falta: x.falta, sit: x.sit, novos, doa: v >= 10 && v >= quer * 0.25 ? { area: d.area, valor: v, limite: d.limite } : null };
  }
  // Pix, TED e transferência: o nome curto de quem recebeu e se foi para a própria pessoa (então não é gasto, só trocou de conta). `null` = não é transferência
  function transferencia(desc, nome) {
    const s = String(desc || '').trim(), t = norm(s); if (!/\b(pix|ted|doc|transf\w*)\b/.test(t)) return null;
    const curto = s.replace(/\b(comprovante|pix|ted|doc|transf\S*|enviad[oa]|realizad[oa]|efetuad[oa]|programad[oa]|pagamento|para|pelo|pela|de|a|o|via|qr|code|conta)(?![\p{L}\d])\.?/giu, ' ').replace(/[\d.*/-]{4,}|[-–—:|·]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 2).join(' ');
    const N = norm(nome).split(/\s+/).filter((x) => x.length > 2), W = new Set(t.split(/[^a-z]+/));
    const eu = /entre contas|mesma titularidade|conta propria|ted propria|conta (investimento|poupanca)/.test(t) || (N.length > 1 && W.has(N[0]) && N.slice(1).some((x) => W.has(x)));
    const nome1 = curto && curto === curto.toUpperCase() ? curto.toLowerCase().replace(/(^|\s)\p{L}/gu, (x) => x.toUpperCase()) : curto; /* o banco manda em CAIXA ALTA */ return { n: nome1 ? nome1[0].toUpperCase() + nome1.slice(1) : 'Outra conta', eu };
  }
  function notificacoes(o) {
    const C = o && o.C; const plan = (o && o.plan) || {}; if (!C || !plan.year) return [];
    const h = o.hoje instanceof Date ? { ano: o.hoje.getFullYear(), mes: o.hoje.getMonth(), dia: o.hoje.getDate() } : o.hoje;
    if (!h || plan.year !== h.ano) return [];
    const m = h.mes; const dia = h.dia; const diasMes = new Date(h.ano, m + 1, 0).getDate(); const faltam = diasMes - dia;
    const per = h.ano + '-' + String(m + 1).padStart(2, '0'); const rec = o.recursos || {}; const out = [];
    const push = (id, grupo, nivel, chave, vars, cta) => out.push({ id, grupo, nivel, chave, vars: Object.assign({ mes: MES_LONGO[m] }, vars), cta: cta || null, periodo: per });
    const nav = (rotulo, view, mes) => ({ rotulo, acao: 'nav', view, mes: mes == null ? null : mes });
    const T = C.T || {};
    if (!(T.receita > 0) && !(T.despesas > 0) && !(T.aplicado > 0)) {
      push('comecar:' + h.ano, 'lembrete', 'info', 'n_comecar', {}, { rotulo: 'Importar extrato', acao: 'ingest' });
      return out;
    }

    // 1) Orçamento do mês (Conta corrente)
    const orc = +C.orcamento[m] || 0; const gasto = +C.despesas[m] || 0; let alertaOrc = false;
    if (orc > 0) {
      const uso = gasto / orc;
      const reais = +(C.despReais || [])[m] || 0; const proj = (gasto - reais) + (dia > 0 ? (reais / dia) * diasMes : 0);
      if (uso > 1) { alertaOrc = true; push(`orc:${per}:100`, 'orcamento', 'critico', 'n_orc_estouro', { valor: gasto - orc, pct: uso, dias: faltam }, nav('Ver gastos', 'despesas', m)); }
      else if (uso >= 0.9) { alertaOrc = true; push(`orc:${per}:90`, 'orcamento', 'alerta', 'n_orc_90', { pct: uso, restante: orc - gasto, dias: faltam }, nav('Ver gastos', 'despesas', m)); }
      else if (dia >= 7 && faltam >= 3 && reais > 0 && proj > orc * 1.05) { alertaOrc = true; push(`orc:${per}:ritmo`, 'orcamento', 'alerta', 'n_orc_ritmo', { projecao: proj, excesso: proj - orc, porDia: (orc - gasto) / Math.max(1, faltam + 1) }, nav('Ver gastos', 'despesas', m)); }
      else if (uso >= 0.75) push(`orc:${per}:75`, 'orcamento', 'info', 'n_orc_75', { pct: uso, restante: orc - gasto, dias: faltam }, nav('Ver gastos', 'despesas', m));
    } else if (gasto > 0) push(`orcdef:${per}`, 'orcamento', 'info', 'n_orc_definir', {}, nav('Definir orçamento', 'despesas', m));

    // gasto atípico: área de gasto do mês 40% (e ao menos R$ 200) acima da média dos meses anteriores com gasto
    if (m >= 3) {
      const areas = {}; const somar = (nome, v) => { const k = nome || 'Outros'; areas[k] = add(areas[k] || z(), v); };
      (plan.despesas || []).concat(o.carry || []).forEach((it) => somar(it.area, itemValores(it, plan.year)));
      (plan.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); if (!d || d.ano !== plan.year) return; const v = z(); v[d.mes] = +l.valor || 0; somar(l.area, v); });
      let pior = null;
      Object.keys(areas).forEach((nome) => {
        const v = areas[nome]; const ant = v.slice(0, m).filter((x) => x > 0); if (ant.length < 3) return;
        const media = sum(ant) / ant.length; const atual = +v[m] || 0;
        if (atual > media * 1.4 && atual - media >= 200 && (!pior || atual / media > pior.r)) pior = { nome, atual, media, r: atual / media };
      });
      if (pior) push(`area:${per}:${norm(pior.nome).replace(/[^a-z0-9]+/g, '-')}`, 'orcamento', 'alerta', 'n_area_alta', { area: pior.nome, valor: pior.atual, media: pior.media, pct: pior.r - 1 }, nav('Ver gastos', 'despesas', m));
    }

    // limites por área: perto (80%) e passou
    analiseLimites((plan.settings || {}).limites, gastosAreaMes(plan, o.carry, m)).forEach((x) => { const id = `lim:${per}:${norm(x.area).replace(/[^a-z0-9]+/g, '-')}`;
      if (x.sit === 'passou') push(id + ':100', 'orcamento', 'critico', 'n_lim_passou', { area: x.area, valor: x.gasto - x.limite, limite: x.limite }, nav('Ver gastos', 'despesas', m));
      else if (x.sit === 'perto') push(id + ':80', 'orcamento', 'alerta', 'n_lim_perto', { area: x.area, pct: x.uso, restante: x.falta, limite: x.limite }, nav('Ver gastos', 'despesas', m)); });

    // antecipados: no ritmo de hoje o mês fecha no vermelho; o limite de uma área passa antes do fim do mês (dia provável)
    if (dia >= 5 && faltam >= 3) {
      const pm = previsaoMes({ C, plan, hoje: h });
      if (!alertaOrc && pm.mes.saldoFim < 0 && (+C.investAlocado[m] || 0) >= 0) push(`prev:${per}:negativo`, 'orcamento', 'alerta', 'n_prev_negativo', { valor: -pm.mes.saldoFim }, nav('Ver gastos', 'despesas', m));
      const lim = (plan.settings || {}).limites || {}; const fixA = {}; const reaA = {};
      (plan.despesas || []).concat(o.carry || []).forEach((it) => { const k = it.area || 'Outros'; fixA[k] = (fixA[k] || 0) + (itemValores(it, plan.year)[m] || 0); });
      (plan.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); if (d && d.ano === plan.year && d.mes === m && d.dia <= dia) { const k = l.area || 'Outros'; reaA[k] = (reaA[k] || 0) + (+l.valor || 0); } });
      Object.keys(lim).forEach((k) => { const L = +lim[k] || 0; const rr = reaA[k] || 0; const f = fixA[k] || 0; if (!(L > 0) || !(rr > 0) || f + rr >= L * 0.8) return; // perto e passou já têm aviso
        const proj = f + (rr / dia) * diasMes; if (proj <= L) return;
        push(`limprev:${per}:${norm(k).replace(/[^a-z0-9]+/g, '-')}`, 'orcamento', 'alerta', 'n_lim_ritmo', { area: k, dia: Math.ceil((L - f) / (rr / dia)), limite: L, projecao: proj }, nav('Ver gastos', 'despesas', m)); });
    }

    // 2) Lembretes do calendário
    const entradas = +C.receita[m] || 0;
    if (dia >= 5) {
      if (!(entradas > 0)) push(`lem:entr:${per}`, 'lembrete', 'alerta', 'n_entradas_falta', {}, nav('Registrar entradas', 'rendas'));
      else if (dia <= 9) push(`lem:entrok:${per}`, 'lembrete', 'info', 'n_entradas_conferir', { valor: entradas }, nav('Conferir rendas', 'rendas'));
    }
    if (o.cadastro && o.cadastro.pede) push(`cadastro:${per}`, 'lembrete', 'info', o.cadastro.falta.includes('idade') ? 'n_idade' : 'n_cadastro', {}, { rotulo: 'Completar', acao: 'dados' });
    if (dia >= 8 && !(+(C.lancQtd || [])[m] > 0)) push(`lem:extr:${per}`, 'lembrete', 'info', 'n_extrato', {}, { rotulo: 'Importar extrato', acao: 'ingest' });
    if (dia >= 20 && !alertaOrc) {
      if (orc > 0) push(`lem:fech:${per}`, 'lembrete', 'info', 'n_fechamento', { dias: faltam, restante: orc - gasto, porDia: (orc - gasto) / Math.max(1, faltam + 1) }, nav('Ver fechamento', 'despesas', m));
      else push(`lem:fech:${per}`, 'lembrete', 'info', 'n_fechamento_livre', { dias: faltam, valor: gasto }, nav('Ver fechamento', 'despesas', m));
    }
    if (dia <= 5 && m > 0) {
      const mp = m - 1; const sobra = (+C.receita[mp] || 0) - (+C.despesas[mp] || 0);
      if (C.receita[mp] > 0 || C.despesas[mp] > 0) push(`resumo:${h.ano}-${String(mp + 1).padStart(2, '0')}`, 'lembrete', sobra >= 0 ? 'positivo' : 'alerta', sobra >= 0 ? 'n_resumo_sobra' : 'n_resumo_deficit', { mesAnt: MES_LONGO[mp], valor: Math.abs(sobra), pct: C.receita[mp] > 0 ? sobra / C.receita[mp] : 0 }, nav('Ver o mês', 'despesas', mp));
    }

    // 3) Aportes e proventos
    if (rec.investimentos) {
      const meta = C.metaAporteMes ? +C.metaAporteMes[m] || 0 : +((plan.settings || {}).metaAporte) || 0; const apl = +C.aplicado[m] || 0; const aporte = +C.aportes[m] || 0;
      const sobraAnt = m > 0 ? (+C.receita[m - 1] || 0) - (+C.despesas[m - 1] || 0) : 0;
      if (!(apl > 0)) {
        if (dia >= 10) push(`lem:ap:${per}`, 'lembrete', sobraAnt > 0 ? 'oportunidade' : 'info', sobraAnt > 0 ? 'n_aporte_sobra' : meta > 0 ? 'n_aporte_meta' : 'n_aporte', { meta, sobra: sobraAnt, mesAnt: m > 0 ? MES_LONGO[m - 1] : '' }, nav('Aportar agora', 'inv'));
      } else if (meta > 0) {
        if (apl >= meta) push(`meta:${per}`, 'conquista', 'positivo', 'n_meta_batida', { valor: apl, meta }, nav('Ver aportes', 'inv'));
        else if (dia >= 20) push(`lem:apfalta:${per}`, 'lembrete', 'info', 'n_aporte_falta', { valor: apl, meta, falta: meta - apl }, nav('Aportar agora', 'inv'));
      }
      const prov = (+C.dividendos[m] || 0) + (+C.rentab[m] || 0);
      if (prov > 0) push(`prov:${per}`, 'conquista', 'positivo', 'n_proventos', { valor: prov, cobre: gasto > 0 ? prov / gasto : 0 }, nav('Ver proventos', 'pro'));
    }

    // 3b) Avisos pessoais: o que mudou na vida do cliente (economia, conta em aberto, assinatura mais cara, marco de patrimônio e de sonho)
    const lancs = (plan.lancamentos || []).map((l) => ({ d: parseDataISO(l.data), v: +l.valor || 0, nome: l.desc || l.nome || '' })).filter((x) => x.d && x.d.ano === h.ano && x.v > 0);
    const doMes = lancs.filter((x) => x.d.mes === m && x.d.dia <= dia);
    if (dia >= 10 && m > 0) { // até o mesmo dia do mês passado; só com lançamentos nos dois meses
      const agora = sum(doMes.map((x) => x.v)); const antes = sum(lancs.filter((x) => x.d.mes === m - 1 && x.d.dia <= dia).map((x) => x.v));
      if (agora > 0 && agora <= antes * 0.85 && antes - agora >= 100) push(`econ:${per}`, 'conquista', 'positivo', 'n_economia', { valor: antes - agora, mesAnt: MES_LONGO[m - 1], pct: 1 - agora / antes }, nav('Ver gastos', 'despesas', m));
    }
    if (doMes.length) { const parado = dia - Math.max(...doMes.map((x) => x.d.dia)); if (parado >= 5) push(`parado:${per}:${dia - parado}`, 'lembrete', 'info', 'n_sem_anotar', { parado }, nav('Anotar gastos', 'despesas', m)); }
    { // cobrança repetida: mesmo lugar e mesmo valor em até um dia, nos últimos 10 dias; quem costuma comprar em dobro ali não é avisado
      const g = {}; lancs.forEach((x) => { const k = nomeEstab(x.nome); if (k && x.v >= 10) (g[k + '|' + x.v.toFixed(2)] = g[k + '|' + x.v.toFixed(2)] || []).push(x); });
      let rep = null; Object.keys(g).forEach((k) => { const L = g[k].sort((a, b) => a.d.mes - b.d.mes || a.d.dia - b.d.dia); const pares = L.filter((x, i) => i && x.d.mes === L[i - 1].d.mes && x.d.dia - L[i - 1].d.dia <= 1);
        const u = pares[0]; if (pares.length === 1 && u.d.mes === m && u.d.dia <= dia && dia - u.d.dia <= 10 && (!rep || u.v > rep.v)) rep = u; });
      if (rep) push(`rep:${per}:${norm(nomeEstab(rep.nome)).replace(/[^a-z0-9]+/g, '-')}-${rep.d.dia}`, 'orcamento', 'alerta', 'n_repetida', { nome: rep.nome, valor: rep.v, dia: rep.d.dia }, nav('Ver gastos', 'despesas', m)); }
    if (dia >= 15 && doMes.length >= 5) { // comentário sincero: a área que mais pesou no que foi anotado (só para quem liga em Avisos e sons)
      const a = {}; let t = 0; (plan.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data), v = +l.valor || 0; if (!d || d.ano !== h.ano || d.mes !== m || d.dia > dia || !(v > 0)) return; const k = l.area || 'Outros'; a[k] = (a[k] || 0) + v; t += v; });
      const k = Object.keys(a).sort((x, y) => a[y] - a[x])[0]; if (k && a[k] / t >= 0.3) push(`sincero:${per}`, 'lembrete', 'info', 'n_sincero', { area: k, pct: a[k] / t, valor: a[k] }, nav('Ver gastos', 'despesas', m)); }
    if (dia >= 10) { const cm = contasMes({ despesas: plan.despesas, carry: o.carry, ano: h.ano, mes: m }); const abertas = cm.itens.filter((x) => !x.pago);
      if (abertas.length && abertas.length < cm.itens.length) push(`contas:${per}`, 'lembrete', 'info', 'n_contas', { qtd: abertas.length, conta: abertas[0].nome, valor: cm.falta, f: cm.total > 0 ? cm.pago / cm.total : 0 }, nav('Ver contas', 'despesas', m)); } // só para quem marca as contas pagas
    if (m >= 3) { // assinatura mais cara: uma cobrança por mês, igual nos 3 meses anteriores e maior agora
      const g = {}; lancs.forEach((x) => { const k = nomeEstab(x.nome); if (k) ((g[k] = g[k] || {})[x.d.mes] = g[k][x.d.mes] || []).push(x); });
      let alta = null; Object.keys(g).forEach((k) => { const c = [m - 3, m - 2, m - 1, m].map((i) => (g[k][i] && g[k][i].length === 1 ? g[k][i][0] : null)); if (c.some((x) => !x)) return;
        const antes = c[2].v; const dif = c[3].v - antes; if (c.slice(0, 3).every((x) => Math.abs(x.v - antes) < 0.01) && dif >= 2 && c[3].v >= antes * 1.04 && c[3].v <= antes * 2 && (!alta || dif > alta.dif)) alta = { k, nome: c[3].nome, antes, valor: c[3].v, dif }; });
      if (alta) push(`assin:${per}:${norm(alta.k).replace(/[^a-z0-9]+/g, '-')}`, 'orcamento', 'alerta', 'n_assinatura', { nome: alta.nome, antes: alta.antes, valor: alta.valor, porAno: r2(alta.dif * 12) }, nav('Ver gastos', 'despesas', m));
    }
    if (rec.investimentos && m > 0) { const pa = +(C.patrimonio || [])[m] || 0; const pb = +(C.patrimonio || [])[m - 1] || 0;
      const marco = [1e3, 5e3, 1e4, 25e3, 5e4, 1e5, 15e4, 2e5, 25e4, 3e5, 4e5, 5e5, 75e4, 1e6, 15e5, 2e6, 3e6, 5e6, 1e7].filter((x) => pb < x && pa >= x).pop();
      if (marco && pb > 0) push(`patr:${h.ano}:${marco}`, 'conquista', 'positivo', 'n_patr_marco', { valor: marco }, nav('Ver patrimônio', 'inv')); }
    { const s = (o.objetivos || []).filter((x) => x.progresso >= 0.25).sort((a, b) => b.progresso - a.progresso)[0]; // o sonho mais perto, uma vez por marco
      if (s) { const q = s.progresso >= 1 ? 100 : s.progresso >= 0.75 ? 75 : s.progresso >= 0.5 ? 50 : 25;
        push(`sonho:${s.id}:${q}`, 'conquista', 'positivo', q === 100 ? 'n_sonho_ok' : 'n_sonho_marco', { sonho: s.nome, pct: s.progresso, falta: +s.falta || 0, f: s.progresso }, { rotulo: 'Ver o sonho', acao: 'objetivos' }); } }

    // 4) Oportunidades da carteira (rebalanceamento: só compra, nunca vende)
    const K = rec.carteira ? o.carteira : null;
    if (K && K.itens && K.itens.length) {
      if (!(K.somaAlvo > 0)) push(`cart:semalvo:${per}`, 'oportunidade', 'info', 'n_cart_sem_alvo', {}, nav('Definir alvos', 'cart'));
      else {
        if (Math.abs(K.somaAlvo - 100) > 0.05) push(`cart:alvo:${per}`, 'oportunidade', 'alerta', 'n_cart_alvo', { soma: K.somaAlvo }, nav('Ajustar alvos', 'cart'));
        const temValor = K.itens.some((i) => i.pctAtual > 0);
        if (temValor) {
          const dv = K.itens.map((i) => Object.assign({}, i, { d: (+i.pctAtual || 0) - (+i.pctAlvo || 0) }));
          const abaixo = dv.filter((i) => i.pctAlvo > 0 && i.d <= -3).sort((a, b) => a.d - b.d);
          const acima = dv.filter((i) => i.d >= 5).sort((a, b) => b.d - a.d);
          const slug = (t) => norm(t).replace(/[^a-z0-9]+/g, '-');
          if (abaixo[0]) { const a = abaixo[0]; push(`cart:abaixo:${per}:${slug(a.nome)}`, 'oportunidade', 'oportunidade', a.sug > 0 ? 'n_cart_abaixo_sug' : 'n_cart_abaixo', { ativo: a.nome, pp: -a.d, valor: +a.sug || 0, aporte: +K.aporte || 0, outros: abaixo.length - 1 }, nav('Ver onde investir', 'cart')); }
          if (acima[0]) { const a = acima[0]; push(`cart:acima:${per}:${slug(a.nome)}`, 'oportunidade', 'info', 'n_cart_acima', { ativo: a.nome, pp: a.d }, nav('Ver carteira', 'cart')); }
        }
      }
    }
    return out.map((n, i) => [n, i]).sort((a, b) => (NIVEL_PESO[b[0].nivel] - NIVEL_PESO[a[0].nivel]) || a[1] - b[1]).map((x) => x[0]);
  }

  /* ---------- Análise da carteira contra o alvo (aba Carteira) ----------
     itens: [{ nome, classe, tipo, alvo (peso), valor (posição atual), preco? }]; aporte: valor do mês.
     O aporte segue rebalance (só compra, nunca vende). Percentuais em pontos (0 a 100). */
  // de quando é uma cotação, no calendário de Brasília: { hoje, dia: '23/12' }
  function diaCotacao(ms, agora) { const d = (x) => new Date(x - 3 * 3600e3).toISOString().slice(0, 10), a = d(ms); return { hoje: a === d(agora), dia: `${a.slice(8)}/${a.slice(5, 7)}` }; }
  function analiseCarteira(o) {
    const base = (o.itens || []).map((i) => Object.assign({}, i, { w: Math.max(0, +i.alvo || 0), v: Math.max(0, +i.valor || 0) }));
    const aporte = Math.max(0, +o.aporte || 0); const W = sum(base.map((i) => i.w)); const total = sum(base.map((i) => i.v)); const T = total + aporte;
    const rb = rebalance(base.map((i) => ({ w: i.w, v: i.v })), aporte);
    const itens = base.map((i, n) => {
      const pctAtual = total > 0 ? (i.v / total) * 100 : 0; const pctAlvo = W > 0 ? (i.w / W) * 100 : 0; const sug = rb.alloc[n] || 0;
      const pctDepois = T > 0 ? ((i.v + sug) / T) * 100 : 0; const valorAlvo = W > 0 ? (T * i.w) / W : 0;
      return Object.assign(i, { pctAtual, pctAlvo, desvio: pctAtual - pctAlvo, sug, pctDepois, desvioDepois: pctDepois - pctAlvo,
        falta: r2(Math.max(0, valorAlvo - i.v - sug)), cotas: +i.preco > 0 && sug > 0 ? Math.floor(sug / +i.preco + 1e-9) : null });
    });
    const classes = [];
    itens.forEach((i) => { let g = classes.find((c) => c.classe === i.classe && c.tipo === i.tipo); if (!g) { g = { classe: i.classe, tipo: i.tipo, atual: 0, alvo: 0, depois: 0, valor: 0, sug: 0 }; classes.push(g); }
      g.atual += i.pctAtual; g.alvo += i.pctAlvo; g.depois += i.pctDepois; g.valor += i.v; g.sug += i.sug; });
    const comAlvo = W > 0 && total > 0;
    const aderencia = comAlvo ? Math.max(0, 1 - itens.reduce((s, i) => s + Math.abs(i.desvio), 0) / 200) : null;
    const aderenciaDepois = W > 0 && T > 0 ? Math.max(0, 1 - itens.reduce((s, i) => s + Math.abs(i.desvioDepois), 0) / 200) : null;
    // em quantos aportes iguais a este a carteira fica com todos os ativos a menos de 1 p.p. do alvo, sem vender
    let mesesEquilibrio = null;
    if (W > 0 && comAlvo && Math.max(...itens.map((i) => Math.abs(i.desvio))) < 1) mesesEquilibrio = 0;
    else if (W > 0 && aporte > 0) {
      let v = base.map((i) => i.v);
      for (let m = 1; m <= 120; m++) {
        const r = rebalance(base.map((i, k) => ({ w: i.w, v: v[k] })), aporte); v = v.map((x, k) => x + r.alloc[k]); const tt = sum(v);
        if (Math.max(...base.map((i, k) => Math.abs((v[k] / tt) * 100 - (i.w / W) * 100))) < 1) { mesesEquilibrio = m; break; }
      }
    }
    return {
      itens, classes: classes.map((c) => Object.assign(c, { valor: r2(c.valor), sug: r2(c.sug) })), total: r2(total), aporte, somaAlvo: W,
      aderencia, aderenciaDepois, foraDoAlvo: comAlvo ? itens.filter((i) => Math.abs(i.desvio) >= 3).length : 0, mesesEquilibrio,
      maisLonge: comAlvo ? itens.filter((i) => Math.abs(i.desvio) >= 0.5).sort((a, b) => Math.abs(b.desvio) - Math.abs(a.desvio)).slice(0, 5) : [],
    };
  }

  /* ---------- Análise dos gastos de um período (um mês ou o ano) ----------
     entradas: [{ m, dia, valor, cat, area, nome, tipo: 'real'|'prev', origem }] de todo o ano (reais têm dia; previstos e parcelas, dia 0).
     mes: 0..11, ou -1 para o ano. meses: meses decorridos. hoje: { mes, dia } quando o período inclui o mês corrente.
     parcelados: [{ nome, cat, parcel }] (inclusive os herdados de anos anteriores). */
  const ehFixa = (cats, id) => { const c = (cats || []).find((x) => x.id === id); return !!c && (c.id === 'fixa' || norm(c.nome).includes('fixa')); };
  const RUIDO_ESTAB = /\b(compra|compras|cartao|credito|debito|pix|pagamento|pagto|pag|transferencia|transf|ted|doc|parcela|parc|no|em|de|ltda|me|sa|br)\b/g;
  function nomeEstab(s) {
    const t = norm(s).replace(/\d+\s*\/\s*\d+/g, ' ').replace(/[^a-z\s]/g, ' ').replace(RUIDO_ESTAB, ' ').replace(/\s+/g, ' ').trim();
    return t.split(' ').filter((w) => w.length > 1).slice(0, 3).join(' ');
  }
  function analiseGastos(o) {
    const ano = +o.ano || new Date().getFullYear(); const mes = o.mes == null ? -1 : +o.mes; const meses = Math.max(0, Math.min(12, o.meses == null ? 12 : +o.meses));
    const de = mes < 0 ? Math.max(0, Math.min(11, +o.de || 0)) : 0; const fim = mes < 0 && o.ate != null ? Math.max(de, Math.min(11, +o.ate)) : 11; // visão do ano: só os meses do período
    const cats = o.catsDesp || []; const orc = o.orcamento || z();
    const ents = (o.entradas || []).filter((e) => Math.abs(+e.valor || 0) >= 0.005 && e.m >= 0 && e.m < 12);
    const per = mes < 0 ? ents.filter((e) => e.m >= de && e.m <= fim) : ents.filter((e) => e.m === mes);
    const somar = (arr) => r2(arr.reduce((s, e) => s + (+e.valor || 0), 0));
    const nomeCat = (id) => (cats.find((c) => c.id === id) || {}).nome || 'Sem categoria';
    const hojeNoPer = !!(o.hoje && (mes < 0 || o.hoje.mes === mes));
    // série do ano: total, fixos e variáveis por mês
    const porMes = z(); const fixos = z(); const variaveis = z();
    ents.forEach((e) => { const v = +e.valor || 0; porMes[e.m] += v; (ehFixa(cats, e.cat) ? fixos : variaveis)[e.m] += v; });
    const total = somar(per); const orcP = mes < 0 ? sum(orc.slice(de, fim + 1)) : (+orc[mes] || 0);
    const fixoP = r2(per.filter((e) => ehFixa(cats, e.cat)).reduce((s, e) => s + (+e.valor || 0), 0));
    const nReais = per.filter((e) => e.tipo === 'real').length;
    // comparação: o mês contra a média dos até 3 meses anteriores com gasto; o ano contra nada
    const anteriores = []; if (mes >= 0) for (let k = mes - 1; k >= 0 && anteriores.length < 3; k--) if (porMes[k] > 0.005) anteriores.push(k);
    const base = anteriores.length ? r2(anteriores.reduce((s, k) => s + porMes[k], 0) / anteriores.length) : null;
    const delta = base > 0 ? total / base - 1 : null;
    const mesesConta = mes < 0 ? Math.max(1, (meses || 12) - de) : 1;
    // ritmo do mês: gasto acumulado dia a dia, projeção e quanto ainda cabe por dia
    let ritmo = null;
    if (mes >= 0) {
      const dias = new Date(ano, mes + 1, 0).getDate(); const acum = new Array(dias).fill(0);
      per.forEach((e) => { const d = e.dia >= 1 ? Math.min(dias, e.dia) : 1; acum[d - 1] += +e.valor || 0; });
      for (let i = 1; i < dias; i++) acum[i] += acum[i - 1];
      const diaAtual = hojeNoPer ? Math.min(dias, Math.max(1, +o.hoje.dia || 1)) : null;
      let projecao = null; let porDia = null; let cabeDia = null;
      if (diaAtual) {
        const prev = somar(per.filter((e) => e.tipo !== 'real')); const reais = total - prev; porDia = reais / diaAtual;
        projecao = r2(prev + porDia * dias); if (orcP > 0) cabeDia = r2(Math.max(0, orcP - total) / Math.max(1, dias - diaAtual + 1));
      }
      ritmo = { dias, acum: acum.map(r2), diaAtual, porDia: porDia == null ? null : r2(porDia), projecao, cabeDia, mediaDia: r2(total / (diaAtual || dias)) };
    }
    // onde foi: categorias e áreas
    const agrupar = (lista, chave, nome) => {
      const mp = new Map(); lista.forEach((e) => { const k = chave(e); const g = mp.get(k) || { k, nome: nome(e), total: 0, qtd: 0 }; g.total += +e.valor || 0; g.qtd++; mp.set(k, g); });
      return [...mp.values()].map((g) => Object.assign(g, { total: r2(g.total), pct: total > 0 ? g.total / total : 0 })).filter((g) => g.total > 0.004).sort((a, b) => b.total - a.total);
    };
    const porCat = agrupar(per, (e) => e.cat, (e) => nomeCat(e.cat));
    const chaveArea = (e) => e.cat + '|' + (e.area || 'Outros');
    const mediaArea = new Map(); ents.filter((e) => anteriores.includes(e.m)).forEach((e) => { const k = chaveArea(e); mediaArea.set(k, (mediaArea.get(k) || 0) + (+e.valor || 0) / anteriores.length); });
    const porArea = agrupar(per, chaveArea, (e) => e.area || 'Outros').map((a) => Object.assign(a, { catNome: nomeCat(a.k.split('|')[0]), media: anteriores.length ? r2(mediaArea.get(a.k) || 0) : null }));
    // o que mudou contra a média (no mês corrente, ainda incompleto, só as altas fazem sentido)
    let mudou = [];
    if (anteriores.length) {
      const chaves = new Set([...mediaArea.keys(), ...porArea.map((a) => a.k)]);
      mudou = [...chaves].map((k) => { const agora = (porArea.find((a) => a.k === k) || {}).total || 0; const media = r2(mediaArea.get(k) || 0); const [c, ...ar] = k.split('|');
        return { k, nome: ar.join('|'), catNome: nomeCat(c), agora: r2(agora), media, dif: r2(agora - media), pct: media > 0 ? agora / media - 1 : null }; })
        .filter((x) => Math.abs(x.dif) >= 50 && (x.pct == null || Math.abs(x.pct) >= 0.2) && (!hojeNoPer || x.dif > 0))
        .sort((a, b) => Math.abs(b.dif) - Math.abs(a.dif)).slice(0, 6);
    }
    // maiores gastos do período
    const vistos = new Set(); // o mesmo gasto previsto (aluguel, escola) entra uma vez só, senão ocupa a lista mês a mês
    const top = per.filter((e) => +e.valor > 0).slice().sort((a, b) => b.valor - a.valor).filter((e) => { if (e.tipo !== 'prev') return true; const k = e.id || e.nome; if (vistos.has(k)) return false; vistos.add(k); return true; }).slice(0, 6);
    // onde mais compra: lançamentos reais agrupados pelo estabelecimento
    const reaisPer = per.filter((e) => e.tipo === 'real' && +e.valor > 0);
    const estab = agrupar(reaisPer.filter((e) => nomeEstab(e.nome)), (e) => nomeEstab(e.nome), (e) => e.nome).map((g) => Object.assign(g, { media: r2(g.total / g.qtd) })).slice(0, 8);
    // dia da semana (0 = domingo)
    const semana = [0, 0, 0, 0, 0, 0, 0]; const semanaQtd = [0, 0, 0, 0, 0, 0, 0];
    reaisPer.forEach((e) => { if (!(e.dia >= 1)) return; const w = new Date(ano, e.m, e.dia).getDay(); semana[w] += +e.valor; semanaQtd[w]++; });
    // recorrentes: o mesmo estabelecimento em vários meses, com valor parecido (assinaturas, contas)
    const limite = mes >= 0 ? mes : Math.max(0, meses - 1);
    const porEstab = new Map(); ents.filter((e) => e.tipo === 'real' && +e.valor > 0 && e.m <= limite).forEach((e) => { const k = nomeEstab(e.nome); if (!k) return; const g = porEstab.get(k) || { k, nome: e.nome, porMes: new Map() }; g.porMes.set(e.m, (g.porMes.get(e.m) || 0) + (+e.valor)); g.nome = e.nome; porEstab.set(k, g); });
    const minMeses = limite + 1 >= 4 ? 3 : 2;
    const recorrentes = [...porEstab.values()].map((g) => {
      const v = [...g.porMes.values()]; const media = v.reduce((s, x) => s + x, 0) / v.length; const dp = Math.sqrt(v.reduce((s, x) => s + (x - media) ** 2, 0) / v.length);
      const ult = Math.max(...g.porMes.keys());
      return { nome: g.nome, meses: v.length, media: r2(media), cv: media > 0 ? dp / media : 1, ultimoMes: ult, ultimo: r2(g.porMes.get(ult)) };
    }).filter((r) => r.meses >= minMeses && r.cv <= 0.25).sort((a, b) => b.media - a.media);
    // parcelamentos em andamento no mês de referência
    const ref = mes >= 0 ? mes : o.hoje ? o.hoje.mes : 11;
    const parcelas = (o.parcelados || []).filter((it) => it && it.parcel).map((it) => {
      const p = it.parcel; const i = parcelaIndice(p, ano, ref); if (!i) return null; const partes = distribuir(+p.total || 0, Math.max(1, p.n | 0)); const fim = parcelaFim(p);
      return { nome: it.nome, cat: it.cat, i, n: p.n, valor: partes[i - 1], restante: r2(partes.slice(i).reduce((s, x) => s + x, 0)), fim };
    }).filter(Boolean).sort((a, b) => b.valor - a.valor);
    return {
      mes, total, orcamento: r2(orcP), uso: orcP > 0 ? total / orcP : null, restante: orcP > 0 ? r2(orcP - total) : null,
      nReais, nPrev: per.length - nReais, fixos: fixoP, pctFixos: total > 0 ? fixoP / total : null, mediaMes: r2((mes < 0 ? somar(per.filter((e) => e.m < de + mesesConta)) : total) / mesesConta),
      base, baseMeses: anteriores.length, delta, ritmo, porMes: porMes.map(r2), fixosMes: fixos.map(r2), variaveisMes: variaveis.map(r2),
      porCat, porArea, mudou, top, estab, semana: semana.map(r2), semanaQtd, recorrentes, recorrentesMes: r2(recorrentes.reduce((s, r) => s + r.media, 0)),
      parcelas, parcelasMes: r2(parcelas.reduce((s, x) => s + x.valor, 0)), parcelasRestante: r2(parcelas.reduce((s, x) => s + x.restante, 0)),
    };
  }

  /* ---------- Cobranças que se repetem e as que a pessoa marcou para cancelar ----------
     O app não cancela nada: a marca só mostra quanto deixa de sair quando ela cancelar. Nenhum lançamento nem conta do mês muda.
     lancamentos: de todos os anos; hoje: { ano, mes }; marcas: { chave (nomeEstab): 'AAAA-MM' em que foi marcada }; frente: meses à frente no gráfico.
     Olha 12 meses até hoje (atravessa a virada do ano) e reaproveita os recorrentes de analiseGastos, só com uma cobrança por mês e ainda viva (este mês ou o passado). */
  const NAO_SE_CORTA = /aluguel|condomin|energia|\bluz\b|\bagua\b|\bgas\b|financiam|consorcio|imposto|iptu|ipva|moradia|educa|escola|faculdade|saude|seguro/;
  function cobrancas(o) {
    const h = +o.hoje.ano * 12 + +o.hoje.mes; const marcas = o.marcas || {}; const ents = []; const g = {};
    (o.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); const v = +l.valor || 0; if (!d || !(v > 0)) return; const m = d.ano * 12 + d.mes - h + 11; if (m < 0 || m > 11) return;
      const nome = l.desc || l.nome || ''; const k = nomeEstab(nome); if (!k) return; ents.push({ m, dia: d.dia, valor: v, nome, tipo: 'real' });
      const x = g[k] || (g[k] = { qtd: 0, porMes: new Array(12).fill(0), ultima: '' }); x.qtd++; x.porMes[m] = r2(x.porMes[m] + v); if (l.data >= x.ultima) { x.ultima = l.data; x.nome = nome; x.area = l.area || ''; x.inst = l.inst || ''; } });
    const vivas = analiseGastos({ ano: o.hoje.ano, mes: -1, meses: 12, entradas: ents }).recorrentes.filter((r) => r.ultimoMes >= 10).map((r) => nomeEstab(r.nome)).filter((k) => g[k].qtd <= g[k].porMes.filter((v) => v > 0).length + 1);
    const itens = [...new Set(vivas.concat(Object.keys(marcas).filter((k) => g[k])))].map((k) => { const x = g[k]; const ms = x.porMes.map((v, i) => (v > 0 ? i : -1)).filter((i) => i >= 0); const ult = ms[ms.length - 1];
      const em = /^\d{4}-\d{2}$/.test(marcas[k] || '') ? +marcas[k].slice(0, 4) * 12 + +marcas[k].slice(5) - 1 - h + 11 : null;
      const volta = em != null && ult > em ? { mes: (h - 11 + ult) % 12, valor: x.porMes[ult] } : null; // cobrou num mês depois da marca: não foi cancelada
      return { chave: k, nome: x.nome, area: x.area, inst: x.inst, valor: x.porMes[ult], meses: ms.length, pago: r2(sum(x.porMes)), ultimoMes: (h - 11 + ult) % 12, marcada: em != null, em, volta,
        parou: em != null && !volta && 11 - em >= 2, porMes: x.porMes, essencial: NAO_SE_CORTA.test(norm(x.area + ' ' + x.nome)) }; }) // parou: passou um mês inteiro sem cobrar
      .sort((a, b) => a.essencial - b.essencial || b.valor - a.valor || (a.chave < b.chave ? -1 : 1));
    const soma = (f) => r2(itens.filter(f).reduce((s, x) => s + x.valor, 0)); const fica = soma((x) => !x.marcada); const sai = soma((x) => x.marcada);
    const meses = Array.from({ length: 12 + (o.frente == null ? 3 : +o.frente) }, (_, i) => { const a = h - 11 + i; const c = { ano: Math.floor(a / 12), mes: a % 12, frente: i > 11, fica, sai, volta: 0 }; if (c.frente) return c;
      c.fica = c.sai = 0; itens.forEach((x) => { const k = !x.marcada ? 'fica' : i > x.em ? 'volta' : 'sai'; c[k] = r2(c[k] + x.porMes[i]); }); return c; });
    return { itens, fica, sai, total: r2(fica + sai), ano: r2(sai * 12), marcadas: itens.filter((x) => x.marcada).length, voltaram: itens.filter((x) => x.volta), meses };
  }

  // quando o Cifrão puxa esse assunto sozinho: 'volta' se uma marcada cobrou de novo (uma vez por mês), 'rever' a cada 3 meses; ignorado, tenta em até 3 dias diferentes
  function horaDeRever(d, visto, hoje) { // visto: { em, volta: 'AAAA-MM', dia, n }; hoje: 'AAAA-MM-DD'
    const v = visto || {}; const mes = hoje.slice(0, 7); if (v.dia === hoje) return null; if (d.voltaram.length && v.volta !== mes) return 'volta';
    const n = (s) => +s.slice(0, 4) * 12 + +s.slice(5, 7); if (d.itens.filter((x) => !x.marcada && !x.essencial).length < 2 || (v.n || 0) >= 3 && v.dia && n(mes) - n(v.dia) < 3) return null;
    return !v.em || n(mes) - n(v.em) >= 3 ? 'rever' : null;
  }

  /* ---------- Assistente (local, sem modelo de linguagem) ----------
     iaIntencao(texto): reconhece a pergunta por palavras-chave (sem acento nem maiúscula; a frase mais longa que casar vence).
     iaResponder(id, d): monta a resposta com as análises que já existem. d = { C, mes, dia, disp (disponivelAporte), areas ({ área: gasto do mês }),
     cart (analiseCarteira), obj (analiseObjetivos), avisos (quantos não lidos), recursos, perfil (nome do perfil de investidor), texto (a pergunta) }.
     Devolve { id, chave, vars, cta, sug }; valores em reais vão como número e a interface formata (olho oculto) e aplica a voz.
     Compras e investimentos citados na pergunta (com valor, parcelas ou produto) são comparados com o orçamento, a sobra e o disponível do mês.
     Nunca recomenda ativo nem promete rentabilidade: produto citado recebe só a explicação e o encaminhamento ao assessor. */
  const IA_INTENCOES = {
    simular: ['simular', 'simulador', 'simulacao', 'juros compostos', 'quanto junto', 'quanto vou juntar', 'quanto consigo juntar', 'quanto da para juntar', 'quanto da pra juntar', 'quanto eu junto'],
    recomendar: ['vale a pena', 'vale mais a pena', 'compensa', 'devo vender', 'qual acao', 'quais acoes', 'que acao', 'qual fundo', 'qual fii', 'melhor investimento', 'melhor acao', 'qual o melhor', 'qual a melhor',
      'vai subir', 'vai cair', 'vai valorizar', 'rentabilidade', 'quanto rende', 'qual rende mais', 'rende mais', 'me recomenda', 'me indica', 'indica um', 'dica de acao', 'onde investir meu dinheiro', 'onde aplicar', 'o que comprar na bolsa', 'e seguro', 'garantido', 'devo investir em'],
    investir: ['vou investir', 'quero investir', 'pensando em investir', 'comecar a investir', 'comecar investir', 'investir em', 'aplicar em', 'colocar dinheiro em', 'por dinheiro em', 'investimento em',
      'como investir', 'primeiro investimento', 'sou iniciante', 'nunca investi', 'onde guardar meu dinheiro', 'quero aplicar', 'vou aplicar'],
    produto: ['o que e', 'o que sao', 'como funciona o', 'como funciona a', 'como funcionam', 'me explica', 'explica', 'diferenca entre', 'qual a diferenca'],
    compra: ['quero comprar', 'vou comprar', 'posso comprar', 'consigo comprar', 'da para comprar', 'devo comprar', 'pensando em comprar', 'comprar um', 'comprar uma', 'comprar o', 'comprar a', 'comprei', 'comprar',
      'financiar', 'financiamento', 'parcelar', 'parcelado', 'em quantas vezes', 'a vista ou parcelado', 'cabe no bolso', 'trocar de carro', 'trocar o celular', 'gastar com', 'vale comprar', 'black friday'],
    divida: ['divida', 'devendo', 'devo dinheiro', 'emprestimo', 'rotativo', 'cheque especial', 'nome sujo', 'negativad', 'atrasad', 'juros do cartao', 'quitar', 'renegociar', 'serasa'],
    imposto: ['imposto', 'ir', 'irpf', 'declaracao', 'leao', 'come cotas', 'tributa'],
    previsao: ['vou fechar', 'fechar o mes', 'fechar no azul', 'projecao', 'previsao', 'no ritmo', 'vai sobrar', 'vai faltar', 'chegar no fim do mes', 'fim do mes'],
    mes_passado: ['mes passado', 'ultimo mes', 'mes anterior', 'como foi o mes'],
    ano: ['no ano', 'este ano', 'esse ano', 'neste ano', 'nesse ano', 'ano todo', 'acumulado do ano', 'ate agora no ano'],
    fixos: ['gastos fixos', 'gasto fixo', 'contas fixas', 'fixo', 'fixos', 'assinatura', 'recorrente', 'mensalidade'],
    guardar: ['quanto devo guardar', 'quanto guardar', 'quanto poupar', 'quanto devo poupar', 'quanto economizar', 'porcentagem da renda', '50 30 20', 'regra 50'],
    perfil: ['meu perfil', 'perfil de investidor', 'perfil investidor', 'suitability', 'conservador', 'moderado', 'arrojado', 'agressivo', 'tolerancia a risco'],
    importar: ['importar', 'importo', 'extrato', 'ofx', 'csv', 'planilha', 'lancar gasto', 'registrar gasto', 'como lanco', 'cadastrar'],
    renda_extra: ['renda extra', 'ganhar mais', 'aumentar a renda', 'aumentar minha renda', 'trabalho extra', 'freela'],
    reserva: ['reserva', 'emergencia', 'colchao', 'imprevisto', 'fundo de emergencia', 'seguranca financeira', 'dinheiro guardado'],
    carteira: ['carteira', 'rebalance', 'alvo', 'onde aportar', 'onde investir', 'qual ativo', 'desequilibr', 'equilibr', 'diversific', 'composicao', 'meus ativos', 'proximo aporte', 'onde colocar o aporte', 'distribui'],
    meta: ['meta de aporte', 'meta do mes', 'bati a meta', 'minha meta', 'meta mensal', 'meta de investimento', 'cheguei na meta', 'atingi a meta'],
    aporte: ['aportar', 'aporte', 'aportei', 'quanto posso investir', 'quanto investir', 'posso investir', 'quanto sobra para investir', 'disponivel', 'investir', 'investi', 'aplicar', 'guardar'],
    proventos: ['provento', 'dividendo', 'rendimento', 'jcp', 'juros sobre', 'renda passiva', 'pagaram', 'yield', 'renda dos investimentos', 'renderam'],
    patrimonio: ['patrimonio', 'quanto tenho', 'quanto ja tenho', 'quanto acumulei', 'meu total', 'investido', 'meu dinheiro investido', 'saldo investido', 'riqueza'],
    objetivos: ['objetivo', 'sonho', 'aposentadoria', 'aposentar', 'quando vou', 'quando consigo', 'quando chego', 'viagem', 'casa propria', 'carro novo', 'meta de vida', 'casamento', 'intercambio', 'faculdade', 'quanto falta'],
    posso_gastar: ['posso gastar hoje', 'quanto posso gastar hoje', 'gastar hoje', 'livre hoje', 'quanto posso gastar por dia', 'gastar por dia'],
    orcamento: ['orcamento', 'quanto posso gastar', 'quanto ainda posso', 'posso gastar', 'quanto resta', 'quanto sobra para gastar', 'gastar ate', 'por dia', 'limite', 'estourei', 'estourar', 'cabe no mes'],
    gastos: ['gasto', 'gastei', 'gastando', 'despesa', 'onde mais gasto', 'maior gasto', 'para onde vai', 'conta', 'compras', 'cartao', 'categoria', 'restaurante', 'mercado', 'delivery', 'ifood', 'uber', 'lazer'],
    renda: ['renda', 'salario', 'entrada', 'ganhei', 'recebi', 'entrou', 'receita', 'quanto ganho'],
    sobra: ['sobra', 'sobrou', 'sobrando', 'quanto sobra', 'poupanca', 'poupei', 'economizei', 'no azul', 'no vermelho', 'saldo', 'resultado do mes'],
    dicas: ['dica', 'sugest', 'economizar', 'o que fazer', 'o que devo fazer', 'o que voce sugere', 'conselho', 'melhorar', 'como melhorar', 'como posso', 'gastando muito', 'proximo passo', 'por onde comeco', 'me ajuda', 'organizar'],
    avisos: ['aviso', 'notifica', 'alerta', 'novidade', 'pendencia', 'o que tem de novo'],
    resumo: ['resumo', 'como estou', 'como vai', 'como andam', 'situacao', 'visao geral', 'panorama', 'balanco', 'meu mes', 'minhas financas', 'estou bem', 'relatorio'],
    assessor: ['assessor', 'consultor', 'falar com', 'atendimento', 'humano', 'whatsapp', 'contato', 'reuniao', 'marcar uma conversa'],
    ajuda: ['ajuda', 'o que voce faz', 'o que voce sabe', 'como funciona', 'quem e voce', 'pode fazer', 'o que posso perguntar', 'quais perguntas', 'opcoes'],
    obrigado: ['obrigad', 'valeu', 'agradeco', 'show', 'perfeito', 'top', 'otimo', 'ajudou', 'muito bom'],
    tchau: ['tchau', 'ate mais', 'ate logo', 'falou', 'bye'],
    oi: ['oi', 'oie', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'e ai', 'eai', 'hey', 'opa', 'salve'],
  };
  // produtos citados: a resposta explica o que são e encaminha a escolha ao assessor (nunca indica qual comprar)
  const IA_PRODUTOS = { cdb: ['cdb', 'cdbs'], tesouro: ['tesouro', 'selic', 'ipca'], lci: ['lci', 'lca', 'lcis', 'lcas'], poupanca: ['poupanca'], fii: ['fii', 'fiis', 'fundo imobiliario', 'fundos imobiliarios'],
    acoes: ['acao', 'acoes', 'bolsa'], previdencia: ['previdencia', 'pgbl', 'vgbl'], cripto: ['bitcoin', 'cripto', 'ethereum'], fundos: ['fundo de investimento', 'fundos de investimento', 'multimercado'],
    exterior: ['dolar', 'exterior', 'etf', 'etfs', 'bdr', 'bdrs', 'stocks'] };
  // perguntas prontas das fichas (cada uma é reconhecida como a sua intenção, testado)
  const IA_FICHAS = { resumo: 'Como estou neste mês?', orcamento: 'Quanto ainda posso gastar?', posso_gastar: 'Quanto posso gastar hoje?', compra: 'Posso comprar algo de R$ 2.000?', investir: 'Quero começar a investir', aporte: 'Quanto posso investir?', simular: 'E se eu guardar R$ 500 por mês?',
    previsao: 'Vou fechar o mês no azul?', gastos: 'Onde mais gastei?', fixos: 'Quanto são meus gastos fixos?', renda: 'Quanto entrou?', sobra: 'Quanto sobrou?', mes_passado: 'Como foi o mês passado?', ano: 'E no ano todo?',
    meta: 'Bati a meta de aporte?', carteira: 'Onde aportar na carteira?', proventos: 'Quanto recebi de proventos?', patrimonio: 'Qual o meu patrimônio?', objetivos: 'E os meus objetivos?',
    reserva: 'Qual a reserva de emergência ideal?', guardar: 'Quanto devo guardar por mês?', produto: 'O que é CDB?', perfil: 'Qual é o meu perfil?', divida: 'Como sair das dívidas?', renda_extra: 'Como ter uma renda extra?',
    dicas: 'Alguma sugestão para mim?', importar: 'Como importo o extrato?', avisos: 'Tenho avisos?', assessor: 'Falar com o assessor', ajuda: 'O que você sabe fazer?' };
  const IA_PRECISA = { aporte: 'investimentos', meta: 'investimentos', proventos: 'investimentos', patrimonio: 'investimentos', carteira: 'carteira' };
  const iaLimpo = (texto) => ' ' + norm(texto).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
  // palavra curta (oi, cdb) e expressão de várias palavras valem inteiras; palavra longa vale como começo (gasto casa gastos)
  const iaTem = (t, k) => (k.length <= 4 || k.includes(' ') ? t.includes(' ' + k + ' ') : t.includes(' ' + k));
  function iaMelhor(lista, texto) {
    const t = iaLimpo(texto); let melhor = null; let tam = 0;
    Object.keys(lista).forEach((id) => lista[id].forEach((k) => { if (k.length > tam && iaTem(t, k)) { melhor = id; tam = k.length; } }));
    return melhor;
  }
  // "posso gastar 300 hoje?", "dá pra pagar 150 no jantar?": gasto com valor é compra (responde se cabe), não o orçamento do mês
  const IA_GASTO = /^(?!.*\bquanto\b).*(\b(posso|podemos|da (pra|para)|consigo|vale a pena|compensa|devo)\b.*\b(gastar|pagar|sair|jantar|pedir|dar|torrar)\b|\b(cabe|cabem)\b)/;
  /* "se eu guardar 500 por mês por 5 anos": o que a pergunta já diz para o simulador da conversa, { mensal, inicial, meses } (null no que ela não disse),
     ou null se não é uma suposição de guardar ou investir. Prazo e percentual saem do texto antes de ler o valor ("5 anos" não é R$ 5). */
  const IA_NUMS = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, quinze: 15, vinte: 20, trinta: 30 };
  function iaSimula(texto) {
    const t = norm(texto); const D = '(\\d+(?:,\\d+)?|' + Object.keys(IA_NUMS).join('|') + ')'; const num = (x) => IA_NUMS[x] || +String(x).replace(',', '.');
    if (!/\b(guard|invest|poup|junt|aport|aplic|coloc|separ|deposit|acumul)[a-z]*/.test(t) || iaProduto(t) || /\b(guardei|investi|poupei|juntei|aportei|apliquei|receber|proventos?|dividendos?)\b/.test(t)) return null;
    const a = new RegExp('\\b' + D + '\\s*anos?\\b').exec(t), b = new RegExp('\\b' + D + '\\s*meses\\b').exec(t);
    const meses = Math.min(360, Math.round((a ? num(a[1]) * 12 : 0) + (b ? num(b[1]) : 0))) || null;
    const s = t.replace(new RegExp('\\b' + D + '\\s*(anos?|meses|dias?)\\b', 'g'), ' ').replace(/\d+(?:,\d+)?\s*%/g, ' ');
    const pm = /(?:r\$\s*)?\d[\d.]*(?:,\d{1,2})?\s*(?:mil\b|k\b)?\s*(?:reais)?\s*(?:por|ao|a cada|cada|todo|todos os)\s+mes(?:es)?\b/.exec(s);
    const cada = /\b(por|ao|cada|todo|todos os)\s+mes(es)?\b|\bmensa/.test(s); let mensal = pm ? iaValor(pm[0]) : null; let inicial = iaValor(pm ? s.replace(pm[0], ' ') : s);
    const supoe = /\b(se eu|se a gente|e se|quanto (eu )?(vou|teria|terei|vai|fica|da|consigo|junto|acumulo))\b|\b(guard|invest|poup|junt|aport|aplic)ando\b/.test(t);
    if (!mensal && inicial && (cada || /\b(guard|poup|junt|separ)/.test(t))) { mensal = inicial; inicial = null; } // "se eu guardar 500": é por mês; "se eu investir 10 mil" é de uma vez
    return (supoe && (mensal || inicial || meses)) || pm ? { mensal, inicial, meses } : null;
  }
  /* perguntas que ganham uma resposta viva na conversa e que as palavras-chave não pegam (viva.js): dividir uma conta, cortar uma parte de uma categoria,
     quanto foi para uma categoria ou uma loja, em quanto tempo se junta um valor. areas e lojas: os nomes que a pessoa usa. Devolve { tipo, ... } ou null */
  const IA_AREA_SIN = [[/\b(comida|restaurante|ifood|delivery|lanche|mercado|supermercado|padaria)\b/, /aliment|comida|mercado/], [/\b(uber|99|gasolina|combustivel|onibus|metro|estacionamento)\b/, /transp|carro/], [/\b(aluguel|condominio|casa)\b/, /morad|casa|aluguel/],
    [/\b(farmacia|remedio|medico|academia|dentista)\b/, /saude/], [/\b(cinema|bar|festa|show|passeio|streaming)\b/, /lazer/], [/\b(luz|agua|internet|celular|energia)\b/, /conta/], [/\b(curso|escola|faculdade|livro)\b/, /educa/], [/\b(roupa|loja|shopping)\b/, /compra/]];
  function iaViva(texto, areas, lojas, comLimite) {
    const t = iaLimpo(texto), n = norm(texto); const v = iaValor(n.replace(/\d+(?:,\d+)?\s*(%|por cento)/g, ' ').replace(/\b(mais\s+)?\d{1,2}\s*(pessoas?|amigos?|gente)\b/g, ' ').replace(/\b(entre|em|por|com|para)\s+(mais\s+)?\d{1,2}\b(?!\s*(mil|k|reais|[.,]\d))/g, ' '));
    if (/\b(divid|rach|repart|rate)[a-z]*/.test(t) && !/\bdividas?\b(?!.*\b(por|entre)\s+\d)/.test(n) && v && !/\d+\s*(x|vezes|parcelas)\b/.test(n)) {
      const D = '(\\d{1,2}|' + Object.keys(IA_NUMS).join('|') + ')', num = (x) => IA_NUMS[x] || +x; const a = new RegExp('\\b(?:entre|por|para|em)\\s+' + D + '\\b(?!\\s*(?:mil|k|reais|%|por cento))').exec(n), b = new RegExp('\\bcom\\s+(?:mais\\s+)?' + D + '\\b(?!\\s*(?:%|por cento))').exec(n), c = new RegExp('\\b' + D + '\\s*(?:pessoas|amigos)\\b').exec(n);
      const q = a ? num(a[1]) : b ? num(b[1]) + 1 : c ? num(c[1]) + (/amigos/.test(c[0]) ? 1 : 0) : 2; return { tipo: 'dividir', valor: v, n: Math.max(2, Math.min(12, q)), taxa: /\b(10 ?%|dez por cento|10 por cento|gorjeta|servico)/.test(n) };
    }
    const acha = (l) => (l || []).filter((x) => x && norm(x).length > 2 && t.includes(' ' + iaLimpo(x).trim() + ' ')).sort((x, y) => y.length - x.length)[0];
    // "passei do limite de Lazer, e agora?": conta o que houve, e não manda mudar
    if (/\blimites?\b|\bso cabem?\b/.test(n) && /\b(pass(ei|ou|amos)|estour[a-z]*|ultrapass[a-z]*|acima|cabem?|ja usou|compenso|segur[oa]r?|aumentar o limite|e agora)\b/.test(n)) { const a = acha(comLimite); if (a) return { tipo: 'limite', area: a }; }
    // situações com desenho próprio (jeitos.js): o que mudou de um mês para o outro, quanto tempo o dinheiro dura, quantos dias de trabalho custa, saiu mais do que entrou
    const outroMes = /\b(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|20\d\d|ultimos)\b/.test(n);
    if (!outroMes && !/\b(carteira|patrimonio|provento|dividendo|investi)/.test(n) && (/\bmes (passado|anterior)\b/.test(n) && /\b(compar\w*|mais|menos|mudou|diferenca|melhor|pior|contra)\b/.test(n) || /\bo que mudou\b.*\bmes\b/.test(n))) return { tipo: 'comparar' };
    if (/\b(quanto tempo|quantos meses|ate quando)\b.*\b(aguent|viv[oe]|dur|sobreviv|me mant)|\b(perder|perco|perdi|perdemos|perdesse|ficar sem|ficasse sem|fico sem|parar de|largar|sair d[oe]|deixar)\s+(o |a |meu |minha )?(emprego|renda|salario|trabalho|trabalhar)\b|\b(demitid[oa]|demissao|desempregad[oa]|mandad[oa] embora)\b/.test(n)) return { tipo: 'folego' };
    if (v && /\b(dias?|horas?|quanto)\b.*\btrabalh/.test(n)) return { tipo: 'trabalho', valor: v };
    if (/\b(gastei|gasto|gastando|saiu|saindo|gastamos)\b.*\bmais (do )?que (o que )?(entr|ganh|receb)/.test(n)) return { tipo: 'deficit' };
    if (v >= 1000 && !/\b(quanto tempo|quantos (anos|meses))\b/.test(n) && /\bquanto\b.*\b(guard|junt|invest|poup|aport|separ)[a-z]*\b.*\b(para|pra)\s+(eu )?(ter|juntar|chegar|comprar|alcancar|fazer)\b/.test(n)) { const a = /(\d+)\s*anos?\b/.exec(n), b = /(\d+)\s*mes(?:es)?\b/.exec(n); return { tipo: 'prazo', valor: v, meses: Math.min(360, (a ? +a[1] * 12 : 0) + (b ? +b[1] : 0)) || null }; }
    const loja = acha(lojas), sin = IA_AREA_SIN.find(([re]) => re.test(t)); const area = acha(areas) || (sin && (areas || []).find((x) => sin[1].test(norm(x)))) || null;
    if (/\b(cort|reduz|diminu)[a-z]*\b|\b(gastar|gasto|gastando|gastasse) (menos|\d+ ?(%|por cento) menos)|\beconomiz[a-z]+\b.*\b(cort|menos)/.test(n)) { const p = /(\d{1,3})\s*(%|por cento)/.exec(n); return { tipo: 'cortar', area, pct: p ? Math.max(5, Math.min(50, Math.round(+p[1] / 5) * 5)) : 10 }; }
    if (/\bquant[oa]s?\b|\b(gastos?|despesas?) (com|em|de|do|da|no|na)\b|\bpor que\b.*\bgasto/.test(n) && /\b(gast|despesa|pag(o|uei|amos)|foi|vai|custa)/.test(n) && !/\b(posso|devo|limite|orcamento|sobr|investi|guard)/.test(n)) { if (loja && !(areas || []).includes(loja)) return { tipo: 'gasto_em', loja }; if (area) return { tipo: 'gasto_em', area }; }
    if (/\b(quando|quanto tempo|em quantos?)\b/.test(n) && /\b(junt|cheg|alcanc|acumul|guard|ter)[a-z]*\b/.test(n) && v >= 1000) return { tipo: 'juntar', valor: v };
    return null;
  }
  // quanto guardar por mês para o saldo de hoje virar `alvo` em tantos meses, com rendimento de `taxa` % ao ano (o inverso de jurosCompostos)
  function aportePara(saldo, alvo, meses, taxa) {
    const n = Math.max(1, Math.round(meses)), i = Math.pow(1 + (+taxa || 0) / 100, 1 / 12) - 1, falta = alvo - saldo * Math.pow(1 + i, n);
    return falta <= 0 ? 0 : r2(i ? (falta * i) / (Math.pow(1 + i, n) - 1) : falta / n);
  }
  // de onde o simulador da conversa parte, por pergunta: { ap (por mês), ini, meses (pedidos ou null), alvo ({ id, nome, valor, saldo }: o sonho ou a reserva) }; null = a resposta não leva simulador
  const iaSonhoDaVez = (it) => it.find((x) => x.status === 'atrasado' || x.status === 'fora') || it.find((x) => x.status !== 'concluido') || it[0];
  function simulaDe(id, d) {
    if (!['simular', 'aporte', 'investir', 'guardar', 'reserva', 'objetivos'].includes(id)) return null;
    const C = d.C, m = d.mes, D = d.disp || {}, t = iaSimula(d.texto || '') || {}, chao = (v) => Math.floor(v / 50) * 50;
    const it = ((d.obj && d.obj.itens) || []).filter((g) => +g.valor > 0 && g.status !== 'concluido'); const alvoDe = (g) => ({ id: g.id, nome: g.nome || '', valor: +g.valor, saldo: +g.saldo || 0 });
    const livre = chao(+D.disponivel || 0) || chao((C && C.metaAporteMes && +C.metaAporteMes[m]) || 0) || 500; const x = norm(d.texto || '');
    if (id === 'objetivos') { const g = it.length ? iaSonhoDaVez(it) : null; if (!g) return null; return { ap: Math.ceil(Math.max(+g.aporte || 0, +g.necessario || 0) / 50) * 50 || 500, ini: +g.saldo || 0, meses: null, alvo: alvoDe(g) }; }
    const ap = t.mensal != null ? t.mensal : t.inicial ? 0 : livre;
    if (id === 'reserva') { const n = Math.max(1, Math.min(12, d.meses || m + 1)), media = C ? sum(C.despesas.slice(0, n)) / n : 0; return media > 0 ? { ap, ini: 0, meses: null, alvo: { id: null, nome: 'Reserva', valor: r2(media * 6), saldo: 0 } } : null; }
    // o sonho citado na pergunta ou o que chega primeiro com esse valor
    const quando = (g) => { const k = mesesAteMeta(+g.saldo || 0, ap, 10, +g.valor, 1200); return k == null ? 1e9 : k; };
    const g = it.find((y) => y.nome && x.includes(norm(y.nome))) || it.slice().sort((p, q) => quando(p) - quando(q))[0];
    return { ap, ini: t.inicial || 0, meses: t.meses || null, alvo: g ? alvoDe(g) : null };
  }
  // quantos anos o gráfico mostra: o menor que cabe o prazo pedido e o sonho
  const simulaAnos = (...meses) => [5, 10, 20].find((a) => meses.every((m) => m == null || m <= a * 12)) || 30;
  const iaIntencao = (texto) => {
    if (iaSimula(texto)) return 'simular';
    const id = iaMelhor(IA_INTENCOES, texto) || 'nao_entendi';
    return ['orcamento', 'posso_gastar', 'gastos', 'sobra', 'previsao', 'recomendar', 'nao_entendi'].includes(id) && !iaProduto(texto) && IA_GASTO.test(iaLimpo(texto)) && iaValor(texto) ? 'compra' : id;
  };
  const iaProduto = (texto) => iaMelhor(IA_PRODUTOS, texto);
  // valor em reais citado na pergunta: "R$ 2.500,90", "3000", "3 mil", "2,5 mil", "10k" (anos soltos e "10x" não contam)
  function iaValor(texto) {
    const t = norm(texto).replace(/\b\d+\s*(x|vezes|parcelas?)\b/g, ' ');
    const re = /(r\$\s*)?(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?\s*(mil|k)?\b(\s*reais)?/g; let m;
    while ((m = re.exec(t))) {
      let v = +m[2].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0); if (m[4]) v *= 1000;
      const moeda = m[1] || m[4] || m[5];
      if (!(v > 0) || (!moeda && !m[3] && v >= 1990 && v <= 2100 && !m[2].includes('.'))) continue;
      return r2(v);
    }
    return null;
  }
  const iaParcelas = (texto) => { const m = /\b(\d{1,3})\s*(x|vezes|parcelas)\b/.exec(norm(texto)); return m && +m[1] >= 2 ? +m[1] : null; };
  function iaResponder(id, d) {
    const C = d.C; const m = d.mes; const rec = d.recursos || {}; const T = (C && C.T) || {}; const texto = d.texto || '';
    const r = (chave, vars, cta, sug) => ({ id, chave, vars: Object.assign({ mes: MES_LONGO[m] }, vars), cta: cta || null, sug: (sug || []).filter((s) => !IA_PRECISA[s] || rec[IA_PRECISA[s]]) });
    const nav = (rotulo, view) => ({ rotulo, acao: 'nav', view });
    const assessor = { rotulo: 'Falar com o assessor', acao: 'contact' };
    const receita = C ? +C.receita[m] || 0 : 0; const gasto = C ? +C.despesas[m] || 0 : 0; const sobra = receita - gasto;
    const livre = rec.investimentos && d.disp ? Math.max(0, +d.disp.disponivel || 0) : Math.max(0, sobra); // o que dá para investir no mês
    const prod = iaProduto(texto);
    // produto citado numa pergunta de investimento: explica, compara com o disponível e encaminha a escolha ao assessor
    if (prod && ['recomendar', 'aporte', 'investir', 'compra', 'produto', 'nao_entendi'].includes(id)) {
      const v = iaValor(texto); const sugP = ['reserva', 'perfil', 'assessor'];
      if (v && C) return r(v <= livre ? 'ia_produto_cabe' : 'ia_produto_passa', { produto: prod, valor: v, livre, falta: Math.max(0, v - livre) }, assessor, sugP);
      return r(C && livre > 0 ? 'ia_produto_disp' : 'ia_produto', { produto: prod, livre }, assessor, sugP);
    }
    if (IA_PRECISA[id] && !rec[IA_PRECISA[id]]) return r('ia_plano', {}, { rotulo: 'Conhecer os planos', acao: 'planos' }, ['resumo', 'gastos', 'dicas']);
    const vazio = !(T.receita > 0) && !(T.despesas > 0) && !(T.aplicado > 0);
    const diasMes = new Date(2001, m + 1, 0).getDate(); const faltam = Math.max(1, diasMes - (+d.dia || diasMes) + 1);
    const areas = Object.keys(d.areas || {}).map((a) => ({ area: a, valor: d.areas[a] })).filter((a) => a.valor > 0).sort((a, b) => b.valor - a.valor);
    switch (id) {
      case 'oi': return r('ia_oi', {}, null, ['resumo', 'compra', 'aporte', 'avisos']);
      case 'obrigado': return r('ia_obrigado', {}, null, ['dicas', 'objetivos']);
      case 'tchau': return r('ia_tchau', {}, null, ['resumo']);
      case 'ajuda': return r('ia_ajuda', {}, null, ['resumo', 'compra', 'investir', 'objetivos']);
      case 'assessor': return r('ia_assessor', {}, assessor, ['resumo', 'dicas']);
      case 'recomendar': return r('ia_nao_recomendo', {}, assessor, ['carteira', 'reserva', 'perfil']);
      case 'produto': return r('ia_produto_qual', {}, null, ['produto', 'investir', 'ajuda']);
      case 'divida': return r('ia_divida', {}, assessor, ['orcamento', 'gastos', 'dicas']);
      case 'imposto': return r('ia_imposto', {}, assessor, ['proventos', 'patrimonio']);
      case 'renda_extra': return r('ia_renda_extra', {}, null, ['sobra', 'guardar']);
      case 'perfil': return r(d.perfil ? 'ia_perfil' : 'ia_perfil_sem', { perfil: d.perfil || '' }, d.perfil ? assessor : null, ['investir', 'reserva']);
      case 'importar': return r('ia_importar', {}, { rotulo: 'Importar extrato', acao: 'ingest' }, ['gastos', 'orcamento']);
      case 'avisos': return r(d.avisos > 0 ? 'ia_avisos' : 'ia_avisos_zero', { n: d.avisos }, d.avisos > 0 ? { rotulo: 'Ver todos os avisos', acao: 'avisos' } : null, ['resumo', 'orcamento']);
      case 'simular': { const s = simulaDe(id, d); return r(s.ap ? 'ia_simula' : 'ia_simula_ini', { valor: s.ap || s.ini }, null, ['aporte', 'objetivos', 'reserva']); }
      case 'nao_entendi': return r('ia_nao_entendi', {}, null, ['resumo', 'compra', 'investir', 'objetivos']);
    }
    if (vazio && id !== 'objetivos' && id !== 'reserva') return r('ia_sem_dados', {}, { rotulo: 'Importar extrato', acao: 'ingest' }, ['importar', 'ajuda', 'objetivos']);
    const orc = +C.orcamento[m] || 0; const resto = orc - gasto; const sobraPos = Math.max(0, sobra);
    switch (id) {
      case 'compra': {
        const v = iaValor(texto); const n = iaParcelas(texto); const sugC = ['orcamento', 'objetivos', 'reserva']; const cta = nav('Ver gastos', 'despesas');
        if (!v) return r('ia_compra_sem_valor', { livre: orc > 0 ? Math.max(0, resto) : sobraPos }, null, sugC);
        if (n) return r(v / n <= sobraPos ? 'ia_compra_parc_ok' : 'ia_compra_parc_pesa', { valor: v, n, parcela: r2(v / n), sobra: sobraPos }, cta, sugC);
        if (receita > 0 && v > receita * 3) { const meses = sobraPos > 0 ? Math.ceil(v / sobraPos) : null;
          return r(meses && meses <= 120 ? 'ia_compra_grande' : 'ia_compra_grande_sem', { valor: v, meses }, { rotulo: 'Criar um objetivo', acao: 'objetivos' }, ['objetivos', 'guardar']); }
        // mais da metade do que resta e ainda com dias pela frente: cabe, mas os próximos dias ficam curtos
        if (orc > 0 && v <= resto) return r(v > resto / 2 && faltam > 3 ? 'ia_compra_aperta' : 'ia_compra_cabe', { valor: v, restante: r2(resto - v), porDia: r2((resto - v) / Math.max(1, faltam - 1)), dias: Math.max(1, faltam - 1) }, cta, sugC);
        if (v <= sobraPos) return orc > 0 ? r(resto > 0 ? 'ia_compra_sobra' : 'ia_compra_acabou', { valor: v, excesso: r2(v - Math.max(0, resto)), sobra: r2(sobraPos - v) }, cta, sugC) : r('ia_compra_sobra_livre', { valor: v, sobra: r2(sobraPos - v) }, cta, sugC);
        return r('ia_compra_nao', { valor: v, falta: v - sobraPos }, cta, ['objetivos', 'dicas', 'orcamento']);
      }
      case 'investir': {
        const v = iaValor(texto); const cta = rec.investimentos ? nav('Ver investimentos', 'inv') : assessor; const sugI = rec.carteira ? ['reserva', 'carteira', 'perfil'] : ['reserva', 'perfil', 'produto'];
        if (v) return r(v <= livre ? 'ia_inv_cabe' : 'ia_inv_passa', { valor: v, livre, restaria: Math.max(0, livre - v), falta: Math.max(0, v - livre) }, cta, sugI);
        return r('ia_inv_geral', { livre }, cta, sugI);
      }
      case 'previsao': {
        const reais = +(C.despReais || [])[m] || 0; const proj = r2(gasto - reais + (reais / Math.max(1, +d.dia || 1)) * diasMes); const sp = receita - proj;
        if (!(receita > 0)) return r('ia_renda_vazio', {}, nav('Registrar rendas', 'rendas'), ['gastos']);
        return r(sp >= 0 ? 'ia_prev_azul' : 'ia_prev_vermelho', { projecao: proj, sobra: Math.max(0, sp), valor: Math.max(0, -sp), porDia: orc > 0 ? Math.max(0, resto) / faltam : null }, nav('Ver gastos', 'despesas'), ['orcamento', 'dicas']);
      }
      case 'mes_passado': {
        if (m === 0) return r('ia_mes_ant_sem', {}, null, ['resumo', 'ano']);
        const k = m - 1; const rc = +C.receita[k] || 0; const g = +C.despesas[k] || 0;
        return r(rc - g >= 0 ? 'ia_mes_ant' : 'ia_mes_ant_neg', { mesAnt: MES_LONGO[k], receita: rc, gasto: g, sobra: Math.abs(rc - g), aportado: +C.aplicado[k] || 0 }, null, ['resumo', 'ano']);
      }
      case 'ano': return r('ia_ano', { receita: T.receita || 0, gasto: T.despesas || 0, sobra: Math.max(0, T.investAlocado || 0), aportado: T.aplicado || 0 }, null, ['mes_passado', 'patrimonio', 'objetivos']);
      case 'fixos': {
        const fixa = C.despCat && C.despCat.fixa ? +C.despCat.fixa[m] || 0 : 0; if (!(gasto > 0)) return r('ia_gastos_vazio', {}, { rotulo: 'Importar extrato', acao: 'ingest' }, ['renda']);
        return r('ia_fixos', { valor: fixa, pct: fixa / gasto, pctArea: receita > 0 ? fixa / receita : null }, nav('Ver gastos', 'despesas'), ['gastos', 'dicas']);
      }
      case 'guardar': return receita > 0 ? r('ia_guardar', { pct: sobra / receita, alvo: receita * 0.2, sobra: sobraPos }, null, ['reserva', 'objetivos']) : r('ia_guardar_geral', {}, null, ['renda']);
    }
    switch (id) {
      case 'resumo': return r(sobra >= 0 ? 'ia_resumo' : 'ia_resumo_neg', { receita, gasto, sobra: Math.abs(sobra), n: d.avisos || 0 }, null, ['gastos', 'aporte', 'dicas']);
      case 'posso_gastar': { // livreHoje: orçamento (ou renda menos a meta) menos o já gasto, pelos dias que faltam
        const L = livreHoje({ C, hoje: { ano: d.ano || 2001, mes: m, dia: d.dia || 1 } });
        if (!(L.restante > 0)) return r('ia_livre_zero', { valor: -L.restante }, nav('Ver gastos', 'despesas'), ['gastos', 'dicas']);
        const H = d.cabeHoje; if (H && H.resta < 0) return r('ia_livre_passou', { valor: -H.resta, amanha: H.amanha || 0 }, nav('Ver gastos', 'despesas'), ['gastos', 'previsao']); // a mesma conta do tanque do dia (hojeCabe)
        return r('ia_livre_hoje', { porDia: H ? H.resta : L.porDia, media: L.porDia, restante: L.restante, dias: L.diasRestantes }, nav('Ver gastos', 'despesas'), ['orcamento', 'previsao']);
      }
      case 'orcamento': {
        const o = +C.orcamento[m] || 0; if (!(o > 0)) return r('ia_orc_sem', { gasto }, nav('Definir orçamento', 'despesas'), ['gastos', 'dicas']);
        const resto = o - gasto; if (resto < 0) return r('ia_orc_passou', { valor: -resto, pct: gasto / o }, nav('Ver gastos', 'despesas'), ['gastos', 'dicas']);
        return r('ia_orc_ok', { pct: gasto / o, restante: resto, porDia: resto / faltam }, nav('Ver gastos', 'despesas'), ['gastos', 'sobra']);
      }
      case 'gastos': {
        if (!(gasto > 0)) return r('ia_gastos_vazio', {}, { rotulo: 'Importar extrato', acao: 'ingest' }, ['renda', 'orcamento']);
        const a = areas[0]; return r(a ? 'ia_gastos' : 'ia_gastos_sem_area', { gasto, area: a ? a.area : '', areaValor: a ? a.valor : 0, pctArea: a ? a.valor / gasto : 0 }, nav('Ver gastos', 'despesas'), ['orcamento', 'dicas']);
      }
      case 'renda': return receita > 0 ? r('ia_renda', { receita, noAno: T.receita }, nav('Ver rendas', 'rendas'), ['sobra', 'gastos']) : r('ia_renda_vazio', {}, nav('Registrar rendas', 'rendas'), ['gastos']);
      case 'sobra': {
        if (!(receita > 0)) return r('ia_renda_vazio', {}, nav('Registrar rendas', 'rendas'), ['gastos']);
        return sobra >= 0 ? r('ia_sobra', { sobra, pct: sobra / receita }, null, ['aporte', 'dicas']) : r('ia_deficit', { valor: -sobra }, nav('Ver gastos', 'despesas'), ['gastos', 'dicas']);
      }
      case 'aporte': {
        const D = d.disp || {}; const cta = nav('Ver investimentos', 'inv');
        if (D.disponivel > 0) return r('ia_disp', { valor: D.disponivel, aportado: D.aportado || 0 }, cta, rec.carteira ? ['carteira', 'meta'] : ['meta', 'objetivos']);
        if (D.excedente > 0) return r('ia_disp_acima', { valor: D.excedente, aportado: D.aportado }, cta, ['gastos', 'meta']);
        return r(D.aportado > 0 ? 'ia_disp_tudo' : 'ia_disp_zero', { aportado: D.aportado || 0 }, cta, ['sobra', 'dicas']);
      }
      case 'meta': {
        const meta = +C.metaAporteMes[m] || 0; const ap = +C.aplicado[m] || 0;
        if (!(meta > 0)) return r('ia_meta_sem', { aportado: ap }, nav('Definir a meta', 'inv'), ['aporte']);
        return ap >= meta ? r('ia_meta_batida', { aportado: ap, meta }, null, ['objetivos', 'carteira']) : r('ia_meta_falta', { aportado: ap, meta, falta: meta - ap, pct: ap / meta }, nav('Registrar aporte', 'inv'), ['aporte', 'sobra']);
      }
      case 'carteira': {
        const K = d.cart; const cta = nav('Abrir a carteira', 'cart');
        if (!K || !(K.itens || []).length) return r('ia_cart_vazia', {}, nav('Cadastrar ativos', 'inv'), ['aporte']);
        if (!(K.somaAlvo > 0)) return r('ia_cart_sem_alvo', {}, cta, ['aporte']);
        const sug = K.itens.filter((i) => i.sug > 0.5).sort((a, b) => b.sug - a.sug)[0];
        const longe = K.itens.slice().sort((a, b) => a.desvio - b.desvio)[0];
        if (sug) return r('ia_cart_sug', { ativo: sug.nome, valor: sug.sug, aporte: K.aporte, pp: Math.abs(sug.desvio) }, cta, ['aporte', 'reserva']);
        if (longe && longe.desvio < -1) return r('ia_cart_desvio', { ativo: longe.nome, pp: Math.abs(longe.desvio) }, cta, ['aporte']);
        return r('ia_cart_ok', { pct: K.aderencia == null ? 1 : K.aderencia }, cta, ['proventos', 'objetivos']);
      }
      case 'proventos': {
        if (!(T.faturamento > 0)) return r('ia_prov_vazio', {}, nav('Ver proventos', 'pro'), ['carteira']);
        return r('ia_prov', { valor: +C.faturamento[m] || 0, noAno: T.faturamento }, nav('Ver proventos', 'pro'), ['patrimonio', 'carteira']);
      }
      case 'patrimonio': {
        const p = +C.patrimonio[m] || 0; if (!(p > 0)) return r('ia_patr_vazio', {}, nav('Registrar aportes', 'inv'), ['aporte']);
        return r('ia_patr', { valor: p, aportado: T.aplicado || 0 }, null, ['objetivos', 'proventos']);
      }
      case 'reserva': {
        const n = Math.max(1, Math.min(12, d.meses || m + 1)); const media = C ? sum(C.despesas.slice(0, n)) / n : 0;
        if (!(media > 0)) return r('ia_reserva_geral', {}, null, ['gastos', 'objetivos']);
        return r('ia_reserva', { media, alvo: media * 6, ate: media * 12 }, null, ['aporte', 'objetivos']);
      }
      case 'objetivos': {
        const it = (d.obj && d.obj.itens) || []; const cta = { rotulo: 'Meus objetivos', acao: 'objetivos' };
        if (!it.length) return r('ia_obj_vazio', {}, cta, ['aporte', 'reserva']);
        const g = iaSonhoDaVez(it);
        const v = { nome: g.nome || 'Seu objetivo', pct: g.progresso || 0, falta: g.falta || 0, extra: g.extra || 0, n: it.length, quando: g.previsto ? MES_LONGO[g.previsto.mes] + ' de ' + g.previsto.ano : '' };
        const ch = g.status === 'concluido' ? 'ia_obj_ok' : g.status === 'no-prazo' ? 'ia_obj_prazo' : g.status === 'atrasado' && g.extra > 0 ? 'ia_obj_atraso' : v.quando ? 'ia_obj_quando' : 'ia_obj_geral';
        return r(ch, v, cta, ['aporte', 'reserva']);
      }
      case 'dicas': {
        const o = +C.orcamento[m] || 0;
        if (o > 0 && gasto > o) return r('ia_dica_orc', { valor: gasto - o }, nav('Ver gastos', 'despesas'), ['gastos', 'orcamento']);
        if (receita > 0 && sobra < 0) return r('ia_dica_deficit', { valor: -sobra }, nav('Ver gastos', 'despesas'), ['gastos']);
        if (rec.investimentos && d.disp && d.disp.disponivel > 0) return r('ia_dica_aporte', { valor: d.disp.disponivel }, nav('Ver investimentos', 'inv'), ['carteira', 'objetivos']);
        if (areas[0] && gasto > 0 && areas[0].valor / gasto >= 0.3) return r('ia_dica_area', { area: areas[0].area, pct: areas[0].valor / gasto }, nav('Ver gastos', 'despesas'), ['gastos', 'orcamento']);
        if (!(o > 0)) return r('ia_dica_orc_sem', {}, nav('Definir orçamento', 'despesas'), ['orcamento']);
        return r('ia_dica_geral', {}, null, ['reserva', 'objetivos']);
      }
    }
    return r('ia_nao_entendi', {}, null, ['resumo', 'aporte', 'gastos', 'objetivos']);
  }

  /* ---------- funcionalidades novas do SaaS reinventado (hoje = { ano, mes 0-11, dia }) ---------- */
  const diasNoMes = (ano, mes) => new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();
  // previsão da sobra no fim do mês (gastos do dia no ritmo de hoje, fixos inteiros) e no fim do ano (mais a sobra prevista dos meses seguintes)
  function previsaoMes(o) {
    const C = o.C; const m = o.hoje.mes; const dm = diasNoMes(o.hoje.ano, m); const dia = Math.max(1, Math.min(dm, +o.hoje.dia || 1));
    const reais = +(C.despReais || [])[m] || 0; const gastosFim = r2((+C.despesas[m] || 0) - reais + reais * dm / dia);
    const saldoFim = r2((+C.receita[m] || 0) - gastosFim - (+(C.beneficio || [])[m] || 0) + (m ? +(C.beneficio || [])[m - 1] || 0 : 0));
    let resto = 0; for (let i = m + 1; i < 12; i++) resto += +C.investAlocado[i] || 0;
    return { dia, diasMes: dm, mes: { receita: r2(+C.receita[m] || 0), gastosAteHoje: r2(+C.despesas[m] || 0), gastosFim, saldoFim }, ano: { saldoFim: r2(saldoFim + resto) } };
  }
  // quanto dá para gastar por dia até o fim do mês: orçamento do mês (ou renda menos a meta de aporte) menos o já gasto, pelos dias que faltam (hoje incluso)
  // média da renda nos meses anteriores com renda (até n; sem nenhum, inclui o mês atual)
  function rendaMedia(C, m, n = 6) {
    const r = C.receita || []; const ant = []; for (let i = m - 1; i >= 0 && ant.length < n; i--) if (+r[i] > 0) ant.push(+r[i]);
    if (!ant.length && +r[m] > 0) ant.push(+r[m]); return ant.length ? r2(sum(ant) / ant.length) : 0;
  }
  // lembrete da pessoa: { d: 'AAAA-MM-DD', h: 'HH:MM', rep: '' | 'dia' | 'sem' | 'mes' }. A primeira vez depois de `apos` (Date), ou null. Dia 31 vira o último dia do mês curto
  function proximoLembrete(l, apos) {
    const x = /^(\d{4})-(\d{2})-(\d{2})$/.exec((l && l.d) || ''), [h, mi] = String((l && l.h) || '09:00').split(':').map(Number); if (!x) return null; const a = +x[1], m = +x[2] - 1, dia = +x[3], em = (y, k, d) => new Date(y, k, d, h, mi);
    const d0 = em(a, m, dia); if (d0 > apos || !l.rep) return d0 > apos ? d0 : null;
    if (l.rep === 'mes') { for (let k = Math.max(0, (apos.getFullYear() - a) * 12 + apos.getMonth() - m); ; k++) { const d = em(a, m + k, Math.min(dia, new Date(a, m + k + 1, 0).getDate())); if (d > apos) return d; } }
    const p = l.rep === 'sem' ? 7 : 1; for (let k = Math.max(0, Math.floor((apos - d0) / 864e5 / p) - 1); ; k++) { const d = em(a, m, dia + k * p); if (d > apos) return d; }
  }
  function livreHoje(o) {
    const C = o.C; const m = o.hoje.mes; const dm = diasNoMes(o.hoje.ano, m); const dias = Math.max(1, dm - (+o.hoje.dia || 1) + 1);
    const orc = +(C.orcamento || [])[m] || 0; const base = orc > 0 ? 'orcamento' : 'sobra';
    // renda que varia (freelancer): a base é a média dos últimos meses com renda (até 6), não o que entrou neste mês
    const rendaMes = o.varia ? rendaMedia(C, m) : +C.receita[m] || 0;
    const limite = orc > 0 ? orc : rendaMes - (+(C.metaAporteMes || [])[m] || 0);
    const restante = r2(limite - (+C.despesas[m] || 0));
    // contas fixas e parcelas do mês já estão inteiras em C.despesas: as não pagas (o.contas = contasMes) já ficam reservadas no restante
    return { base, limite: r2(limite), rendaBase: r2(rendaMes), restante, contasAPagar: o.contas ? o.contas.falta : null, diasRestantes: dias, porDia: restante > 0 ? r2(Math.floor(restante / dias * 100) / 100) : 0 };
  }
  // "posso gastar R$ 200?" com o que resta do mês (L = livreHoje): o preço em dias e quanto fica por dia a partir de amanhã, como na resposta da conversa (ia_compra_*). nivel: hoje, folga, cabe, aperta ou nao
  function possoGastar(valor, L) {
    const v = +valor || 0, d = L.diasRestantes, r = L.restante; if (!(v > 0)) return null;
    const x = r > 0 ? v / (r / d) : Infinity, fica = r2(Math.max(0, r - v) / Math.max(1, d - 1));
    const nivel = v > r ? 'nao' : x <= 1 ? 'hoje' : x <= d * .25 ? 'folga' : v <= r / 2 || d <= 3 ? 'cabe' : 'aperta';
    return { nivel, dias: d, custa: nivel === 'nao' ? d : Math.min(d, Math.max(1, Math.round(x))), fica, passa: nivel === 'nao' ? r2(v - Math.max(0, r)) : 0 };
  }
  // desfazer uma exclusão: o = o objeto vivo, a = como estava antes, d = como ficou logo depois. Só volta o que mudou de a para d; o que mudou depois disso em outro lugar fica
  function desfaz(o, a, d) {
    const J = JSON.stringify, c = (x) => JSON.parse(J(x)), ob = (x) => !!x && typeof x === 'object' && !Array.isArray(x), li = (x) => Array.isArray(x) && x.every((y) => ob(y) && y.id != null);
    if (li(a) && li(d)) {
      const em = (L, x) => L.find((y) => y.id === x.id); a.forEach((x, i) => { const y = em(d, x), z = em(o, x); if (!y) { if (!z) o.splice(Math.min(i, o.length), 0, c(x)); } else if (z && J(x) !== J(y)) desfaz(z, x, y); });
      d.forEach((x) => { const i = em(a, x) ? -1 : o.findIndex((y) => y.id === x.id); if (i >= 0) o.splice(i, 1); }); return o;
    }
    new Set(Object.keys(a).concat(Object.keys(d))).forEach((k) => { if (J(a[k]) === J(d[k])) return; if (o[k] && ((ob(a[k]) && ob(d[k]) && ob(o[k])) || (li(a[k]) && li(d[k]) && a[k].length + d[k].length > 0 && Array.isArray(o[k])))) desfaz(o[k], a[k], d[k]); else if (a[k] === undefined) delete o[k]; else o[k] = c(a[k]); });
    return o;
  }
  // o tanque do dia: a parte de hoje no que resta do limite do mês (refeita a cada dia: o que não saiu num dia aumenta a dos próximos), menos o que já saiu hoje.
  // As contas do mês já estão reservadas no limite; gasto visto no celular e ainda não confirmado conta. Sem limite do mês, null. normal = o limite em partes iguais
  function hojeCabe(C, hoje, iso, lancs, caps) {
    const L = livreHoje({ C, hoje }); if (L.base !== 'orcamento') return null;
    const A = (lancs || []).filter((l) => l.data === iso && !l.itemId && !l.estorno && +l.valor > 0), K = (caps || []).filter((c) => c.data === iso && +c.valor > 0), so = (x) => x.reduce((s, y) => s + +y.valor, 0);
    const d = L.diasRestantes, dia = r2(Math.max(0, L.restante + so(A)) / d), gasto = r2(so(A) + so(K)), fim = L.restante - so(K), o = { dia, gasto, resta: r2(dia - gasto), normal: r2(L.limite / diasNoMes(hoje.ano, hoje.mes)), amanha: d > 1 ? r2(Math.max(0, fim) / (d - 1)) : null, passouMes: fim < 0 };
    o.k = nivelDia(o); o.itens = A.map((l) => ({ id: l.id, nome: l.desc || l.area, valor: +l.valor })).concat(K.map((c) => ({ id: c.id, nome: c.loja, valor: +c.valor }))); return o;
  }
  // uma entrada que caiu, no que já tem dono: o que falta pagar das contas do mês, o que falta da meta de investir e o que fica livre.
  // folga = o que já havia entrado no mês e ainda não saiu: ela cobre as contas antes
  function divideEntrada(o) {
    const v = r2(Math.max(0, +o.v || 0)), p = (x) => Math.max(0, +x || 0), contas = r2(Math.min(v, Math.max(0, p(o.contas) - p(o.folga)))), sonhos = r2(Math.min(v - contas, Math.max(0, p(o.meta) - Math.max(0, p(o.folga) - p(o.contas)))));
    return { v, contas, sonhos, livre: r2(v - contas - sonhos) };
  }
  // "posso comprar um tênis de 899?" -> { nome: 'tênis', art: 'o' }; sem nome claro, null
  function iaCoisa(q) {
    const s = String(q || '').replace(/[?!.]+\s*$/, ''), fim = '(?=\\s+(?:de|por|que|custando|custa|no valor|a|em|hoje|amanh[ãa]|agora|esse|este|nesse|neste|parcelad[oa])(?:\\s|$)|\\s+(?:r\\$|\\d)|[,;]|$)';
    const acha = (re) => { const m = re.exec(s); return m && m[2].trim().length > 1 && m[2].trim().length < 32 && !/^(r\$|\d)/i.test(m[2].trim()) && !/^(reais|dinheiro|valor|isso|hoje|m[êe]s|cart[ãa]o)$/i.test(m[2].trim()) ? m : null; };
    const m = acha(new RegExp(`\\b(?:comprar|pegar|levar|trocar de|fazer|assinar)\\s+(?:(uma|umas|uns|um|os|as|o|a|esse|essa|este|esta)\\s+)?([^\\d,;]+?)${fim}`, 'i')) || acha(new RegExp(`(?:\\d|reais)\\s+(numa|num|nos|nas|no|na|em uma|em um)\\s+([^\\d,;]+?)${fim}`, 'i'));
    if (!m) return null; const a = (m[1] || '').toLowerCase(); return { nome: m[2].trim(), art: /s$/.test(a) ? '' : /^(uma|a|essa|esta|numa|na|em uma)$/.test(a) ? 'a' : a ? 'o' : '' };
  }
  // a previsão do mês: no ritmo dos gastos do dia a dia, até que dia o que resta do limite dura. porDia[i] = o que saiu no dia i + 1, sem as contas (já reservadas no limite).
  // Sem uma semana de dados, null. sol: dura o mês; nuvem: acaba antes (segura = quanto cortar por dia para durar); chuva: já acabou
  function tempoMes(o) {
    const g = (o.porDia || []).slice(0, o.dia), n = g.filter((v) => v > 0).length, falta = o.diasMes - o.dia; if (o.dia < 6 || n < 4 || falta < 2) return null;
    const ritmo = r2(sum(g) / o.dia), resta = +o.restante || 0; if (resta <= 0) return { tipo: 'chuva', ate: o.dia, ritmo };
    const ate = Math.min(o.diasMes, o.dia + Math.floor(resta / ritmo)); if (ate >= o.diasMes) return { tipo: 'sol', ate: o.diasMes, ritmo, sobra: r2(Math.max(0, resta - ritmo * falta)) };
    const cabe = r2(resta / falta); return { tipo: 'nuvem', ate, ritmo, cabe, segura: r2(ritmo - cabe) };
  }
  // pensar até amanhã: a pergunta volta no dia seguinte, às 9h; esquecida por 7 dias, some. Devolve a que já pode voltar
  const pensaVolta = (agora) => new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1, 9, 0).getTime();
  const pensaVez = (L, agora) => (Array.isArray(L) ? L : []).find((x) => +agora >= x.volta && +agora - x.volta < 7 * 864e5 && (x.n || 0) < 3) || null;
  const nivelDia = (o) => (o.dia > 0 ? Math.max(0, Math.min(1, o.resta / o.dia)) : 0);
  // gastos que se repetem nos lançamentos (mesmo estabelecimento em minMeses meses ou mais); assinatura = valor quase igual (até 10%); jaFixo = já existe gasto fixo com esse nome
  function detectarRecorrentes(o) {
    const min = o.minMeses || 3; const g = {};
    (o.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); const v = +l.valor || 0; if (!d || !(v > 0) || (o.ano && d.ano !== +o.ano)) return;
      const k = nomeEstab(l.desc || l.nome || ''); if (!k) return; const x = g[k] || (g[k] = { nome: l.desc || l.nome, area: l.area || '', meses: {}, dias: {}, ultimo: '' });
      const mk = d.ano * 12 + d.mes; x.meses[mk] = (x.meses[mk] || 0) + v; if (!x.dias[mk] || l.data < x.dias[mk]) x.dias[mk] = l.data; if (l.data > x.ultimo) { x.ultimo = l.data; x.nome = l.desc || l.nome; } });
    const parece = (a, b) => a === b || a.startsWith(b + ' ') || b.startsWith(a + ' ');
    const fixos = (o.despesas || []).map((it) => nomeEstab(it.nome || '')).filter(Boolean);
    return Object.keys(g).map((k) => { const x = g[k]; const vs = Object.values(x.meses); if (vs.length < min) return null;
      const ds = Object.keys(x.dias).sort((a, b) => a - b).map((mk) => x.dias[mk]); // intervalo de cerca de 30 dias (20 a 40) entre um mês e o seguinte
      if (ds.slice(1).filter((dt, i) => { const gd = (Date.parse(dt) - Date.parse(ds[i])) / 864e5; return gd >= 20 && gd <= 40; }).length < min - 1) return null;
      const media = sum(vs) / vs.length; const assinatura = vs.every((v) => Math.abs(v - media) <= media * 0.1);
      return { chave: k, nome: x.nome, area: x.area, meses: vs.length, valor: r2(media), anual: r2(media * 12), ultimo: x.ultimo, assinatura, jaFixo: fixos.some((f) => parece(f, k)) };
    }).filter(Boolean).sort((a, b) => b.valor - a.valor);
  }
  // plano do mês: até 3 ações em ordem de prioridade (déficit, contas a pagar, objetivo atrasado, investir o disponível, orçamento perto do fim)
  function planoDoMes(o) {
    const C = o.C; const m = o.mes; const a = []; const sobra = +C.investAlocado[m] || 0;
    if (sobra < 0) a.push({ id: 'deficit', valor: r2(-sobra) });
    if (o.contas && o.contas.falta > 0) a.push({ id: 'contas', valor: o.contas.falta, qtd: o.contas.itens.filter((x) => !x.pago).length });
    const atr = ((o.objetivos && o.objetivos.itens) || []).filter((g) => g.status === 'atrasado' && g.extra > 0).sort((x, y) => y.extra - x.extra)[0];
    if (atr) a.push({ id: 'objetivo', valor: atr.extra, objetivo: atr.id, nome: atr.nome });
    const disp = disponivelAporte({ C, mes: m, metaMes: C.metaAporteMes }).disponivel; if (disp > 0) a.push({ id: 'investir', valor: disp });
    const uso = (C.usoOrc || [])[m]; if (uso != null && uso >= 0.8) a.push({ id: 'orcamento', valor: r2((+C.orcamento[m] || 0) - (+C.despesas[m] || 0)), uso });
    return a.slice(0, 3).map((x, i) => Object.assign({ prioridade: i + 1 }, x));
  }
  // raio-x de um mês: entradas, gastos, sobra, poupança, áreas, maior gasto, lançamentos e variação contra o mês anterior (só no mesmo ano)
  function raioXMes(o) {
    const C = o.C; const m = o.mes; const v = (k, i) => +(C[k] || [])[i] || 0; const vr = (k) => (m > 0 && v(k, m - 1) ? r2((v(k, m) - v(k, m - 1)) / Math.abs(v(k, m - 1))) : null);
    const ar = gastosAreaMes(o.plan, o.carry, m); const gastos = v('despesas', m);
    const lanc = (o.plan.lancamentos || []).filter((l) => { const d = parseDataISO(l.data); return d && d.ano === o.plan.year && d.mes === m; });
    const maior = lanc.reduce((b, l) => (!b || (+l.valor || 0) > (+b.valor || 0) ? l : b), null);
    return { receita: r2(v('receita', m)), gastos: r2(gastos), sobra: r2(v('investAlocado', m)), poupanca: (C.poupanca || [])[m] == null ? null : C.poupanca[m], aportes: r2(v('aplicado', m)),
      areas: Object.keys(ar).map((k) => ({ area: k, valor: ar[k], pct: gastos > 0 ? ar[k] / gastos : 0 })).sort((x, y) => y.valor - x.valor),
      maior: maior ? { desc: maior.desc || maior.nome || '', valor: r2(+maior.valor || 0), data: maior.data, area: maior.area || '' } : null, lancamentos: lanc.length,
      variacao: { gastos: vr('despesas'), receita: vr('receita'), sobra: vr('investAlocado') } };
  }
  // etapas de um objetivo (10/25/50/75/100% por padrão, ou o.pcts), com atraso (+) ou adiantamento (-) em meses contra o prazo (o.prazo, meses até a data): valor de cada etapa, se já foi atingida e quando deve ser (mesesAteMeta, sem promessa de rentabilidade: retorno vem do cliente)
  function etapasObjetivo(o) {
    const ps = o.pcts || [0.1, 0.25, 0.5, 0.75, 1]; const total = +o.valor || 0; const h = o.hoje || { ano: 2000, mes: 0 }; const saldo = +o.saldo || 0;
    return ps.map((pct) => { const valor = r2((+o.valor || 0) * pct); const meses = mesesAteMeta(saldo, o.aporte, o.retorno, valor, 1200);
      const esp = o.prazo > 0 && !(saldo >= valor) && total > saldo ? Math.ceil(o.prazo * (valor - saldo) / (total - saldo)) : null; // mês esperado no caminho em linha reta até o prazo
      return { pct, valor, atingido: saldo >= valor, falta: r2(Math.max(0, valor - saldo)), meses, esperado: esp, atraso: esp != null && meses != null ? meses - esp : null, previsto: meses == null ? null : { ano: h.ano + Math.floor((h.mes + meses) / 12), mes: (h.mes + meses) % 12 } }; });
  }

  /* ---------- onboarding: o mapa financeiro ----------
     degraus: valores "redondos" entre min e max, para as réguas. mapaFinanceiro: quanto a pessoa terá em 10 anos guardando "ap" por mês (em),
     em quantos meses o sonho chega (meses; null sem sonho ou fora de alcance), os valores maiores que o de hoje que dá para guardar
     (até 70% da renda) e a sugestão inicial (10% da renda ou 1,5x o de hoje). */
  function degraus(min, max) {
    const out = []; const M = [1, 1.2, 1.5, 1.8, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9];
    for (let p = 10; p <= max; p *= 10) M.forEach((m) => { const v = Math.round(m * p); if (v >= min && v <= max && v !== out[out.length - 1]) out.push(v); });
    return out;
  }
  function mapaFinanceiro(o) {
    const saldo = +o.patrimonio || 0; const hoje = +o.hoje || 0; const renda = +o.renda || 0; const valor = +o.valor || 0; const tx = +o.retorno || 0;
    const teto = renda ? Math.max(renda * 0.7, hoje * 1.3, 200) : Math.max(20000, hoje * 6);
    const st = degraus(10, 1e6).find((x) => /^(1|2|25|5)0*$/.test(x) && x >= (teto - hoje) / 60) || 10; // umas 40 paradas, em valores redondos
    const lista = []; for (let v = (Math.floor(hoje / st) + 1) * st; v <= teto; v += st) lista.push(v); const alvo = Math.max(renda * 0.1, hoje * 1.5, renda ? 0 : 300);
    return { em: (ap) => r2(projetar(saldo, +ap || 0, tx, 120)[119]), meses: (ap) => (valor > 0 ? mesesAteMeta(saldo, +ap || 0, tx, valor, 1200) : null),
      taxa: renda ? hoje / renda : null, passa: renda * 120, lista, sugerido: lista.find((v) => v >= alvo) || lista[lista.length - 1] || hoje };
  }

  // o plano que o Cifrão monta no fim do onboarding: quanto sobra para gastar, quando fica pronta a reserva (6 meses de gastos; se demorar mais de 5 anos, 3 ou 1) e quanto dá em 10 anos
  function planoInicial(o) {
    const ap = Math.max(0, +o.aporte || 0); const renda = +o.renda || 0; const saldo = Math.max(0, +o.patrimonio || 0); const tx = +o.retorno || 0; const gastar = renda > ap ? r2(renda - ap) : null; let reserva = null;
    if (gastar) for (const n of [6, 3, 1]) { const m = mesesAteMeta(saldo, ap, tx, gastar * n, 600); if (m != null && (m <= 60 || n === 1)) { const t = o.hoje.mes + m; reserva = { n, valor: r2(gastar * n), meses: m, ano: o.hoje.ano + Math.floor(t / 12), mes: t % 12 }; break; } }
    return { guardar: ap, gastar, reserva, dez: r2(projetar(saldo, ap, tx, 120)[119]), anoDez: o.hoje.ano + 10 };
  }
  // telefone escrito pela pessoa, com o código do país à parte: devolve '+55 11 96123-4567', ou '' se não parece um número. Brasil: DDD e 8 ou 9 números
  function telefone(ddi, texto) {
    const cod = String(ddi).replace(/\D/g, ''); let d = String(texto || '').replace(/\D/g, ''); if (/^\s*(\+|00)/.test(texto || '')) { d = d.replace(/^00/, ''); if (d.startsWith(cod)) d = d.slice(cod.length); }
    if (cod === '55') { d = d.replace(/^0/, ''); return /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(d) ? `+55 ${foneBR(d)}` : ''; }
    return d.length >= 6 && d.length + cod.length <= 15 ? `+${cod} ${d}` : '';
  }
  // quem criou conta e não assina, para o consultor chamar: devolve { k, dias } ou null. O mais perto de comprar vem primeiro (ordem de LEADS)
  const LEADS = ['pediu', 'acabou', 'acabando', 'oferta', 'parou'];
  function leadVenda(c, agora) {
    const d = c.dados || {}, t = d.teste || {}, dia = (x) => Math.floor((agora - new Date(x)) / 864e5); if (d.exclusao) return null; // pediu para sair: não se chama
    const dias = Math.max(0, dia(c.criadoEm) || 0);
    if (c.plano !== 'gratis') { const f = c.origem === 'teste' && c.ate ? Math.ceil((new Date(c.ate) - agora) / 864e5) : 99; return f <= 2 ? { k: 'acabando', dias: Math.max(0, f) } : null; }
    if ((PLANOS[d.planoSolicitado] || { rank: 0 }).rank > 0) return { k: 'pediu', dias };
    if (t.fim) return { k: 'acabou', dias: Math.max(0, dia(t.fim)) };
    return { k: d.onboarded ? 'oferta' : 'parou', dias };
  }
  // número para o wa.me: só dígitos e com o país (cadastros antigos gravavam sem o 55); '' se não dá para ligar
  function foneLink(t) { const d = String(t || '').replace(/\D/g, '').replace(/^0+/, ''); return d.length === 10 || d.length === 11 ? (/^\s*\+/.test(t) ? d : '55' + d) : d.length > 11 && d.length < 16 ? d : ''; }

  // o caminho da compra, na ordem em que as telas aparecem. As mesmas chaves estão em funil_conta (migration 020). O 3º item marca o que vem depois da oferta, que não é passo
  const FUNIL = [['inicio', 'Abriu o app'], ['oi', 'Tocou em “Descobrir meu plano”'], ['trava', 'O que acontece com o dinheiro'], ['renda', 'Quanto ganha'], ['fica', 'Quanto fica'], ['guardado', 'Quanto tem guardado'], ['quero', 'Para que quer'], ['verdade', 'A conta dos 10 anos'],
    ['virada', 'Quanto quer guardar'], ['acordo', 'Segurar para firmar'], ['ver', 'Ver os bancos'], ['plano', 'O plano pronto'], ['c-nova', 'E-mail e senha'], ['c-fone', 'Conta criada'], ['c-pais', 'Onde mora'], ['oferta', 'Planos pagos'],
    ['ultima', 'Viu a última condição', 1], ['convite', 'Viu o convite do teste', 1], ['teste', 'Começou o teste grátis', 1], ['assinar', 'Foi para o pagamento', 1]];
  // do que o banco contou para o que se lê: fatia sobre quem começou, perda contra a tela anterior e a tela onde mais se perde (só com gente bastante para dizer)
  function lerFunil(cont) {
    const n = (k) => +cont[k] || 0, base = n('oi'), P = FUNIL.filter((x) => !x[2]).map(([k, t], i, L) => { const a = i ? n(L[i - 1][0]) : 0; return { k, t, n: n(k), parte: base && i ? Math.min(1, n(k) / base) : null, perda: a > n(k) ? 1 - n(k) / a : 0, de: a }; });
    const pior = P.slice(2).filter((x) => x.de >= 10 && x.perda > 0).sort((a, b) => b.perda - a.perda)[0]; const of = n('oferta');
    return { passos: P, fim: FUNIL.filter((x) => x[2]).map(([k, t]) => ({ k, t, n: n(k), parte: of ? Math.min(1, n(k) / of) : null })), pior: pior ? pior.k : '', base };
  }
  const foneBR = (d) => (d.length < 3 ? d : d.length < 7 ? `${d.slice(0, 2)} ${d.slice(2)}` : `${d.slice(0, 2)} ${d.slice(2, -4)}-${d.slice(-4)}`);

  // sobra mês a mês até dezembro: meses passados realizados, o mês de hoje pela previsaoMes, os seguintes pelo previsto; com o acumulado
  function previsaoAno(o) {
    const C = o.C; const m = o.hoje.mes; const pm = previsaoMes(o); let ac = 0;
    const meses = C.investAlocado.map((v, i) => { const sobra = i === m ? pm.mes.saldoFim : r2(+v || 0); ac = r2(ac + sobra); return { mes: i, sobra, tipo: i < m ? 'real' : i === m ? 'agora' : 'previsto', acumulado: ac }; });
    return { meses, total: ac, piorMes: meses.slice(m).reduce((b, x) => (x.sobra < b.sobra ? x : b), meses[m]) };
  }

  // calendário do dinheiro do mês: entradas (r.dia ou o.diaRenda, padrão 5), contas fixas (it.dia ou o.diaContas, padrão 10), gastos com data e, nos dias que faltam, o ritmo dos gastos do dia; saldo acumulado
  // shortcut: o plano quase nunca tem dia de renda e de conta, então usa o padrão; lançamento conciliado num fixo (itemId) não conta de novo
  function saldoDiario(o) {
    const pl = o.plan; const m = o.hoje.mes; const dm = diasNoMes(o.hoje.ano, m); const hoje = Math.min(dm, +o.hoje.dia || 1);
    const ent = new Array(dm + 1).fill(0); const sai = new Array(dm + 1).fill(0); const dd = (d) => Math.max(1, Math.min(dm, +d || 1));
    (pl.rendas || []).forEach((r) => { ent[dd(r.dia || o.diaRenda || 5)] += +(r.valores || [])[m] || 0; });
    (pl.ativos || []).forEach((a) => { if (a.tipo !== 'RENDA FIXA') ent[dd(o.diaRenda || 5)] += +(a.pr || [])[m] || 0; });
    (pl.despesas || []).concat(o.carry || []).forEach((it) => { sai[dd(it.dia || o.diaContas || 10)] += itemValores(it, pl.year)[m] || 0; });
    let reais = 0; (pl.lancamentos || []).forEach((l) => { const d = parseDataISO(l.data); if (!d || d.ano !== pl.year || d.mes !== m || l.itemId) return; sai[dd(d.dia)] += +l.valor || 0; if (d.dia <= hoje) reais += +l.valor || 0; });
    const ritmo = reais / hoje; let s = 0; const dias = [];
    for (let d = 1; d <= dm; d++) { const extra = d > hoje ? ritmo : 0; s += ent[d] - sai[d] - extra; dias.push({ dia: d, entra: r2(ent[d]), sai: r2(sai[d] + extra), saldo: r2(s), previsto: d > hoje, baixo: s < 0 }); }
    return { dias, menor: dias.reduce((b, x) => (x.saldo < b.saldo ? x : b), dias[0]), fim: r2(s) };
  }

  // você contra você: mínimo, mediana e máximo de uma série (últimos n valores, zeros e vazios fora) e onde o valor atual cai (pos 0 = no mínimo, 1 = no máximo)
  function faixaHistorica(o) {
    const xs = (o.serie || []).map(Number).filter((v) => Number.isFinite(v) && v !== 0).slice(-(o.n || 12)).sort((a, b) => a - b); if (xs.length < 3) return null;
    const md = xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2; const a = +o.atual || 0; const min = xs[0]; const max = xs[xs.length - 1];
    return { min: r2(min), mediana: r2(md), max: r2(max), n: xs.length, atual: r2(a), pos: max > min ? Math.max(0, Math.min(1, (a - min) / (max - min))) : 0.5, faixa: a < min ? 'abaixo' : a > max ? 'acima' : a > md ? 'alto' : a < md ? 'baixo' : 'normal' };
  }

  // reserva de emergência guiada: meta = o.meses (padrão 6) x gasto essencial médio (gastos fixos dos meses com gasto até hoje; sem fixos, o gasto total); meses cobertos pela reserva (ou patrimônio)
  function metaReserva(o) {
    const C = o.C; const ate = o.hoje ? o.hoje.mes + 1 : 12; const fx = (C.despCat && C.despCat.fixa) || z();
    const med = (arr) => { const v = arr.slice(0, ate).filter((x) => x > 0); return v.length ? sum(v) / v.length : 0; };
    const base = med(fx) > 0 ? med(fx) : med(C.despesas); const n = o.meses || (o.varia ? 12 : 6); /* renda que varia: 12 meses de reserva */ const meta = r2(base * n); const atual = Math.max(0, +(o.reserva != null ? o.reserva : o.patrimonio) || 0);
    return { gastoMedio: r2(base), meta, atual: r2(atual), cobertos: base > 0 ? r2(atual / base) : null, falta: r2(Math.max(0, meta - atual)), pct: meta > 0 ? Math.min(1, atual / meta) : 0,
      meses: n, objetivo: { tipo: 'reserva', nome: 'Reserva de emergência', modo: 'marco', valor: meta } };
  }

  /* dias úteis no Brasil: fim de semana e feriados nacionais (fixos e os que dependem da Páscoa) não contam */
  function pascoa(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31); return Date.UTC(y, mes - 1, ((h + l - 7 * m + 114) % 31) + 1); }
  function feriadoBR(y, m, d) { // m de 0 a 11
    if (['0-1', '3-21', '4-1', '8-7', '9-12', '10-2', '10-15', '10-20', '11-25'].includes(m + '-' + d)) return true;
    const dias = (Date.UTC(y, m, d) - pascoa(y)) / 864e5; return [-48, -47, -2, 60].includes(dias); // carnaval (seg e ter), sexta-feira santa, Corpus Christi
  }
  const diaUtilBR = (y, m, d) => { const s = new Date(Date.UTC(y, m, d)).getUTCDay(); return s !== 0 && s !== 6 && !feriadoBR(y, m, d); };

  /* junção de três vias: base = o que este aparelho leu do servidor, local = o que ele quer salvar, srv = o que outro aparelho salvou.
     Mudou só de um lado: vale esse lado. Mudou dos dois: objetos juntam campo a campo, listas com id juntam item a item,
     e no mesmo campo alterado dos dois lados vale o local (conta em conflitos). Apagar de um lado apaga. */
  /* Moeda. O plano e o perfil guardam em `moeda` = { c: código, f: por quanto os valores já foram multiplicados desde o real, taxa: quantos reais vale 1 }.
     `f` 1 = nunca convertido (só o símbolo mudou). Multiplica no próprio objeto (plano ou perfil) todo campo de dinheiro; saldo do banco entra junto. */
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  function converteMoeda(x, k) {
    if (!x || !(k > 0) || !isFinite(k) || k === 1) return x;
    const n = (v) => (v == null || v === '' || !isFinite(+v) ? v : r6(+v * k)), cp = (o, cs) => { if (o && typeof o === 'object') cs.forEach((c) => { if (o[c] != null) o[c] = n(o[c]); }); }, todos = (o) => { if (o && typeof o === 'object') Object.keys(o).forEach((c) => { o[c] = n(o[c]); }); };
    cp(x.settings, ['metaAporte', 'metaInvAno', 'orcPadrao', 'patrimonioInicial']); if (x.settings) todos(x.settings.limites); todos(x.orcamento); todos(x.metasAporte);
    (x.rendas || []).concat(x.despesas || []).forEach((i) => { todos(i.valores); cp(i.parcel, ['total']); });
    (x.ativos || []).forEach((a) => { todos(a.ap); todos(a.pr); [a.prPartes, a.apPartes].forEach((p) => Object.values(p || {}).forEach(todos)); cp(a.of, ['orig', 'saldo']); });
    (x.lancamentos || []).forEach((l) => { cp(l, ['valor']); cp(l.estorno, ['valor']); });
    cp(x, ['patrimonioInicial', 'rendaMensal']); cp(x.objetivo, ['valor']); (x.objetivos || []).concat(x.capturados || [], x.pensa || []).forEach((o) => cp(o, ['valor']));
    (x.carteira || []).forEach((e) => { cp(e, ['valor', 'preco']); todos(e.porItem); });
    (x.pluggyItens || []).forEach((it) => (it.contas || []).forEach((c) => converteConta(c, n, cp)));
    return x;
  }
  function converteConta(c, n, cp) { cp(c, ['saldo']); cp(c.credito, ['limite', 'disponivel', 'minimo']); (c.faturas || []).forEach((f) => cp(f, ['valor', 'minimo'])); }
  // o que a Pluggy manda vem em reais: passa tudo para a moeda da pessoa antes de qualquer outra conta
  function pluggyNaMoeda(d, k) {
    if (!d || !(k > 0) || k === 1) return d; const n = (v) => (v == null || !isFinite(+v) ? v : r6(+v * k)), cp = (o, cs) => { if (o) cs.forEach((c) => { if (o[c] != null) o[c] = n(o[c]); }); };
    (d.contas || []).forEach((c) => converteConta(c, n, cp)); (d.transacoes || []).forEach((t) => cp(t, ['amount']));
    (d.investimentos || []).forEach((i) => { cp(i, ['balance', 'amount', 'amountOriginal', 'amountProfit', 'value']); (i.transactions || []).forEach((t) => cp(t, ['amount', 'netAmount', 'value'])); }); return d;
  }
  const fMoeda = (x) => (x && x.moeda && x.moeda.f > 0 ? x.moeda.f : 1);
  // leva o plano (ou o perfil) para a unidade de `m`, pelo quanto falta converter; devolve true se mexeu
  function alinhaMoeda(x, m) {
    const f0 = fMoeda(x), f1 = m && m.f > 0 ? m.f : 1, igual = Math.abs(f0 / f1 - 1) < 1e-9, a = x.moeda || null; if (igual && (a ? a.c : 'BRL') === (m ? m.c : 'BRL') && (!a || !m || a.taxa === m.taxa)) return false;
    if (!igual) { converteMoeda(x, f1 / f0); if (f1 === 1) limpaCentavos(x); } if (m) x.moeda = { c: m.c, f: f1, taxa: m.taxa }; else delete x.moeda; return true;
  }
  const limpaCentavos = (x) => { const r = (o) => { if (Array.isArray(o)) o.forEach((v, i) => { if (typeof v === 'number') o[i] = Math.abs(v - r2(v)) < 1e-3 ? r2(v) : v; else r(v); }); else if (o && typeof o === 'object') Object.keys(o).forEach((c) => { const v = o[c]; if (typeof v === 'number') { if (Math.abs(v - r2(v)) < 1e-3) o[c] = r2(v); } else r(v); }); }; [x.settings, x.orcamento, x.metasAporte, x.rendas, x.despesas, x.ativos, x.lancamentos, x.objetivos, x.carteira, x.capturados].forEach(r); ['patrimonioInicial', 'rendaMensal'].forEach((c) => { if (typeof x[c] === 'number') x[c] = r2(x[c]); }); }; // de volta ao real, os centavos ficam exatos
  // a moeda nova a partir da atual: converter multiplica (e a volta ao real desfaz exatamente o que foi feito); só o símbolo deixa os números como estão
  function trocaMoeda(atual, c, taxa, converter) {
    const a = atual || { c: 'BRL', f: 1, taxa: 1 }, t = c === 'BRL' ? 1 : +taxa; if (!(t > 0) || !isFinite(t)) return null;
    let f = a.f; if (converter) { f = a.f * (a.taxa || 1) / t; if (c === 'BRL' && a.f !== 1) f = 1; if (Math.abs(f - 1) < 1e-9) f = 1; }
    return c === 'BRL' && f === 1 ? null : { c, f, taxa: t };
  }

  function juntarPlano(base, local, srv) {
    let conflitos = 0;
    if (local && srv && fMoeda(local) !== fMoeda(srv)) { // um aparelho trocou a moeda e o outro ainda não: os três vão para a mesma unidade antes de comparar
      const cl = (x) => (x ? JSON.parse(JSON.stringify(x)) : x), alvo = fMoeda(local) !== fMoeda(base) ? local.moeda : srv.moeda; base = cl(base); local = cl(local); srv = cl(srv); [base, local, srv].forEach((x) => { if (x) alinhaMoeda(x, alvo); });
    }
    const obj = (x) => x && typeof x === 'object' && !Array.isArray(x);
    // a ordem das chaves não conta: o banco (jsonb) devolve o mesmo objeto com as chaves em outra ordem
    const visto = new WeakMap();
    const texto = (x) => {
      if (!x || typeof x !== 'object') return JSON.stringify(x === undefined ? null : x);
      let t = visto.get(x); if (t != null) return t;
      t = Array.isArray(x) ? '[' + x.map(texto).join() + ']' : '{' + Object.keys(x).filter((k) => x[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + texto(x[k])).join() + '}';
      visto.set(x, t); return t;
    };
    const ig = (a, b) => a === b || ((a === undefined) === (b === undefined) && texto(a) === texto(b));
    const idDe = (i) => (i.id != null ? i.id : i.k); // carteira: cada ativo tem a chave em "k"
    const comId = (x) => Array.isArray(x) && x.length > 0 && x.every((i) => obj(i) && idDe(i) != null);
    const j = (b, l, s) => {
      if (ig(l, b)) return s; if (ig(s, b) || ig(l, s)) return l;
      if (obj(l) && obj(s)) { const o = {}; new Set(Object.keys(s).concat(Object.keys(l))).forEach((k) => { const v = j(obj(b) ? b[k] : undefined, l[k], s[k]); if (v !== undefined) o[k] = v; }); return o; }
      if ((comId(l) || !l.length) && (comId(s) || !s.length) && (b == null || (Array.isArray(b) && (comId(b) || !b.length))) && (l.length || s.length)) {
        const mapa = (x) => new Map((x || []).map((i) => [idDe(i), i])); const mb = mapa(b), ml = mapa(l), ms = mapa(s), out = [];
        s.concat(l.filter((i) => !ms.has(idDe(i)))).forEach((i) => { const k = idDe(i); const v = j(mb.get(k), ml.get(k), ms.get(k)); if (v !== undefined) out.push(v); });
        return out;
      }
      if (Array.isArray(l) && Array.isArray(s) && Array.isArray(b) && l.length === s.length && b.length === l.length) return l.map((_, i) => j(b[i], l[i], s[i]));
      conflitos++; return l;
    };
    const sem = (x) => (obj(x) && 'updatedAt' in x ? Object.assign({}, x, { updatedAt: 0 }) : x); // hora do último toque muda sempre: não é conflito
    const plano = j(sem(base || {}), sem(local), sem(srv));
    if (obj(plano) && (local.updatedAt || srv.updatedAt)) plano.updatedAt = Math.max(+local.updatedAt || 0, +srv.updatedAt || 0);
    return { plano, conflitos };
  }

  // trilha de começo do cliente novo: 5 missões, cada uma conferida nos próprios dados (nada a marcar à mão)
  const TRILHA = [['gasto', 'Anote o seu primeiro gasto'], ['renda', 'Diga quanto entra por mês'], ['sonho', 'Crie o seu primeiro sonho'],
    ['importar', 'Traga um extrato do banco'], ['captura', 'Ligue a captura automática']];
  // com o plano, o caminho é o dele (guiado.js e trilha.js); sem, os cinco passos de sempre
  const TRILHA_T = { renda: 'Quanto entra por mês', fixos: 'As contas de todo mês', limite: 'O seu limite de gastos', gasto: 'O seu primeiro gasto', captura: 'Anotar sozinho', sonho: 'O seu sonho', banco: 'Os seus bancos', invest: 'Onde está o seu dinheiro', meta: 'Quanto investir por mês', perfil: 'O seu perfil de investidor', nathan: 'Conversar com o consultor' };
  const TRILHA_PLANO = { organizacao: ['renda', 'fixos', 'limite', 'gasto', 'captura', 'sonho'], investidor: ['renda', 'fixos', 'banco', 'invest', 'meta', 'sonho'], completo: ['nathan', 'renda', 'fixos', 'banco', 'invest', 'perfil'] };
  function trilhaComeco(planos, perfil, plano) {
    const ps = Object.values(planos || {}).filter(Boolean); const pf = perfil || {};
    const lanc = ps.flatMap((p) => p.lancamentos || []); const soma = (it) => (it || []).some((x) => (x.valores || []).some((v) => +v > 0));
    const feito = {
      gasto: lanc.some((l) => +l.valor > 0) || ps.some((p) => soma(p.despesas)),
      renda: ps.some((p) => soma(p.rendas)),
      sonho: (pf.objetivos || []).length > 0,
      importar: lanc.some((l) => ['import', 'ofx', 'csv', 'b3', 'pluggy', 'arquivo'].includes(l.origem)) || (pf.pluggyItens || []).length > 0,
      captura: (pf.pluggyItens || []).length > 0 || (pf.capturados || []).length > 0 || lanc.some((l) => l.origem === 'captura'),
    };
    feito.fixos = ps.some((p) => soma(p.despesas)); feito.limite = ps.some((p) => +((p.settings || {}).orcPadrao) > 0 || Object.values((p.settings || {}).limites || {}).some((v) => +v > 0)); feito.banco = feito.importar;
    feito.invest = ps.some((p) => (p.ativos || []).length > 0); feito.meta = ps.some((p) => +((p.settings || {}).metaAporte) > 0); feito.perfil = !!(pf.perfilInvestidor && pf.perfilInvestidor.resultado); feito.nathan = !!pf.guiaNathan;
    if (TRILHA_PLANO[plano]) feito.gasto = lanc.some((l) => +l.valor > 0);
    const itens = (TRILHA_PLANO[plano] ? TRILHA_PLANO[plano].map((id) => [id, TRILHA_T[id]]) : TRILHA).map(([id, t]) => ({ id, t, feito: !!feito[id] })); const n = itens.filter((i) => i.feito).length;
    return { itens, feitas: n, total: itens.length, completa: n === itens.length, proxima: itens.find((i) => !i.feito) || null };
  }
  // dias desde a criação da conta (sem data: conta antiga, conta como veterana)
  const diasDeConta = (criadoEm, hoje = Date.now()) => { const t = Date.parse(criadoEm || ''); return Number.isFinite(t) ? Math.floor((hoje - t) / 864e5) : 9999; };
  // pedir a nota na loja só num momento bom: conta com história, uso de verdade, mês no azul e sem aviso sério; no máximo 3 vezes, com 120 dias entre elas
  const horaDeAvaliar = (o, hoje = Date.now()) => o.dias >= 7 && o.dias < 9999 && o.usos >= 12 && o.sobra >= 0 && !o.aviso && !(o.vezes >= 3) && (!o.ultima || hoje - Date.parse(o.ultima) >= 120 * 864e5);
  // a mensagem de feedback que aparece sozinha: só para quem ainda não deu nota, a partir de 7 dias de conta, com intervalos cada vez maiores (14, 30 e 60 dias) e no máximo 4 vezes
  const horaDeFeedback = (o, hoje = Date.now()) => !o.deu && o.dias >= 7 && !(o.vezes >= 4) && (!o.ultima || hoje - Date.parse(o.ultima) >= [14, 30, 60][Math.min(2, (o.vezes || 1) - 1)] * 864e5);
  // o que a pessoa já fez com o app, só com os dados dela: gastos anotados (e quantos entraram sozinhos), meses com movimento, investido, proventos
  // e a economia: média dos 3 últimos meses fechados contra os 3 primeiros (6 meses ou mais; diferença de 5% para cima)
  function balanco(planos, hoje) {
    const o = { gastos: 0, auto: 0, meses: 0, investido: 0, proventos: 0, economia: 0 }, gm = {}, vivos = new Set(), agora = hoje.ano * 12 + hoje.mes;
    Object.keys(planos || {}).forEach((y) => { const p = planos[y] || {};
      (p.lancamentos || []).forEach((l) => { const [a, m] = String(l.data || '').split('-').map(Number), k = a * 12 + m - 1; if (!(+l.valor > 0) || !(k <= agora)) return; o.gastos++; if (l.ofOk || (l.origem && l.origem !== 'manual')) o.auto++; gm[k] = (gm[k] || 0) + +l.valor; vivos.add(k); });
      (p.ativos || []).forEach((x) => { for (let m = 0; m < 12; m++) { const k = +y * 12 + m; if (k > agora) break; const ap = +(x.ap || [])[m] || 0; o.investido += ap; o.proventos += +(x.pr || [])[m] || 0; if (ap) vivos.add(k); } }); });
    const F = Object.keys(gm).map(Number).filter((k) => k < agora).sort((a, b) => a - b).map((k) => gm[k]), md = (L) => sum(L) / L.length;
    if (F.length >= 6) { const a = md(F.slice(0, 3)), b = md(F.slice(-3)); if (a - b >= a * .05) o.economia = r2(a - b); }
    o.meses = vivos.size; o.investido = r2(Math.max(0, o.investido)); o.proventos = r2(o.proventos); return o;
  }
  // o que vale pedir ao consultor, tirado só dos números da pessoa (até 3, o mais urgente primeiro). areas: [{ area, valores[12] }] = gasto por mês
  function sugestoesPedido(o) {
    const L = [], m = o.mes, livre = +o.livre || 0; if (livre >= 100) L.push({ id: 'livre', v: r2(livre) });
    if (o.aderencia != null && o.aderencia < 0.9) L.push({ id: 'plano', pct: Math.round(o.aderencia * 100) });
    const sobe = (o.areas || []).map((a) => { const ant = [m - 1, m - 2, m - 3].filter((k) => k >= 0 && a.valores[k] > 0.5).map((k) => a.valores[k]); if (ant.length < 2) return null; // com um mês só não dá para dizer que subiu
      const md = sum(ant) / ant.length, v = +a.valores[m] || 0; return v - md >= 100 && v >= md * 1.25 ? { id: 'area', area: a.area, v: r2(v), pct: Math.round((v / md - 1) * 100), mais: v - md, valores: ant.reverse().concat(v) } : null; }).filter(Boolean).sort((a, b) => b.mais - a.mais)[0];
    if (sobe) L.push(sobe); const R = o.reserva; if (R && R.cobertos != null && R.cobertos < R.meses - 0.05) L.push({ id: 'reserva', cobertos: Math.floor(R.cobertos * 10) / 10, meses: R.meses });
    return L.slice(0, 3);
  }
  // os pedidos vão como recado comum: a primeira linha diz o que é ("Pedido de análise: assunto") e o resto é o texto. Respondido = o consultor escreveu depois
  const PEDIDO = 'Pedido de análise: ';
  const lerPedido = (t) => { const x = String(t || ''); if (!x.startsWith(PEDIDO)) return null; const i = x.indexOf('\n'); return { assunto: x.slice(PEDIDO.length, i < 0 ? undefined : i).trim(), texto: i < 0 ? '' : x.slice(i + 1).trim() }; };
  function pedidos(msgs) {
    const L = (msgs || []).slice().sort((a, b) => Date.parse(a.criado_em) - Date.parse(b.criado_em));
    return L.map((m, i) => { const p = m.de === 'cliente' && lerPedido(m.texto); if (!p) return null; const r = L.slice(i + 1).find((x) => x.de === 'assessor'); return Object.assign(p, { id: m.id, em: m.criado_em, resposta: r || null }); }).filter(Boolean).reverse();
  }
  // clientes que escreveram e ainda não tiveram resposta: o que espera há mais tempo primeiro. desde = a primeira mensagem sem resposta; texto e fim = a última
  function semResposta(msgs) {
    const por = new Map(); (msgs || []).slice().sort((a, b) => Date.parse(a.criado_em) - Date.parse(b.criado_em)).forEach((m) => {
      if (m.de !== 'cliente') return void por.delete(m.user_id); const x = por.get(m.user_id) || { id: m.user_id, desde: m.criado_em, n: 0 };
      por.set(m.user_id, Object.assign(x, { n: x.n + 1, texto: m.texto || '', fim: m.criado_em, msg: m.id })); });
    return [...por.values()].sort((a, b) => Date.parse(a.desde) - Date.parse(b.desde));
  }
  // taxa da renda fixa lida do nome ou do Open Finance: "110% CDI", "CDI + 1%", "IPCA + 6,5%", "Tesouro Selic", "pré 12% a.a."
  function taxaDoAtivo(nome, taxaOf, tipo) {
    const t = `${taxaOf || ''} ${nome || ''} ${tipo || ''}`; const n = (x) => +String(x).replace(',', '.');
    let m = t.match(/(\d+(?:[.,]\d+)?)\s*%\s*(?:do\s+)?CDI/i); if (m) return { tipo: 'cdi', p: n(m[1]) / 100 };
    m = t.match(/CDI\s*\+\s*(\d+(?:[.,]\d+)?)\s*%/i); if (m) return { tipo: 'cdi+', x: n(m[1]) / 100 };
    m = t.match(/IPCA\s*\+\s*(\d+(?:[.,]\d+)?)\s*%/i); if (m) return { tipo: 'ipca', x: n(m[1]) / 100 };
    if (/selic/i.test(t)) return { tipo: 'cdi', p: 1 };
    m = t.match(/(?:pr[eé]|prefixad[oa])\D{0,12}(\d+(?:[.,]\d+)?)\s*%|(\d+(?:[.,]\d+)?)\s*%\s*(?:a\.?\s?a\.?|ao ano)/i); if (m) return { tipo: 'pre', x: n(m[1] || m[2]) / 100 };
    return null;
  }
  const taxaAno = (tx, cdi, ipca) => (!tx ? null : tx.tipo === 'cdi' ? cdi * tx.p : tx.tipo === 'cdi+' ? (1 + cdi) * (1 + tx.x) - 1 : tx.tipo === 'ipca' ? (1 + ipca) * (1 + tx.x) - 1 : tx.x);
  const mesesAte = (ym, hoje) => { const [y, m] = String(ym).split('-').map(Number); const d = new Date(hoje); return Math.max(0, (d.getFullYear() - y) * 12 + (d.getMonth() + 1 - m)); };
  // valor a mercado da carteira, ativo por ativo, sempre com a fonte: "hoje" (digitado ou do banco) > cotação × quantidade > taxa da renda fixa > custo.
  // itens: [{ k, nome, tipo, classe, custo, hoje, qtd, cotacao, taxaOf, aportes: [{ ym: 'AAAA-MM', v }] }]; cdi e ipca ao ano (ex.: 0.1065).
  // Rentabilidade: ganho sobre o custo e quanto isso é do CDI (o mesmo dinheiro, nas mesmas datas, rendendo 100% do CDI). Nada de previsão.
  function valorMercado(o) {
    const cdi = +o.cdi || 0, ipca = +o.ipca || 0, hoje = o.hoje || Date.now();
    const cresce = (aps, r) => (aps || []).reduce((t, a) => t + (+a.v || 0) * Math.pow(1 + r, mesesAte(a.ym, hoje) / 12), 0);
    const itens = (o.itens || []).map((i) => {
      const custo = Math.max(0, +i.custo || 0); let mercado = custo, fonte = 'custo';
      if (i.hoje != null && isFinite(+i.hoje)) { mercado = Math.max(0, +i.hoje); fonte = 'hoje'; }
      else if (+i.qtd > 0 && +i.cotacao > 0) { mercado = +i.qtd * +i.cotacao; fonte = 'cotacao'; }
      else { const r = taxaAno(taxaDoAtivo(i.nome, i.taxaOf, i.tipo), cdi, ipca); if (r != null && r > 0 && (i.aportes || []).length) { mercado = Math.max(0, cresce(i.aportes, r)); fonte = 'taxa'; } }
      // preço médio (o que pagou por cota) e a origem do valor: inserido por você ou ao vivo (cotação, banco ou taxa)
      const pm = +i.qtd > 0 ? custo / +i.qtd : null; const vivo = fonte === 'cotacao' || fonte === 'taxa' || (fonte === 'hoje' && i.hojeFonte === 'banco');
      return { k: i.k, nome: i.nome, classe: i.classe, custo: r2(custo), mercado: r2(mercado), fonte, origem: fonte === 'custo' ? 'custo' : vivo ? 'vivo' : 'inserido',
        qtd: +i.qtd > 0 ? +i.qtd : null, precoMedio: pm != null ? r2(pm) : null, cotacao: +i.cotacao > 0 ? +i.cotacao : null, varPreco: pm && +i.cotacao > 0 ? +i.cotacao / pm - 1 : null,
        ganho: r2(mercado - custo), cdiEquiv: r2(Math.max(0, cresce(i.aportes, cdi))) };
    });
    const custo = r2(sum(itens.map((i) => i.custo))), mercado = r2(sum(itens.map((i) => i.mercado)));
    const base = itens.filter((i) => i.fonte !== 'custo'); const cb = sum(base.map((i) => i.custo)), gb = sum(base.map((i) => i.ganho)), cdiG = sum(base.map((i) => i.cdiEquiv - i.custo));
    return { itens, custo, mercado, ganho: r2(mercado - custo), pct: custo > 0 ? (mercado - custo) / custo : 0,
      cobertura: custo > 0 ? cb / custo : 0, pctDoCdi: cdiG > 0.005 && cb > 0 ? gb / cdiG : null };
  }
  /* ---------- formas dos widgets do computador (src/saas/formas.js) ---------- */
  // o rio do dinheiro: de onde veio e para onde foi, sempre com os dois lados somando o mesmo total. O que faltou para cobrir gastos e aportes saiu do que já estava guardado.
  function rioDinheiro(o) {
    const pos = (v) => Math.max(0, r2(+v || 0)); const max = o.max || 5;
    // o mesmo nome em duas linhas é uma fonte só; passou de maxF fontes, as menores viram uma ("Outras 18 entradas")
    const porNome = new Map(); (o.fontes || []).forEach((f) => { const v = pos(f.v); if (!v) return; const k = norm(f.n); const q = porNome.get(k) || { n: f.n, v: 0, t: 'renda' }; q.v = r2(q.v + v); porNome.set(k, q); });
    let fontes = [...porNome.values()].sort((a, b) => b.v - a.v); if (o.maxF && fontes.length > o.maxF) { const fora = fontes.slice(o.maxF - 1); fontes = fontes.slice(0, o.maxF - 1).concat({ n: `Outras ${fora.length} entradas`, v: r2(fora.reduce((t, f) => t + f.v, 0)), t: 'renda', resto: true }); }
    if (pos(o.proventos)) fontes.push({ n: 'Proventos', v: pos(o.proventos), t: 'provento' });
    const gastos = pos(o.gastos), investido = pos(o.investido); let areas = (o.areas || []).map((a) => ({ n: a.n, v: pos(a.v), t: 'gasto' })).filter((a) => a.v > 0).sort((a, b) => b.v - a.v).slice(0, max);
    const somaA = r2(areas.reduce((t, a) => t + a.v, 0)); if (somaA > gastos + 0.01) areas = areas.map((a) => Object.assign(a, { v: r2(a.v * gastos / somaA) })); else if (gastos - somaA > 0.5) areas.push({ n: 'Outros gastos', v: r2(gastos - somaA), t: 'gasto', resto: true });
    const entrou = r2(fontes.reduce((t, f) => t + f.v, 0)), saiu = r2(gastos + investido); if (!(entrou > 0 || saiu > 0)) return { fontes: [], destinos: [], total: 0 };
    if (saiu - entrou > 0.5) fontes.push({ n: 'Já estava guardado', v: r2(saiu - entrou), t: 'reserva' });
    const destinos = (investido ? [{ n: 'Investido', v: investido, t: 'investido' }] : []).concat(areas); if (entrou - saiu > 0.5) destinos.push({ n: 'Ficou na conta', v: r2(entrou - saiu), t: 'parado' });
    return { fontes, destinos, total: Math.max(entrou, saiu) };
  }
  // bolhas encostadas umas nas outras sem se sobrepor: a maior no meio, cada uma no lugar livre mais perto do centro. esp > 1 deixa o conjunto mais largo que alto
  function empacotar(raios, folga = 0, esp = 1.6) {
    const P = []; raios.forEach((r) => {
      if (!P.length) { P.push({ x: 0, y: 0, r }); return; } let melhor = null; const livre = (x, y) => P.every((q) => Math.hypot(q.x - x, q.y - y) >= q.r + r + folga - 1e-6);
      const vale = (x, y) => { const d = Math.hypot(x / esp, y); if ((!melhor || d < melhor.d - 1e-9) && livre(x, y)) melhor = { x, y, d }; };
      P.forEach((a, i) => { const R1 = a.r + r + folga; for (let k = 0; k < 24; k++) vale(a.x + Math.cos(k / 24 * 2 * Math.PI) * R1, a.y + Math.sin(k / 24 * 2 * Math.PI) * R1);
        for (let j = i + 1; j < P.length; j++) { const b = P[j], R2 = b.r + r + folga, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d > R1 + R2 || d < 1e-9) continue; const t = (R1 * R1 - R2 * R2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, R1 * R1 - t * t)), mx = a.x + dx * t / d, my = a.y + dy * t / d; vale(mx - dy * h / d, my + dx * h / d); vale(mx + dy * h / d, my - dx * h / d); } });
      P.push({ x: melhor.x, y: melhor.y, r }); });
    return P;
  }
  // continuando no mesmo ritmo: o valor no fim de cada ano e o mês em que o rendimento passa o aporte (hipótese de retorno constante)
  function seContinuar(o) {
    const ini = Math.max(0, +o.inicial || 0), ap = Math.max(0, +o.aporte || 0), tx = +o.taxa || 0, anos = Math.max(1, Math.min(40, Math.round(+o.anos || 10))); const J = jurosCompostos({ inicial: ini, aporte: ap, taxa: tx, meses: anos * 12 });
    const L = []; for (let a = 1; a <= anos; a++) { const q = J.serie[a * 12 - 1]; L.push({ ano: a, total: q.total, bolso: q.aportado, juros: r2(q.total - q.aportado) }); }
    let vira = null; if (ap > 0 && tx > 0) { const m = Math.pow(1 + tx / 100, 1 / 12) - 1; const T = projetar(ini, ap, tx, 480); if (ini * m >= ap) vira = 0; else { const k = T.findIndex((v) => v * m >= ap); vira = k < 0 ? null : k + 1; } }
    return { anos: L, final: J.final, bolso: J.aportado, juros: J.juros, vira };
  }
  // quantos meses de meta o total aportado já cobre, na ordem do calendário; o que passa de todos vira "extra", em meses de meta
  function metaCoberta(metas, total) {
    let resta = Math.max(0, +total || 0); const L = (metas || []).map((v, m) => ({ m, meta: Math.max(0, +v || 0) })).filter((x) => x.meta > 0);
    L.forEach((x) => { x.p = Math.min(1, resta / x.meta); resta = Math.max(0, r2(resta - x.meta)); });
    const media = L.length ? sum(L.map((x) => x.meta)) / L.length : 0; return { meses: L, media: r2(media), extra: media > 0 ? r2(resta / media) : 0 };
  }
  // cada mês contra o normal da pessoa (a mediana dos outros), do mais barato ao mais caro, e o lugar do mês de agora
  function mesesOrdenados(serie, m) {
    const L = (serie || []).slice(0, m + 1).map((v, i) => ({ m: i, v: +v || 0 })).filter((x) => x.v > 0).sort((a, b) => a.v - b.v || a.m - b.m); const i = L.findIndex((x) => x.m === m);
    return { meses: L, caro: i < 0 ? null : L.length - i, barato: i < 0 ? null : i + 1 };
  }
  // o que os proventos de um mês já pagam: as contas da menor para a maior, cada uma cheia antes de começar a próxima
  function proventosPagam(o) {
    let resta = Math.max(0, +o.mes || 0); const contas = (o.contas || []).filter((c) => +c.valor > 0).sort((a, b) => a.valor - b.valor).map((c) => { const p = Math.min(1, resta / c.valor); resta = Math.max(0, resta - c.valor); return Object.assign({}, c, { p: r2(p * 100) / 100 }); });
    const prox = contas.find((c) => c.p < 1) || null; return { contas, pagas: contas.filter((c) => c.p >= 1).length, prox, falta: prox ? r2(prox.valor * (1 - Math.min(1, (contas.filter((c) => c.p >= 1).reduce((t, c) => t - c.valor, +o.mes || 0)) / prox.valor))) : 0 };
  }

  // comissão do parceiro, por mês e por pessoa indicada que paga
  // de onde veio uma sessão, pelo que o navegador diz de si: { pc, nome, onde }. No app das lojas não há o nome do navegador (iPhone) ou há "wv" (Android)
  function aparelhoDe(ua) {
    const s = String(ua || ''), t = (r) => r.test(s), ios = t(/iPhone|iPod/), pad = t(/iPad/), and = t(/Android/), pc = !ios && !pad && !and;
    const nome = ios ? 'iPhone' : pad ? 'iPad' : and ? (t(/Mobile/) ? 'Celular Android' : 'Tablet Android') : t(/Windows/) ? 'Windows' : t(/Macintosh|Mac OS/) ? 'Mac' : t(/CrOS/) ? 'Chromebook' : t(/Linux/) ? 'Linux' : 'Aparelho';
    const app = ((ios || pad) && t(/AppleWebKit/) && !t(/Safari\//)) || (and && t(/; wv\)/));
    return { pc, nome, onde: app ? 'App do Cifrão' : t(/Edg(A|iOS)?\//) ? 'Edge' : t(/OPR\/|OPT\//) ? 'Opera' : t(/SamsungBrowser/) ? 'Samsung Internet' : t(/Firefox\/|FxiOS/) ? 'Firefox' : t(/Chrome\/|CriOS/) ? 'Chrome' : t(/Safari\//) ? 'Safari' : '' };
  }
  const comissaoParceiro = (preco, pct) => r2((+preco || 0) * (+pct || 0) / 100);

  /* idade: profile.nascimento é 'AAAA-MM-DD' ou só 'AAAA' (quem disse a idade na conversa). h = { ano, mes, dia } */
  const idadeDe = (nasc, h) => { const m = /^(\d{4})(?:-(\d\d)-(\d\d))?$/.exec(nasc || ''); if (!m) return null; const i = h.ano - m[1] - (m[2] && (h.mes + 1 < +m[2] || (h.mes + 1 === +m[2] && h.dia < +m[3])) ? 1 : 0); return i >= 18 && i <= 110 ? i : null; };
  // o que a pessoa digitou (05/03/1992, 05031992 ou 1992) vira a data guardada; fora dos 18 a 110 anos, ou data que não existe, devolve null
  function lerNascimento(txt, h) {
    const n = String(txt || '').replace(/\D/g, ''); let v = null; if (n.length === 4) v = n; else if (n.length === 8) { const d = +n.slice(0, 2), m = +n.slice(2, 4), a = +n.slice(4), x = new Date(a, m - 1, d); if (x.getFullYear() === a && x.getMonth() === m - 1 && x.getDate() === d) v = `${n.slice(4)}-${n.slice(2, 4)}-${n.slice(0, 2)}`; }
    return v && idadeDe(v, h) != null ? v : null;
  }
  const nascTxt = (v) => (/^\d{4}-/.test(v || '') ? v.split('-').reverse().join('/') : v || '');
  // o que falta no cadastro (só o que muda as contas ou o contato) e se já faz um ano que ninguém confere
  function cadastroFalta(p, h) {
    const falta = []; if (!String(p.nome || '').trim()) falta.push('nome'); if (idadeDe(p.nascimento, h) == null) falta.push('idade'); if (!String(p.whatsapp || '').trim()) falta.push('whatsapp');
    const t = Date.parse(p.dadosEm || p.criadoEm || ''), rever = Number.isFinite(t) && (Date.UTC(h.ano, h.mes, h.dia) - t) / 864e5 > 365;
    return { falta, rever, pede: falta.includes('nome') || falta.includes('idade') || rever }; // só o WhatsApp faltando não cobra: ele é opcional
  }
  const api = { idadeDe, lerNascimento, nascTxt, cadastroFalta, sugestoesPedido, PEDIDO, lerPedido, pedidos, comissaoParceiro, aparelhoDe, converteMoeda, pluggyNaMoeda, alinhaMoeda, trocaMoeda, metaCoberta, mesesOrdenados, rioDinheiro, empacotar, seContinuar, proventosPagam, degraus, mapaFinanceiro, planoInicial, telefone, foneBR, foneLink, LEADS, leadVenda, FUNIL, lerFunil, planoDaPessoa, divisaoFamilia, rendaMedia, juntarPlano, taxaDoAtivo, valorMercado, trilhaComeco, diasDeConta, horaDeAvaliar, horaDeFeedback, semResposta, balanco, PLANOS, RECURSOS, ABA_RECURSO, planoPermite, planoMinimo, planoNorm, interfaceDe, parseDataISO, MES, MES_LONGO, TAXONOMIA, ASSET_LEVELS, QUIZ, PERFIS, RETORNO_PADRAO, CATS_DESP, CATS_RENDA, FORMATO_BACKUP,
    z, add, sub, sum, r2, norm, monthIndex, parseValor, distribuir, parcelaMeses, parcelaFim, parcelaIndice, itemValores, carryItems,
    diaCotacao, ativoKey, buildAssetTree, rebalance, ajusteCarteira, aplicaCarteira, partidaDe, contasMes, gastosPorInst, variacao, janelaAnterior, analiseInvest, jurosCompostos, sequenciaMeses, PREMIOS, premios, marcoPatrimonio, disponivelAporte, analiseRenda, analiseGastos, analiseCarteira, nomeEstab, historico, ctxAno, OBJ_TIPOS, normObjetivos, analiseObjetivos, sugerirDivisao, aporteNecessario, notificacoes, scorePerfil, projetar, mesesAteMeta, simularObjetivo, migratePlan, compute, makeBackup, parseBackup,
    templateSheets, parseImport, applyImport, gastosAreaMes, gastosAreaPeriodo, saudeFinanceira, analiseLimites, saidasLimite, transferencia, repetirValores, seguiaMensal, rendaMensal, acharFixo, feriadoBR, diaUtilBR, IA_INTENCOES, IA_FICHAS, IA_PRODUTOS, iaIntencao, iaProduto, iaValor, iaSimula, iaViva, aportePara, simulaDe, simulaAnos, iaParcelas, iaResponder,
    previsaoMes, livreHoje, possoGastar, desfaz, divideEntrada, tempoMes, iaCoisa, pensaVolta, pensaVez, hojeCabe, nivelDia, proximoLembrete, detectarRecorrentes, cobrancas, horaDeRever, planoDoMes, raioXMes, etapasObjetivo, metaReserva, faixaHistorica, saldoDiario, previsaoAno };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FPEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
