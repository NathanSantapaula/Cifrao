/* Excluir a conta: uma folha só, aberta na oferta (botão da pessoa) e no painel do computador. No Perfil do App quem abre é basExcluirConta (app.js), com as caixinhas e a mesma palavra.
   1º passo: o que some, com os números dela, e o plano mais barato. 2º passo (vermelho): só apaga quem digita a palavra; a errada treme e avisa.
   A exclusão continua possível e honesta (LGPD, art. 18, e regra 5.1.1 da Apple): é atrito, nunca bloqueio nem erro de mentira. Conta marcada fica 30 dias guardada (basMarcaExclusao, app.js).
   CSS: .exc em oferta.css, sobre a folha .ofr-ul. */
'use strict';
const excPalavra = () => ({ en: 'DELETE', es: 'ELIMINAR', fr: 'SUPPRIMER', de: 'ENTFERNEN', it: 'ELIMINA' })[(document.documentElement.lang || '').slice(0, 2)] || 'EXCLUIR';
// o que ela perde: [ícone de OFR_IC, frase]. Os valores são os do plano dela; com o olho fechado, sem valores
function excPerde() {
  const p = S.profile, st = (S.plan && S.plan.settings) || {}, d = new Date(), L = [], ap = +st.metaAporte || 0;
  const g = (p.objetivos || [])[0], q = ONB_QUERO[(p.focos || [])[0]] || ONB_QUERO[g && { imovel: 'casa', viagem: 'viagem', independencia: 'livre', filhos: 'familia' }[g.tipo]] || ONB_QUERO.calma;
  if (ap && !S.privado) { const P = E.planoInicial({ renda: p.rendaMensal, aporte: ap, patrimonio: p.patrimonioInicial, retorno: ONB_RET, hoje: { ano: d.getFullYear(), mes: d.getMonth() } }), R = P.reserva;
    L.push(['cofre', `*${onbMil(P.dez)}* ${q[3]}`]); if (R && R.meses) L.push(['predio', `A reserva pronta em *${E.MES[R.mes]} ${R.ano}*`]); }
  const n = Object.values(S.plans || {}).reduce((s, x) => s + ((x && x.lancamentos) || []).length, 0); L.push(n > 9 ? ['sobe', `*${nf0(n)}* gastos já anotados`] : ap && !S.privado ? ['sobe', `*${onbR(ap)} por mês* guardados para você`] : ['sobe', '*Seu plano* e tudo o que você anotou']);
  return { L, conta: L[0][0] === 'cofre' };
}
function excluirFolha() {
  if (document.querySelector('.exc') || !S.profile) return; const n = obPn({ nome: S.profile.apelido || S.profile.nome || '' }), P = excPerde(), pal = excPalavra(), R$ = brlP(precoPlano('organizacao')).replace(/\u00a0/g, ' '), plano = planoAtual(), oferece = plano !== 'organizacao' && !S.isAdmin;
  const h = document.createElement('div'), forte = (t) => esc(trd(t)).replace(/\*(.+?)\*/g, '<b>$1</b>'); h.className = 'ofr exc-h'; h.dataset.glassSkip = '';
  h.innerHTML = `<div class="ofr-ul exc" role="alertdialog" aria-modal="true" aria-labelledby="exc-t"><i class="veu"></i><i class="sir" aria-hidden="true"></i><section><span class="eu" aria-hidden="true">${bvCif('cifrao', '#FFFFFF')}</span><i class="alca" aria-hidden="true"></i><h2 id="exc-t" tabindex="-1">${n ? `${esc(n)}, isso` : 'Isso'} seria<br>um erro</h2>
    <div class="exc-1"><p class="exc-p">Some junto com a conta:</p><ul class="exc-l">${P.L.map(([k, t], i) => `<li style="--i:${i}">${ofrIc(k)}<span>${forte(t)}</span></li>`).join('')}</ul>
      ${oferece ? `<button type="button" class="ofr-ok" data-e="fica"><span>Continuar por ${R$}</span>${icn('seta_d')}</button><p class="ofr-n">Por mês, no ${esc(nomePlano('organizacao'))}. Cancele quando quiser.</p>` : '<button type="button" class="ofr-ok" data-e="x"><span>Ficar com a minha conta</span></button>'}
      <button type="button" class="nao" data-e="segue">Excluir mesmo assim</button>${P.conta ? `<p class="exc-s">${onbSim()}</p>` : ''}</div>
    <form class="exc-2" hidden novalidate><p class="exc-p">Você sai agora. Em 30 dias, tudo é apagado para sempre.</p><label><span>Digite <b translate="no">${pal}</b> para confirmar</span><input name="w" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="12" enterkeyhint="done" translate="no"></label><p class="exc-er" role="alert"></p>
      <button type="button" class="ofr-ok" data-e="x"><span>Ficar com a minha conta</span></button><button class="nao" type="submit">Excluir a minha conta</button></form></section></div>`;
  document.body.append(h); const u = h.firstElementChild, s = u.querySelector('section'), v = u.querySelector('.veu'), cif = u.querySelector('.cifrao'), f = u.querySelector('form'), er = u.querySelector('.exc-er'), vv = window.visualViewport, volta = document.activeElement; let y0 = null, dy = 0, foi = 0;
  const triste = (x) => { try { Cifrao.tristeza(cif, x); } catch (e) { /* sem mascote */ } }, ex = (k) => { try { Cifrao.expressao(cif, k); } catch (e) { /* sem mascote */ } };
  onbSom('serio'); onbVibra(10); setTimeout(() => triste(.4), 700); if (!onbCalmo()) { v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 }); s.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 720, easing: ONB_CURVA }); } u.querySelector('h2').focus({ preventScroll: true });
  const teclado = () => { s.style.bottom = matchMedia('(min-width: 900px)').matches ? '' : `${Math.max(0, innerHeight - vv.height - vv.offsetTop)}px`; }; if (vv) { vv.addEventListener('resize', teclado); vv.addEventListener('scroll', teclado); }
  const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); fecha(); } }; addEventListener('keydown', tecla, true);
  const some = () => { removeEventListener('keydown', tecla, true); if (vv) { vv.removeEventListener('resize', teclado); vv.removeEventListener('scroll', teclado); } h.remove(); };
  const fecha = (depois) => { if (foi) return; foi = 1; document.activeElement?.blur(); triste(0); ex('comemorando'); onbSom('ok'); const fim = () => { some(); if (depois) depois(); else if (volta && volta.isConnected) volta.focus({ preventScroll: true }); }; if (onbCalmo()) return fim();
    setTimeout(() => { v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); s.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(115%)' }], { duration: 340, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' }).onfinish = fim; }, depois ? 0 : 420); };
  // "excluir mesmo assim": o que ela perde se apaga, um por um, e a folha fica vermelha
  const segue = async () => {
    if (u.dataset.passo || foi) return; u.dataset.passo = 1; const li = [...u.querySelectorAll('.exc-l li')]; ex('susto'); if (!onbCalmo()) for (const x of li) { x.classList.add('foi'); onbSom('apaga'); onbVibra(12); await new Promise((r) => setTimeout(r, 260)); } if (foi) return;
    const a = s.offsetHeight; u.classList.add('alerta'); u.querySelector('h2').innerHTML = 'Vai apagar<br>tudo?'; u.querySelector('.exc-1').hidden = true; f.hidden = false; onbSom('serio'); onbVibra([20, 60, 30]); triste(.6); const b = s.offsetHeight; if (!onbCalmo()) { s.animate([{ transform: `translateY(${b - a}px)` }, { transform: 'none' }], { duration: 460, easing: ONB_CURVA }); onbNega(u.querySelector('h2')); } u.querySelector('h2').focus({ preventScroll: true });
  };
  f.elements.w.addEventListener('input', () => { const t = f.elements.w.value.trim().toUpperCase(); er.textContent = ''; f.classList.toggle('certo', t === pal); triste(pal.startsWith(t) ? .6 + .4 * t.length / pal.length : .6); }); // a cada letra certa, ele fica mais perto de chorar
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); if (foi) return; const t = f.elements.w.value.trim().toUpperCase(); if (t !== pal) { er.textContent = t ? 'Não é essa a palavra. Sua conta continua aqui.' : 'Digite a palavra para excluir.'; onbSom('erro'); onbVibra(20); ex('confuso'); if (!onbCalmo()) onbNega(f.querySelector('label')); f.elements.w.focus({ preventScroll: true }); return; }
    foi = 1; document.activeElement?.blur(); f.classList.add('indo'); try { await basMarcaExclusao(); ofrFecha(); } catch (x) { foi = 0; f.classList.remove('indo'); er.textContent = 'Não foi possível excluir agora. Tente de novo.'; return; } some();
  });
  u.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === v) return fecha(); const k = (e.target.closest('[data-e]') || { dataset: {} }).dataset.e; if (k === 'x') fecha(); else if (k === 'segue') segue(); else if (k === 'fica') fecha(() => { S.checkoutAnual = false; ofrFecha(); if (plano === 'gratis') iniciarCheckout('organizacao'); else ofrAbrir('organizacao'); }); });
  s.addEventListener('pointerdown', (e) => { if (!e.target.closest('button, input, label')) { y0 = e.clientY; s.setPointerCapture(e.pointerId); } }); s.addEventListener('pointermove', (e) => { if (y0 != null) { dy = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${dy}px)`; } });
  const solta = () => { if (y0 == null) return; y0 = null; if (dy > 110) return fecha(); s.style.transform = ''; dy = 0; }; s.addEventListener('pointerup', solta); s.addEventListener('pointercancel', solta);
}
