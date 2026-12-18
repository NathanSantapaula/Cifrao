// Vidro (vidro.css): escolhe a versão (?vidro=a ou ?vidro=b, guardada no aparelho em fp:vidro), passa o reflexo leve
// por cada peça conforme a tela rola (A: --r de 130 no alto da tela a -30 embaixo) e, na B, cria a lente da borda
// de cada peça (mapa de deslocamento em SVG por tamanho, em --refr; só onde o navegador aceita filtro no backdrop).
(function () {
  const raiz = document.documentElement;
  let v = new URLSearchParams(location.search).get('vidro');
  try { if (v) localStorage.setItem('fp:vidro', v); else v = localStorage.getItem('fp:vidro'); } catch (e) { /* sem armazenamento: fica a A */ }
  if (v === 'b') raiz.dataset.vidro = 'b';
  const SEL = '.card, .sa-c, .bas-ap3-gr, .btn:not(.primary), .seg, .chip, .np-chip, .bas-gp-f, .bas-pop-f, .bas-pp-f, .bas-gp-as button, .bas-gp-ic, .bas-ap3-ch > span, .bas-ap3-anos, .bas-ct-lupa, .bas-gt-folha .bas-pg-per .bas-circ, .bas-gt-folha .bas-pg-per .bas-inv-pl';
  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  const lente = raiz.dataset.vidro === 'b' && window.CSS && CSS.supports('backdrop-filter', 'url(#a) blur(1px)');

  function reflexo() {
    const h = innerHeight;
    for (const el of document.querySelectorAll(SEL)) {
      const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > h) continue;
      el.style.setProperty('--r', (130 - ((r.top + r.height / 2) / h) * 160).toFixed(1));
    }
  }

  // a borda puxa o fundo para o centro, forte só perto dela: (1 - d / (0.7 × metade))^12, como no original
  let defs = null; const feitos = new Map();
  function mapa(w, h, rad) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); const im = g.createImageData(w, h); const half = Math.min(w, h) / 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const qx = Math.abs(x + .5 - w / 2) - (w / 2 - rad), qy = Math.abs(y + .5 - h / 2) - (h / 2 - rad);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0); const d = -(Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - rad);
      let nx = 0, ny = 0; if (qx > 0 && qy > 0) { const l = Math.hypot(ox, oy) || 1; nx = ox / l; ny = oy / l; } else if (qx > qy) nx = 1; else ny = 1;
      nx *= Math.sign(x + .5 - w / 2); ny *= Math.sign(y + .5 - h / 2);
      const k = Math.pow(Math.max(0, 1 - d / (0.7 * half)), 12); const i = (y * w + x) * 4;
      im.data[i] = 128 + nx * k * 127; im.data[i + 1] = 128 + ny * k * 127; im.data[i + 2] = 128; im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0); return c.toDataURL();
  }
  function lentes() {
    if (!defs) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.setAttribute('aria-hidden', 'true'); s.style.position = 'absolute'; defs = document.createElementNS(s.namespaceURI, 'defs'); s.appendChild(defs); document.body.appendChild(s); }
    const px = Math.min(28, innerWidth * .065); // o quanto a borda entorta: 6,5% da largura da tela
    for (const el of document.querySelectorAll(SEL)) {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight); if (!w || !h || w * h > 900000) continue;
      const rad = Math.round(Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2));
      const k = `${w}x${h}x${rad}`; if (el.dataset.lente === k) continue;
      let id = feitos.get(k);
      if (!id) {
        id = 'vdl' + feitos.size; feitos.set(k, id);
        defs.insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${mapa(w, h, rad)}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${(px * 2).toFixed(1)}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
      }
      el.dataset.lente = k; el.style.setProperty('--refr', `url(#${id})`);
    }
  }

  let pend = false;
  const quadro = () => { pend = false; if (lente) lentes(); else if (!parado.matches && raiz.dataset.vidro !== 'b') reflexo(); };
  const pede = () => { if (!pend) { pend = true; requestAnimationFrame(quadro); } };
  addEventListener('scroll', pede, { passive: true, capture: true }); // capture: pega a rolagem de qualquer caixa da tela
  addEventListener('resize', pede);
  addEventListener('DOMContentLoaded', () => { new MutationObserver(pede).observe(document.body, { childList: true, subtree: true }); pede(); });
})();
