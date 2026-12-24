/* Primeiros passos do cliente novo (item D): 5 missões conferidas nos próprios dados por E.trilhaComeco (testado).
   - Pílula flutuante com anel de progresso acima da barra de abas (App) ou no canto (computador): sempre à mão, sem ocupar a tela.
   - Tocar abre "Sua jornada": tela cheia no azul da marca, um caminho que acende passo a passo, o próximo em destaque e a
     recompensa no fim (o globo do patrimônio). Abre sozinha uma vez na primeira entrada da conta nova.
   Some depois de 60 dias de conta, ao completar (comemora uma vez) ou se o cliente esconder. */
'use strict';

const TRILHA_SUB = { gasto: 'Leva 10 segundos. Cada gasto anotado ensina o app a cuidar do seu mês.', renda: 'É a base de tudo: com ela o app calcula quanto dá para gastar e guardar.',
  sonho: 'Uma viagem, a reserva, a casa. O app mostra quanto guardar e quando chega.', importar: 'Um arquivo do banco traz o mês inteiro de uma vez, já organizado.',
  captura: 'Conecte o banco ou o celular e os gastos passam a entrar sozinhos.' };
const TRILHA_IC = {
  gasto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v12H4z"/><path d="M4 11h16M8 15h3"/></svg>',
  renda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12m-5-5 5 5 5-5"/><path d="M5 20h14"/></svg>',
  sonho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3l2.3 5 5.4.5-4.1 3.6 1.2 5.3L12 14.7l-4.8 2.7 1.2-5.3-4.1-3.6 5.4-.5z"/></svg>',
  importar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v6m-3-3 3 3 3-3"/></svg>',
  captura: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3 5 14h6l-1 7 8-11h-6z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  globo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"/></svg>',
};

function trilhaDados() { return E.trilhaComeco(S.plans, S.profile); }
function trilhaMostrar(T) {
  const p = S.profile; if (!p || p.trilhaOculta || S.isAdmin || S.screen !== 'app') return false;
  if (T.completa) return p.trilhaFesta !== 'vista';
  return E.diasDeConta(p.criadoEm) < 60;
}
// a jornada só abre sozinha depois do Face ID, do Tudo pronto e do tour, e com a tela livre
const trilhaLivre = () => S.screen === 'app' && !!S.profile && !TOUR && !(typeof AB !== 'undefined' && AB) && !S.profile.tourPendente && !S.profile.bvPronto && !document.querySelector('.trj, .bv-fid, .bv-pronto, .ofr-tela, dialog[open]');
function trilhaHtml() { return ''; } // o cartão no meio da tela saiu: agora é a pílula e a tela da jornada

// anel de progresso (SVG) usado na pílula e no topo da jornada
const trilhaAnel = (f, r, w) => { const c = 2 * Math.PI * r; return `<svg class="trj-anel" viewBox="0 0 ${2 * r + w} ${2 * r + w}" aria-hidden="true"><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" stroke-width="${w}" class="f"/><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" stroke-width="${w}" class="v" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/></svg>`; };

// chamada no fim de cada render(): põe, atualiza ou tira a pílula; comemora missões novas; abre a jornada na primeira vez
function trilhaSync() {
  const T = S.profile ? trilhaDados() : null; let el = document.getElementById('trj-pilula');
  if (!T || semPlano() || !trilhaMostrar(T) || (modoBasico() && ((S.basPilha || []).length || basAba() !== 'inicio'))) { if (el) el.remove(); return; }
  const p = S.profile; const vistas = p.trilhaVistas || []; const novas = T.itens.filter((i) => i.feito && !vistas.includes(i.id)).map((i) => i.id);
  if (!el) { el = document.createElement('button'); el.id = 'trj-pilula'; el.type = 'button'; el.dataset.act = 'trilha-abrir'; document.body.append(el); }
  el.className = `trj-pil${modoBasico() ? '' : ' pc'}${novas.length ? ' nova' : ''}${T.completa ? ' completa' : ''}`;
  el.setAttribute('aria-label', `Primeiros passos: ${T.feitas} de ${T.total}`);
  el.innerHTML = `<span class="trj-pil-a">${trilhaAnel(T.feitas / T.total, 15, 4)}<b>${T.completa ? TRILHA_IC.ok : T.feitas}</b></span><span class="trj-pil-t"><b>${T.completa ? 'Jornada completa' : 'Primeiros passos'}</b><small>${T.completa ? 'Toque para ver' : `${T.feitas} de ${T.total} · ${esc(T.proxima.t.toLowerCase())}`}</small></span>`;
  if (novas.length) { p.trilhaVistas = vistas.concat(novas); touch('profile'); setTimeout(() => trilhaComemora(T.completa), 300); }
  if (!p.trilhaAberta && !T.completa && trilhaLivre()) setTimeout(() => { if (S.profile !== p || p.trilhaAberta || !trilhaLivre()) return; p.trilhaAberta = true; touch('profile'); trilhaAbrir(); }, 1400);
}

function trilhaComemora(completa) {
  try { if (typeof basSom === 'function') basSom(completa ? 'conquista' : 'sonho-ok'); if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* sem som */ }
  toast(completa ? 'Jornada completa. O app agora é todo seu!' : 'Passo concluído. Mais perto de ter o app com a sua cara.');
  if (completa) { S.profile.trilhaFesta = 'vista'; touch('profile'); }
}

// a jornada: tela cheia com o caminho
function trilhaAbrir() {
  document.querySelector('.trj')?.remove(); const T = trilhaDados(); const f = T.feitas / T.total;
  const passo = (i, k) => {
    const prox = T.proxima && T.proxima.id === i.id; const st = i.feito ? 'ok' : prox ? 'prox' : 'trava';
    return `<li class="trj-p ${st}" style="--k:${k}"><span class="trj-no" aria-hidden="true">${i.feito ? TRILHA_IC.ok : TRILHA_IC[i.id]}</span>
      <div class="trj-c"><small>Passo ${k + 1}${i.feito ? ' · feito' : ''}</small><b>${esc(i.t)}</b>${prox ? `<p>${TRILHA_SUB[i.id]}</p><button type="button" class="trj-ir" data-act="trilha-ir" data-v="${i.id}">Começar agora</button>`
        : i.feito ? '' : `<button type="button" class="trj-ir2" data-act="trilha-ir" data-v="${i.id}">Pular para este</button>`}</div></li>`;
  };
  const premio = `<li class="trj-p premio ${T.completa ? 'ok' : 'trava'}" style="--k:${T.total}"><span class="trj-no" aria-hidden="true">${TRILHA_IC.globo}</span>
    <div class="trj-c"><small>Recompensa</small><b>Seu universo financeiro</b><p>${T.completa ? 'Liberado: o seu patrimônio vira um globo que gira.' : 'Complete a jornada e o seu patrimônio vira um globo que gira.'}</p>${T.completa ? '<button type="button" class="trj-ir" data-act="trilha-globo">Abrir o meu universo</button>' : ''}</div></li>`;
  const el = document.createElement('div'); el.className = 'trj'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Primeiros passos');
  el.innerHTML = `<i class="trj-pts" aria-hidden="true"></i><i class="trj-aur" aria-hidden="true"></i>
    <header class="trj-top"><button type="button" class="trj-x" data-act="trilha-fechar" aria-label="Fechar">×</button></header>
    <div class="trj-cab"><span class="trj-grande">${trilhaAnel(f, 54, 8)}<span><b>${Math.round(f * 100)}%</b><small>${T.feitas} de ${T.total}</small></span></span>
      <h2>${T.completa ? 'Você chegou lá' : T.feitas ? 'Continue de onde parou' : 'Sua jornada começa aqui'}</h2>
      <p>${T.completa ? 'O app já conhece o seu dinheiro. Agora é só acompanhar.' : 'Cinco passos curtos e o app passa a cuidar do seu dinheiro do seu jeito.'}</p></div>
    <ol class="trj-cam">${T.itens.map(passo).join('')}${premio}</ol>
    <button type="button" class="trj-esc" data-act="trilha-esconder">Não mostrar mais</button>`;
  document.body.append(el); setTimeout(() => el.classList.add('on'), 20);
  el.querySelector('.trj-ir')?.focus({ preventScroll: true });
  const tecla = (e) => { if (e.key === 'Escape') { trilhaFechar(); document.removeEventListener('keydown', tecla); } }; document.addEventListener('keydown', tecla);
}
function trilhaFechar() { const el = document.querySelector('.trj'); if (!el) return; el.classList.remove('on'); setTimeout(() => el.remove(), 320); }

// leva ao lugar de cada missão, no App ou no computador
function trilhaIr(id) {
  trilhaFechar();
  if (modoBasico()) {
    const app = { gasto: () => basAbrir('gasto'), renda: () => basAbrir('entrada'), sonho: () => basAbrir('sonho-novo'), importar: () => basIngAbrir(), captura: () => basAbrir('anotar') };
    return setTimeout(app[id] || (() => {}), 200);
  }
  const saas = { gasto: () => (typeof openLanc === 'function' ? openLanc() : null), renda: () => { S.view = 'rendas'; render(); }, sonho: () => { S.view = 'futuro'; render(); },
    importar: () => (typeof abrirIngestao === 'function' ? abrirIngestao() : null), captura: () => (typeof ofAbrir === 'function' ? ofAbrir() : null) };
  setTimeout(saas[id] || (() => {}), 200);
}
