/* Primeiros passos do cliente novo (item D): 5 missões conferidas nos próprios dados por E.trilhaComeco (testado).
   - Pílula flutuante com anel de progresso acima da barra de abas (App) ou no canto (computador): sempre à mão, sem ocupar a tela.
   - Tocar abre "Sua jornada": tela cheia no azul da marca, um caminho que acende passo a passo, o próximo em destaque e a
     recompensa no fim (o globo do patrimônio). Abre sozinha uma vez na primeira entrada da conta nova.
   Some depois de 60 dias de conta, ao completar (comemora uma vez) ou se o cliente esconder. */
'use strict';

const TRILHA_SUB = { gasto: 'Leva 10 segundos. Cada gasto anotado ensina o app a cuidar do seu mês.', renda: 'É a base de tudo: com ela o app calcula quanto dá para gastar e guardar.',
  sonho: 'Uma viagem, a reserva, a casa. O app mostra quanto guardar e quando chega.', importar: 'Um arquivo do banco traz o mês inteiro de uma vez, já organizado.',
  captura: 'Conecte o banco ou o celular e os gastos passam a entrar sozinhos.',
  fixos: 'Aluguel, luz, escola: o app reserva esse dinheiro antes de dizer quanto sobra.', limite: 'Diga até onde quer ir. O app avisa antes de passar.', banco: 'Conecte uma vez, ou traga um extrato, e o mês entra inteiro.', invest: 'Tudo o que você tem, num lugar só e com o total à vista.',
  meta: 'Um valor por mês. O app mostra se você chegou lá.', perfil: 'Poucas perguntas para saber quanto risco combina com você.', nathan: 'Diga o que você quer resolver primeiro.' };
const TRILHA_IC = {
  gasto: icn('carteira'),
  renda: icn('rendas'),
  sonho: icn('estrela'),
  importar: icn('doc_baixa'),
  captura: icn('raio'), fixos: icn('casa'), limite: icn('medidor'), banco: icn('banco'), invest: icn('barras'), meta: icn('alvo'), perfil: icn('escudo'), nathan: icn('balao'),
  ok: icn('check'),
  globo: icn('globo'),
};

const trilhaDados = () => E.trilhaComeco(S.plans, S.profile, planoAtual()); // cada plano tem o seu caminho
function trilhaMostrar(T) {
  const p = S.profile; if (!p || p.trilhaOculta || S.isAdmin || S.screen !== 'app') return false;
  // plano novo: a jornada recomeça com os passos dele (o que já estava feito não comemora de novo)
  const pl = planoAtual(); if (p.trilhaPlano !== pl) { const antes = p.trilhaPlano; Object.assign(p, { trilhaPlano: pl, trilhaVistas: T.itens.filter((i) => i.feito).map((i) => i.id) }); if (antes) Object.assign(p, { trilhaEm: new Date().toISOString(), trilhaAberta: false, trilhaFesta: '' }); touch('profile'); }
  if (T.completa) return p.trilhaFesta !== 'vista';
  return E.diasDeConta(p.trilhaEm || p.criadoEm) < 60;
}
// a jornada só abre sozinha depois do Face ID, do Tudo pronto e do tour, e com a tela livre
// conta nova no App que ainda não passou pelo primeiro uso guiado: ele vem antes dos pedidos e do tour
const trilhaPrimeiro = () => { if (!modoBasico() || !S.profile || S.profile.trilhaAberta || semPlano()) return false; const T = trilhaDados(); return !!T && !T.completa && trilhaMostrar(T); };
const trilhaLivre = () => S.screen === 'app' && !!S.profile && !TOUR && !(typeof AB !== 'undefined' && AB) && (trilhaPrimeiro() || (!S.profile.tourPendente && !S.profile.bvPronto)) && !document.querySelector('.trj, .bv-fid, .bv-pronto, .ofr-tela, .tst, .ppf, .bas-gp, dialog[open]');
function trilhaHtml() { return ''; } // o cartão no meio da tela saiu: agora é a pílula e a tela da jornada

// anel de progresso (SVG) usado na pílula e no topo da jornada
const trilhaAnel = (f, r, w) => { const c = 2 * Math.PI * r; return `<svg class="trj-anel" viewBox="0 0 ${2 * r + w} ${2 * r + w}" aria-hidden="true"><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" stroke-width="${w}" class="f"/><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" stroke-width="${w}" class="v" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/></svg>`; };

// chamada no fim de cada render(): põe, atualiza ou tira a pílula; comemora missões novas; abre a jornada na primeira vez
function trilhaSync() {
  const T = S.profile ? trilhaDados() : null; let el = document.getElementById('trj-pilula');
  if (!T || semPlano() || !trilhaMostrar(T) || (modoBasico() && ((S.basPilha || []).length || basAba() !== 'inicio'))) { if (el) el.remove(); return; }
  const p = S.profile; const vistas = p.trilhaVistas || []; const novas = T.itens.filter((i) => i.feito && !vistas.includes(i.id)).map((i) => i.id);
  if (!el) { el = document.createElement('button'); el.id = 'trj-pilula'; el.type = 'button'; el.dataset.act = 'trilha-abrir'; document.body.append(el); }
  el.className = `trj-pil${modoBasico() ? scrollY > 90 ? ' mini' : '' : ' pc'}${novas.length ? ' nova' : ''}${T.completa ? ' completa' : ''}`;
  el.setAttribute('aria-label', `Primeiros passos: ${T.feitas} de ${T.total}`);
  el.innerHTML = `<span class="trj-pil-a">${trilhaAnel(T.feitas / T.total, 15, 4)}<b>${T.completa ? TRILHA_IC.ok : T.feitas}</b></span><span class="trj-pil-t"><b>${T.completa ? 'Jornada completa' : 'Primeiros passos'}</b><small>${T.completa ? 'Toque para ver' : `${T.feitas} de ${T.total} · ${esc(T.proxima.t.toLowerCase())}`}</small></span>`;
  if (novas.length) { p.trilhaVistas = vistas.concat(novas); touch('profile'); setTimeout(() => trilhaComemora(T.completa), 300); }
  if (!p.trilhaAberta && !T.completa && trilhaLivre()) setTimeout(() => { if (S.profile !== p || p.trilhaAberta || !trilhaLivre()) return; p.trilhaAberta = true; S.chegou = true; touch('profile'); if (modoBasico()) guiAbrir(); else trilhaAbrir(); }, modoBasico() ? 3200 : 1400); // no App, um instante para ela ver o próprio plano
}

// rolando o Início, a pílula vira só o anel no canto, para não tapar os cartões
addEventListener('scroll', () => { const el = document.getElementById('trj-pilula'); if (el && !el.classList.contains('pc')) el.classList.toggle('mini', scrollY > 90); }, { passive: true });

function trilhaComemora(completa) {
  if (completa && !S.profile.globoEm && gboNasce()) return; // terminou: o planeta dela nasce
  try { if (typeof basSom === 'function') basSom(completa ? 'conquista' : 'sonho-ok'); if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* sem som */ }
  const s = !completa && modoBasico() && document.querySelector('#trj-pilula small'); // no App, a própria pílula conta: nada de balão por cima dela
  if (s) { const t = s.textContent; s.textContent = 'Mais um passo feito'; setTimeout(() => { if (s.isConnected) s.textContent = t; }, 2600); } else toast(completa ? 'Jornada completa. O app agora é todo seu!' : 'Passo concluído. Mais perto de ter o app com a sua cara.');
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
      <p>${T.completa ? 'O app já conhece o seu dinheiro. Agora é só acompanhar.' : 'Passos curtos, um por vez, e o app passa a cuidar do seu dinheiro do seu jeito.'}</p></div>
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
  if (modoBasico()) return setTimeout(guiAbrir, 200, id); // no App, o Cifrão pergunta e já grava (guiado.js)
  const saas = { gasto: () => (typeof openLanc === 'function' ? openLanc() : null), renda: () => { S.view = 'rendas'; render(); }, sonho: () => basAbrir('sonho-novo'),
    importar: () => (typeof abrirIngestao === 'function' ? abrirIngestao() : null), captura: () => (typeof ofAbrir === 'function' ? ofAbrir() : null), fixos: () => openLanc(), limite: () => { S.view = 'despesas'; render(); }, banco: () => ofAbrir(), invest: () => { S.view = 'inv'; render(); }, meta: () => { S.view = 'inv'; render(); }, perfil: () => refazerPerfil(), nathan: () => { S.profile.guiaNathan = 'sim'; touch('profile'); pfAbrirUrl(waLink(baseMsg('Acabei de entrar na Assessoria.'))); } };
  setTimeout(saas[id] || (() => {}), 200);
}
