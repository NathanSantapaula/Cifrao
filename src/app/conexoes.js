// Outras contas (App, tela `conexoes`, aberta em Configurações › Conexões): Agenda, Gmail, Drive, Planilhas, Notion e
// outras IAs. Nenhuma conexão existe ainda: cada item explica o que vai fazer e guarda o interesse do cliente
// (S.profile.conexoesQuero = { id: true }). Ícones genéricos desenhados aqui, sem logos de terceiros.
// Topo no jeito da referência: moedas girando num carrossel 3D (a da frente maior e nítida, as de trás desfocadas).
const CX_SVG = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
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
  ['ias', 'Outras IAs', '#8B5CF6', CX_SVG('<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/><path d="M19 3v3M17.5 4.5h3"/>'),
    'Pergunte sobre o seu dinheiro no assistente de IA que você já usa, com só o que você liberar.'],
];
const cxQuero = () => (S.profile.conexoesQuero = S.profile.conexoesQuero || {});
const cxMoeda = (it, i) => `<i class="cx-moeda" style="--c:${it[2]};--i:${i}">${it[3]}</i>`;

function basTelaConexoes() {
  const q = cxQuero();
  const hero = `<div class="cx-hero" aria-hidden="true">${CX_ITENS.map(cxMoeda).join('')}</div>
    <h2 class="cx-t">Conecte suas outras contas</h2><p class="cx-s">Agenda, e-mail, arquivos e outras IAs trabalhando junto com o Cifrão.</p>`;
  const passos = `<ol class="card cx-passos"><li><b>Escolha o que conectar</b><small>Toque numa conta para ver o que ela vai fazer.</small></li>
    <li><b>Avise que quer</b><small>As conexões ainda estão chegando. Quem pedir é avisado primeiro.</small></li></ol>`;
  const lista = `<div class="card cx-lista">${CX_ITENS.map(([id, nome, cor, ic, txt]) => `<details class="cx-it"><summary>${cxMoeda([id, nome, cor, ic], 0).replace('cx-moeda', 'cx-ic')}
      <span class="cx-nm"><b>${nome}</b><small>${q[id] ? 'Você pediu · em breve' : 'Em breve'}</small></span>${I.chev}</summary>
      <div class="cx-det"><p>${txt}</p><p class="cx-nota">Ainda não está disponível. Nada é conectado agora.</p>
      <button class="cx-bt${q[id] ? ' on' : ''}" data-cx="${id}" aria-pressed="${!!q[id]}">${q[id] ? 'Você será avisado' : 'Quero quando chegar'}</button></div></details>`).join('')}</div>`;
  return basDet('Outras contas', `<div class="cx">${hero}${passos}${lista}</div>`);
}
BAS_TELAS.conexoes = basTelaConexoes; BAS_SEM_OLHO.push('conexoes');

// carrossel: cada moeda roda numa elipse; frente = maior, nítida e por cima
let cxRaf = 0;
function cxGira(t) {
  const h = document.querySelector('.cx-hero'); if (!h) { cxRaf = 0; return; }
  const ms = h.children, n = ms.length;
  for (let i = 0; i < n; i++) {
    const a = t / 2400 + (i / n) * Math.PI * 2, z = Math.cos(a), s = .62 + .38 * (z + 1) / 2;
    const m = ms[i].style; m.transform = `translate(-50%,-50%) translateX(${Math.sin(a) * 92}px) translateY(${-z * 6}px) scale(${s})`;
    m.zIndex = Math.round(z * 10) + 10; m.filter = `blur(${((1 - z) * 1.4).toFixed(2)}px)`;
  }
  cxRaf = requestAnimationFrame(cxGira);
}
new MutationObserver(() => { if (!cxRaf && document.querySelector('.cx-hero')) cxRaf = requestAnimationFrame(matchMedia('(prefers-reduced-motion: reduce)').matches ? (t) => { cxGira(0); cancelAnimationFrame(cxRaf); cxRaf = 0; } : cxGira); })
  .observe(document.body || document.documentElement, { childList: true, subtree: true });

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cx]'); if (!b) return; const id = b.dataset.cx, q = cxQuero(), on = !q[id];
  if (on) q[id] = true; else delete q[id]; touch('profile');
  b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Você será avisado' : 'Quero quando chegar';
  b.closest('.cx-it').querySelector('.cx-nm small').textContent = on ? 'Você pediu · em breve' : 'Em breve';
  toast(on ? 'Anotado. Você é avisado quando essa conexão chegar.' : 'Pedido retirado.');
});
