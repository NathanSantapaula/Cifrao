/* App do iPhone (Capacitor): a casca nativa (ios/App/App/Nativo.swift) desenha a barra de abas e os botões do topo do iOS.
   Aqui só: mandar o estado da tela para ela, repassar os toques dela para os botões HTML (escondidos, mesma ação de sempre),
   vibração de verdade (navigator.vibrate não existe no iPhone) e os lembretes de contas. No site e no Android nada muda. */
const nativoIos = () => (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.getPlatform() === 'ios' && window.Capacitor.Plugins && window.Capacitor.Plugins.Nativo) || null;
const NATIVO_SF = { inicio: 'house.fill', gastos: 'creditcard.fill', investir: 'chart.bar.fill', entradas: 'arrow.down.circle.fill', carteira: 'chart.pie.fill', proventos: 'dollarsign.circle.fill', assessoria: 'person.2.fill' };
let nativoUlt = '';
let nativoLembUlt = '';

// estado da tela para a casca: barra visível, abas, aba atual, Cifrão no meio e os botões do topo (ícone e rótulo)
function nativoSync() {
  const P = nativoIos(); if (!P) return;
  setTimeout(() => {
    const tb = document.getElementById('tabbar');
    const basico = typeof modoBasico === 'function' && modoBasico() && S.screen === 'app';
    const barra = !!(basico && tb && getComputedStyle(tb).display !== 'none');
    const abas = basico ? basAbas().map(([k, l]) => ({ k, l, ic: NATIVO_SF[k] || 'circle.fill' })) : [];
    const botoes = basico ? [...document.querySelectorAll('.bas-topo .bas-noite-r > button')].map((b) => ({
      ic: b.classList.contains('bas-cal-b') ? 'calendar' : /olho|valores/i.test(b.className + ' ' + (b.getAttribute('aria-label') || '')) ? (S.privado ? 'eye.slash' : 'eye') : 'line.3.horizontal.decrease',
      rot: b.getAttribute('aria-label') || '' })) : [];
    const st = { barra, abas, sel: basico ? basAba() : '', meio: basico && basMeio(), botoes };
    const j = JSON.stringify(st); if (j === nativoUlt) return; nativoUlt = j;
    P.estado(st).catch(() => {});
    nativoLembretes();
  }, 0);
}

// toque na barra ou num botão nativo: clica no botão HTML correspondente (mesmas ações de sempre)
function nativoToque(e) {
  if (e.tipo === 'aba') { const b = document.querySelector(`#tabbar [data-act="bas-aba"][data-v="${e.k}"]`); if (b) b.click(); }
  else if (e.tipo === 'meio') { const b = document.querySelector('.bas-ia-fab'); if (b) b.click(); }
  else if (e.tipo === 'botao') { const b = document.querySelectorAll('.bas-topo .bas-noite-r > button')[e.i]; if (b) b.click(); }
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
  P.addListener('toque', nativoToque);
}
