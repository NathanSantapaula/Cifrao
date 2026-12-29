/* Ajuda: a página única do "?" (escolha do Nathan entre dois esboços, 26/12/2026). Uma pergunta no alto; embaixo, os guias por assunto.
   O momento mais importante é quando a pessoa digita: os guias achados, com a palavra dela em destaque, e a dúvida pronta para levar ao Cifrão ou ao Nathan.
   "Me mostre" roda o guia na tela (BAS_GUIAS, tour.js); "Abrir" leva direto à tela certa. A busca é local. Prefixo aju; o que está escrito mora na própria tela da pilha (t.q). */
'use strict';

// [assunto, itens]. Item: g = guia, ou a = atributos do botão; n = nome; v = [começo de palavra, nome que combina com ela]; k = outras palavras; r = recurso do plano; l = vale sem plano
const ajuItens = () => [
  ['Dinheiro', [
    { g: 'gasto', n: 'Registrar um gasto', v: [['parcel', 'Registrar um gasto parcelado'], ['fix', 'Registrar uma conta fixa']], k: 'boleto conta pagar' },
    { g: 'editar', n: 'Corrigir ou apagar um gasto', v: [['parcel', 'Corrigir ou apagar uma parcela'], ['repet', 'Apagar um gasto repetido'], ['duplic', 'Apagar um gasto duplicado']] },
    { g: 'entrada', n: 'Registrar o salário', v: [['entrad', 'Registrar uma entrada'], ['rend', 'Registrar uma renda'], ['freel', 'Registrar um freela']], k: 'dinheiro vale alimentacao refeicao beneficio' },
    { g: 'limite', n: 'Definir um limite', v: [['orcament', 'Definir o meu orçamento'], ['categor', 'Definir um limite por categoria']] },
    { g: 'importar', n: 'Importar o extrato', v: [['fatur', 'Importar a fatura'], ['planilh', 'Importar uma planilha']], k: 'pdf excel arquivo fatura' },
    { g: 'ondefoi', n: 'Ver para onde foi o dinheiro', v: [['categor', 'Ver os gastos por categoria']] },
    { g: 'cartao', n: 'Mudar o visual do cartão', k: 'cartoes credito banco' },
    { a: basIr('pf-conexoes'), n: 'Conectar o meu banco', k: 'open finance automatico sozinho nubank itau bradesco inter santander sincronizar conta conexao apple pay' }]],
  ['Investir', [
    { g: 'investimento', n: 'Registrar um investimento', v: [['aport', 'Registrar um aporte'], ['resgat', 'Registrar um resgate'], ['aca', 'Registrar uma ação'], ['aco', 'Registrar ações']], k: 'comprei vendi fundo fii renda' },
    { g: 'carteira', n: 'Ver a carteira e os proventos', v: [['dividend', 'Ver os dividendos']] },
    { g: 'sonho', n: 'Criar um sonho', v: [['objetiv', 'Criar um objetivo'], ['met', 'Criar uma meta']] },
    { g: 'sequencia', n: 'Entender a sequência e as medalhas' },
    { g: 'globo', n: 'Entender o globo' }]],
  ['O app', [
    { g: 'periodo', n: 'Ver outro mês', v: [['period', 'Ver outro período'], ['ano', 'Ver outro ano']] },
    { g: 'olho', n: 'Esconder os valores' },
    { g: 'organizar', n: 'Organizar o Início', v: [['widget', 'Mudar os widgets do Início']] },
    { g: 'cor', n: 'Mudar a cor e o tema', v: [['escur', 'Ligar o modo escuro'], ['clar', 'Ligar o modo claro'], ['chape', 'Vestir o Cifrão']], k: 'letra tamanho texto fonte icone barra' },
    { g: 'saude', n: 'Entender a saúde financeira' },
    { g: 'assistente', n: 'Saber o que o assistente faz' },
    { a: basIr('config-not'), n: 'Ligar os avisos', l: 1, v: [['som', 'Ligar ou desligar os sons'], ['notific', 'Ligar as notificações']], k: 'lembrete sons vibracao' },
    { a: basIr('config-id'), n: 'Mudar o país ou o idioma', l: 1, k: 'pais onde moro lingua ingles espanhol traduzir' }]],
  ['Sua conta', [
    { a: basIr('pf-trava'), n: 'Proteger o app com senha', l: 1, v: [['face', 'Proteger o app com o Face ID'], ['digital', 'Proteger o app com a digital']], k: 'bloqueio bloquear seguranca codigo trava' },
    { a: basIr('pf-plano'), n: 'Ver ou trocar o plano', l: 1, v: [['cancel', 'Cancelar a assinatura'], ['assinatur', 'Ver a minha assinatura']], k: 'preco mensalidade cobranca pagamento teste gratis' },
    { g: 'dados', n: 'Baixar ou apagar os meus dados', l: 1, v: [['cont', 'Excluir a minha conta'], ['backup', 'Fazer um backup'], ['baix', 'Baixar os meus dados'], ['apag', 'Apagar os meus dados'], ['exclu', 'Excluir os meus dados']], k: 'copia sair' },
    { a: basIr('familia'), n: 'Planejar com a família', l: 1, k: 'esposa marido filho casal juntar contas dividir convite' },
    { a: basIr('pf-feedback'), n: 'Enviar feedback', l: 1, v: [['suges', 'Enviar uma sugestão'], ['problem', 'Contar um problema'], ['err', 'Contar um erro'], ['trav', 'Contar um problema']], k: 'bug travou travando fechou sozinho reclamar elogio ideia' }]]
].map(([t, L]) => [t, L.filter((x) => (x.l || !semPlano()) && (!x.g || basGuias().some((g) => g.id === x.g)))]).filter((x) => x[1].length);

const AJU_FORA = /^(como|para|pra|onde|quero|queria|meu|minha|meus|minhas|uma|uns|umas|que|com|dos|das|nao|consigo|esta|isso|fazer|faco|posso|sao|app|cifrao|qual|quando|porque|por|ver|the|ter|tem|sobre|numa|num|sem|mais)$/;
const ajuPal = (q) => basSemAcento(q).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !AJU_FORA.test(w));
// "registrei" acha "registrar", "limites" acha "limite": começo igual, ou as 5 primeiras letras
const ajuBate = (w, k) => k.length > 2 && (k.startsWith(w) || (k.length > 3 && w.startsWith(k)) || (w.length > 5 && k.length > 5 && w.slice(0, 5) === k.slice(0, 5)));
function ajuAcha(q) {
  const ws = ajuPal(q); if (!ws.length) return [];
  const L = ajuItens().flatMap((x) => x[1]).map((x) => {
    const g = x.g && BAS_GUIAS.find((y) => y.id === x.g), v = (x.v || []).find(([p]) => ws.some((w) => w.startsWith(p))), n = v ? v[1] : x.n;
    const forte = ajuPal(`${x.n} ${n}`), leve = ajuPal(`${x.k || ''} ${g ? `${g.t} ${g.k.join(' ')}` : ''}`);
    return { x, n, p: ws.reduce((s, w) => s + (forte.some((k) => ajuBate(w, k)) ? 2 : leve.some((k) => ajuBate(w, k)) ? 1 : 0), 0) };
  }).filter((r) => r.p).sort((a, b) => b.p - a.p);
  return L.filter((r) => r.p > L[0].p / 2).slice(0, 4);
}
const ajuLinha = (x, n, ws) => `<li><button type="button" ${x.g ? `data-act="bas-guia" data-id="${x.g}"` : x.a}><span>${n.split(' ').map((t) => (ws && ws.some((w) => ajuBate(w, basSemAcento(t))) ? `<mark>${esc(t)}</mark>` : esc(t))).join(' ')}</span><small>${x.g ? 'Me mostre' : 'Abrir'}</small></button></li>`;

function ajuCorpo(t) {
  const q = (t.q || '').trim(), nome = esc(primeiroNome()), wa = waLink(' ');
  if (q) {
    const L = ajuAcha(q), ws = ajuPal(q);
    const b = (k, foto, tt, s) => `<button type="button" class="aju-l" data-aju="${k}" data-glass-skip><span class="f" aria-hidden="true">${foto}</span><span class="tx"><b>${tt}</b><em>${s}</em></span>${PF_CHEV}</button>`;
    return `${L.length ? `<ul class="aju-gs">${L.map((r) => ajuLinha(r.x, r.n, ws)).join('')}</ul>` : ''}
      <div class="aju-ls${L.length ? '' : ' nada'}"><p>${L.length ? 'Não é isso? Leve a sua dúvida pronta:' : 'Leve a sua dúvida pronta:'}</p>${semPlano() ? '' : b('cif', bvCif('balao', '#FFFFFF'), 'Perguntar ao Cifrão', 'Responde agora')}${wa ? b('na', ofrRosto(), `Mandar para o ${nome}`, 'No WhatsApp, com a sua dúvida') : ''}</div>`;
  }
  // no alto, quem ajuda (pedido do Nathan): perguntar, falar com ele, dar feedback ou contar um problema. O resto fica por assunto, embaixo
  const T = ajuItens(), i = Math.max(0, T.findIndex((x) => x[0] === t.tm)), at = (a, foto, n) => `<button type="button" ${a}><span aria-hidden="true">${foto}</span>${n}</button>`;
  return `<div class="aju-at" data-glass-skip>${semPlano() ? '' : at('data-aju="cif"', bvCif('balao', '#FFFFFF'), 'Perguntar ao Cifrão')}${wa ? at(`data-act="pf-url" data-v="${esc(waLink(baseMsg('Preciso de ajuda com o app.')))}"`, ofrRosto(), `Falar com o ${nome}`) : ''}${at(basIr('pf-feedback'), `<i>${PF_IC.feedback}</i>`, 'Enviar feedback')}${at('data-aju="pb"', `<i>${PF_IC.suporte}</i>`, 'Contar um problema')}</div>
    <h2 class="aju-h">Me mostre como</h2>${T.length > 1 ? `<div class="aju-tm" role="tablist" aria-label="Assunto">${T.map(([n], k) => `<button type="button" role="tab" aria-selected="${k === i}" data-aju-tm="${n}">${n}</button>`).join('')}</div>` : ''}
    <ul class="aju-gs">${T[i][1].map((x) => ajuLinha(x, x.n)).join('')}</ul>
    ${CFG.email ? `<section class="aju-nt" data-glass-skip><img src="assets/img/nathan-busto.webp" alt="" loading="lazy" decoding="async"><h2>Prefere escrever?</h2><p>Respondo no mesmo dia, quase sempre.</p><div><button type="button" class="w" data-act="pf-url" data-v="mailto:${esc(CFG.email)}">Mandar um e-mail</button></div></section>` : ''}`;}
function basTelaAjuda() {
  const t = basTopoPilha();
  return `<div class="bas-pg aju${t.q ? ' dig' : ''}"><div class="bas-gt-bg bas-pf-bg"><header class="bas-pf-h"><button type="button" class="bas-circ bas-pf-volta" data-act="bas-voltar" aria-label="Voltar">${I_VOLTA}</button></header>
      <div class="aju-ob"><h1>O que você quer resolver?</h1><span class="cifrao" data-sem-aviso></span></div>
      <label class="aju-q">${icn('lupa')}<input type="search" data-aju-q value="${esc(t.q || '')}" placeholder="Escreva a sua dúvida" aria-label="Escreva a sua dúvida" maxlength="200" enterkeyhint="search" autocomplete="off"><button type="button" data-aju="x" aria-label="Limpar"${t.q ? '' : ' hidden'}>${icn('x')}</button></label></div>
    <div class="bas-gt-folha pp" data-aju-b aria-live="polite">${ajuCorpo(t)}</div></div>`;
}
// digitar troca só a lista; o alto encolhe (o Cifrão espia por cima do campo) para sobrar tela com o teclado aberto
function ajuLigar() { // fim do render(), chamado por pfSync
  const r = document.querySelector('.aju'), i = r && r.querySelector('[data-aju-q]'); if (!i || i.dataset.lig) return; i.dataset.lig = '1'; const t = basTopoPilha(), vv = window.visualViewport;
  const tela = () => r.classList.toggle('dig', !!t.q || document.activeElement === i);
  i.addEventListener('input', () => { t.q = i.value; r.querySelector('[data-aju-b]').innerHTML = ajuCorpo(t); r.querySelector('[data-aju="x"]').hidden = !t.q; tela(); });
  i.addEventListener('focus', () => { tela(); scrollTo(0, 0); }); i.addEventListener('blur', () => { if (!t.q) setTimeout(tela, 120); });
  i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); i.blur(); } }); // guarda o teclado e mostra tudo
  // no iPhone o teclado cobre a página sem encolher: sobra o espaço dele no fim, para rolar até o último botão
  const tc = () => { if (!r.isConnected) return vv.removeEventListener('resize', tc); r.style.setProperty('--tc', `${Math.max(0, Math.round(innerHeight - vv.height))}px`); }; if (vv) vv.addEventListener('resize', tc);
}
document.addEventListener('click', (e) => {
  const r = e.target.closest('.aju'); if (!r) return; const b = e.target.closest('[data-aju], [data-aju-tm]'), t = basTopoPilha(); if (!b || !t) return;
  if (b.dataset.ajuTm) { t.tm = b.dataset.ajuTm; basSom('toque'); r.querySelector('[data-aju-b]').innerHTML = ajuCorpo(t); r.querySelector('[aria-selected="true"]').scrollIntoView({ block: 'nearest', inline: 'center' }); return; }
  const k = b.dataset.aju, q = (t.q || '').trim(), i = r.querySelector('[data-aju-q]');
  if (k === 'x') { i.value = ''; i.dispatchEvent(new Event('input')); i.focus(); return; }
  if (k === 'na') { pfAbrirUrl(waLink(baseMsg(`Tenho uma dúvida sobre o app: ${q}`))); return; }
  if (k === 'pb') { S.pfFb = { tipo: 'problema', nota: 0 }; basAbrir('pf-feedback'); return; }
  i.blur(); S.iaComecou = true; S.basIaAba = 'conversa'; basAbrir('ia'); if (q) iaModeloTrocar('advisor', q); // a conversa pede a permissão da IA, se faltar
});
Object.assign(BAS_TELAS, { duvidas: basTelaAjuda });
