// Outras contas (App, tela `conexoes`, aberta em Configurações › Conexões). Fiel à referência "traga o que seu
// assistente sabe": um monte de ícones de outras IAs atrás do ícone do Cifrão, "Copiar pedido" -> "Copiado" com a
// prancheta, Continuar / Copiar de novo. O pedido copiado é real (funciona em qualquer IA); nada é importado sozinho.
// Continuar leva às contas (Agenda, e-mail, Drive, Planilhas, Notion): nenhuma existe ainda, cada uma explica e
// guarda o interesse (S.profile.conexoesQuero = { id: true }). Ícones genéricos, sem logos de terceiros.
const CX_SVG = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CX_IC = {
  brilho: CX_SVG('<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/>'),
  raios: CX_SVG('<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4M8 3.8l8 16.4M16 3.8 8 20.2"/>'),
  onda: CX_SVG('<path d="M3 12h2l2-5 3 10 3-12 3 10 2-5h3"/>'),
  no: CX_SVG('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/>'),
  prancheta: CX_SVG('<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 4.5V3.5h6v1M9 13l2.2 2.2L15.5 11"/>'),
  copiar: CX_SVG('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
};
const CX_ITENS = [
  ['agenda', 'Agenda', '#3E6BFF', CX_SVG('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><text x="12" y="17.6" font-size="7" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">31</text>'),
    'Contas e faturas entram na sua agenda, com aviso antes de vencer.'],
  ['gmail', 'E-mail', '#EA4335', CX_SVG('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7 8.5 6.5L20.5 7"/>'),
    'Faturas e comprovantes que chegam no e-mail viram gastos para você só confirmar.'],
  ['drive', 'Drive', '#F5B400', CX_SVG('<path d="M8.5 4h7l5.5 9.5-3.5 6H6.5L3 13.5z"/><path d="M8.5 4 12 10.2M3 13.5h11.5M21 13.5 17.5 19.5"/>'),
    'Seus backups e relatórios guardados direto numa pasta sua.'],
  ['planilhas', 'Planilhas', '#1FA463', CX_SVG('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 9h8M8 13h8M8 17h8M12 9v8"/>'),
    'Seus gastos e investimentos numa planilha que se atualiza sozinha.'],
  ['notion', 'Notion', '#2B2B30', CX_SVG('<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M9 16V8l6 8V8"/>'),
    'Um resumo do mês na sua página de anotações, para planejar junto.'],
];
const CX_PEDIDO = 'Você é meu assistente. Resuma, em tópicos curtos, o que você sabe sobre mim que ajude a organizar meu dinheiro: renda e de onde vem, gastos fixos, dívidas e parcelas, objetivos e prazos, e como prefiro investir. Não invente nada: deixe de fora o que você não sabe. Não inclua senhas, números de cartão ou de conta.';
const cxQuero = () => (S.profile.conexoesQuero = S.profile.conexoesQuero || {});
const cxTile = (cls, ic) => `<i class="cx-tl ${cls}">${ic}</i>`;

function cxCorpo() {
  const p = S.cxPasso || 'ia';
  if (p === 'contas') {
    const q = cxQuero();
    return `<p class="cx-s">Estas conexões ainda estão chegando. Toque numa para ver o que ela vai fazer e peça para ser avisado.</p>
      <div class="card cx-lista">${CX_ITENS.map(([id, nome, cor, ic, txt]) => `<details class="cx-it"><summary><i class="cx-ic" style="--c:${cor}">${ic}</i>
      <span class="cx-nm"><b>${nome}</b><small>${q[id] ? 'Você pediu · em breve' : 'Em breve'}</small></span>${I.chev}</summary>
      <div class="cx-det"><p>${txt}</p><p class="cx-nota">Ainda não está disponível. Nada é conectado agora.</p>
      <button class="cx-bt${q[id] ? ' on' : ''}" data-cx="quero" data-id="${id}" aria-pressed="${!!q[id]}">${q[id] ? 'Você será avisado' : 'Quero quando chegar'}</button></div></details>`).join('')}</div>`;
  }
  const ok = p === 'copiado';
  const hero = `<div class="cx-hero${ok ? ' ok' : ''}" aria-hidden="true">
    ${cxTile('a', CX_IC.brilho)}${cxTile('b', CX_IC.raios)}${cxTile('c', CX_IC.onda)}${cxTile('d', CX_IC.no)}${cxTile('clip', CX_IC.prancheta)}${cxTile('cif', BAS_IC_CIF)}</div>`;
  return `${hero}<div class="cx-pe">${ok
    ? `<h2 class="cx-t">Copiado ${CX_IC.prancheta}</h2><p class="cx-s">Cole o pedido no assistente de IA que você já usa. Ele resume o que sabe sobre o seu dinheiro.</p>
      <button class="cx-cta" data-cx="seguir">Continuar</button><button class="cx-link" data-cx="copiar">Copiar de novo</button>`
    : `<h2 class="cx-t">Traga o que seu assistente sabe</h2><p class="cx-s">Copie este pedido e cole no assistente de IA que você já usa, para ele resumir o que sabe sobre o seu dinheiro.</p>
      <button class="cx-cta" data-cx="copiar">${CX_IC.copiar} Copiar pedido</button>`}</div>`;
}
function basTelaConexoes() {
  const pular = (S.cxPasso || 'ia') === 'contas' ? '' : `<button class="cx-pular" data-cx="seguir">Pular</button>`;
  return basDet('Outras contas', `<div class="cx" data-p="${S.cxPasso || 'ia'}">${cxCorpo()}</div>`, pular);
}
BAS_TELAS.conexoes = basTelaConexoes; BAS_SEM_OLHO.push('conexoes');
const cxIr = (p) => { S.cxPasso = p; const c = document.querySelector('.cx'); if (!c) return render();
  const tela = c.closest('.bas-tela'); if (tela) { tela.outerHTML = `<div class="bas bas-tela" data-t="conexoes">${basTelaConexoes().replace(olhoHtml(), '')}</div>`; } };

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cx]'); if (!b) return; const a = b.dataset.cx;
  if (a === 'copiar') navigator.clipboard.writeText(CX_PEDIDO).then(() => { if (typeof basRetorno === 'function') basRetorno('ok'); if (S.cxPasso === 'copiado') toast('Copiado de novo.'); else cxIr('copiado'); },
    () => toast('Não deu para copiar. Tente de novo.'));
  else if (a === 'seguir') cxIr('contas');
  else if (a === 'quero') {
    const id = b.dataset.id, q = cxQuero(), on = !q[id]; if (on) q[id] = true; else delete q[id]; touch('profile');
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Você será avisado' : 'Quero quando chegar';
    b.closest('.cx-it').querySelector('.cx-nm small').textContent = on ? 'Você pediu · em breve' : 'Em breve';
    toast(on ? 'Anotado. Você é avisado quando essa conexão chegar.' : 'Pedido retirado.');
  }
});
// abrir a tela de novo começa do primeiro passo (antes do clique da navegação desenhar)
document.addEventListener('click', (e) => { if (e.target.closest('[data-act="bas-abrir"][data-t="conexoes"]')) S.cxPasso = null; }, true);
