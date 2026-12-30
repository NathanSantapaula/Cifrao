/* Modelos do assistente (o nome no campo de pergunta é um botão): Advisor, conselheiro das finanças, e o especialista só em investimentos, com o nome que a pessoa quiser.
   As respostas de conceito, comparação e conta saem da base própria (base.js, com fontes); as com números do cliente ganham uma leitura (iaLeitura).
   Valor em reais dentro de um texto guardado vai como ⟦123.45⟧ e só vira dinheiro na tela, para o olho fechado valer também nas respostas antigas. */
'use strict';
const IA_CDI_REF = 0.1365; // CDI de referência quando a cotação ainda não chegou (Selic de 13,75%, Copom de 09/12/2026)
const iaModo = () => (S.profile && S.profile.prefs && S.profile.prefs.iaModo === 'invest' ? 'invest' : 'advisor');
const iaMarcaEm = (n) => { const t = `${CFG.marca || 'Cifrão'} ${n}`; return typeof trd === 'function' ? trd(t) : t; }; // o nome escolhido pela pessoa não se traduz; o da marca, sim
const iaModeloNome = (m) => ((m || iaModo()) === 'invest' ? (S.profile && S.profile.prefs && S.profile.prefs.iaInvestNome) || iaMarcaEm('Invest') : iaMarcaEm('Advisor'));
const iaCdi = () => { const c = typeof cotDados === 'function' ? +cotDados().cdi : 0; return c > 0.005 && c < 1 ? { v: c, vivo: true } : { v: IA_CDI_REF, vivo: false }; };
const iaDin = (x) => `⟦${Math.round((+x || 0) * 100) / 100}⟧`;
const iaPc = (x, n) => (x * 100).toLocaleString('pt-BR', { maximumFractionDigits: n == null ? 0 : n }) + '%';
// texto da resposta na tela: escapa, troca ⟦ ⟧ por dinheiro e destaca o rótulo antes dos dois pontos
const iaBcTxt = (t) => iaRealca(esc(iaNoIdioma(String(t).replace(/⟦(-?[\d.]+)⟧/g, (_, n) => brl0(+n))))); // a frase inteira vai ao tradutor antes de ser partida nos destaques
const iaBcPonto = (t0) => { const t = iaNoIdioma(String(t0).replace(/⟦(-?[\d.]+)⟧/g, (_, n) => brl0(+n))); const m = /^([^:]{2,42}):\s(.+)$/.exec(t); return m ? `<b>${iaBcTxt(m[1])}:</b> ${iaBcTxt(m[2])}` : iaBcTxt(t); };

/* ---------- respostas da base ---------- */
const IA_PESSOAL = /\b(meu|minha|meus|minhas|eu|tenho|recebi|posso|aportei|investi|gastei|bati|sobrou)\b/;
const IA_NUM = new Set(['resumo', 'orcamento', 'posso_gastar', 'compra', 'previsao', 'gastos', 'fixos', 'renda', 'sobra', 'mes_passado', 'ano', 'meta', 'carteira', 'proventos', 'patrimonio', 'objetivos', 'aporte', 'reserva', 'guardar', 'perfil']); // respondidas com os números do cliente
const IA_FORA = new Set(['orcamento', 'posso_gastar', 'compra', 'previsao', 'gastos', 'fixos', 'renda', 'sobra', 'divida', 'guardar', 'importar', 'renda_extra', 'resumo', 'mes_passado']); // assuntos do Advisor
const IA_CONCEITO = /o que (e|sao|significa)|como funciona|me explica|explique|explica|diferenca|vale a pena|compensa|\bou\b|\bvs\b|versus|imposto|isent|como (sair|investir|comecar|declarar|economizar|organizar|montar|escolher|analisar|viver)|devo |quitar|e seguro|por que|para que serve|quais os|quando (vale|usar)/;
function iaTemaMsg(id, q) {
  const t = Base.TEMAS[id]; const b = { t: t.t, p: t.p.slice(), c: t.c, f: t.f, rel: t.rel }; const cdi = iaCdi();
  if ((id === 'selic' || id === 'cdi') && cdi.vivo) b.p.unshift(`CDI agora: ${iaPc(cdi.v, 2)} ao ano, pelo Banco Central.`);
  return { ai: t.r, base: b };
}
function iaContasMsg(K) {
  const a = K.itens[0]; const pra = `${K.meses} ${K.meses === 1 ? 'mês' : 'meses'}`; const cdi = iaCdi(); const b = { t: K.tipo === 'comparar' ? 'Qual rende mais, já sem o imposto' : 'Quanto rende, já sem o imposto', p: [], f: ['receita', 'l15588'], rel: ['ir_rf', 'lci_lca', 'fgc'] };
  b.tab = { c: [''].concat(K.itens.map((i) => i.nome)), l: [['Imposto sobre o rendimento'].concat(K.itens.map((i) => (i.aliq ? iaPc(i.aliq, 1) : 'Isento'))), ['Líquido ao ano'].concat(K.itens.map((i) => iaPc(i.liqAno, 2)))].concat(K.valor ? [['Rendimento líquido'].concat(K.itens.map((i) => iaDin(i.r.liquido))), ['Total no fim'].concat(K.itens.map((i) => iaDin(i.r.total)))] : []) };
  const empate = K.tipo === 'comparar' && Math.abs(a.liqAno - K.itens[1].liqAno) < 0.0005;
  const ai = K.tipo === 'render' ? (K.valor ? `Em ${pra}, ${iaDin(K.valor)} renderiam cerca de ${iaDin(a.r.liquido)} líquidos, somando ${iaDin(a.r.total)}.` : `${a.nome} equivale a ${iaPc(a.liqAno, 2)} ao ano já sem o imposto, em ${pra}.`)
    : empate ? `Em ${pra}, os dois empatam depois do imposto. Decida pela garantia e pela liquidez.` : `Em ${pra}, o que mais rende depois do imposto é ${a.nome}: ${iaPc(a.liqAno, 2)} ao ano, contra ${iaPc(K.itens[1].liqAno, 2)} de ${K.itens[1].nome}.`;
  K.itens.forEach((i) => { if (i.equivale) b.p.push(`Taxa equivalente: um CDB precisaria pagar ${String(i.equivale).replace('.', ',')}% do CDI para empatar com ${i.nome}.`); });
  if (K.itens.some((i) => i.isento && i.aliq === 0 && !/Deb/.test(i.nome))) b.p.push('Emissão: a isenção vale para títulos emitidos até 31/12/2026. Depois disso, o imposto é de 5%.');
  if (!K.prazoDito) b.p.push('Prazo: usei 24 meses, porque você não disse. O imposto muda com o prazo.');
  b.c = `Conta feita com o CDI ${cdi.vivo ? 'de hoje' : 'de referência'}, ${iaPc(cdi.v, 2)} ao ano, sem mudar até o fim. É uma simulação, não uma promessa.`;
  return { ai, base: b };
}
function iaComparaMsg(ids) {
  const xs = ids.slice(0, 3); const N = xs.map((i) => Base.TEMAS[i]); const nomes = N.map((t) => t.t); const lista = nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1];
  return { ai: `Não há um melhor para todo mundo entre ${lista}. A escolha depende de quando você vai usar o dinheiro, de quanta oscilação aceita e do imposto no seu prazo.`,
    base: { t: 'Lado a lado', tab: { c: [''].concat(nomes), l: Base.FICHA.map((f, k) => [f].concat(N.map((t) => t.a[k]))) }, p: [], c: 'Para uma escolha com o seu perfil e as suas metas, fale com o assessor.', f: [...new Set(N.flatMap((t) => t.f))].slice(0, 4), rel: xs } };
}
// q: pergunta; id: intenção do engine. Devolve os campos da mensagem ou null (segue o caminho de sempre)
function iaBaseResp(q, id) {
  const inv = iaModo() === 'invest'; if (inv && q === IVT_MEU) return ivtMeu(); const qn = E.norm(q); const exato = Object.keys(Base.TEMAS).find((k) => Base.TEMAS[k].t === q); if (exato) return iaTemaMsg(exato, q);
  const pedeIndica = !IA_FORA.has(id) && !/o que (e|sao)|como funciona|diferenca/.test(qn) && /\b(qual|quais|que|melhor|melhores|indica|indique|recomenda|recomende|sugere)\b.*\b(acao|acoes|fii|fiis|fundos?|ativos?|cripto|criptomoeda|cdb|papel|papeis|investimentos?)\b.*\b(compro|comprar|invisto|investir|aplico|aplicar|agora|hoje|subir|escolho)\b|\b(me )?(indica|indique|recomenda|recomende|sugere)\b/.test(qn) || /\b(devo|posso) comprar\b.*\b(acao|acoes|fii|cripto|bitcoin)\b|\b(acao|acoes|fii|fiis|cripto) (devo|eu devo|posso) comprar\b/.test(qn);
  const K = Base.contas(q, { cdi: iaCdi().v, ano: NOW_Y, valor: E.iaValor(q.replace(/\d+(?:,\d+)?\s*%/g, ' ').replace(/\b\d+\s*(anos?|mes(es)?|dias?)\b/gi, ' ')) }); if (K) return iaContasMsg(K);
  const conceito = IA_CONCEITO.test(qn); const pessoal = IA_PESSOAL.test(qn); const cit = Base.citados(q); const L = Base.buscar(q, inv ? 'inv' : null); const top = L[0];
  if (pedeIndica || (id === 'recomendar' && !(top && top.n >= Base.CERTO))) return { ai: `Não indico ativos nem prevejo rentabilidade: isso depende do seu perfil e é conversa para ter com o ${CFG.consultor}. O que dá para fazer é chegar lá sabendo comparar.`, base: { t: 'O que olhar antes de escolher', p: ['Prazo: quando você vai precisar do dinheiro.', 'Garantia: quem paga se algo der errado.', 'Imposto: compare sempre o rendimento líquido.', 'Liquidez: em quantos dias o dinheiro volta.', 'Risco: quanto pode cair e se você aguenta esperar.'], c: 'Se prometerem ganho alto e garantido, desconfie.', f: ['cvm'], rel: ['perfil', 'diversificar', 'golpes'], assessor: true } };
  if (cit.length > 1 && conceito) return iaComparaMsg(cit);
  if (IA_NUM.has(id) && (pessoal || !conceito) && !(inv && IA_FORA.has(id)) && !(inv && !pessoal && top && top.n >= Base.CERTO)) return null;
  if (top && top.n >= Base.CERTO && (inv || conceito || !IA_NUM.has(id))) return iaTemaMsg(top.id, q);
  if (inv && IA_FORA.has(id)) return { ai: `Aqui eu cuido só de investimentos. Para gastos, orçamento e dívidas, quem responde é o ${iaModeloNome('advisor')}.`, base: { p: [], f: [], rel: ['comecar', 'reserva'].filter((x) => Base.TEMAS[x].m === 'inv'), trocar: q } };
  return null;
}
/* ---------- o analista (analista.js): perguntas sobre os números da pessoa, em qualquer combinação de o que, com o quê e quando ---------- */
function anCtx() {
  const L = Object.values(S.plans || {}).flatMap((p) => p.lancamentos || []), r = S.anCtx; if (r && r.n === L.length && r.p === S.plan) return r.c; const c = new Map(); L.forEach((l) => { if (l.desc && l.valor > 0) c.set(l.desc, 1); });
  S.anCtx = { n: L.length, p: S.plan, c: { hoje: { ano: NOW_Y, mes: NOW_M, dia: HOJE_DIA() }, areas: [...new Set(iaxAreas().concat(L.map((l) => l.area).filter(Boolean)))], lojas: [...c.keys()].slice(-600) } }; return S.anCtx.c;
}
function anDados(d) {
  IAQ_C = {}; const h = iaqHoje(), prim = Math.min(h, (iaqAnos()[0] || NOW_Y) * 12), v = (m, i) => iaqVal(m, i) || 0, fech = [1, 2, 3, 4, 5, 6].map((k) => h - k).filter((i) => i >= prim && (v('entradas', i) > 0 || v('gastos', i) > 0)), md = (m) => (fech.length ? E.r2(fech.reduce((t, i) => t + v(m, i), 0) / fech.length) : v(m, h)), cats = {};
  const L = d.C ? E.livreHoje({ C: d.C, hoje: { ano: d.ano, mes: d.mes, dia: d.dia } }) : {}, g = ((d.obj && d.obj.itens) || []).filter((x) => x.falta > 0), foco = g.find((x) => x.id === S.profile.objetivoFoco) || g[0], sob = E.r2(md('entradas') - md('gastos'));
  return { hoje: { ano: d.ano, mes: d.mes, dia: d.dia }, primeiro: prim, mes: iaqVal, cats: (a, b) => cats[`${a}-${b}`] || (cats[`${a}-${b}`] = iaqCats({ a, b })), lanc: iaqAnos().flatMap((y) => (S.plans[y].lancamentos || []).filter((l) => String(l.data || '').slice(0, 4) === String(y) && +l.valor > 0).map((l) => ({ data: String(l.data).slice(0, 10), valor: +l.valor, area: l.area || 'Outros', desc: l.desc || '', forma: l.forma || '' }))),
    limites: (S.plan.settings && S.plan.settings.limites) || {}, itens: d.cart ? d.cart.itens.filter((i) => i.valor > 0) : [], saldo: v('patrimonio', h), aporte: md('investido'), sobraMedia: sob, rendaMedia: md('entradas'), gastoMedio: md('gastos'), metaMes: d.C ? +(d.C.metaAporteMes || [])[d.mes] || 0 : 0, metaAno: +(S.plan.settings && S.plan.settings.metaInvAno) || 0, porDia: L.porDia || 0, diasRestantes: L.diasRestantes || 1, cdi: iaCdi().v, idade: basIdade(), contas: typeof basContas === 'function' ? basContas(d.mes).itens : [], ativos: typeof ativoMercado === 'function' ? (S.plan.ativos || []).map((a) => { const m = ativoMercado(a); return { nome: a.nome, custo: +m.custo || 0, valor: +m.mercado || 0, fonte: m.fonte }; }) : [], saude: d.C && typeof basSaude === 'function' && S.C ? basSaude(d.mes) : null, lembretes: lbLista().map((l) => ({ t: l.t, q: lbQuando(l), p: E.proximoLembrete(l, new Date()) })).filter((l) => l.p).sort((a, b) => a.p - b.p), sonho: foco ? { nome: objNomeDe(foco), falta: foco.falta, valor: +foco.valor || 0 } : null };
}
// devolve os campos da mensagem ({ ai, base, vis }) ou null: quem segue é o caminho de sempre
// a idade guardada (AAAA): do que a pessoa disse na conversa
function anGuardaIdade(n) { S.profile.nascimento = String(NOW_Y - n); S.profile.dadosEm = new Date().toISOString(); touch('profile'); }
function anResp(q, d, antes) {
  if (typeof Analista === 'undefined' || !S.plan) return null; const c = anCtx(), u = S.anUlt, o = Analista.entende(q, Object.assign({}, c, { espera: !!S.iaIdadeQ, antes: !antes ? null : u && u.q === antes ? u.o : Analista.antes(antes, c) })); if (!o || (iaModo() === 'invest' && !Analista.INV.has(o.op))) return null;
  S.anUlt = { q, o: o.op === 'mudou' && u && u.q === antes ? u.o : o.met ? o : null }; // "e em outubro?", "por quê?": a conversa continua do que foi respondido
  // a conta depende da idade: antes de responder, o Cifrão pergunta (uma vez; "Agora não" vale por sete dias) e depois volta à pergunta
  if (o.op === 'idade') { const qa = S.iaIdadeQ; S.iaIdadeQ = null; iaEstado().msgs.forEach((m) => { if (m.viva && m.viva.k === 'idade') m.viva.feito = true; }); if (o.n) anGuardaIdade(o.n); else S.profile.idadeDepois = hojeISO(); touch('profile'); const v = qa && anResp(qa, d, antes); if (v) { S.anUlt = null; return v; } }
  else S.iaIdadeQ = null;
  if (o.op === 'renda' && o.atual && basIdade() == null && o.atual >= 18) anGuardaIdade(o.atual);
  if (Analista.pedeIdade(o) && basIdade() == null && (Date.now() - Date.parse(S.profile.idadeDepois || 0)) / 864e5 > 7) { S.iaIdadeQ = q; return { ai: 'Boa pergunta, e a resposta muda com a sua idade. Quantos anos você tem?', viva: { k: 'idade', m: 35 } }; }
  if (o.op === 'explica' && iaNuvemOk()) return null; // com a nuvem permitida, ela tem a conversa inteira e explica melhor
  if (o.op === 'tema') return iaTemaMsg(o.tema, q);
  if (o.op === 'rende' && !o.poup) { const K = Base.contas(`${o.prod || 'cdb'} 100% do CDI ${/\d\s*(anos?|mes|meses|dias)\b/.test(E.norm(q)) ? q : o.mensal ? 'em 1 mes' : 'em 12 meses'}`, { cdi: iaCdi().v, ano: NOW_Y, valor: o.valor }); if (!K) return null; const m = iaContasMsg(K); m.base.p.unshift('Taxa: usei 100% do CDI. Diga a sua, como "CDB a 110% do CDI", e eu refaço.'); return m; }
  const r = Analista.responde(o, anDados(d), idiomaAtual() !== 'pt'); if (!r) return null; const b = { p: r.p || [], passo: r.passo || '', c: r.c || '', f: r.f || [], rel: r.rel || [], assessor: r.assessor }; return Object.assign({ ai: r.ai }, b.p.length || b.passo || b.c || b.assessor ? { base: b } : {}, r.vis ? { vis: r.vis } : {});
}
// sem resposta certa no modelo de investimentos (e sem nuvem): os assuntos mais próximos
function iaBasePerto(q) {
  const L = Base.buscar(q, 'inv').slice(0, 3).map((x) => x.id); const rel = L.concat(['comecar', 'selic', 'alocacao', 'ir_rf']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
  return { ai: L.length ? 'Não tenho uma resposta segura para isso, e prefiro não inventar. Veja se um destes assuntos ajuda.' : 'Isso foge do que eu estudo, que é só investimentos. Posso começar por um destes assuntos.', base: { p: [], f: [], rel, assessor: true } };
}

// resposta da nuvem sobre assunto técnico: leva embaixo as fontes oficiais dos temas que foram com a pergunta
function iaFontesDe(q, id) {
  const inv = iaModo() === 'invest'; const L = Base.buscar(q, inv ? 'inv' : null).filter((x) => x.n >= (inv ? 1.5 : Base.CERTO)).slice(0, 3).map((x) => Base.TEMAS[x.id]); if (!L.length || (!inv && IA_NUM.has(id) && !IA_CONCEITO.test(E.norm(q)))) return {};
  return { base: { p: [], f: [...new Set(L.flatMap((t) => t.f))].slice(0, 4), rel: [], assunto: true } };
}
// aviso fixo embaixo do campo de pergunta (pedido do Nathan)
const iaErroHtml = () => `<p class="ia-erro keep">O ${esc(CFG.marca || 'Cifrão')} é uma IA e pode cometer erros.</p>`;

/* ---------- leitura dos números do cliente (Advisor) ---------- */
const IA_TEMA_DE = { reserva: 'reserva', divida: 'dividas', guardar: 'orcamento', dicas: 'cortar', perfil: 'perfil', investir: 'comecar', renda_extra: null };
function iaLeitura(r, d) {
  const C = d.C; const id = r.id; const p = []; let passo = ''; if (/vazio|sem_dados|plano|_sem$/.test(r.chave) || id === 'nao_entendi') return null;
  if (IA_TEMA_DE[id] && !/perfil$/.test(r.chave)) { const t = Base.TEMAS[IA_TEMA_DE[id]]; return { p: t.p.slice(0, 5), c: t.c, f: t.f, rel: t.rel }; }
  if (!C) return null; const m = d.mes; const v = (a, i) => +((a || [])[i]) || 0; const ent = v(C.receita, m); const gas = v(C.despesas, m); const orc = v(C.orcamento, m); const sobra = ent - gas;
  const dias = new Date(d.ano, m + 1, 0).getDate(); const faltam = Math.max(1, dias - d.dia + 1); const areas = Object.entries(d.areas || {}).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
  const ANT = m > 0 ? MES_LONGO[m - 1] : ''; const gAnt = m > 0 ? v(C.despesas, m - 1) : 0;
  const poupa = () => { if (ent > 0) p.push(`Taxa de poupança: ${iaPc(Math.max(0, sobra / ent))} do que entrou ficou com você. A referência é 20%.`); };
  const maior = () => { if (areas[0] && gas > 0) p.push(`Maior gasto: ${areas[0][0]}, com ${iaDin(areas[0][1])}, ${iaPc(areas[0][1] / gas)} do total.`); };
  const limite = () => { if (orc > 0) p.push(gas <= orc ? `Orçamento: ${iaPc(gas / orc)} usado. Restam ${iaDin(orc - gas)}, ou ${iaDin((orc - gas) / faltam)} por dia.` : `Orçamento: passou ${iaDin(gas - orc)} do limite.`); };
  const antes = () => { if (gAnt > 0) p.push(`Comparação: ${ANT} fechou com ${iaDin(gAnt)} em gastos.`); };
  switch (id) {
    case 'resumo': case 'sobra': case 'renda': poupa(); maior(); limite(); antes();
      passo = sobra < 0 ? `Segure ${areas[0] ? areas[0][0] : 'o maior gasto'} até o fim do mês e confira se falta anotar alguma entrada.` : d.disp && d.disp.disponivel > 0 ? `Você tem ${iaDin(d.disp.disponivel)} que ainda não foram investidos. Decida o destino antes de o mês acabar.` : ent > 0 && sobra / ent < 0.2 ? 'Tente separar o dinheiro de guardar no dia em que a renda entra.' : ''; break;
    case 'gastos': case 'fixos': areas.slice(0, 4).forEach(([a, x]) => p.push(`${a}: ${iaDin(x)}, ${iaPc(x / Math.max(1, gas))} do total.`)); antes();
      if (areas[0]) passo = `Cortar 10% de ${areas[0][0]} liberaria ${iaDin(areas[0][1] * 0.1)} por mês, ou ${iaDin(areas[0][1] * 1.2)} em um ano.`; break;
    case 'orcamento': case 'posso_gastar': case 'previsao': limite(); if (gas > 0) p.push(`Ritmo: ${iaDin(gas / Math.max(1, d.dia))} por dia até aqui.`); maior(); antes(); passo = orc > 0 && gas / orc > d.dia / dias + 0.05 ? 'Você gasta mais rápido do que o mês anda. Deixe as compras maiores para o mês que vem.' : ''; break;
    case 'aporte': case 'meta': { const meta = v(C.metaAporteMes, m); const ap = v(C.aplicado, m); if (meta > 0) p.push(`Meta do mês: ${iaDin(ap)} de ${iaDin(meta)}, ${iaPc(Math.min(9.99, ap / meta))}.`); let n = 0; let t = 0; for (let i = 0; i <= m; i++) { const x = v(C.aplicado, i); if (x > 0) { n++; t += x; } } if (n) p.push(`No ano: ${n} ${n === 1 ? 'mês' : 'meses'} com aporte, ${iaDin(t)} no total.`); poupa(); passo = 'Antes de aumentar o risco, confira se a sua reserva cobre de 3 a 6 meses de gastos.'; break; }
    case 'carteira': { const K = (d.cart && d.cart.itens) || []; K.filter((i) => i.pctAlvo > 0 || i.alvo > 0).sort((a, b) => Math.abs(b.desvio) - Math.abs(a.desvio)).slice(0, 4).forEach((i) => p.push(`${i.nome}: ${Math.abs(i.desvio).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} pontos ${i.desvio < 0 ? 'abaixo' : 'acima'} do alvo.`)); if (p.length) passo = 'Use o próximo aporte para completar o que está abaixo. Assim você equilibra sem vender nada.'; break; }
    case 'patrimonio': case 'ano': { const a = v(C.patrimonio, 0); const b = v(C.patrimonio, m); if (a > 0 && m > 0) p.push(`No ano: ${b >= a ? 'cresceu' : 'caiu'} ${iaDin(Math.abs(b - a))}, ${iaPc(Math.abs(b / a - 1), 1)}.`); if (gas > 0 && b > 0) p.push(`Fôlego: cobre ${(b / gas).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} meses dos gastos deste mês.`); break; }
    case 'objetivos': ((d.obj && d.obj.itens) || []).slice(0, 4).forEach((g) => { if (+g.valor > 0) p.push(`${objNomeDe(g)}: ${iaPc(g.progresso || 0)} alcançado. Faltam ${iaDin(g.falta)}.`); }); passo = p.length ? 'Reveja os prazos quando a renda mudar: um aporte um pouco maior costuma adiantar meses.' : ''; break;
    default: return null;
  }
  return p.length ? { p, passo, f: [], rel: [] } : null;
}

/* ---------- na tela ---------- */
function iaBcHtml(m) {
  const b = m.base; if (!b) return '';
  const tab = b.tab ? `<div class="ibc-tab" tabindex="0" role="region" aria-label="${esc(b.t || 'Comparação')}"><table><thead><tr>${b.tab.c.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.tab.l.map((l) => `<tr>${l.map((c, k) => (k ? `<td>${iaBcTxt(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const fontes = (b.f || []).map((k) => Base.BC_FONTES[k]).filter(Boolean);
  return `<div class="ibc">${b.t ? `<b class="ibc-t">${esc(b.t)}</b>` : ''}${tab}${b.p && b.p.length ? `<ul class="ibc-p">${b.p.map((x) => `<li><span>${iaBcPonto(x)}</span></li>`).join('')}</ul>` : ''}
    ${b.c ? `<p class="ibc-c">${icn('alerta')}<span>${iaBcTxt(b.c)}</span></p>` : ''}${b.passo ? `<p class="ibc-c passo">${icn('seta_d')}<span><b>Próximo passo</b> ${iaBcTxt(b.passo)}</span></p>` : ''}
    ${b.trocar ? `<button class="btn sm" data-act="ia-modelo" data-v="advisor" data-q="${esc(b.trocar)}">Perguntar ao ${esc(iaModeloNome('advisor'))}</button>` : ''}${b.assessor ? '<button class="btn sm" data-act="contact">Falar com o assessor</button>' : ''}
    ${fontes.length ? `<p class="ibc-f"><small>${b.assunto ? 'Fontes oficiais sobre o assunto' : `Fontes, conferidas em ${Base.BC_EM}`}</small>${fontes.map(([n, u]) => `<a href="${esc(u)}" ${ext}>${esc(n)}</a>`).join('')}</p>` : ''}</div>`;
}
// sugestões do modelo de investimentos: [pergunta, ícone, cor]
const IA_INV_MQ = [[['O que é CDB?', 'banco', '#3E6BFF'], ['LCI ou CDB: qual rende mais?', 'pizza', '#2FB57A'], ['Como funciona o FGC?', 'escudo', '#F5A623'], ['Quanto de imposto no CDB?', 'doc_linhas', '#FF7A59'], ['O que é a taxa Selic?', 'barras', '#B06BFF']],
  [['Como começar a investir?', 'bandeira', '#2FB57A'], ['Ações ou fundos imobiliários?', 'tendencia', '#3E6BFF'], ['Como viver de renda?', 'moeda', '#F5A623'], ['O que é ETF?', 'globo', '#B06BFF'], ['PGBL ou VGBL?', 'cal', '#FF5A8A']],
  [['Por que o meu Tesouro caiu? É a marcação a mercado?', 'alerta', '#FF7A59'], ['Como diversificar?', 'conexao', '#2FB57A'], ['Quais são os sinais de golpe?', 'cadeado', '#FF5A8A'], ['CDB 110% do CDI ou LCI 92% do CDI?', 'medidor', '#3E6BFF'], ['Como declarar investimentos?', 'doc', '#B06BFF']]];
const iaInvFichas = () => { const u = iaEstado().msgs.slice().reverse().find((m) => m.de === 'ia'); const rel = u && u.base && u.base.rel && u.base.rel.length ? u.base.rel : null; return rel ? rel.map((k) => Base.TEMAS[k].t) : iaModo() === 'invest' ? IA_INV_MQ.map((l) => l[0][0]).concat('Como diversificar?') : null; };

// escolher modelo: dois personagens vivos, cada um com o seu assunto e as suas perguntas. Tocar num deles põe em foco (cor da folha, perguntas e botão mudam); o botão ou uma pergunta troca
const IA_MOD = { advisor: { f: 'cifrao', a: 'O seu dinheiro', d: 'Gastos, metas e sonhos', q: ['Quanto posso gastar hoje?', 'Quanto posso investir?', 'Onde mais gastei?'] }, invest: { f: 'lampada', a: 'O mercado', d: 'Produtos, impostos e risco', q: ['Como começar a investir?', 'CDB 110% do CDI ou LCI 92% do CDI?', 'Como diversificar?'] } };
function iaModelosHtml(foco) {
  const at = iaModo(), f = foco || at, n = Object.values(Base.TEMAS).filter((t) => t.m === 'inv').length;
  const carta = (m) => `<button type="button" class="iam-c m-${m}" data-iam="${m}" role="radio" aria-checked="${m === f}"><i class="lz" aria-hidden="true"></i><span class="cif"${m === 'invest' ? ' data-acesa' : ''} aria-hidden="true">${bvCif(IA_MOD[m].f, '#FFFFFF')}</span>${m === at ? '<em>Em uso</em>' : ''}<small>${IA_MOD[m].a}</small><b data-iam-n="${m}">${esc(iaModeloNome(m))}</b><span class="d">${IA_MOD[m].d}</span></button>`;
  return `<button class="bas-gp-fundo" data-act="ia-modelos-x" aria-label="Fechar"></button><div class="bas-gp-f" data-foco="${f}"><i class="bas-gp-alca" aria-hidden="true"></i>
    <header class="iam-h"><button type="button" data-act="ia-modelos-x" aria-label="Fechar">${icn('x')}</button><b>Com quem você quer falar?</b><button type="button" data-act="ia-modelo-nome" class="iam-ed" aria-label="Mudar o nome do especialista">${icn('lapis')}</button></header>
    <div class="iam2" role="radiogroup" aria-label="Modelo">${carta('advisor')}${carta('invest')}</div>
    <form class="iam-f" hidden><label for="iam-nome">Nome do especialista</label><span><input id="iam-nome" maxlength="24" autocomplete="off" value="${esc(iaModeloNome('invest'))}"><button type="submit" class="btn primary">Salvar</button></span></form>
    <div class="iam-q">${IA_MOD[f].q.map((q, i) => `<button type="button" style="--i:${i}" data-act="ia-modelo" data-v="${f}" data-q="${esc(q)}">${esc(q)}${icn('seta_d')}</button>`).join('')}</div>
    <button type="button" class="iam-go" data-act="ia-modelo" data-v="${f}"><span>${f === at ? 'Continuar com' : 'Conversar com'} ${esc(iaModeloNome(f))}</span></button>
    <p class="iam-p">${f === 'invest' ? `${n} temas de fontes oficiais, como CVM, Banco Central e B3. Não indica ativos.` : 'Responde com os seus números. Não indica ativos.'}</p></div>`;
}
function iaModelosAbrir() {
  document.querySelector('.iam-w')?.remove(); const w = document.createElement('div'); w.className = 'bas-gp bas-pp iam-w'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', 'Escolher modelo');
  w.innerHTML = iaModelosHtml(); document.body.appendChild(w); if (typeof basSom === 'function') basSom('abre'); if (typeof basGpArrastar === 'function') basGpArrastar(w);
  w.addEventListener('submit', (e) => { e.preventDefault(); e.stopPropagation(); const v = w.querySelector('#iam-nome').value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); if (v && v !== `${CFG.marca || 'Cifrão'} Invest`) S.profile.prefs.iaInvestNome = v; else delete S.profile.prefs.iaInvestNome; touch('profile'); w.innerHTML = iaModelosHtml(); render(); });
  w.addEventListener('click', (e) => { const b = e.target.closest('[data-iam]'); if (!b) return; const m = b.dataset.iam, fl = w.querySelector('.bas-gp-f'); if (fl.dataset.foco === m) return iaModeloTrocar(m); // o segundo toque já entra
    const novo = document.createElement('div'); novo.innerHTML = iaModelosHtml(m); fl.dataset.foco = m; w.querySelector('.iam-f').hidden = true; /* trocou de personagem: a caixa do nome sai */ w.querySelectorAll('[data-iam]').forEach((x) => x.setAttribute('aria-checked', x === b)); for (const k of ['.iam-q', '.iam-go', '.iam-p']) w.querySelector(k).replaceWith(novo.querySelector(k)); // só o que muda: os dois personagens seguem vivos
    if (typeof basSom === 'function') basSom('cor'); if (typeof basVibra === 'function') basVibra(8); if (window.Cifrao) Cifrao.expressao(b.querySelector('.cifrao'), m === 'invest' ? 'lampada-acende' : 'wink'); });
  w.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); iaModelosFechar(); } });
  requestAnimationFrame(() => { w.classList.add('on'); w.querySelector('.iam-c[aria-checked="true"]').focus({ preventScroll: true }); });
}
function iaModelosFechar() { const w = document.querySelector('.iam-w'); if (!w) return; w.classList.remove('on'); w.classList.add('sai'); setTimeout(() => w.remove(), 300); const b = document.querySelector('.bas-iax-mod'); if (b) b.focus({ preventScroll: true }); }
function iaModeloTrocar(v, q) {
  const novo = v === 'invest' ? 'invest' : 'advisor'; iaModelosFechar(); if (novo === iaModo()) { if (q) iaEnviar(q); return; }
  if (iaEstado().pend) { toast('Espere a resposta terminar para trocar de modelo.'); return; }
  iaNovoChat(); S.profile.prefs.iaModo = novo; S.iaMais = false; touch('profile'); if (typeof basSom === 'function') basSom('toque'); render(); if (q) iaEnviar(q); // cada modelo tem a sua conversa; a anterior fica no histórico
}
