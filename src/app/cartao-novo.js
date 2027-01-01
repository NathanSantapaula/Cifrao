/* Cartão novo (31/12/2026, fiel ao vídeo que o Nathan mandou): o cartão ainda é só vidro, em pé, e uma onda em "U" sobe por trás dele.
   Dentro do vidro a onda é mais clara e de borda mais viva; o logo, quase invisível, acende quando ela passa.
   No claro a onda é escura com a borda na cor do banco; no escuro é luz na cor do banco. Trocar de banco solta uma onda nova.
   O visual (material, cor, relevo) fica para depois de criado: "Personalizar" na folha "Seu cartão está pronto". */
'use strict';
const cnvLivres = () => INSTITUICOES.filter((x) => x[0] !== 'dinheiro' && !instMinhas().includes(x[0]));
const cnvCor = (c) => (ccrLum(c) < .1 ? '#AEB6C4' : c); // banco preto (XP, C6): a luz sai prata
const cnvFace = (i) => `<span class="cnv-n${i[5] ? '' : ' nome'}">${i[5] ? instIcone(i[0]) : `<b translate="no">${esc(i[1])}</b>`}</span><small class="cnv-e">Cartão novo</small><span class="cnv-q" translate="no">${esc(String(S.profile.nome || '').slice(0, 22))}</span><span class="cnv-m">${CC_BAND[basCcEstilo(i[0]).b] || ''}</span>`;
function basTelaCartaoNovo() {
  const L = cnvLivres(); if (!L.length) return basDet('Novo cartão', basCard(basVazio('Todos os bancos já estão nos seus cartões.')));
  if (!L.some((x) => x[0] === S.basCcNovo)) S.basCcNovo = L[0][0]; const i = instDe(S.basCcNovo);
  return `<div class="cnv" style="--cb:${cnvCor(i[2])}"><div class="cnv-o" aria-hidden="true"><i></i></div>
    <header class="cnv-h"><button type="button" class="bas-voltar" data-act="bas-voltar" aria-label="Voltar">${I_VOLTA}</button><b>Novo cartão</b></header>
    <div class="cnv-t"><h1 aria-live="polite" translate="no">${esc(i[1])}</h1><p>Veja num lugar só o que você gasta nele.</p></div>
    <div class="cnv-p" aria-hidden="true"><div class="cnv-c"><div class="cnv-o"><i></i></div><div class="cnv-f">${cnvFace(i)}</div></div></div>
    <div class="cnv-b" role="group" aria-label="Banco do cartão">${L.map((x) => `<button type="button" data-act="bas-ccn-banco" data-v="${esc(x[0])}" aria-pressed="${x[0] === i[0]}" aria-label="${esc(x[1])}">${instIcone(x[0])}</button>`).join('')}</div>
    <button type="button" class="cnv-ok" data-act="bas-ccn-ok" data-id="${esc(i[0])}">Adicionar cartão</button></div>`;
}
const cnvOndas = (w) => w.querySelectorAll('.cnv-o i');
// a onda de dentro do vidro é a mesma da tela, no mesmo lugar: só precisa saber onde o cartão está
function cnvLigar() {
  const w = document.querySelector('.cnv'); if (!w || w._lig) return; w._lig = true; const c = w.querySelector('.cnv-c');
  const mede = () => { if (!w.isConnected) return ob.disconnect(); let x = c.offsetLeft, y = c.offsetTop, p = c.offsetParent; while (p && p !== w) { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent; } w.style.setProperty('--ox', -x + 'px'); w.style.setProperty('--oy', -y + 'px'); w.style.setProperty('--tl', w.clientWidth + 'px'); w.style.setProperty('--ta', w.clientHeight + 'px'); };
  const ob = new ResizeObserver(mede); ob.observe(w);
  w.querySelector('.cnv-b [aria-pressed="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}
function cnvBanco(k) {
  const i = instDe(k), w = document.querySelector('.cnv'); if (!i || !w || S.basCcNovo === k) return; S.basCcNovo = k; basSom('cor'); basVibraSeguro(8);
  w.querySelectorAll('.cnv-b button').forEach((b) => { const on = b.dataset.v === k; b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); });
  w.querySelector('.cnv-ok').dataset.id = k; w.style.setProperty('--cb', cnvCor(i[2])); const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  [[w.querySelector('h1'), esc(i[1])], [w.querySelector('.cnv-f'), cnvFace(i)]].forEach(([el, html]) => { el.innerHTML = html; if (!calmo) el.animate([{ opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'none' }], { duration: 420, easing: 'ease-out' }); });
  if (calmo) return; w.querySelector('.cnv-c').animate([{ scale: '.95' }, { scale: '1' }], { duration: 620, easing: 'cubic-bezier(.25, 1.7, .4, 1)' });
  cnvOndas(w).forEach((e) => e.getAnimations().forEach((a) => { a.currentTime = 620; })); // solta a onda já na beirada de baixo
}
