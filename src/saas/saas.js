/* SaaS no computador: a moldura das páginas (o Cifrão no canto e a folha lateral) e o Perfil.
   As páginas são as de widgets (hoje.js, dinheiro.js, investimentos.js, relatorio.js, sonhos.js); aqui fica só o que vale para todas.
   Novo gasto, nova entrada e investimento abrem as telas do App na folha ao lado (basIr), então o formulário é um só. */
'use strict';
function saFolhaHtml() {
  const t = basTopoPilha(); const f = t && BAS_TELAS[t.t]; const av = basAvisosNovos();
  const fab = `<button class="bas-ia-fab sa-fab" data-act="bas-ia-fab" aria-label="Cifrão Advisor${av ? `: ${av} avisos novos` : ''}">${BAS_FAB_VAGA}<span class="cifrao" data-volume aria-hidden="true"></span><span class="bas-ia-fab-bg" aria-hidden="true"></span></button>`;
  return fab + (f ? `<div class="sa-veu" data-act="bas-voltar" aria-hidden="true"></div><div class="bas bas-tela sa-folha" data-t="${t.t}" role="dialog" aria-modal="true">${f(t)}</div>` : '');
}
// no computador a versão é sempre a completa (o seletor App/SaaS saiu, pedido do Nathan): quem tinha escolhido o App volta sozinho; o painel de teste continua valendo
try { if (localStorage.getItem('fp:interface') === 'basico' && !sessionStorage.getItem('fp:teste') && matchMedia('(pointer: fine)').matches) localStorage.removeItem('fp:interface'); } catch (e) { /* navegação privada */ }
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-rel-tudo]'); if (b) { b.previousElementSibling.classList.remove('corta'); b.remove(); } }); // no papel saem todos; na tela, os 12 maiores
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-sim-ap]'); if (b) { S.cart.aporte = +b.dataset.simAp; render(); } }); // valores prontos em "Onde investir"
function saDesenhar() { if (basTopoPilha() || S.view === 'perfil') basDesenhar(); basIaFabLigar(); saCaminhoDesenha(); formasDesenha(); pecasPede(); }
/* ---------- Você: a identidade ao lado das listas do Perfil do App (cada linha abre na folha) ---------- */
function saPerfil() {
  const p = S.profile; const C = S.C; const dias = E.diasDeConta(p.criadoEm);
  const li = (k, v) => `<li><span>${k}</span><b>${v}</b></li>`;
  return `<div class="page-h"><div><h1>Você</h1></div><div class="acts">${yearControl()}</div></div><div class="sx-pf">
    <aside class="card sx-pf-eu"><label class="sx-pf-av" for="av-file" title="Trocar a foto">${avatarHtml(p)}<i aria-hidden="true">${I_CAM}</i><span class="sr">Trocar a foto de perfil</span></label>
      <h2>${esc(p.nome || 'Você')}</h2>${p.email ? `<p class="keep">${esc(p.email)}</p>` : ''}
      <ul>${li('Plano', esc(nomePlano(planoAtual())))}${temRecurso('patrimonio') && C ? li('Patrimônio', brl0(C.patrimonio[mesRef()])) : ''}${C && C.T.poupanca != null ? li(`Guardado em ${S.year}`, pct(C.T.poupanca)) : ''}${dias > 0 && dias < 9999 ? li('No Cifrão há', dias < 60 ? `${dias} dias` : `${Math.round(dias / 30)} meses`) : ''}</ul>
      <button class="btn primary" data-act="contact">Falar com o ${esc(primeiroNome())}</button></aside>
    <div class="bas sa" data-aba="perfil" data-sa="perfil">${basPerfil()}</div></div>`;
}

/* ---------- Sonhos (Futuro): o caminho do patrimônio com cada sonho no mês em que chega, os sonhos, a reserva e a previsão do ano ----------
   Só lê o engine (analiseObjetivos, etapasObjetivo, metaReserva, previsaoAno, projetar); a hipótese de retorno é a do cliente e aparece escrita. */
const saQuando = (p) => (p ? `${MES_LONGO[p.mes].toLowerCase()} de ${p.ano}` : 'sem previsão');
function saCaminho() { // dados do gráfico: patrimônio projetado mês a mês e a bandeira de cada sonho
  const A = objAnalise(); const B = objBase(); const at = NOW_Y * 12 + NOW_M; const gs = A.itens.filter((g) => g.valor > 0 && g.previsto && g.status !== 'concluido').map((g) => ({ g, m: Math.max(1, g.previsto.ano * 12 + g.previsto.mes - at) })).filter((x) => x.m <= 240).sort((a, b) => a.m - b.m);
  const n = Math.max(24, Math.min(252, (gs.length ? gs[gs.length - 1].m : 48) + 9));
  return { v: [B.patrimonio].concat(E.projetar(B.patrimonio, B.aporte, B.retorno, n)), n, gs, at, B };
}
function saCaminhoDesenha() { // a mesma luz do gráfico do patrimônio, olhando para a frente: a curva perde força com o tempo, e cada sonho flutua sobre o mês em que chega
  const propria = document.documentElement.hasAttribute('data-custom'); const luz = (c) => (propria ? '#fff' : c); // com cor própria, a luz é branca
  const el = document.getElementById('sx-cam'); if (!el || S.view !== 'futuro') return; const D = saCaminho();
  const W = Math.max(480, el.clientWidth); const H = 430; const x0 = 58; const x1 = W + 2; const chao = H - 92; const teto = 178; const mx = Math.max(...D.v); const mn = Math.min(...D.v); const x = (i) => x0 + (i / D.n) * (x1 - x0); const y = (v) => (mx > mn ? chao - ((v - mn) / (mx - mn)) * (chao - teto) : chao);
  const linha = D.v.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(''); const area = `M0 ${y(D.v[0])}${linha.replace('M', 'L')}L${x1} ${H}L0 ${H}Z`; // antes de hoje, a luz só vai surgindo
  const pulo = Math.max(1, Math.ceil(D.n / 12 / 10)); let anos = ''; for (let i = 6; i <= D.n; i++) { const t = D.at + i; if (t % 12 === 0 && (t / 12) % pulo === 0 && x(i) < W - 30) anos += `<text x="${x(i)}" y="${H - 20}" text-anchor="middle">${t / 12}</text>`; }
  let ult = -999, deg = 0; const fl = D.gs.map(({ g: o, m: k }) => { const px = x(k); deg = px - ult < 170 ? deg + 1 : 0; ult = px; const py = y(D.v[k]); return { o, k, px, py, topo: Math.max(0, py - 180 - (deg % 2) * 62) }; }); // sonhos que se encostariam sobem um degrau
  const feixe = `<path d="${linha}" fill="none" stroke="url(#sx-cam-l)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`; // a mesma corda do patrimônio
  el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Patrimônio projetado e o mês previsto de cada sonho"><defs><linearGradient id="sx-cam-l" gradientUnits="userSpaceOnUse" x1="${x0}" y1="0" x2="${x1}" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="${luz('#cfdcff')}" stop-opacity=".9"/><stop offset="1" stop-color="${luz('#a9c0ff')}" stop-opacity=".25"/></linearGradient><linearGradient id="sx-cam-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${luz('#bed4ff')}" stop-opacity=".34"/><stop offset="1" stop-color="${luz('#bed4ff')}" stop-opacity="0"/></linearGradient>
      <pattern id="sx-cam-p" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6.5" cy="6.5" r="1.5" fill="#fff"/></pattern><linearGradient id="sx-cam-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".86" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="sx-cam-m"><path d="${area}" fill="url(#sx-cam-v)"/></mask><radialGradient id="sx-cam-h"><stop offset="0" stop-color="var(--c3)" stop-opacity=".55"/><stop offset="1" stop-color="var(--c3)" stop-opacity="0"/></radialGradient><linearGradient id="sx-cam-e" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".09" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient><mask id="sx-cam-w"><rect width="${W}" height="${H}" fill="url(#sx-cam-e)"/></mask></defs>
    <g mask="url(#sx-cam-w)"><rect width="${W}" height="${H}" fill="url(#sx-cam-p)" mask="url(#sx-cam-m)"/></g>
    ${feixe}${fl.map((f) => `<circle cx="${f.px}" cy="${f.py}" r="18" fill="#fff" fill-opacity=".22"/><circle cx="${f.px}" cy="${f.py}" r="11" fill="#fff"/><circle cx="${f.px}" cy="${f.py}" r="4.5" fill="var(--sx-2)"/>`).join('')}${anos}
    <g class="sx-cam-a"><circle r="22" fill="#fff" fill-opacity=".22"/><circle r="14" fill="#fff"/><circle r="5.500" fill="var(--sx-2)"/></g></svg>
    ${fl.map((f) => `<button class="sx-fl" ${basIr('sonho-det', { id: f.o.id })} style="left:${Math.max(96, Math.min(W - 96, f.px))}px;top:${f.topo}px"><img src="assets/img/o3/${esc(obj3dDe(f.o))}.webp?v=5" alt=""><b>${esc(objNomeDe(f.o))}</b><small>${saQuando(f.o.previsto)}</small></button>`).join('')}`;
  const svg = el.firstElementChild; const anel = svg.querySelector('.sx-cam-a'); const t = document.querySelector('.sx-cam-t'); const t0 = t && t.innerHTML;
  const anda = (k) => { anel.style.transform = `translate(${x(k).toFixed(1)}px, ${y(D.v[k]).toFixed(1)}px)`; }; anda(0);
  // apontar um mês: o título responde quanto haveria e de onde veio
  svg.onpointermove = (e) => { const i = Math.max(0, Math.min(D.n, Math.round((e.clientX - svg.getBoundingClientRect().left - x0) / (x1 - x0) * D.n))); const q = D.at + i; const teu = D.v[0] + D.B.aporte * i; anda(i);
    if (t) t.innerHTML = i ? `Em ${MES_LONGO[q % 12].toLowerCase()} de ${Math.floor(q / 12)}, <b>${brl0(D.v[i])}</b>: ${brl0(teu)} guardados e ${brl0(Math.max(0, D.v[i] - teu))} de rendimento.` : `Hoje você tem <b>${brl0(D.v[0])}</b>.`; };
  svg.onpointerleave = () => { anda(0); if (t) t.innerHTML = t0; };
}
function viewFuturo() {
  const A = objAnalise(); const B = objBase(); const C = S.C; const hj = futHoje(); const tem = A.itens.length > 0;
  const head = `<div class="page-h"><div><h1>Sonhos</h1></div><div class="acts"><button class="btn primary" ${basIr('sonho-novo')}>${I.plus}Novo sonho</button><button class="btn" ${basIr('sonhos')}>Organizar</button>${yearControl()}</div></div>`;
  const D = saCaminho(); const prox = D.gs[0];
  const cam = tem ? `<div class="sx-heroi"><section class="card"><div class="c-h"><div><h3>O seu caminho</h3><p class="keep sx-cam-t">${prox ? `Guardando ${brl0(B.aporte)} por mês, <b>${esc(objNomeDe(prox.g))}</b> chega em ${saQuando(prox.g.previsto)}.` : 'Defina o valor de cada sonho para ver quando ele chega.'}</p></div></div><div class="chart" id="sx-cam"></div>
    <p class="keep sx-cam-n">Projeção com retorno hipotético de ${fmtTaxa(B.retorno)} ao ano e aportes constantes. Ilustração, sem promessa de resultado.</p></section></div>` : '';
  const sonhos = A.itens.map((g) => {
    const et = g.valor > 0 ? E.etapasObjetivo({ valor: g.valor, saldo: g.saldo, aporte: g.aporte, retorno: B.retorno, hoje: { ano: hj.ano, mes: hj.mes }, prazo: g.prazo }) : [];
    const px = et.find((e) => !e.atingido); const at = px && px.atraso; const feito = g.status === 'concluido';
    const tag = feito ? '<span class="ft-tag pos">Concluído</span>' : at == null ? '' : at > 0 ? `<span class="ft-tag warn">${at} ${at === 1 ? 'mês' : 'meses'} atrasado</span>` : at < 0 ? `<span class="ft-tag pos">${-at} ${at === -1 ? 'mês' : 'meses'} adiantado</span>` : '<span class="ft-tag pos">No ritmo</span>';
    return `<article class="card sx-so"><button class="sx-so-img" ${basIr('sonho-det', { id: g.id })} aria-label="Abrir ${esc(objNomeDe(g))}"><img src="assets/img/o3/${esc(obj3dDe(g))}.webp?v=5" alt="" loading="lazy"></button>
      <div class="sx-so-c"><header><h3>${esc(objNomeDe(g))}</h3>${tag}</header><p class="sx-so-v"><b>${brl0(g.saldo)}</b> de ${brl0(g.valor)}</p>
        <div class="sx-so-b" role="img" aria-label="${pct(g.progresso)} concluído"><i style="width:${Math.min(100, (g.progresso || 0) * 100).toFixed(1)}%"></i>${et.slice(0, -1).map((e) => `<u class="${e.atingido ? 'ok' : ''}" style="left:${e.pct * 100}%"></u>`).join('')}</div>
        <p class="sx-so-p">${feito ? 'O valor já está coberto.' : px ? `Próxima etapa: <b>${brl0(px.valor)}</b> em ${saQuando(px.previsto)}` : esc(objFrase(g))}</p>
        <div class="btn-row"><button class="btn sm" ${basIr('sonho-det', { id: g.id })}>Detalhes</button>${!feito && g.valor > 0 ? `<button class="btn sm" ${basIr('simular', { id: g.id })}>E se?</button>` : ''}<span class="sx-so-q">${pct(g.progresso)}</span></div></div></article>`; }).join('');
  const R = E.metaReserva({ C, varia: !!S.profile.rendaVaria, patrimonio: C.patrimonio[S.year === NOW_Y ? NOW_M : 11], hoje: { ano: hj.ano, mes: hj.mes } }); const temRes = objLista().some((g) => g.tipo === 'reserva');
  const res = R && R.meta > 0 ? `<section class="card sx-re"><img class="sx-re-i" src="assets/img/o3/reserva-cofre.webp?v=5" alt="" loading="lazy"><div class="c-h"><h3>Reserva de emergência</h3></div><p class="ft-num">${R.cobertos >= R.meses ? `${R.meses} de ${R.meses}` : `${(R.cobertos || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} de ${R.meses}`} <small>meses cobertos</small></p>
    <div class="sx-re-b" aria-hidden="true" style="--n:${R.meses}">${Array.from({ length: R.meses }, (_, k) => `<i style="--f:${Math.max(0, Math.min(1, (R.cobertos || 0) - k))}"></i>`).join('')}</div>
    <p class="ft-sub">${R.falta > 0 ? `Faltam <b>${brl0(R.falta)}</b> para ${brl0(R.meta)}.` : `Os ${brl0(R.meta)} da meta estão guardados.`} Cada bloco é um mês de gastos essenciais.</p>${!temRes && R.falta > 0 ? '<button class="btn sm" data-act="fut-reserva">Criar como sonho</button>' : ''}</section>` : '';
  const P = S.year === NOW_Y ? E.previsaoAno({ C, plan: S.plan, hoje: hj }) : null; const mx = P ? Math.max(1, ...P.meses.map((q) => Math.abs(q.sobra))) : 1;
  const ano = P && P.meses.some((q) => Math.abs(q.sobra) > 0.5) ? `<section class="card"><div class="c-h"><h3>Quanto sobra em ${S.year}</h3></div><p class="ft-num">${brl0(P.total)} <small>até o fim do ano</small></p>
    <div class="ft-b" style="--u:${Math.max(0, ...P.meses.map((q) => q.sobra)) / mx || 0.001};--d:${Math.max(0, ...P.meses.map((q) => -q.sobra)) / mx || 0.001}">${P.meses.map((q) => { const v = `<em>${tickFmt(Math.round(q.sobra))}</em>`; const h = (t) => Math.max(0.02, Math.abs(q.sobra) / (t || 1)).toFixed(3); const mu = Math.max(0, ...P.meses.map((z) => z.sobra)); const md = Math.max(0, ...P.meses.map((z) => -z.sobra));
      return `<span class="${q.tipo}" title="${MES_LONGO[q.mes]}: ${brl0(q.sobra)}"><b>${q.sobra >= 0 ? `${v}<i style="--h:${h(mu)}"></i>` : ''}</b><b class="d">${q.sobra < 0 ? `<i style="--h:${h(md)}"></i>${v}` : ''}</b><small>${MES[q.mes]}</small></span>`; }).join('')}</div></section>` : ''; // sobrou, para cima; faltou, para baixo e em vermelho
  const vazio = sxVazio('futuro', `<button class="btn primary lg" ${basIr('sonho-novo')}>Criar o primeiro sonho</button>`);
  return `${head}${tem ? cam + `<div class="sx-sos">${sonhos}</div>` : res || ano ? `<div class="vz-so">${vazio}</div>` : vazio}<div class="ft-duo">${res}${ano}</div>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-sx-ir]'); if (!b) return; const a = document.getElementById(b.dataset.sxIr); if (a) a.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
// o topo só ganha fundo depois que a página rola por baixo dele
addEventListener('scroll', () => document.documentElement.classList.toggle('sx-rolou', scrollY > 6), { passive: true });
/* ---------- conta ainda vazia: o molde do que vai aparecer ali, em baixo-relevo, com a primeira peça já no lugar ----------
   sxMolde(tipo) desenha um molde (só enfeite, sem número inventado); sxVazio(página) é a tela inteira: o convite no azul e, embaixo, o que a pessoa vai ver. */
const VZ_ALT = [34, 46, 40, 58, 50, 66, 60, 74, 68, 84, 78, 96];
const sxMolde = (t) => {
  const i = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('');
  const c = { barras: () => i(12, (k) => `<i style="height:${VZ_ALT[k]}%"></i>`), anel: () => '<i></i>', pontos: () => i(12, () => '<i></i>'), linhas: () => i(4, (k) => `<i style="--w:${[78, 60, 46, 32][k]}%"><u></u></i>`), blocos: () => i(5, () => '<i></i>'), bolhas: () => i(5, (k) => { const [x, y, d] = [[38, 50, 92], [74, 58, 62], [12, 34, 40], [14, 78, 32], [60, 12, 24]][k]; return `<i style="left:${x}%;top:${y}%;height:${d}%"></i>`; }),
    curva: () => '<svg viewBox="0 0 300 130" preserveAspectRatio="none"><path d="M8 116C60 108 82 88 124 82s66-6 98-34 44-32 70-38"/></svg>' }[t];
  return `<div class="vz-m ${t}" aria-hidden="true">${c()}</div>`;
};
const SX_VZ = { // página: [título, frase, molde grande, forma do Cifrão, [o que vai aparecer: nome, molde]]
  rendas: ['Comece pela sua renda.', 'Salário, pró-labore, aluguel. Com ela aqui, você sabe quanto sobra todo mês.', 'barras', 'seta', [['Quanto entra em cada mês', 'barras'], ['O caminho do dinheiro', 'linhas'], ['Com quanto dá para contar', 'anel']]],
  despesas: ['Jogue o extrato aqui.', 'O Cifrão separa cada gasto na categoria certa. Você só confere.', 'bolhas', 'cifrao', [['Para onde foi o dinheiro', 'bolhas'], ['Contas do mês', 'blocos'], ['Mês a mês', 'barras']]],
  inv: ['A sua carteira, inteira, num lugar só.', 'Baixe o extrato da Área do Investidor da B3 e solte aqui. Entram todas as corretoras de uma vez.', 'curva', 'seta', [['O patrimônio crescendo', 'curva'], ['Quanto você investe por mês', 'barras'], ['Onde está o dinheiro', 'blocos']]],
  pro: ['O dia em que o dinheiro cai.', 'Dividendos, JCP e rendimentos de cada ativo, mês a mês, direto do extrato da B3.', 'pontos', 'moeda', [['Calendário de pagamentos', 'pontos'], ['As contas que eles já pagam', 'blocos'], ['Renda por mês', 'barras']]],
  cart: ['Quanto ter de cada coisa.', 'Cadastre o que você já tem. Depois, a cada aporte, o Cifrão mostra o que está abaixo do alvo.', 'blocos', 'estrela', [['Cada investimento', 'blocos'], ['O nível de cada classe', 'linhas'], ['A divisão da carteira', 'anel']]],
  futuro: ['Dê um nome ao que você quer.', 'Uma viagem, a casa, um carro. Com o valor, você vê o mês em que ele chega.', 'curva', 'estrela', [['Quando cada sonho chega', 'curva'], ['Reserva de emergência', 'pontos'], ['Quanto sobra no ano', 'barras']]],
  relatorio: ['O seu ano cabe em uma página.', 'Ela se escreve sozinha com o que você anota. Comece por um extrato.', 'linhas', 'lampada', [['Evolução do patrimônio', 'curva'], ['Mês a mês', 'linhas'], ['A sua carteira', 'anel']]],
};
function sxVazio(q, acoes) {
  const [t, s, m, f, L] = SX_VZ[q];
  return `<div class="vz"><section class="vz-h" data-glass-skip><div class="vz-t"><h3>${t}</h3><p class="keep">${s}</p><div class="vz-a">${acoes}</div></div><div class="vz-g">${sxMolde(m)}<span class="cifrao" data-frente data-forma="${f}" aria-hidden="true"></span></div></section>
    <ul class="vz-l">${L.map(([n, k]) => `<li><b>${n}</b>${sxMolde(k)}</li>`).join('')}</ul></div>`;
}
/* ---------- pergunta ao Cifrão: o campo do topo e a faixa da Visão geral abrem a conversa na folha ao lado ---------- */
function saPergunta(q) {
  q = String(q || '').trim(); if (!q) return; S.iaComecou = true; S.basIaAba = 'conversa';
  if (!basTopoPilha() || basTopoPilha().t !== 'ia') basAbrir('ia'); setTimeout(() => iaEnviar(q), 320);
}
function saPerguntaHtml() {
  const f = ['resumo', 'posso_gastar', 'aporte', 'carteira', 'objetivos'].filter((k) => E.IA_FICHAS[k]).slice(0, 4);
  return `<section class="card sx-ia"><span class="sx-ia-c"><span class="cifrao" data-volume aria-hidden="true"></span></span>
    <div class="sx-ia-t"><h3>O que você quer saber?</h3><form class="sx-ia-f" data-sx-form><input name="q" type="text" maxlength="600" autocomplete="off" placeholder="Pergunte sobre o seu mês, a carteira ou um sonho" aria-label="Pergunte ao Cifrão"><button type="submit" aria-label="Perguntar">${IA_ENVIAR}</button></form>
      <div class="sx-ia-s">${f.map((k) => `<button type="button" data-sx-perg="${esc(E.IA_FICHAS[k])}">${esc(E.IA_FICHAS[k])}</button>`).join('')}</div></div></section>`;
}
document.addEventListener('submit', (e) => { const f = e.target.closest && e.target.closest('[data-sx-form]'); if (!f) return; e.preventDefault(); saPergunta(f.elements.q.value); f.reset(); });
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-sx-perg]'); if (b) saPergunta(b.dataset.sxPerg); });
