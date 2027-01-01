/* Ilha Dinâmica dentro do app (só no app da loja, em iPhone com ilha): o aviso do alto nasce dela e volta para ela (chega.js).
   S.ilha = { y, l, a } (de cima, largura e altura da câmera) vem do iPhone (método "ilha", SceneDelegate.swift); sem ela, o aviso desce do alto, como antes.
   O preto do cartão começa no lugar exato da câmera, então a borda da ilha de verdade some dentro dele. Os quadros são calculados antes e entregues
   prontos ao navegador (recorte, transform e opacity): nada é escrito a cada quadro. */
const ILHA_T = { abre: 760, fecha: 460 };
// mola amortecida, de 0 a 1 (t e resposta em segundos)
const ilhaMola = (t, r, z) => { if (t <= 0) return 0; const w = 2 * Math.PI / r, d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t)); };
// recorte do cartão (L x A) em cada quadro: da câmera (l x a) ao cartão inteiro, ou de volta. A altura sai um pouco antes: primeiro escorre, depois abre
function ilhaQuadros(c, abre) {
  const N = 44, f = (n) => n.toFixed(2), dur = (abre ? ILHA_T.abre : ILHA_T.fecha) / 1000, q = [];
  for (let i = 0; i <= N; i++) { const t = i / N * dur, fim = i === N;
    const x = fim ? 1 : ilhaMola(t - (abre ? .05 : 0), abre ? .5 : .4, abre ? .74 : .9), y = fim ? 1 : ilhaMola(t, abre ? .46 : .42, abre ? .72 : .86), kx = abre ? x : 1 - x, ky = abre ? y : 1 - y;
    const l = Math.max(c.l, Math.min(c.L, c.l + (c.L - c.l) * kx)), a = Math.max(c.a, Math.min(c.A, c.a + (c.A - c.a) * ky)), r = Math.min(a / 2, c.a / 2 + (c.r - c.a / 2) * Math.min(1, Math.max(0, ky)));
    q.push({ clipPath: `inset(0 ${f((c.L - l) / 2)}px ${f(c.A - a)}px ${f((c.L - l) / 2)}px round ${f(r)}px)` }); }
  return q;
}
const ilhaTem = () => !!(S.ilha && modoBasico() && innerWidth < innerHeight);
// el = .chega, b = o botão do aviso. Devolve { abre(), fecha(fim) }
function ilhaAviso(el, b) {
  const I = S.ilha, calmo = chegaCalmo(); el.classList.add('ilha'); el.style.cssText = `--iy:${I.y}px;--ia:${I.a}px`;
  const c = b.firstElementChild, av = c.querySelector('.avc'), q = (abre) => ilhaQuadros({ L: c.offsetWidth, A: c.offsetHeight, l: I.l, a: I.a, r: 42 }, abre);
  const dentro = (abre) => (abre ? [{ opacity: 0, transform: 'translateY(-34px) scale(.78)' }, { opacity: 1, offset: .45 }, { opacity: 1, transform: 'none' }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-26px) scale(.84)' }]);
  return {
    abre() { if (calmo) return; c.animate(q(true), { duration: ILHA_T.abre, fill: 'backwards' }); b.animate([{ scale: '1 1', offset: .3 }, { scale: '1.014 1.05', offset: .52 }, { scale: '.998 .99', offset: .76 }, { scale: '1 1' }], { duration: ILHA_T.abre, easing: 'ease-in-out' }); av.animate(dentro(true), { duration: 560, delay: 90, easing: 'cubic-bezier(.2, .9, .25, 1)', fill: 'backwards' }); },
    fecha(fim) { if (calmo) return setTimeout(fim, 200); b.style.translate = ''; av.animate(dentro(false), { duration: 190, easing: 'ease-in', fill: 'forwards' }); c.animate(q(false), { duration: ILHA_T.fecha, fill: 'forwards' }); setTimeout(fim, ILHA_T.fecha + 40); },
  };
}
