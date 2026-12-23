/* A cena do onboarding: o Cifrão gigante em 3D (WebGL, Three.js do sonhos-3d.js), o clima atrás dele e a poeira de luz, num canvas só.
   Quem conduz é onboarding.js: oncCria(canvas) devolve { pose, clima, olha, expr, fala, some, salta, perto, acorda, fim } ou null (sem WebGL: vale o desenho em SVG).
   A malha vem pronta (assets/3d/cifrao.bin, gerada do contorno do mascote por scripts/cifrao3d.py). `some` de 0 a 1 desfaz o corpo em luz a partir das bordas, e o rosto fica por último. */
'use strict';
// fundo de cima para baixo [a, b, c], luz atrás dele, contorno do corpo, cor da borda que se desfaz
const ONC_CLIMA = {
  escuro: ['#010207', '#010207', '#010207', '#0b1a8f', '#1c3cf0', '#8fdcff'], azul: ['#02040f', '#050a36', '#02040f', '#1c3cf0', '#8fb4ff', '#8fdcff'],
  fundo: ['#02040f', '#030720', '#02040f', '#1a2fb8', '#7f9dff', '#8fdcff'], brasa: ['#050206', '#1a060d', '#050206', '#c8340f', '#ff9a5c', '#ff7a2e'],
  vira: ['#02040f', '#04203c', '#02040f', '#12b09c', '#9ff5e2', '#6ff0d8'], ouro: ['#02040f', '#050a36', '#02040f', '#2a4af0', '#ffcf7a', '#ffd98a'] };
const ONC_EXPR = { calmo: [1, 0, 0], curioso: [1.06, 0, .08], atento: [1.1, 0, 0], serio: [.62, 0, -.16], triste: [1, 0, 0], chora: [1, 0, 0], feliz: [1, 1, 0], surpreso: [1.18, 0, .04], dormindo: [.05, 0, 0] }; // o que fica no rosto: abertura, sorriso, pálpebra
// o gesto que cada expressão nova dispara, e os de quando ele espera a pessoa responder (nomes de cifrao.js; sem giros: ele está encostado no canto)
const ONC_GESTO = { curioso: ['espreita', 'revira'], atento: ['notice', 'ei'], serio: ['conta'], feliz: ['feliz', 'milestone', 'wink'], surpreso: ['uau'],
  espera: { calmo: ['wink', 'espreita', 'revira', 'hop', 'cantarola', 'piscada-dupla', 'estica'], curioso: ['espreita', 'wink', 'revira', 'ei'], atento: ['espreita', 'ei', 'piscada-dupla'], feliz: ['wink', 'brilha', 'cantarola', 'piscada-dupla'], serio: ['espreita'], triste: [''], chora: [''], dormindo: [''] } }; // choro só na conta dos 10 anos que assusta; cambalhota só no acordo fechado
// os dois visuais aprovados pelo Nathan: 'massinha' (fosco, sombra azul-lilás, o oficial, igual ao de cifrao-3d.js) e 'brilho' (porcelana com luz de estúdio)
const ONC_VISUAL = 'massinha';
let ONC_MALHA = null;
const oncMalha = () => ONC_MALHA || (ONC_MALHA = fetch('assets/3d/cifrao.bin?v=2').then((r) => { if (!r.ok) throw new Error('malha'); return r.arrayBuffer(); }).catch((e) => { ONC_MALHA = null; throw e; }));
const oncPrepara = () => Promise.all([o3Biblioteca(), oncMalha()]); // chamada antes da hora pelas boas-vindas: a conversa começa sem espera
const ONC_RUIDO = `float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
async function oncCria(cv, calmo) {
  let T, ab; try { [T, ab] = await oncPrepara(); } catch (e) { return null; }
  let R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.3; let dpr = Math.min(window.devicePixelRatio || 1, 2.5); R.setPixelRatio(dpr);
  const cena = new T.Scene(); const cam = new T.PerspectiveCamera(30, 1, .1, 40); cam.position.z = 6; const MEIA = 6 * Math.tan(Math.PI / 12); // meia altura vista em z = 0
  const cor = (h) => new T.Color(h), U = { t: { value: 0 }, some: { value: 0 }, luz: { value: 0 }, asp: { value: 1 }, foco: { value: new T.Vector2(.5, .5) }, forca: { value: 0 }, a: { value: cor('#010208') }, b: { value: cor('#010208') }, c: { value: cor('#02040f') }, d: { value: cor('#050a36') }, aro: { value: cor('#1c3cf0') }, bra: { value: cor('#8fdcff') } };
  const CORES = ['a', 'b', 'c', 'd', 'aro', 'bra'];

  /* fundo: degradê que respira, a luz atrás do corpo e raios largos; o ruído no fim evita as faixas do degradê escuro */
  const fundo = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}',
    fragmentShader: `precision highp float;varying vec2 v;uniform float t,luz,asp,forca;uniform vec2 foco;uniform vec3 a,b,c,d;${ONC_RUIDO}
      void main(){vec2 p=vec2(v.x*asp,v.y);float n=.5+.25*sin(p.x*3.1+t*.17+sin(p.y*2.7-t*.11)*1.3)+.25*sin(p.y*4.3-t*.13+p.x*2.);float y=v.y+(n-.5)*.34+sin(p.x*2.2+t*.13)*.05;vec3 k=mix(c,b,smoothstep(-.12,.5,y));k=mix(k,a,smoothstep(.36,.96,y));
      vec2 q=p-vec2(foco.x*asp,foco.y);float r=length(q);float an=atan(q.y,q.x);float raio=.72+.28*(.5+.5*sin(an*5.+t*.3+sin(an*3.-t*.2)*1.4));k+=d*(exp(-r*r*6.5)*.6+exp(-r*2.9)*.34*raio)*(.55+forca*.75);
      vec2 h=vec2(-.42,-.907);float ao=dot(q,h),ac=q.x*h.y-q.y*h.x;k+=d*smoothstep(.0,.5,ao)*exp(-ac*ac/(.012+ao*ao*.11))*exp(-ao*1.5)*(.3+forca*.3);k*=mix(.12,1.,luz);k+=(hh(vec3(gl_FragCoord.xy,fract(t)))-.5)/170.;gl_FragColor=vec4(k,1.);}` }));
  fundo.frustumCulled = false; fundo.renderOrder = -10; cena.add(fundo);

  /* o corpo */
  const [nv, ni] = new Uint32Array(ab, 0, 2), p16 = new Int16Array(ab, 8, nv * 3), n8 = new Int8Array(ab, 8 + nv * 6, nv * 3), ix = new Uint16Array(ab, ab.byteLength - ni * 2, ni);
  const geo = new T.BufferGeometry(), pos = Float32Array.from(p16, (x, i) => x / 32767 * (i % 3 === 2 ? Cif3D.FINO : 1)); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(Float32Array.from(n8, (x) => x / 127), 3)); geo.setIndex(new T.BufferAttribute(ix, 1));
  const VERT = 'varying vec3 vO,vN,vP;void main(){vO=position;vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}';
  // MASSINHA: acabamento próprio e leve, fosco com sombra lilás, igual ao da página inicial
  const massinha = () => new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, vertexShader: VERT, fragmentShader: `precision highp float;varying vec3 vO,vN,vP;uniform float t,some,luz,forca;uniform vec3 aro,bra,c,d;${ONC_RUIDO}
    void main(){float borda=0.;if(some>.001){float q=length((vO.xy-vec2(-.04,.21))*vec2(1.,.82))*.62+(ru(vO*7.)*.7+ru(vO*19.)*.3)*.34;float f=1.12-some*1.02;if(q>f)discard;borda=smoothstep(f-.075,f,q);}
    vec3 n=normalize(gl_FrontFacing?vN:-vN),v=normalize(-vP),l=normalize(vec3(-.42,.62,.66));float w=dot(n,l)*.5+.5,fr=pow(1.-max(dot(n,v),0.),2.4),lado=smoothstep(-.35,.8,n.x);
    vec3 k=mix(vec3(.5,.5,.9),vec3(.99,.99,1.),smoothstep(.12,.97,w));k*=1.-fr*(1.-lado)*vec3(.3,.27,.08);k=mix(k,vec3(1.),pow(max(dot(n,normalize(l+v)),0.),26.)*.75);k=mix(k,d*.6+vec3(.3,.34,.42),pow(max(-n.y,0.),2.2)*.72);
    k+=aro*fr*(lado*.42+forca*.5);k=mix(k*(1.-borda*.7),bra,borda*borda);if(!gl_FrontFacing)k=mix(k*.7,bra,.35);
    gl_FragColor=vec4(k*(.03+.97*luz)+aro*fr*.35*(1.-luz)*luz*4.,1.);}` });
  // BRILHO: porcelana com quatro luzes (sem mapa de reflexos: dava o mesmo visual e custava 40% a mais por quadro)
  const LUZ = [new T.DirectionalLight(0xffffff, 1.5), new T.DirectionalLight(0x5b7cff, 3), new T.DirectionalLight(0x1428f5, 1.1), new T.HemisphereLight(0xd9e2ff, 0x0b1a8f, .72)]; LUZ[0].position.set(-2.4, 3.6, 4.5); LUZ[1].position.set(3.5, .5, -2.5); LUZ[2].position.set(0, -4, 2);
  const brilho = () => { cena.add(...LUZ); const m = new T.MeshStandardMaterial({ color: cor('#eef1ff').convertSRGBToLinear(), roughness: .62, side: T.DoubleSide });
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uS: U.some, uL: U.luz, uA: U.aro, uB: U.bra });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;uniform float uS,uL;uniform vec3 uA,uB;${ONC_RUIDO}`)
        .replace('#include <clipping_planes_fragment>', 'float bordaS=0.;if(uS>.001){float q=length((vO.xy-vec2(-.04,.21))*vec2(1.,.82))*.62+(ru(vO*7.)*.7+ru(vO*19.)*.3)*.34;float f=1.12-uS*1.02;if(q>f)discard;bordaS=smoothstep(f-.075,f,q);}')
        .replace('#include <emissivemap_fragment>', 'float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=uA*uA*fr*1.15*uL+uB*uB*(bordaS*bordaS*3.2);diffuseColor.rgb*=mix(1.,.2,bordaS)*uL*mix(vec3(1.),vec3(.68,.67,1.),smoothstep(.3,-.9,normal.y));')
        .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', 'gl_FragColor = vec4( outgoingLight*mix(.02,1.,uL), diffuseColor.a );'); }; return m; };
  const LUSTRO = ONC_VISUAL === 'brilho', pele = LUSTRO ? brilho() : massinha();
  const eu = new T.Group(), corpo = new T.Mesh(geo, pele); corpo.frustumCulled = false; eu.add(corpo); cena.add(eu);

  /* rosto, gestos e efeitos: os mesmos do mascote (cifrao.js), vestidos em 3D por cifrao-3d.js. A alma é um Cifrão invisível: o motor dele cria cada pose e a cena a soma à dela */
  await Cif3D.carrega('cifrao', T); const alma = document.createElement('span'); alma.className = 'cifrao'; ['data-sem-aviso', 'data-frente', 'data-alma'].forEach((x) => alma.setAttribute(x, '')); alma.dataset.forma = 'cifrao'; alma.style.cssText = 'position:absolute;left:0;top:0;width:2px;height:2px;overflow:hidden;opacity:0;pointer-events:none;--cif-body:#FFFFFF;--cif-eyes:#000'; cv.after(alma); window.Cifrao.montar();
  const eua = alma.cifrao, bon = Cif3D.boneco(T, eua, '#FFFFFF', '#000'); let pose3 = null, gesto = 0, humor = 'dormindo'; bon.balanco = 0; eu.add(bon.raiz); bon.giro.add(corpo); eua.pele = (act, f) => { pose3 = [act, f]; }; eua.svg.remove();
  eua.junta = (p) => { const [ab, so, br] = ol.e, u = ab < .5 ? 1 - ab : 0, li = (v) => Math.max(-.03, Math.min(.03, v)); eua.sono = u; const a = 1 + (ab - 1) * .8; eua.gestoEm = 1e15; // os gestos de espera são escolhidos aqui, e não pelo motor
    return Object.assign({}, p, { gazeX: li(p.gazeX * .5 + ol.x * .026), gazeY: li(p.gazeY * .5 - ol.y * .022), eyeScaleX: Math.min(1.12, p.eyeScaleX), leftEyeSmile: Math.max(p.leftEyeSmile, so), rightEyeSmile: Math.max(p.rightEyeSmile, so), leftEyeScaleY: p.leftEyeScaleY * a, rightEyeScaleY: p.rightEyeScaleY * a, lid: p.lid - br * 3, zzz: Math.max(p.zzz, u > .5 ? 1 : 0) }); };
  const faz = (n) => { if (!calmo && n) eua.tocar(n); }, um = (L) => { const M = L.filter((n) => n !== um.antes || L.length < 2); return (um.antes = M[Math.floor(Math.random() * M.length)]); }; // nunca o mesmo duas vezes seguidas

  /* o que sai dele: cada grão espera a borda passar pelo seu ponto e então flutua para longe; subindo `some` ele se desfaz, descendo ele se refaz */
  const N = Math.floor(nv / 3), gp = new Float32Array(N * 3), gs = new Float32Array(N); for (let i = 0; i < N; i++) { const k = i * 3; gp.set(pos.subarray(k * 3, k * 3 + 3), i * 3); gs[i] = Math.random(); }
  const ponto = 'float r=length(gl_PointCoord-.5);float k=smoothstep(.5,.0,r);', gg = new T.BufferGeometry(); gg.setAttribute('position', new T.BufferAttribute(gp, 3)); gg.setAttribute('s', new T.BufferAttribute(gs, 1)); const DP = { value: dpr };
  const graos = new T.Points(gg, new T.ShaderMaterial({ uniforms: { t: U.t, some: U.some, bra: U.bra, dp: DP }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute float s;uniform float t,some,dp;varying float al;void main(){float q=length((position.xy-vec2(-.04,.21))*vec2(1.,.82))*.62+s*.34;float f=1.12-some*1.02;float x=clamp((q-f)/.42,0.,1.);vec3 p=position;
      p+=normalize(vec3(position.xy-vec2(-.04,.21),position.z*.6))*x*(.25+s*.75);p+=vec3(sin(t*.5+s*40.),sin(t*.4+s*70.)+x*1.2,cos(t*.45+s*20.))*.13*x;al=step(.0001,x)*(1.-x)*(.5+.5*sin(t*2.+s*60.));vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=(2.2+s*s*9.)*dp*(6./-m.z)*(.45+x*.5);gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform vec3 bra;varying float al;void main(){if(al<.01)discard;${ponto}gl_FragColor=vec4(mix(bra,vec3(1.),k*k*.6),k*k*al);}` })); graos.frustumCulled = false; eu.add(graos);
  const NP = 80, pp = new Float32Array(NP * 3), ps = new Float32Array(NP); for (let i = 0; i < NP; i++) { pp.set([Math.random() * 2 - 1, Math.random() * 2 - 1, i % 9 ? Math.random() * -2.4 - .9 : 2.2 + Math.random()], i * 3); ps[i] = Math.random(); }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pp, 3)); pg.setAttribute('s', new T.BufferAttribute(ps, 1));
  const poeira = new T.Points(pg, new T.ShaderMaterial({ uniforms: { t: U.t, cor: U.aro, luz: U.luz, asp: U.asp, dp: DP, forca: U.forca }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `attribute float s;uniform float t,asp,dp,forca;varying float al;void main(){vec3 p=position;p.y=mod(p.y+1.+t*(.012+s*.03)*(1.+forca*3.),2.)-1.;p.x+=sin(t*.2+s*50.)*.05;al=(.1+.34*s)*(1.-abs(p.y))*(.6+.4*sin(t*.9+s*90.));vec4 m=viewMatrix*vec4(p.x*1.7*max(asp,.5),p.y*1.8,p.z,1.);float pe=step(0.,p.z);al*=1.-pe*.72;gl_PointSize=(1.8+s*4.+pe*(24.+s*40.))*dp;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform vec3 cor;uniform float luz;varying float al;void main(){${ponto}gl_FragColor=vec4(cor,k*al*luz);}` })); poeira.frustumCulled = false; cena.add(poeira);

  /* movimento: tudo é mola, então uma ordem nova no meio do caminho só muda o destino */
  const EIXO = ['x', 'y', 's', 'ry', 'rx', 'rz'], at = { x: 0, y: -.4, s: 1.7, ry: 0, rx: 0, rz: 0 }, ve = { x: 0, y: 0, s: 0, ry: 0, rx: 0, rz: 0 }, al = Object.assign({}, at); let duro = 30;
  const ol = { x: 0, y: 0, ax: 0, ay: 0, ab: 1, ar: 0, bs: 0, e: ONC_EXPR.dormindo.slice(), alvo: ONC_EXPR.dormindo }, sm = { v: 0, a: 0, k: 2.4 }, lz = { v: 0, a: 0, k: 1.2 }, fo = { v: 0, a: 0 }, pu = { v: 0, q: 0 }; let fala = 0, falaA = 0, larg = 1, alt = 1, raf = 0, ant = 0, t0 = 0, vivo = true, lento = 0, quadros = 0; const CA = {}; CORES.forEach((k, i) => { CA[k] = cor(ONC_CLIMA.escuro[i]); });
  const rel = (dt, k) => 1 - Math.exp(-dt * k), mouse = { x: 0, y: 0, ax: 0, ay: 0 };
  const mede = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h || (w === larg && h === alt)) return; larg = w; alt = h; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); U.asp.value = w / h; };
  /* o corpo nunca passa por cima da fala: `api.texto()` diz onde ela começa (px) e ele sobe até ficar livre; se a cabeça sairia demais da tela, também diminui. O ponto mais baixo sai do contorno, já inclinado */
  const BORDA = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a); let m = -9, b = 0; for (let k = 0; k < nv; k++) { const v = pos[k * 3] * dx + pos[k * 3 + 1] * dy; if (v > m) { m = v; b = k; } } return [pos[b * 3], pos[b * 3 + 1]]; }), sub = { y: 0, s: 1, lin: 0, n: 0 };
  const livra = (dt) => { if (sub.n++ % 5 === 0) { const px = api.texto ? api.texto() : 0; sub.lin = px > 0 ? MEIA * (1 - 2 * px / alt) + .07 : -9; } let lo = 9, hi = -9; const si = Math.sin(at.rz), co = Math.cos(at.rz); for (const [x, y] of BORDA) { const v = x * si + y * co; if (v < lo) lo = v; if (v > hi) hi = v; }
    const s = at.s * Math.min(1, Math.max(.5, (MEIA + .12 - sub.lin) / (hi - lo) / at.s)), falta = Math.max(0, sub.lin - (at.y + s * lo)), k = calmo ? 1 : rel(dt, 11); sub.y += (falta - sub.y) * k; sub.s += ((falta > 0 || s < at.s ? s / at.s : 1) - sub.s) * k; };
  function anda(dt) {
    const t = U.t.value; EIXO.forEach((k) => { ve[k] += ((al[k] - at[k]) * duro - ve[k] * Math.sqrt(duro) * 1.62) * dt; at[k] += ve[k] * dt; }); livra(dt);
    sm.v += (sm.a - sm.v) * rel(dt, sm.k); lz.v += (lz.a - lz.v) * rel(dt, lz.k); fo.v += (fo.a - fo.v) * rel(dt, 5); falaA += (fala - falaA) * rel(dt, 9); mouse.x += (mouse.ax - mouse.x) * rel(dt, 4); mouse.y += (mouse.ay - mouse.y) * rel(dt, 4);
    ol.x += (ol.ax - ol.x) * rel(dt, 11); ol.y += (ol.ay - ol.y) * rel(dt, 11); for (let i = 0; i < 3; i++) ol.e[i] += (ol.alvo[i] - ol.e[i]) * rel(dt, 12); pu.q += (-pu.v * 210 - pu.q * 13) * dt; pu.v += pu.q * dt;
    CORES.forEach((k) => U[k].value.lerp(CA[k], rel(dt, 1.9))); U.some.value = sm.v < .002 ? 0 : sm.v; U.luz.value = lz.v; U.forca.value = fo.v; if (LUSTRO) { LUZ[1].color.copy(U.aro.value); LUZ[2].color.copy(U.d.value); [1.5, 3 + fo.v * 3, 1.1, .72].forEach((x, i) => { LUZ[i].intensity = x * lz.v; }); }
    const meiaL = MEIA * cam.aspect, resp = Math.sin(t * 1.35) * .009, voz = falaA * (Math.sin(t * 17) * .5 + Math.sin(t * 11.3) * .5) * .011, sq = resp + voz + pu.v; eu.position.set(at.x * meiaL + Math.sin(t * .5) * .018, at.y + sub.y + Math.sin(t * .8) * .024 + Math.max(0, pu.v) * .5, 0); const es = at.s * sub.s; eu.scale.set(es * (1 - sq * .55), es * (1 + sq), es);
    eu.rotation.set(at.rx + Math.sin(t * .61) * .025 - ol.y * .07 + mouse.y * .07 + falaA * Math.sin(t * 5.2) * .014, at.ry + Math.sin(t * .43) * .055 + ol.x * .13 + mouse.x * .12, at.rz + Math.sin(t * .37) * .014);
    bon.luz.value = .03 + .97 * lz.v; if (pose3) bon.vai(pose3[0], pose3[1], t); if ((gesto -= dt) < 0) { gesto = 6 + Math.random() * 5; if (!eua.seq && sm.v < .3) faz(um(ONC_GESTO.espera[humor] || ONC_GESTO.espera.calmo)); }
    const f = new T.Vector3(-.03, .1, 0).applyMatrix4(eu.matrixWorld).project(cam); U.foco.value.set(f.x * .5 + .5, f.y * .5 + .5);
  }
  const quadro = (agora) => { if (!vivo) return; raf = requestAnimationFrame(quadro); if (document.hidden || !cv.isConnected) { ant = 0; return; } const real = (agora - (ant || agora - 16)) / 1000; ant = agora; mede(); U.t.value += Math.min(.05, real); let d = Math.min(.1, real); while (d > 0) { anda(Math.min(.016, d)); d -= .016; } R.render(cena, cam);
    // só um aparelho lento de verdade (33 ms é o modo de pouca energia do iPhone) desce a nitidez, e nunca abaixo de 2
    if (++quadros > 20 && real < .2) { lento += real > .046 ? 1 : -.6; lento = Math.max(0, lento); if (lento > 40 && dpr > 2) { dpr = Math.max(2, dpr - .5); DP.value = dpr; R.setPixelRatio(dpr); larg = 0; lento = 0; } } };
  const desenha = () => { if (!calmo) return; for (let i = 0; i < 160; i++) anda(.016); alma.dispatchEvent(new CustomEvent('cifrao:scroll-pose', { detail: eua.junta(window.Cifrao.REPOUSO) })); anda(.001); mede(); R.render(cena, cam); }; // com reduzir movimento, só o estado final de cada ordem
  const api = { calmo, texto: null,
    pose(p, k) { duro = k || 30; Object.assign(al, p); desenha(); }, ja(p) { EIXO.forEach((k) => { if (p[k] != null) { at[k] = al[k] = p[k]; ve[k] = 0; } }); },
    clima(n, luz = 1, vel) { ONC_CLIMA[n].forEach((h, i) => CA[CORES[i]].set(h)); lz.a = luz; if (vel) lz.k = vel; desenha(); }, expr(n) { ol.alvo = ONC_EXPR[n] || ONC_EXPR.calmo; const novo = n !== humor; humor = n; window.Cifrao.tristeza(alma, n === 'chora' ? .95 : n === 'triste' ? .55 : 0); if (novo) { faz(um(ONC_GESTO[n] || [''])); gesto = 6 + Math.random() * 4; } desenha(); }, gesto: faz, fala(v) { fala = v ? 1 : 0; },
    olha(px, py) { const r = cv.getBoundingClientRect(), fx = U.foco.value.x * r.width, fy = (1 - U.foco.value.y) * r.height, k = Math.min(r.width, r.height) * .55; ol.ax = Math.max(-1, Math.min(1, (px - r.left - fx) / k)); ol.ay = Math.max(-1, Math.min(1, -(py - r.top - fy) / k)); desenha(); }, frente() { ol.ax = ol.ay = 0; },
    some(v, k) { sm.a = v; sm.k = k || 2.4; desenha(); }, perto(v) { fo.a = v; }, salta(f = 1) { if (!calmo) pu.q += 1.9 * f; }, aperta() { if (!calmo) pu.q -= 1.2; }, ponteiro(x, y) { mouse.ax = x; mouse.ay = y; }, rosto() { return [U.foco.value.x * larg, (1 - U.foco.value.y) * alt]; },
    fim() { vivo = false; cancelAnimationFrame(raf); alma.remove(); bon.fim(); cena.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); R.dispose(); if (R.forceContextLoss) R.forceContextLoss(); }, get dpr() { return dpr; } };
  mede(); R.compile(cena, cam); if (calmo) { new ResizeObserver(() => vivo && desenha()).observe(cv); desenha(); } else raf = requestAnimationFrame(quadro); return api;
}
