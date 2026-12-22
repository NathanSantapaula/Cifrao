/* Abertura das boas-vindas do App (1ª tela do carrossel, boas-vindas.js): um globo de vidro espera embaixo; deslizar para cima (ou tocar)
   o leva ao meio com um reflexo de cor correndo por dentro; o Cifrão chega perto da câmera, recua, toma impulso e salta através do vidro,
   que cede e volta; gira no alto, cai com peso em cima do globo, e o impacto empurra as outras formas para fora, cada uma até o seu lugar.
   Tudo é física simples (gravidade, molas), sem brilhos nem enfeites (pedido do Nathan). No fim chama `fim` (rolagem automática).
   Camadas, de trás para a frente: .bvg-bola (miolo e o Cifrão de perto, recortado no círculo), os que voam e o canvas WebGL (o vidro, por cima de tudo).
   Duas grandezas mandam: B.p (0 embaixo, 1 no meio) e B.T (segundos desde que parou no meio; -1 antes). */
let BVG = null;
let bvgVisto = false; // já tocou nesta visita: voltar do cadastro mostra a cena pronta
// forma, cor, x (fração da largura), y (fração entre o logo e o globo), tamanho (fração da largura), lado por onde sai do globo
const BVG_FORMAS = [['moeda', '#FFC31F', .25, .2, .155, -1], ['coracao', '#FF3D7F', .86, .38, .16, 1], ['cadeado', '#8B5CF6', .13, .57, .15, -1],
  ['mais', '#00B8D9', .66, .09, .155, 1], ['balao', '#16C47F', .25, .95, .15, -1], ['seta', '#FF7A1A', .8, .84, .16, 1]];
const BVG_T = { recua: 2.35, salta: 3.3, sobe: .74, cai: .6, passo: .15, dur: 1.75 }; // segundos: recua da câmera, salto, subida, queda, intervalo entre as formas, chegada de cada uma
BVG_T.pousa = BVG_T.salta + BVG_T.sobe + BVG_T.cai; BVG_T.forma = BVG_T.pousa + .05;
const BVG_FIM = BVG_T.forma + BVG_T.passo * (BVG_FORMAS.length - 1) + BVG_T.dur;
const bvgLim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const bvgMix = (a, b, k) => a + (b - a) * k;
const bvgSuave = (k) => { k = bvgLim(k); return k * k * (3 - 2 * k); };
const bvgBate = (t, f, a) => (t <= 0 ? 0 : Math.exp(-a * t) * Math.sin(f * t)); // resposta de uma mola a uma pancada
const bvgVai = (t, c) => (t <= 0 ? 0 : 1 - (1 + c * t) * Math.exp(-c * t)); // mola sem balanço: sai devagar, corre e freia
const bvgCor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const bvgHtml = (titulo) => {
  const cif = (f, c) => `<span class="cifrao" data-sem-aviso data-forma="${f}" style="--cif-body:${c};--cif-eyes:${c === '#FFFFFF' ? '#06122A' : '#fff'}"></span>`;
  return `<div class="bvg" data-glass-skip>
    <div class="bvg-logo" aria-hidden="true">${logoMarca()}</div>
    <div class="bvg-bola" aria-hidden="true"><span class="bvg-dentro">${cif('cifrao', '#FFFFFF')}</span></div>
    <div class="bvg-voo" aria-hidden="true">${BVG_FORMAS.map(([f, c]) => `<span class="bvg-v">${cif(f, c)}</span>`).join('')}<span class="bvg-v bvg-eu">${cif('cifrao', '#FFFFFF')}</span></div>
    <canvas class="bvg-gl" aria-hidden="true"></canvas>
    <h1 class="bvg-tit">${esc(titulo)}</h1>
    <button type="button" class="bvg-dica">Deslize para cima para conhecer</button></div>`;
};

const BVG_VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
// o vidro: aro com dispersão, luz do alto à esquerda, o reflexo que corre (uQ) e o reflexo de quem voa em volta (uB)
const BVG_FS = `precision highp float;
uniform vec2 uRes,uC;uniform float uR,uT,uQ,uI,uPx,uBrilho,uPeso;uniform vec2 uD;uniform vec4 uB[7];uniform vec3 uBc[7];
float ru(float n){return fract(sin(n)*43758.5453);}
float no(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(ru(i),ru(i+1.),f);}
float g(float d,float s){d/=s;return exp(-d*d);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y),p=(f-uC)/uR/uD;float r=length(p),aa=uPx/uR;
  // o vidro cede para fora na direção de quem o atravessa (uB.w)
  float ce=0.;if(r<1.4)for(int i=0;i<7;i++){if(uB[i].w>.002)ce+=uB[i].w*g(acos(clamp(dot(p,uB[i].xy)/max(r*length(uB[i].xy),1e-4),-1.,1.)),.46);}r/=1.+ce;p/=1.+ce;
  if(r>1.+aa){float d=r-1.,h=exp(-d*6.)*(.2+.5*uBrilho)*smoothstep(.88,.5,d);gl_FragColor=vec4(vec3(.3,.46,1.)*h,h*.2);return;}
  vec2 di=p/max(r,1e-4);float z=sqrt(max(0.,1.-r*r)),b=1.-r,ang=atan(di.y,di.x);
  float l1=max(dot(di,normalize(vec2(-.52,-.85))),0.),l2=max(dot(di,normalize(vec2(.6,.8))),0.);vec3 c=vec3(0.);
  float ra=.72+.28*no(ang*22.+r*9.)*no(ang*7.+3.);
  c+=vec3(.92,.96,1.)*smoothstep(.62,.93,r)*smoothstep(1.,.95,r)*pow(l1,2.)*1.05*ra;
  c+=vec3(.55,.72,1.)*smoothstep(.76,.96,r)*smoothstep(1.,.97,r)*pow(l2,2.2)*.62*ra;
  c+=vec3(.18,.34,1.)*pow(r,5.)*.42;
  float w=max(.009,aa*.8),li2=.32+.9*pow(l1,1.3)+.7*pow(l2,1.6);
  c+=vec3(g(b-w*1.3,w),g(b-w*1.6,w),g(b-w*1.9,w))*li2;
  float e2=max(.05,aa*3.);c+=vec3(g(b-e2,w*1.2),g(b-e2*1.1,w*1.2),g(b-e2*1.24,w*1.4))*.2*li2;
  if(uI>.004){
    vec2 s=p*(1.+.22*pow(r,8.));vec2 cp=vec2(0.,mix(-.74,-.16,uQ));float d=length((s-cp)*vec2(1.,1.1))-mix(-.04,1.3,uQ);
    vec3 ir=vec3(.3,.92,1.)*g(d+.03,.06)+vec3(.05,.42,1.)*g(d-.06,.08)+vec3(.2,.16,1.)*g(d-.17,.08)+vec3(.62,.2,.9)*.6*g(d-.27,.06)+vec3(1.,.62,.3)*.3*g(d+.13,.06);
    c+=ir*uI*1.15*mix(1.,smoothstep(-.42,.3,p.y),smoothstep(.16,.45,uQ));
  }
  for(int i=0;i<7;i++){
    if(uB[i].z<.01)continue;vec2 v=uB[i].xy;float dv=max(length(v),.001);vec2 u=v/dv,t=vec2(-u.y,u.x);float lg=.13+.16/dv,on=uB[i].z*smoothstep(.9,1.5,dv);
    float rr=mix(.62,.9,clamp(1.-1./dv,0.,1.));
    c+=uBc[i]*on*g(r-rr,.05)*g(dot(di,t),lg)*step(0.,dot(di,u));
    c+=uBc[i]*on*.55*g(r-.82,.035)*g(dot(di,t),lg*1.5)*step(dot(di,u),0.);
  }
  float so=uPeso*g(p.x,.5)*g(p.y+.9,.16);c*=1.+uBrilho*.9;c*=1.-.6*so;float ed=smoothstep(1.+aa,1.-aa,r),m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*ed,min(1.,m*.72+so*.45)*ed);
}`;

function bvgVidro(cv) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return null;
  const prog = (vs, fs) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('globo:', gl.getProgramInfoLog(p) || gl.getError()); return null; } return p; };
  const V = prog(BVG_VS, BVG_FS); if (!V) return null;
  const u = {}; ['uRes', 'uC', 'uR', 'uT', 'uQ', 'uI', 'uPx', 'uBrilho', 'uPeso', 'uD', 'uB', 'uBc'].forEach((n) => { u[n] = gl.getUniformLocation(V, n); });
  const tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const aV = gl.getAttribLocation(V, 'a');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  return { gl, desenha(o) {
    const k = o.px; gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(V); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.enableVertexAttribArray(aV); gl.vertexAttribPointer(aV, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(u.uRes, cv.width, cv.height); gl.uniform2f(u.uC, o.x * k, o.y * k); gl.uniform1f(u.uR, o.r * k); gl.uniform1f(u.uPx, 1); gl.uniform1f(u.uT, o.t); gl.uniform1f(u.uQ, o.q); gl.uniform1f(u.uI, o.i); gl.uniform1f(u.uBrilho, o.brilho); gl.uniform1f(u.uPeso, o.peso); gl.uniform2f(u.uD, o.sx, o.sy);
    gl.uniform4fv(u.uB, o.b); gl.uniform3fv(u.uBc, o.bc); const l = o.r * 1.9 * k; gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(o.x * k - l), Math.floor(cv.height - o.y * k - l), Math.ceil(l * 2), Math.ceil(l * 2)); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST); // só a área do globo e do halo
  } };
}

// liga a cena. pronto(): botões e título podem entrar; fim(): a animação acabou
function bvgLigar(raiz, pe, pronto, fim) {
  if (BVG) BVG.sai(); const q = (s) => raiz.querySelector(s); const cv = q('.bvg-gl'); const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const voam = [...raiz.querySelectorAll('.bvg-v')]; const B = BVG = { raiz, p: 0, vp: 0, T: -1, t: 0, alvo: 0, feitos: 0, raf: 0, par: 0 };
  let V = null; try { V = bvgVidro(cv); } catch (e) { /* sem WebGL */ } if (!V) raiz.classList.add('sem-gl'); cv.addEventListener('webglcontextlost', () => { V = null; raiz.classList.add('sem-gl'); });
  const b = new Float32Array(28), bc = new Float32Array(21); BVG_FORMAS.forEach(([, c], i) => bc.set(bvgCor(c), i * 3)); bc.set([.9, .95, 1], 18);
  let G = null;
  // medidas: tudo acima dos botões; o título encosta nos pontos e o globo fica logo acima dele
  B.mede = () => {
    const W = raiz.clientWidth, H = raiz.clientHeight; if (!W || !H) return; const px = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * px); cv.height = Math.round(H * px);
    const tit = q('.bvg-tit'), logo = q('.bvg-logo'); const topo = logo.offsetTop + logo.offsetHeight + 14; const ty = H - pe.offsetHeight - tit.offsetHeight - 14; const rf = bvgLim((ty - topo) * .125, 32, 56), cy = ty - 20 - rf; const w = Math.min(W, 460);
    const eu = Math.min(rf * 2.05, (cy - rf - topo) * .52);
    G = { W, H, w, px, topo, ty, x: W / 2, r0: w * .54, y0: H * .735 + w * .54, r1: w * .27, y1: H * .52, rf, cy, eu, curso: H * .735 + w * .54 - H * .52, titH: tit.offsetHeight };
    q('.bvg-bola').style.width = q('.bvg-bola').style.height = G.r1 * 2 + 'px'; const ex = (W - w) / 2;
    G.f = BVG_FORMAS.map(([, c, x, y, s, l]) => ({ x: ex + x * w, y: bvgMix(topo + s * w / 2, cy, y), s: s * w, l, c: bvgCor(c) }));
    voam.forEach((el, i) => { const s = i < 6 ? G.f[i].s : eu; el.style.width = el.style.height = s + 'px'; el.style.margin = `${-s / 2}px 0 0 ${-s / 2}px`; }); G.pouso = cy - rf - eu * .4;
  };
  // salto do Cifrão: do fundo do globo até o alto (freando pela gravidade) e de volta, até pousar no globo já no lugar final
  const salto = (T) => { const s = T - BVG_T.salta, k = bvgLim(s / BVG_T.sobe), q = bvgLim((s - BVG_T.sobe) / BVG_T.cai); const y0 = G.y1 + G.r1 * .34, alto = G.topo + G.eu * .62;
    return [G.x + Math.sin(Math.PI * bvgLim(s / (BVG_T.sobe + BVG_T.cai))) * G.w * .1, s <= BVG_T.sobe ? alto + (y0 - alto) * (1 - k) * (1 - k) : alto + (G.pouso - alto) * q * q]; };
  // cada forma: empurrada por dentro do vidro, sai num arco e freia até o lugar
  const arco = (f, u) => { const v = 1 - u, dx = f.x - G.x, cx = G.x + dx * .62, cy = Math.min(f.y, G.cy) - 24 - Math.abs(dx) * .3; return [v * v * G.x + 2 * v * u * cx + u * u * f.x, v * v * G.cy + 2 * v * u * cy + u * u * f.y]; };
  const eu = voam[6]; const dentro = q('.bvg-dentro'); const host = (el) => el.firstElementChild;
  const roteiro = [[BVG_T.salta + .55, () => pronto()], [BVG_FIM + .1, () => fim()]];
  // pose do Cifrão durante a cena: chega olhando para o lado, encara a câmera, pisca, agacha, olha para onde vai e fecha os olhos no impacto
  const pisca = (T, t) => Math.max(0, 1 - Math.abs(T - t) / .085);
  const pose = (T) => { const S = BVG_T.salta, P = BVG_T.pousa, ab = bvgSuave((T - S + .34) / .3) * (1 - bvgLim((T - S) / .08)), sobe = bvgLim((T - S) / .18) * (1 - bvgSuave((T - S - .5) / .4)), cai = bvgSuave((T - S - .72) / .3) * (1 - bvgSuave((T - P) / .35)), lado = bvgSuave((T - .2) / .5) * (1 - bvgSuave((T - .95) / .35)), curva = Math.sin(Math.PI * bvgLim((T - S) / (P - S)));
    const w = Math.min(1, pisca(T, 1.62) + pisca(T, 2.3) + pisca(T, P + .03) * 1.2), v = T > P + .1 ? Math.sin((T - P - .1) * 3.4) * Math.exp(-(T - P) * .9) : 0; // depois do pouso acompanha as formas saindo
    return { yaw: -.42 * lado + .34 * curva - .3 * v, pitch: -.24 * sobe + .26 * cai + .1 * ab, gazeX: -.03 * lado + .02 * curva - .034 * v, gazeY: .022 * ab - .03 * sobe + .036 * cai - .012 * Math.abs(v), leftWink: w, rightWink: w, eyeScaleX: 1 + .1 * sobe, leftEyeScaleY: 1 + .08 * sobe - .12 * ab, rightEyeScaleY: 1 + .08 * sobe - .12 * ab }; };

  B.passo = (dt) => {
    B.t += dt;
    if (B.T < 0) {
      if (!B.dedo) { B.vp += ((B.alvo - B.p) * 62 - B.vp * 13.5) * dt; B.p += B.vp * dt; }
      if (!B.dedo && B.alvo === 1 && B.p > .97) { B.T = 0; bvgVisto = true; raiz.classList.add('foi'); }
    } else { B.T += dt; B.vp += ((1 - B.p) * 62 - B.vp * 13.5) * dt; B.p += B.vp * dt; while (B.feitos < roteiro.length && B.T >= roteiro[B.feitos][0]) roteiro[B.feitos++][1](); }
  };
  B.desenha = (dt) => {
    if (!G) return; const { T, t } = B; const p = B.p, S = BVG_T.salta, P = BVG_T.pousa, enc = bvgSuave((T - S - .16) / 1.05);
    const chama = T < 0 && !B.dedo && B.alvo === 0 ? Math.pow(Math.max(0, Math.sin(t * 1.9)), 6) * 9 : 0; // de tempos em tempos o globo dá um pulinho: chama para deslizar
    // o globo sente tudo: o impulso do salto o empurra para baixo, o pouso o afunda e achata, e ele volta como mola pesada
    const imp = bvgBate(T - S, 13, 5), pou = bvgBate(T - P, 15, 5.5), ac = .07 * imp + .15 * pou; const sx = 1 + ac * .75, sy = 1 - ac; const brilho = .3 * Math.max(0, imp) + .5 * Math.max(0, pou);
    const r = bvgMix(bvgMix(G.r0, G.r1, p), G.rf, enc), x = G.x, y = bvgMix(bvgMix(G.y0, G.y1, p) - chama, G.cy, enc) + 16 * imp + G.rf * .3 * pou + (T > P + 1 ? Math.sin(t * 1.1) * 1.5 * bvgLim(T - P - 1) : 0);
    q('.bvg-bola').style.transform = `translate(${x - G.r1}px,${y - G.r1}px) scale(${r / G.r1 * sx},${r / G.r1 * sy})`;
    // de perto, recortado no vidro: chega à câmera e recua até o tamanho com que vai saltar
    const re = bvgSuave((T - BVG_T.recua) / .62), ch = bvgVai(T - .15, 6.2), perto = T > 0 && re < 1; const PG = 1.54 * 2 * G.r1; // tamanho dele junto da câmera
    if (dentro) { dentro.style.display = perto ? 'block' : 'none'; if (perto) dentro.style.transform = `translate(0,${bvgMix(G.r1 * 2.1, G.r1 * .1, ch) * (1 - re) + G.r1 * .34 * re}px) rotate(${bvgMix(bvgMix(24, 9, ch), 0, re)}deg) scale(${bvgMix(1 + .035 * bvgSuave((T - 1.1) / .9), G.eu / PG, re)})`; }
    if (T >= 0 && T < BVG_FIM) { const z = pose(T); [perto ? dentro : eu].forEach((el) => { const h = el && host(el); if (!h) return; h.setAttribute('data-scroll-suspended', ''); h.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: z })); }); }
    b.fill(0); let voando = false; const cede = (vx, vy, m) => { const d = (Math.hypot(vx - x, vy - y) - r) / (r * .34); return m * Math.exp(-d * d); }; // quanto o vidro estica quando alguém o atravessa
    voam.forEach((el, i) => { const meu = i === 6; const t0 = BVG_T.forma + BVG_T.passo * i; if (meu ? T < 0 || perto : T < t0) { el.style.display = 'none'; return; }
      let vx, vy, rot = 0, ex = 1, ey = 1, e = 1, m = .13;
      if (meu) {
        if (T < P) { voando = true; [vx, vy] = salto(T); const s = T - S, no = bvgLim(s / (P - S)), ab = bvgSuave((s + .34) / .3) * (1 - bvgLim(s / .07)), vel = s <= 0 ? 0 : s < BVG_T.sobe ? 1 - s / BVG_T.sobe : (s - BVG_T.sobe) / BVG_T.cai;
          ey = 1 - .17 * ab + .13 * vel * vel; ex = 1 + .12 * ab - .08 * vel * vel; vy += ab * G.eu * .1; e = 1 + .42 * Math.sin(Math.PI * no); rot = s > 0 ? -13 * Math.sin(Math.PI * Math.min(1, no * 1.25)) + 7 * Math.sin(Math.PI * bvgLim((no - .45) / .55)) : 0; // no alto do salto ele passa mais perto da câmera
          if (s <= 0) m = 0; }
        else { m = 0; const d = T - P, q0 = .3 * bvgBate(d, 17, 7.5); ey = 1 - q0; ex = 1 + q0 * .7; vx = G.x; vy = G.pouso + (y - G.cy) + r * (1 - sy) + G.rf - r + q0 * G.eu * .42; }
      } else { const f = G.f[i], d = T - t0, u = bvgVai(d, 4.5), v = 1 - u, a = bvgLim((d - BVG_T.dur) / 1.6); voando = voando || d < BVG_T.dur; [vx, vy] = arco(f, u); e = bvgMix(.3, 1, bvgSuave(u * 1.7)) + .2 * Math.sin(Math.PI * u) * u; // sai pequena de dentro, passa perto da câmera e assenta
        rot = -f.l * 46 * v * bvgLim(u * 5) + Math.sin(t * .6 + i) * 4 * a; ex = Math.cos(1.05 * v); vx += Math.sin(t * .7 + i * 1.7) * 4 * a; vy += Math.sin(t * .95 + i * 2.3) * 6 * a; }
      // o relevo do Cifrão (filtro SVG) é caro de refazer: as formas vão congeladas (só o navegador as move) e, no fim, uma de cada vez ganha vida
      if (T >= BVG_FIM || !meu) host(el).toggleAttribute('data-scroll-suspended', !(meu || (T > BVG_FIM && Math.floor(T / 2.6) % 6 === i)));
      el.style.display = 'block'; el.style.transform = `translate(${vx.toFixed(2)}px,${vy.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${(e * ex).toFixed(4)},${(e * ey).toFixed(4)})`;
      b.set([(vx - x) / r, (vy - y) / r, meu && T >= P ? .35 : 1, cede(vx, vy, m)], i * 4); });
    const tit = q('.bvg-tit'), dica = q('.bvg-dica'), some = bvgLim(1 - p * 1.7), volta = bvgSuave((T - S - .6) / .8); // o título some borrado enquanto o globo sobe e volta no lugar final
    const sobeT = T < S; tit.style.opacity = sobeT ? some : volta; tit.style.filter = (sobeT ? some : volta) > .99 ? 'none' : `blur(${((1 - (sobeT ? some : volta)) * 7).toFixed(1)}px)`; tit.style.transform = `translate(-50%,${sobeT ? G.H * .53 - p * 26 : G.ty + (1 - volta) * 14}px)`;
    dica.style.opacity = bvgLim(1 - p * 3.4); dica.style.transform = `translate(-50%,${y - r * .34}px)`; dica.style.visibility = p > .3 || T >= 0 ? 'hidden' : 'visible';
    // desenho do vidro: parado e pronto, um quadro sim, outro não
    B.par ^= 1; if (V && (B.par || voando || T < BVG_FIM + 1 || !dt)) V.desenha({ px: G.px, x, y, r, t: calmo ? 0 : t, q: bvgLim(p * 1.02), i: Math.pow(Math.sin(Math.PI * bvgLim(p, .001, .999)), .55) * (p > .02 ? 1 : p * 50), brilho, b, bc, sx, sy, peso: T >= P ? 1 : Math.max(0, 1 - Math.abs(S + BVG_T.sobe + BVG_T.cai - T) * 6) });
  };
  let ant = 0; const quadro = (agora) => { if (BVG !== B) return; if (!raiz.isConnected) return B.sai(); B.raf = requestAnimationFrame(quadro); const dt = Math.min(.034, (agora - (ant || agora)) / 1000); ant = agora;
    if (raiz.getBoundingClientRect().right < 4) return; B.passo(dt); B.desenha(dt); }; // rolou para outra tela: para de desenhar
  B.sobe = () => { if (B.T < 0) { B.alvo = 1; B.dedo = null; } };
  B.sai = () => { cancelAnimationFrame(B.raf); removeEventListener('resize', B.muda); if (BVG === B) BVG = null; if (V) { const x = V.gl.getExtension('WEBGL_lose_context'); V = null; if (x) x.loseContext(); } };
  B.muda = () => { B.mede(); B.desenha(0); }; addEventListener('resize', B.muda);
  B.pula = () => { B.p = B.alvo = 1; B.vp = 0; B.T = BVG_FIM + 2; raiz.classList.add('foi'); B.feitos = roteiro.length; pronto(); fim(); };
  // o dedo leva o globo; solto depois de um quarto do caminho, ou num puxão, ele segue sozinho
  raiz.addEventListener('pointerdown', (e) => { if (B.T >= 0 || B.alvo === 1) return; B.dedo = { y: e.clientY, p: B.p, u: e.clientY, tu: e.timeStamp, v: 0, m: 0 }; try { raiz.setPointerCapture(e.pointerId); } catch (x) { /* sintético */ } });
  raiz.addEventListener('pointermove', (e) => { const d = B.dedo; if (!d) return; const k = d.p + (d.y - e.clientY) / G.curso; B.p = k < 0 ? k * .25 : k > 1 ? 1 + (k - 1) * .2 : k; const h = Math.max(1, e.timeStamp - d.tu); d.v = bvgMix(d.v, (d.u - e.clientY) / h, .5); d.u = e.clientY; d.tu = e.timeStamp; d.m = Math.max(d.m, Math.abs(d.y - e.clientY)); });
  const larga = () => { const d = B.dedo; if (!d) return; B.dedo = null; B.vp = bvgLim(d.v * 1000 / G.curso, -3, 4); B.alvo = d.m < 8 || B.p > .25 || d.v > .35 ? 1 : 0; };
  raiz.addEventListener('pointerup', larga); raiz.addEventListener('pointercancel', larga); q('.bvg-dica').addEventListener('click', B.sobe); // teclado e leitor de tela
  B.mede(); if (calmo || bvgVisto) B.pula(); B.desenha(0); if (calmo) return; B.raf = requestAnimationFrame(quadro);
}
