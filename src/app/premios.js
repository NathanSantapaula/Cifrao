/* Prêmios por usar o app: peças do Seu Cifrão e widgets que se abrem com metas de verdade (E.PREMIOS e E.premios, testados).
   O que foi ganho fica em S.profile.premios = { id: 'AAAA-MM-DD' } e nunca volta atrás; S.profile.premNovos guarda o que a pessoa ainda não viu.
   premSync roda no fim do render(): dá o que foi alcançado e avisa numa pílula, com o atalho para usar na hora. */
'use strict';

const PREM_WIDGET = { 'w-ceu': ['ceu', 'Seu céu'], 'w-medalhas': ['medalhas', 'Suas medalhas'], 'w-marco': ['marco', 'Próximo marco'] };
const PREM = { em: 0 };
function premDados() {
  const ps = Object.values(S.plans || {}).filter(Boolean), C = S.C, ult = S.year === NOW_Y ? NOW_M : 12, T = trilhaDados();
  return {
    gastos: ps.reduce((t, p) => t + (p.lancamentos || []).filter((l) => +l.valor > 0).length, 0),
    limite: C.orcamento.filter((o, i) => i < ult && o > 0 && C.despesas[i] > 0 && C.despesas[i] <= o).length, // só meses já fechados
    passos: T.itens.length ? T.feitas / T.itens.length * 100 : 0,
    sonhos: (S.profile.objetivos || []).length, sonhoPct: Math.max(0, ...objAnalise().itens.map((g) => Math.round((g.progresso || 0) * 100))),
    seq: basSeqDados().Q.maior, proventos: ps.reduce((t, p) => t + (p.ativos || []).reduce((u, a) => u + (a.pr || []).reduce((w, v) => w + (+v || 0), 0), 0), 0) > 0 ? 1 : 0,
    mesesProv: Object.keys(S.plans || {}).reduce((t, y) => t + [...Array(12).keys()].filter((i) => (+y < NOW_Y || (+y === NOW_Y && i <= NOW_M)) && ((S.plans[y] || {}).ativos || []).reduce((u, a) => u + (+(a.pr || [])[i] || 0), 0) > 0).length, 0), // meses em que caiu algum provento
    patrimonio: Math.max(0, C.patrimonio[Math.min(11, ult)] || 0) / moK(), // os marcos são em reais
  };
}
const premTodos = () => E.premios(premDados(), S.profile.premios);
// quanto falta, em palavras: "4 de 10 anotados"
const premFalta = (p) => p.un === 'reais' ? `${brlP(Math.floor(p.tem)).replace(/,\d+$/, '')} de ${brlP(p.meta).replace(/,\d+$/, '')}` : p.un === '%' ? `${Math.floor(p.tem)}% de ${p.meta}%` : `${Math.floor(p.tem)} de ${p.meta}${p.un ? ` ${p.un}` : ''}`;
// o prêmio mais perto de sair, entre os pedidos
const premPerto = (P, ids) => ids.map((id) => P[id]).filter((p) => p && !p.ok).sort((a, b) => b.pct - a.pct)[0] || null;

function premSync() {
  if (!S.profile || S.screen !== 'app' || !S.C || !modoBasico() || Date.now() - PREM.em < 3000) return; PREM.em = Date.now();
  const P = premTodos(), pr = S.profile, estreia = !pr.premios, g = pr.premios = pr.premios || {}, hoje = new Date().toISOString().slice(0, 10), novos = Object.keys(P).filter((id) => P[id].ok && !g[id]);
  if (!novos.length) { if (estreia) touch('profile'); return; }
  novos.forEach((id) => { g[id] = hoje; }); pr.premNovos = [...new Set((pr.premNovos || []).concat(novos))]; touch('profile');
  if (estreia) return; // quem já usava o app recebe tudo o que já alcançou sem uma fila de avisos: fica marcado como novo na tela
  const id = novos[0], w = PREM_WIDGET[id], it = !w && (PC_ITENS.find((x) => x[1] === id) || PC_PECAS.find((x) => `${x[0]}-${x[1]}` === id)), daF = it && !PC_ITENS.includes(it), ct = CCR_ARTE.find((x) => x[2] === id);
  setTimeout(() => { if (document.querySelector('.bas-gp, .bas-pp, .bas-wr, dialog[open]')) return; basSom('conquista');
    toastAcao(novos.length > 1 ? `Você ganhou ${novos.length} itens novos` : w ? `Widget novo: ${w[1]}` : ct ? `Relevo novo para o seu cartão: ${ct[1]}` : `Seu Cifrão ganhou: ${it ? it[2] : 'uma peça'}`, 'Ver', () => (w && novos.length < 2 ? basGaleria(w[0]) : ct && novos.length < 2 && basGastoInsts().length ? (CCR.aba = 'arte', basAbrir('cartao-estilo', { id: basGastoInsts()[0].k })) : (S.pcForma = daF ? it[0] : 'cifrao', S.basPcLugar = it && !daF ? it[0] : 'olhos', basAbrir('config-cif')))); }, 1400);
}
const premVisto = (id) => { const L = S.profile.premNovos || []; if (!L.includes(id)) return; S.profile.premNovos = L.filter((x) => x !== id); touch('profile'); };
