/* Múltiplos objetivos: catálogo (ícone e cor por tipo), tela "Meus objetivos" no painel e card multi-metas da Visão geral.
   Dados em S.profile.objetivos = [{ id, tipo, nome, valor, ano, pct }] (perfil: Supabase ou navegador).
   pct = fatia do patrimônio e do aporte mensal reservada para o objetivo. Cálculos em E.analiseObjetivos / E.sugerirDivisao. */
'use strict';

const OBJ_ICONES = {
  independencia: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M19.1 16.1l-.2-1.1-.5-1.1-.6-1-.8-.8-.7-.7-1-.6-1-.4-1.1-.3-1.3-.1-1.1 .1-1 .2-1 .5-1 .5-.8 .8-.9 .9-.5 1-.5 1-.2 1 0 .5 .1 .3 .1 .2 .3 .2 .2 0 12.8 0 .3-.1 .3-.3 .1-.3z"/><path fill-opacity=".42" d="M13.3 3.9l-.4-.5-.4-.2-.5-.1-.7 .2-.5 .4-.2 .4-.1 .7 .2 .5 .4 .5 .4 .2 .5 .1 .7-.2 .5-.4 .2-.4 .1-.7zM6.2 7.7l-.3-.3-.7-.3-.7 .1-.4 .2-.3 .3-.3 .7 .1 .7 .2 .4 .3 .3 .7 .3 .4 0 .7-.3 .3-.3 .3-.7-.1-.7zM20.2 7.7l-.5-.4-.5-.2-.7 .1-.4 .2-.3 .3-.3 .7 .1 .7 .2 .4 .5 .4 .5 .2 .4 0 .7-.3 .3-.3 .3-.7-.1-.7zM21.8 21l.4-.1 .3-.3 .1-.4 .1-.6-.1-.4-.3-.3-.5-.3-.4-.1-18.8 0-.4 .1-.5 .3-.3 .5-.1 .4 .1 .4 .3 .5 .5 .3 .4 .1 18.8 0z"/></g>'),
  aposentadoria: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M9.1 5.6l-.5 .1-.3 .3-.2 .5 .1 .4 2.8 5.1-2.8 4.9-.1 .5 .1 .4 .2 .3 .2 .2 .5 .1 5.8 0 .5-.1 .3-.3 .1-.3 .1-.3-.1-.3-2.8-5.1 2.8-4.9 .1-.5-.1-.4-.3-.4-.5-.2z"/><path fill-opacity=".42" d="M18.4 4.5l.6-.2 .3-.3 .2-.4 .1-.4-.1-.4-.2-.4-.3-.3-.6-.2-12.8 0-.4 .1-.4 .2-.2 .4-.1 .4 0 .6 .2 .4 .5 .4 .4 .1zM18.4 22.1l.4-.1 .5-.4 .2-.4 .1-.4-.1-.4-.2-.4-.5-.4-.4-.1-12.8 0-.4 .1-.4 .2-.2 .4-.1 .4 0 .4 .2 .6 .5 .4 .4 .1z"/></g>'),
  imovel: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M6.9 2.2l-1 .3-.8 .6-.6 .8-.3 1 0 13.7 .2 1 .1 .5 .3 .4 .7 .7 .9 .4 1 .2 2.8 0 0-5.1 .1-.5 .4-.4 .4-.2 1.8 0 .3 .1 .3 .2 .2 .3 .1 .3 0 5.3 3.3 0 1-.3 .8-.6 .3-.4 .3-.4 .3-1 0-13.7 0-.5-.3-1-.6-.8-.4-.3-.4-.3-1-.3zM14.5 4.6l1.2 .1 .5 .1 .6 .4 .3 .6 .1 .6 0 1.1 0 .4-.2 .4-.2 .3-.3 .3-.4 .1-.6 .1-1.1 0-.4 0-.4-.2-.3-.2-.3-.3-.1-.4-.1-.5 0-1.1 .1-.7 .3-.5 .3-.3 .5-.2zM14.5 9.2l1.2 .1 .5 .1 .6 .4 .3 .6 .1 .6 0 1.1 0 .4-.2 .4-.2 .3-.3 .3-.4 .1-.6 .1-1.1 0-.4 0-.4-.2-.3-.2-.3-.3-.1-.4-.1-.5 0-1.1 .1-.7 .3-.5 .3-.3 .5-.2zM8.5 4.6l1.2 .1 .5 .1 .6 .4 .3 .6 .1 .6 0 1.1 0 .4-.2 .4-.2 .3-.3 .3-.4 .1-.6 .1-1.1 0-.4 0-.4-.2-.3-.2-.3-.3-.1-.4-.1-.5 0-1.1 .1-.7 .2-.4 .4-.4 .5-.2zM8.5 9.2l1.2 .1 .5 .1 .6 .4 .3 .6 .1 .6 0 1.1 0 .4-.2 .4-.2 .3-.3 .3-.4 .1-.6 .1-1.1 0-.4 0-.4-.2-.3-.2-.3-.3-.1-.4-.1-.5 0-1.1 .1-.7 .2-.4 .4-.4 .5-.2z"/><path fill-opacity=".42" d="M8.4 5.6l-.5 .2-.2 .5 0 1.2 .2 .4 .2 .2 .3 .1 1.2 0 .4-.2 .2-.2 .1-.3 0-1.2-.2-.4-.1-.1-.4-.2zM14.4 5.6l-.5 .2-.2 .5 0 1.2 .2 .4 .2 .2 .3 .1 1.2 0 .4-.2 .2-.2 .1-.3 0-1.2-.2-.4-.1-.1-.4-.2zM8.4 10.2l-.5 .2-.2 .5 0 1.2 .2 .4 .2 .2 .3 .1 1.2 0 .4-.2 .2-.2 .1-.3 0-1.2-.2-.4-.1-.1-.4-.2zM14.4 10.2l-.5 .2-.2 .5 0 1.2 .2 .4 .2 .2 .3 .1 1.2 0 .4-.2 .2-.2 .1-.3 0-1.2-.2-.4-.1-.1-.4-.2z"/></g>'),
  carro: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M6.5 9.9l.3 .5-1.4 0-.9 .1-.5 .2-.7 .6-.6 .7-.3 .9 0 2.2 .3 .9 .3 .4 .6 .6 .3-1 .3-.5 .3-.4 .4-.3 .5-.3 .5-.2 .6-.2 .5 0 .5 0 .6 .2 .5 .2 .5 .3 .4 .3 .3 .4 .3 .5 .2 .5 .2 .6 0 .5 3 0 0-.5 .2-.6 .2-.5 .3-.5 .3-.4 .4-.3 .5-.3 .5-.2 .6-.2 .5 0 .5 0 .6 .2 .5 .2 .5 .3 .4 .3 .3 .4 .3 .5 .3 1 .6-.6 .5-.9 .1-.9 0-1.2 0-.5-.3-.9-.6-.7-.3-.3-.9-.5-.9-.1-1.4 0 .2-.3 .1-.5 .1-.2-.1-.5-1-2.8-.3-.4-.7-.4-.4-.1-6.2 0-.7 .2-.5 .4-.3 .5-.9 2.8-.1 .3zM8.4 7.3l.2-.4 .3-.2 .4-.3 .5-.1 4.3 0 .7 .1 .5 .4 .4 .6 .7 2.2 .1 .6-.2 .5-.2 .4-.3 .2-.4 .3-.5 .1-5.7 0-.7-.2-.4-.2-.3-.4-.2-.5-.1-.3 .1-.7zM9.3 16.9l-.4-.7-.2-.3-.6-.4-.7-.3-.8 0-.3 .1-.7 .4-.3 .2-.4 .6-.2 .4-.1 .7 .1 .7 .2 .4 .4 .6 .6 .4 .7 .3 .8 0 .3-.1 .7-.4 .3-.2 .4-.6 .3-.7 0-.4zM19.3 16.9l-.4-.7-.2-.3-.6-.4-.7-.3-.8 0-.3 .1-.7 .4-.3 .2-.4 .6-.3 .7 0 .8 .1 .3 .4 .7 .5 .5 .3 .2 .7 .3 .8 0 .3-.1 .7-.4 .3-.2 .4-.6 .3-.7 0-.8z"/><path fill-opacity=".42" d="M8.7 9.8l-.1 .3 .2 .2 .2 .2 .2 .1 5.7 0 .1-.1 .2-.2 .2-.3-.8-2.3-.3-.2-.2-.1-4.2 0-.2 .1-.3 .1 0 .2z"/></g>'),
  viagem: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M21.1 9l-.5-1.4-.8-1.2-1-1.2-1.2-1-1.2-.8-1.4-.5-1.5-.4-1.5-.1-1.5 .1-1.5 .4-1.4 .5-1.2 .8-1.2 1-1 1.2-.8 1.2-.5 1.4-.4 1.5 0 .7 5 0 .2-1.8 .2-1.4 .3-1.1 .4-1.1 .4-.9 .5-.8 .8-.8 .8-.4 .7-.2 .4 0 .7 .2 .8 .4 .8 .8 .5 .8 .4 .9 .4 1.1 .3 1.1 .2 1.4 .2 1.8 5 0 0-.7zM2.5 13.5l.4 1.5 .5 1.4 .8 1.2 1 1.2 1.2 1 1.2 .8 1.4 .5 1.5 .4 1.5 .1 1.5-.1 1.5-.4 1.4-.5 1.2-.8 1.2-1 1-1.2 .8-1.2 .5-1.4 .4-1.5 0-.7-5 0-.2 1.8-.2 1.4-.3 1.1-.4 1.1-.4 .9-.5 .8-.8 .8-.8 .4-.9 .2-.9-.2-.8-.4-.8-.8-.5-.8-.4-.9-.4-1.1-.3-1.1-.2-1.4-.2-1.8-5 0z"/><path fill-opacity=".42" d="M15.4 11.3l-.2-1.8-.2-1.2-.2-1.1-.4-1-.4-.8-.5-.7-.4-.5-.6-.3-.5-.1-.5 .1-.6 .3-.4 .5-.5 .7-.4 .8-.4 1-.2 1.1-.2 1.2-.2 1.8zM8.6 12.7l.2 1.8 .2 1.2 .2 1.1 .4 1 .4 .8 .5 .7 .4 .5 .6 .3 .5 .1 .5-.1 .6-.3 .4-.5 .5-.7 .4-.8 .4-1 .2-1.1 .2-1.2 .2-1.8z"/></g>'),
  filhos: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M12.7 6.8l-.2-.5-.2-.6-.3-.5-.4-.4-.4-.4-.5-.3-.6-.2-.5-.2-.6 0-.6 0-.5 .2-.6 .2-.5 .3-.4 .4-.4 .4-.3 .5-.2 .6-.2 .5 0 .6 0 .6 .2 .5 .2 .6 .3 .5 .4 .4 .4 .4 .5 .3 .6 .2 .5 .2 .6 0 .6 0 .5-.2 .6-.2 .5-.3 .4-.4 .4-.4 .3-.5 .2-.6 .2-.5 0-.6zM6.6 12.8l-.7 .1-.6 .1-.6 .3-.6 .3-.5 .4-.4 .5-.3 .6-.3 .6-.1 .6-.1 .7 .1 1.1 .1 .6 .3 .6 .3 .6 .4 .5 .5 .4 .6 .3 .6 .3 .6 .1 .7 .1 4.8 0 .7-.1 .6-.1 .6-.3 .6-.3 .5-.4 .4-.5 .3-.6 .3-.6 .1-.6 .1-.7-.1-1.1-.1-.6-.3-.6-.3-.6-.4-.5-.5-.4-.6-.3-.6-.3-.6-.1-.7-.1z"/><path fill-opacity=".42" d="M20 9.6l-.4-.8-.6-.6-.4-.2-.8-.3-.4 0-.8 .1-.8 .4-.6 .6-.2 .4-.3 .8 0 .8 .1 .4 .4 .8 .3 .3 .7 .5 .4 .2 .8 .1 .8-.1 .4-.2 .7-.5 .5-.7 .3-.8 0-.8zM18.2 15l-1.9 .1 .3 1.2 .1 1.1-.1 .9-.2 .8-.2 .6-.5 .7-.5 .7 .8 .3 1 .2 1.7 0 1-.3 .4-.3 .7-.7 .4-.9 .2-.5 0-.7-.2-1-.1-.5-.3-.4-.7-.7-.9-.4z"/></g>'),
  educacao: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M3.3 8.4l-.4 .3-.1 .5 .1 .5 .4 .3 8.3 4.2 .2 .1 .4 0 .2-.1 7.1-3.6 .1 5.1 .1 .2 .2 .2 .2 .1 .3 0 .3 0 .2-.1 .2-.2 .1-.2 0-5.9-.1-.4 .1-.4-.2-.4-.4-.3-8.3-4.1-.5-.1-.2 .1z"/><path fill-opacity=".42" d="M6 13.2l0 .6 0 1.6 .2 .6 .2 .5 .3 .5 .4 .5 .5 .4 .5 .3 .5 .2 .6 .2 .6 0 4.4 0 .6 0 .6-.2 .5-.2 .5-.3 .5-.4 .4-.5 .3-.5 .2-.5 .2-.6 0-1.6 0-.6-.2-.5-4.9 2.5-.3 .1-.5 .1-.5-.1-.5-.1-4.9-2.5z"/></g>'),
  reserva: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M21.5 11.2l-.4-1.5-.5-1.4-.9-1.4-1-1.1-1.1-1-1.2-.7-1.4-.6-1.6-.4-1.5-.1-1.5 .1-1.4 .4-1.3 .5-1.3 .8-1.1 1-1 1.1-.9 1.4-.5 1.4-.4 1.3 0 .8 0 .2 .3 .4 .2 .1 .4 .1 17.2 0 .3 0 .2-.2 .3-.3 .1-.3z"/><path fill-opacity=".42" d="M10.8 18.7l-.1 .3-.2 .2-.3 .1-.4 0-.2-.2-.2-.2-.1-.7-.2-.3-.4-.4-.4 0-.3 0-.5 .2-.4 .4 0 .4 0 .8 .4 .9 .5 .6 .7 .5 .8 .3 .9 0 .8-.1 .8-.5 .3-.3 .4-.5 .3-.7 .1-.5 .1-5.3-2.4 0z"/></g>'),
  casamento: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M12.2 2.4l-.3 0-.2 .1-2 2-.2 .3 .1 .3 2.1 2.4 .3 .1 .2 0 .1-.1 2.1-2.4 .1-.2-.2-.4zM14.1 13.3l-.3-.8-.5-.8-.5-.7-.7-.5-.8-.5-.8-.3-.8-.2-.9-.1-.9 .1-.8 .2-.8 .3-.8 .5-.7 .5-.5 .7-.5 .8-.3 .8-.2 .8-.1 .9 .1 .9 .2 .8 .3 .8 .5 .8 .5 .7 .7 .5 .8 .5 .8 .3 .8 .2 .9 .1 .9-.1 .8-.2 .8-.3 .8-.5 .7-.5 .5-.7 .5-.8 .3-.8 .2-.8 .1-.9-.1-.9zM12.3 16.1l-.2 .6-.3 .5-.4 .4-.4 .4-.5 .3-.6 .2-.5 .2-.6 0-.6 0-.5-.2-.6-.2-.5-.3-.4-.4-.4-.4-.3-.5-.2-.6-.2-.5 0-.6 0-.6 .2-.5 .2-.6 .3-.5 .4-.4 .4-.4 .5-.3 .6-.2 .5-.2 .6 0 .6 0 .5 .2 .6 .2 .5 .3 .4 .4 .4 .4 .3 .5 .2 .6 .2 .5 0 .6 0 .6z"/><path fill-opacity=".42" d="M20.5 13.3l-.3-.8-.5-.8-.5-.7-.7-.5-.8-.5-.8-.3-.8-.2-.9-.1-.9 .1-.8 .2-.4 .1 .5 .5 .8 1.1 .8-.1 .6 0 .5 .2 .6 .2 .5 .3 .4 .4 .4 .4 .3 .5 .2 .6 .2 .5 0 .6 0 .6-.2 .5-.2 .6-.3 .5-.4 .4-.4 .4-.5 .3-.6 .2-.5 .2-.6 0-.8-.1-.8 1.1-.5 .5 .4 .1 .8 .2 .9 .1 .9-.1 .8-.2 .8-.3 .8-.5 .7-.5 .5-.7 .5-.8 .3-.8 .2-.8 .1-.9-.1-.9zM9.9 13.3l-.2 .8-.1 .9 .1 .9 .2 .8 .2 .5 .5-.4 .5-.6 .3-.8 0-.4-.1-.8-.4-.7-.3-.3-.5-.4z"/></g>'),
  negocio: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M6 7.4l-.6 0-.6 .2-.5 .2-.5 .3-.5 .4-.4 .5-.3 .5-.2 .5-.2 .6 0 .6 0 6.4 0 .6 .2 .6 .2 .5 .3 .5 .4 .5 .5 .4 .5 .3 .5 .2 .6 .2 .6 0 12 0 .6 0 .6-.2 .5-.2 .5-.3 .5-.4 .4-.5 .3-.5 .2-.5 .2-.6 0-.6 0-6.4 0-.6-.2-.6-.2-.5-.3-.5-.4-.5-.5-.4-.5-.3-.5-.2-.6-.2-.6 0zM13 12.2l.3 .1 .2 .2 .2 .2 .1 .3 0 1.2-.1 .3-.2 .2-.4 .3-.3 0-1.8 0-.3-.1-.2-.2-.3-.4 0-.3 0-1 .1-.3 .2-.2 .2-.2 .3-.1z"/><path fill-opacity=".42" d="M10.3 2.8l-.3 .1-.7 .3-.2 .3-.4 .6-.3 .6 0 1.6 1.9 0 0-.8 .2-.4 .3-.3 .5-.1 1.6 0 .4 .2 .2 .2 .2 .3 0 .9 1.9 0 0-1.2-.1-.7-.3-.7-.5-.5-.4-.1-.6-.3z"/></g>'),
  outro: ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M7.9 3.2l-.5 .1-.3 .2-.2 .3-.1 .3 0 8 .1 .5 .2 .3 .3 .2 .5 .1 9.8 0 .5-.1 .3-.2 .2-.3 .1-.4 0-.5-2-3.5 2-3.5 0-.5-.1-.4-.2-.3-.4-.2-.4-.1z"/><path fill-opacity=".42" d="M3.5 21.4l.2 .6 .3 .3 .4 .2 .4 .1 .6-.2 .4-.2 .2-.4 .2-.6 0-7.8-.4-.5-.1-.8 0-7.9 .1-.7 .3-.5-.1-.6-.2-.4-.4-.2-.6-.2-.6 .2-.4 .2-.2 .4-.2 .6z"/></g>'),
};
const OBJ_CORES = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
// prazo sugerido ao criar cada tipo (anos a partir de hoje)
const OBJ_PRAZO = { independencia: 20, aposentadoria: 25, imovel: 8, carro: 3, viagem: 2, filhos: 15, educacao: 10, reserva: 1, casamento: 3, negocio: 5, outro: 5 };
const OBJ_STATUS = {
  concluido: ['Concluído', 'pos'], 'no-prazo': ['No prazo', 'pos'], atrasado: ['Atrasado', 'warn'], fora: ['Fora de alcance', 'neg'],
  'sem-prazo': ['Sem prazo', 'info'], 'sem-divisao': ['Sem fatia', 'warn'], 'sem-valor': ['Defina o valor', 'info'],
};
const objNomeDe = (g) => g.nome || objNome(g.tipo);
const objCor = (i) => OBJ_CORES[i % OBJ_CORES.length];
const objIcone = (g, i) => `<span class="obj-ic" style="--cor:${objCor(i)}" aria-hidden="true">${OBJ_ICONES[g.tipo === 'outro' && g.icone && OBJ_ICONES[g.icone] ? g.icone : g.tipo] || OBJ_ICONES.outro}</span>`;
const mesAno = (p) => (p ? MES[p.mes].toLowerCase() + '/' + p.ano : '');

/* ---------- dados ---------- */
function objLista() { const p = S.profile; if (!Array.isArray(p.objetivos)) p.objetivos = E.normObjetivos(p, uid); return p.objetivos; }
function objBase() {
  const C = S.C; const ma = +(S.plan && S.plan.settings.metaAporte) || 0;
  const aporte = ma || (C && C.T.aportes > 0 ? C.T.aportes / Math.max(1, S.year === NOW_Y ? NOW_M + 1 : 12) : 0);
  return { patrimonio: C ? C.patrimonio[11] : (+S.profile.patrimonioInicial || 0), aporte, retorno: +S.profile.retornoAnual || 10, hoje: new Date() };
}
function objAnalise() { return E.analiseObjetivos(Object.assign({ objetivos: objLista() }, objBase())); }
function objFoco(A) {
  const itens = (A || objAnalise()).itens; if (!itens.length) return null;
  return itens.find((g) => g.id === S.profile.objetivoFoco) || itens[0];
}
// grava: normaliza, mantém o campo antigo "objetivo" (o principal) para compatibilidade e agenda o salvamento
function objSalvar() {
  const p = S.profile; p.objetivos = E.normObjetivos({ objetivos: p.objetivos }, uid);
  const pr = p.objetivos.find((g) => g.id === p.objetivoFoco) || p.objetivos[0];
  p.objetivo = pr ? { tipo: pr.tipo, valor: pr.valor, ano: pr.ano } : { tipo: 'independencia', valor: 0, ano: null };
  touch('profile');
}
// frase de situação de um objetivo já analisado
function objFrase(g) {
  switch (g.status) {
    case 'concluido': return `Você já tem ${brl0(g.saldo)} reservados: o valor está coberto.`;
    case 'no-prazo': return `Previsto para ${mesAno(g.previsto)}${g.folga >= 12 ? `, ${duracao(g.folga)} antes do prazo` : ''}.`;
    case 'atrasado': return `No ritmo atual chega em ${mesAno(g.previsto)}, ${duracao(g.atraso)} depois do prazo. Para chegar em ${g.ano}: ${brl0(g.necessario)} por mês (hoje ${brl0(g.aporte)}).`;
    case 'fora': return `Com a fatia atual, não chega ao valor. Para ${g.ano || 'o prazo'}: ${g.necessario != null ? brl0(g.necessario) + ' por mês' : 'aumente a fatia ou o aporte'}.`;
    case 'sem-prazo': return `Previsto para ${mesAno(g.previsto)}. Defina um ano limite para acompanhar o prazo.`;
    case 'sem-divisao': return 'Ainda não recebe parte do patrimônio nem do aporte. Ajuste a fatia.';
    default: return 'Defina o valor para acompanhar o progresso.';
  }
}

/* ---------- Visão geral: card do objetivo "com cara de sonho" ----------
   Uma foto por tipo de objetivo (assets/img/objetivos/<tipo>.jpg, créditos em CREDITOS.md), título que conta a história
   ("Próxima parada, Japão."), anel de progresso, valores e prazo. Troca de objetivo pelas pílulas, sem render(). */
const OBJ_SONHO = {
  independencia: 'Liberdade para escolher.', aposentadoria: 'Uma aposentadoria tranquila.', imovel: 'A chave da casa nova.', carro: 'O seu carro na estrada.',
  viagem: 'Próxima parada: o mundo.', filhos: 'O futuro dos seus filhos.', educacao: 'Investir em conhecimento.', reserva: 'Tranquilidade para imprevistos.',
  casamento: 'O grande dia.', negocio: 'O seu próprio negócio.', outro: 'O seu próximo objetivo.',
};
const OBJ_SONHO_ST = { concluido: 'Objetivo alcançado', 'no-prazo': 'Você está no caminho certo', atrasado: 'Precisa de um empurrão', fora: 'Fora de alcance no ritmo atual' };
const OBJ_I_SETA = ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M18.4 6.7l0-.3-.2-.5-.4-.3-.5 0-4.4 .9-.4 .2-.4 .4 0 .4 0 .3 .2 .5 .6 .6-8.7 8.8-.2 .4-.1 .5 .1 .5 .3 .6 .6 .3 .5 .1 .5-.1 .4-.2 8.8-8.7 .6 .6 .3 .2 .4 .1 .3-.1 .4-.2 .2-.3 .2-.3z"/></g>');
const OBJ_I_CAL = ic('<g fill="currentColor" stroke="none" fill-rule="evenodd"><path d="M6.9 7l.2 .3 .2 .2 .3 .2 .4 .1 .4-.1 .3-.2 .2-.2 .2-.3 .1-.4-.1-4.4-.1-.3-.2-.3-.4-.3-.6 0-.3 .1-.4 .3-.2 .3-.1 .4 0 4.2zM15 7.1l.2 .3 .3 .2 .3 .1 .4 0 .3-.1 .3-.2 .2-.3 .1-.3 0-4.6-.1-.3-.2-.3-.3-.2-.3-.1-.4 0-.5 .2-.3 .4-.1 .3-.1 4.4zM3.3 19.3l.3 .6 .4 .5 .5 .4 .6 .3 .6 .3 .6 .1 .7 .1 10 0 .7-.1 .6-.1 .6-.3 .6-.3 .5-.4 .4-.5 .3-.6 .3-.6 .1-.6 .1-.7 0-6.7-18.4 0 0 6.7 .1 .7 .1 .6zM9 14.4l-.1 .4-.4 .4-.3 .2-.6 0-.5-.2-.3-.3-.2-.5 0-.4 .1-.4 .4-.4 .3-.2 .6 0 .5 .2 .3 .3 .2 .5zM13.2 14.4l-.2 .5-.3 .3-.3 .2-.6 0-.5-.2-.3-.3-.2-.3 0-.6 .2-.5 .3-.3 .3-.2 .6 0 .5 .2 .3 .3 .2 .3zM17.4 14.4l-.2 .5-.3 .3-.5 .2-.4 0-.5-.2-.3-.3-.2-.3 0-.6 .2-.5 .3-.3 .5-.2 .4 0 .5 .2 .3 .3 .2 .5zM9.1 18l-.2 .6-.2 .3-.5 .3-.4 0-.4 0-.5-.3-.2-.3-.2-.6 .1-.4 .3-.5 .5-.3 .4 0 .4 0 .5 .3 .2 .3zM13.2 18l0 .4-.3 .5-.5 .3-.4 0-.4 0-.5-.3-.3-.5 0-.4 0-.4 .3-.5 .5-.3 .4 0 .4 0 .5 .3 .3 .5z"/><path fill-opacity=".42" d="M5.8 4.6l-.7 .3-.6 .3-.5 .4-.4 .5-.3 .6-.3 .6-.1 .6-.1 1.7 18.4 0-.1-1.7-.1-.6-.3-.6-.3-.6-.4-.5-.5-.4-.6-.3-.6-.3-.1 0 0 2.3-.1 .5-.1 .3-.4 .4-.3 .4-.5 .2-.7 .1-.7 0-.5-.2-.4-.4-.5-.5-.1-.3-.1-.5 0-2.5-3.6 0 0 2.3 0 .3-.2 .5-.4 .6-.3 .4-.5 .2-.7 .1-.5 0-.7-.2-.4-.4-.5-.5-.2-.5 0-.3z"/></g>');
const objFoto = (t) => `assets/img/objetivos/${OBJ_SONHO[t] ? t : 'outro'}.jpg`;
function objTitulo(g) {
  const nome = (g.nome || '').trim().replace(/[.!]+$/, '');
  if (g.tipo === 'viagem' && nome) return `Próxima parada, ${nome}.`;
  return nome ? `${nome}.` : OBJ_SONHO[g.tipo] || OBJ_SONHO.outro;
}
/* ---------- Experiência Imersiva: objeto 3D do objetivo dentro do card ----------
   O 3D de verdade (WebGL) fica em obj3d.js. Aqui fica só o lugar dele no card. Se o aparelho não tiver WebGL
   ou a biblioteca não carregar, o card recebe .sem-3d e mostra a foto do objetivo, como no visual normal. */
const OBJ_3D_TIPOS = ['casamento', 'carro', 'imovel', 'viagem', 'filhos', 'educacao', 'reserva', 'independencia', 'aposentadoria', 'negocio', 'outro', 'cartao', 'trofeu', 'presente', 'diamante'];
// coletânea do objetivo "Outro": o cliente escolhe o objeto 3D (os novos e os dos outros tipos)
const OBJ_3D_ESCOLHA = [['outro', 'Estrela'], ['cartao', 'Cartão Legacy XP'], ['trofeu', 'Troféu'], ['presente', 'Presente'], ['diamante', 'Diamante'], ['reserva', 'Moedas'], ['casamento', 'Alianças'],
  ['imovel', 'Casa'], ['carro', 'Veículo'], ['viagem', 'Viagem'], ['educacao', 'Educação'], ['filhos', 'Filhos'], ['negocio', 'Negócio'], ['independencia', 'Liberdade'], ['aposentadoria', 'Aposentadoria']];
// escolha do objeto 3D com a miniatura de cada um (desenhadas uma vez pelo obj3d.js; sem WebGL, só o nome)
function objEscolha3d(g) {
  const at = g.icone || 'outro'; if (typeof o3Miniaturas === 'function') setTimeout(objMiniLigar, 0);
  const atual = OBJ_3D_ESCOLHA.find(([v]) => v === at) || OBJ_3D_ESCOLHA[0]; const srcA = typeof O3_MINI !== 'undefined' && O3_MINI.get(atual[0]);
  // fechado mostra só o escolhido; aberto, uma faixa de uma linha que desliza para o lado
  return `<details class="o3-esc"><summary><img alt="" data-o3="${atual[0]}" ${srcA ? `src="${srcA}"` : 'hidden'}><span><small>Objeto 3D</small><b>${esc(atual[1])}</b></span><em>Trocar</em></summary><fieldset><legend class="sr">Objeto 3D</legend>${OBJ_3D_ESCOLHA.map(([v, n]) => { const src = typeof O3_MINI !== 'undefined' && O3_MINI.get(v);
    return `<label class="o3-op" title="${esc(n)}"><input type="radio" name="i-${esc(g.id)}" data-objf="icone" data-id="${esc(g.id)}" value="${v}" ${v === at ? 'checked' : ''}><span><img alt="" data-o3="${v}" ${src ? `src="${src}"` : 'hidden'}><small>${esc(n)}</small></span></label>`; }).join('')}</fieldset></details>`;
}
function objMiniLigar() { o3Miniaturas(OBJ_3D_ESCOLHA.map(([v]) => v)).then((M) => document.querySelectorAll('img[data-o3]').forEach((im) => { const s = M.get(im.dataset.o3); if (s) { im.src = s; im.hidden = false; } })); }
const obj3dDe = (g) => (g.modelo && typeof O3_VARIA !== 'undefined' && (O3_VARIA[g.tipo] || []).some((x) => x[0] === g.modelo) ? g.modelo : g.tipo === 'outro' && g.icone ? g.icone : g.tipo);
const obj3dHtml = (tipo) => `<div class="ob3d" aria-hidden="true" data-tipo="${OBJ_3D_TIPOS.includes(tipo) || (typeof O3_OBJ !== 'undefined' && O3_OBJ[tipo]) ? tipo : 'outro'}"><div class="ob3d-gl"></div></div>`;
function obj3dLigar() {
  const card = document.getElementById('obj-card'); const o = card && card.querySelector('.ob3d'); if (!o) return;
  const falhou = () => card.classList.add('sem-3d');
  if (typeof o3Ligar === 'function') o3Ligar(card, o.dataset.tipo, falhou); else falhou();
}

/* faixa de objetivos do card: com mais objetivos do que cabem, aparecem setas nas pontas; a rodinha do mouse e o
   arrastar com o mouse também correm a faixa para o lado (no toque, o dedo já desliza). O objetivo em foco fica sempre à vista. */
function objSwEstado(sw) { const w = sw.parentElement; const max = sw.scrollWidth - sw.clientWidth; w.classList.toggle('tem-esq', sw.scrollLeft > 4); w.classList.toggle('tem-dir', sw.scrollLeft < max - 4); }
function objSwMover(d) { const sw = document.querySelector('#obj-card .obj-sw'); if (sw) sw.scrollBy({ left: d * sw.clientWidth * 0.7, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
function objSwLigar() {
  const sw = document.querySelector('#obj-card .obj-sw'); if (!sw) return;
  const ativo = sw.querySelector('[aria-selected="true"]'); if (ativo) { const a = ativo.offsetLeft - sw.offsetLeft; if (a + ativo.offsetWidth > sw.scrollLeft + sw.clientWidth || a < sw.scrollLeft) sw.scrollLeft = a - 8; }
  objSwEstado(sw); if (sw.dataset.ligado) return; sw.dataset.ligado = '1';
  sw.addEventListener('scroll', () => objSwEstado(sw), { passive: true });
  sw.addEventListener('wheel', (e) => { const max = sw.scrollWidth - sw.clientWidth; if (max <= 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const ant = sw.scrollLeft; sw.scrollLeft += e.deltaY; if (sw.scrollLeft !== ant) e.preventDefault(); }, { passive: false });
  let ini = null; let arrastou = false;
  sw.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button === 0) { ini = { x: e.clientX, l: sw.scrollLeft }; arrastou = false; } });
  sw.addEventListener('pointermove', (e) => { if (!ini) return; const dx = e.clientX - ini.x; if (Math.abs(dx) > 5) { arrastou = true; sw.scrollLeft = ini.l - dx; } });
  const soltar = () => { ini = null; }; sw.addEventListener('pointerup', soltar); sw.addEventListener('pointerleave', soltar);
  sw.addEventListener('click', (e) => { if (arrastou) { e.stopPropagation(); e.preventDefault(); arrastou = false; } }, true); // soltar depois de arrastar não troca de objetivo
  new ResizeObserver(() => objSwEstado(sw)).observe(sw);
}
function objCardHtml() {
  const A = objAnalise(); const g = objFoco(A);
  const vis = visualAtual(); const o3 = (tipo) => (vis === '3d' ? obj3dHtml(tipo) : ''); // visual vem da voz (prefs.js)
  if (!g) return `<section class="card goal-card sonho vazio v-${vis}" id="obj-card"><span class="sonho-foto" aria-hidden="true" style="background-image:url('${objFoto('outro')}')"></span>${o3('outro')}
    <div class="sonho-c"><p class="sonho-k">Sua próxima conquista</p><h3 class="sonho-t">Qual é o seu sonho?</h3>
    <p class="sonho-txt">Imóvel, carro, viagem, filhos, independência: cadastre seus objetivos com valor e prazo e acompanhe cada um aqui.</p>
    <button class="btn sonho-btn" data-act="objetivo-definir">Definir meus objetivos</button></div></section>`;
  const st = OBJ_STATUS[g.status] || OBJ_STATUS['sem-valor']; const stTxt = OBJ_SONHO_ST[g.status] || st[0];
  const seta = (d, t) => `<button class="obj-sw-seta ${d < 0 ? 'esq' : 'dir'}" data-act="obj-sw-mover" data-d="${d}" aria-label="${t}" title="${t}">${I.chev}</button>`;
  const sw = A.itens.length > 1 ? `<div class="obj-sw-w">${seta(-1, 'Objetivos anteriores')}<div class="obj-sw" role="tablist" aria-label="Escolher objetivo">${A.itens.map((x, k) => `<button role="tab" class="obj-chip" data-act="objetivo-foco" data-id="${esc(x.id)}" aria-selected="${x.id === g.id}" title="${esc(objNomeDe(x))}">${objIcone(x, k)}<span>${esc(objNomeDe(x))}</span></button>`).join('')}</div>${seta(1, 'Próximos objetivos')}</div>` : '';
  // "E se?" (simulador do objetivo) fica no topo do card, ao lado da seta para Meus objetivos
  const sim = g.status !== 'concluido' && g.valor > 0 ? `<button class="sonho-esse" data-act="sim-ir" aria-label="E se? Simular cenários para este objetivo" title="E se? Simular cenários para este objetivo">${typeof I_SIM !== 'undefined' ? I_SIM : ''}<span>E se?</span></button>` : '';
  return `<section class="card goal-card sonho v-${vis}" id="obj-card"><span class="sonho-foto" aria-hidden="true" style="background-image:url('${objFoto(g.tipo)}')"></span>${o3(obj3dDe(g))}
    <div class="sonho-c">
      <div class="sonho-top"><span class="sonho-k">Seu próximo objetivo</span><span class="sonho-acts">${sim}<button class="sonho-ger" data-act="objetivos-abrir" aria-label="Meus objetivos" title="Meus objetivos">${OBJ_I_SETA}</button></span></div>
      <h3 class="sonho-t">${esc(objTitulo(g))}</h3>
      <div class="sonho-meio"><div class="sonho-prog"><div class="sonho-ring">${ring(g.progresso, { size: 84, stroke: 7, color: '#fff', label: pct(g.progresso), sub: 'concluído', aria: `Progresso de ${objNomeDe(g)}` })}</div>
        <div class="sonho-v"><b>${g.valor > g.saldo ? 'Faltam ' + brl0(g.valor - g.saldo) : brl0(g.saldo)}</b><small>meta de ${brl0(g.valor)}</small><span class="sonho-st ${st[1]}"><i aria-hidden="true"></i>${esc(stTxt)}</span></div></div>
      <div class="sonho-pe">${g.ano ? `<span class="sonho-prazo">${OBJ_I_CAL}<span><b>${g.previsto && g.status !== 'concluido' ? esc(MES_LONGO[g.previsto.mes]) + ' de ' + g.previsto.ano : 'Até ' + g.ano}</b><small>${g.status === 'concluido' ? 'meta coberta' : 'previsão no ritmo atual'}</small></span></span>` : ''}</div></div>
      ${sw}
      <p class="cap">${esc(objFrase(g))} Patrimônio a custo dividido pelas fatias de cada objetivo; retorno hipotético de ${fmtTaxa(+S.profile.retornoAnual || 10)} ao ano, sem promessa de resultado.</p>
    </div></section>`;
}
// troca de objetivo em foco sem redesenhar a página: só o card e o simulador
function objTrocarFoco(id) {
  S.profile.objetivoFoco = id; touch('profile'); S.sim = null;
  const c = document.getElementById('obj-card'); if (c) { c.outerHTML = objCardHtml(); const n = document.getElementById('obj-card'); if (n) n.classList.add('troca'); if (visualAtual() === '3d') obj3dLigar(); objSwLigar(); } // a foto nova entra com um esmaecer curto
  if (S.simAberto) popSync(); // simulador aberto na janela (dashboard.js): passa a mostrar o novo objetivo
  const b = document.querySelector(`.obj-chip[data-id="${CSS.escape(id)}"]`); if (b) b.focus();
}

/* ---------- Painel: tela "Meus objetivos" ---------- */
function objetivosResumoTxt() {
  const L = objLista(); if (!L.length) return 'Nenhum objetivo cadastrado';
  const A = objAnalise(); return `${L.length} ${L.length === 1 ? 'objetivo' : 'objetivos'} · ${A.noPrazo} no prazo${A.atrasados ? ` · ${A.atrasados} com atenção` : ''}`;
}
function objetivosLinkHtml() {
  const L = objLista();
  const icones = L.slice(0, 4).map((g, i) => objIcone(g, i)).join('') || objIcone({ tipo: 'outro' }, 0);
  return `<button class="pf-card obj-link" data-act="objetivos-abrir"><span class="obj-stack">${icones}</span><span class="pf-t"><b>Meus objetivos</b><small>${esc(objetivosResumoTxt())}</small></span><span class="pf-go">Abrir${I.chev}</span></button>`;
}
function objTiposHtml(acao) {
  return `<div class="obj-tipos">${E.OBJ_TIPOS.map(([t, n], i) => `<button type="button" class="obj-tipo" data-act="${acao}" data-tipo="${t}">${objIcone({ tipo: t }, i)}<span>${esc(n)}</span></button>`).join('')}</div>`;
}
function objetivosHtml() {
  const L = objLista(); const A = objAnalise(); const B = objBase();
  if (!L.length) return `<section class="dr-sec"><h3>Qual é o seu primeiro objetivo?</h3><p class="mmsg">Escolha um tipo. Depois você define valor, prazo e quanto do patrimônio vai para ele, e pode cadastrar quantos objetivos quiser.</p>${objTiposHtml('objetivo-novo')}</section>`;
  const barra = `<div class="obj-div" role="img" aria-label="Divisão do patrimônio entre os objetivos">${A.itens.map((g, i) => (g.pct > 0 ? `<i style="width:${g.pct}%;--bc:${objCor(i)}" title="${esc(objNomeDe(g))}: ${g.pct}%"></i>` : '')).join('')}${A.livre > 0 ? `<i class="livre" style="width:${A.livre}%" title="Sem destino: ${A.livre}%"></i>` : ''}</div>`;
  const leg = `<ul class="leg obj-leg">${A.itens.map((g, i) => (g.modo === 'marco' ? '' : `<li><i style="background:${objCor(i)}"></i>${esc(objNomeDe(g))} ${g.pct}%</li>`)).join('')}${A.livre > 0 ? `<li><i class="livre"></i>Sem destino ${A.livre}%</li>` : ''}</ul>`;
  const card = (g, i) => { const st = OBJ_STATUS[g.status] || OBJ_STATUS['sem-valor'];
    return `<li class="obj-card" data-id="${esc(g.id)}">
      <div class="obj-card-h">${objIcone(g, i)}<input class="obj-nome" data-objf="nome" data-id="${esc(g.id)}" value="${esc(g.nome)}" placeholder="${esc(objNome(g.tipo))}" aria-label="Nome do objetivo" maxlength="60"><span class="obj-st ${st[1]}">${st[0]}</span>
        <div class="obj-acts"><button class="icon-btn sm" data-act="objetivo-mover" data-id="${esc(g.id)}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Subir">${I.up}</button><button class="icon-btn sm" data-act="objetivo-mover" data-id="${esc(g.id)}" data-d="1" ${i === L.length - 1 ? 'disabled' : ''} aria-label="Descer">${I.down}</button><button class="icon-btn sm danger" data-act="objetivo-del" data-id="${esc(g.id)}" aria-label="Excluir ${esc(objNomeDe(g))}">${I.x}</button></div></div>
      <div class="obj-campos"><label class="fld"><span>Tipo</span>${sel('t-' + g.id, E.OBJ_TIPOS, g.tipo).replace('<select', `<select data-objf="tipo" data-id="${esc(g.id)}"`)}</label>
        <label class="fld"><span>Valor alvo (R$)</span><input data-objf="valor" data-id="${esc(g.id)}" inputmode="decimal" value="${g.valor ? (oculto() ? '' : nf.format(g.valor)) : ''}" placeholder="${oculto() ? 'Valor oculto' : 'Ex.: 300.000,00'}"></label>
        <label class="fld"><span>Ano limite</span><input data-objf="ano" data-id="${esc(g.id)}" inputmode="numeric" maxlength="4" value="${g.ano || ''}" placeholder="${NOW_Y + (OBJ_PRAZO[g.tipo] || 5)}"></label>
        <label class="fld"><span>Como conta</span>${sel('m-' + g.id, [['fatia', 'Separa uma fatia'], ['marco', 'Só atingir o valor']], g.modo).replace('<select', `<select data-objf="modo" data-id="${esc(g.id)}"`)}</label>
        ${g.modo === 'marco' ? '' : `<label class="fld"><span>Fatia (%)</span><input data-objf="pct" data-id="${esc(g.id)}" inputmode="numeric" maxlength="3" value="${g.pct}"></label>`}
      </div>${g.tipo === 'outro' ? objEscolha3d(g) : ''}
      <div class="obj-prog"><span class="kbar" style="--cor:${objCor(i)}"><i style="width:${(g.progresso * 100).toFixed(1)}%"></i></span><small>${pct(g.progresso)} · ${brl0(g.saldo)} de ${brl0(g.valor)}</small></div>
      <p class="obj-frase">${esc(objFrase(g))}</p></li>`; };
  return `<section class="dr-sec obj-topo"><p class="mmsg">A fatia de cada objetivo divide o seu patrimônio (${brl0(B.patrimonio)}) e o aporte mensal (${brl0(B.aporte)}) entre as metas. A soma vai até 100%. Objetivos de "Só atingir o valor" não separam fatia: contam o patrimônio inteiro.</p>${barra}${leg}
      <div class="btn-row"><button class="btn sm" data-act="objetivo-dividir">Dividir pelo prazo</button>${A.livre > 0 && L.length ? `<button class="btn sm" data-act="objetivo-completar">Dar os ${A.livre}% livres ao 1º objetivo</button>` : ''}</div></section>
    <section class="dr-sec"><ul class="obj-lista">${A.itens.map(card).join('')}</ul></section>
    <section class="dr-sec"><h3>Adicionar objetivo</h3>${objTiposHtml('objetivo-novo')}</section>
    <p class="cap obj-nota">Patrimônio a custo e retorno hipotético de ${fmtTaxa(B.retorno)} ao ano (altere em Painel › Metas e ponto de partida). Não é promessa de rentabilidade.</p>`;
}

/* ---------- ações ---------- */
function objNovo(tipo) {
  const L = objLista(); if (L.length >= 12) { toast('Limite de 12 objetivos.'); return; }
  const livre = Math.max(0, 100 - L.reduce((s, g) => s + (+g.pct || 0), 0));
  const g = { id: uid(), tipo, nome: '', valor: 0, ano: NOW_Y + (OBJ_PRAZO[tipo] || 5), pct: livre };
  L.push(g); if (!S.profile.objetivoFoco) S.profile.objetivoFoco = g.id; objSalvar(); S.adminPage = 'objetivos'; renderAdmin(); renderLater();
  setTimeout(() => { const f = document.querySelector(`#admin [data-objf="valor"][data-id="${g.id}"]`); if (f) { f.scrollIntoView({ block: 'center', behavior: 'smooth' }); f.focus(); } }, 60);
}
function objAcao(act, ds) {
  const L = () => objLista();
  switch (act) {
    case 'objetivos-abrir': case 'objetivo-definir': {
      S.maisOpen = false; S.admAntes = S.adminOpen && /^grupo:/.test(S.adminPage || '') ? S.adminPage : 'inicio'; if (!S.adminOpen) openAdmin('objetivos'); else { S.adminPage = 'objetivos'; renderAdmin(true); }
      setTimeout(() => { const f = document.querySelector('#admin [data-objf="valor"]') || document.querySelector('#admin .obj-tipo'); if (f && act === 'objetivo-definir') f.focus(); }, 80);
      return true;
    }
    case 'objetivos-voltar': S.adminPage = S.admAntes || 'inicio'; S.admAntes = null; renderAdmin(true); return true;
    case 'objetivo-novo': objNovo(ds.tipo); return true;
    case 'objetivo-foco': objTrocarFoco(ds.id); return true;
    case 'objetivo-mover': {
      const l = L(); const i = l.findIndex((g) => g.id === ds.id); const j = i + (+ds.d); if (i < 0 || j < 0 || j >= l.length) return true;
      [l[i], l[j]] = [l[j], l[i]]; objSalvar(); renderAdmin(); renderLater(); return true;
    }
    case 'objetivo-del': {
      const l = L(); const i = l.findIndex((g) => g.id === ds.id); if (i < 0) return true; const g = l[i]; const foco = S.profile.objetivoFoco;
      l.splice(i, 1); if (foco === g.id) S.profile.objetivoFoco = l[0] ? l[0].id : null; objSalvar(); renderAdmin(); renderLater();
      toastAcao(`Objetivo "${objNomeDe(g)}" excluído.`, 'Desfazer', () => { objLista().splice(i, 0, g); S.profile.objetivoFoco = foco; objSalvar(); if (S.adminOpen) renderAdmin(); render(); });
      return true;
    }
    case 'objetivo-dividir': {
      const l = L(); const antes = l.map((g) => g.pct); const sug = E.sugerirDivisao(Object.assign({ objetivos: l }, objBase()));
      l.forEach((g) => { g.pct = sug[g.id] || 0; }); objSalvar(); renderAdmin(); renderLater();
      toastAcao('Fatias divididas pelo esforço mensal de cada objetivo até o prazo.', 'Desfazer', () => { objLista().forEach((g, k) => { g.pct = antes[k]; }); objSalvar(); if (S.adminOpen) renderAdmin(); render(); });
      return true;
    }
    case 'objetivo-completar': { const l = L(); const livre = 100 - l.reduce((s, g) => s + g.pct, 0); if (l[0] && livre > 0) { l[0].pct += livre; objSalvar(); renderAdmin(); renderLater(); } return true; }
    default: return false;
  }
}
// edição dos campos da tela (evento change)
function objCampo(t) {
  const g = objLista().find((x) => x.id === t.dataset.id); if (!g) return;
  const k = t.dataset.objf;
  if (k === 'nome') g.nome = t.value.trim().slice(0, 60);
  else if (k === 'tipo') g.tipo = t.value;
  else if (k === 'modo') { g.modo = t.value === 'marco' ? 'marco' : 'fatia'; if (g.modo === 'marco') g.pct = 0; }
  else if (k === 'icone') g.icone = OBJ_3D_ESCOLHA.some(([v]) => v === t.value) ? t.value : '';
  else if (k === 'valor') { if (oculto() && !t.value.trim()) return; const v = t.value.trim() === '' ? 0 : parseReais(t.value); if (Number.isNaN(v) || v < 0) { toast('Valor inválido. Use números como 250.000,00.'); t.value = g.valor ? nf.format(g.valor) : ''; return; } g.valor = v; }
  else if (k === 'ano') { const a = parseInt(t.value, 10); if (t.value.trim() === '') g.ano = null; else if (!anoValido(a)) { toast('Informe um ano entre 1990 e 2100.'); t.value = g.ano || ''; return; } else g.ano = a; }
  else if (k === 'pct') {
    let v = parseInt(String(t.value).replace(/\D/g, ''), 10); if (!Number.isFinite(v) || v < 0) v = 0;
    const outros = objLista().filter((x) => x !== g).reduce((s, x) => s + x.pct, 0); const max = Math.max(0, 100 - outros);
    if (v > max) { toast(`A soma das fatias vai até 100%. Este objetivo ficou com ${max}%.`); v = max; }
    g.pct = Math.min(100, v);
  }
  objSalvar(); renderLater();
  // redesenha a tela depois que o foco já passou para o próximo campo, e devolve o foco a ele
  setTimeout(() => {
    const at = document.activeElement; const sel = at && at.dataset && at.dataset.objf ? `[data-objf="${at.dataset.objf}"][data-id="${at.dataset.id}"]` : null;
    renderAdmin(); if (sel) { const n = document.querySelector('#admin ' + sel); if (n) n.focus(); }
  }, 0);
}

/* ---------- consultor: resumo dos objetivos de um cliente ---------- */
function objResumoCliente(d) {
  const L = E.normObjetivos(d || {}); if (!L.length) return '–';
  return L.length === 1 ? objNomeDe(L[0]) : `${objNomeDe(L[0])} +${L.length - 1}`;
}

/* ---------- Futuro (área do menu): sonhos com etapas, reserva guiada e previsão do ano. Só lê o engine
   (E.analiseObjetivos, E.etapasObjetivo, E.metaReserva, E.previsaoAno); gravar sonho continua por objSalvar. ---------- */
function futHoje() { return { ano: NOW_Y, mes: NOW_M, dia: new Date().getDate() }; }
function viewFuturo() {
  const A = objAnalise(); const B = objBase(); const C = S.C; const hj = futHoje();
  const quando = (p) => (p ? MES[p.mes] + ' de ' + p.ano : 'sem previsão');
  const sonhos = A.itens.map((g) => {
    const et = g.valor > 0 ? E.etapasObjetivo({ valor: g.valor, saldo: g.saldo, aporte: g.aporte, retorno: B.retorno, hoje: { ano: hj.ano, mes: hj.mes }, prazo: g.prazo }) : [];
    const prox = et.find((e) => !e.atingido); const at = prox && prox.atraso;
    const tag = at == null ? '' : at > 0 ? `<span class="ft-tag warn">${at} ${at === 1 ? 'mês' : 'meses'} atrasado</span>` : at < 0 ? `<span class="ft-tag pos">${-at} ${at === -1 ? 'mês' : 'meses'} adiantado</span>` : '<span class="ft-tag pos">No ritmo</span>';
    const passos = et.map((e) => `<li class="${e.atingido ? 'ok' : e === prox ? 'agora' : ''}" title="${pct(e.pct)}: ${brl0(e.valor)}${e.atingido ? ' · alcançada' : ' · ' + quando(e.previsto)}"><i></i><small>${pct(e.pct)}</small></li>`).join('');
    return `<article class="ft-sonho"><header><h3>${esc(objNomeDe(g))}</h3>${tag}</header>
      <p class="ft-num">${pct(g.progresso)}</p><p class="ft-sub">${brl0(g.saldo)} de ${brl0(g.valor)} · previsão <b>${esc(quando(g.previsto))}</b></p>
      ${passos ? `<ol class="ft-etapas" aria-label="Etapas do sonho">${passos}</ol>` : ''}
      ${prox ? `<p class="ft-prox">Próxima etapa: <b>${brl0(prox.valor)}</b> em ${esc(quando(prox.previsto))}</p>` : ''}</article>`;
  }).join('');
  const R = E.metaReserva({ C, varia: !!S.profile.rendaVaria, patrimonio: C.patrimonio[S.year === NOW_Y ? NOW_M : 11], hoje: { ano: hj.ano, mes: hj.mes } });
  const temRes = objLista().some((g) => g.tipo === 'reserva');
  const res = R && R.meta > 0 ? `<section class="card ft-res"><div class="c-h"><h3>Reserva de emergência</h3></div>
    <p class="ft-num">${R.cobertos >= 6 ? '6+' : (R.cobertos || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} <small>${R.cobertos >= 6 ? 'meses cobertos: reserva completa' : 'de 6 meses cobertos'}</small></p>
    <div class="bar"><i style="width:${Math.min(100, (R.pct || 0) * 100)}%"></i></div>
    <p class="ft-sub">Meta ${brl0(R.meta)}${R.falta > 0 ? ` · faltam <b>${brl0(R.falta)}</b>` : ' · completa'}</p>
    ${!temRes && R.falta > 0 ? '<button class="btn sm" data-act="fut-reserva">Criar como sonho</button>' : ''}</section>` : '';
  const P = S.year === NOW_Y ? E.previsaoAno({ C, plan: S.plan, hoje: hj }) : null;
  const mx = P ? Math.max(1, ...P.meses.map((x) => Math.abs(x.sobra))) : 1;
  const ano = P ? `<section class="card ft-ano"><div class="c-h"><h3>Previsão de ${S.year}</h3></div>
    <p class="ft-num">${brl0(P.total)} <small>de sobra no ano</small></p>
    <div class="ft-barras" role="img" aria-label="Sobra de cada mês: real, agora e prevista">${P.meses.map((x) => `<span class="${x.tipo}${x.sobra < 0 ? ' neg' : ''}" title="${MES[x.mes]}: ${brl0(x.sobra)}"><i style="height:${Math.max(3, Math.abs(x.sobra) / mx * 100)}%"></i><small>${MES[x.mes]}</small></span>`).join('')}</div></section>` : '';
  return `<div class="page-h"><div><h1>Futuro</h1></div><div class="page-act"><button class="btn ghost" data-act="objetivos-abrir">Gerenciar sonhos</button></div></div>
    <div class="ft-grid">${sonhos || '<section class="card"><p class="keep">Nenhum sonho ainda.</p><button class="btn" data-act="objetivos-abrir">Criar o primeiro</button></section>'}</div>
    <div class="ft-duo">${res}${ano}</div>`;
}
function futReserva() {
  const R = E.metaReserva({ C: S.C, varia: !!S.profile.rendaVaria, patrimonio: S.C.patrimonio[S.year === NOW_Y ? NOW_M : 11], hoje: { ano: NOW_Y, mes: NOW_M } }); if (!R || !R.objetivo) return;
  S.profile.objetivos = (S.profile.objetivos || []).concat([R.objetivo]); objSalvar(); touch('profile'); render(); toast('Reserva criada como sonho.');
}
