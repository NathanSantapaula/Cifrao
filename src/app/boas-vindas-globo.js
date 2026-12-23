/* Abertura das boas-vindas do App (1ª tela do carrossel, boas-vindas.js): um globo de vidro limpo, como os botões de vidro do app, espera embaixo;
   deslizar para cima (ou tocar) o leva ao lugar final já pequeno, com um reflexo de cor correndo por dentro. O Cifrão aparece rápido nele, de perto,
   e já sai encolhendo para o tamanho certo; pousa em cima e o impacto empurra as outras formas para fora. As luzes no aro só acendem no fim.
   Tudo é física simples (gravidade, molas), sem brilhos nem enfeites (pedido do Nathan). No fim chama `fim` (rolagem automática).
   Camadas: .bvg-voo (o Cifrão vivo, recortado no globo enquanto está dentro, e as formas em imagem) e, por cima, o canvas WebGL (só o vidro).
   O Cifrão e as formas vestem a pele 3D (data-tres, src/mascote/cifrao-3d.js) e têm todos os gestos do mascote; até ela carregar, ou sem WebGL, valem o corpo
   em imagem com olhos vivos (data-corpo) e as formas em imagem (assets/img/formas, por scripts/formas3d.js).
   No lugar, a bolha flutua e o Cifrão fica em pé nela: o vidro cede de leve sob o pé (uPeso) e ele se equilibra. Tocar na bolha, nele ou numa forma
   faz cada um reagir (B.toca): molas de verdade, somadas ao movimento de sempre.
   Duas grandezas mandam: B.p (0 embaixo, 1 no lugar) e B.T (segundos desde que chegou; -1 antes). */
let BVG = null;
let bvgVisto = false; // já tocou nesta visita: voltar do cadastro mostra a cena pronta
// forma, cor, x (fração da largura), y (fração entre o logo e o globo), tamanho (fração da largura), lado por onde sai do globo
const BVG_FORMAS = [['moeda', '#FFC31F', .25, .2, .17, -1], ['coracao', '#FF3D7F', .86, .38, .175, 1], ['cadeado', '#8B5CF6', .13, .57, .165, -1],
  ['mais', '#00B8D9', .66, .09, .17, 1], ['balao', '#16C47F', .25, .95, .165, -1], ['seta', '#FF7A1A', .8, .84, .175, 1]];
const BVG_T = { salta: .95, sobe: .4, cai: .32, passo: .1, dur: 1.4 }; // segundos: salto, subida, queda, intervalo entre as formas, chegada de cada uma
BVG_T.pousa = BVG_T.salta + BVG_T.sobe + BVG_T.cai; BVG_T.forma = BVG_T.pousa + .04;
const BVG_FIM = BVG_T.forma + BVG_T.passo * (BVG_FORMAS.length - 1) + BVG_T.dur;
const BVG_PERTO = 1.5; // tamanho do Cifrão junto do vidro, em vezes do tamanho final
const bvgLim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const bvgMix = (a, b, k) => a + (b - a) * k;
const bvgSuave = (k) => { k = bvgLim(k); return k * k * (3 - 2 * k); };
const bvgBate = (t, f, a) => (t <= 0 ? 0 : Math.exp(-a * t) * Math.sin(f * t)); // resposta de uma mola a uma pancada
const bvgVai = (t, c) => (t <= 0 ? 0 : 1 - (1 + c * t) * Math.exp(-c * t)); // mola sem balanço: sai devagar, corre e freia
const bvgCor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const bvgHtml = (titulo) => {
  const img = (f) => `<img src="assets/img/formas/${f}.webp?v=2" alt="" decoding="async" draggable="false">`;
  return `<div class="bvg" data-glass-skip>
    <div class="bvg-logo" aria-hidden="true">${logoMarca()}</div>
    <div class="bvg-bola" aria-hidden="true"></div>
    <div class="bvg-voo" aria-hidden="true">${BVG_FORMAS.map(([f, c], i) => `<span class="bvg-v" style="--i:${i}">${img(f)}${img(f + '-pisca')}<span class="cifrao" data-tres data-frente data-sem-aviso data-scroll-suspended data-forma="${f}" style="--cif-body:${c};--cif-eyes:#fff"></span></span>`).join('')}</div>
    <div class="bvg-voo bvg-janela" aria-hidden="true"><span class="bvg-v bvg-eu"><span class="cifrao" data-tres data-frente data-sem-aviso data-scroll-suspended data-forma="cifrao"${bvCorpo('cifrao', '#FFFFFF')} style="--cif-body:#FFFFFF;--cif-eyes:#06122A"></span></span></div>
    <canvas class="bvg-gl" aria-hidden="true"></canvas>
    <h1 class="bvg-tit">${esc(titulo)}</h1>
    <button type="button" class="bvg-dica">Deslize para cima para conhecer</button></div>`;
};

const BVG_VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
/* o vidro, desenhado em coordenadas de raio e ângulo: parede grossa com fibras de luz, a janela de luz no alto (borda nítida, pontas curvas e um leque
   na direita), uma segunda lâmina por fora, a luz que se junta embaixo; mais a cor que escorre na subida (uQ, uI), em faixas presas entre a frente
   da onda e a parede, e, no fim, o reflexo de quem está em volta (uB, uLuz). O miolo é transparente: aparece o fundo da tela. */
const BVG_FS = `precision highp float;
uniform vec2 uRes,uC,uD;uniform float uR,uQ,uI,uPx,uLuz,uPeso;uniform vec4 uB[7];uniform vec3 uBc[7],uT;
float g(float d,float s){d/=s;return exp(-d*d);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float no(vec2 p,float N){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,N),b=mod(i.x+1.,N);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);} // ruído que fecha a volta
float volta(float a,float c){return mod(a-c+3.14159,6.28318)-3.14159;}
vec3 faixas(float d){ // da borda para dentro: escuro, ciano, azul, violeta, malva
  vec3 c=mix(vec3(.02,.12,.3),vec3(.27,.66,.98),ss(.0,.075,d));c=mix(c,vec3(.12,.32,.86),ss(.07,.2,d));c=mix(c,vec3(.36,.2,.82),ss(.18,.32,d));return mix(c,vec3(.6,.4,.6),ss(.3,.44,d));}
void main(){
  vec2 f=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y),p=(f-uC)/uR/uD;float r=length(p),aa=uPx/uR;
  // o vidro cede para fora na direção de quem o atravessa (uB.w)
  float ce=0.;if(r<1.4)for(int i=0;i<7;i++){if(uB[i].w>.002)ce+=uB[i].w*g(acos(clamp(dot(p,uB[i].xy)/max(r*length(uB[i].xy),1e-4),-1.,1.)),.46);}
  // sob o pé do Cifrão a parede afunda um pouco e sobe de leve em volta; tocada, a bolha inteira oscila no eixo do toque (uT)
  if(r<1.4){vec2 dp=p/max(r,1e-4);float pe=acos(clamp(dot(dp,uB[6].xy/max(length(uB[6].xy),1e-4)),-1.,1.)),ei=dot(dp,uT.xy);ce+=ss(.15,.8,r)*(uT.z*(2.*ei*ei-1.)-uPeso*(.052*g(pe,.2)-.007*g(pe-.46,.17)));}
  r/=1.+ce;p/=1.+ce;
  float ed=ss(1.+aa,1.-aa,r);if(ed<=0.){gl_FragColor=vec4(0.);return;}
  vec2 di=p/max(r,1e-4);float a=atan(di.y,di.x),tu=a/6.28318;
  float fino=clamp(uR/330.,.35,1.),bo=max(.007,aa*1.4); // bola pequena: fibras mais suaves, senão viram serrilhado
  float ond=.006*sin(a*3.+1.)+.004*sin(a*7.);
  float fa=no(vec2(tu*14.,(r+ond)*58.),14.),fb=no(vec2(tu*31.,(r-ond)*125.),31.),fib=mix(fa,fa*.55+fb*.6,fino);fib=fib*fib*1.7;
  // parede
  float par=ss(.84,.975,r)*(.1+.34*fib)+ss(.68,.95,r)*.07*(fa+.3);
  // janela de luz no alto: em ângulo, um domo de borda nítida; clara por fora, some para dentro
  float x=volta(a,-1.94)/.97,ax=min(abs(x),1.),topo=.752+.214*pow(max(1.-pow(ax,x<0.?7.:4.2),0.),.42);
  float ja=step(abs(x),1.)*ss(0.,bo,topo-r),lu=pow(clamp((r-.748)/.218,0.,1.),1.35);
  lu*=mix(.8,1.,ss(.882,.892,r))*(.9+.16*fa);lu+=.1*g(r-.79-.004*x,.004)+.07*g(r-.835,.003)+.16*g(topo-r-.006,.008);
  float leq=ss(.42,.52,x);lu*=mix(1.,.5+.75*no(vec2(tu*150.+r*9.,r*3.),150.),leq*fino);
  // segunda lâmina, por fora, separada por um fio escuro
  float y=volta(a,-2.02)/.74,la=step(abs(y),1.)*ss(0.,bo,.999-r)*ss(0.,bo,r-(.973+.026*pow(min(abs(y),1.),6.)))*mix(.98,.34,ss(-.75,.5,y))*(.75+.4*fa);
  float fio=g(r-.97,.0045+aa*.5)*step(abs(y),1.);
  // luz que atravessou e se juntou embaixo, um fio na parede da direita e dois pontos
  float z=volta(a,1.13)/1.12,em=ss(1.,.45,abs(z))*ss(.86,.955,r)*(.22+1.05*fib)*mix(1.15,.8,ss(-.6,.6,z));em+=ss(.0,.1,z+1.)*ss(-.35,-.8,z)*g(r-.955,.018)*.55;
  float di2=volta(a,-.35);float fi=g(r-.947-.012*sin(di2*3.),.0035+aa*.4)*ss(.75,.2,abs(di2))*.5+g(volta(a,-.09),.03)*g(r-.925,.013)*.42+g(volta(a,.17),.02)*g(r-.935,.012)*.2;
  float aro=g(1.-r-aa*1.6,.004+aa*1.1)*(.42+.3*max(-di.x,0.)+.35*max(di.y,0.));
  float lz=par*(1.-ja)+ja*lu*.98+la+em+fi+aro;lz*=1.-.6*fio;
  vec3 c=vec3(.9,.94,1.)*lz;float al=clamp(lz*.82,0.,1.);
  // a parede escurece de leve o que está atrás: é o que dá a espessura
  al+=(1.-al)*(.2*ss(.7,.97,r)+.14*fio+.3*min(uPeso,1.)*g(p.x,.42)*g(p.y+.9,.14));
  if(uI>.004){
    vec2 s=p*(1.+.1*pow(r,6.));float ro=mix(.3,1.55,uQ),yb=mix(-1.02,1.06,uQ),dn=length((s-vec2(0.,yb-ro))*vec2(1.-.12*(1.-uQ),1.))-ro,gr=mix(.42,1.25,uQ);
    float pw=(.945-r)*1.7,k=clamp(.5+.5*(pw-dn)/.16,0.,1.),dp=mix(pw,dn,k)-.16*k*(1.-k); // mínimo macio: as faixas acompanham a frente da onda e a parede, sem quina
    float co=ss(-.03,.085,dp)*ss(0.,.3+.35*uQ,gr-dn);co*=co*(3.-2.*co)*uI;
    vec3 ir=faixas(max(dp,0.)*mix(1.25,.92,uQ))*(1.+.12*ss(.86,.93,r)*fib);
    ir+=vec3(.12,.3,.42)*g(dp-.07,.03)*(1.-.5*abs(p.x)); // crista mais clara
    c=mix(c,ir+c*.35,co*(1.-.5*ja*lu));al=mix(al,1.,co*.9);
    float cr=uI*ss(.2,.5,uQ)*.55;c+=vec3(g(r-.952,.004),g(r-.956,.004),g(r-.961,.0045))*vec3(1.,.85,1.)*cr*ss(.3,-.6,di.y); // dispersão no fio de cima
  }
  if(uLuz>.004)for(int i=0;i<7;i++){
    if(uB[i].z<.01)continue;vec2 v=uB[i].xy;float dv=max(length(v),.001);vec2 u=v/dv,t=vec2(-u.y,u.x);float lg=.14+.18/dv,on=uB[i].z*uLuz*ss(.9,1.5,dv);
    c+=uBc[i]*on*(.62*g(r-.93,.04)*g(dot(di,t),lg)*step(0.,dot(di,u))+.22*g(r-.86,.05)*g(dot(di,t),lg*1.6)*step(dot(di,u),0.))*(.6+.7*fib);
  }
  gl_FragColor=vec4(min(c,vec3(1.))*ed,clamp(max(al,max(c.r,max(c.g,c.b))*.6),0.,1.)*ed);
}`;

function bvgVidro(cv) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return null;
  const V = gl.createProgram(); [[gl.VERTEX_SHADER, BVG_VS], [gl.FRAGMENT_SHADER, BVG_FS]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(V, h); });
  gl.linkProgram(V); if (!gl.getProgramParameter(V, gl.LINK_STATUS)) { console.warn('globo:', gl.getProgramInfoLog(V) || gl.getError()); return null; }
  const u = {}; ['uRes', 'uC', 'uR', 'uQ', 'uI', 'uPx', 'uLuz', 'uPeso', 'uD', 'uT', 'uB', 'uBc'].forEach((n) => { u[n] = gl.getUniformLocation(V, n); });
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(V, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(V); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.uniform1f(u.uPx, 1);
  return { gl, desenha(o) {
    const k = o.px; gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uRes, cv.width, cv.height); gl.uniform2f(u.uC, o.x * k, o.y * k); gl.uniform1f(u.uR, o.r * k); gl.uniform1f(u.uQ, o.q); gl.uniform1f(u.uI, o.i); gl.uniform1f(u.uLuz, o.luz); gl.uniform1f(u.uPeso, o.peso); gl.uniform3fv(u.uT, o.t); gl.uniform2f(u.uD, o.sx, o.sy);
    gl.uniform4fv(u.uB, o.b); gl.uniform3fv(u.uBc, o.bc); const l = o.r * 1.5 * k; gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(o.x * k - l), Math.floor(cv.height - o.y * k - l), Math.ceil(l * 2), Math.ceil(l * 2)); gl.drawArrays(gl.TRIANGLES, 0, 3); // só a área do globo
  } };
}

// liga a cena. pronto(): botões e título podem entrar; fim(): a animação acabou
function bvgLigar(raiz, pe, pronto, fim) {
  if (BVG) BVG.sai(); const q = (s) => raiz.querySelector(s); const cv = q('.bvg-gl'); const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const voam = [...raiz.querySelectorAll('.bvg-v')]; const eu = voam[6], cif = eu.firstElementChild, janela = q('.bvg-janela'); const B = BVG = { raiz, p: 0, vp: 0, T: -1, t: 0, alvo: 0, feitos: 0, raf: 0, par: 0,
    agita: 0, bx: [0, 0], by: [0, 0], onda: [0, 0], eixo: [0, 1], pulo: [0, 0], cede: [0, 0], incl: [0, 0], f: BVG_FORMAS.map(() => ({ x: [0, 0], y: [0, 0], g: [0, 0], q: [0, 0] })) }; // toques: cada mola é [valor, velocidade]
  // o Cifrão 3D entra assim que carrega, nunca no meio do voo (compilar ali travaria a cena)
  const formas = voam.slice(0, 6).map((el) => el.querySelector('.cifrao')); let livre = false; // os gestos ficam presos durante a cena e soltos depois dela
  let V = null; try { V = bvgVidro(cv); } catch (e) { /* sem WebGL */ } if (!V) raiz.classList.add('sem-gl'); cv.addEventListener('webglcontextlost', () => { V = null; raiz.classList.add('sem-gl'); });
  raiz.querySelectorAll('img').forEach((i) => { if (i.decode) i.decode().catch(() => {}); }); // prontas antes da hora de sair
  const b = new Float32Array(28), bc = new Float32Array(21); BVG_FORMAS.forEach(([, c], i) => bc.set(bvgCor(c), i * 3)); bc.set([.9, .95, 1], 18);
  let G = null;
  // medidas: tudo acima dos botões; o título encosta nos pontos e o globo fica logo acima dele. O canvas leva o tamanho em px, para nunca esticar entre uma medida e outra
  B.mede = () => {
    const W = raiz.clientWidth, H = raiz.clientHeight; if (!W || !H) return; const px = Math.min(2.5, devicePixelRatio || 1); cv.width = Math.round(W * px); cv.height = Math.round(H * px); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const tit = q('.bvg-tit'), logo = q('.bvg-logo'); const topo = logo.offsetTop + logo.offsetHeight + 14; const ty = H - pe.offsetHeight - tit.offsetHeight - 14; const rf = bvgLim((ty - topo) * .125, 32, 54), cy = ty - 22 - rf; const w = Math.min(W, 460);
    const eu1 = Math.min(rf * 2.05, (cy - rf - topo) * .52); const y0 = H * .735 + w * .54;
    G = { W, H, w, px, topo, ty, x: W / 2, r0: w * .54, y0, rf, cy, eu: eu1, curso: y0 - cy };
    q('.bvg-bola').style.width = q('.bvg-bola').style.height = rf * 2 + 'px'; const ex = (W - w) / 2;
    G.f = BVG_FORMAS.map(([, , x, y, s, l]) => ({ x: ex + x * w, y: bvgMix(topo + s * w / 2, cy, y), s: s * w, l }));
    voam.forEach((el, i) => { const s = i < 6 ? G.f[i].s : eu1 * 1.2; el.style.width = el.style.height = s + 'px'; el.style.margin = `${-s / 2}px 0 0 ${-s / 2}px`; }); G.pouso = cy - rf - eu1 * .43;
  };
  // cada forma: empurrada por dentro do vidro, sai num arco e freia até o lugar
  const arco = (f, u) => { const v = 1 - u, dx = f.x - G.x, cx = G.x + dx * .62, cy = Math.min(f.y, G.cy) - 24 - Math.abs(dx) * .3; return [v * v * G.x + 2 * v * u * cx + u * u * f.x, v * v * G.cy + 2 * v * u * cy + u * u * f.y]; };
  // cada som sai no instante do movimento (sons.js; arquivos em assets/sons)
  const som = (n) => () => { if (typeof basSom === 'function') basSom('ab-' + n); }; if (!calmo && !bvgVisto && window.basSomPrepara) basSomPrepara('abertura');
  const roteiro = [[.02, som('surge')], [.35, () => pronto()], [BVG_T.salta, som('salta')], [BVG_T.pousa, som('pousa')], ...BVG_FORMAS.map((_, i) => [BVG_T.forma + BVG_T.passo * i + .06, som('f' + i)]), [BVG_FIM - .7, som('marca')], [BVG_FIM + .1, () => fim()]];
  // pose do Cifrão durante a cena: encara a câmera, pisca, olha para onde vai, fecha os olhos no impacto e acompanha as formas saindo
  const pisca = (T, t) => Math.max(0, 1 - Math.abs(T - t) / .08);
  const pose = (T) => { const S = BVG_T.salta, P = BVG_T.pousa, sobe = bvgLim((T - S) / .1) * (1 - bvgSuave((T - S - .22) / .22)), cai = bvgSuave((T - S - .38) / .2) * (1 - bvgSuave((T - P) / .3)), v = T > P + .1 ? Math.sin((T - P - .1) * 3.6) * Math.exp(-(T - P) * 1.1) : 0, w = Math.min(1, pisca(T, .66) + pisca(T, P + .03) * 1.2);
    return { yaw: .16 * (1 - bvgVai(T, 9)) - .3 * v, pitch: -.2 * sobe + .22 * cai, gazeX: -.034 * v, gazeY: -.026 * sobe + .034 * cai - .012 * Math.abs(v), leftWink: w, rightWink: w, eyeScaleX: 1 + .08 * sobe, leftEyeScaleY: 1 + .06 * sobe, rightEyeScaleY: 1 + .06 * sobe }; };

  const mola = (m, k, c, dt) => { m[1] += (-k * m[0] - c * m[1]) * dt; m[0] += m[1] * dt; };
  // só salta de pé na bolha, empurrando-a para baixo; tocado no ar, guarda a vontade e salta de novo quando pousar
  const salta = (v) => { const j = B.pulo; if (j[0] > 0) { B.quer = [v, B.t]; return; } j[1] = v; B.by[1] += v * .12; B.cede[1] += v / 35; };
  // o que os toques puseram em movimento; o Cifrão que saltou cai de volta e empurra a bolha ao pousar
  const molas = (dt) => {
    mola(B.bx, 55, 6.5, dt); mola(B.by, 55, 6.5, dt); mola(B.onda, 380, 6, dt); mola(B.cede, 420, 15, dt); mola(B.incl, 70, 6.5, dt); B.f.forEach((f) => { mola(f.x, 60, 7, dt); mola(f.y, 60, 7, dt); mola(f.g, 75, 6, dt); mola(f.q, 330, 10, dt); });
    const j = B.pulo; if (j[0] > 0 || j[1] > 0) { j[1] -= 1150 * dt; j[0] += j[1] * dt; if (j[0] <= 0) { const v = -j[1]; j[0] = 0; j[1] = v > 110 ? v * .3 : 0; if (B.quer && B.t - B.quer[1] < .3) salta(B.quer[0]); B.quer = null; B.by[1] += v * .28; B.cede[1] += v * .05; if (v > 110) { B.eixo = [0, 1]; B.onda[1] -= v * .004; } } }
  };
  // toque num ponto da tela (coordenadas da cena): quem estiver mais perto reage, e o Cifrão olha para lá
  B.toca = (x, y) => {
    if (!G || B.T < BVG_FIM - .6 || !B.lug) return false; const r = G.rf, bx = B.lug.x, by = B.lug.y; const ex = (n, quem) => { try { window.Cifrao.expressao(quem || cif, n); } catch (e) { /* sem mascote */ } }; const sorte = (L) => L[Math.floor(Math.random() * L.length)];
    const i = G.f.findIndex((f) => Math.hypot(x - f.x, y - f.y) < Math.max(26, f.s * .62)); const olha = () => { B.olhaEm = B.t + 2.6; cif.dispatchEvent(new CustomEvent('cifrao:olhar', { detail: { x: x + raiz.getBoundingClientRect().left, y: y + raiz.getBoundingClientRect().top, corpo: .5 } })); };
    if (i >= 0) { const f = B.f[i], g = G.f[i], dx = g.x - x, dy = g.y - y, d = Math.max(8, Math.hypot(dx, dy)); f.x[1] += dx / d * 95; f.y[1] += dy / d * 60 - 70; f.g[1] += (dx >= 0 ? 1 : -1) * 150; f.q[1] -= 3.4; som('f' + i)(); olha(); ex(sorte(window.Cifrao ? Cifrao.FORMAS[BVG_FORMAS[i][0]].gestos : ['feliz']), formas[i]);
      const el = voam[i]; el.classList.add('toca'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('toca'), 420); }
    else if (Math.abs(x - B.eu.x) < G.eu * .42 && Math.abs(y - B.eu.y) < G.eu * .52) { salta(150); B.incl[1] += (x < bx ? 1 : -1) * 45; ex(sorte(['cocegas', 'piscadela', 'feliz', 'timido', 'apaixonado', 'risada', 'danca', 'aceno', 'brilha', 'carinho', 'wink', 'estrelinha', 'estrelinha-esq', 'ei'])); if (typeof basSom === 'function') basSom('cifrao'); }
    else if (Math.hypot(x - bx, y - by) < r * 1.12) { const dx = x - bx, dy = y - by, d = Math.max(6, Math.hypot(dx, dy)); B.eixo = [dx / d, dy / d]; B.onda[1] -= 1.5; B.bx[1] -= dx / r * 60; B.by[1] += 34 - dy / r * 40; salta(175); B.incl[1] += dx / r * 60; olha(); if (typeof basSom === 'function') basSom('bolha'); }
    else return false;
    B.agita = B.t + 2; if (typeof basVibra === 'function') basVibra(8); return true;
  };

  B.passo = (dt) => {
    B.t += dt; if (B.T > BVG_T.pousa) for (let k = 0; k < 2; k++) molas(dt / 2); // meio passo: molas duras não disparam num quadro lento
    if (B.T < 0) {
      if (!B.dedo) { B.vp += ((B.alvo - B.p) * 70 - B.vp * 14.5) * dt; B.p += B.vp * dt; }
      if (!B.dedo && B.alvo === 1 && B.p > .93) { B.T = 0; bvgVisto = true; raiz.classList.add('foi'); }
    } else { B.T += dt; B.vp += ((1 - B.p) * 70 - B.vp * 14.5) * dt; B.p += B.vp * dt; while (B.feitos < roteiro.length && B.T >= roteiro[B.feitos][0]) roteiro[B.feitos++][1](); }
  };
  B.desenha = (dt) => {
    if (!G) return; const { T, t } = B; const p = B.p, S = BVG_T.salta, P = BVG_T.pousa, s = T - S;
    // ao abrir, a bolha sobe de fora da tela com peso, passa um nada do lugar e assenta; os textos vêm depois dela
    const e0 = B.pronta ? 9 : t - .2, entra = e0 <= 0 ? 0 : 1 - Math.exp(-4.6 * e0) * (Math.cos(3.4 * e0) + 1.35 * Math.sin(3.4 * e0)), texto = bvgSuave((e0 - .55) / .6);
    const chama = T < 0 && e0 > 2.2 && !B.dedo && B.alvo === 0 ? Math.pow(Math.max(0, Math.sin(t * 1.9)), 6) * 9 : 0; // de tempos em tempos o globo dá um pulinho: chama para deslizar
    // o globo sente tudo: o impulso do salto o empurra para baixo, o pouso o afunda e achata, e ele volta como mola pesada
    const imp = bvgBate(s, 15, 6), pou = bvgBate(T - P, 16, 6), ac = .07 * imp + .15 * pou + .035 * bvgBate(e0 - .5, 11, 4.5), sx = 1 + ac * .75, sy = 1 - ac;
    const sol = bvgSuave((T - P - .7) / 1.8); // solta no ar: flutua devagar, nunca no mesmo caminho, e respira como bolha
    const r = bvgMix(G.r0, G.rf, p), x = G.x + (Math.sin(t * .62) * 3.4 + Math.sin(t * 1.07 + 1) * 1.2) * sol + B.bx[0], y = bvgMix(G.y0, G.cy, p) + (1 - entra) * (G.H - G.y0 + G.r0 + 24) - chama + 7 * imp + G.rf * .26 * pou + (Math.sin(t * 1.15) * 4.6 + Math.sin(t * .47 + 2) * 1.8) * sol + B.by[0]; B.lug = { x, y };
    const peso = T < P ? 0 : B.pulo[0] > .5 ? 0 : bvgLim(1 + 4 * bvgBate(T - P, 14, 5) + B.cede[0] * 4 - Math.sin(t * 1.15) * .16 * sol, 0, 1.7); // quanto o pé afunda o vidro: mais no pouso e quando a bolha sobe
    const respira = Math.sin(t * 1.9) * .011 * sol, onda = [B.eixo[0], B.eixo[1], bvgLim(B.onda[0], -.1, .1)]; if (Math.abs(onda[2]) < .012) { onda[0] = 0; onda[1] = 1; onda[2] = Math.abs(B.onda[1]) > .15 ? B.onda[0] : respira; }
    if (!V) q('.bvg-bola').style.transform = `translate(${x - G.rf}px,${y - G.rf}px) scale(${r / G.rf * sx},${r / G.rf * sy})`;
    b.fill(0); const cede = (vx, vy, m) => { const d = (Math.hypot(vx - x, vy - y) - r) / (r * .42); return m * Math.exp(-d * d); }; // quanto o vidro estica quando alguém o atravessa
    // o Cifrão: aparece de perto, recortado no globo; no salto o recorte se abre por cima e ele já sai encolhendo; cai e pousa com peso
    if (T < BVG_FIM) { cif.setAttribute('data-scroll-suspended', ''); cif.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: pose(T) })); }
    else { if (!livre) { livre = true; [cif, ...formas].forEach((h) => h.removeAttribute('data-scroll-suspended')); B.olhaEm = t + 1.2; }
      if (t > B.olhaEm) { const f = G.f[Math.floor(Math.random() * 6)], c = raiz.getBoundingClientRect(); cif.dispatchEvent(new CustomEvent('cifrao:olhar', { detail: { x: f.x + c.left, y: f.y + c.top, corpo: .6 } })); B.olhaEm = t + 2.4 + Math.random() * 3; } } // olha para quem está em volta
    { const ch = bvgVai(T, 13), ab = bvgSuave((s + .15) / .13) * (1 - bvgLim(s / .06)), y1 = G.cy + G.rf * .12, alto = G.pouso - G.eu * .5; let vx = x, vy, ex = 1, ey = 1, rot = 0, e = 1, m = 0;
      if (T < P) { const k = bvgLim(s / BVG_T.sobe), c = bvgLim((s - BVG_T.sobe) / BVG_T.cai), vel = s <= 0 ? 0 : c > 0 ? c : 1 - k;
        vy = s <= 0 ? y1 + G.rf * 2.3 * (1 - ch) + ab * G.rf * .1 + (y - G.cy) : c > 0 ? alto + (G.pouso - alto) * c * c : alto + (y1 + G.rf * .1 - alto) * (1 - k) * (1 - k);
        e = bvgMix(BVG_PERTO, 1, bvgSuave(s / (BVG_T.sobe * 1.05))); ey = 1 - .06 * ab + .1 * vel * vel; ex = 1 + .05 * ab - .06 * vel * vel; rot = bvgMix(bvgMix(24, 9, ch), 0, bvgSuave(s / .5)); m = s > 0 ? .12 : 0; }
      else { const d = T - P, q0 = .3 * bvgBate(d, 18, 8); ey = 1 - q0; ex = 1 + q0 * .7; vy = G.pouso + (y - G.cy) + r * (1 - sy) + G.rf - r + q0 * G.eu * .42;
        // em pé na bolha: o pé anda um nada pela curva, o corpo gira em volta do pé e se inclina para se equilibrar
        const fi = (Math.sin(t * .62 + .5) * .035 + .02) * sol, h = G.eu * .43, q1 = bvgLim(B.cede[0], -.2, .2); rot = (-1.6 + Math.sin(t * .9) * 1.9 - Math.cos(t * .62) * 1.1) * sol + bvgLim(B.incl[0], -9, 9); const a = rot * Math.PI / 180;
        ey -= q1; ex += q1 * .7; vx = x + r * Math.sin(fi) + h * Math.sin(a); vy += r * (1 - Math.cos(fi)) + h * (1 - Math.cos(a)) + q1 * h + (G.rf * .052 * peso + 1.1) * sol - B.pulo[0]; }
      B.eu = { x: vx, y: vy }; e /= 1.2; eu.style.transform = `translate(${vx.toFixed(2)}px,${vy.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${(e * ex).toFixed(4)},${(e * ey).toFixed(4)})`;
      const abre = s / .16; const X = x.toFixed(1), Y = y.toFixed(1), R = Math.max(1, r - 1).toFixed(1); let rec = 'none';
      if (T < 0) rec = `circle(1px at ${X}px ${Y}px)`; // já desenhado antes de aparecer, para não travar na entrada
      else if (abre <= 0) rec = `circle(${R}px at ${X}px ${Y}px)`;
      else if (abre < 1) { const k = abre * abre; const ux = r + k * G.W * .6, uy = r + k * G.H * .6; rec = `path("M${(x - r).toFixed(1)} ${Y}A${R} ${R} 0 0 0 ${(x + r).toFixed(1)} ${Y}L${(x + ux).toFixed(1)} ${Y}A${ux.toFixed(1)} ${uy.toFixed(1)} 0 0 0 ${(x - ux).toFixed(1)} ${Y}Z")`; }
      if (B.rec !== rec) { B.rec = rec; janela.style.webkitClipPath = janela.style.clipPath = rec; }
      if (T > 0) b.set([(vx - x) / r, (vy - y) / r, T >= P ? .35 : 0, cede(x, vy, m)], 24); }
    voam.forEach((el, i) => { if (i === 6) return; const d = T - BVG_T.forma - BVG_T.passo * i; if (d < 0) { if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden'; return; }
      const f = G.f[i], u = bvgVai(d, 5.2), v = 1 - u, a = bvgLim((d - BVG_T.dur) / 1.6); let [vx, vy] = arco(f, u); const e = bvgMix(.3, 1, bvgSuave(u * 1.7)) + .16 * Math.sin(Math.PI * u) * u; // sai pequena de dentro, passa perto da câmera e assenta
      const rot = -f.l * 46 * v * bvgLim(u * 5) + Math.sin(t * .6 + i) * 4 * a; vx += Math.sin(t * .7 + i * 1.7) * 4 * a; vy += Math.sin(t * .95 + i * 2.3) * 6 * a;
      const k = B.f[i], q2 = bvgLim(k.q[0], -.22, .22); vx += k.x[0]; vy += k.y[0];
      if (el.style.visibility) el.style.visibility = ''; el.style.transform = `translate(${vx.toFixed(2)}px,${vy.toFixed(2)}px) rotate(${(rot + k.g[0]).toFixed(2)}deg) scale(${(e * Math.cos(1.05 * v) * (1 - q2 * .7)).toFixed(4)},${(e * (1 + q2)).toFixed(4)})`;
      b.set([(vx - x) / r, (vy - y) / r, 1, cede(vx, vy, .12)], i * 4); });
    const tit = q('.bvg-tit'), dica = q('.bvg-dica'), some = bvgLim(1 - p * 2.2), volta = bvgSuave((T - .3) / .55), sobeT = T < 0; // o título some borrado enquanto o globo sobe e volta no lugar final
    const o = sobeT ? some * texto : volta; if (B.o !== o || !dt) { B.o = o; tit.style.opacity = o; tit.style.filter = o > .99 || o < .01 ? 'none' : `blur(${((1 - o) * 7).toFixed(1)}px)`; tit.style.transform = `translate(-50%,${sobeT ? G.H * .53 - p * 26 + (1 - texto) * 14 : G.ty + (1 - volta) * 14}px)`; }
    dica.style.opacity = bvgLim(1 - p * 3.4) * bvgSuave((e0 - 1) / .6); dica.style.transform = `translate(-50%,${y - r * .34}px)`; dica.style.visibility = p > .3 || T >= 0 ? 'hidden' : 'visible';
    // desenho do vidro: parado e pronto, um quadro sim, outro não
    B.par ^= 1; if (V && (B.par || T < BVG_FIM + 1 || t < B.agita || !dt)) V.desenha({ px: G.px, x, y, r, q: bvgLim(p * 1.02), i: Math.pow(Math.sin(Math.PI * bvgLim(p, .001, .999)), .7) * bvgLim(p * 8), luz: bvgSuave((T - BVG_FIM + .7) / 1.4), b, bc, sx, sy, t: onda, peso });
  };
  let ant = 0; const quadro = (agora) => { if (BVG !== B) return; if (!raiz.isConnected) return B.sai(); B.raf = requestAnimationFrame(quadro); const dt = Math.min(.034, (agora - (ant || agora)) / 1000); ant = agora;
    if (raiz.getBoundingClientRect().right < 4 || raiz.closest('.bv-para')) { if (livre) { livre = false; [cif, ...formas].forEach((h) => h.setAttribute('data-scroll-suspended', '')); } return; } B.passo(dt); B.desenha(dt); }; // rolou para outra tela: para de desenhar
  const vai = () => { B.alvo = 1; if (!B.cantou) { B.cantou = true; setTimeout(som('sobe'), 70); } }; // o iPhone só libera o áudio quando o dedo sai da tela
  B.sobe = () => { if (B.T < 0) { vai(); B.dedo = null; } };
  B.muda = () => { B.mede(); B.desenha(0); }; const ro = new ResizeObserver(B.muda); // a barra do Safari muda a altura no meio da cena: mede de novo pelo tamanho de verdade
  B.sai = () => { cancelAnimationFrame(B.raf); ro.disconnect(); if (BVG === B) BVG = null; if (V) { const x = V.gl.getExtension('WEBGL_lose_context'); V = null; if (x) x.loseContext(); } };
  B.pula = () => { B.pronta = true; B.p = B.alvo = 1; B.vp = 0; B.T = BVG_FIM + 2; raiz.classList.add('foi'); B.feitos = roteiro.length; pronto(); fim(); };
  // o dedo leva o globo; solto depois de um quarto do caminho, ou num puxão, ele segue sozinho
  raiz.addEventListener('pointerdown', (e) => { if (B.T >= 0 || B.alvo === 1) return; B.dedo = { y: e.clientY, p: B.p, u: e.clientY, tu: e.timeStamp, v: 0, m: 0 }; try { raiz.setPointerCapture(e.pointerId); } catch (x) { /* sintético */ } });
  raiz.addEventListener('pointermove', (e) => { const d = B.dedo; if (!d) return; const k = d.p + (d.y - e.clientY) / G.curso; B.p = k < 0 ? k * .25 : k > 1 ? 1 + (k - 1) * .1 : k; const h = Math.max(1, e.timeStamp - d.tu); d.v = bvgMix(d.v, (d.u - e.clientY) / h, .5); d.u = e.clientY; d.tu = e.timeStamp; d.m = Math.max(d.m, Math.abs(d.y - e.clientY)); });
  const larga = () => { const d = B.dedo; if (!d) return; B.dedo = null; B.vp = bvgLim(d.v * 1000 / G.curso, -3, 4); if (d.m < 8 || B.p > .25 || d.v > .35) vai(); else B.alvo = 0; };
  raiz.addEventListener('pointerup', larga); raiz.addEventListener('pointercancel', larga); q('.bvg-dica').addEventListener('click', B.sobe); // teclado e leitor de tela
  raiz.addEventListener('click', (e) => { const c = raiz.getBoundingClientRect(); B.toca(e.clientX - c.left, e.clientY - c.top); });
  B.mede(); if (calmo || bvgVisto) B.pula(); B.desenha(0); [raiz, pe, q('.bvg-tit')].forEach((el) => ro.observe(el)); if (calmo) return; B.raf = requestAnimationFrame(quadro);
}
