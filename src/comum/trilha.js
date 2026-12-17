/* Trilha de começo (cliente novo): 5 missões conferidas nos próprios dados por E.trilhaComeco (testado).
   Aparece no topo do Início do App e do Hoje do computador nos primeiros 60 dias, até completar ou o cliente esconder.
   Cada missão concluída acende na hora (com som e vibração); a trilha completa comemora uma vez e some. */
'use strict';

const TRILHA_SUB = { gasto: 'Leva 10 segundos. O app aprende com cada um.', renda: 'É a base de tudo: quanto dá para gastar e guardar.', sonho: 'Uma viagem, a reserva, um carro. O app mostra quando chega.',
  importar: 'Um arquivo do banco traz o mês inteiro de uma vez.', captura: 'Conecte o banco ou o celular e os gastos entram sozinhos.' };
const TRILHA_IC = {
  gasto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z"/><path d="M4 11h16M8 15h3"/></svg>',
  renda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12m-5-5 5 5 5-5"/><path d="M5 20h14"/></svg>',
  sonho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3l2.3 5 5.4.5-4.1 3.6 1.2 5.3L12 14.7l-4.8 2.7 1.2-5.3-4.1-3.6 5.4-.5z"/></svg>',
  importar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v6m-3-3 3 3 3-3"/></svg>',
  captura: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3 5 14h6l-1 7 8-11h-6z"/></svg>',
};

function trilhaDados() { return E.trilhaComeco(S.plans, S.profile); }
function trilhaMostrar(T) {
  const p = S.profile; if (!p || p.trilhaOculta || S.isAdmin) return false;
  if (T.completa) return p.trilhaFesta !== 'vista'; // completa: aparece uma última vez para comemorar
  return E.diasDeConta(p.criadoEm) < 60;
}

function trilhaHtml() {
  const T = trilhaDados(); if (!trilhaMostrar(T)) return '';
  const p = S.profile; const vistas = p.trilhaVistas || []; const novas = T.itens.filter((i) => i.feito && !vistas.includes(i.id)).map((i) => i.id);
  if (novas.length) { p.trilhaVistas = vistas.concat(novas); touch('profile'); setTimeout(() => trilhaComemora(T.completa), 350); }
  if (T.completa) { p.trilhaFesta = 'vista'; touch('profile'); }
  const pct = Math.round((T.feitas / T.total) * 100);
  const linhas = T.itens.map((i, k) => {
    const prox = T.proxima && T.proxima.id === i.id; const cls = i.feito ? 'ok' : prox ? 'prox' : '';
    return `<li class="tr-it ${cls}${novas.includes(i.id) ? ' nova' : ''}" style="--i:${k}"><${i.feito ? 'div' : `button type="button" data-act="trilha-ir" data-v="${i.id}"`} class="tr-bt">
      <span class="tr-ic" aria-hidden="true">${i.feito ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : TRILHA_IC[i.id]}</span>
      <span class="tr-tx"><b>${esc(i.t)}</b>${prox ? `<small>${TRILHA_SUB[i.id]}</small>` : ''}</span>${i.feito ? '<span class="tr-feito">Feito</span>' : `<span class="tr-ir" aria-hidden="true">${prox ? 'Fazer' : '›'}</span>`}</${i.feito ? 'div' : 'button'}></li>`;
  }).join('');
  return `<section class="tr card${T.completa ? ' completa' : ''}" aria-label="Comece por aqui">
    <header class="tr-cab"><span class="tr-cif" aria-hidden="true"><span class="cifrao" data-volume></span></span>
      <span class="tr-tit"><b>${T.completa ? 'Tudo pronto!' : 'Comece por aqui'}</b><small>${T.completa ? 'Você deixou o app com a sua cara. Agora é só acompanhar.' : `${T.feitas} de ${T.total} · cada passo deixa o app mais seu`}</small></span>
      <button type="button" class="tr-x" data-act="trilha-esconder" aria-label="Esconder a trilha">×</button></header>
    <div class="tr-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
    ${T.completa ? '' : `<ol class="tr-lista">${linhas}</ol>`}</section>`;
}

function trilhaComemora(completa) {
  const h = document.querySelector('.tr .cifrao');
  try { if (h && window.Cifrao) window.Cifrao.expressao(h, completa ? 'milestone' : 'hop'); } catch (e) { /* sem mascote */ }
  try { if (typeof basSom === 'function') basSom(completa ? 'conquista' : 'sonho-ok'); if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* sem som */ }
  if (completa) toast('Trilha completa. O app agora é todo seu!');
}

// leva ao lugar de cada missão, no App ou no computador
function trilhaIr(id) {
  if (modoBasico()) {
    const app = { gasto: () => basAbrir('gasto'), renda: () => basAbrir('entrada'), sonho: () => basAbrir('sonho-novo'), importar: () => basIngAbrir(), captura: () => basAbrir('contas') };
    return (app[id] || (() => {}))();
  }
  const saas = { gasto: () => (typeof openLanc === 'function' ? openLanc() : null), renda: () => { S.view = 'rendas'; render(); }, sonho: () => { S.view = 'futuro'; render(); },
    importar: () => (typeof abrirIngestao === 'function' ? abrirIngestao() : null), captura: () => (typeof ofAbrir === 'function' ? ofAbrir() : null) };
  (saas[id] || (() => {}))();
}
