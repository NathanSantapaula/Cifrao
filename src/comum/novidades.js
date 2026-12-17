/* Novidades do plano: tela cheia que abre quando o cliente compra um plano (site ou loja).
   Uma abertura, uma cena por recurso liberado e um fim com tudo o que ficou disponível.
   Cada cena tem uma mini-tela animada que mostra o recurso funcionando (com os números do cliente quando existem),
   o que ele é e como ajuda, e "Ver agora" leva direto até ele. Toque à direita avança, à esquerda volta, segurar pausa,
   arrastar para os lados troca, setas do teclado e Esc. Cores fixas: o azul oficial da marca (degradê da abertura). */
'use strict';

const NV_IC = {
  carteira: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 6"/></svg>',
  proventos: '<svg viewBox="0 0 24 24"><path d="M4 20V11M9.3 20V7M14.6 20v-6M20 20V4"/></svg>',
  patrimonio: '<svg viewBox="0 0 24 24"><path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/></svg>',
  importar: '<svg viewBox="0 0 24 24"><path d="M12 4v10m-4-4 4 4 4-4"/><path d="M5 18h14"/></svg>',
  assessor: '<svg viewBox="0 0 24 24"><path d="M5 18.5 4 21l3.2-1.3A8.5 8.5 0 1 0 5 18.5Z"/><path d="M8.5 11h7M8.5 14h4"/></svg>',
  recomendada: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7Z"/></svg>',
  relatorio: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 13h6M9 17h4"/></svg>',
  computador: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="11" rx="1.5"/><path d="M2 19h20"/></svg>',
  gastos: '<svg viewBox="0 0 24 24"><path d="M4 7h16v12H4Z"/><path d="M4 11h16M8 15h3"/></svg>',
  sonho: '<svg viewBox="0 0 24 24"><path d="M12 3l2.2 5 5.3.5-4 3.6 1.2 5.3L12 14.6 7.3 17.4l1.2-5.3-4-3.6 5.3-.5Z"/></svg>',
  ia: '<svg viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/><circle cx="12" cy="12" r="3"/></svg>',
};

// dados do cliente para as cenas (todos opcionais; sem dado, a cena usa um exemplo e diz que é exemplo)
function nvDados() {
  const C = S.C; const m = Math.min(11, S.mes != null ? S.mes : 11);
  const serie = C && C.patrimonio ? C.patrimonio.slice(0, m + 1).map((v) => +v || 0) : [];
  const prov = C && C.faturamento ? C.faturamento.slice(0, m + 1).map((v) => +v || 0) : [];
  let classes = [];
  try { const K = typeof cartAnalise === 'function' ? cartAnalise() : null; classes = ((K && K.itens) || []).filter((g) => +g.valor > 0).slice(0, 4).map((g) => ({ nome: g.nome || g.classe, v: +g.valor })); } catch (e) { /* sem carteira */ }
  return { pat: serie.length ? serie[serie.length - 1] : 0, serie, prov, provAno: prov.reduce((a, b) => a + b, 0), classes, nome: ((S.profile && S.profile.nome) || '').split(' ')[0] };
}

// mini-telas animadas (desenhadas em HTML e SVG; a animação começa quando a cena entra, classe .on na cena)
function nvTela(k, D) {
  const ex = (tem) => (tem ? '' : '<small class="nv-ex">exemplo</small>');
  const curva = (pts) => (typeof basCurva === 'function' ? basCurva(pts) : 'M' + pts.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L')); // a curva suave do app
  if (k === 'carteira') {
    // anel de vidro: cada classe é um arco em degradê com ponta arredondada, valor no centro, e o aporte sugerido "sai" do arco que falta
    const cl = D.classes.length >= 2 ? D.classes : [{ nome: 'Renda fixa', v: 45 }, { nome: 'Ações', v: 25 }, { nome: 'FIIs', v: 18 }, { nome: 'Exterior', v: 12 }];
    const tot = cl.reduce((q, x) => q + x.v, 0) || 1; let acc = 0; const COR = [['#ffffff', '#b9d2ff'], ['#9cc0ff', '#4f7dff'], ['#8ff5c4', '#2fd08a'], ['#ffe3a1', '#f5b83d']];
    const defs = COR.map(([a, b], i) => `<linearGradient id="nvC${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('');
    const arcos = cl.map((x, i) => { const f = x.v / tot; const a = `<circle class="nv-arc" cx="80" cy="80" r="58" pathLength="100" stroke="url(#nvC${i % 4})" style="--ini:${(acc * 100).toFixed(2)};--len:${Math.max(.5, f * 100 - 3).toFixed(2)};--i:${i}"/>`; acc += f; return a; }).join('');
    const menor = cl.reduce((a, b) => (b.v / tot < a.v / tot ? b : a));
    return `<div class="nv-m nv-cart">${ex(D.classes.length >= 2)}<div class="nv-anel"><i class="nv-anel-luz"></i><svg viewBox="0 0 160 160"><defs>${defs}</defs><circle class="nv-aro" cx="80" cy="80" r="58"/>${arcos}
      <circle class="nv-orb" cx="80" cy="22" r="4"/></svg><div class="nv-anel-c"><small>${cl.length} classes</small><b>100%</b><span>investido</span></div></div>
      <ul>${cl.map((x, i) => `<li style="--i:${i};--c1:${COR[i % 4][0]};--c2:${COR[i % 4][1]}"><i></i><span>${esc(x.nome)}</span><b>${Math.round((x.v / tot) * 100)}%</b></li>`).join('')}</ul>
      <div class="nv-tag"><i class="nv-tag-pulso"></i><span>Seu próximo aporte vai para</span><b>${esc(menor.nome)}</b><em>${NV_IC.patrimonio}</em></div></div>`;
  }
  if (k === 'proventos') {
    // roleta do app: arco de traços de luz, um por semana do ano, que acendem até o mês de hoje; o total brilha no centro
    const tem = D.prov.filter((x) => x > 0).length >= 3; const v = tem ? D.prov.concat(Array(12).fill(0)).slice(0, 12) : [40, 55, 48, 70, 66, 82, 90, 85, 110, 120, 128, 140];
    const mx = Math.max(...v) || 1; const total = v.reduce((a, b) => a + b, 0); const N = 48, R = 92, cx = 120, cy = 118;
    const tr = Array.from({ length: N }, (_, i) => { const m = Math.floor(i / 4); const ang = Math.PI * (1 + i / (N - 1)); const h = 8 + (v[m] / mx) * 26;
      const x1 = cx + Math.cos(ang) * R, y1 = cy + Math.sin(ang) * R, x2 = cx + Math.cos(ang) * (R + h), y2 = cy + Math.sin(ang) * (R + h);
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="--i:${i}"${i % 4 === 3 ? ' class="m"' : ''}/>`; }).join('');
    const meses = ['jan', 'abr', 'jul', 'out', 'dez'];
    return `<div class="nv-m nv-prov">${ex(tem)}<svg viewBox="0 0 240 150" class="nv-roleta"><defs><radialGradient id="nvRg" cx=".5" cy="1" r=".75"><stop offset="0" stop-color="#7fb0ff" stop-opacity=".55"/><stop offset="1" stop-color="#7fb0ff" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="${cx}" cy="${cy}" rx="110" ry="80" fill="url(#nvRg)" class="nv-rl-luz"/><g class="nv-rl-tr">${tr}</g>${meses.map((m, i) => { const a = Math.PI * (1 + i / 4); return `<text x="${(cx + Math.cos(a) * (R - 16)).toFixed(1)}" y="${(cy + Math.sin(a) * (R - 16) + 3).toFixed(1)}">${m}</text>`; }).join('')}</svg>
      <div class="nv-rl-c"><small>Recebido no ano</small><b data-nv-conta="${total.toFixed(2)}">${brl0(0)}</b><span class="nv-chip">${tem ? 'seus proventos' : 'todo mês, sem esforço'}</span></div>
      <div class="nv-moedas">${[0, 1, 2, 3].map((i) => `<b style="--i:${i}">$</b>`).join('')}</div></div>`;
  }
  if (k === 'patrimonio') {
    // a curva do patrimônio do app: traço que se desenha com brilho, área em degradê, um ponto que percorre a linha e o anel do mês de hoje
    const tem = D.serie.filter((x) => x > 0).length >= 3; const sr = tem ? D.serie : [100, 104, 103, 109, 114, 113, 121, 127, 131, 138, 142, 150];
    const mn = Math.min(...sr), mx = Math.max(...sr), rg = mx - mn || 1; const pts = sr.map((val, i) => [14 + (i * 272) / Math.max(1, sr.length - 1), 126 - ((val - mn) / rg) * 92]);
    const d = curva(pts); const u = pts[pts.length - 1]; const cres = sr[0] > 0 ? (sr[sr.length - 1] / sr[0] - 1) * 100 : 0;
    const grade = [40, 72, 104].map((y) => `<line x1="0" x2="300" y1="${y}" y2="${y}"/>`).join('');
    return `<div class="nv-m nv-patr">${ex(tem)}<div class="nv-tot"><small>Seu patrimônio</small><b data-nv-conta="${(tem ? D.pat : 0).toFixed(2)}">${tem ? brl0(0) : 'R$ 150 mil'}</b>${cres > 0 ? `<span class="nv-chip pos">▲ ${cres.toFixed(1).replace('.', ',')}% no ano</span>` : ''}</div>
      <svg viewBox="0 0 300 140" class="nv-linha"><defs><linearGradient id="nvA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e4ff" stop-opacity=".5"/><stop offset=".7" stop-color="#7fa6ff" stop-opacity=".12"/><stop offset="1" stop-color="#7fa6ff" stop-opacity="0"/></linearGradient>
      <linearGradient id="nvL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fb0ff"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#8ff5c4"/></linearGradient>
      <filter id="nvBr" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4"/></filter></defs><g class="nv-grade">${grade}</g>
      <path class="nv-area" d="${d}L${u[0].toFixed(1)} 140L${pts[0][0].toFixed(1)} 140Z" fill="url(#nvA)"/><path class="nv-traco nv-brilho" d="${d}" pathLength="100" stroke="url(#nvL)" filter="url(#nvBr)"/><path class="nv-traco" d="${d}" pathLength="100" stroke="url(#nvL)"/>
      <circle class="nv-anda" r="4" style="offset-path: path('${d}')"/><circle class="nv-anelpt" cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="9"/><circle class="nv-pt" cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="4.5"/></svg></div>`;
  }
  if (k === 'importar') {
    // o comprovante do app (nota fiscal) saindo da impressora, com o selo "Ao vivo" do Open Finance
    const L = [['Mercado', 'Nubank', '186,40'], ['Combustível', 'Itaú', '220,00'], ['Farmácia', 'XP', '64,90']];
    return `<div class="nv-m nv-imp"><div class="nv-impr"><i class="nv-fenda"></i><div class="nv-nota"><i class="nv-filete"></i><header><b>${esc(CFG.marca || '')}</b><span class="nv-vivo"><i></i>Ao vivo</span></header>
      ${L.map(([n, b, val], i) => `<p style="--i:${i}"><span>${n}<small>${b}</small></span><b>R$ ${val}</b></p>`).join('')}
      <footer><span>3 lançamentos</span><b>Conferido</b></footer></div></div>
      <div class="nv-bancos">${[['#8a05be', 'nu'], ['#ec7000', 'it'], ['#111', 'xp'], ['#f8d117', 'bb']].map(([c, t], i) => `<span style="--c:${c};--i:${i}">${t}</span>`).join('')}</div></div>`;
  }
  if (k === 'assessor') {
    const av = CFG.consultorFoto || 'assets/img/nathan.jpg';
    return `<div class="nv-m nv-chat"><header><img src="${esc(av)}" alt=""><span><b>${esc(CFG.consultor || 'Seu assessor')}</b><small>Seu assessor</small></span></header>
      <p class="nv-b eu" style="--i:0">Olhei o seu planejamento de ${esc(MES_LONGO[Math.min(11, S.mes || 0)])}${D.nome ? ', ' + esc(D.nome) : ''}.</p>
      <p class="nv-b eu" style="--i:1">A sua reserva está quase pronta. Que tal falarmos da carteira?</p>
      <p class="nv-b voce" style="--i:2">Bora! Pode ser amanhã?</p><p class="nv-dig" style="--i:3"><i></i><i></i><i></i></p></div>`;
  }
  if (k === 'recomendada') {
    const hj = [62, 20, 18, 0], rc = [40, 25, 20, 15]; const nm = ['Renda fixa', 'Ações', 'FIIs', 'Exterior'];
    const barra = (v, cls) => `<div class="nv-pilha ${cls}">${v.map((x, i) => `<i style="--w:${x}%;--i:${i}"></i>`).join('')}</div>`;
    return `<div class="nv-m nv-rec"><small class="nv-ex">exemplo</small><span class="nv-r-t">Hoje</span>${barra(hj, 'hj')}<span class="nv-r-t">Recomendada por ${esc(primeiroNome())}</span>${barra(rc, 'rc')}
      <ul>${nm.map((n, i) => `<li style="--i:${i}"><i></i>${n}</li>`).join('')}</ul></div>`;
  }
  if (k === 'gastos') {
    // para onde foi o dinheiro: uma barra só com as categorias do mês (as do cliente quando existem)
    const tem = false; const ar = [{ n: 'Moradia', v: 38 }, { n: 'Mercado', v: 24 }, { n: 'Transporte', v: 16 }, { n: 'Lazer', v: 12 }];
    const tot = ar.reduce((a, b) => a + b.v, 0) || 1;
    return `<div class="nv-m nv-rec">${ex(tem)}<span class="nv-r-t">Para onde foi o seu dinheiro</span><div class="nv-pilha rc">${ar.map((a, i) => `<i style="--w:${((a.v / tot) * 100).toFixed(1)}%;--i:${i}"></i>`).join('')}</div>
      <ul>${ar.map((a, i) => `<li style="--i:${i}"><i></i>${esc(a.n)}</li>`).join('')}</ul></div>`;
  }
  if (k === 'ia') {
    return `<div class="nv-m nv-chat"><header><span class="nv-ia" aria-hidden="true">${typeof IA_ICONE !== 'undefined' ? IA_ICONE : ''}</span><span><b>Assistente</b><small>No seu aparelho</small></span></header>
      <p class="nv-b voce" style="--i:0">Posso comprar um celular de R$ 3 mil?</p>
      <p class="nv-b eu" style="--i:1">Cabe em 3 parcelas sem passar do seu limite do mês.</p><p class="nv-dig" style="--i:2"><i></i><i></i><i></i></p></div>`;
  }
  if (k === 'relatorio') {
    return `<div class="nv-m nv-rel"><div class="nv-folha"><b>Relatório de ${esc(MES_LONGO[Math.min(11, S.mes || 0)])}</b><span class="nv-l" style="--i:0"></span><span class="nv-l c" style="--i:1"></span>
      <div class="nv-mini">${[38, 62, 50, 80, 70, 95].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div><span class="nv-l" style="--i:2"></span><span class="nv-l c" style="--i:3"></span></div></div>`;
  }
  return `<div class="nv-m nv-pc"><div class="nv-tela"><i class="nv-menu"></i><div class="nv-cards">${[0, 1, 2, 3, 4, 5].map((i) => `<i style="--i:${i}"></i>`).join('')}</div></div><i class="nv-base"></i></div>`;
}

function nvCenas(plano, D, antes) {
  const pat = D.pat > 0 ? brl0(D.pat) : '';
  const inv = [
    { k: 'carteira', h: 'Onde|investir|agora?', t: 'Carteira inteligente', o: 'Veja como o seu dinheiro está dividido e quanto falta em cada parte.', g: 'Em cada aporte, o app mostra para onde o dinheiro deve ir, sem planilha e sem achismo.', ir: ['cart', 'investir', 'carteira'] },
    { k: 'proventos', h: 'Quanto o seu|dinheiro|te paga?', t: 'Proventos', o: 'Todo dividendo e rendimento, mês a mês, num lugar só.', g: D.provAno > 0 ? `Você já recebeu ${brl0(D.provAno)} este ano. Agora dá para ver isso crescer.` : 'Acompanhe quanto os seus investimentos pagam para você, todo mês.', ir: ['pro', 'investir', 'proventos'] },
    { k: 'patrimonio', h: 'Quanto|você já|construiu?', t: 'Patrimônio ao vivo', o: 'A evolução de tudo o que você tem, mês a mês, com o globo do seu universo financeiro.', g: pat ? `Os seus ${pat} ganham histórico, metas e a previsão até o seu sonho.` : 'Cada aporte aparece na curva. Você vê o resultado do seu esforço.', ir: ['inv', 'investir', ''] },
    { k: 'importar', h: 'Cansou de|digitar|tudo?', t: 'Tudo entra sozinho', o: 'Conecte bancos e corretoras (Open Finance) ou importe planilhas e extratos da B3.', g: 'Gastos, aportes e proventos entram sem digitar. Você só confere.', ir: ['inv', 'investir', 'contas'] },
  ];
  const ass = [
    { k: 'assessor', h: 'E se você|não decidisse|sozinho?', t: `${primeiroNome()} ao seu lado`, o: 'O seu assessor acompanha o seu planejamento de perto.', g: 'Dúvida sobre investimento ou um mês apertado? Você não decide sozinho.', ir: ['geral', 'investir', 'assessoria'] },
    { k: 'recomendada', h: 'Qual é a|carteira|certa?', t: 'Carteira recomendada', o: `A divisão ideal para o seu perfil, montada por ${primeiroNome()}.`, g: 'O app compara com a sua carteira e aponta o que ajustar em cada aporte.', ir: ['cart', 'investir', 'assessoria'] },
    { k: 'relatorio', h: 'O mês|inteiro numa|página.', t: 'Relatório completo', o: 'Um resumo do mês pronto para imprimir ou levar para a reunião.', g: 'Tudo o que importa numa página, sem montar nada.', ir: ['relatorio', 'investir', ''] },
    { k: 'computador', h: 'Agora|na tela|grande.', t: 'Versão para computador', o: 'O painel completo na tela grande, com todos os gráficos e planilhas.', g: 'Planeje com calma no computador e acompanhe no celular. Os dados são os mesmos.', ir: ['geral', 'inicio', ''] },
  ];
  const org = [
    { k: 'gastos', h: 'Para onde|vai o seu|dinheiro?', t: 'Seus gastos no lugar', o: 'Cada gasto com categoria, banco e limite do mês. Contas fixas e parcelas entram sozinhas.', g: 'Você vê para onde o dinheiro vai antes de ele acabar.', ir: ['despesas', 'gastos', ''] },
    { k: 'sonho', h: 'Quanto falta|para o seu|sonho?', tela: 'patrimonio', t: 'Seus sonhos com data', o: 'Diga o que quer conquistar e o app mostra quanto guardar e quando chega.', g: 'Cada mês que você guarda aparece na curva até o sonho.', ir: ['futuro', 'investir', 'sonhos'] },
    { k: 'ia', h: 'Isso cabe|no meu|mês?', tela: 'ia', t: 'Assistente que entende o seu mês', o: 'Pergunte se uma compra cabe, quanto sobrou ou o que fazer agora.', g: 'Ele responde com os seus números, sem nada sair do aparelho.', ir: ['geral', 'inicio', 'ia'] },
  ];
  // só o que este plano libera além do que o cliente já tinha (do mais novo para o mais básico)
  const rk = (p) => (p === 'nenhum' ? -1 : PLANOS[E.planoNorm(p)].rank); const de = rk(antes || 'nenhum'), ate = rk(plano);
  return [['completo', ass], ['investidor', inv], ['gratis', org]].filter(([p]) => rk(p) > de && rk(p) <= ate).flatMap(([, l]) => l);
}

function nvIr(c) {
  const [view, aba, tela] = c.ir; nvFechar();
  if (modoBasico()) { if (typeof basGuiaIr === 'function') basGuiaIr(aba, tela || null)(); return; }
  S.view = view; render(); window.scrollTo(0, 0);
}
function nvFechar() { const el = document.querySelector('.nv'); if (!el) return; clearTimeout(nvFechar.t); el.classList.add('sai'); setTimeout(() => el.remove(), 360); }

// conta de 0 até o valor (respeita o olho: brl0 mascara)
function nvContar(raiz) {
  raiz.querySelectorAll('[data-nv-conta]').forEach((b) => { const alvo = +b.dataset.nvConta || 0; if (!alvo) return; const t0 = performance.now(), dur = 1400;
    const passo = (t) => { const p = Math.min(1, (t - t0) / dur); b.textContent = brl0(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1 && b.isConnected) requestAnimationFrame(passo); }; requestAnimationFrame(passo); });
}

// antes = plano que o cliente tinha ('nenhum' se ainda não tinha plano): as cenas mostram só o que ficou novo
function novidadesAbrir(plano, origem, antes) {
  document.querySelector('.nv')?.remove(); plano = E.planoNorm(plano);
  const menos = matchMedia('(prefers-reduced-motion: reduce)').matches; const D = nvDados(); const C = nvCenas(plano, D, antes); if (!C.length) return;
  const via = { mercadopago: 'pelo Mercado Pago', ios: 'pela App Store', android: 'pelo Google Play' }[origem] || '';
  const total = C.length + 2; const DUR = 8200;
  const el = document.createElement('div'); el.className = 'nv'; el.dataset.plano = plano; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', `Novidades do plano ${nomePlano(plano)}`);
  const abre = `<section class="nv-c nv-abre"><span class="nv-cif" aria-hidden="true"><span class="cifrao" data-volume></span></span>
    <small class="nv-pill"><i></i>Pagamento aprovado${via ? ' ' + via : ''}</small>
    <h2>${D.nome ? esc(D.nome) + ', bem-vindo' : 'Bem-vindo'} ${plano === 'completo' ? 'à' : 'ao'} <em>${esc(nomePlano(plano))}</em></h2>
    <p>Você acabou de liberar <b>${C.length} novidades</b>. Vamos ver o que muda para você?</p>
    <div class="nv-orbita" aria-hidden="true">${C.map((c, i) => `<span style="--i:${i};--n:${C.length}">${NV_IC[c.k]}</span>`).join('')}</div></section>`;
  // cada cena é um filme curto em três tempos: a pergunta em letras grandes, a câmera entra no recurso, a frase de impacto
  const pal = (t, cls) => t.split(' ').map((w, j) => `<span class="nv-w"><i style="--j:${j}">${esc(w)}</i></span>`).join(' ');
  const cenas = C.map((c, i) => `<section class="nv-c nv-f nv-mo" data-k="${c.k}" style="--cor:${['#5b7bff', '#8ff5c4', '#ffd27a', '#c69bff'][i % 4]}">
    <h3 class="nv-hook" aria-label="${esc(c.h.replace(/\|/g, ' '))}">${c.h.split('|').map((l, j) => `<span class="nv-ln"><i style="--j:${j}">${esc(l)}</i></span>`).join('')}</h3>
    <div class="nv-palco">${nvTela(c.tela || c.k, D)}</div>
    <div class="nv-txt"><h4 class="nv-tit"><span class="nv-ic" aria-hidden="true">${NV_IC[c.k]}</span>${pal(c.t)}</h4><p class="nv-o">${esc(c.o)}</p><p class="nv-g">${pal(c.g)}</p></div></section>`).join('');
  const fim = `<section class="nv-c nv-fim"><h2>Tudo pronto para você</h2><p>Toque num recurso para abrir.</p>
    <div class="nv-grade">${C.map((c, i) => `<button type="button" data-nv-ir="${i}" style="--i:${i}"><span aria-hidden="true">${NV_IC[c.k]}</span><b>${esc(c.t)}</b><i aria-hidden="true">Liberado</i></button>`).join('')}</div>
    <button type="button" class="nv-bt nv-tour">Fazer o tour pelas novidades</button><button type="button" class="nv-bt sec">Agora não</button></section>`;
  el.innerHTML = `<div class="nv-bg" aria-hidden="true"><i class="nv-aura a"></i><i class="nv-aura b"></i><span class="nv-pts">${Array.from({ length: 30 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--s:${1 + (k % 3)}px;--d:${7 + (k * 13) % 8}s;--k:${-((k * 7) % 11)}s"></i>`).join('')}</span></div>
    <div class="nv-barras" aria-hidden="true">${Array.from({ length: total }, () => '<i></i>').join('')}</div>
    <button type="button" class="nv-x" aria-label="Fechar">×</button>
    <div class="nv-trilho">${abre}${cenas}${fim}</div>`;
  document.body.appendChild(el);
  const secs = [...el.querySelectorAll('.nv-c')]; const barras = [...el.querySelectorAll('.nv-barras i')];
  let at = -1, T = 0, pausa = false;
  const h = () => el.querySelector('.cifrao'); const cif = (n, f) => { try { if (f) window.Cifrao.forma(h(), f); if (n) window.Cifrao.expressao(h(), n); } catch (e) { /* sem mascote */ } };
  const ir = (n) => {
    n = Math.max(0, Math.min(total - 1, n)); if (n === at) return; const ant = at; at = n; clearTimeout(T);
    clearTimeout(ir.t); secs.forEach((s, i) => { s.classList.toggle('ve', i === n); s.classList.toggle('on', i === n && !s.classList.contains('nv-mo')); s.classList.toggle('antes', i < n); s.setAttribute('aria-hidden', i !== n); s.inert = i !== n; });
    barras.forEach((b, i) => { b.className = i < n ? 'feito' : i === n ? 'agora' : ''; }); el.style.setProperty('--dur', (n === 0 ? 4200 : DUR) + 'ms');
    el.dataset.cena = n === 0 ? 'abre' : n === total - 1 ? 'fim' : 'f';
    if (n === 0 && ant < 0) cif('privado-off', 'cadeado'); if (n === 0 && ant > 0) cif('feliz', 'cifrao');
    if (n === total - 1) { el.querySelector('.nv-bt').focus({ preventScroll: true }); try { if (typeof basRetorno === 'function') basRetorno('ok'); } catch (e) { /* ignora */ } }
    if (secs[n].classList.contains('nv-mo')) ir.t = setTimeout(() => { secs[n].classList.add('on'); nvContar(secs[n]); }, menos ? 0 : 1700); else nvContar(secs[n]);
    if (!menos && n < total - 1) T = setTimeout(() => { if (!pausa) ir(at + 1); }, n === 0 ? 4200 : DUR);
  };
  // toques: direita avança, esquerda volta, segurar pausa, arrastar troca; botões e grade agem
  let x0 = null, y0 = 0, tSeg = 0;
  el.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; x0 = e.clientX; y0 = e.clientY; tSeg = performance.now(); pausa = true; el.classList.add('pausa'); });
  el.addEventListener('pointerup', (e) => {
    if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0, longo = performance.now() - tSeg > 350; x0 = null; pausa = false; el.classList.remove('pausa');
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return ir(at + (dx < 0 ? 1 : -1));
    if (longo) { clearTimeout(T); if (!menos && at < total - 1) T = setTimeout(() => ir(at + 1), 1800); return; }
    ir(at + (e.clientX < innerWidth * 0.3 ? -1 : 1));
  });
  el.addEventListener('pointercancel', () => { x0 = null; pausa = false; el.classList.remove('pausa'); });
  el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if (b.classList.contains('nv-tour')) { fechar(); return setTimeout(() => nvTour(C), 420); } if (b.classList.contains('nv-x') || b.classList.contains('nv-bt')) return fechar(); if (b.dataset.nvIr != null) return nvIr(C[+b.dataset.nvIr]); });
  const tecla = (e) => { if (!el.isConnected) return document.removeEventListener('keydown', tecla); if (e.key === 'Escape') fechar(); else if (e.key === 'ArrowRight') ir(at + 1); else if (e.key === 'ArrowLeft') ir(at - 1); };
  const fechar = () => { clearTimeout(T); document.removeEventListener('keydown', tecla); nvFechar(); };
  document.addEventListener('keydown', tecla);
  requestAnimationFrame(() => requestAnimationFrame(() => ir(menos ? total - 1 : 0)));
}

// tour depois das telas animadas: leva a cada novidade no próprio app e acende onde ela fica (motor em tour.js)
const NV_ALVO = {
  carteira: ['[data-t="carteira"]', '[data-act="nav"][data-view="cart"]'], proventos: ['[data-t="proventos"]', '[data-act="nav"][data-view="pro"]'],
  patrimonio: ['.bas-ev-g, .bas-comp', '[data-act="nav"][data-view="inv"]'], importar: ['[data-t="importar"], [data-act="bas-importar"], [data-t="contas"]', '[data-act="importar"], [data-act="nav"][data-view="inv"]'],
  assessor: ['[data-t="assessoria"]', '.advisor, [data-act="nav"][data-view="geral"]'], recomendada: ['[data-t="assessoria"]', '[data-act="nav"][data-view="cart"]'],
  relatorio: ['[data-t="assessoria"]', '[data-act="nav"][data-view="relatorio"]'], computador: ['.bas-eu-bt, [data-act="bas-perfil"]', '#side'],
  gastos: ['[data-act="bas-aba"][data-v="gastos"]', '[data-act="nav"][data-view="despesas"]'], sonho: ['[data-t="sonhos"], [data-act="bas-aba"][data-v="investir"]', '[data-act="nav"][data-view="futuro"]'],
  ia: ['.ia-btn, .bas-ia', '.ia-cmd, .ia-btn'],
};
function nvTour(C) {
  if (typeof tourIniciar !== 'function') return; const app = modoBasico();
  const passos = C.map((c) => ({ s: NV_ALVO[c.k][app ? 0 : 1], t: c.t, d: c.o,
    ir: () => { if (app) { if (typeof basGuiaIr === 'function') basGuiaIr(c.ir[1], null)(); } else { S.view = c.ir[0] === 'relatorio' && !abaLiberada('relatorio') ? 'geral' : c.ir[0]; render(); } } }));
  passos.unshift({ t: 'Onde fica cada novidade', d: 'Vamos passar por cada uma no próprio app. Dá para pular quando quiser.' });
  passos.push({ t: 'Pronto!', d: 'As novidades ficam também na aba Dúvidas do assistente, com um passo a passo de cada uma.' });
  tourIniciar(passos);
}
