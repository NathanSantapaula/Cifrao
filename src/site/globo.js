/* O globo de pontos (01/01/2027, escolha do Nathan): esmalte azul polido com reflexo de estúdio, continentes em pontos de porcelana em relevo,
   uma esfera por classe da carteira e rotas de luz que saem do Cifrão até cada uma. Recusados no caminho: ilhas com enfeites, bolha com bolas, pinos e camadas.
   Tudo tem conta exata num shader só (gboVe), sem malha e sem biblioteca, para rodar ao vivo no iPhone; as rotas são um segundo desenho, por cima.
   O Cifrão é o de sempre, na página, por cima do canvas; aqui ele ganha o chão: sombra de contato e reflexo no esmalte, pela silhueta dele (tS).
   As cores nascem no azul da marca e giram para a cor do tema (uHue); o branco continua branco. O canvas 2D de abertura.js fica por cima, com os gastos,
   os aportes, os proventos e o toque. Sem WebGL2, abertura.js desenha o globo antigo. */
'use strict';
const GBO_PE = .34; // ele fica em pé no polo, um passo à frente do horizonte (rad)
const GBO_COR = [[.985, .985, 1], [.40, .62, 1], [.93, .95, 1], [.58, .54, 1], [.66, .82, 1], [.30, .74, 1]];
const GBO_L = [-.42, .62, .66].map((v) => v / Math.hypot(.42, .62, .66));
const GBO_LA = [.05, -.30, .34, -.20, .28, -.38];
// ampliado e parado, cada quadro desenha o planeta deslocado uma fração de pixel e soma com os anteriores: bordas lisas, sem perder nitidez
const GBO_AM = [[-.125, -.375], [.375, -.125], [-.375, .125], [.125, .375], [0, -.0625], [-.3125, -.1875], [.1875, .3125], [.3125, -.3125]];
const GBO_MAX = 12, GBO_GASTOS = 24;
const gboS = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

const GBO_COMUM = `precision highp float;uniform vec2 uC,uRes;uniform float uR,uT,uD,uClaro,uFoco,uSat;uniform mat3 uM,uHue;uniform vec4 uBo[12];uniform vec3 uBc[12];uniform float uUp[12];uniform int uN;
#define PI 3.14159265
#define L vec3(-.4207,.6210,.6611)
vec3 matiz(vec3 c){if(uSat>1.5)return c;c=max(uHue*c,0.);return mix(vec3(dot(c,vec3(.3,.59,.11))),c,uSat);}
float gs(float d,float s){d/=s;return exp(-d*d);}`;
const GBO_ES = `#version 300 es
precision highp float;out vec4 O;uniform vec2 uRes;uniform float uD;float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
void main(){vec2 f=gl_FragCoord.xy/uD;vec3 c=vec3(0.);for(int k=0;k<2;k++){float s=k==0?27.:61.;vec2 i=floor(f/s),o=vec2(h1(i+float(k)*7.),h1(i+13.7+float(k)))*.8+.1;float h=h1(i+91.3);if(h>.62){float di=length(f-(i+o)*s),m=pow((h-.62)/.38,3.),ra=.45+.75*m,a=smoothstep(ra+.6,ra-.3,di)*(.16+.75*m);if(a>c.r)c=vec3(a,fract(h*9.),m);}}O=vec4(c,1.);}`;
const GBO_FS = `#version 300 es
${GBO_COMUM}
out vec4 O;uniform sampler2D tH,tS,tE;uniform float uOnda,uTq,uAb,uFz;uniform vec3 uPe,uTp;uniform vec4 uCa,uCp;uniform vec2 uCs;
// o estúdio que o esmalte reflete: uma janela grande no alto, uma faixa à direita e o azul do chão
vec3 estudio(vec3 r,float w){float a=atan(r.x,r.z),e=asin(clamp(r.y,-1.,1.));vec3 c=mix(vec3(.01,.02,.14),vec3(.05,.10,.42),smoothstep(-.6,1.1,e));
  float j=smoothstep(.85,.30,abs(a+.55))*smoothstep(.20,.72,e)*smoothstep(1.35,.95,e);j*=.72+.28*smoothstep(.3,1.1,e);c+=vec3(.93,.96,1.)*j*1.5*w;
  c+=vec3(.50,.68,1.)*smoothstep(.20,.04,abs(a-1.55))*smoothstep(-.7,-.2,e)*smoothstep(1.,.4,e)*.9;return c+vec3(.10,.22,1.)*gs(e+.75,.35)*.35;}
vec3 ceu(vec2 f,vec2 p,float r){float y=f.y/uRes.y,d=max(r-1.,0.),la=smoothstep(-.9,.95,dot(p/max(r,.001),vec2(-.552,.834)));
  if(uClaro>.5){vec3 c=mix(vec3(.945,.965,1.),vec3(.815,.880,1.),smoothstep(0.,1.,y));return c-vec3(.36,.25,.02)*(.44*exp(-d*7.)+.24*exp(-d*2.));}
  vec3 c=mix(vec3(.005,.010,.042),vec3(.010,.025,.13),smoothstep(0.,.9,y));
  if(d<2.2){float b=exp(-d*2.6);vec3 a=vec3(.10,.25,1.)*.14*b*(.25+la);if(d<.5){float g1=exp(-d*10.);a+=vec3(.10,.25,1.)*.27*g1*(.15+la);if(d<.12)a+=mix(vec3(.10,.25,1.),vec3(.55,.74,1.),exp(-d*70.))*(.36*exp(-d*46.)*la)+vec3(.45,.49,0.)*exp(-d*70.)*.27*g1*(.15+la);}c+=uOnda<6.?a*smoothstep(0.,1.3,uOnda):a;}
  vec3 e=texelFetch(tE,ivec2(gl_FragCoord.xy),0).rgb;if(e.r>.004)c+=mix(vec3(.55,.68,1.),vec3(1.),e.b)*e.r*(.8+.2*sin(uT*(1.+e.g*2.)+e.g*40.))*smoothstep(.06,.4,d);
  return c;}
vec2 oct(vec3 q){vec3 a=q/(abs(q.x)+abs(q.y)+abs(q.z));return (a.z<0.?(1.-abs(a.yx))*vec2(a.x<0.?-1.:1.,a.y<0.?-1.:1.):a.xy)*.5+.5;}
#define FI 100.
// o ponto mais perto: c = centro, x raio, y distância em raios, z terra, w onda
vec4 ponto(vec3 q,out vec3 c){float la=asin(clamp(q.y,-1.,1.)),li=floor(la/PI*FI+.5),lc=li*PI/FI,M=max(1.,floor(2.*FI*cos(lc)+.5)),m=.5*mod(li,2.),lo=atan(q.z,q.x)/(2.*PI)*M+m,co=(floor(lo)+.5-m)/M*2.*PI;
  c=vec3(cos(lc)*cos(co),sin(lc),cos(lc)*sin(co));vec2 tt=textureLod(tH,oct(c),0.).rg;float t=mix(tt.r,tt.g,uAb),b=0.,na=1.;if(uOnda<6.){float d=acos(clamp(dot(c,uPe),-1.,1.));b=gs(d-uOnda,.13)*exp(-d*.5);na=smoothstep(0.,1.,(uOnda-d)/.5);}
  if(uTq>0.&&uTq<2.4)b+=gs(acos(clamp(dot(c,uTp),-1.,1.))-uTq*1.15,.10)*exp(-uTq*1.5)*.9;
  float ra=.0132*pow(smoothstep(.02,1.,t),.8)*na*(1.+.14*b)+.0056*b*(1.-t);return vec4(ra,length(q-c)/max(ra,1e-4),t*na,b);}
// a silhueta do Cifrão: uCa = (cos, sin, existe, tamanho no mundo), uCp = pé, uCs = 1 / tamanho nos dois eixos
float eu(vec3 x){if(uCa.z<.5)return 9.;vec2 w=x.xy-uCp.xy;w=vec2(uCa.x*w.x+uCa.y*w.y,-uCa.y*w.x+uCa.x*w.y);vec2 b=w*uCs-vec2(0.,.37),k=max(abs(b)-.5,0.);float z=abs(x.z-uCp.z)/uCa.w;
  float d=textureLod(tS,clamp(b,-.5,.5)+.5,0.).r-.5;return (length(vec2(max(.165-d,0.),z*1.25))-.165+length(k))*uCa.w*.8;}
void main(){
  vec2 f=vec2(gl_FragCoord.x,uRes.y*uD-gl_FragCoord.y)/uD,p=(f-uC)/uR;p.y=-p.y;float r=length(p),px=uFz/(uR*uD);vec3 k=r>1.-px?ceu(f,p,r):vec3(0.);
  // qual esfera está aqui (a da frente); o acabamento dela é feito uma vez só, no fim
  int ib=-1;float zb=-9.;for(int i=0;i<uN;i++){vec2 d=p-uBo[i].xy;float R=uBo[i].w+px,l2=dot(d,d);if(l2<R*R&&R>.004){float zz=uBo[i].z+sqrt(max(R*R-l2,0.));if(zz>zb&&!(r<1.&&uBo[i].z<-.02)){zb=zz;ib=i;}}}
  if(r<1.+px){
    vec3 n=vec3(p,sqrt(max(1.-r*r,0.))),q=uM*n,c;float cob=smoothstep(1.+px,1.-px,r),nz=max(n.z,.06);
    vec4 D=ponto(normalize(q),c);
    // no horizonte os pontos ficam menores que um pixel: viram um tom só, sem cintilar
    float sp=PI/FI,fp=px/nz/sp,lod=smoothstep(.30,.95,fp),aa=px/max(D.x,1e-4)/mix(nz,1.,.45);
    float m=D.x>.0008?smoothstep(1.+aa,1.-aa,D.y):0.;m=mix(m,min(1.,3.1*D.x*D.x/(sp*sp)),lod);
    vec3 dr=(q-c)*uM;dr-=n*dot(dr,n);float e=min(D.y,1.);vec3 nd=normalize(n*sqrt(max(1.-e*e*.86,.02))+dr/max(length(dr),1e-5)*e*.93*(1.-lod));
    vec3 lp=uM*L,qs=normalize(q+(lp-q*dot(lp,q))*.0125),c2;float som=0.;if(lod<.98&&D.z>.02){vec4 Ds=ponto(qs,c2);som=Ds.x>.0008?smoothstep(1.35,.75,Ds.y)*(1.-lod):0.;}
    // esferas: sombra e chão
    float s=1.,oc=1.;for(int i=0;i<uN;i++){vec3 w=uBo[i].xyz-n;float R=uBo[i].w,b=dot(w,L),dd=dot(w,w);if(R<.003||dot(n,uBo[i].xyz)<.15)continue;if(b>0.){float h=length(w-L*b);s*=mix(1.,smoothstep(R*(.72-.5*b),R*(1.10+.9*b),h),.92);}float dl=sqrt(dd);oc*=1.-.80*clamp(dot(n,w)/dl*.6+.4,0.,1.)*min(1.,pow(R/dl,3.));}
    vec3 v=vec3(0,0,1);float ld=dot(n,L),fre=pow(1.-clamp(n.z,0.,1.),5.);vec3 rf=reflect(-v,n),h=normalize(L+v);
    float cont=1.;vec3 R=estudio(rf,0.);
    if(uCa.z>.5){float de=eu(n);if(de<uCa.w){cont=smoothstep(-.03*uCa.w,.17*uCa.w,de);
      float t4=.012,mn=1.,m2=1.,tm=0.;for(int i=0;i<12;i++){float f4=eu(n+rf*t4);if(f4/t4<m2){m2=f4/t4;tm=t4;}if(f4<.004)break;t4+=max(f4,.01);}R=mix(R,vec3(1.25,1.35,1.9),smoothstep(.30,0.,m2)*smoothstep(.34,.0,tm)*.6);
      t4=.02;for(int i=0;i<12;i++){float f4=eu(n+L*t4);mn=min(mn,.5+.5*f4/(.16*t4));if(mn<0.)break;t4+=clamp(f4,.02,.2);}s*=mix(1.,smoothstep(0.,1.,mn),.9);}}
    for(int i=0;i<uN;i++){vec3 w=n-uBo[i].xyz;float B=dot(w,rf),C=dot(w,w)-uBo[i].w*uBo[i].w,d2=B*B-C;if(d2>0.&&B<0.&&uBo[i].w>.003){float t3=-B-sqrt(d2);vec3 bn=(w+rf*t3)/uBo[i].w;R=mix(uBc[i]*mix(vec3(.30,.33,.85),vec3(1.),smoothstep(.1,.95,dot(bn,L)*.5+.5))*2.,R,1.-smoothstep(.5,0.,t3)*smoothstep(0.,.8,d2/(uBo[i].w*uBo[i].w)));}}
    float so=(1.-s)*smoothstep(-.1,.3,ld),noite=smoothstep(.30,-.80,dot(n,normalize(vec3(-.42,.62,.40))));
    // esmalte: azul fundo (o branco dele salta), luz por dentro, continente um tom acima, microponto gravado no mar
    vec3 es=mix(vec3(.007,.016,.22),vec3(.028,.078,.66),smoothstep(-.30,1.,ld));es=mix(es,mix(vec3(.045,.018,.42),vec3(.018,.12,.80),smoothstep(-.7,.8,dot(n.xy,vec2(-.6,.8)))),.34*smoothstep(-.3,.8,ld));
    es=mix(es,es*1.20+vec3(.010,.040,.15),smoothstep(0.,1.,textureLod(tH,oct(normalize(q)),0.).r)*.85*(uOnda<6.?D.z:1.)); /* lido no pixel, e não no ponto: assim o fundo não vira quadradinhos de perto */es+=vec3(.16,.34,1.)*.30*(1.-D.z)*smoothstep(.0030+px,.0016,length(q-c))*smoothstep(-.5,.7,ld)*(1.-lod)*(uOnda>6.?1.:smoothstep(0.,1.,uOnda-1.));
    es+=vec3(.03,.12,.75)*gs(length(n.xy-vec2(.34,-.50)),.50)*.24;es*=mix(vec3(1.),vec3(.20,.23,.58),so*.85);es*=mix(vec3(1.),vec3(.34,.37,.72),som*.75);es*=mix(vec3(.26,.29,.72),vec3(1.),oc);es*=mix(vec3(.24,.27,.66),vec3(1.),cont);
    es+=R*(.17+.72*fre)*(1.-so*.45);/* sem ponto de luz no planeta: o clarão da janela foi recusado pelo Nathan; só as esferas têm brilho */
    // porcelana dos pontos
    float wr=dot(nd,L)*.5+.5;vec3 po=mix(vec3(.33,.37,.87),vec3(.985,.988,1.),smoothstep(.16,.92,wr));po*=mix(vec3(1.),vec3(.32,.35,.84),so*.86);po*=mix(vec3(.46,.49,.92),vec3(1.),oc);po*=mix(vec3(.34,.38,.84),vec3(1.),cont);
    po*=vec3(.90,.915,.97);po+=vec3(1.)*pow(max(dot(nd,h),0.),110.)*.5*(1.-so)*(1.-lod);po=mix(po,po*vec3(.52,.60,1.),uFoco*.8);
    vec3 g=mix(es,po,m);g*=mix(vec3(1.),vec3(.16,.20,.72),noite*(1.-.6*uClaro));g+=vec3(.62,.78,1.)*m*noite*.60*(1.-uClaro); // do lado da noite, os pontos viram luzes
    g+=vec3(.45,.66,1.)*D.w*(m*.35+.16);
    g+=vec3(.38,.55,1.)*pow(1.-clamp(n.z,0.,1.),3.6)*.62*smoothstep(-.80,.75,dot(n.xy,vec2(-.552,.834)));
    // ainda apagado, só um azul noturno; a luz corre do pé dele, com a crista acesa
    if(uOnda<6.&&uClaro<.5){float dp=acos(clamp(dot(normalize(q),uPe),-1.,1.)),x=dp-uOnda;g=mix(g*vec3(.03,.05,.24)+vec3(.002,.005,.030),g,smoothstep(.06,-.50,x));g+=(vec3(.16,.34,1.)*gs(x+.20,.30)*.34+vec3(.40,.60,1.)*gs(x+.05,.085)*.75)*exp(-dp*.35)*smoothstep(0.,.25,uOnda);}
    k=mix(k,g,cob);}
  if(ib>=0){int i=ib;vec2 d=p-uBo[i].xy;float R=uBo[i].w,l=length(d),z=sqrt(max(R*R-l*l,0.)),zz=uBo[i].z+z;
    // esmalte polido: cor funda na borda, acesa por dentro do lado oposto à luz, e o planeta de verdade refletido embaixo
    vec3 n=vec3(d,z)/R,x=vec3(p,zz),v=vec3(0,0,1),h=normalize(L+v),rf=reflect(-v,n);float up=clamp(uUp[i],0.,1.),cl=smoothstep(.80,.95,min(uBc[i].x,uBc[i].y)),wr=dot(n,L)*.5+.5,fre=pow(1.-n.z,5.),bo=1.-n.z;vec3 C=uBc[i];
    vec3 e=mix(mix(C*C*vec3(.10,.13,.50),vec3(.36,.39,.86),cl),mix(C*(.55+.50*C),vec3(.89,.905,.97),cl),smoothstep(.12,.92,wr));
    e+=mix(C*vec3(.55,.80,1.15),vec3(.16,.20,.30),cl)*gs(length(n.xy-vec2(.40,-.46)),.46)*(.25+.75*n.z)*.85;e*=mix(1.,.62,smoothstep(.45,1.,bo)*(1.-cl));
    e+=cl*(.5+.5*cos(6.2832*(vec3(0.,.33,.67)+bo*1.6+.15))-.5)*vec3(.16,.12,.14)*smoothstep(.05,.6,bo); // a pérola muda de tom na borda
    float s=1.;for(int j=0;j<uN;j++){if(j==i)continue;vec3 w=uBo[j].xyz-x;float b=dot(w,L);if(b>0.)s*=mix(1.,smoothstep(uBo[j].w*.7,uBo[j].w*1.2,length(w-L*b)),.8);}e*=mix(vec3(.36,.39,.86),vec3(1.),s);
    vec3 am=estudio(rf,1.);float B=dot(x,rf),q4=B*B-dot(x,x)+1.;if(q4>0.&&B<0.){vec3 hp=x+rf*(-B-sqrt(q4)),c5;vec4 D5=ponto(normalize(uM*hp),c5);float l5=dot(hp,L),a5=max(px*3./max(D5.x,1e-4),.25)/max(n.z,.2);
      vec3 pl=mix(vec3(.010,.022,.28),vec3(.05,.13,.92),smoothstep(-.3,1.,l5));pl=mix(pl,mix(vec3(.30,.34,.85),vec3(1.),smoothstep(-.2,.8,l5)),mix(D5.x>.0008?smoothstep(1.+a5,1.-min(a5,.9),D5.y):0.,min(1.,2400.*D5.x*D5.x),smoothstep(.55,.25,n.z)));am=mix(am,pl,smoothstep(0.,.05,q4));}
    e+=am*(.13+.87*fre)*mix(.95,.55,cl)*(.35+.65*s);
    e+=vec3(1.)*(pow(max(dot(n,h),0.),900.)*1.4+pow(max(dot(n,h),0.),90.)*.16)*s;e+=vec3(.42,.62,1.)*pow(bo,3.2)*.50*smoothstep(-.9,.5,dot(n.xy,vec2(.55,-.83)));
    e=mix(e,e*vec3(.40,.48,1.),uFoco*(1.-up)*.8);float cb=smoothstep(R+px,R-px,l);k=mix(k,e,cb);}
  if(r<1.||ib>=0){vec3 x=max(k-.80,0.)/.20;k=min(k,.80)+.20*x/(.35+x)*1.05;k=min(k,1.);}O=vec4(matiz(k)+(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+uT))-.5)/190.,1.);}`;
// rotas: uma fita por esfera, do pé do Cifrão (uPv) até ela; somem atrás do planeta
const GBO_RV = `#version 300 es
${GBO_COMUM}
in vec3 a;uniform vec3 uPv;uniform float uRt[12];out vec2 vU;out vec3 vP;flat out int vI;out float vL;
vec3 curva(float u,int j){vec3 A=uPv,B=normalize(uBo[j].xyz);float om=acos(clamp(dot(A,B),-.9999,1.)),s=max(sin(om),.05);vec3 q=(A*sin((1.-u)*om)+B*sin(u*om))/s+cross(A,B)/s*.17*sin(PI*u)*(j%2==0?1.:-1.);return normalize(q)*(1.012+(.062+.10*om)*sin(PI*u)+u*uBo[j].w*.9);}
void main(){int j=int(a.z+.5);vec3 q=curva(a.x,j),q2=curva(min(a.x+.02,1.02),j);vec2 t=q2.xy-q.xy;t/=max(length(t),1e-5);float l=max(.62/uR,.0019)*(.55+.45*sin(PI*a.x))*7.;vec2 w=q.xy+vec2(-t.y,t.x)*a.y*l;
  vU=vec2(a.x,a.y*7.);vP=vec3(w,q.z);vI=j;vL=uRt[j];vec2 s=(uC+vec2(w.x,-w.y)*uR)/uRes*2.-1.;gl_Position=vec4(s.x,-s.y,0.,1.);}`;
const GBO_RF = `#version 300 es
${GBO_COMUM}
in vec2 vU;in vec3 vP;flat in int vI;in float vL;uniform float uFio;out vec4 O;
void main(){if(vL<=0.)discard;float r2=dot(vP.xy,vP.xy),zs=r2<1.?sqrt(1.-r2):-9.,u=vU.x,vis=smoothstep(-.03,.05,vP.z-zs)*smoothstep(vL,vL-.06,u)*smoothstep(0.,.10,u);if(vis<=.002)discard;
  vis*=smoothstep(uFio-.10,uFio,vU.x+.001);vis*=smoothstep(uBo[vI].w*.97,uBo[vI].w*1.03,length(vP.xy-uBo[vI].xy));
  float w=fwidth(vU.y),li=smoothstep(1.+w*.7,1.-w*.7,abs(vU.y)),pu=fract(uT*.27+float(vI)*.23),ca=pu-u,br=vL>=1.02?smoothstep(.26,0.,ca)*smoothstep(-.004,.014,ca):smoothstep(.30,0.,vL-u),fo=(1.-.75*uFoco*(1.-clamp(uUp[vI],0.,1.)))*vis;
  vec3 c=mix(uClaro>.5&&r2>1.?vec3(.16,.34,.95):vec3(.38,.58,1.),uClaro>.5&&r2>1.?vec3(.05,.16,.85):vec3(1.),br);float a=li*(.42+.58*br)*fo,gl=exp(-vU.y*vU.y/9.)*(.10+.42*br)*fo*(uClaro>.5&&r2>1.?.25:1.);O=vec4(matiz(c)*a+matiz(vec3(.20,.42,1.))*gl,a);}`;

// continentes: meio-tom tirado de um ruído, sempre o mesmo desenho
const gboTerra = (() => {
  const fr = (x) => x - Math.floor(x), gh = (x, y, z) => { x = fr(x * .1031); y = fr(y * .1031); z = fr(z * .1031); const d = x * (z + 31.32) + y * (y + 31.32) + z * (x + 31.32); x += d; y += d; z += d; return fr((x + y) * z); }, m = (a, b, t) => a + (b - a) * t;
  const h2 = (x, y, z) => fr(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453);
  const no = (h, sv) => (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = sv(x - i), v = sv(y - j), w = sv(z - k); return m(m(m(h(i, j, k), h(i + 1, j, k), u), m(h(i, j + 1, k), h(i + 1, j + 1, k), u), v), m(m(h(i, j, k + 1), h(i + 1, j, k + 1), u), m(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), u), v), w); };
  const g = no(gh, (t) => t * t * (3 - 2 * t)), n = no(h2, (t) => t * t * t * (t * (t * 6 - 15) + 10));
  return (x, y, z) => { const q = [x, y, z].map((v, c) => v + .16 * (n(x * 4.3 + 7 * c, y * 4.3 + 3, z * 4.3 - 5 * c) - .5) + .07 * (n(x * 10 - 4 * c, y * 10, z * 10 + 9 * c) - .5)), f = (k, a, b, c) => g(q[0] * k + a, q[1] * k + b, q[2] * k + c);
    return gboS(.452, .56, f(1.55, 3.1, 1.7, 8.2) * .64 + f(3.4, 4, 4, 4) * .28 + f(8, 0, 0, 0) * .08); };
})();
let GBO_MAPA = null; // o mapa fica pronto de uma abertura para a outra
function gboMapa() {
  if (GBO_MAPA) return GBO_MAPA; const K = 320, d = new Uint8Array(K * K), o = new Float32Array(K * K * 3);
  for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { let x = (i + .5) / K * 2 - 1, y = (j + .5) / K * 2 - 1; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const a = x; x = (1 - Math.abs(y)) * (a < 0 ? -1 : 1); y = (1 - Math.abs(a)) * (y < 0 ? -1 : 1); } const l = Math.hypot(x, y, z); d[j * K + i] = 255 * gboTerra(x / l, y / l, z / l); o.set([x / l, y / l, z / l], (j * K + i) * 3); }
  return GBO_MAPA = { K, d, v: o };
}
// a distância até a borda do corpo dele, na caixa de 1000 × 1000 do desenho
function gboSilhueta(d) {
  const n = 96, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(n / 1000, n / 1000); x.fill(new Path2D(d)); const a = x.getImageData(0, 0, n, n).data, b = [], dentro = (i, j) => a[(j * n + i) * 4 + 3] > 127;
  for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) if (dentro(i, j) && !(dentro(i - 1, j) && dentro(i + 1, j) && dentro(i, j - 1) && dentro(i, j + 1))) b.push(i, j);
  const o = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let m = 1e9; for (let k = 0; k < b.length; k += 2) { const u = b[k] - i, v = b[k + 1] - j, t = u * u + v * v; if (t < m) m = t; } o[(n - 1 - j) * n + i] = Math.max(0, Math.min(255, 127.5 + 255 * Math.sqrt(m) / n * (dentro(i, j) ? 1 : -1))); } return { n, d: o };
}

function gboMonta() {
  const A = AB, cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!gl) return null;
  cv.className = 'ab-gl'; cv.setAttribute('aria-hidden', 'true'); A.el.insertBefore(cv, A.cv); A.el.classList.add('ab-n'); gl.getExtension('KHR_parallel_shader_compile');
  const prog = (v, f) => { const P = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(P, h); }); gl.bindAttribLocation(P, 0, 'a'); gl.linkProgram(P); return { P, u: {} }; };
  const G = { cv, gl, A: prog('#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', GBO_FS), B: prog(GBO_RV, GBO_RF), C: prog('#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', GBO_ES), D: prog('#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}', '#version 300 es\nprecision highp float;uniform sampler2D tF;out vec4 O;void main(){O=texelFetch(tF,ivec2(gl_FragCoord.xy),0);}'), pronto: false, w: 0, dpr: Math.min(window.devicePixelRatio || 1, 2.5), bo: new Float32Array(4 * GBO_MAX), bc: new Float32Array(3 * GBO_MAX), up: new Float32Array(GBO_MAX), rt: new Float32Array(GBO_MAX), foco: 0, tq: -1, tp: [0, 0, 1], et: null };
  const tex = (k, n, d) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, n, n, 0, gl.RED, gl.UNSIGNED_BYTE, d); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
  const M = gboMapa(); tex(0, M.K, M.d); const corpo = window.Cifrao && (Cifrao.contorno.d || Cifrao.contorno), s = corpo ? gboSilhueta(corpo) : { n: 1, d: new Uint8Array(1) }; tex(1, s.n, s.d);
  const vao = (d, n) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, n, gl.FLOAT, false, 0, 0); return v; };
  G.tela = vao(new Float32Array([-1, -1, 3, -1, -1, 3]), 2); const F = [], S = 56; for (let j = 0; j < GBO_MAX; j++) for (let i = 0; i < S; i++) { const u = i / S, v = (i + 1) / S; F.push(u, -1, j, u, 1, j, v, -1, j, v, -1, j, u, 1, j, v, 1, j); } G.fita = vao(new Float32Array(F), 3); G.porFita = S * 6;
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gboSai(A); }); // o aparelho tirou o WebGL: volta o globo antigo
  const el = (c, h) => { const e = document.createElement('div'); e.className = c; if (h) e.innerHTML = h; A.el.insertBefore(e, A.el.querySelector('.ab-card')); return e; };
  G.pat = el('ab-pat'); G.et = el('ab-et'); G.et.setAttribute('aria-hidden', 'true'); G.pat.addEventListener('click', (e) => { if (e.target.closest('.ab-pi')) abTocar({ id: 'i', tipo: 'info', x: A.cx, y: A.cy, r: 20 }); });
  return G;
}
function gboSai(A) { const G = A.g; if (!G) return; A.g = null; G.cv.remove(); G.pat.remove(); G.et.remove(); A.el.classList.remove('ab-n'); A.quadroSig = null; if (AB === A && !A.leve) { abTamanho(); } }
// os dados da pessoa na cena: uma esfera por classe, as luzes dos gastos sobre a terra
function gboDados(A) {
  const G = A.g, L = A.D.op.classes ? A.D.classes.slice(0, GBO_MAX) : [], n = L.length; G.bolas = L.map((c, i) => ({ c, lo: 1.52 - i * (n > 6 ? 2.4 : 2 * Math.PI / Math.max(n, 1)), la: -GBO_LA[i % 6], ra: .046 + .175 * Math.min(.6, c.pct), up: 0 }));
  // os maiores gastos, espalhados pela terra e longe das esferas; o tamanho segue o valor, da bolinha do mapa (.0132) até uma vez e meia ela: maior que isso, de longe destoava (pedido do Nathan)
  const g = A.D.gastos.slice(0, GBO_GASTOS), mg = g.length ? g[0].valor || 1 : 1; G.luz = gboEspalha(g.length, G.bolas.map((b) => [Math.cos(b.la) * Math.cos(b.lo), Math.sin(b.la), Math.cos(b.la) * Math.sin(b.lo)])).map((v, i) => ({ v, r: .0132 + .0062 * (g[i].valor / mg) ** .8 }));
  // dividendos: um por ativo, numa órbita só
  const q = new Map(); A.D.div.forEach((d) => { const x = q.get(d.ativo) || { ativo: d.ativo, valor: 0, meses: [] }; x.valor += d.valor; x.meses.push({ mes: d.mes, valor: d.valor }); q.set(d.ativo, x); }); G.div = [...q.values()].sort((a, b) => b.valor - a.valor).slice(0, 14);
  G.w = A.calmo ? 99 : 0; gboPat(A);
  // os pontos do mapa dão lugar às bolas coral: em volta de cada uma fica o esmalte
  const M = gboMapa(), K = M.K, d = M.d.slice(), gl = G.gl, rg = new Uint8Array(K * K * 2); G.luz.forEach((l) => { const c = [l.v[0], -l.v[1], l.v[2]]; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const o = M.v, n = (j * K + i) * 3, e = o[n] * c[0] + o[n + 1] * c[1] + o[n + 2] * c[2]; if (e > .99) d[j * K + i] *= gboS(l.r + .004, l.r + .015, Math.acos(Math.min(1, e))); } });
  for (let i = 0; i < K * K; i++) { rg[2 * i] = M.d[i]; rg[2 * i + 1] = d[i]; } // vermelho: o mapa inteiro (capa); verde: com os lugares dos gastos abertos
  gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, K, K, 0, gl.RG, gl.UNSIGNED_BYTE, rg);
}
// o centro do ponto do mapa mais perto de v, na mesma grade do shader (ponto): cada gasto é uma bolinha do próprio continente
function gboPonto(v) { const P = Math.PI, l = Math.round(Math.asin(-v[1]) / P * 100), la = l * P / 100, M = Math.max(1, Math.floor(200 * Math.cos(la) + .5)), m = .5 * (((l % 2) + 2) % 2), co = (Math.floor(Math.atan2(v[2], v[0]) / (2 * P) * M + m) + .5 - m) / M * 2 * P; return [Math.cos(la) * Math.cos(co), -Math.sin(la), Math.cos(la) * Math.sin(co)]; }
// n lugares na terra, um longe do outro: cada novo é o mais distante dos que já estão lá (e das esferas)
function gboEspalha(n, fora = []) {
  const C = [], L = []; for (let i = 0; i < 2600; i++) { const y = 1 - 2 * (i + .5) / 2600, r = Math.sqrt(1 - y * y), t = i * 2.39996, x = Math.cos(t) * r, z = Math.sin(t) * r; if (Math.abs(y) < .9 && gboTerra(x, y, z) > .9) C.push({ p: gboPonto([x, -y, z]), d: 9 }); }
  const perto = (q, k) => C.forEach((c) => { c.d = Math.min(c.d, k * Math.hypot(c.p[0] - q[0], c.p[1] - q[1], c.p[2] - q[2])); }); fora.forEach((q) => perto(q, 1.3));
  while (L.length < n && C.length) { const m = C.reduce((a, b) => (b.d > a.d ? b : a)); L.push(m.p); perto(m.p, 1); } return L;
}
// as contas de porcelana, coral e ouro: uma esfera polida com a janela do estúdio refletida, desenhada uma vez por cor
const GBO_CONTAS = {};
function gboConta(nome, cor, fundo) {
  if (GBO_CONTAS[nome]) return GBO_CONTAS[nome]; const n = 200, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), I = x.createImageData(n, n), L = GBO_L, h = [L[0], L[1], L[2] + 1], hl = Math.hypot(...h);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const X = (i + .5 - n / 2) / (n / 2 - 1), Y = -(j + .5 - n / 2) / (n / 2 - 1), r2 = X * X + Y * Y, r = Math.sqrt(r2); if (r > 1.02) continue; const Z = Math.sqrt(Math.max(0, 1 - r2)), w = gboS(.10, .90, (X * L[0] + Y * L[1] + Z * L[2]) * .5 + .5), e = Math.max(0, (X * h[0] + Y * h[1] + Z * h[2]) / hl), a = Math.atan2(2 * Z * X, 2 * Z * Z - 1), el = Math.asin(Math.max(-1, Math.min(1, 2 * Z * Y)));
    const jan = gboS(.80, .42, Math.abs(a + .55)) * gboS(.25, .55, el) * gboS(1.35, 1.05, el), luz = Math.exp(-(((X - .40) ** 2 + (Y + .46) ** 2) / .20)) * .30, br = Math.pow(1 - Z, 3) * .34, k = (j * n + i) * 4; for (let q = 0; q < 3; q++) I.data[k + q] = Math.min(255, fundo[q] + (cor[q] - fundo[q]) * w + 255 * (jan * .55 + Math.pow(e, 260) * .7 + br * (q === 2 ? 1 : .7)) + cor[q] * luz); I.data[k + 3] = 255 * gboS(1.005, .975, r); }
  x.putImageData(I, 0, 0); return GBO_CONTAS[nome] = c;
}
const gboCoral = () => gboConta('coral', [255, 92, 116], [150, 16, 62]), gboDourada = () => gboConta('ouro', [255, 206, 104], [150, 78, 8]), gboJade = () => gboConta('jade', [96, 232, 176], [4, 92, 74]);
// o patrimônio, grande, no alto
function gboPat(A) {
  const G = A.g; if (!G) return; const D = A.D, c = D.cresc, v = A.oc ? abR(D.patr) : brl(D.patr), m = v.match(/^(.*)(,\d\d)$/);
  G.pat.innerHTML = `<small>${esc(D.rotulo)}${D.op.info ? '<button type="button" class="ab-pi" aria-label="O que você está vendo">i</button>' : ''}</small><b>${m ? `${m[1]}<i>${m[2]}</i>` : v}</b>${Math.abs(c) >= 1 ? `<em class="${c > 0 ? 'sobe' : 'desce'}">${c > 0 ? '+' : '−'} ${abR(Math.abs(c))} em ${D.ano}</em>` : ''}`;
  G.pat.style.setProperty('--n', Math.max(9, v.length));
}
// fino: ampliado e parado, na resolução inteira da tela (até 4K)
function gboTamanho(A, fino) { const G = A.g, px = Math.max(1, A.W * A.H), d = fino ? Math.min(Math.max(window.devicePixelRatio || 1, 2), Math.sqrt(8.3e6 / px)) : Math.min(G.dpr, A.dprMax || 9, Math.sqrt(2.9e6 / px)); G.fino = !!fino; G.quieto = fino ? G.quieto : 0; G.d = d; G.cv.width = Math.round(A.W * d); G.cv.height = Math.round(A.H * d); G.ceu = null; }
// troca o azul da marca pela cor do tema sem mexer no branco: a matriz que leva branco em branco e o azul na cor (o terceiro eixo só completa a base)
function gboCor(A) {
  const [h] = abHsl(A.T.acc), perto = Math.abs((h - 226 + 540) % 360 - 180) < 8, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], tam = (v) => Math.hypot(...v), W = [1, 1, 1], B = [.10, .24, 1], mx = Math.max(...A.T.acc, 1), T = A.T.acc.map((v) => v / mx);
  const c = X(W, B), d = X(W, T), k = tam(c) / Math.max(tam(d), .2), D = d.map((v) => v * k), R = [X(B, c), X(c, W), X(W, B)], det = W.reduce((s, v, i) => s + v * R[0][i], 0); // R/det = inversa de [W, B, c]
  A.g.hue = perto ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : [0, 1, 2].flatMap((col) => [0, 1, 2].map((l) => (W[l] * R[0][col] + T[l] * R[1][col] + D[l] * R[2][col]) / det)); A.g.sat = perto ? 2 : 1; A.g.corDe = A.T;
}
// traz para a frente o que foi tocado no planeta (esfera ou gasto)
function gboGira(A, dt) {
  const s = A.sel; if (!s || A.arr || !A.segue) return false; let b = null; if (s.tipo === 'classe') b = A.g.bolas.find((x) => x.c.k === s.d.k); else if (s.tipo === 'gasto') { const v = (A.g.luz[s.d.i] || {}).v; if (v) b = { lo: Math.atan2(v[2], v[0]), la: Math.asin(v[1]) }; } if (!b) return s.tipo !== 'info';
  const k = A.calmo ? 1 : 1 - Math.exp(-5 * dt), dy = Math.PI / 2 - b.lo - A.rotY; const d1 = Math.atan2(Math.sin(dy), Math.cos(dy)), d2 = b.la + .10 - A.rotX, fim = Math.hypot(d1, d2) < .0025; A.rotY += fim ? d1 : d1 * k; A.rotX += fim ? d2 : d2 * k; A.vX = A.vY = 0; return true;
}
// a vista vai junto: o item tocado fica no meio da tela, acima do cartão
const GBO_PERTO = { classe: [58, 2.2, 4], aporte: [30, 3, 5], div: [26, 3, 5], gasto: [28, 3, 5] }; // raio que o item deve ter na tela (px) e os limites do zoom
function gboVai(A, a) {
  if (!a) { if (A.deToque) { A.deToque = false; abZoomEm(1, 0, 0, 0, 0); } return; } if (a.tipo === 'info') return;
  if (A.zA <= 1.001) A.deToque = true; A.segue = true; const [px, lo, hi] = GBO_PERTO[a.tipo]; A.zA = Math.max(A.zA, Math.min(hi, Math.max(lo, px / (a.v || a.r / 1.25)))); abZoomUi();
}
function gboSegue(A) { if (!A.sel || !A.segue || A.zA <= 1.001) return; const a = A.alvos.find((x) => x.id === A.sel.id) || A.sel; A.oxA = A.W * (A.estreito ? .5 : .62) - a.x * A.zA; A.oyA = A.H * (A.estreito ? .34 : .46) - a.y * A.zA; }
// um quadro. onda: se não vier, ela corre sozinha a partir do pé dele
function gboPinta(A, t, dt, corre = true) {
  const G = A.g, gl = G.gl; if (!G.pronto) { for (const k of ['A', 'B', 'C', 'D']) { const x = gl.getExtension('KHR_parallel_shader_compile'); if (x && !gl.getProgramParameter(G[k].P, x.COMPLETION_STATUS_KHR)) return; } for (const k of ['A', 'B', 'C', 'D']) if (!gl.getProgramParameter(G[k].P, gl.LINK_STATUS)) { console.warn('globo:', gl.getProgramInfoLog(G[k].P), ...gl.getAttachedShaders(G[k].P).map((h) => gl.getShaderInfoLog(h))); gboSai(A); return; } G.pronto = true; G.cv.classList.add('on'); }
  if (G.corDe !== A.T) gboCor(A); if (corre) G.w += dt * 1.7;
  const cY = Math.cos(A.rotY), sY = Math.sin(A.rotY), cX = Math.cos(A.rotX), sX = Math.sin(A.rotX), M = [cY, 0, -sY, sY * sX, cX, cY * sX, sY * cX, -sX, cY * cX], z = A.z, R = A.R * z, cx = A.cx * z + A.ox, cy = A.cy * z + A.oy; // tela (y para cima) -> planeta, por coluna
  if (z < 1.01) G.tb = (G.tb || 0) + dt; else G.tb = G.tb || 0; // ampliado, as esferas param de flutuar
  const sel = A.sel && A.sel.tipo === 'classe' ? A.sel.d.k : null, k1 = 1 - Math.exp(-7 * dt); G.foco += ((sel == null ? 0 : 1) - G.foco) * (A.calmo ? 1 : k1);
  if (sel !== G.antes) { G.antes = sel; if (sel != null && !A.calmo) { G.tq = 0; G.toca = sel; } } if (G.tq >= 0) { G.tq += dt; if (G.tq > 2.5) G.tq = -1; }
  let frente = null; G.bolas.forEach((b, i) => { b.v = b.v || 0; const alvo = b.c.k === sel ? 1 : 0; if (A.calmo) b.up = alvo; else { b.v += ((alvo - b.up) * 90 - b.v * 11) * Math.min(dt, .033); b.up += b.v * Math.min(dt, .033); } // mola
    const nasce = gboS(.2, 1, G.w - 1), ra = b.ra * (1 + .22 * b.up) * nasce, cl = Math.cos(b.la), p = [cl * Math.cos(b.lo), Math.sin(b.la), cl * Math.sin(b.lo)], al = 1 + ra * .97 + .085 * b.up + (A.calmo ? 0 : .004 * Math.sin(G.tb * 1.2 + i * 2)), q = abProj(p), f = abFixo('c' + b.c.k, A.cx + (q[0] - A.cx) * al, A.cy + (q[1] - A.cy) * al, q[2] * al);
    const X = (f[0] - A.cx) / A.R, Y = (A.cy - f[1]) / A.R; G.bo.set([X, Y, f[2], ra], i * 4); G.bc.set(GBO_COR[i % 6], i * 3); G.up[i] = b.up; G.rt[i] = Math.max(0, Math.min(1.1, (G.w / 1.7 - .55 - i * .16) / .9));
    if (b.c.k === G.toca) { const w = [X, Y, f[2]], l = Math.hypot(...w) || 1; G.tp = [0, 1, 2].map((c) => (M[c] * w[0] + M[3 + c] * w[1] + M[6 + c] * w[2]) / l); }
    if (f[2] > -.02 || Math.hypot(X, Y) > 1) A.alvos.push({ id: 'c' + b.c.k, x: f[0], y: f[1], r: Math.max(22 / A.z, ra * A.R * 1.25), v: ra * A.R / (1 + .22 * b.up), tipo: 'classe', d: b.c }); if (f[2] > .5 && (!frente || f[2] > frente.z)) frente = { z: f[2], x: f[0], y: f[1] + ra * A.R, b }; });
  // ele: o pé, o giro e o tamanho que abertura-cifrao.js deu neste quadro
  const c = A.cena, ps = c && c.ps && !c.el.hidden ? c.ps : null, wy = ps ? (cy - ps.y) / R : 0, a = ps ? -ps.rot * Math.PI / 180 : 0, tm = ps ? ps.tam / R : 1, sz = [tm * (1 + (ps ? ps.q || 0 : 0) * .7), tm * (1 - (ps ? ps.q || 0 : 0))], pv = [M[1], M[4], M[7]]; // o polo, visto da tela
  // ampliado e parado: o planeta é desenhado uma vez na resolução inteira e guardado; só as rotas e o que fica por cima continuam andando
  const chave = [A.rotX, A.rotY, z, cx / 99, cy / 99, A.kc].map((v) => v.toFixed(4)).join() + sel + '|' + A.W + A.H, firme = z > 1.01 && !ps && G.w > 5 && G.tq < 0 && !A.arr && !A.voo.size && chave === G.chave && Math.abs(G.foco - (sel == null ? 0 : 1)) < .01 && G.bolas.every((b) => Math.abs(b.v) < .01); G.chave = chave; G.quieto = firme ? (G.quieto || 0) + dt : 0;
  const pronta = G.fino && firme && G.fb && G.am >= GBO_AM.length; if (!pronta) { if (G.quieto > .09) { if (!G.fino) gboTamanho(A, true); } else if (G.fino) gboTamanho(A); }
  const H = G.cv.height, W = G.cv.width; gl.viewport(0, 0, W, H);
  if (!G.fino || !firme) G.am = 0;
  if (G.fino && !pronta && !(G.am > 0)) { G.am = 0; if (G.fb) { gl.deleteFramebuffer(G.fb); gl.deleteTexture(G.fbT); } gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, G.fbT = gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); G.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, G.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, G.fbT, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  if (!G.fino && G.fb) { gl.deleteFramebuffer(G.fb); gl.deleteTexture(G.fbT); G.fb = null; }
  if (G.ceu !== W + 'x' + H) { G.ceu = W + 'x' + H; if (G.ceuT) gl.deleteTexture(G.ceuT); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, G.ceuT = gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); const q = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, q); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, G.ceuT, 0);
    gl.useProgram(G.C.P); gl.uniform1f(gl.getUniformLocation(G.C.P, 'uD'), W / A.W); gl.disable(gl.BLEND); gl.bindVertexArray(G.tela); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(q); }
  const usa = (Q) => { gl.useProgram(Q.P); const U = (n) => (n in Q.u ? Q.u[n] : Q.u[n] = gl.getUniformLocation(Q.P, n)); gl.uniform2f(U('uC'), cx, cy); gl.uniform2f(U('uRes'), A.W, A.H); gl.uniform1f(U('uR'), R); gl.uniform1f(U('uT'), t); gl.uniform1f(U('uD'), W / A.W); gl.uniform1f(U('uClaro'), A.T.escuro || A.T.noite ? 0 : 1); gl.uniform1f(U('uFoco'), G.foco); gl.uniform1f(U('uSat'), G.sat); gl.uniformMatrix3fv(U('uM'), false, M); gl.uniformMatrix3fv(U('uHue'), false, G.hue); gl.uniform4fv(U('uBo'), G.bo); gl.uniform3fv(U('uBc'), G.bc); gl.uniform1fv(U('uUp'), G.up); gl.uniform1i(U('uN'), G.bolas.length); return U; };
  let U; if (!pronta) { if (G.fb) gl.bindFramebuffer(gl.FRAMEBUFFER, G.fb); U = usa(G.A); const j = G.fb ? GBO_AM[G.am] : [0, 0], D = W / A.W; gl.uniform2f(U('uC'), cx + j[0] / D, cy + j[1] / D); gl.uniform1f(U('uFz'), G.fb ? .62 : 1);
    if (G.fb && G.am) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, 1 / (G.am + 1)); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } else gl.disable(gl.BLEND); if (G.fb) G.am++; gl.bindVertexArray(G.tela); gl.uniform1i(U('tH'), 0); gl.uniform1i(U('tS'), 1); gl.uniform1i(U('tE'), 2); gl.uniform1f(U('uAb'), gboS(.62, 0, A.kc)); gl.uniform1f(U('uOnda'), G.w > 5 ? 9 : G.w - .02); gl.uniform1f(U('uTq'), G.tq); gl.uniform3fv(U('uTp'), G.tp); gl.uniform3f(U('uPe'), 0, 1, 0);
  gl.uniform4f(U('uCa'), Math.cos(a), Math.sin(a), ps ? 1 : 0, tm); gl.uniform4f(U('uCp'), ps ? (ps.x - cx) / R : 0, wy, ps ? pv[2] + (ps.longe || 0) : 0, 0); gl.uniform2f(U('uCs'), 1 / sz[0], 1 / sz[1]); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  if (G.fb) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(G.D.P); gl.uniform1i(gl.getUniformLocation(G.D.P, 'tF'), 3); gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, G.fbT); gl.bindVertexArray(G.tela); gl.drawArrays(gl.TRIANGLES, 0, 3); } // com desenho, e não blitFramebuffer, que deixava a tela preta
  // quem alimenta os investimentos é ele: enquanto está no planeta, a luz corre; quando sai, os fios se soltam do polo e entram nas esferas
  if (A.kcA > .5) G.fio = 0; else G.fio = G.fio == null || A.calmo ? 1.2 : Math.min(1.2, G.fio + dt * 1.3);
  if (G.w > .9 && G.fio < 1.1 && G.bolas.length) { U = usa(G.B); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(G.fita); gl.uniform3fv(U('uPv'), pv); gl.uniform1fv(U('uRt'), G.rt); gl.uniform1f(U('uFio'), G.fio); gl.drawArrays(gl.TRIANGLES, 0, G.porFita * G.bolas.length); }
  gboPorCima(A, t, frente, sel);
}
// por cima, no canvas 2D: gastos, aportes e proventos, só nos detalhes
function gboPorCima(A, t, frente, sel) {
  const G = A.g, ctx = A.ctx, T = A.T, k = Math.max(0, 1 - A.kc * 1.6) * gboS(1.2, 2.4, G.w); G.pat.style.opacity = gboS(.45, .05, A.kc); G.pat.style.visibility = A.kc > .45 ? 'hidden' : '';
  const e = G.et, mostra = frente && sel == null && !A.sel && k > .6 && A.z < 1.01; e.classList.toggle('on', !!mostra); if (mostra) { if (G.etK !== frente.b.c.k) { G.etK = frente.b.c.k; e.innerHTML = `${esc(frente.b.c.nome)} <i>${pct(frente.b.c.pct, 0)}</i>`; } const w = (G.etW = G.etW && G.etK === G.etDe ? G.etW : e.offsetWidth); G.etDe = G.etK; e.style.transform = `translate(${Math.max(10, Math.min(A.W - w - 10, frente.x - w / 2)).toFixed(1)}px, ${(frente.y + 10).toFixed(1)}px)`; }
  if (k <= .01) return; const tapa = (p) => G.bolas.some((b, i) => { const X = G.bo[i * 4], Y = G.bo[i * 4 + 1], Z = G.bo[i * 4 + 2], R = G.bo[i * 4 + 3] * A.R; return Z > 0 && Z > p[2] - .4 && Math.hypot(p[0] - A.cx - X * A.R, A.cy - p[1] - Y * A.R) < R; }); // atrás de uma esfera
  // uma conta polida, com o lugar de toque; a escolhida respira
  const conta = (img, id, tipo, d, p, r, toque, al = 1, es = A.sel && A.sel.id === id) => { const q = es && !A.calmo ? r * (1.12 + .10 * Math.sin(t * 4.2)) : r; ctx.globalAlpha = k * al; ctx.drawImage(img, p[0] - q, p[1] - q, 2 * q, 2 * q); A.alvos.push({ id, x: p[0], y: p[1], r: Math.max(toque / Math.max(1, A.z * .7), r * 1.5), v: r, tipo, d }); };
  const um = 1 / A.z, mata = (q, p) => q[2] > 0 || Math.hypot(q[0] - A.cx, q[1] - A.cy) > A.R * p;
  ctx.imageSmoothingQuality = 'high'; const cx = (v) => Math.sqrt(Math.max(0, v)), apo = A.D.apo, em = (a, raio, x, z) => abProj(abRot([Math.cos(a) * raio, 0, Math.sin(a) * raio], x, z)), mv = G.div.length ? G.div[0].valor || 1 : 1;
  // dividendos: contas de ouro, todas na mesma órbita, por dentro da dos aportes
  G.div.forEach((d, i) => { const q = em(i / G.div.length * Math.PI * 2 - t * .07, 1.07, -.62, .5), p = abFixo('d' + i, q[0], q[1], q[2]); if (mata(p, 1) && !tapa(p)) conta(gboDourada(), 'd' + i, 'div', d, p, A.R * (.012 + .016 * cx(d.valor / mv)), 14); });
  // gastos: bolas coral pousadas no mapa, do mesmo tamanho de longe e de perto
  G.luz.forEach((l, i) => { const q = abProj(l.v), r = l.r * A.R, k1 = 1 + .45 * l.r, p = [A.cx + (q[0] - A.cx) * k1, A.cy + (q[1] - A.cy) * k1, q[2]]; if (q[2] < .06 || tapa(p)) return; const al = gboS(.06, .2, q[2]);
    ctx.globalAlpha = k * al * .8; const x = p[0] + r * .30, y = p[1] + r * .46, s = ctx.createRadialGradient(x, y, r * .5, x, y, r * 1.5); s.addColorStop(0, 'rgba(2,5,60,.9)'); s.addColorStop(1, 'rgba(2,5,60,0)'); ctx.fillStyle = s; ctx.beginPath(); ctx.arc(x, y, r * 1.5, 0, 7); ctx.fill(); conta(gboCoral(), 'g' + i, 'gasto', Object.assign({ i }, A.D.gastos[i]), p, r, 16, al); });
  // aportes: bolas de jade, uma por mês, do tamanho do valor: um pouco maiores que as dos dividendos e sempre menores que a menor esfera da carteira (cristal, moeda, anel e mini Cifrão foram recusados)
  apo.forEach((a, i) => { const q = em(i / apo.length * Math.PI * 2 + t * .1, 1.175, .95, .4), p = abFixo('a' + a.mes, q[0], q[1], q[2]); if (mata(p, 1) && !tapa(p)) conta(gboJade(), 'a' + a.mes, 'aporte', a, p, A.R * (.021 + .015 * (a.valor / A.apoMax) ** .7), 16); });
  // o que foi tocado pulsa: ondas finas na cor dele
  const a = A.sel && A.sel.tipo !== 'info' && A.alvos.find((x) => x.id === A.sel.id); if (a) { const r0 = a.v || a.r / 1.25, cor = a.tipo === 'aporte' ? [70, 214, 156] : a.tipo === 'div' ? [255, 190, 70] : a.tipo === 'gasto' ? [255, 116, 138] : [255, 255, 255]; for (let j = 0; j < 2; j++) { const f = A.calmo ? .25 + j * .3 : (t * .62 + j * .5) % 1; ctx.globalAlpha = k * (1 - f) ** 1.5; ctx.strokeStyle = abRgba(cor, 1); ctx.lineWidth = (2.6 - 1.6 * f) * um; ctx.beginPath(); ctx.arc(a.x, a.y, r0 * 1.26 + 2 * um + f * (r0 * .8 + 16 * um), 0, 7); ctx.stroke(); } } ctx.globalAlpha = 1;
}
