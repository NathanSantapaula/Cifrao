/* App do iPhone (Capacitor): a barra de abas e os botões do topo continuam os do Cifrão (HTML, com a lente, o arraste e o encolher).
   Aqui só o que o iOS dá de nativo: vibração de verdade (navigator.vibrate não existe no iPhone), o "tic" de seleção nas abas
   e os lembretes de contas. A casca (SceneDelegate.swift) cuida do voltar com gesto e do Face ID. No site e no Android nada muda. */
const nativoIos = () => (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.getPlatform() === 'ios' && window.Capacitor.Plugins && window.Capacitor.Plugins.Nativo) || null;
let nativoUlt = '';
let nativoLembUlt = '';
let nativoSob = null;

// a barra de abas e os botões do topo são os do Cifrão (HTML): a casca nativa só garante que os dela ficam escondidos
function nativoSync() {
  const P = nativoIos(); if (!P) return;
  setTimeout(() => {
    if (!nativoUlt) { nativoUlt = '1'; P.estado({ barra: false, abas: [], sel: '', meio: false, botoes: [] }).catch(() => {}); }
    nativoLembretes();
  }, 0);
}

// lembrete de contas: dia 5 às 10h do mês atual (se ainda não passou) e dos 2 seguintes, sem valores (aparece na tela bloqueada)
function nativoLembretes() {
  const P = nativoIos(); if (!P || !S.plans || !S.profile) return;
  const hoje = new Date(); const itens = [];
  for (let k = 0; k < 3; k++) {
    const d = new Date(hoje.getFullYear(), hoje.getMonth() + k, 5, 10, 0); if (d <= hoje) continue;
    const ano = d.getFullYear(); const plan = S.plans[ano]; if (!plan) continue;
    const ctx = E.ctxAno(S.plans, ano, S.profile.patrimonioInicial || 0, S.profile.patrimonioAno);
    const n = E.contasMes({ ano, mes: d.getMonth(), despesas: plan.despesas, carry: ctx.carry }).itens.filter((x) => !x.pago).length;
    if (n) itens.push({ id: `contas-${ano}-${d.getMonth()}`, quando: d.getTime(), titulo: 'Contas do mês', corpo: n === 1 ? 'Você tem 1 conta para pagar este mês.' : `Você tem ${n} contas para pagar este mês.` });
  }
  const j = JSON.stringify(itens); if (j === nativoLembUlt) return; nativoLembUlt = j;
  P.lembretes({ itens }).catch(() => {});
}

if (nativoIos()) {
  document.documentElement.classList.add('nativo-ios');
  const P = nativoIos();
  // shortcut: a força vem só da duração pedida (até 10 ms leve, mais que isso média); afinar por ação se pedirem
  navigator.vibrate = (ms) => { const v = Array.isArray(ms) ? ms[0] : ms; if (v) P.vibrar({ forca: v > 10 ? 'media' : 'leve' }).catch(() => {}); return true; };
  // toque de seleção do iOS (o "tic" da Apple): ao tocar numa aba ou no Cifrão e a cada aba que a lente cruza no arraste
  const tic = () => P.vibrar({ forca: 'selecao' }).catch(() => {});
  document.addEventListener('click', (e) => { if (e.isTrusted && e.target.closest('#tabbar .bas-tabs button, .bas-ia-fab')) tic(); }, true);
  document.addEventListener('pointermove', (e) => { if (!e.target.closest || !e.target.closest('#tabbar')) return; const b = document.querySelector('#tabbar .bas-tabs button.sob'); if (b && b !== nativoSob) tic(); nativoSob = b; }, { passive: true });
}
