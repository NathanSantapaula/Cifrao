/* O que chega sozinho no App (celular), com a mesma onda de quando um gasto é anotado (basOnda.passa, onda.js):
   - chegaAviso: aviso no alto da tela, com uma onda curta na cor do assunto; tocar leva até ele. chegaSync mostra os avisos do cliente pouco depois de entrar.
   - chegaNova: novidade do app, num cartão no meio, com a onda inteira na cor do tema. Novidade nova: uma linha em CHEGA_NOVAS.
   Sem WebGL2 ou com "reduzir movimento", o que chega só aparece. */
const chegaCalmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const chegaPonto = (el, d) => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return { left: x - d / 2, top: y - d / 2, width: d, height: d }; }; // o círculo de onde a onda sai

/* ---------- aviso no alto ---------- */
// n: { titulo, texto, grupo, nivel, ir } ; ir() é o toque. Um por vez: o novo toma o lugar do anterior.
function chegaAviso(n) {
  document.querySelectorAll('.chega').forEach((x) => x.remove());
  const k = n.nivel === 'critico' ? 'critico' : BAS_AV3_COR[n.grupo] ? n.grupo : 'lembrete'; const cor = BAS_AV3_COR[k];
  const el = document.createElement('div'); el.className = 'chega'; el.style.setProperty('--ti', cor[1]); el.style.setProperty('--ti-cl', cor[0]); el.setAttribute('role', 'status');
  el.innerHTML = `<button type="button" class="chega-c"><span class="bas-av3-ic" style="--c1:${cor[0]};--c2:${cor[1]}" aria-hidden="true"><svg viewBox="0 0 24 24">${BAS_AV3_IC[k]}</svg></span>
    <span class="chega-tx"><span><b>${esc(n.titulo || '')}</b><small>agora</small></span><span>${esc(n.texto || '')}</span></span></button>`;
  const b = el.firstElementChild; document.body.appendChild(el);
  let t = 0, y0 = 0, x0 = 0, preso = false, moveu = false, fora = false;
  const sai = () => { if (fora) return; fora = true; clearTimeout(t); removeEventListener('keydown', tecla); el.classList.add('sai'); setTimeout(() => el.remove(), 220); };
  const conta = () => { clearTimeout(t); t = setTimeout(sai, 7000); };
  const tecla = (e) => { if (e.key === 'Escape') sai(); }; addEventListener('keydown', tecla);
  b.addEventListener('click', () => { if (moveu || fora) return; sai(); basSom('toque'); n.ir(); });
  // arrastar para cima (ou para o lado) dispensa; enquanto o dedo está nele, não some
  b.addEventListener('pointerdown', (e) => { preso = true; moveu = false; x0 = e.clientX; y0 = e.clientY; clearTimeout(t); try { b.setPointerCapture(e.pointerId); } catch (er) { /* segue sem prender */ } });
  b.addEventListener('pointermove', (e) => { if (!preso) return; const dx = e.clientX - x0, dy = e.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 8) moveu = true; if (moveu) b.style.translate = `${dx}px ${dy > 0 ? dy / 4 : dy}px`; });
  const solta = (e) => { if (!preso) return; preso = false; if (moveu && (e.clientY - y0 < -28 || Math.abs(e.clientX - x0) > 90)) return sai(); b.style.translate = ''; conta(); };
  b.addEventListener('pointerup', solta); b.addEventListener('pointercancel', solta); b.addEventListener('focus', () => clearTimeout(t)); b.addEventListener('blur', conta);
  basOnda.passa(chegaPonto(el, 44), el, '.chega, .toast', () => { if (fora) return; el.classList.add('on'); basRetorno('toque'); conta(); }, { amplitude: 22, lensWidth: 90, blur: 9, strength: 0.8, particleCount: 45 });
}

/* ---------- novidade do app ---------- */
// em: dia em que saiu (conta criada depois não vê); ir (opcional): o que o botão abre. A mais recente fica em cima; cada cliente vê só ela, uma vez.
const CHEGA_NOVAS = [
  { id: 'avisos-topo', em: '2026-12-21', titulo: 'Avisos que chegam até você', texto: 'Quando algo pedir a sua atenção, o aviso aparece no alto da tela. Toque nele para abrir ou arraste para cima para dispensar.', botao: 'Ver meus avisos', ir: () => basAbrir('avisos-tela') },
];
function chegaNova(n) {
  document.querySelectorAll('.chega-n').forEach((x) => x.remove()); const antes = document.activeElement;
  const el = document.createElement('div'); el.className = 'chega-n'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', n.titulo);
  el.innerHTML = `<div class="chega-n-c" tabindex="-1"><button type="button" class="chega-n-x" aria-label="Fechar">${I.x}</button><span class="chega-n-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M11 3.5l1.7 4.8 4.8 1.7-4.8 1.7L11 16.5l-1.7-4.8L4.5 10l4.8-1.7zM18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z"/></svg></span>
    <em>Novidade</em><b>${esc(n.titulo)}</b><p>${esc(n.texto)}</p><button type="button" class="chega-n-b">${esc(n.botao || 'Entendi')}</button></div>`;
  document.body.appendChild(el); let fora = false;
  const sai = (ir) => { if (fora) return; fora = true; removeEventListener('keydown', tecla); el.classList.add('sai'); setTimeout(() => { el.remove(); if (ir) ir(); else if (antes && antes.isConnected) antes.focus({ preventScroll: true }); }, 240); };
  const tecla = (e) => { if (e.key === 'Escape') sai(); else if (e.key === 'Tab') { const bs = [...el.querySelectorAll('button')]; e.preventDefault(); bs[(bs.indexOf(document.activeElement) + 1) % bs.length].focus(); } }; addEventListener('keydown', tecla);
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('.chega-n-x')) sai(); else if (e.target.closest('.chega-n-b')) { basSom('toque'); sai(n.ir); } });
  basOnda.passa(chegaPonto(el, 72), el, '.chega-n, .toast', (onda) => { if (fora) return; el.classList.toggle('espera', onda); el.classList.add('on'); basRetorno('ok'); el.querySelector('.chega-n-c').focus({ preventScroll: true }); });
}

/* ---------- quando chega ---------- */
// O aviso espera a tela ficar calma: App aberto numa aba, sem tela empilhada, folha, globo, tour ou trava por cima.
function chegaLivre() {
  if (S.screen !== 'app' || !S.profile || !modoBasico() || document.hidden || (S.basPilha || []).length || S.wgEdit || document.querySelector('.chega, .chega-n, .bas-onda, dialog[open], .toast.on')) return false;
  const p = document.elementFromPoint(innerWidth / 2, innerHeight * 0.4), q = document.elementFromPoint(innerWidth / 2, 40); return !!(p && q && p.closest('#app') && q.closest('#app'));
}
// cada aviso não lido aparece no alto uma vez por dia neste aparelho
const chegaVistos = () => { try { const v = JSON.parse(localStorage.getItem('fp:chega') || '{}'); return v.dia === hojeISO() ? v.ids : []; } catch (e) { return []; } };
let chegaT = 0, chegaEntrou = null; // chegaEntrou: avisos que já existiam ao entrar (destes, só um aparece por vez que o app é aberto)
function chegaSync() { if (!chegaT && S.screen === 'app' && modoBasico()) { if (!chegaEntrou) basOnda.aquece(true); chegaT = setTimeout(chegaVez, chegaEntrou ? 1500 : 2800); } }
function chegaVez() {
  chegaT = 0; if (S.screen !== 'app' || !modoBasico()) return;
  if (!chegaLivre()) { chegaT = setTimeout(chegaVez, 1500); return; }
  const nova = CHEGA_NOVAS[0]; const p = S.profile;
  if (nova && p.novaVista !== nova.id) { p.novaVista = nova.id; touch('profile'); if (String(p.criadoEm || '').slice(0, 10) < nova.em) { chegaNova(nova); chegaSync(); return; } }
  const vistos = chegaVistos(); const L = notifLista().filter((n) => !n.lida && !vistos.includes(n.id));
  const n = chegaEntrou ? L.find((x) => !chegaEntrou.has(x.id)) : L[0]; if (!chegaEntrou) chegaEntrou = new Set(L.map((x) => x.id)); if (!n) return;
  chegaEntrou.add(n.id); try { localStorage.setItem('fp:chega', JSON.stringify({ dia: hojeISO(), ids: vistos.concat(n.id) })); } catch (e) { /* sem armazenamento: pode repetir */ }
  chegaAviso(Object.assign({}, n, { ir: () => chegaIr(n.id) }));
}
// o toque leva à tela de avisos, com este em destaque
function chegaIr(id) {
  if (!basPilha().some((t) => t.t === 'avisos-tela')) basAbrir('avisos-tela');
  setTimeout(() => { const li = document.querySelector(`.bas-av3-sw[data-id="${CSS.escape(id)}"]`); if (!li) return; li.scrollIntoView({ block: 'center', behavior: chegaCalmo() ? 'auto' : 'smooth' }); li.classList.add('veio'); setTimeout(() => li.classList.remove('veio'), 2200); }, 520);
}
addEventListener('load', chegaSync); // o primeiro desenho do App pode ter saído antes de este arquivo carregar
