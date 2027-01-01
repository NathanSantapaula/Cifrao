/* Galeria de widgets do Início (botão Adicionar widgets): fichas por assunto, blocos do mesmo tamanho com a prévia de verdade e, ao tocar, a prévia grande com o tamanho e um botão.
   A prévia sai de basSecsInicio com o tamanho pedido em S.galTam (lido por basTamDe), então é sempre o widget real com os dados da pessoa.
   Os de PREM_WIDGET se ganham com metas (premios.js): aparecem travados, com o que falta. */
'use strict';

const GAL_TXT = {
  gastomes: 'Quanto já saiu, dia a dia.', entrou: 'Tudo o que entrou, mês contra mês.', proximas: 'O que ainda falta pagar.', resumo: 'O mês inteiro num story.', calendario: 'Cada dia do tamanho do gasto.', limite: 'Quanto cabe por dia até o mês acabar.', contas: 'Cada conta paga encaixa a sua peça.', maior: 'O gasto que mais pesou.',
  sonho: 'O seu sonho e quanto já andou.', disp: 'Quanto dá para investir agora.', meta: 'A meta do mês e quanto falta.', historico: 'O seu patrimônio, ano a ano.', proventos: 'O que os investimentos pagaram.', cartao: 'O cartão que você mais usa.', cartoes: 'Quanto mais saiu, mais o cartão sobe.', indique: 'Mande o seu convite para um amigo.',
  saude: 'A sua nota de 0 a 100.', familia: 'Quem gastou o quê.', aviso: 'O que o Cifrão percebeu hoje.', globo: 'A porta para o seu universo.', seqinv: 'Quantos meses seguidos investindo.', poupanca: 'De cada R$ 100, quanto ficou.', limiteuso: 'A bateria do seu mês.', fluxo: 'O que entrou contra o que saiu.', categorias: 'Para onde o dinheiro foi.', hoje: 'O limite do mês, um dia de cada vez.', ceu: 'Cada mês investindo acende uma estrela.', medalhas: 'As conquistas da sua sequência.', marco: 'O próximo número redondo do patrimônio.',
};
const GAL_BOM = ['hoje', 'gastomes', 'limiteuso', 'sonho', 'poupanca', 'seqinv', 'categorias', 'cartoes', 'globo', 'fluxo', 'ceu', 'proximas', 'marco']; // a ordem de Para você
const GAL_ABAS = () => [['voce', 'Para você']].concat(BAS_GRUPOS.map(([g, t]) => [g, { mes: 'Mês', inv: 'Investir', mais: 'Acompanhar', ganhos: 'A ganhar', cifrao: 'Convite' }[g] || t]));
const galNome = (id) => (BAS_SECS.inicio.find((x) => x[0] === id) || [])[1] || id;
const galPrem = (id) => { const k = Object.keys(PREM_WIDGET).find((x) => PREM_WIDGET[x][0] === id); return k ? premTodos()[k] : null; };
const galTams = (id) => [...(BAS_WG[id] || [, 'm'])[1]].sort((a, b) => 'pmg'.indexOf(a) - 'pmg'.indexOf(b));
function galSecs(tam) { S.galTam = tam; try { return basSecsInicio(); } finally { S.galTam = null; } }

function galIds(aba, secs) {
  const L = BAS_SECS.inicio.map((x) => x[0]).filter((id) => (id !== 'familia' || famAtiva()) && (secs[id] || galPrem(id)));
  if (aba === 'voce') { const B = GAL_BOM.filter((id) => L.includes(id) && basOculto('inicio', id) && !((galPrem(id) || { ok: true }).ok === false)), peq = B.filter((id) => galTams(id)[0] === 'p'); return peq.slice(0, 4).concat(B.filter((id) => galTams(id)[0] !== 'p').slice(0, 1), peq.slice(4, 6)); } // um largo no meio dos pequenos
  return L.filter((id) => (BAS_WG[id] || ['mais'])[0] === aba).sort((a, b) => basOculto('inicio', b) - basOculto('inicio', a));
}
function galGrade(aba) {
  const menor = Object.fromEntries(Object.keys(BAS_WG).map((id) => [id, galTams(id)[0]])), secs = galSecs(menor), ids = galIds(aba, secs);
  return ids.length ? ids.map((id, i) => { const p = galPrem(id), trava = p && !p.ok, na = !basOculto('inicio', id), t = menor[id] || 'm';
    return `<div role="button" tabindex="0" class="gal-i${trava ? ' trava' : ''}${t === 'p' ? '' : ' larga'}" style="--i:${i}" data-gal="${id}" aria-label="${esc(galNome(id))}${trava ? `, bloqueado: ${esc(p.como)}` : na ? ', já está na tela' : ''}"><span class="gal-q" inert aria-hidden="true"><span class="gal-e t-${t}"><span class="bas-sec t-${t}">${secs[id] || ''}</span></span></span>${trava ? `<i class="pc-cad">${PC_CAD}</i>` : `<i class="gal-s${na ? ' na' : ''}" aria-hidden="true">${na ? I.check : I.plus}</i>`}<b>${esc(galNome(id))}</b>${trava ? `<small>${esc(premFalta(p))}</small>` : ''}</div>`; }).join('') /* div: a prévia tem botões dentro, e botão dentro de botão quebra a página */
    : '<p class="gal-vz">Você já usa todos os que combinam com você. Veja os outros nas fichas acima.</p>';
}
// cada prévia encolhe até caber no seu quadro: lê todas primeiro, escreve depois
function galEncaixa(w, max) {
  const L = [...w.querySelectorAll('.gal-q')].map((q) => { const e = q.firstElementChild; return [e, q.clientWidth, q.clientHeight, e.offsetWidth, e.offsetHeight]; });
  L.forEach(([e, lq, aq, l, a]) => { const larga = e.closest('.larga'), k = Math.min(max || .86, (lq - (larga ? 28 : 16)) / l, larga ? 9 : (aq - 16) / a); e.style.transform = `translate(-50%, -50%) scale(${k.toFixed(3)})`; if (larga) e.parentElement.style.height = `${Math.round(a * k + 28)}px`; }); wdSonhoLigar(); // o largo ocupa a linha inteira e o quadro acompanha a altura dele
}
function basGaleria(abre) {
  if (tntTrava('tela')) return;
  const prem = abre && galPrem(abre), aba = S.galAba = prem ? 'ganhos' : (abre ? (BAS_WG[abre] || ['voce'])[0] : 'voce');
  basFolha('Widgets', `<div class="gal-lista"><div class="gal-abas" role="tablist" aria-label="Assunto">${GAL_ABAS().map(([k, n]) => `<button type="button" role="tab" data-gal-aba="${k}" aria-selected="${k === aba}">${n}</button>`).join('')}</div><div class="gal-g">${galGrade(aba)}</div></div><div class="gal-d" hidden></div>`, 'gal');
  const w = document.querySelector('.bas-pp.gal'), g = w.querySelector('.gal-g'), d = w.querySelector('.gal-d'), l = w.querySelector('.gal-lista'), tit = w.querySelector('.bas-pp-h b'); galEncaixa(g);
  if (Object.values(PREM_WIDGET).length && S.profile.premNovos) Object.keys(PREM_WIDGET).forEach(premVisto);
  let id = '', tam = '', rol = 0;
  // a lista sai da página enquanto a prévia grande está aberta: os desenhos em SVG das duas teriam os mesmos ids
  const volta = () => { d.hidden = true; l.hidden = false; tit.textContent = 'Widgets'; g.innerHTML = galGrade(S.galAba); galEncaixa(g); g.scrollTop = rol; const b = g.querySelector(`[data-gal="${id}"]`); if (b) b.focus({ preventScroll: true }); };
  const mostra = () => { const p = galPrem(id), trava = p && !p.ok, na = !basOculto('inicio', id), ts = galTams(id), secs = galSecs({ [id]: tam });
    d.innerHTML = `<button type="button" class="gal-volta" data-gal-volta>${I_VOLTA}<span>Todos</span></button><div class="gal-q gal-gr${trava ? ' trava' : ''}" inert aria-hidden="true"><span class="gal-e t-${tam}"><span class="bas-sec t-${tam}">${secs[id] || ''}</span></span></div>
      ${ts.length > 1 && !trava ? `<div class="gal-t" role="radiogroup" aria-label="Tamanho">${ts.map((t) => `<button type="button" role="radio" data-gal-t="${t}" aria-checked="${t === tam}"><i class="${t}"></i>${BAS_TAM_N[t]}</button>`).join('')}</div>` : ''}
      <h3>${esc(galNome(id))}</h3><p>${esc(GAL_TXT[id] || '')}</p>
      ${trava ? `<div class="gal-m"><span><b>${esc(p.como)}</b><em>${esc(premFalta(p))}</em></span><i class="pc-bar" style="--p:${Math.round(p.pct * 100)}%"></i></div>` : `<button type="button" class="gal-ok${na ? ' tira' : ''}" data-gal-ok>${na ? 'Tirar do Início' : 'Adicionar ao Início'}</button>`}`;
    galEncaixa(d, tam === 'p' ? 1.3 : 1); };
  w.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.gal-i')) { e.preventDefault(); e.target.click(); } });
  w.addEventListener('click', (e) => { const x = (s) => e.target.closest(s); let b;
    if ((b = x('[data-gal-aba]'))) { S.galAba = b.dataset.galAba; basSom('dente'); w.querySelectorAll('[data-gal-aba]').forEach((k) => k.setAttribute('aria-selected', String(k === b))); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); g.innerHTML = galGrade(S.galAba); galEncaixa(g); }
    else if ((b = x('[data-gal]'))) { id = b.dataset.gal; const ts = galTams(id); tam = !basOculto('inicio', id) ? basTamDe('inicio', id) : ts[0]; rol = g.scrollTop; g.innerHTML = ''; l.hidden = true; d.hidden = false; basSom('carta'); mostra(); d.querySelector('.gal-volta').focus({ preventScroll: true }); }
    else if (x('[data-gal-volta]')) { basSom('volta'); volta(); }
    else if ((b = x('[data-gal-t]'))) { tam = b.dataset.galT; basSom('dente'); if (!basOculto('inicio', id)) { basWgTam('inicio', id, tam); render(); } mostra(); }
    else if (x('[data-gal-ok]')) { if (basOculto('inicio', id)) { basWgTam('inicio', id, tam); basWgAdd(id); } else { basWgVis('inicio', id, false); basSom('apaga'); render(); volta(); } } });
}
