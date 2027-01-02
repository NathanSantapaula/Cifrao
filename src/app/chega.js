/* O que chega sozinho no App (celular), com a mesma onda de quando um gasto é anotado (basOnda.passa, onda.js):
   - chegaAviso: aviso no alto da tela, com uma onda curta na cor do assunto; tocar leva até ele. chegaSync mostra os avisos do cliente pouco depois de entrar.
   - chegaNova: pop-up da novidade mais recente, com a onda inteira na cor do tema; a lista e a página de cada uma também ficam aqui (CHEGA_NOVAS).
   Sem WebGL2 ou com "reduzir movimento", o que chega só aparece. */
const chegaCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const chegaPonto = (el, d) => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return { left: x - d / 2, top: y - d / 2, width: d, height: d }; }; // o círculo de onde a onda sai

/* ---------- aviso no alto ---------- */
// n: { titulo, texto, grupo, nivel, ir, peso } ; ir() é o toque. Com n.html, o miolo é outro desenho (ilhaPalco, em ilha.js), com n.dur, n.som e n.fim. Quem decide a vez é a fila, logo abaixo.
/* A fila: tudo o que aparece no alto (avisos, cenas da Ilha Dinâmica e os papéis, ilha-papel.js) passa por aqui, um de cada vez, com um respiro entre eles.
   n.ja: resposta direta a um toque da pessoa (desfazer, posso?, print): aparece na hora, e o que estava no alto e mal tinha começado volta para a fila.
   n.peso: quem passa na frente (3 hora marcada ou gasto dela, 2 dinheiro que se mexeu, 1 aviso, 0 curiosidade). O mesmo assunto (n.id ou n.classe) não entra duas vezes,
   o que esperou demais perdeu a hora, e nunca são mais de três sozinhos por minuto. n.antes(segue): o que acontece na tela antes de abrir (moedas, anel).
   n.mostra(fim): quem tem desenho próprio e avisa quando acabou. */
const FILA = [], FILA_ESPERA = 3 * 60e3; let filaT = 0, filaAgora = null, filaSos = [];
const filaOcupa = () => !!document.querySelector('.chega, .ilf, .ilh-mo, .ilh-anel, .ilh-leva');
function filaLivre() {
  if (filaAgora && !filaOcupa() && Date.now() - filaAgora._em > 5000) filaAgora = null; // algo tirou a cena da tela sem avisar
  return !filaAgora && !filaOcupa() && !document.hidden && !window.soCena && S.screen === 'app' && performance.now() - (S.abSaiu || -9e3) > 2600 && !(S.basPilha || []).length && !S.wgEdit
    && !document.querySelector('.gui, .ppf, .tour, .avl, .bas-fe, .bas-lan, .bas-gp, .bas-ok, .bas-onda, .ofr-tela, .tst, .trj, dialog[open]');
}
function chegaAviso(n) {
  n._k = n.id || n.classe || n.cena || n.titulo; n._q = Date.now();
  if (n.ja) { const a = filaAgora; if (a && !a.ja && Date.now() - a._em < 2500) FILA.unshift(a); document.querySelectorAll('.chega, .ilf, .ilh-mo, .ilh-anel').forEach((x) => x.remove()); return filaVai(n); }
  const i = FILA.findIndex((x) => x._k === n._k); if (i >= 0) FILA[i] = n; else FILA.push(n); filaAnda();
}
function filaAnda() {
  clearTimeout(filaT); const t = Date.now(); for (let i = FILA.length - 1; i >= 0; i--) if (t - FILA[i]._q > FILA_ESPERA) FILA.splice(i, 1); if (!FILA.length) return;
  filaSos = filaSos.filter((x) => t - x < 60e3); if (filaSos.length >= 3 || !filaLivre()) { filaT = setTimeout(filaAnda, filaSos.length >= 3 ? 4000 : 600); return; }
  let i = 0; FILA.forEach((x, k) => { if ((x.peso == null ? 1 : x.peso) > (FILA[i].peso == null ? 1 : FILA[i].peso)) i = k; }); filaSos.push(t); filaVai(FILA.splice(i, 1)[0]);
}
function filaVai(n) { clearTimeout(filaT); n._em = Date.now(); filaAgora = n; const fim = () => filaFim(n), abre = () => { if (filaAgora !== n) return; if (n.mostra) n.mostra(fim); else chegaMostra(n, fim); }; if (n.antes && !chegaCalmo()) n.antes(abre); else abre(); }
function filaFim(n) { if (filaAgora !== n) return; filaAgora = null; clearTimeout(filaT); if (FILA.length) filaT = setTimeout(filaAnda, 1100); }
function chegaMostra(n, acabou) {
  document.querySelectorAll('.chega').forEach((x) => x.remove());
  const el = document.createElement('div'); el.className = 'chega'; el.setAttribute('role', 'status');
  const naIlha = ilhaTem(); const miolo = n.html || avCartao(n); const tg = n.bt ? 'div' : 'button'; el.innerHTML = `<${tg}${n.bt ? '' : ' type="button"'} class="chega-c">${naIlha ? `<span class="chega-i">${miolo}</span>` : miolo}</${tg}>`; /* n.bt: a cena tem os próprios botões (.ilp-b), e n.bt(i, { el, sai, conta }) responde ao toque */ // a cena do aviso (aviso-cenas.js)
  const b = el.firstElementChild; document.body.appendChild(el); const ilha = naIlha && ilhaAviso(el, b); // com Ilha Dinâmica, ele nasce dela (ilha.js)
  let t = 0, y0 = 0, x0 = 0, preso = false, moveu = false, fora = false;
  const sai = () => { if (fora) return; fora = true; clearTimeout(t); removeEventListener('keydown', tecla); el.classList.add('sai'); const some = () => { el.remove(); acabou(); }; if (ilha) ilha.fecha(some); else setTimeout(some, 300); };
  const conta = () => { clearTimeout(t); if (!acLigado('tempo')) t = setTimeout(sai, n.dur || 7000); }; // "Avisos sem pressa": fica até a pessoa tocar ou arrastar
  const tecla = (e) => { if (e.key === 'Escape') sai(); }; addEventListener('keydown', tecla);
  b.addEventListener('click', (e) => { if (moveu || fora) return; if (n.bt) { const q = e.target.closest('.ilp-b'); if (q) { basSom('toque'); clearTimeout(t); n.bt(q.dataset.b, { el, sai, conta }); } return; } sai(); basSom('toque'); if (n.ir) n.ir(); });
  // arrastar para cima (ou para o lado) dispensa; enquanto o dedo está nele, não some
  b.addEventListener('pointerdown', (e) => { if (e.target.closest('.ilp-b')) { moveu = false; return; } preso = true; moveu = false; x0 = e.clientX; y0 = e.clientY; clearTimeout(t); try { b.setPointerCapture(e.pointerId); } catch (er) { /* segue sem prender */ } });
  b.addEventListener('pointermove', (e) => { if (!preso) return; const dx = e.clientX - x0, dy = e.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 8) moveu = true; if (moveu) b.style.translate = `${dx}px ${dy > 0 ? dy / 4 : dy}px`; });
  const solta = (e) => { if (!preso) return; preso = false; if (moveu && (e.clientY - y0 < -28 || Math.abs(e.clientX - x0) > 90)) return sai(); b.style.translate = ''; conta(); };
  b.addEventListener('pointerup', solta); b.addEventListener('pointercancel', solta); b.addEventListener('focus', () => clearTimeout(t)); b.addEventListener('blur', conta);
  // efeito do Toast de vidro (liquid-glass.js), com o aviso no desenho dele: a página se inclina até o aviso, ele sobe de dentro dela e a onda corre ao largar; sem WebGL2, só sobe
  const entra = () => { if (fora) return; el.classList.add('on'); if (ilha) ilha.abre(); basRetorno('toque'); basSom(n.som || (n.nivel === 'critico' ? 'serio' : n.grupo === 'conquista' ? 'bom' : 'aviso')); if (n.entrou) n.entrou(el, sai); if (n.html && el.classList.contains('on')) el.firstElementChild.querySelectorAll('.ilp').forEach((x) => x.classList.add('vai')); acAcende(); if (acLigado('falar')) acDiz(b.innerText); conta(); };
  const espera = window.LiquidGlass && !ilha && !n.html ? LiquidGlass.chegar(b) : 0;
  setTimeout(entra, espera);
}

/* ---------- novidades do app ---------- */
/* Para anunciar uma novidade: um item novo no ALTO da lista. O pop-up mostra só o primeiro, uma vez por conta (S.profile.novaVista); a lista completa fica
   em Perfil › Configurações › Novidades (tela "novidades") e cada uma tem a sua página (tela "novidade").
   id: não muda depois de publicado. em: dia em que saiu (conta criada depois não vê o pop-up). tags: Novidade, Melhoria ou Correção. capa: o título da capa, com o
   trecho em destaque entre *asteriscos*. sub: a linha da capa. arte: desenho da capa (NOV_ARTE). resumo: o parágrafo do pop-up e da página.
   novo / melhor / certo: listas de [título, explicação]. ir: [botão, função] (opcional), o que o cliente abre para experimentar. */
const CHEGA_NOVAS = [
  { id: 'avisos-topo', em: '2026-12-21', tags: ['Novidade', 'Melhoria'], titulo: 'Avisos que chegam até você', capa: '*Avisos* que chegam até você', sub: 'No alto da tela, na hora certa.', arte: 'aviso',
    resumo: 'Quando algo pedir a sua atenção, o aviso aparece no alto da tela. Anotar um gasto também ficou mais rápido, e toda novidade do app agora tem um lugar só dela.',
    novo: [['Aviso no alto da tela.', 'Aparece pouco depois de você entrar. Toque para abrir ou arraste para cima para dispensar.'], ['Puxe para registrar.', 'Gasto, entrada e investimento numa tela só: preencha o valor e puxe a bola para cima.'], ['Família.', 'Separe os gastos, as entradas e os investimentos de cada pessoa da casa. Faz parte do plano Assessoria.'], ['Outras contas.', 'Leve as contas do mês para a agenda, uma cópia dos seus dados para o Drive ou o seu mês para uma planilha.'], ['Página de Novidades.', 'Tudo o que muda no app fica em Perfil, Configurações, Novidades.']],
    melhor: [['Cartões.', 'O cartão novo é montado na sua frente, e agora dá para excluir um cartão: os gastos continuam anotados, só ficam sem ele.'], ['Vários gastos de uma vez.', 'Dentro de uma categoria, segure um gasto para selecionar vários e trocar o cartão, trocar a categoria ou apagar.'], ['Barra de abas.', 'A aba escolhida virou uma lente de vidro que desliza e segue o dedo.']],
    ir: ['Ver meus avisos', () => basAbrir('avisos-tela')] },
  { id: 'cartoes-roleta', em: '2026-12-07', tags: ['Novidade', 'Melhoria'], titulo: 'Seus cartões numa tela só deles', capa: 'Todos os seus *cartões* num giro', sub: 'Deslize e escolha.', arte: 'cartao',
    resumo: 'Os seus cartões ganharam uma tela própria: deslize para girar entre eles e toque para ver os gastos de cada um.',
    novo: [['Cartões em roleta.', 'Os cartões giram com o dedo, com o da frente em destaque.'], ['Busca na carteira.', 'A lupa da Carteira encontra qualquer ativo pelo nome.']],
    melhor: [['Carteira no mês escolhido.', 'Escolha o mês e veja como a carteira estava nele.'], ['Avisos.', 'Arraste um aviso para o lado para limpar.']],
    ir: ['Ver meus cartões', () => basAbrir('cartoes')] },
  { id: 'conectar-banco', em: '2026-11-29', tags: ['Novidade'], titulo: 'Conecte o seu banco', capa: 'Conecte o seu *banco*', sub: 'Os lançamentos entram sozinhos.', arte: 'banco',
    resumo: 'Pelo Open Finance, os gastos, os aportes e o saldo dos seus investimentos entram no app sem você digitar. Disponível nos planos Investidor e Assessoria.',
    novo: [['Contas conectadas.', 'Escolha a instituição, autorize pelo Open Finance e pronto.'], ['Investimentos com o saldo de hoje.', 'O valor de cada aplicação vem direto do banco.'], ['Você no controle.', 'Dá para desconectar quando quiser. O que já entrou continua no seu planejamento.']],
    ir: ['Abrir Contas conectadas', () => basAbrir('contas')] },
  { id: 'voz', em: '2026-11-17', tags: ['Novidade'], titulo: 'Converse por voz com o Cifrão', capa: 'Fale com o *Cifrão*', sub: 'Pergunte e ouça a resposta.', arte: 'voz',
    resumo: 'Pergunte sobre o seu dinheiro em voz alta e ouça a resposta, sem digitar nada.',
    novo: [['Conversa por voz.', 'Toque no botão de voz do assistente e fale. O Cifrão escuta, responde e reage à conversa.']],
    ir: ['Conversar com o Cifrão', () => basAbrir('voz')] },
  { id: 'sequencia', em: '2026-10-23', tags: ['Novidade'], titulo: 'Cada mês investido acende uma estrela', capa: 'Cada aporte *acende uma estrela*', sub: 'Sequência e medalhas.', arte: 'ceu',
    resumo: 'Os meses seguidos com investimento formam constelações de verdade no seu céu, e os marcos viram medalhas.',
    novo: [['Sequência.', 'Veja há quantos meses você investe sem parar e quanto falta para o próximo marco.'], ['Constelações.', 'Cada mês com aporte acende uma estrela de uma constelação real.'], ['Retrospectiva do mês.', 'No começo de cada mês, um resumo do que passou, pronto para compartilhar.']],
    ir: ['Ver minha sequência', () => basAbrir('sequencia')] },
  { id: 'universo', em: '2026-10-16', tags: ['Novidade'], titulo: 'O seu universo financeiro', capa: 'O seu *universo* financeiro', sub: 'O patrimônio num globo que gira.', arte: 'globo',
    resumo: 'O seu patrimônio virou um globo: investimentos, aportes e proventos giram em volta dele, e tocar em cada um mostra o valor. Disponível nos planos Investidor e Assessoria.',
    novo: [['Globo do Patrimônio.', 'Toque num item para ver o valor, arraste para girar e aproxime para ver de perto.'], ['Outros anos.', 'Volte aos anos anteriores e compare.']],
    ir: ['Abrir o globo', () => (aberturaPode() ? aberturaAbrir() : toast('O globo aparece quando houver patrimônio registrado, nos planos Investidor e Assessoria.'))] },
];
// desenhos das capas, em CSS (nada de imagem para baixar); só ilustração, sem valores
const NOV_ARTE = {
  aviso: () => '<i class="nov-o"></i><i class="nov-o b"></i><span class="nov-av"><i></i><span><b></b><em></em></span></span><u></u><u class="c"></u><u></u>',
  cartao: () => '<span class="nov-cc t"></span><span class="nov-cc"><i></i><b></b></span><u class="c"></u><u></u>',
  banco: () => `<span class="nov-ap">${['nubank', 'itau', 'inter', 'bradesco', 'btg', 'c6'].map((k) => instIcone(k)).join('')}</span>`,
  voz: () => `<span class="nov-vz"><i></i></span><span class="nov-on">${[30, 55, 85, 45, 100, 70, 40, 60, 25].map((h) => `<i style="height:${h}%"></i>`).join('')}</span><u></u>`,
  ceu: () => '<svg viewBox="0 0 100 150"><path d="M22 30 44 48 40 78 70 92 78 122M44 48 74 34"/><g><circle cx="22" cy="30" r="4"/><circle cx="44" cy="48" r="5.5"/><circle cx="40" cy="78" r="4"/><circle cx="70" cy="92" r="6"/><circle cx="78" cy="122" r="4"/><circle cx="74" cy="34" r="4.5"/></g></svg>',
  globo: () => '<span class="nov-gl"><i></i><i></i><i></i></span>',
};
const novData = (d, longa) => `${+d.slice(8)} de ${longa ? MES_LONGO[+d.slice(5, 7) - 1].toLowerCase() : MES_LONGO[+d.slice(5, 7) - 1].slice(0, 3).toLowerCase() + '.'} de ${d.slice(0, 4)}`;
const novCapa = (n) => `<span class="nov-capa" aria-hidden="true"><span class="nov-tx"><span class="nov-mk">${logoMarca()}<i>${esc(n.tags[0])}</i></span><small>${novData(n.em, true)}</small><b>${esc(trd(n.capa)).replace(/\*(.+?)\*/g, '<em>$1</em>')}</b><small class="s">${esc(n.sub)}</small></span><span class="nov-tela nov-${n.arte}">${NOV_ARTE[n.arte] ? NOV_ARTE[n.arte]() : ''}</span></span>`;
const novTags = (n) => `<span class="nov-tags">${n.tags.map((t) => `<i>${esc(t)}</i>`).join('')}<time datetime="${n.em}">${novData(n.em)}</time></span>`;
// tela com todas as novidades, da mais nova para a mais antiga
const basTelaNovidades = () => basCfPg('nov-pg', 'Novidades', 'Tudo o que mudou no app.', '', `<ul class="nov-l">${CHEGA_NOVAS.map((n) => `<li><button type="button" class="card nov-c" ${basIr('novidade', { id: n.id })}>${novCapa(n)}<span class="nov-ct">${novTags(n)}<b>${esc(n.titulo)}</b></span></button></li>`).join('')}</ul>`);
// a página de uma novidade
function basTelaNovidade(o) {
  const n = CHEGA_NOVAS.find((x) => x.id === o.id); if (!n) return basSumiu();
  const sec = (t, L) => (L && L.length ? `<h2>${t}</h2><ul>${L.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join('')}</ul>` : '');
  return basPgAzul('bas-pg-cf nov-pg nov-det', 'Novidades', '', `<article class="nov-art">${novCapa(n)}${novTags(n)}
    <h1>${esc(n.titulo)}</h1><p>${esc(n.resumo)}</p>${sec('Novo', n.novo)}${sec('Melhorou', n.melhor)}${sec('Corrigido', n.certo)}
    ${n.ir ? `<button type="button" class="btn primary lg bas-cta" data-nov="ir" data-id="${esc(n.id)}">${esc(n.ir[0])}</button>` : ''}</article>`, `<button class="bell bas-cal-b" data-nov="partilhar" data-id="${esc(n.id)}" aria-label="Compartilhar esta novidade">${I_PARTILHA}</button>`);
}
BAS_TELAS.novidades = basTelaNovidades; BAS_TELAS.novidade = basTelaNovidade; BAS_SEM_OLHO.push('novidades', 'novidade');
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-nov]'); if (!b) return; const n = CHEGA_NOVAS.find((x) => x.id === b.dataset.id); if (!n) return;
  if (b.dataset.nov === 'ir') return void n.ir[1]();
  const txt = `${n.titulo}. ${n.resumo}`; if (navigator.share) return void navigator.share({ title: `Novidade no ${CFG.marca || 'app'}`, text: txt }).catch(() => {});
  (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Novidade copiada. É só colar onde quiser.'), () => toast('Não deu para compartilhar neste aparelho.'));
});
// pop-up ao entrar: a mesma folha do app (arrastar para baixo fecha), chegando com a onda
function chegaNova(n) {
  document.querySelector('.bas-gp')?.remove(); const w = document.createElement('div'); w.className = 'bas-gp chega-n'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', `Novidade: ${n.titulo}`);
  w.innerHTML = `<button class="bas-gp-fundo" data-act="bas-gp-fechar" aria-label="Fechar" tabindex="-1"></button><div class="bas-gp-f" tabindex="-1"><i class="bas-gp-alca" aria-hidden="true"></i>
    <div class="chega-n-h"><span>Novidade</span><button type="button" class="chega-n-x" data-act="bas-gp-fechar" aria-label="Fechar">${I.x}</button></div>${novCapa(n)}${novTags(n)}<b class="chega-n-t">${esc(n.titulo)}</b><p>${esc(n.resumo)}</p>
    <button type="button" class="btn primary lg" ${basIr('novidade', { id: n.id })}>Ver novidade</button><button type="button" class="btn lg chega-n-nao" data-act="bas-gp-fechar">Agora não</button></div>`;
  document.body.appendChild(w); basGpArrastar(w); const f = w.querySelector('.bas-gp-f');
  w._esc = (e) => { if (e.key === 'Escape') return basGastoFechar(); if (e.key !== 'Tab') return; const bs = [...f.querySelectorAll('button')]; e.preventDefault(); bs[(bs.indexOf(document.activeElement) + (e.shiftKey ? bs.length - 1 : 1) + bs.length) % bs.length].focus(); }; addEventListener('keydown', w._esc);
  basOnda.passa({ left: innerWidth / 2 - 36, top: innerHeight - 72, width: 72, height: 72 }, w, '.chega-n, .toast', (onda) => { if (!w.isConnected || w.classList.contains('sai')) return; w.classList.toggle('espera', onda); w.classList.add('on'); basHaptico(); basSom('nova'); f.focus({ preventScroll: true }); });
}

/* ---------- quando chega ---------- */
// O aviso espera a tela ficar calma: App aberto numa aba, sem tela empilhada, folha, globo, tour ou trava por cima.
function chegaLivre() {
  if (filaAgora || FILA.length || S.chegou || S.screen !== 'app' || !S.profile || !modoBasico() || document.hidden || /* na primeira visita, nada interrompe */ (S.basPilha || []).length || S.wgEdit || performance.now() - (S.abSaiu || -9e3) < 2600 /* o Cifrão ainda está pulando do planeta para cá: a onda do aviso fotografava ele no ar */ || document.querySelector('.chega, .chega-n, .bas-onda, dialog[open], .toast.on')) return false;
  const p = document.elementFromPoint(innerWidth / 2, innerHeight * 0.4), q = document.elementFromPoint(innerWidth / 2, 40); return !!(p && q && p.closest('#app') && q.closest('#app'));
}
// cada aviso não lido aparece no alto uma vez por dia neste aparelho
const chegaVistos = () => { try { const v = JSON.parse(localStorage.getItem('fp:chega') || '{}'); return v.dia === hojeISO() ? v.ids : []; } catch (e) { return []; } };
function chegaVisto(id) { const v = chegaVistos(); if (!v.includes(id)) try { localStorage.setItem('fp:chega', JSON.stringify({ dia: hojeISO(), ids: v.concat(id) })); } catch (e) { /* sem armazenamento: pode repetir */ } }
let chegaT = 0, chegaEntrou = null; // chegaEntrou: avisos que já existiam ao entrar (destes, só um aparece por vez que o app é aberto)
function chegaSync() { if (!chegaT && S.screen === 'app' && modoBasico()) { if (!chegaEntrou && !window.soCena) basOnda.aquece(true); chegaT = setTimeout(chegaVez, chegaEntrou ? 1500 : 2800); } }
function chegaVez() {
  chegaT = 0; if (S.screen !== 'app' || !modoBasico()) return;
  if (!chegaLivre()) { chegaT = setTimeout(chegaVez, 1500); return; }
  const tg = tgAviso(); if (tg) { chegaAviso(tg); chegaSync(); return; } if (semPlano()) return; if (cbrChama()) { chegaSync(); return; }
  const nova = CHEGA_NOVAS[0]; const p = S.profile;
  if (nova && p.novaVista !== nova.id) { p.novaVista = nova.id; touch('profile'); if (String(p.criadoEm || '').slice(0, 10) < nova.em) { chegaNova(nova); chegaSync(); return; } }
  if (ilmPensaVez() || ilfFatura()) { chegaSync(); return; } const dd = lbDoDia() || avDoDia(); if (dd) { chegaAviso(dd); chegaSync(); return; }
  const vistos = chegaVistos(); const L = notifLista().filter((n) => !n.lida && !vistos.includes(n.id));
  const n = chegaEntrou ? L.find((x) => !chegaEntrou.has(x.id)) : L[0]; if (!chegaEntrou) chegaEntrou = new Set(L.map((x) => x.id)); if (!n) return void (ilmTempo() || avalTalvez() || fbkTalvez());
  chegaEntrou.add(n.id); chegaVisto(n.id); if (/^n_proventos/.test(n.chave)) return ilmProv(n.vars.valor); /* o dividendo tem a cena dele (ilha-mais.js) */ if (/^n_contas/.test(n.chave) && ilfConta()) return; // a conta em aberto sai da fenda (ilha-papel.js)
  chegaAviso(Object.assign({}, n, { ir: () => chegaIr(n.id) }));
}
// o toque leva à tela de avisos, com este em destaque
function chegaIr(id) {
  if (!basPilha().some((t) => t.t === 'avisos-tela')) basAbrir('avisos-tela');
  setTimeout(() => { const li = document.querySelector(`.bas-av3-sw[data-id="${CSS.escape(id)}"]`); if (!li) return; li.scrollIntoView({ block: 'center', behavior: chegaCalmo() ? 'auto' : 'smooth' }); li.classList.add('veio'); setTimeout(() => li.classList.remove('veio'), 2200); }, 520);
}
addEventListener('load', chegaSync); // o primeiro desenho do App pode ter saído antes de este arquivo carregar
