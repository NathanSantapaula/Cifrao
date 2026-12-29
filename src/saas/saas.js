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
function saDesenhar() { if (basTopoPilha() || S.view === 'perfil') basDesenhar(); basIaFabLigar(); formasDesenha(); pecasPede(); }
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
