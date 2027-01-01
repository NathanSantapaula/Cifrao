/* Segurar para confirmar (31/12/2026, fiel ao vídeo que o Nathan mandou): apagar alguma coisa ou sair da conta abre uma caixinha,
   e só vale segurando o botão até a luz encher. Soltou antes, a luz volta e nada acontece.
   segurar({ ic, t, sub, seg, fim, fn })  a caixinha inteira
   sgrBt(seg, fim) + sgrLiga(botao, fn, op)  só o botão, para quem já tem a própria folha (sair, recomeçar do zero, família)
   Leitor de tela e controle por voz mandam um clique sem o dedo: aí o botão enche sozinho. */
'use strict';
const SGR_MS = 1900; // o tempo do vídeo
const sgrBt = (seg, fim, attrs) => `<button type="button" class="sgr-b" data-glass-skip aria-label="${esc(seg)}"${attrs || ''}><span class="sgr-v" aria-hidden="true"><i class="sgr-g"></i><i class="sgr-l"></i><i class="sgr-r"></i><i class="sgr-w"></i></span><span class="sgr-p" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
  <span class="sgr-t" aria-hidden="true"><b>${esc(seg)}</b><b>Continue segurando…</b><b>${icn('check')}<span>${esc(fim)}</span></b></span></button>`;
function sgrLiga(b, fn, op) {
  const o = op || {}, q = (s) => b.querySelector(s), som = (n, x) => { if (typeof basSom === 'function') basSom(n, 0, x); }, vib = (n) => { if (window.basHaptico2) basHaptico2(n); };
  const anda = [q('.sgr-l'), q('.sgr-p')].map((el) => { const a = el.animate([{ transform: 'translateX(-103%)', opacity: 0 }, { opacity: 1, offset: .07 }, { transform: 'none', opacity: 1 }], { duration: SGR_MS, fill: 'both' }); a.pause(); return a; }), A = anda[0];
  let on = false, feito = false, passo = 0, dedo = false, em = 0;
  const vai = (v) => anda.forEach((a) => { a.playbackRate = v; a.play(); });
  const olha = () => { if (!on || !b.isConnected) return; const p = (+A.currentTime || 0) / SGR_MS, k = Math.floor(p * 9); b.classList.toggle('sgr-esc', p > .62);
    if (k > passo) { som('dente', { h: p }); vib('leve'); } passo = k; requestAnimationFrame(olha); };
  const comeca = (v) => { if (on || feito || b.disabled) return; on = true; em = performance.now(); passo = 0; b.classList.add('sgr-on'); vib('leve'); if (o.ao) o.ao(true); vai(v || 1); requestAnimationFrame(olha); };
  const solta = () => { if (!on || feito) return; on = false; b.classList.remove('sgr-on', 'sgr-esc'); if (o.ao) o.ao(false); const t = +A.currentTime || 0; vai(-Math.max(.4, t / (140 + 200 * t / SGR_MS)));
    if (performance.now() - em < 260) q('.sgr-t').animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); }; // tocou em vez de segurar
  A.onfinish = () => { if (!on || feito || A.playbackRate < 0) return; feito = true; on = false; b.classList.add('sgr-ok'); b.classList.remove('sgr-on'); vib('sucesso'); setTimeout(fn, 800); };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; dedo = true; try { b.setPointerCapture(e.pointerId); } catch (x) { /* ponteiro já solto */ } comeca(); });
  b.addEventListener('pointermove', (e) => { if (!on) return; const r = b.getBoundingClientRect(), f = 48; if (e.clientX < r.left - f || e.clientX > r.right + f || e.clientY < r.top - f || e.clientY > r.bottom + f) solta(); });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach((n) => b.addEventListener(n, solta));
  b.addEventListener('contextmenu', (e) => e.preventDefault()); // segurar no Android abre o menu da página
  const tecla = (e) => e.key === ' ' || e.key === 'Enter';
  b.addEventListener('keydown', (e) => { if (tecla(e)) { e.preventDefault(); if (!e.repeat) comeca(); } }); b.addEventListener('keyup', (e) => { if (tecla(e)) { e.preventDefault(); solta(); } });
  b.addEventListener('click', (e) => { e.stopPropagation(); if (!dedo) comeca(4); dedo = false; });
}
function segurar(o) {
  document.querySelector('.sgr')?.remove(); const d = document.createElement('dialog'); d.className = d.id = 'sgr'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-labelledby', 'sgr-t'); d.setAttribute('aria-describedby', 'sgr-d');
  d.innerHTML = `<div class="sgr-f" tabindex="-1" autofocus><i class="sgr-alca" aria-hidden="true"></i><span class="sgr-ic" aria-hidden="true">${o.ic || icn('lixo')}</span><h2 id="sgr-t">${esc(o.t)}</h2><p id="sgr-d">${esc(o.sub || 'Não dá para desfazer.')}</p>${sgrBt(o.seg || 'Segure para apagar', o.fim || 'Apagado')}<button type="button" class="sgr-n" data-glass-skip>Cancelar</button></div>`;
  document.body.append(d); d.showModal(); if (typeof basSom === 'function') basSom('abre'); requestAnimationFrame(() => d.classList.add('on'));
  const f = d.querySelector('.sgr-f'); let foi = false;
  const fecha = (dep) => { if (foi) return; foi = true; removeEventListener('popstate', volta); f.style.transform = ''; d.classList.remove('on'); setTimeout(() => { d.close(); d.remove(); if (dep) dep(); }, 320); }, volta = () => fecha();
  addEventListener('popstate', volta); d.addEventListener('cancel', (e) => { e.preventDefault(); fecha(); });
  sgrLiga(d.querySelector('.sgr-b'), () => fecha(o.fn));
  d.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === d || e.target.closest('.sgr-n')) fecha(); });
  // puxar a caixinha para baixo também cancela
  let y0 = null, dy = 0; f.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || foi) return; y0 = e.clientY; dy = 0; f.setPointerCapture(e.pointerId); f.style.transition = 'none'; });
  f.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = e.clientY - y0; f.style.transform = `translateY(${dy > 0 ? dy : dy * .12}px)`; });
  const larga = () => { if (y0 == null) return; y0 = null; f.style.transition = ''; if (dy > 80) fecha(); else f.style.transform = ''; }; f.addEventListener('pointerup', larga); f.addEventListener('pointercancel', larga);
}
