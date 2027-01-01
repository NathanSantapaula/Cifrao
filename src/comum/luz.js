/* Pintor de luz: um shader num canvas, para o botão de segurar (segura.js) e o cartão novo (cartao-novo.js).
   luzPano(canvas, shader, op) devolve { mede(w, h), pinta({ nome: número ou lista }) } ou null; sem WebGL fica o desenho em CSS. */
'use strict';
const LUZ_BASE = `precision highp float; uniform vec2 R; uniform float D;
float sdr(vec2 q, vec2 b, float r) { vec2 d = abs(q) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
float sorte(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(sorte(i), sorte(i + vec2(1., 0.)), f.x), mix(sorte(i + vec2(0., 1.)), sorte(i + 1.), f.x), f.y); }
float nuvem(vec2 p) { return ruido(p) * .62 + ruido(p * 2.1 + 7.3) * .27 + ruido(p * 4.3 + 1.7) * .11; }
`;
function luzPano(cv, frag, op) {
  const o = Object.assign({ alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' }, op), g = cv.getContext('webgl', o); if (!g) return null;
  const P = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'], [g.FRAGMENT_SHADER, LUZ_BASE + frag]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); g.attachShader(P, x); }
  g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) { console.warn('luz', g.getProgramInfoLog(P), g.getAttachedShaders(P).map((x) => g.getShaderInfoLog(x)).join('')); return null; }
  g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  const lugar = {}, D = Math.min(2, window.devicePixelRatio || 1); let w = 0, h = 0;
  return { foto(im) { g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v); }, // uma só, na unidade 0 (sampler2D foto)
    mede(x, y) { if (x === w && y === h) return; w = x; h = y; cv.width = Math.round(x * D); cv.height = Math.round(y * D); },
    pinta(u) { if (g.isContextLost()) return false; g.viewport(0, 0, cv.width, cv.height); for (const [k, v] of Object.entries(Object.assign({ R: [w, h], D }, u))) { const l = k in lugar ? lugar[k] : (lugar[k] = g.getUniformLocation(P, k)); if (l) Array.isArray(v) ? g[`uniform${v.length}fv`](l, v) : g.uniform1f(l, v); } g.drawArrays(g.TRIANGLES, 0, 3); return true; },
    fim() { g.getExtension('WEBGL_lose_context')?.loseContext(); } }; // o iPhone aceita poucos ao mesmo tempo: quem sai da tela devolve o seu
}
const luzCor = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
