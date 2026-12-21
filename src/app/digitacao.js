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
  // os centavos que faltam aparecem apagados logo depois ("2" mostra 2,00), assim o número não fica solto
  const medir = document.createElement('canvas').getContext('2d');
  const larg = (el) => {
    const cs = getComputedStyle(el); const t = el.value || el.placeholder || ''; medir.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; // cs.font vem vazio com tabular-nums
    const ls = parseFloat(cs.letterSpacing) || 0; el.style.width = Math.ceil(medir.measureText(t).width + ls * t.length + 4) + 'px';
    if (el.scrollWidth > el.clientWidth) el.style.width = el.scrollWidth + 2 + 'px'; // algarismos de largura igual são mais largos que os medidos: sem isto o último ficava cortado
    let g = el.nextElementSibling; if (!g || !g.classList.contains('bas-gf-cent')) { g = document.createElement('b'); g.className = 'bas-gf-cent'; g.setAttribute('aria-hidden', 'true'); el.after(g); }
    const v = el.value; const c = v.indexOf(','); g.textContent = !v ? '' : c < 0 ? ',00' : '00'.slice(Math.min(2, v.length - c - 1));
    g.style.fontSize = cs.fontSize; g.style.fontWeight = cs.fontWeight; g.style.letterSpacing = cs.letterSpacing;
  };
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
    const kb = () => { const h = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)); const r = document.documentElement; r.style.setProperty('--kb', h + 'px'); r.style.setProperty('--vvh', Math.round(vv.height) + 'px'); const mudou = r.classList.contains('kb-on') !== (h > 80); r.classList.toggle('kb-on', h > 80);
      if (!document.querySelector('.bas-lan')) return;
      if (window.scrollY) window.scrollTo(0, 0); // inserção: a tela fica parada, com ou sem teclado
      if (mudou) { const el = document.querySelector('.bas-lan .bas-gf-vin input'); if (el) larg(el); } }; // o valor muda de tamanho com o teclado
    vv.addEventListener('resize', kb); vv.addEventListener('scroll', kb);
    document.addEventListener('focusout', () => setTimeout(kb, 350)); // o iPhone às vezes não avisa o fim do fechamento
  }
  // inserção: a tela é parada (não rola nem puxa); só listas que rolam de verdade, como as de escolha, rolam
  let trava = false;
  document.addEventListener('touchstart', (e) => { trava = false; if (!document.querySelector('.bas-lan')) return;
    for (let n = e.target; n && n !== document.body; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return;
    trava = true; }, { passive: true });
  document.addEventListener('touchmove', (e) => { if (trava && e.cancelable) e.preventDefault(); }, { passive: false });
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

// enviar (gasto, investimento e entrada) puxando para cima: a bola sobe com o dedo por um trilho de vidro que se enche na cor
// do tipo; passou do ponto, "Solte para ..."; ao soltar, a bola vira o círculo com o anel girando, o resto da tela se apaga e o
// formulário é gravado. A tela final pega o círculo e o valor de onde estavam (window.basEnvio) e os leva para o lugar deles.
// Antes do ponto, volta com mola. Erro: a bola fica vermelha, treme e a frase curta toma o lugar do texto.
// Enter (no botão ou nos campos) e o leitor de tela também enviam.
(() => {
  'use strict';
  const FIM = 0.6; let ar = null;
  const vib = (ms) => { if (typeof basVibra === 'function') basVibra(ms); };
  const menos = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const max = () => Math.max(110, Math.min(230, innerHeight * 0.28));
  const pos = (w, y) => { w.style.setProperty('--py', y.toFixed(1) + 'px'); w.style.setProperty('--pp', Math.max(0, Math.min(1, y / max())).toFixed(3)); };
  const mola = (w, y) => { w.classList.add('mola'); pos(w, y); clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove('mola'), 560); };
  // reflexo: cada bloco de vidro perto da bola ganha um aro aceso do lado dela (camadas presas à tela; os blocos não mudam)
  const RIM = '.bas-lan-c, .bas-gf-nome, .bas-gf-seg, .bas-nav .bas-circ, .bas-nav .bas-voltar';
  const rimsMonta = (w) => { const c = w.querySelector('.bas-lan-rims'); const f = w.closest('form'); if (!c || !f) return []; c.textContent = '';
    return [...f.querySelectorAll(RIM)].filter((el) => !el.closest('.bas-lan-oculto')).map((el) => { const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return null;
      const i = document.createElement('i'); i.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(el).borderRadius}`; i.innerHTML = '<b></b>'; c.appendChild(i); return { i, r }; }).filter(Boolean); };
  const rimsLuz = (w, rims, pp) => { const b = w.querySelector('.bas-lan-bt').getBoundingClientRect(); const bx = b.left + b.width / 2, by = b.top + b.height / 2;
    rims.forEach(({ i, r }) => { const nx = Math.max(r.left, Math.min(bx, r.right)), ny = Math.max(r.top, Math.min(by, r.bottom)); const lu = Math.max(0, 1 - Math.hypot(bx - nx, by - ny) / 240) * (0.3 + pp * 0.7);
      i.style.setProperty('--lu', lu.toFixed(3)); i.style.setProperty('--lx', (bx - r.left).toFixed(0) + 'px'); i.style.setProperty('--ly', (by - r.top).toFixed(0) + 'px'); }); };
  const falha = (f, w, msg) => { basOnda.para(); f.classList.remove('onda'); const c = w.querySelector('.bas-lan-pt .c'); if (c) c.textContent = (msg || 'Confira os dados.').replace(/,? como .*$/, '.').replace(/\.\.$/, '.');
    f.classList.remove('enviando'); w.classList.remove('envia', 'passou', 'puxa'); w.classList.add('erro'); mola(w, 0); vib(30); setTimeout(() => vib(30), 120); if (typeof basSom === 'function') basSom('volta');
    const treme = [{ translate: '0' }, { translate: '-8px 0' }, { translate: '7px 0' }, { translate: '-4px 0' }, { translate: '0' }];
    w.querySelector('.bas-lan-bt').animate(treme, { duration: 380, delay: 120 });
    const vin = f.querySelector('.bas-gf-vin'); if (vin && /valor/i.test(msg || '')) vin.animate(treme, { duration: 420, delay: 60 }); // falta o valor: o número treme junto
    clearTimeout(w._e); w._e = setTimeout(() => w.classList.remove('erro'), 2600); };
  const envia = (f, w) => {
    if (f.classList.contains('enviando')) return; const v = f.querySelector('[name="valor"]');
    if (v && typeof parseReais === 'function' && !(parseReais(v.value || '') > 0) && !f.querySelector('[data-act="bas-excluir"]')) return falha(f, w, 'Falta o valor.');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const err = f.querySelector('.bas-err'); if (err) err.hidden = true; clearTimeout(w._e); w.classList.remove('erro');
    basOnda.vai(f); f.classList.add('enviando'); w.classList.add('envia'); vib(16); if (typeof basSom === 'function') basSom('toque');
    setTimeout(() => {
      if (!f.isConnected) return; const bt = w.querySelector('.bas-lan-bt'); const vin = f.querySelector('.bas-gf-vin input');
      window.basEnvio = { t: performance.now(), bt: bt.getBoundingClientRect(), v: vin ? vin.getBoundingClientRect() : null };
      f.requestSubmit(); const voou = !window.basEnvio; window.basEnvio = null; // a tela final pega o voo (e zera basEnvio)
      if (f.isConnected && err && !err.hidden) falha(f, w, err.textContent);
      else if (!voou) { basOnda.para(); f.classList.remove('enviando', 'onda'); w.classList.remove('envia', 'passou'); mola(w, 0); } // gravou sem tela final (edição)
    }, menos() ? 0 : 120); // curto: o pulso, a luz e o apagar já rodam sozinhos (opacidade e transform) enquanto a tela final é montada
  };
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('.bas-lan-bt'); if (!b || e.button) return; const w = b.closest('.bas-lan-pu'); const f = b.closest('form'); if (f.classList.contains('enviando')) return;
    e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (er) { /* segue sem captura */ }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); // fecha o teclado
    clearTimeout(w._e); w.classList.remove('erro', 'mola');
    ar = { w, f, y0: e.clientY, m: max(), id: e.pointerId, passou: false, my: 0, rims: rimsMonta(w) }; w.classList.add('puxa'); vib(6); rimsLuz(w, ar.rims, 0); basOnda.puxa(f, b);
  });
  document.addEventListener('pointermove', (e) => {
    if (!ar || e.pointerId !== ar.id) return; let y = ar.y0 - e.clientY; ar.my = Math.max(ar.my, Math.abs(y));
    y = Math.max(0, y); if (y > ar.m) y = ar.m + (y - ar.m) * 0.2; // passou do topo: resiste, como elástico
    pos(ar.w, y); basOnda.move(Math.min(1, y / ar.m)); rimsLuz(ar.w, ar.rims, Math.min(1, y / ar.m)); const p = y / ar.m >= FIM; if (p !== ar.passou) { ar.passou = p; ar.w.classList.toggle('passou', p); vib(p ? 14 : 4); }
  });
  const solta = (e) => {
    if (!ar || e.pointerId !== ar.id) return; const { w, f, passou, my } = ar; ar = null; w.classList.remove('puxa');
    if (passou && e.type === 'pointerup') { if (!basOnda.pode()) mola(w, max()); envia(f, w); } // com a onda, a bola segue de onde o dedo a soltou
    else if (basOnda.desiste(), my < 6) { mola(w, 34); setTimeout(() => mola(w, 0), 200); } // só tocou: mostra o caminho
    else { w.classList.remove('passou'); mola(w, 0); }
  };
  document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', solta);
  // clique de verdade é o gesto (acima); Enter nos campos, Enter/Espaço no botão e o leitor de tela chegam como clique sem ponteiro
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.bas-lan .bas-lan-bt'); if (!b) return; e.preventDefault(); if (e.detail === 0) { const w = b.closest('.bas-lan-pu'); if (!basOnda.pode()) mola(w, max()); envia(b.closest('form'), w); } }, true);
})();

// "De quem é" nas inserções: recolhido mostra só a pessoa escolhida; o toque abre todas e escolher fecha de novo
document.addEventListener('click', (e) => {
  const q = e.target.closest && e.target.closest('.bas-lan-quem'); if (!q) return; const lb = e.target.closest('.fam-pq');
  if (!q.classList.contains('aberto')) { e.preventDefault(); q.classList.add('aberto'); if (typeof basSom === 'function') basSom('toque'); return; }
  if (lb) setTimeout(() => q.classList.remove('aberto'), 160);
});
document.addEventListener('keydown', (e) => { const q = e.target.closest && e.target.closest('.bas-lan-quem.aberto'); if (q && e.key === 'Escape') { e.stopPropagation(); q.classList.remove('aberto'); } }, true);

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
