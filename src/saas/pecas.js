/* As formas do Cifrão soltas pelas páginas do computador: cada uma senta na borda de um widget, por cima dos dois cartões que se encontram ali.
   O lugar é procurado a cada desenho: nunca em cima de texto, botão ou gráfico; sem lugar livre, ela não aparece. Olham para o mouse, reagem ao toque
   e dizem uma frase curta com um número de verdade da pessoa (o olho fechado vale). Não aparecem ao organizar a tela. */
'use strict';
// [forma, tamanho ideal, onde procurar primeiro (0 = esquerda, 1 = direita), widgets em que pode sentar, o que diz]
const PECAS = {
  geral: [['moeda', 78, .72, ['fluxo', 'rio', 'indicadores', 'composicao', 'contas'], () => (S.C.T.dividendos > 0 ? `Seus proventos já somam <b>${brl0(S.C.T.dividendos)}</b> em ${S.year}.` : 'Com o primeiro provento, eu conto quanto já entrou sozinho.')],
    ['estrela', 74, .3, ['composicao', 'contas', 'orcamento', 'mensal', 'fluxo2'], () => { const g = objAnalise().itens.find((x) => x.valor > 0 && x.previsto && x.status !== 'concluido'); return g ? `<b>${esc(g.nome)}</b> chega em ${saQuando(g.previsto)}, no ritmo de agora.` : 'Crie um sonho e eu digo quando ele chega.'; }]],
  rendas: [['mais', 76, .62, ['caminho', 'rio', 'mensal', 'estudo'], () => `Em ${MES_LONGO[mesRef()].toLowerCase()} entraram <b>${brl0(S.C.receita[mesRef()])}</b>.`], ['moeda', 72, .2, ['estudo', 'fontes'], () => (S.C.T.dividendos > 0 ? `<b>${brl0(S.C.T.dividendos)}</b> do que entrou no ano veio dos seus investimentos.` : 'Proventos também são entrada: os seus ainda vão aparecer aqui.')]],
  despesas: [['cadeado', 76, .5, ['limites', 'calendario', 'cartoes', 'faixa'], () => { const m = mesRef(); const r = S.C.restante[m]; return !(S.C.orcamento[m] > 0) ? 'Defina um orçamento e eu aviso antes de estourar.' : r >= 0 ? `Ainda cabem <b>${brl0(r)}</b> no orçamento de ${MES_LONGO[m].toLowerCase()}.` : `${cap(MES_LONGO[m])} passou <b>${brl0(-r)}</b> do orçamento.`; }], ['balao', 70, .7, ['cartoes', 'recorrentes', 'faixa', 'calendario'], () => 'Quer saber de um gasto? Pergunte no campo lá em cima.']],
  inv: [['seta', 78, .6, ['quanto', 'disponivel', 'continuar', 'onde'], () => `Você investiu <b>${brl0(S.C.T.aplicado)}</b> em ${S.year}.`], ['lampada', 78, .4, ['estudo', 'continuar', 'onde'], () => 'O tempo faz a maior parte do trabalho: mude os anos e compare.']],
  pro: [['moeda', 82, .5, ['pagam', 'calendario', 'independencia', 'mensal'], () => (S.C.T.dividendos > 0 ? `Em média, <b>${brl0(S.C.T.dividendos / Math.max(1, mesesDecorridos()))}</b> por mês caem sozinhos na conta.` : 'O primeiro provento já me deixa feliz.')], ['coracao', 68, .8, ['calendario', 'pagadores', 'pagam'], () => 'Proventos reinvestidos contam como aporte aqui.']],
  cart: [['estrela', 76, .7, ['classes', 'ativos', 'desvios', 'alvos'], () => { const n = S.plan.ativos.length; return `São <b>${n} ${n === 1 ? 'ativo' : 'ativos'}</b>. O que importa é o conjunto ficar perto do alvo.`; }], ['cadeado', 72, .35, ['ativos', 'alvos', 'desvios'], () => 'Aqui nada é vendido: o equilíbrio vem dos próximos aportes.']],
};
// as frases de cima usam o nome do widget da tela; se ele não existir para a pessoa, vale o próximo da lista
function pecasPoe() {
  const v = document.getElementById('view'); if (!v || S.screen !== 'app' || modoBasico()) return; document.querySelectorAll('.pca').forEach((e) => e.remove()); const L = PECAS[S.view]; const grade = v.querySelector('.wg-grid');
  if (!L || !grade || S.wgEdit || !S.plan || innerWidth < 1080 || (S.profile.prefs && S.profile.prefs.pecas === false)) return;
  // tudo o que não pode ser coberto, lido uma vez só
  const G = grade.getBoundingClientRect(); const ob = []; const anda = document.createTreeWalker(grade, NodeFilter.SHOW_TEXT); const alcance = document.createRange(); while (anda.nextNode()) { if (!anda.currentNode.data.trim()) continue; alcance.selectNodeContents(anda.currentNode); for (const r of alcance.getClientRects()) if (r.width > 1) ob.push(r); }
  grade.querySelectorAll('button, input, select, a, svg, canvas, .pc, .mp-b, .cw, .kbar, .bh, .pj-g, .pg-p, .so, .mu, .gc-cal').forEach((e) => { if (e.matches('.mp-b, .sx-ia button') || !e.closest('.cifrao, .info-i')) { const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1) ob.push(r); } });
  grade.querySelectorAll('.wg :is(i, u, em, img, hr, .kbar, [class*="-b"], [class*="-t"], [class*="bar"])').forEach((e) => { if (e.closest('.cifrao')) return; const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1 && r.height < 90) ob.push(r); }); // barrinhas, pontos e tijolos também são dado
  const vivos = [...document.querySelectorAll('#view .cifrao')].map((e) => { const r = e.getBoundingClientRect(); return r.width > 24 ? (r.top + r.bottom) / 2 : null; }).filter((y) => y != null); const canto = document.querySelector('.sa-fab') ? 1 : 0; // no máximo três Cifrões na mesma tela, contando os que moram nos quadros e o do canto
  const cabe = (y) => vivos.filter((q) => Math.abs(q - y) < innerHeight).length + canto < 3;
  const W = [...grade.querySelectorAll(':scope > .wg')].map((e) => ({ id: e.dataset.wg, r: e.getBoundingClientRect() })); const postas = [];
  for (const [forma, ideal, x0, onde, fala] of L) {
    let lugar = null; let t = 0; const cand = onde.map((id) => W.find((w) => w.id === id)).filter(Boolean).concat(W.filter((w) => !onde.includes(w.id) && w.id !== 'patrimonio' && w.id !== 'indicadores'));
    for (const tam of [ideal + 34, ideal + 12, ideal - 8]) for (const w of cand) { if (w.r.top - G.top < 60 || lugar) continue; t = tam; const y1 = w.r.top + t * .2; const y0 = y1 - t; const larg = w.r.width - t - 40; if (larg < 0 || !cabe((y0 + y1) / 2)) continue;
      for (let k = 0; k <= 24 && !lugar; k++) { const f = x0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * .045; if (f < 0 || f > 1) continue; const x = w.r.left + 20 + f * larg; const q = { left: x - 12, right: x + t + 12, top: y0 - 2, bottom: y1 + 10 };
        if (postas.every((r) => Math.hypot(r.left - q.left, r.top - q.top) > 340) && ob.every((r) => r.right < q.left || r.left > q.right || r.bottom < q.top || r.top > q.bottom)) lugar = { x: x - G.left, y: y0 - G.top, q }; } }
    if (!lugar) continue; postas.push(lugar.q); vivos.push((lugar.q.top + lugar.q.bottom) / 2); const b = document.createElement('button'); b.type = 'button'; b.className = 'pca'; b.dataset.glassSkip = ''; b.setAttribute('aria-label', 'O Cifrão tem algo a dizer'); b.style.cssText = `left:${lugar.x.toFixed(0)}px;top:${lugar.y.toFixed(0)}px;width:${t}px;height:${t}px;--i:${postas.length}`;
    b.innerHTML = `<span class="cifrao" data-volume data-forma="${forma}" aria-hidden="true"></span>`; b._fala = fala; grade.append(b);
  }
}
let pecaT = 0;
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.pca'); const velho = document.querySelector('.pca-f'); if (velho) velho.remove(); clearTimeout(pecaT); if (!b || (velho && velho.parentElement === b)) return;
  const f = document.createElement('span'); f.className = 'pca-f'; f.setAttribute('role', 'status'); f.innerHTML = b._fala(); b.append(f); const r = f.getBoundingClientRect(); const lim = innerWidth - 24; if (r.right > lim) f.style.marginLeft = `${lim - r.right}px`; else if (r.left < 110) f.style.marginLeft = `${110 - r.left}px`; pecaT = setTimeout(() => f.remove(), 5200); });
// os gráficos medem o cartão e desenham no mesmo quadro: as formas entram depois, sem segurar a página
let pecaQ = 0; const pecasPede = () => { clearTimeout(pecaQ); pecaQ = setTimeout(() => (window.requestIdleCallback || setTimeout)(pecasPoe, { timeout: 600 }), 260); };
addEventListener('resize', pecasPede);
