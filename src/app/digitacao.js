/* Cifrão: digitação mais fácil nos formulários (máscara R$, Enter, teclado do iPhone, Salvar acima do teclado). Carrega por último. */
(() => {
  'use strict';
  // campo de reais: decimal dentro do app, sem "%" ao lado (os de % seguem livres)
  const ehRs = (el) => el && el.matches && el.matches('input[inputmode="decimal"]') && el.closest('.bas, .bas-form, .bas-gp, dialog') && !/%/.test(el.parentElement ? el.parentElement.textContent : '');

  // máscara fluida: 2500 -> 2.500, vírgula para centavos (até 2 casas); ponto digitado no fim vira vírgula
  const fmtRs = (v, data) => {
    let s = String(v);
    if (data === '.' && !s.includes(',') && s.endsWith('.')) s = s.slice(0, -1) + ',';
    const k = s.indexOf(',');
    let int = (k < 0 ? s : s.slice(0, k)).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    const dec = k < 0 ? null : s.slice(k + 1).replace(/\D/g, '').slice(0, 2);
    if (dec != null && !int) int = '0';
    return int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (dec != null ? ',' + dec : '');
  };
  document.addEventListener('input', (e) => {
    const el = e.target; if (!ehRs(el) || /[+\-=*/]/.test(el.value)) return;
    const pos = el.selectionStart == null ? el.value.length : el.selectionStart;
    const antes = el.value.slice(0, pos).replace(/[^\d,]/g, '').length + (e.data === '.' ? 1 : 0); // dígitos e vírgula antes do cursor (o ponto digitado vira vírgula)
    const novo = fmtRs(el.value, e.data); if (novo === el.value) return;
    el.value = novo;
    let i = 0, n = 0; while (i < novo.length && n < antes) { if (/[\d,]/.test(novo[i])) n++; i++; }
    try { el.setSelectionRange(i, i); } catch (er) { /* alguns tipos não aceitam */ }
  }, true);

  // valor grande do Gasto: a caixa cresce com o número, então o "R$" fica colado nele
  const larg = (el) => { el.style.width = Math.max(4, (el.value || el.placeholder || '').length) + 0.4 + 'ch'; };
  document.addEventListener('input', (e) => { if (e.target.matches && e.target.matches('.bas-gf-vin input')) larg(e.target); });
  const view = document.getElementById('view');
  if (view) new MutationObserver(() => { const el = view.querySelector('.bas-gf-vin input'); if (el && !el.style.width) larg(el); }).observe(view, { childList: true, subtree: true });

  // Enter: vai para o próximo campo vazio do formulário; sem nenhum, salva (submit normal)
  const texto = (x) => x.matches('input:not([type]), input[type="text"], input[type="search"], input[type="tel"], input[type="email"]') && !x.readOnly && !x.disabled && x.offsetParent !== null;
  const proximo = (el) => { const f = el.form; if (!f) return null; const l = [...f.elements].filter(texto); return l.slice(l.indexOf(el) + 1).find((x) => !x.value.trim()) || null; };
  document.addEventListener('focusin', (e) => { const el = e.target; if (el.form && el.form.dataset.form === 'bas' && texto(el) && !el.hasAttribute('enterkeyhint')) el.setAttribute('enterkeyhint', proximo(el) ? 'next' : 'done'); });
  document.addEventListener('keydown', (e) => {
    const el = e.target; if (e.key !== 'Enter' || e.isComposing || !el.form || el.form.dataset.form !== 'bas' || !texto(el)) return;
    const n = proximo(el); if (n) { e.preventDefault(); n.focus(); }
  });

  // iPhone: o teclado só abre com foco dentro do toque. Um campo provisório pega o foco no toque
  // e passa para o valor quando a tela nova aparece (o teclado numérico já sobe aberto).
  const COM_VALOR = ['gasto', 'entrada', 'aporte', 'meta', 'limite', 'provento', 'conta-f', 'ponto'];
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-act="bas-abrir"]');
    if (!b || !COM_VALOR.includes(b.dataset.t) || b.dataset.id || !matchMedia('(pointer: coarse)').matches) return;
    const px = document.createElement('input'); px.setAttribute('inputmode', 'decimal'); px.setAttribute('aria-hidden', 'true'); px.tabIndex = -1;
    px.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0';
    document.body.appendChild(px); px.focus({ preventScroll: true });
    const t0 = Date.now();
    const passa = () => {
      const alvo = document.querySelector('#view .bas-form [data-foco]');
      if (alvo && document.activeElement === px) { alvo.focus({ preventScroll: true }); px.remove(); return; }
      if (document.activeElement !== px || Date.now() - t0 > 1500) { px.remove(); return; }
      requestAnimationFrame(passa);
    };
    requestAnimationFrame(passa);
  }, true);

  // teclado aberto: --kb = altura que ele cobre; o Salvar (sticky) sobe junto
  const vv = window.visualViewport;
  if (vv) {
    const kb = () => { const h = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)); document.documentElement.style.setProperty('--kb', h + 'px'); document.documentElement.classList.toggle('kb-on', h > 80); };
    vv.addEventListener('resize', kb); vv.addEventListener('scroll', kb);
  }
})();

// arrastar para confirmar (gasto, entrada e investimento): o botão segue o dedo; antes do fim volta com mola,
// no fim vira um "ok", vibra e salva. Enter/Espaço e o toque do VoiceOver no botão também confirmam.
(() => {
  'use strict';
  const FIM = 0.82; let ar = null;
  const vib = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
  const max = (w) => { const b = w.querySelector('.bas-desl-b'); return Math.max(1, w.clientWidth - b.offsetWidth - 2 * b.offsetLeft); };
  const pos = (w, x) => { w.style.setProperty('--dmax', max(w) + 'px'); w.style.setProperty('--dx', x.toFixed(1) + 'px'); w.style.setProperty('--dp', Math.max(0, Math.min(1, x / max(w))).toFixed(3)); };
  const mola = (w, x) => { w.classList.add('mola'); pos(w, x); clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove('mola'), 560); };
  const volta = (w, erro) => { w.classList.remove('feito', 'puxa'); mola(w, 0); if (erro) { w.classList.remove('treme'); void w.offsetWidth; w.classList.add('treme'); vib(30); } };
  const confirma = (w) => {
    w.classList.add('feito'); mola(w, max(w)); vib(18); if (typeof basSom === 'function') basSom('toque');
    const f = w.closest('form'); const err = f && f.querySelector('.bas-err');
    setTimeout(() => { if (!f || !f.isConnected) return; if (err) err.hidden = true; f.requestSubmit();
      setTimeout(() => { if (w.isConnected && err && !err.hidden) volta(w, true); }, 60); }, 260);
  };
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('.bas-desl-b'); if (!b || e.button) return; const w = b.closest('.bas-desl'); if (w.classList.contains('feito')) return;
    e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (er) { /* segue sem captura */ }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); // fecha o teclado para ver o fim do trilho
    ar = { w, x0: e.clientX, m: max(w), id: e.pointerId, passou: false, mx: 0 }; w.classList.remove('mola', 'treme'); w.classList.add('puxa'); vib(6);
  });
  document.addEventListener('pointermove', (e) => {
    if (!ar || e.pointerId !== ar.id) return; let x = e.clientX - ar.x0; ar.mx = Math.max(ar.mx, Math.abs(x));
    x = Math.max(0, Math.min(ar.m, x)); // nunca passa das pontas
    pos(ar.w, x); const p = x / ar.m >= FIM; if (p !== ar.passou) { ar.passou = p; vib(p ? 12 : 4); }
  });
  const solta = (e) => {
    if (!ar || e.pointerId !== ar.id) return; const { w, passou, mx } = ar; ar = null; w.classList.remove('puxa');
    if (passou && e.type === 'pointerup') confirma(w);
    else if (mx < 6) { mola(w, 46); setTimeout(() => mola(w, 0), 200); } // só tocou: mostra o caminho
    else volta(w);
  };
  document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', solta);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.bas-desl-b'); if (b && e.detail === 0 && !b.closest('.feito')) confirma(b.closest('.bas-desl')); });
})();

// puxar para cima para salvar (gasto): a bola segue o dedo para cima e a luz sobe de baixo; passou do ponto,
// "Solte para salvar"; ao soltar a luz toma a tela, vibra e salva. Antes do ponto volta com mola. Enter/Espaço também salvam.
(() => {
  'use strict';
  const FIM = 0.62; let ar = null;
  const vib = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
  const max = () => Math.max(120, Math.min(340, window.innerHeight * 0.4));
  const pos = (w, y) => { const m = max(); w.style.setProperty('--py', y.toFixed(1) + 'px'); w.style.setProperty('--pp', Math.max(0, Math.min(1, y / m)).toFixed(3)); };
  const mola = (w, y) => { w.classList.add('mola'); pos(w, y); clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove('mola'), 600); };
  // reflexo: cada campo perto da luz ganha um aro aceso do lado de onde ela vem (camadas presas à tela, nada muda nos campos)
  const RIM = '.bas-gf-nome, .bas-gf-seg, .bas-gf-quando input, .bas-gf-sel, .bas-gf-parc, .bas-gf-imp, .bas-nota-bt, .bas-quem, .bas-lembra:not([hidden])';
  const rimsMonta = (w) => { const c = w.querySelector('.bas-pu-rims'); const f = w.closest('form'); if (!c || !f) return []; c.textContent = '';
    return [...f.querySelectorAll(RIM)].map((el) => { const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return null;
      const i = document.createElement('i'); i.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(el).borderRadius}`; i.innerHTML = '<b></b>'; c.appendChild(i); return { i, r }; }).filter(Boolean); };
  const rimsLuz = (w, rims, y) => { const b = w.querySelector('.bas-pu-b').getBoundingClientRect(); const by = b.top + b.height / 2, bx = b.left + b.width / 2; const k = Math.min(1, y / 60);
    rims.forEach(({ i, r }) => { const dy = by - r.bottom; const lu = (dy < -r.height ? 0.85 : Math.max(0, 1 - Math.max(0, dy) / 230)) * k;
      i.style.setProperty('--lu', lu.toFixed(3)); i.style.setProperty('--lx', ((bx - r.left) / r.width * 100).toFixed(1) + '%'); }); };
  const volta = (w, erro) => { w.classList.remove('feito', 'puxa', 'passou'); mola(w, 0); setTimeout(() => { if (!w.classList.contains('puxa')) { const c = w.querySelector('.bas-pu-rims'); if (c) c.textContent = ''; } }, 560); if (erro) { w.classList.remove('treme'); void w.offsetWidth; w.classList.add('treme'); vib(30); } };
  // erro: a luz fica vermelha, a frase curta aparece no lugar de "Arraste para cima" e tudo desce com mola (o .bas-err segue para o leitor de tela)
  const falha = (w, msg) => { const c = w.querySelector('.bas-pu-t .c'); if (c) c.textContent = (msg || 'Confira os dados.').replace(/,? como .*$/, '.').replace(/\.\.$/, '.');
    w.classList.remove('feito', 'passou'); w.classList.add('erro'); vib(30); setTimeout(() => vib(30), 120); if (typeof basSom === 'function') basSom('volta');
    clearTimeout(w._e); setTimeout(() => volta(w, true), 380); w._e = setTimeout(() => w.classList.remove('erro'), 2800); };
  const confirma = (w) => {
    w.classList.add('feito', 'passou'); mola(w, max()); vib(18); setTimeout(() => vib(10), 260); if (typeof basSom === 'function') basSom('ok');
    const f = w.closest('form'); const err = f && f.querySelector('.bas-err');
    setTimeout(() => { if (!f || !f.isConnected) return; if (err) err.hidden = true; f.requestSubmit();
      setTimeout(() => { if (w.isConnected && err && !err.hidden) falha(w, err.textContent); }, 60); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 120 : 720);
  };
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('.bas-pu-b'); if (!b || e.button) return; const w = b.closest('.bas-pu'); if (w.classList.contains('feito')) return;
    e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (er) { /* segue sem captura */ }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); // fecha o teclado
    clearTimeout(w._e); w.classList.remove('erro');
    ar = { w, y0: e.clientY, m: max(), id: e.pointerId, passou: false, my: 0, rims: rimsMonta(w) }; w.classList.remove('mola', 'treme'); w.classList.add('puxa'); vib(6);
  });
  document.addEventListener('pointermove', (e) => {
    if (!ar || e.pointerId !== ar.id) return; let y = ar.y0 - e.clientY; ar.my = Math.max(ar.my, Math.abs(y));
    y = Math.max(0, y); if (y > ar.m) y = ar.m + (y - ar.m) * 0.18; // passou do topo: resiste, como elástico
    pos(ar.w, y); rimsLuz(ar.w, ar.rims, y); const p = y / ar.m >= FIM; if (p !== ar.passou) { ar.passou = p; ar.w.classList.toggle('passou', p); vib(p ? 12 : 4); }
  });
  const solta = (e) => {
    if (!ar || e.pointerId !== ar.id) return; const { w, passou, my } = ar; ar = null; w.classList.remove('puxa');
    if (passou && e.type === 'pointerup') { const v = w.closest('form') && w.closest('form').querySelector('[name="valor"]');
      if (v && typeof parseReais === 'function' && !(parseReais(v.value || '') > 0)) falha(w, 'Falta o valor.'); else confirma(w); } // sem valor: nem anima a gravação
    else if (my < 6) { mola(w, 44); setTimeout(() => mola(w, 0), 220); } // só tocou: mostra o caminho
    else volta(w);
  };
  document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', solta);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.bas-pu-b'); if (b && e.detail === 0 && !b.closest('.feito')) confirma(b.closest('.bas-pu')); });
})();

// barra da IA: o microfone dita a pergunta no campo (vazio: voz e microfone; com texto: microfone e enviar, só no CSS)
(() => {
  let rec = null;
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.bas-iax-mic'); if (!b) return; const f = b.closest('form'); const q = f && f.querySelector('[name="q"]'); if (!q) return;
    if (rec) { rec.stop(); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { q.focus(); return; } // sem ditado no navegador: o do teclado resolve
    const base = q.value ? q.value.replace(/\s*$/, ' ') : ''; rec = new SR(); rec.lang = document.documentElement.lang || 'pt-BR'; rec.interimResults = true; rec.continuous = false;
    // ondas de áudio no lugar do nome enquanto escuta: sobem quando o aparelho percebe som ou fala (sensação de que está captando)
    let lvl = 0.15, tk = 0; const N = 32; const vals = Array(N).fill(0.05); const onda = document.createElement('span'); onda.className = 'bas-iax-onda'; onda.setAttribute('aria-hidden', 'true'); onda.innerHTML = '<i></i>'.repeat(N);
    const barras = [...onda.children]; const anda = () => { lvl = Math.max(0.12, lvl * 0.9); vals.push(Math.min(1, lvl * (0.35 + Math.random() * 0.75))); vals.shift(); barras.forEach((x, k) => x.style.setProperty('--h', vals[k].toFixed(2))); };
    const fim = () => { clearInterval(tk); onda.remove(); f.classList.remove('ditando'); };
    rec.onstart = () => { b.classList.add('on'); if (typeof basVibra === 'function') basVibra(8); b.before(onda); f.classList.add('ditando'); tk = setInterval(anda, 70); };
    rec.onsoundstart = rec.onspeechstart = () => { lvl = 1; };
    rec.onresult = (ev) => { lvl = Math.max(lvl, 0.75 + Math.random() * 0.25); q.value = base + [...ev.results].map((r) => r[0].transcript).join(''); q.dispatchEvent(new Event('input', { bubbles: true })); };
    rec.onend = rec.onerror = () => { b.classList.remove('on'); rec = null; fim(); };
    try { rec.start(); } catch (er) { rec = null; q.focus(); }
  });
})();
