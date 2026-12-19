// Outras contas (App, tela `conexoes`, aberta em Configurações › Conexões). Fiel à referência pedida pelo Nathan:
// 1) escolher onde conectar: os ícones dos apps em vidro, atrás do ícone do Cifrão, e a grade para escolher;
// 2) o app escolhido desliza para o lado do Cifrão, com o que a conexão vai fazer.
// Nenhuma conexão existe ainda: o botão só guarda o interesse (S.profile.conexoesQuero = { id: true }).
// A troca de passo não redesenha o topo: as peças deslizam por transição CSS (cxIr).
const CX_APPS = [
  ['gmail', 'Gmail', '@',
    'Faturas, boletos e comprovantes que chegam no e-mail', ['Lê só e-mails de bancos, lojas e faturas', 'Cada compra vira um gasto para você confirmar', 'Avisa quando chega uma conta nova']],
  ['agenda', 'Agenda', '@',
    'Contas, faturas e metas no seu calendário', ['Cada conta entra no dia do vencimento', 'Lembrete um dia antes de vencer', 'O dia de investir marcado todo mês']],
  ['drive', 'Drive', '@',
    'Seus backups e relatórios guardados numa pasta sua', ['Backup automático toda semana', 'Relatório do mês em PDF na pasta', 'Você apaga quando quiser']],
  ['planilhas', 'Planilhas', '@',
    'Seus números numa planilha que se atualiza sozinha', ['Gastos, entradas e aportes mês a mês', 'Atualiza quando você anota algo', 'Pronta para os seus próprios gráficos']],
  ['chatgpt', 'ChatGPT', '@',
    'Pergunte sobre o seu dinheiro no ChatGPT', ['Só o que você liberar sai do Cifrão', 'Respostas com os seus números de verdade', 'Você desliga com um toque']],
  ['ias', 'Outras IAs', '<defs><linearGradient id="cxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4C8DFF"/><stop offset=".55" stop-color="#9B6BFF"/><stop offset="1" stop-color="#FF6FB5"/></linearGradient></defs><path fill="url(#cxg)" d="M24 5c1.4 10 5 13.6 15 15-10 1.4-13.6 5-15 15-1.4-10-5-13.6-15-15 10-1.4 13.6-5 15-15z"/><path fill="url(#cxg)" d="M38 31c.5 3.4 1.6 4.5 5 5-3.4.5-4.5 1.6-5 5-.5-3.4-1.6-4.5-5-5 3.4-.5 4.5-1.6 5-5z"/>',
    'Gemini, Claude e outros assistentes de IA', ['Só o que você liberar sai do Cifrão', 'Funciona no assistente que você preferir', 'Você desliga com um toque']],
];
const cxSvg = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
// '@' = logo oficial em assets/img/apps/<id>.svg (fontes em CREDITOS.md); senão, o desenho inline
const cxLogo = (k, d) => (d === '@' ? `<img src="assets/img/apps/${k}.svg" alt="" draggable="false">` : cxSvg(d));
const cxQuero = () => (S.profile.conexoesQuero = S.profile.conexoesQuero || {});
const cxApp = (id) => CX_APPS.find((a) => a[0] === id);

function cxPe(id) {
  const q = cxQuero();
  if (!id) return `<h2 class="cx-t">Conecte suas outras contas</h2><p class="cx-s">Escolha onde o Cifrão vai trabalhar junto com você.</p>
    <div class="cx-grade">${CX_APPS.map(([k, nome, ic]) => `<button class="card cx-op" data-cx="ir" data-id="${k}"><i class="cx-op-ic">${cxLogo(k, ic)}</i><b>${nome}</b><small${q[k] ? ' class="on"' : ''}>${q[k] ? 'Pedido' : 'Em breve'}</small></button>`).join('')}</div>`;
  const [k, nome, , sub, itens] = cxApp(id); const on = !!q[k];
  return `<span class="cx-breve">Em breve</span><h2 class="cx-t">Conectar ${nome}</h2><p class="cx-s">${sub}.</p>
    <ul class="card cx-faz">${itens.map((t) => `<li><i>${I.check}</i>${t}</li>`).join('')}</ul>
    <p class="cx-nota">Essa conexão ainda não está disponível e nada é conectado agora. Peça e você é avisado primeiro.</p>
    <button class="cx-cta${on ? ' on' : ''}" data-cx="quero" data-id="${k}" aria-pressed="${on}">${on ? 'Você será avisado' : 'Quero quando chegar'}</button>
    <button class="cx-link" data-cx="ir">Escolher outro app</button>`;
}
function basTelaConexoes() {
  const sel = S.cxSel || '';
  const tiles = CX_APPS.map(([k, , ic], i) => `<i class="cx-tl t${i}${k === sel ? ' on' : ''}" data-id="${k}" style="--d:${i * 70}ms">${cxLogo(k, ic)}</i>`).join('');
  return basDet('', `<div class="cx">
    <div class="cx-hero${sel ? ' sel' : ''}" aria-hidden="true"><span class="cx-aura"></span>${tiles}<span class="cx-elo"><i></i><i></i><i></i></span><i class="cx-tl cif"><img src="assets/img/icon-512.png" alt="" draggable="false"><span class="cx-bri"></span></i></div>
    <div class="cx-pe">${cxPe(sel)}</div></div>`);
}
BAS_TELAS.conexoes = basTelaConexoes; BAS_SEM_OLHO.push('conexoes');

function cxIr(id) {
  S.cxSel = id || ''; const h = document.querySelector('.cx-hero'), pe = document.querySelector('.cx-pe'); if (!h || !pe) return render();
  h.classList.toggle('sel', !!id); h.querySelectorAll('.cx-tl[data-id]').forEach((t) => t.classList.toggle('on', t.dataset.id === id));
  pe.classList.remove('entra'); void pe.offsetWidth; pe.innerHTML = cxPe(id); pe.classList.add('entra');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (typeof basSom === 'function') basSom('toque');
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-act="bas-abrir"][data-t="conexoes"]')) S.cxSel = ''; // abrir de novo começa da escolha
  const b = e.target.closest('[data-cx]'); if (!b) return; const a = b.dataset.cx;
  if (a === 'ir') cxIr(b.dataset.id);
  else if (a === 'quero') {
    const id = b.dataset.id, q = cxQuero(), on = !q[id]; if (on) q[id] = true; else delete q[id]; touch('profile');
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Você será avisado' : 'Quero quando chegar';
    if (on && typeof basRetorno === 'function') basRetorno('ok');
    toast(on ? `Anotado. Avisamos quando ${cxApp(id)[1]} chegar.` : 'Pedido retirado.');
  }
}, true);
