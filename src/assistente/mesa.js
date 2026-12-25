/* A tela inicial do Cifrão Invest (25/12/2026, pedido do Nathan: outra estrutura, porque o foco é outro, e limpa).
   A lâmpada, uma frase que se edita ("Se eu investir R$ 5.000 por 1 ano") e quanto rende em três lugares, já sem o imposto (Base.rende, CDI do dia).
   O fio de cada linha é o filamento: o comprimento compara os três. Cor única, a do tema da pessoa, que é também a luz da lâmpada (--lz). O cartão verde com colunas foi reprovado
   ("exagerado"). Tudo muda no lugar, sem render(). Só classes de produto, nunca um ativo; as taxas são de exemplo e a nota diz isso. */
'use strict';

const IVT = { v: 5000, m: 12 };
const IVT_V = [500, 1000, 5000, 10000, 50000, 100000], IVT_M = [[6, '6 meses'], [12, '1 ano'], [24, '2 anos'], [60, '5 anos']];
const IVT_Q = [['E se o banco quebrar?', 'fgc'], ['Como funciona o Tesouro Direto?', 'tesouro'], ['Como as ações dão dinheiro?', 'acoes'], ['O que é um fundo imobiliário?', 'fii'], ['Como começar a investir?', 'comecar']]; // [na tela, tema de base.js]

function ivtConta() {
  const cdi = iaCdi().v, dias = IVT.m * 30.42, ano = new Date().getFullYear(), g = (tx, aliq) => Base.rende(IVT.v, tx, IVT.m, aliq).liquido;
  return [['Poupança', '0,5% ao mês, sem a TR', g(Math.pow(1.005, 12) - 1, 0), 'poupanca'], ['CDB', '100% do CDI', g(cdi, Base.irRF(dias)), 'cdb'], ['LCI', '90% do CDI', g(cdi * .9, Base.isentoAliq(ano)), 'lci_lca']];
}
const ivtPrazo = () => IVT_M.find((x) => x[0] === IVT.m)[1], ivtFala = ([n, tx, r]) => `${n}, ${tx}: rende ${brl0(r)}. Saber mais`;
function ivtHtml() {
  const C = ivtConta(), mx = Math.max(...C.map((x) => x[2])), c = iaCdi(), pega = (a, t, rot) => `<button type="button" data-act="${a}" aria-haspopup="listbox" aria-label="${rot}: ${esc(t)}"><span>${esc(t)}</span>${I.chev}</button>`;
  return `<div class="ivt"><h2>Se eu investir ${pega('ivt-v', brl0(IVT.v), 'Quanto investir')} <span class="nq">por ${pega('ivt-m', ivtPrazo(), 'Por quanto tempo')}</span></h2>
    <div class="ivt-g">${C.map((x, i) => `<button type="button" data-act="ia-perg" data-q="${esc(Base.TEMAS[x[3]].t)}" style="--h:${(x[2] / mx).toFixed(4)};--i:${i}" aria-label="${esc(ivtFala(x))}"><span>${x[0]}<small>${x[1]}</small></span><b data-r="${x[2]}">+ ${brl0(x[2])}</b><i></i></button>`).join('')}</div>
    <p class="ivt-n keep">Já sem o imposto, com o CDI ${c.vivo ? 'de hoje' : 'de referência'}, ${iaPc(c.v, 2)} ao ano. Exemplo, sem promessa de rentabilidade.</p>
    <div class="ivt-q">${IVT_Q.map(([q, id]) => `<button type="button" data-act="ia-perg" data-q="${esc(Base.TEMAS[id].t)}">${esc(q)}</button>`).join('')}</div></div>`;
}
function ivtMuda(k, v) {
  const w = document.querySelector('.ivt'); if (!w || IVT[k] === v) return; IVT[k] = v; const t = k === 'v' ? brl0(v) : ivtPrazo(), bt = w.querySelector(`[data-act="ivt-${k}"]`); bt.firstElementChild.textContent = t; bt.setAttribute('aria-label', `${k === 'v' ? 'Quanto investir' : 'Por quanto tempo'}: ${t}`);
  const C = ivtConta(), mx = Math.max(...C.map((x) => x[2])), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, t0 = performance.now();
  const L = [...w.querySelectorAll('.ivt-g > button')].map((b, i) => { const r = C[i][2], n = b.querySelector('b'), de = +n.dataset.r; n.dataset.r = r; b.style.setProperty('--h', (r / mx).toFixed(4)); b.setAttribute('aria-label', ivtFala(C[i])); return [n, de, r]; });
  const passo = (h) => { const p = calmo ? 1 : Math.min(1, Math.max(0, h - t0) / 520), e = 1 - (1 - p) ** 3; L.forEach(([n, de, r]) => { if (+n.dataset.r === r) n.textContent = `+ ${brl0(de + (r - de) * e)}`; }); if (p < 1 && w.isConnected) requestAnimationFrame(passo); }; requestAnimationFrame(passo);
  basCifFaz('ve-dinheiro');
}
function ivtAcao(a) {
  const bt = document.querySelector(`.ivt [data-act="${a}"]`), host = bt?.closest('.bas-iax'); if (!host || !/^ivt-[vm]$/.test(a)) return false; const k = a.slice(4);
  vidroLista(bt, { raiz: '.ivt', host, rotulo: k === 'v' ? 'Quanto investir' : 'Por quanto tempo', escolhido: String(IVT[k]), itens: k === 'v' ? IVT_V.map((v) => ({ v: String(v), t: brl0(v) })) : IVT_M.map(([m, n]) => ({ v: String(m), t: n })), ao: (v) => ivtMuda(k, +v) }); return true;
}
