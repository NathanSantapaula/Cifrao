/* Onda que atravessa a tela (usada por onda.js). Código de terceiros, empacotado (esbuild) a partir de
   https://liquidglass.onemorethink.dev/r/sweep.json: dom-snapshot, glass-wave-model e glass-wave-renderer.
   e da lente das abas, https://liquidglass.onemorethink.dev/r/tabs.json: engine e glass-lens (sem React; o shader só com o que a barra usa).
   Mudança nossa: os shaders compilam sem travar a tela (state()) e o branco no miolo da onda é regulável (core); dentro da lente das abas o ícone usa sempre a cor
   da escolhida (le), já na cor da aba de destino, e não a de maior contraste. Sem a fonte do pacote aqui: ajuste feito direto neste arquivo.
   motor, pinta, raio e mola são as peças que barra-lente.js usa (a barra de abas).
   - Distortion Waves 0.1.0, MIT License, Copyright (c) 2026 Jakub Antalik (libraries.dev/waves)
   - liquid-glass (dom-snapshot), MIT License, https://github.com/bilalgursen/liquid-glass
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
   (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
   publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
   subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or
   substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
   BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
   OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
var OndaLib=(()=>{var zn=Object.defineProperty;var fa=Object.getOwnPropertyDescriptor;var ha=Object.getOwnPropertyNames;var ma=Object.prototype.hasOwnProperty;var pa=(e,t)=>{for(var a in t)zn(e,a,{get:t[a],enumerable:!0})},ga=(e,t,a,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of ha(t))!ma.call(e,o)&&o!==a&&zn(e,o,{get:()=>t[o],enumerable:!(s=fa(t,o))||s.enumerable});return e};var ba=e=>ga(zn({},"__esModule",{value:!0}),e);var uo={};pa(uo,{motor:()=>Kr,pinta:()=>ea,raio:()=>jr,mola:()=>Ke,COVER_ZONE:()=>ln,WaveRenderer:()=>Tn,defaultStyle:()=>_r,drawDom:()=>Pr,duration:()=>Vn,glassEngineState:()=>Jn,ligaLente:()=>ta,lightStyle:()=>Ur,makeParticles:()=>Wr,newFront:()=>$n,particleAt:()=>Xr,rimLumps:()=>Or,waveFront:()=>Ir});var xa=["TopLeft","TopRight","BottomRight","BottomLeft"];function wr(e,t,a){let s=e.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,t/2,a/2);let o=e.borderTopLeftRadius;return!o.includes("%")&&!o.includes(" ")&&o===e.borderTopRightRadius&&o===e.borderBottomRightRadius&&o===e.borderBottomLeftRadius?Math.min(parseFloat(o)||0,t/2,a/2):xa.map(u=>{let[h="0",b=h]=e[`border${u}Radius`].split(" ");return{x:Math.max(0,Pt(h,t)),y:Math.max(0,Pt(b,a))}})}var Br=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),va=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(a=>({x:Math.max(0,a.x-t),y:Math.max(0,a.y-t)})),an=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function pt(e,t){let a=[],s=0,o=0;for(let u=0;u<e.length;u++){let h=e[u];h==="("?s++:h===")"?s--:h===t&&s===0&&(a.push(e.slice(o,u)),o=u+1)}return a.push(e.slice(o)),a.map(u=>u.trim()).filter(Boolean)}var Pt=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function Xt(e,t){if(!e)return t/2;let a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return a?t*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(e)?Pt(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function Xn(e,t,a){let[s,o,u,h]=pt(e," ");return h?[s==="right"?t-Xt(o,t):Xt(o,t),u==="bottom"?a-Xt(h,a):Xt(h,a)]:((s==="top"||s==="bottom"||o==="left"||o==="right")&&([s,o]=[o,s]),[Xt(s,t),Xt(o,a)])}var yr=new WeakMap;function qt(e,t=""){let a=yr.get(e);if(a&&a.key===t)return a.ok;let s=!1;try{let o=document.createElement("canvas");o.width=o.height=1;let u=o.getContext("2d",{willReadFrequently:!0});u&&(u.drawImage(e,0,0,1,1),u.getImageData(0,0,1,1),s=!0)}catch{}return yr.set(e,{key:t,ok:s}),s}var In=new WeakMap;function Hn(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let a=In.get(e);if(!a){let s=a=new Set;In.set(e,s),e.addEventListener("load",()=>{In.delete(e),s.forEach(o=>o())},{once:!0})}return a.add(t),!1}var wa=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},yn=new Map;function kr(e){let t=yn.get(e);return t||(yn.size>200&&yn.clear(),t=new Image,wa(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,yn.set(e,t)),t}function Mr(e,t,a,s,o,u,h){let b=h.objectFit,l=o.w,c=o.h;if(b!=="fill"){let S=Math.min(o.w/a,o.h/s),k=b==="cover"?Math.max(o.w/a,o.h/s):b==="none"?1:b==="scale-down"?Math.min(1,S):S;l=a*k,c=s*k}let[g,d]=Xn(h.objectPosition,o.w-l,o.h-c),x=Br(u)||l>o.w+.5||c>o.h+.5;x&&(e.save(),e.beginPath(),e.roundRect(o.x,o.y,o.w,o.h,u),e.clip()),e.drawImage(t,o.x+g,o.y+d,l,c),x&&e.restore()}var Sr=new WeakMap,Er=!1;function ya(e,t,a,s,o,u){if(Er)return;let h=`${a}|${u}|${Math.round(s.w)}x${Math.round(s.h)}`,b=Sr.get(t);if(!b||b.key!==h){let l=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],g=[l,...l.querySelectorAll("*")];c.forEach((x,S)=>{let k=getComputedStyle(x),G=g[S];G.removeAttribute("class"),G.style.fill=k.fill,G.style.stroke=k.stroke,G.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(s.w)),l.setAttribute("height",String(s.h)),l.style.color=a;let d=new Image;d.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,b={key:h,image:d},Sr.set(t,b)}Hn(b.image,o)&&(qt(b.image)?e.drawImage(b.image,s.x,s.y,s.w,s.h):Er=!0)}function Rr(e,t){let a=[];for(let s of e){let o=pt(s," "),u=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)u.unshift(o.pop());if(!o.length)continue;let h=o.join(" ").replace(/currentcolor/gi,t);u.length||a.push({color:h,at:null,px:!1});for(let b of u)a.push({color:h,at:parseFloat(b),px:b.endsWith("px")})}return a.length>1?a:null}function Ar(e,t){let a=/^url\((['"]?)(.*)\1\)$/.exec(e);if(a)return{kind:"url",src:a[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!s)return null;let o=!!s[1],u=pt(s[3],","),h=u[0]??"",b=h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=b===""&&h!=="";if(s[2]==="linear"){let k=Math.PI,G="",N=l;if(/^to\s/.test(b)){let z=/top/.test(b)?"t":/bottom/.test(b)?"b":"",M=/left/.test(b)?"l":/right/.test(b)?"r":"";z&&M?G=z+M:k={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[z||M]??Math.PI,N=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(b)){let z=parseFloat(b);k=b.endsWith("turn")?z*Math.PI*2:b.endsWith("grad")?z*Math.PI/200:b.endsWith("rad")?z:z*Math.PI/180,N=!0}let C=Rr(N?u.slice(1):u,t);return C&&{kind:"linear",repeating:o,stops:C,angle:k,corner:G}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(b),[g="",d="center"]=c?b.split(/\s*\bat\s+/):[],x=g.match(/-?[\d.]+(px|%)/g)??[],S=Rr(c?u.slice(1):u,t);return S&&{kind:"radial",repeating:o,stops:S,circle:/circle/.test(g)||x.length===1,extent:/(closest|farthest)-(side|corner)/.exec(g)?.[0]??"farthest-corner",size:x,at:d}}var Mn=new Map;function Ma(e){let t=e.backgroundImage,a=/currentcolor/i.test(t)?`${t}|${e.color}`:t,s=Mn.get(a);return s||(Mn.size>300&&Mn.clear(),s=pt(t,",").map(o=>Ar(o,e.color)),Mn.set(a,s)),s}function Tr(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return a?`${a[1]} / 0)`:e}function Lr(e,t,a,s=1){let o=e.map(g=>g.at===null?null:g.px?g.at/Math.max(t,1e-6):g.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let g=1;g<o.length;g++){if(o[g]===null){let d=g;for(;o[d]===null;)d++;let x=o[g-1],S=Math.max(o[d],x);for(let k=g;k<d;k++)o[k]=x+(S-x)*(k-g+1)/(d-g+1)}o[g]=Math.max(o[g],o[g-1])}let u=[];e.forEach((g,d)=>{let x=o[d],S=e[d-1],k=e[d+1],G=!an(g.color),N=G&&!!S&&an(S.color),C=G&&!!k&&an(k.color);N&&u.push([x,Tr(S.color)]),C&&u.push([x,Tr(k.color)]),!N&&!C&&u.push([x,g.color])});let h=u[0][0],b=u[u.length-1][0],l=b-h;if(a&&l>1e-4){let g=Math.floor(-h/l),d=Math.ceil((s-h)/l)-g;if(d>200)return null;let x=u;u=[];for(let S=g;S<g+d;S++)for(let[k,G]of x)u.push([k+S*l,G]);h+=g*l,b=h+d*l}let c=Math.max(b-h,.02/Math.max(t,1e-6));return{from:h,to:h+c,stops:u.map(([g,d])=>[Math.min(1,Math.max(0,(g-h)/c)),d])}}function Fr(e,t,a,s){if(t.kind==="linear"){let k=t.angle;if(t.corner){let A=Math.atan2(s,a);k={tr:A,br:Math.PI-A,bl:Math.PI+A,tl:-A}[t.corner]??A}let G=Math.sin(k),N=Math.cos(k),C=Math.abs(a*G)+Math.abs(s*N),z=Lr(t.stops,C,t.repeating);if(!z)return;let M=A=>a/2+G*C*(A-.5),v=A=>s/2-N*C*(A-.5),P=e.createLinearGradient(M(z.from),v(z.from),M(z.to),v(z.to));for(let[A,H]of z.stops)P.addColorStop(A,H);e.fillStyle=P,e.fillRect(0,0,a,s);return}let[o,u]=Xn(t.at,a,s),h=[Math.abs(o),Math.abs(a-o)],b=[Math.abs(u),Math.abs(s-u)],l=t.extent.startsWith("closest")?Math.min:Math.max,c=l(...h),g=l(...b);if(t.size.length?(c=Pt(t.size[0],a),g=t.size[1]?Pt(t.size[1],s):c):t.circle?c=g=t.extent.endsWith("corner")?Math.hypot(c,g):l(c,g):t.extent.endsWith("corner")&&(c*=Math.SQRT2,g*=Math.SQRT2),c<.01||g<.01)return;let d=Lr(t.stops,c,t.repeating,Math.hypot(Math.max(...h)/c,Math.max(...b)/g));if(!d)return;let x=Math.max(0,c*d.from),S=e.createRadialGradient(0,0,x,0,0,Math.max(c*d.to,x+.001));for(let[k,G]of d.stops)S.addColorStop(k,G);e.save(),e.translate(o,u),e.scale(1,g/c),e.fillStyle=S,e.fillRect(-o,-u*c/g,a,s*c/g),e.restore()}function Sa(e,t,a,s,o){let u=Ma(t),h=pt(t.backgroundSize,","),b=pt(t.backgroundPosition,","),l=pt(t.backgroundRepeat,",");for(let c=u.length-1;c>=0;c--){let g=u[c];if(!g)continue;let d=null,x=a.w,S=a.h;if(g.kind==="url"){if(d=kr(g.src),!Hn(d,o)||!qt(d))continue;x=d.naturalWidth,S=d.naturalHeight}let k=h[c%h.length]??"auto";if(k==="cover"||k==="contain"){let W=(k==="cover"?Math.max:Math.min)(a.w/x,a.h/S);x*=W,S*=W}else{let[W="auto",J="auto"]=pt(k," "),se=x/S;W!=="auto"&&(x=Pt(W,a.w)),J!=="auto"&&(S=Pt(J,a.h)),d&&W!=="auto"&&J==="auto"&&(S=x/se),d&&W==="auto"&&J!=="auto"&&(x=S*se)}if(!(x>=.5&&S>=.5))continue;let[G,N]=Xn(b[c%b.length]??"0% 0%",a.w-x,a.h-S),C=l[c%l.length]??"repeat",[z,M=z]=C.split(" "),v=C!=="repeat-y"&&z!=="no-repeat",P=C!=="repeat-x"&&M!=="no-repeat",A=a.x+G,H=a.y+N,Y=v?Math.floor((s.x-A)/x):0,te=v?Math.floor((s.x+s.w-A-.01)/x):0,ie=P?Math.floor((s.y-H)/S):0,le=P?Math.floor((s.y+s.h-H-.01)/S):0;if(!((te-Y+1)*(le-ie+1)>400))try{for(let W=ie;W<=le;W++)for(let J=Y;J<=te;J++)e.save(),e.translate(A+J*x,H+W*S),d?e.drawImage(d,0,0,x,S):Fr(e,g,x,S),e.restore()}catch{e.restore()}}}function Ea(e,t,a,s,o,u,h,b){let l=t.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;b.selectNodeContents(t);let g=[...b.getClientRects()].filter(M=>M.width>.5);if(!g.some(h))return;let d=a.textTransform;d==="uppercase"?c=c.toLocaleUpperCase(u):d==="lowercase"?c=c.toLocaleLowerCase(u):d==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(M,v,P)=>v+P.toUpperCase()));let x=a.direction==="rtl";e.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),e.direction=x?"rtl":"ltr",e.textAlign="left",e.fillStyle=a.color,e.textBaseline="alphabetic";let S=e.measureText("Hg\u0130\u015F"),k=S.fontBoundingBoxAscent,G=S.fontBoundingBoxDescent,N=e.measureText(" ").width,C=c.split(" "),z=0;g.forEach((M,v)=>{let P="";if(v===g.length-1)P=C.slice(z).join(" ");else for(;z<C.length;){let Y=P?`${P} ${C[z]}`:C[z];if(P&&e.measureText(Y).width>M.width+1)break;P=Y,z++}if(!P||!h(M))return;let A=v===0&&!x&&/^\s/.test(l)&&M.width-e.measureText(P).width>N*.5?N:0,H=M.top-o+(M.height-(k+G))/2+k;e.fillText(P,M.left-s+A,H)})}var mt;function Ra(e,t,a,s){let o=e.getTransform(),u=o.a,h=o.d,b=Math.max(0,Math.floor(t.x*u+o.e)),l=Math.max(0,Math.floor(t.y*h+o.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*u+o.e))-b,g=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*h+o.f))-l;if(c<1||g<1)return;let d=Math.ceil(s*u*3);mt??=document.createElement("canvas"),mt.width=c+2*d,mt.height=g+2*d;let x=mt.getContext("2d");x&&(x.imageSmoothingEnabled=!1,x.drawImage(e.canvas,b,l,c,g,d,d,c,g),x.drawImage(mt,d,d,1,g,0,d,d,g),x.drawImage(mt,d+c-1,d,1,g,d+c,d,d,g),x.drawImage(mt,0,d,c+2*d,1,0,0,c+2*d,d),x.drawImage(mt,0,d+g-1,c+2*d,1,0,d+g,c+2*d,d),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,a),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(b,l,c,g),e.filter=`blur(${s*u}px)`,e.drawImage(mt,b-d,l-d),e.restore())}function Ta(e,t){let a=e.maskImage||e.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||pt(a,",").length!==1)return null;let s=e.maskSize||"auto",o=e.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(o))return null;let h=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?t.w:t.h,b=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,g,d,x)=>`${h*Number(g)/100+(d==="-"?-1:1)*Number(x)}px`);if(b.includes("calc("))return null;let l=Ar(b,e.color);return l&&l.kind!=="url"?l:null}var La=[],On=0;function Ca(e,t,a,s){let o=e.getTransform(),u=Math.max(0,Math.floor(t.x*o.a+o.e)),h=Math.max(0,Math.floor(t.y*o.d+o.f)),b=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o.a+o.e))-u,l=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*o.d+o.f))-h;if(b<1||l<1)return;let c=La[On]??=[document.createElement("canvas"),document.createElement("canvas")],g=c.map(S=>(S.width=b,S.height=l,S.getContext("2d"))),[d,x]=g;if(!d||!x)return void s();d.drawImage(e.canvas,u,h,b,l,0,0,b,l),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),On++;try{s()}finally{On--,e.restore()}x.drawImage(e.canvas,u,h,b,l,0,0,b,l);try{for(let[S,k]of[[d,"destination-out"],[x,"destination-in"]])S.globalCompositeOperation=k,S.setTransform(o.a,0,0,o.d,o.e-u+t.x*o.a,o.f-h+t.y*o.d),Fr(S,a,t.w,t.h),S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(u,h,b,l),e.drawImage(c[0],u,h),e.globalCompositeOperation="lighter",e.drawImage(c[1],u,h),e.restore()}function Ba(e,t){let a=e.position!=="static",s=(a||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return s?[s<0?0:3,s]:[a||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function ka(e,t){if(!e||e==="none")return null;let a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(a){let G=new Path2D;return G.addPath(new Path2D(a[1]),new DOMMatrix().translate(t.x,t.y)),G}let s=/^inset\((.*)\)$/s.exec(e);if(!s)return null;let[o,u=""]=s[1].split(/\s+round\s+/),h=(G,N)=>G.endsWith("%")?parseFloat(G)/100*N:parseFloat(G)||0,b=o.trim().split(/\s+/),l=h(b[0],t.h),c=h(b[1]??b[0],t.w),g=h(b[2]??b[0],t.h),d=h(b[3]??b[1]??b[0],t.w),x=Math.max(0,t.w-d-c),S=Math.max(0,t.h-l-g),k=new Path2D;return k.roundRect(t.x+d,t.y+l,x,S,Math.min(u?h(u.trim().split(/\s+/)[0],Math.min(x,S)):0,x/2,S/2)),k}var Aa=["Top","Right","Bottom","Left"],Ht=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Cr=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,Wn;function Fa(e){if(Wn?.of===e)return Wn.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return Wn={of:e,is:t},t}function Pr(e,t,a){let{origin:s,region:o,pinnedIn:u,skip:h,onStale:b,cacheKey:l=document.documentElement.className,found:c}=a,g=s.left,d=s.top,x=[],S=M=>!o||M.right>o.left&&M.left<o.right&&M.bottom>o.top&&M.top<o.bottom,k=Fa(document.documentElement.lang),G=document.createRange(),N=(M,v,P=!1,A=getComputedStyle(M),H)=>{if(h?.(M))return;let Y=A.display;if(Y==="none"||A.visibility==="hidden")return;let te=v*Number(A.opacity);if(te<.01)return;let ie=P||M===t?"":A.position;if(ie==="fixed"||ie==="sticky"){x.push({element:M,opacity:v}),c?.pinned.push(M);return}let le=()=>{let $=/flex|grid/.test(Y),q=[];if(A.contentVisibility==="hidden")return;let ce=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let j of M.childNodes){if(ce!==void 0&&j!==ce)continue;if(!(j instanceof Element)){q.push({node:j,childStyle:null,layer:1,z:0});continue}let ne=getComputedStyle(j),ae,ve=ne.position;if(ve!=="fixed"&&ve!=="sticky"&&ne.display!=="contents"&&(ae=j.getBoundingClientRect(),Cr(ae)||!S(ae)))continue;let[ye,Q]=Ba(ne,$);q.push({node:j,childStyle:ne,layer:ye,z:Q,rect:ae})}q.sort((j,ne)=>j.layer-ne.layer||j.z-ne.z);for(let{node:j,childStyle:ne,rect:ae}of q)ne?N(j,te,!1,ne,ae):j.nodeType===Node.TEXT_NODE&&(e.globalAlpha=te,Ea(e,j,A,g,d,k,S,G))};if(Y==="contents"){le();return}let W=H??M.getBoundingClientRect();if(Cr(W)||!S(W))return;if(c){if(P)c.touched=!0;else if(!c.loose){let $=M.style;c.loose=A.animationName!=="none"||A.backgroundImage!=="none"&&A.backgroundAttachment.includes("fixed")||!!$&&!!($.transform||$.translate||$.rotate||$.scale)}}let J={x:W.left-g,y:W.top-d,w:W.width,h:W.height},se=ka(A.clipPath,J);se&&(e.save(),e.clip(se));try{let $=Ta(A,J);$?Ca(e,J,$,()=>z(M,A,W,J,te,le,Y==="inline")):z(M,A,W,J,te,le,Y==="inline")}finally{se&&e.restore()}},C=(M,v,P)=>{let A=M.backgroundClip!=="text",H=A?M.backgroundColor:"";if(A&&an(H)&&(e.beginPath(),e.roundRect(v.x,v.y,v.w,v.h,P()),e.fillStyle=H,e.fill()),A&&M.backgroundImage!=="none"){let Y={...v};o&&(Y.x=Math.max(v.x,o.left-g),Y.y=Math.max(v.y,o.top-d),Y.w=Math.min(v.x+v.w,o.right-g)-Y.x,Y.h=Math.min(v.y+v.h,o.bottom-d)-Y.y);let te=M.backgroundAttachment.includes("fixed")?{x:-g,y:-d,w:innerWidth,h:innerHeight}:v;e.save(),e.beginPath(),e.roundRect(v.x,v.y,v.w,v.h,P()),e.clip(),Sa(e,M,te,Y,b),e.restore()}if(M.borderWidth!=="0px"){let Y=Aa.map(q=>({width:parseFloat(M[`border${q}Width`])||0,line:M[`border${q}Style`],color:M[`border${q}Color`]})),[te,ie,le,W]=Y.map(q=>q.width),J=Y.every(q=>q.width===te&&q.line===Y[0].line&&q.color===Y[0].color),se=[[v.x,v.y],[v.x+v.w,v.y],[v.x+v.w,v.y+v.h],[v.x,v.y+v.h]],$=[[v.x+W,v.y+te],[v.x+v.w-ie,v.y+te],[v.x+v.w-ie,v.y+v.h-le],[v.x+W,v.y+v.h-le]];Y.forEach(({width:q,line:ce,color:j},ne)=>{if(!(!(q>0)||ce==="none"||!an(j)||J&&ne>0)){if(e.save(),e.beginPath(),J)e.roundRect(v.x+q/2,v.y+q/2,v.w-q,v.h-q,va(P(),q/2));else{let[ae,ve,ye,Q]=[se[ne],se[(ne+1)%4],$[(ne+1)%4],$[ne]];Br(P())&&(e.roundRect(v.x,v.y,v.w,v.h,P()),e.clip(),e.beginPath());for(let[Be,Oe]of[Ht(ae,Q),Ht(ve,ye),Ht(ye,ve),Ht(Q,ae)])e.lineTo(Be,Oe);e.clip(),e.beginPath();let Ee=[(ae[0]+Q[0])/2,(ae[1]+Q[1])/2],Ge=[(ve[0]+ye[0])/2,(ve[1]+ye[1])/2];e.moveTo(...Ht(Ee,Ge)),e.lineTo(...Ht(Ge,Ee))}e.lineWidth=q,e.strokeStyle=j,e.setLineDash(ce==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}},z=(M,v,P,A,H,Y,te)=>{let ie,le=()=>ie??=wr(v,P.width,P.height),W=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);W&&Ra(e,A,le(),Number(W[1])),e.globalAlpha=H;let J=te?M.getClientRects():void 0;if(J&&J.length>1){let $=(v.boxDecorationBreak||v.getPropertyValue("-webkit-box-decoration-break"))==="clone",q=v.direction==="rtl",ce=0;for(let ne of J)ce+=ne.width;let j=0;for(let ne of J){let ae={x:ne.left-g,y:ne.top-d,w:ne.width,h:ne.height};e.save(),e.beginPath(),e.rect(ae.x,ae.y,ae.w,ae.h),e.clip(),$||(ae.x-=q?ce-j-ne.width:j,ae.w=ce),j+=ne.width;let ve;C(v,ae,()=>ve??=wr(v,ae.w,ae.h)),e.restore()}}else C(v,A,le);if(M instanceof SVGSVGElement){ya(e,M,v.color,A,b,l);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&qt(M)&&e.drawImage(M,A.x,A.y,A.w,A.h);return}if(M instanceof HTMLImageElement){let $=M.currentSrc||M.src;if(!$)return;let q=M.complete&&M.naturalWidth&&qt(M,$)?M:kr($);Hn(q,b)&&qt(q,$)&&Mr(e,q,q.naturalWidth,q.naturalHeight,A,le(),v);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&qt(M,M.currentSrc)&&Mr(e,M,M.videoWidth,M.videoHeight,A,le(),v);return}let se=M!==t&&v.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;se&&(e.save(),e.beginPath(),e.roundRect(A.x,A.y,A.w,A.h,le()),e.clip()),Y(),se&&e.restore()};N(t,1);for(let M=0;M<x.length;M++){if(u){let v=x[M].element.getBoundingClientRect();if(!(v.right>u.left&&v.left<u.right&&v.bottom>u.top&&v.top<u.bottom))continue}N(x[M].element,x[M].opacity,!0)}e.globalAlpha=1}var sn={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var Nr={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Pa(e){for(let t in sn)if(sn[t]===e)return Nr[t];return e}var Vt={colour:.6,blur:.35,trail:.5};function Ur(e){let t={...e};return t.strength*=Vt.colour,t.rimStrength*=Vt.colour,t.hairlineOpacity*=Vt.colour,t.gatherGlow*=Vt.colour,t.blur*=Vt.blur,t.blurBehind*=Vt.trail,(e.palette===sn.mono||e.palette===Nr.mono)&&(t.hairlineOpacity=0),t.palette=Pa(e.palette),t}function _r(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:sn.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:sn.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Vn(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Yn(e,t,a,s){let o=(u,h,b)=>{let l=1-u;return 3*l*l*u*h+3*l*u*u*b+u*u*u};return u=>{if(u<=0)return 0;if(u>=1)return 1;let h=0,b=1;for(let l=0;l<24;l++){let c=(h+b)/2;o(c,e,a)<u?h=c:b=c}return o((h+b)/2,t,s)}}var zr=Yn(.22,1,.36,1),on=[.22,1,.36,1],Dr=zr;function Da(e){let t=e.easeX1??.22,a=e.easeY1??1,s=e.easeX2??.36,o=e.easeY2??1;return t===.22&&a===1&&s===.36&&o===1?zr:((t!==on[0]||a!==on[1]||s!==on[2]||o!==on[3])&&(on=[t,a,s,o],Dr=Yn(Math.min(Math.max(t,0),1),a,Math.min(Math.max(s,0),1),o)),Dr)}var Gr=Yn(.42,0,.58,1),ze=(e,t,a)=>{let s=Math.min(Math.max((a-e)/(t-e),0),1);return s*s*(3-2*s)};function $n(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var ln=60,Ga=1.4,Na=.22,Ua=.5,_a=100,za=.45,Ia=.2,Oa=.55;function Ir(e,t,a,s,o,u,h){let b=Vn(o),l=Math.min(Math.max(e,0),1)*b,c=l-o.anticipation,g=ze(0,Math.max(o.anticipation,.001),l),d=Math.min(Math.max(c/o.travel,0),1),x=Da(o)(d),S=o.type==="center",k=o.type==="horizontal",G=S?1:Ga,N=t.x+t.w/2,C=t.y+t.h/2,z=Math.min(t.w,t.h)/2,M=k?t.h:t.w,v=S?0:Math.max(0,M/2-z),P=k?Math.PI/2:0,A=Math.cos(P),H=Math.sin(P),Y=0;if(!S&&u){let Ge=k?u.y-C:u.x-N;Y=Math.min(Math.max(Ge/Math.max(M/2,1),-1),1)}let te=Y*M/2*o.orientation,ie=Y*o.orientation*za,le=P+ie,W=ze(0,.45,x),J=Math.cos(le),se=Math.sin(le),$=0;for(let Ge=0;Ge<4;Ge++){let Be=(Ge&1?a:0)-N-te*A,Oe=(Ge&2?s:0)-C-te*H;$=Math.max($,Math.hypot((J*Be+se*Oe)*G,-se*Be+J*Oe))}let q=$+(o.swell+ln)*G,ce=1-ze(Ia,Oa,d),j=z+Math.max(o.launchGap,0),ne=c<0?j+o.inhale*(1-g):j+(q+_a-j)*x,ae=Math.min(Ua*Math.max(o.gatherGlow,0),1),ve=z-o.rimSoftness,ye=$+(o.rimSoftness+o.swell)*G,Q=h??$n(),Ee=ze(0,.1,x);return Q.ox=N+te*Ee*A,Q.oy=C+te*Ee*H,Q.tilt=P+ie*Ee,Q.spine=v*(1-W),Q.radius=ne,Q.moved=x,Q.squash=1+(G-1)*ze(0,.5,x),Q.time=l,Q.energy=ze(0,.05,d)*ce,Q.swell=o.swell*ze(0,.3,x),Q.width=a,Q.height=s,Q.gravity=o.pull*g*(1-ze(0,Na,c)),Q.glow=c<0?ae*g:(ae+(1-ae)*ze(0,.07,d))*ce,Q.clearRadius=ve+(ye-ve)*Gr((c-o.linger)/Math.max(o.rimFade,.01)),Q.hairClearRadius=ve+(ye-ve)*Gr((c-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),Q.rim=o.rimStrength*ze(0,.1,d)*(1-ze(.9,1,l/b)),Q.sparkle=ze(0,Math.max(o.anticipation,.001)*.35,l),Q.flying=Math.max(c,0),Q.launched=c>0,Q.hasCleared=ne>q,Q.ring=S,Q.sideways=k,Q.hold=S?z:0,Q}var Dt=7,Wa=new Float32Array(Dt*3),qn=(e,t,a)=>{let s=Math.sin(e*t+a)*43758.5453;return s-Math.floor(s)};function Or(e,t,a,s,o){let u=Math.max(t/2-s,0),h=Math.max(a/2-s,0),b=4*(u+h+.5*Math.PI*s),l=Wa;for(let c=0;c<Dt;c++){let g=qn(c,12.9898,1.3),d=qn(c,78.233,4.1),x=qn(c,39.425,2.7),S=b*(c+.35*g)/Dt+e*(-22+44*d)*(1+2*o),k=b/Dt*(.2+.25*x),G=(.25+.3*o)*Math.sin(e*(1.1+1.2*g)*(1+o)+c*2.4);l[c*3]=S,l[c*3+1]=k,l[c*3+2]=(.2+2.6*d)*(1+G)}return l}var Xa=.22,Ha=.3,Sn=(e,t,a)=>{let s=Math.sin(e*12.9898+t*78.233+a*37.719)*43758.5453;return s-Math.floor(s)};function Wr(e){let t=[];for(let a=0;a<Math.round(e.particleCount);a++){let s=a+1,o=h=>s*h%1,u=o(.5497004779);t.push({index:s,column:(o(.7548776662)*2-1)*.92,heading:o(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:o(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*o(.6457513111)),size:e.particleSize*(.55+.45*u*u),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return t}function Xr(e,t,a,s,o={x:0,y:0,a:0}){let u=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),h=e.brightness*(.7+.3*u),b=Math.min(Math.max(s.particleSpread,0),1),l=a.x+a.w/2,c=a.y+a.h/2;if(!t.launched){let M=t.time/e.hop+e.hopOffset,v=Math.floor(M),P=M-v,A=ze(0,.25,P)*(1-ze(.55,1,P)),H=1-ze(s.anticipation*.75,s.anticipation,t.time),Y=t.sparkle*A*H*h*s.gatherDots;if(t.ring){let Q=Sn(e.index,v,1)*2*Math.PI,Ee=Math.min(a.w,a.h)/2+s.particleGap+s.particleFlight,Be=Ee+Math.max(s.particleReach-Ee,0)*Sn(e.index,v,2)-s.particleFlight*P*P;return o.x=l+Math.cos(Q)*Be,o.y=c+Math.sin(Q)*Be,o.a=Y,o}let te=(t.sideways?a.h:a.w)/2,ie=(t.sideways?a.w:a.h)/2,le=(Sn(e.index,v,1)*2-1)*(te+24),W=s.particleGap+s.particleFlight,J=W+Math.max(s.particleReach-W,0)*Sn(e.index,v,2),se=Math.min(a.w,a.h)/2,$=ie+J,q=Math.min(Math.max(le,-te+se),te-se),ce=t.sideways?l+$:l+le,j=t.sideways?c+le:c-$,ne=(t.sideways?l+ie:l+q)-ce,ae=(t.sideways?c+q:c-ie)-j,ve=Math.max(Math.hypot(ne,ae),1),ye=s.particleFlight*P*P;return o.x=ce+ne/ve*ye,o.y=j+ae/ve*ye,o.a=Y,o}let d=(1-ze(e.life*.55,e.life,t.flying))*h,x=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let M=Math.min(a.w,a.h)/2,v=M+((t.radius-M)*e.pace+e.drift*t.flying)*b,P=Math.cos(e.heading),A=Math.sin(e.heading);return o.x=t.ox+P*v-A*x,o.y=t.oy+A*v+P*x,o.a=d,o}let S=Math.min(a.w,a.h)/2,k=1+Xa*t.moved*e.pace*b,G=e.column*(t.sideways?a.h:a.w)/2*k+x,N=(S+(t.radius-S)*e.pace*b)*(1-Ha*e.column*e.column)+e.drift*t.flying*b,C=Math.cos(t.tilt),z=Math.sin(t.tilt);return o.x=t.ox+C*G+z*N,o.y=t.oy+z*G-C*N,o.a=d,o}function En(e){let t=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[a,s,o]=[t(e[0]),t(e[1]),t(e[2])],u=Math.cbrt(.4122214708*a+.5363325363*s+.0514459929*o),h=Math.cbrt(.2119034982*a+.6806995451*s+.1073969566*o),b=Math.cbrt(.0883024619*a+.2817188376*s+.6299787005*o);return[.2104542553*u+.793617785*h-.0040720468*b,1.9779984951*u-2.428592205*h+.4505937099*b,.0259040371*u+.7827717662*h-.808675766*b]}var Kn=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,qa=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Va=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Ya=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform float uCore;
uniform vec3 uLumps[${Dt}];
out vec4 outColor;

const float coverZone = ${ln.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Dt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * uCore * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,$a=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Ka=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function Hr(e,t,a){let s=e.createShader(t);return e.shaderSource(s,a),e.compileShader(s),s}function Rn(e,t,a){let s=e.createProgram();e.attachShader(s,Hr(e,e.VERTEX_SHADER,t)),e.attachShader(s,Hr(e,e.FRAGMENT_SHADER,a)),e.bindAttribLocation(s,0,"aPos"),e.bindAttribLocation(s,0,"aDot"),e.linkProgram(s);let o=new Map;return{p:s,loc:h=>(o.has(h)||o.set(h,e.getUniformLocation(s,h)),o.get(h))}}var ja=["uC0","uC1","uC2","uR0","uR1","uR2"],Gt=7;function qr(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Tn=class{constructor(t,a={}){this.canvas=t;this.alpha=!!a.alpha;let s=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!s,this.gl=s,!s){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Rn(s,Kn,Ya),this.blur=Rn(s,Kn,qa),this.copy=Rn(s,Kn,Va),this.dot=Rn(s,$a,Ka),this.quad=s.createBuffer(),s.bindBuffer(s.ARRAY_BUFFER,this.quad),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW),this.dots=s.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}state(){if(this.lost)return-1;let t=this.gl,a=[this.main,this.blur,this.copy,this.dot],s=t.getExtension("KHR_parallel_shader_compile");return s&&!a.every(o=>t.getProgramParameter(o.p,s.COMPLETION_STATUS_KHR))?0:a.every(o=>t.getProgramParameter(o.p,t.LINK_STATUS))?1:-1}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,a,s,o=!1){let u=this.gl,h=u.createTexture();return u.bindTexture(u.TEXTURE_2D,h),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s?u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,s):u.texImage2D(u.TEXTURE_2D,0,u.RGBA,t,a,0,u.RGBA,u.UNSIGNED_BYTE,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,o?u.LINEAR_MIPMAP_LINEAR:u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),o&&u.generateMipmap(u.TEXTURE_2D),h}target(t,a){let s=this.gl,o=this.texture(t,a),u=s.createFramebuffer();return s.bindFramebuffer(s.FRAMEBUFFER,u),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,o,0),{tex:o,fb:u,w:t,h:a}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let a=this.gl;a.useProgram(t.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(t,a,s,o,u){let h=this.gl,b=a/this.sizePt.w,l=o*b,c=Math.max(1,Math.round(l/5)),g=Math.max(1,Math.round(a/c)),d=Math.max(1,Math.round(s/c)),x=u;(!x||x.w!==g||x.h!==d)&&(this.drop(x),x=this.target(g,d));let S=this.scratch(g,d);h.viewport(0,0,g,d),h.bindFramebuffer(h.FRAMEBUFFER,x.fb),h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,t),h.useProgram(this.copy.p),h.uniform1i(this.copy.loc("uTex"),0),h.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let k=l/c;return h.useProgram(this.blur.p),h.uniform1i(this.blur.loc("uTex"),0),h.uniform1f(this.blur.loc("uSigma"),Math.max(k,.01)),h.bindFramebuffer(h.FRAMEBUFFER,S.fb),h.bindTexture(h.TEXTURE_2D,x.tex),h.uniform2f(this.blur.loc("uStep"),1/g,0),this.quadDraw(this.blur),h.bindFramebuffer(h.FRAMEBUFFER,x.fb),h.bindTexture(h.TEXTURE_2D,S.tex),h.uniform2f(this.blur.loc("uStep"),0,1/d),this.quadDraw(this.blur),h.bindFramebuffer(h.FRAMEBUFFER,null),x}scratches=new Map;scratch(t,a){let s=`${t}x${a}`,o=this.scratches.get(s);return o||(o=this.target(t,a),this.scratches.set(s,o)),o}setScreen(t,a,s,o,u="content"){if(!this.ok)return;let h=this.gl,{w:b,h:l}=qr(t);this.sizePt.w=a,this.sizePt.h=s;let c=this.screens[u];c&&(c.w!==b||c.h!==l)&&(this.dropScreen(c),c=null),c?(h.bindTexture(h.TEXTURE_2D,c.sharp),h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,t),h.generateMipmap(h.TEXTURE_2D)):c={sharp:this.texture(b,l,t,!0),near:null,far:null,w:b,h:l},c.near=this.blurred(c.sharp,c.w,c.h,Gt,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(o,Gt),c.far),this.screens[u]=c,this.farBlur=o}setSize(t,a){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(a,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,a,s,o){if(!this.ok)return;let u=this.screens[t];if(!u)return;let{w:h,h:b}=qr(a);if(s<0||o<0||s+h>u.w||o+b>u.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,u.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,s,o,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(t){if(!this.ok)return;let a=this.screens[t];a&&(a.near=this.blurred(a.sharp,a.w,a.h,Gt,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,Gt),a.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(t,Gt),a.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,a,s,o,u={}){if(!this.ok)return;let h=this.screens.content;if(!h&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let b=u.same?h:this.screens.revealed??h,l=this.gl,c=this.canvas.width,g=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,g),l.disable(l.BLEND);let d=this.main;l.useProgram(d.p);let x=h?null:this.blankTexture();for(let v=0;v<6;v++){let P=v<3?h:b,A=P?v%3===0?P.sharp:v%3===1?P.near.tex:P.far.tex:x;l.activeTexture(l.TEXTURE0+v),l.bindTexture(l.TEXTURE_2D,A),l.uniform1i(d.loc(ja[v]),v)}l.uniform2f(d.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(d.loc("uPx"),c,g);let S=!!t;if(l.uniform1i(d.loc("uLive"),S?1:0),!t){l.uniform1i(d.loc("uRevealed"),0),this.quadDraw(d);return}let k=h?Math.min(Math.max(u.gain??1,0),1):0,G=t.energy*k,N=t.gravity*k,C=this.field;C[0]=t.ox,C[1]=t.oy,C[2]=t.spine,C[3]=t.radius,C[4]=t.squash,C[5]=t.time,C[6]=G,C[7]=t.swell,C[8]=t.width,C[9]=t.height,C[10]=N,C[11]=t.glow,C[12]=t.clearRadius,C[13]=t.rim,C[14]=t.tilt,C[15]=t.ring?1:0,C[16]=t.hold,C[17]=t.launched?1:0,C[18]=t.hairClearRadius,l.uniform1fv(d.loc("uF"),C);let z=G>0;l.uniform1i(d.loc("uContent"),t.hasCleared?0:1),l.uniform1i(d.loc("uRevealed"),t.launched?1:0),l.uniform1i(d.loc("uLens"),z||N>0?1:0),l.uniform1i(d.loc("uSame"),u.same||b===h?1:0),l.uniform1i(d.loc("uRound"),u.round?1:0),l.uniform1f(d.loc("uFloor"),Math.min(Math.max(u.floor??(this.alpha?0:1),0),1)),l.uniform1f(d.loc("uRelease"),Math.max(u.release??0,0)),l.uniform1f(d.loc("uAmplitude"),a.amplitude),l.uniform1f(d.loc("uLensWidth"),a.lensWidth),l.uniform1f(d.loc("uAberration"),a.aberration),l.uniform1f(d.loc("uBlur"),z?Math.max(a.blur,Gt):0),l.uniform1f(d.loc("uBlurAhead"),a.blurAhead),l.uniform1f(d.loc("uBlurBehind"),a.blurBehind),l.uniform1f(d.loc("uNear"),Gt);let M=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let v=0;v<M;v++)this.pal.set(En(a.palette.colors[v]),v*3);this.ahead.set(En(a.palette.ahead)),this.behind.set(En(a.palette.behind))}if(l.uniform3fv(d.loc("uPal"),this.pal),l.uniform1i(d.loc("uPalCount"),Math.max(M,1)),l.uniform3fv(d.loc("uAhead"),this.ahead),l.uniform3fv(d.loc("uBehind"),this.behind),l.uniform1f(d.loc("uLead"),a.lead),l.uniform1f(d.loc("uTail"),a.tail),l.uniform1f(d.loc("uStrength"),a.strength),l.uniform1f(d.loc("uRimWidth"),a.rimWidth),l.uniform1f(d.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(d.loc("uCorner"),a.cornerRadius),l.uniform1f(d.loc("uUneven"),a.rimUnevenness),l.uniform1f(d.loc("uPulse"),a.rimPulse),l.uniform1f(d.loc("uHairW"),a.hairlineWidth),l.uniform1f(d.loc("uHairO"),a.hairlineOpacity),l.uniform1f(d.loc("uHairWhite"),a.hairlineWhite),l.uniform1f(d.loc("uLight"),u.light?1:0),l.uniform1f(d.loc("uCore"),u.core??(u.light?0:1)),l.uniform3fv(d.loc("uLumps"),s),this.quadDraw(d),o&&o.count>0){let v=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(v.p),l.uniform2f(v.loc("uSize"),this.sizePt.w,this.sizePt.h);let P=c/this.sizePt.w;l.uniform1f(v.loc("uScale"),P),l.uniform1f(v.loc("uLight"),u.light?1:0),l.uniform1f(v.loc("uPoint"),Math.ceil((a.particleSize+1)*P)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<o.data.length&&(l.bufferData(l.ARRAY_BUFFER,o.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=o.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,o.data,0,o.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,o.count),l.disable(l.BLEND)}}prime(t,a,s,o,u={}){if(!this.ok)return;let h=this.gl;h.enable(h.SCISSOR_TEST),h.scissor(0,0,1,1),this.render(t,a,s,o,u),h.disable(h.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let a of this.scratches.values())this.drop(a);this.scratches.clear();for(let a of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(a.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};function Ke(e,t,{omega:a,zeta:s},o){let u=e.x-t;if(s>.9995){let l=e.v+a*u,c=Math.exp(-a*o);e.x=t+(u+l*o)*c,e.v=(e.v-a*l*o)*c}else{let l=a*Math.sqrt(1-s*s),c=(e.v+s*a*u)/l,g=Math.exp(-s*a*o),d=Math.cos(l*o),x=Math.sin(l*o),S=(u*d+c*x)*g;e.x=t+S,e.v=g*l*(c*d-u*x)-s*a*S}let h=Math.max(1,Math.abs(t)),b=Math.abs(e.x-t)<5e-4*h&&Math.abs(e.v)<.005*h;return b&&(e.x=t,e.v=0),!b}var un={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},oe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Zn={...un,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Za={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Vr={...un,stack:3.5,hold:.5},go={...Zn,stack:Vr.stack,hold:Vr.hold},Ie={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},cn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},xe={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},at={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ja(e){return at.on?Math.min(Math.max(at.reach*e,at.reachMin),Math.max(at.reachMin,at.reachMax)):0}var jn=new WeakSet;function Yr(e,t,a=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*a/t+1)):0}var ot=(e,t,a)=>e+(t-e)*a,Z=(e,t=0,a=1)=>Math.max(t,Math.min(a,e)),Ln=(e,t,a)=>{let s=Z((a-e)/(t-e));return s*s*(3-2*s)};var Qa=120,$r=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],eo=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,to=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,no=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
const vec3 uDrop = vec3(0.0);
const vec4 uDrops[4] = vec4[4](vec4(0.0),vec4(0.0),vec4(0.0),vec4(0.0));
const float uDropCount = 0.0;
const vec4 uBlob = vec4(0.0);
const vec2 uBlobShape = vec2(0.0), uBlobNeck = vec2(0.0), uBlobFade = vec2(0.0, 0.5);
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost;
const float uFrostBlur = 0.0, uFrostMix = 1.0;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0, 0.0, 1.0, 0.0);
const float uBezelShine = 0.0;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
const float uGlowBlob = 1.0;
uniform vec4 uLight;
const vec4 uBlobMat = vec4(0.0, 0.0, 1.6, 0.35);
const vec4 uBlobLine = vec4(0.0, 0.0, 0.0, 1.0);
const vec4 uBlobLook = vec4(0.0, 0.0, 0.0, 1.0);
uniform sampler2D uFrostPic;
const vec4 uFrostPass = vec4(0.0);
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
const float uNearCount = 0.0;
const vec4 uZero[4] = vec4[4](vec4(0.0),vec4(0.0),vec4(0.0),vec4(0.0));
#define uNearShape uZero
#define uNearTint uZero
#define uNearLine uZero
#define uNearLook uZero
#define uNearShade uZero
#define uNearMirror uZero
#define uNearGlow uZero
#define uNearLight uZero
#define uNear uZero
const vec2 uNearPair[4] = vec2[4](vec2(0.0),vec2(0.0),vec2(0.0),vec2(0.0));
const float uNearFade = 1.0;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 0; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 0; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 0; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 0; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 0; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 0; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 0; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 0; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`,gt;function Jn(){return gt===void 0&&(gt=ro()),!gt||Yt===null?"none":!Yt&&gt.khr&&!gt.gl.getProgramParameter(gt.program,gt.khr.COMPLETION_STATUS_KHR)?"building":"ready"}function ro(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0});if(!t)return null;let a=t.getExtension("KHR_parallel_shader_compile"),s=(b,l)=>{let c=t.createShader(b);return c?(t.shaderSource(c,l),t.compileShader(c),c):null},o=s(t.VERTEX_SHADER,eo),u=s(t.FRAGMENT_SHADER,no),h=t.createProgram();return!o||!u||!h?null:(t.attachShader(h,o),t.attachShader(h,u),t.linkProgram(h),{gl:t,glCanvas:e,compile:s,vs:o,fs:u,program:h,khr:a})}function ao(){if(!gt)return null;let{gl:e,glCanvas:t,compile:a,vs:s,fs:o,program:u}=gt;if(!e.getProgramParameter(u,e.LINK_STATUS)){for(let n of[s,o])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(u),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let h=e.getAttribLocation(u,"a");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0);let b=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},l=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},c=n=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(n),n&&e.generateMipmap(e.TEXTURE_2D),r},g=b(),d=(n,r,f,m)=>n.tex&&n.w===r&&n.h===f?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),l(m),e.texStorage2D(e.TEXTURE_2D,m?Math.floor(Math.log2(Math.max(r,f)))+1:1,e.RGBA8,r,f),n.w=r,n.h=f,!0),x=(n,r,f,m)=>{let y=r.width,p=r.height;if(d(n,y,p,f)&&(m=null),m&&g.ctx){let i=Math.min(y,Math.max(g.canvas.width,m.w)),L=Math.min(p,Math.max(g.canvas.height,m.h));(g.canvas.width!==i||g.canvas.height!==L)&&(g.canvas.width=i,g.canvas.height=L),m={x:Math.min(m.x,y-i),y:Math.min(m.y,p-L),w:i,h:L};let B=g.ctx;B.globalCompositeOperation="copy",B.imageSmoothingEnabled=!1,B.drawImage(r,m.x,m.y,m.w,m.h,0,0,m.w,m.h),e.texSubImage2D(e.TEXTURE_2D,0,m.x,p-m.y-m.h,e.RGBA,e.UNSIGNED_BYTE,g.canvas)}else m=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return f&&e.generateMipmap(e.TEXTURE_2D),m??null},S=b(),k=b();if(!S.ctx||!k.ctx)return null;let G=12,N=new Map,C=0,z=(n,r)=>{let f=b();return f.canvas.width=n,f.canvas.height=r,f},M=(n,r,f,m)=>{let y=`${n}x${r}|${f}x${m}`,p=N.get(y);if(!p){if(N.size>=G){let i="",L=1/0;for(let[U,O]of N)O.used<L&&([i,L]=[U,O.used]);let B=N.get(i);for(let U of B?[B.back,B.front]:[])U&&(U.canvas.width=U.canvas.height=0);N.delete(i)}N.set(y,p={back:z(n,r),front:null,used:0})}return f&&!p.front&&(p.front=z(f,m)),p.used=++C,p},v={most:2},P=(n,r)=>{let f=n.refraction;if(!f||n.blob?.material||Z(f.blurMix??1)<1)return 0;let m=Math.max(0,f.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r;return m>0?Z(Math.floor(Math.log2(m*.8)-.5),0,v.most):0},A=new Map,H=b();if(!H.ctx)return null;let Y=[],te=new Map,ie=.5,le=new Set,W=.25,J=2,se=document.createElement("canvas"),$=se.getContext("2d",{willReadFrequently:!0}),q=n=>{if(!$)return null;let r=Math.max(1,Math.round(n.width*W)),f=Math.max(1,Math.round(n.height*W));return(se.width<r||se.height<f)&&(se.width=Math.max(se.width,r),se.height=Math.max(se.height,f)),$.globalCompositeOperation="copy",$.imageSmoothingQuality="high",$.drawImage(n,0,0,n.width,n.height,0,0,r,f),$.getImageData(0,0,r,f).data},ce=(n,r)=>{if(n.length!==r.length)return!0;for(let f=0;f<n.length;f++)if(Math.abs(n[f]-r[f])>J)return!0;return!1},j,ne=()=>{if(j!==void 0)return j;j=null;let n=a(e.FRAGMENT_SHADER,to),r=e.createProgram(),f=e.createFramebuffer();return!n||!r||!f||(e.attachShader(r,s),e.attachShader(r,n),e.bindAttribLocation(r,h,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(u),j={program:r,at:e.getUniformLocation(r,"uMix"),fbo:f,sure:!1})},ae=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},ve=(n,r,f,m)=>{let y=ne();if(!y)return ae(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),d(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,y.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!y.sure&&(y.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),j=null,ae(n);e.viewport(0,0,n.w,n.h),e.useProgram(y.program),e.uniform4f(y.at,n.dx,n.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(u),e.viewport(0,0,f,m),e.generateMipmap(e.TEXTURE_2D)},ye=400,Q=2e3,Ee=!1,Ge=!1,Be={back:c(!0),front:c(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Be.front),e.activeTexture(e.TEXTURE0);let Oe=120,St={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(u,"uBack"),0),e.uniform1i(e.getUniformLocation(u,"uFront"),1),e.uniform1i(e.getUniformLocation(u,"uAround"),2);let it={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(u,"uFrostPic"),3);let Et=e.getUniformLocation(u,"uFrostPass"),bt=0,de={tex:null,fbo:null,w:0,h:0,broken:!1},dn=(n,r)=>{if(de.broken)return!1;if(de.tex&&de.w>=n&&de.h>=r)return!0;let f=Math.max(de.w,n),m=Math.max(de.h,r);return de.tex&&e.deleteTexture(de.tex),de.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,de.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,f,m),de.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,de.tex,0),de.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),de.w=f,de.h=m,!de.broken},$t=new Map,Kt=n=>($t.has(n)||$t.set(n,e.getUniformLocation(u,n)),$t.get(n)??null),Se=[],xt=[],st=[],R=(n,r,f,m,y)=>{xt.push(n),st.push(f===void 0?1:m===void 0?2:y===void 0?3:4),Se.push(r,f??0,m??0,y??0)},Nt=new Map,jt=()=>{for(let n=0;n<xt.length;n++){let r=n*4,f=Se[r],m=Se[r+1],y=Se[r+2],p=Se[r+3],i=Nt.get(xt[n]);if(i&&i[0]===f&&i[1]===m&&i[2]===y&&i[3]===p)continue;i?[i[0],i[1],i[2],i[3]]=[f,m,y,p]:Nt.set(xt[n],i=[f,m,y,p]);let L=Kt(xt[n]);st[n]===1?e.uniform1f(L,f):st[n]===2?e.uniform2f(L,f,m):st[n]===3?e.uniform3f(L,f,m,y):e.uniform4f(L,f,m,y,p)}},Rt=new WeakMap,Ve=new Set,Zt=window.matchMedia("(prefers-reduced-motion: reduce)"),Tt=!1,Ut=document.createElement("canvas");Ut.width=Ut.height=1;let lt=Ut.getContext("2d",{willReadFrequently:!0}),vt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Lt=new Map,fn=n=>{if(!lt)return[1,1,1,1];let r=vt.test(n)&&!/currentcolor/i.test(n),f=r?Lt.get(n):void 0;if(f)return[f[0],f[1],f[2],f[3]];let m=document.createElement("span");m.style.color=n,document.body.appendChild(m);let y=getComputedStyle(m).color;m.remove(),lt.clearRect(0,0,1,1),lt.fillStyle=y,lt.fillRect(0,0,1,1);let[p,i,L,B]=lt.getImageData(0,0,1,1).data;return r&&(Lt.size>400&&Lt.clear(),Lt.set(n,[p/255,i/255,L/255,B/255])),[p/255,i/255,L/255,B/255]},fe={x:0,y:0,active:!1,moved:!1,mix:0},ge={x:0,y:0,over:null,id:-1},He=new Map,_t=!1,Ne=n=>n.canvas.parentElement,Bn=n=>!!n.blob&&Math.abs(ge.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(ge.y-(n.sy+n.blob.y))<=n.blob.hy,T=(n,r)=>{if((Math.abs(ge.x-r.sx)>r.hx||Math.abs(ge.y-r.sy)>r.hy)&&!Bn(r))return!1;if(r.free)return!0;let f=Ne(n);return!!f&&ge.over instanceof Node&&f.contains(ge.over)&&!f.matches(':disabled, [data-disabled], [aria-disabled="true"]')},_=n=>{let r=Ne(n);for(let[f,m]of He){let y=Ne(f);if(f!==n&&!m.free&&f.visible&&r&&y&&y!==r&&r.contains(y)&&T(f,m))return!1}return!0},D=(n,r,f)=>{let m=He.get(n);if(!m)return!1;let y=m.press||m.key,p=Ie.on&&y?Ie.press:0;if(f){let i=m.glow.x!==p;return m.glow.x=p,m.glow.v=0,i}return Ke(m.glow,p,y?{omega:2*Math.PI/Math.max(Ie.rise,.01),zeta:Z(1-Ie.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ie.fade,.01),zeta:1},r)},X=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",K=new Map,Re=(n,r=!1)=>{if(r)return{...Re(n),...Za};if(n<=0)return un;if(n>=1)return Zn;let f={...un};for(let m of Object.keys(f))f[m]=ot(un[m],Zn[m],n);return f},ue=(n,r,f,m,y,p=!1,i=!1)=>{let L=Ne(n);if(!L)return null;let B=K.get(n);B||K.set(n,B={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let U=L.getBoundingClientRect();B.glow.x<.08&&(B.spread.x=B.spread.v=0),B.x=r===void 0?0:Z(r-(U.left+U.width/2),-U.width/2,U.width/2),B.y=f===void 0?0:Z(f-(U.top+U.height/2),-U.height/2,U.height/2),B.choice=!!m,B.halo=p,B.brief=i,B.height=(m??y??L).offsetHeight,B.small=m?0:1-Ln(2,2.4,(y??L).offsetWidth/Math.max(B.height,1));let O=Re(B.small,B.brief);return B.level=Math.min(Math.max(B.glow.x,0)+(m?O.select:1),O.stack),B.hold=O.hold,be(),B},Ue=(n,r,f)=>{let m=K.get(n);if(!m)return!1;if(f){let U=m.glow.x!==0;return m.glow.x=m.glow.v=m.spread.x=m.spread.v=m.hold=0,U}let y=m.by!==-1||m.key||m.hold>0,p=m.hold>0;m.hold=Math.max(0,m.hold-r);let i=Re(m.small,m.brief),L=Ke(m.glow,y?m.level:0,{omega:y?i.riseSpeed:i.fadeSpeed,zeta:1},r),B=Ke(m.spread,y||m.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},r);return p||L||B&&m.glow.x>.004},Ze=n=>{let r=K.get(n);if(!r||r.glow.x<=.004)return;let f=Re(r.small,r.brief),m=Math.max(.5,n.grow??1),y=Z(r.spread.x),p=r.choice?f.selectReach+f.selectSpread*y:f.reach+f.spread*y;return{x:r.x/m,y:r.y/m,r:r.height*p,amount:Math.max(0,r.glow.x)*f.amount,blob:1,halo:r.halo?{around:"body",amount:f.halo}:void 0}},Te=new Map,wt=n=>{let r=Te.get(n);return r||Te.set(n,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},nt=(n,r)=>{let f=n.getBoundingClientRect();return{x:f.left+f.width/2-r.x.x,y:f.top+f.height/2-r.y.x}},Ct=(n,r)=>{r.by=null,n.held=!1},Bt=(n,r,f)=>{let m=Te.get(n);if(!m&&n.grow===void 0)return!1;let y=Ne(n);if(!y)return!1;let p=m??wt(n);p.by&&(n.pull!==!0||!xe.on)&&Ct(n,p);let i=1,L=1,B=!1;if(f)p.x.x=p.x.v=p.y.x=p.y.v=p.driftX=p.driftY=0;else if(p.by||p.x.x!==0||p.y.x!==0||p.x.v!==0||p.y.v!==0||p.driftX!==0||p.driftY!==0){let Le=Math.max(y.offsetWidth,1),he=Math.max(y.offsetHeight,1),ke=Math.max(Le,he),Ae=ke<=xe.smallUntil,Fe=0,we=0,re=p.by;if(re){let Ce=nt(y,p),It=Ae?re.nowX-re.x-(Ce.x-re.cx):re.nowX-Z(re.nowX,Ce.x-Le/2,Ce.x+Le/2),Ot=Ae?re.nowY-re.y-(Ce.y-re.cy):re.nowY-Z(re.nowY,Ce.y-he/2,Ce.y+he/2),nn=Ae?xe.smallReach+xe.smallReachPerPx*ke:Math.min(xe.reachMax,xe.reach+xe.reachPerPx*ke);Fe=Yr(It,nn,xe.resistance),we=Yr(Ot,nn,xe.resistance),r>0&&(p.driftX+=((Ce.x-re.lastX)/r-p.driftX)*Math.min(1,r*xe.driftIn),p.driftY+=((Ce.y-re.lastY)/r-p.driftY)*Math.min(1,r*xe.driftIn)),re.lastX=Ce.x,re.lastY=Ce.y}else p.driftX=Math.abs(p.driftX)<1?0:p.driftX*Math.exp(-r*xe.driftOut),p.driftY=Math.abs(p.driftY)<1?0:p.driftY*Math.exp(-r*xe.driftOut);let Qe=re?{omega:2*Math.PI/(xe.follow+xe.followPerPx*re.size),zeta:1}:{omega:2*Math.PI/xe.release,zeta:1-xe.releaseBounce},At=Ke(p.x,Fe,Qe,r),en=Ke(p.y,we,Qe,r),vn=Ae?xe.smallStretchMax:xe.stretchMax,We=(Ce,It,Ot)=>Math.min(vn,xe.stretch*Math.abs(Ce.x)/It+xe.stretchPerSpeed*Math.abs(Ce.v)+xe.stretchPerDrift*Math.abs(Ot)),dt=We(p.x,Le,p.driftX),tn=We(p.y,he,p.driftY);i=(1+dt)/Math.sqrt(1+tn),L=(1+tn)/Math.sqrt(1+dt),B=!!re||At||en||p.driftX!==0||p.driftY!==0}let U=Math.abs(p.x.x)>.01||Math.abs(p.y.x)>.01,O=`${p.x.x.toFixed(3)}px`,V=`${p.y.x.toFixed(3)}px`,w=U?p.own?`calc(${p.own[0]} + ${O}) calc(${p.own[1]??"0px"} + ${V})`:`${O} ${V}`:"",I=n.grow??1,ee=Math.abs(i-1)<1e-4&&Math.abs(L-1)<1e-4,F=ee?I===1?"":I.toFixed(4):`${(I*i).toFixed(5)} ${(I*L).toFixed(5)}`;(w!==p.moved||F!==p.scaled)&&(B=!0),w!==p.moved&&(y.style.translate=p.moved=w),F!==p.scaled&&(y.style.scale=p.scaled=F);let me=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return me.x=U?p.x.x:0,me.y=U?p.y.x:0,me.sx=ee?1:i,me.sy=ee?1:L,B},ut=n=>{let r=fe.x-n.screenX,f=fe.y-n.screenY,m=Math.hypot(r,f),y=n.cursorLight?fe.mix:0;return{aim:y>0&&m>.5?Math.round(Math.atan2(f,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:y}},ct=(n,r)=>{let f=Ie.on&&r.pointerLight!==!1?Z(n.glow.x):0;if(f<=0)return null;let m=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],y=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(r.hx,r.hy),p=Z(Ie.size*2*y,Ie.sizeMin,Math.max(Ie.sizeMin,Ie.sizeMax));return[n.x,n.y,p,f*Z(ot(Ie.strengthDark,Ie.strength,Ln(.25,.6,m)))]},Ye=4,yt=Array.from({length:Ye},(n,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(f=>`${f}[${r}]`)),kt=Array.from({length:Ye},(n,r)=>`uNearPair[${r}]`),zt=yt[0].length*4+2,kn=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*Z((1-n.refraction.frost)/.4):0,na=n=>{let r=n.reflection?Z(n.reflection.height*oe.reach,oe.reachMin,Math.max(oe.reachMin,oe.reachMax)):0;return{deep:Math.max(.01,oe.depth)*Math.max(1,Math.min(n.hx,n.hy,r||1/0)),reach:kn(n)>0&&n.reflection?r:0,soft:Math.max(0,oe.soft)*r}},Je=new Map,An=new Set,hn=!1,ra=(n,r)=>{let f=Ne(n);if(!f||!r||r.width<2||r.height<2)return null;let m=r.scale&&r.scale>0?r.scale:1,y=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),p=r.refraction?(r.band??0)*r.unit:0;return{v:n,m:r,host:f,g:m,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*m,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*m,hy:Math.max(r.hy,.5*r.unit)*m,r:y*m,fr:Math.min(Math.max(y,p),Math.max(0,Math.min(r.hx,r.hy)-.5))*m,rest:Qa*r.unit*m,du:r.unit*m}},er=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,aa=(n,r,f,m,y)=>{let p=1/n.du,i=r.m,L=i.refraction,B=i.border?Math.max(0,i.borderWidth??1):0,U=i.border??i.color;y.push((r.x-n.sx)*p,(r.y-n.sy)*p,r.hx*p,r.hy*p),y.push(r.r*p,r.fr*p,Math.max(f*p,.001),Math.max(i.bevel,2)*r.du*p),y.push(i.color[0],i.color[1],i.color[2],L?Z(L.frost):0),y.push(U[0],U[1],U[2],B>0?Z(i.borderAlpha??1):0),y.push((L?.refract??0)*r.du*p,L?1:0,B*r.g*p,ut(i).aim),y.push(i.shadow*i.strength,i.shadowSoftness*r.du*p,i.shadowOffset*r.du*p,r.du*p);let O=na(i),V=kn(n.m);y.push(O.deep*r.g*p,O.reach*r.g*p,O.soft*r.g*p,V>0?kn(i)/V:0);let w=i.glow??Ze(r.v);w?y.push((r.sx+w.x*r.g-n.sx)*p,(r.sy+w.y*r.g-n.sy)*p,w.r*r.g*p,Math.max(0,w.amount)):y.push(0,0,1,0);let I=He.get(r.v),ee=I?ct(I,i):null;ee?y.push((r.sx+ee[0]*r.g-n.sx)*p,(r.sy+ee[1]*r.g-n.sy)*p,ee[2]*r.g*p,ee[3]):y.push(0,0,1,0);let[F,me]=[er(n.host),er(r.host)];y.push((F!==me?me>F:n.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,m)},oa=n=>{let r=[],f=new Set;for(let i of Ve){if(i.button!==!0||!i.visible)continue;f.add(i);let L=n.get(i);L===void 0&&n.set(i,L=i.lens(!1));let B=ra(i,L);B&&r.push(B)}An=f;let m=new Set,y=new Set,p=new Set;for(let i of r){let L=[];for(let w of r){if(w===i||i.host.contains(w.host)||w.host.contains(i.host))continue;let I=Ja(Math.min(i.rest,w.rest));if(I<=0)continue;let ee=Math.max(Math.abs(w.x-i.x)-i.hx-w.hx,Math.abs(w.y-i.y)-i.hy-w.hy),F=I*(1-Ln(.5,1,ee/I));F>.05&&L.push({b:w,gap:ee,k:F,join:(1-Ln(I/4,I/2,ee))*Z(at.light)})}L.sort((w,I)=>w.gap-I.gap);let B=[],U=[];for(let{b:w,k:I,join:ee}of L.slice(0,Ye))aa(i,w,I,ee,B),U.push(w.host);let O=Je.get(i.v);((O?.length??0)!==B.length||B.some((w,I)=>w!==O[I]))&&m.add(i.v),B.length?(Je.set(i.v,B),p.add(i.v)):Je.delete(i.v);let V=i.v.near??[];(V.length!==U.length||U.some(w=>!V.includes(w)))&&(i.v.near=U.length?U:void 0,y.add(i.v))}for(let i of[...Je.keys()])p.has(i)||(Je.delete(i),m.add(i));return{changed:m,regrouped:y}},Fn={grain:32,most:.85},ia=(n,r,f,m,y,p)=>{let i=r.refraction;if(!i?.part||p||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||n.button===!0&&at.on&&Je.get(n)?.length)return null;let L=r.unit,B=i.magnify>=0?1:1/(1+i.magnify),U=Math.max(r.hx,L/2)+2,O=Math.max(r.hy,L/2)+2,V=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*L,w=Math.max(i.blurCenter,i.blurEdge)+Math.log2(Math.max(L*f/2.27,.001)),I=2**(Math.ceil(Math.max(w,0))+2)+4,ee=(ke,Ae,Fe)=>{let we=Math.max(0,Math.floor(Z(ke*f,0,Fe)-I)),re=Math.min(Fe,Math.ceil(Z(Ae*f,0,Fe)+I)),Qe=Math.min(Fe,Math.ceil((re-we)/Fn.grain)*Fn.grain);return[Math.max(0,Math.min(we,Fe-Qe)),Qe]},[F,me]=ee(r.cx+Math.min(0,B*(r.bodyX-U))-V,r.cx+Math.max(0,B*(r.bodyX+U))+V,m),[Le,he]=ee(r.cy-B*O-V,r.cy+B*O+V,y);return me*he<Fn.most*m*y?{x:F,y:Le,w:me,h:he}:null},sa=(n,r)=>!n||!!r&&n.x<=r.x&&n.y<=r.y&&n.x+n.w>=r.x+r.w&&n.y+n.h>=r.y+r.h,Jt={pad:3,most:.85},la=(n,r,f,m,y,p)=>{if(y||p||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let i=n.unit,L=Math.max(n.hx/i,.5),B=Math.max(n.hy/i,.5),U=L,O=B,V=B;if(n.shadow*n.strength>0){let ke=n.shadowSoftness,Ae=n.shadowOffset;if(!(ke>0)||!Number.isFinite(Ae))return null;U=L+1.5*ke,O=B+Math.max(0,ke-Ae,1.5*ke-1.6*Ae),V=B+Math.max(0,ke+Ae,1.5*ke+1.6*Ae)}let w=i*r,I=(n.cx+n.bodyX)/i,ee=n.cy/i,F=Math.max(0,Math.floor((I-U)*w)-Jt.pad),me=Math.min(f,Math.ceil((I+U)*w)+Jt.pad),Le=Math.max(0,Math.floor((ee-O)*w)-Jt.pad),he=Math.min(m,Math.ceil((ee+V)*w)+Jt.pad);return me>F&&he>Le&&(me-F)*(he-Le)<Jt.most*f*m?{x:F,y:Le,w:me-F,h:he-Le}:null},Pn=(n,r,f,m,y=!1,p=!1)=>{let i=m!==void 0?m:n.lens(r),L=Rt.get(n);if(L||Rt.set(n,L={sent:[],box:""}),!i||i.width<2||i.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),L.sent.length=0;return}let B=`${i.left}|${i.top}|${i.width}|${i.height}`;if(B!==L.box){L.box=B;let E=n.canvas.style;E.left=`${i.left}px`,E.top=`${i.top}px`,E.width=`${i.width}px`,E.height=`${i.height}px`}let U=Math.min(window.devicePixelRatio||1,3),O=Math.max(2,Math.round(i.width*U)),V=Math.max(2,Math.round(i.height*U));(n.canvas.width!==O||n.canvas.height!==V)&&(n.canvas.width=O,n.canvas.height=V,L.sent.length=0);let w=i.unit,I=i.refraction,ee=!0,F,me,Le=!!I&&I.paint.length>1,he=P(i,U),ke=I?.part?ia(n,i,U,O,V,he):null;if(I){F=A.get(n),F||A.set(n,F={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let E=performance.now(),_e=F.w===O&&F.h===V&&F.skip===he,De=sa(F.held,ke);fe.active&&Math.abs(fe.x-i.screenX)<=i.width/2+St.reach&&Math.abs(fe.y-i.screenY)<=i.height/2+St.reach&&(F.near=E);let qe=p&&E-F.near>St.after;if(ee=!f&&_e&&De&&(y||qe||E-F.at<Oe),!ee){let et=he?Math.max(2,Math.ceil(O/2**he)):O,tt=he?Math.max(2,Math.ceil(V/2**he)):V,Me=M(et,tt,Le?O:0,Le?V:0);Me.back.ctx.setTransform(1,0,0,1,0,0),Me.back.ctx.clearRect(0,0,et,tt),he?Me.back.ctx.setTransform(et/i.width,0,0,tt/i.height,0,0):Me.back.ctx.setTransform(U,0,0,U,0,0),Le&&Me.front&&(Me.front.ctx.setTransform(1,0,0,1,0,0),Me.front.ctx.clearRect(0,0,O,V),Me.front.ctx.setTransform(U,0,0,U,0,0)),ee=I.paint(Me.back.ctx,(Me.front??k).ctx)===!1&&_e&&De,ee||(me=Me,F.w=O,F.h=V,F.skip=he,F.at=E)}}Se.length=xt.length=st.length=0;let Ae=I?Z((1-I.frost)/.4):0,Fe=i.strength*Math.max(0,i.tune?.mirror??1)*Ae,we=Fe>.001?i.reflection:void 0;if(r&&i.reflection&&!we){let E=te.get(n);E&&(E.due=!0)}let re,Qe=!1,At,en=-1;if(we){let E=te.get(n);E||(oe.fade>0&&ne(),te.set(n,E={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),At=E;let _e=E,De=Z(we.height*oe.reach,oe.reachMin,Math.max(oe.reachMin,oe.reachMax)),qe=Math.max(2,Math.ceil((i.width+2*De)*ie)),et=Math.max(2,Math.ceil((i.height+2*De)*ie)),tt=performance.now();if((r||we.live&&f||E.w!==qe||E.h!==et||E.reach!==De)&&(E.due=!0),!(E.due&&E.w&&n.around==="moving"&&!we.live)){if(E.due&&E.w&&Ee&&!we.live&&tt-E.at<Q)E.busy=!0;else if(E.due&&E.w&&tt-E.at<ye)E.timer||(E.timer=window.setTimeout(()=>{_e.timer=0,te.get(n)===_e&&(n.repaint=!0,be())},ye-(tt-E.at)));else if(E.due){E.due=!1,(H.canvas.width!==qe||H.canvas.height!==et)&&(H.canvas.width=qe,H.canvas.height=et);let Me=H.ctx;Me.setTransform(1,0,0,1,0,0),Me.clearRect(0,0,qe,et),Me.setTransform(ie,0,0,ie,De*ie,De*ie),we.paint(Me,De),re=E,E.since&&tt-E.since>=E.over&&ae(E);let xr=Math.max(0,we.live?Math.min(oe.fade,ye):oe.fade),vr=E.pic.tex!==null&&E.w===qe&&E.h===et&&E.reach===De,_n=xr>0?q(H.canvas):null;vr&&_n&&E.glance&&ce(_n,E.glance)&&ne()?(Qe=!0,E.since=tt,E.over=xr,E.even=!!we.live,E.dx=(i.left-E.left)*ie/qe,E.dy=-(i.top-E.top)*ie/et):vr||(E.since=0),E.glance=_n,E.w=qe,E.h=et,E.at=tt,E.left=i.left,E.top=i.top,E.reach=De,Y.push(E),ee=!1}}if(E.since){ee=!1;let Me=(tt-E.since)/E.over;en=Me>=1?1:E.even?Me:.5-.5*Math.cos(Math.PI*Me),Me<1&&le.add(n)}R("uAroundBox",(E.left-i.left-E.reach)/w,(E.top-i.top-E.reach)/w,E.w/ie/w,E.h/ie/w),R("uAroundScale",ie*w),R("uReach",De/w)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",I?1:0),R("uRefract",I?.refract??0),R("uMag",I?.magnify??0),R("uDisp",I?.dispersion??0),R("uBlurCenter",I?.blurCenter??0),R("uBlurEdge",I?.blurEdge??0),R("uBlurShift",Math.log2(Math.max(w*U/2.27,.001))),R("uFrost",I?.frost??0),R("uBackSkip",he),R("uFrostBlur",Math.max(0,I?.blur??0)/w),R("uFrostMix",Z(I?.blurMix??1));let vn=Math.max(0,I?.radial??0);R("uRadial",vn*window.innerWidth/w,vn*window.innerHeight/w);let We=I?.bezel&&I.bezel.depth>0?I.bezel:void 0;R("uBezel",We?We.depth/w:0,We?We.bend/w:0,We?Z(We.zoom??1,.25,8):1,We?Math.max(0,We.split??0):0),R("uBezelShine",We?Z(We.shine??0):0),R("uCssPx",1/w),R("uSize",O,V),R("uRoom",Math.max(0,i.room?.x??0)*U,Math.max(0,i.room?.top??0)*U),R("uUnit",w*U),R("uDevicePx",1/(w*U)),R("uCenter",i.cx/w,i.cy/w),R("uHalf",Math.max(i.hx/w,.5),Math.max(i.hy/w,.5));let dt=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/w);R("uRadius",dt);let tn=I?We?We.depth/w:i.band??0:0;R("uBand",tn);let Ce=E=>Math.min(Math.max(E,tn),Math.max(0,(Math.min(i.hx,i.hy)-.5)/w));R("uFieldRadius",Ce(dt));let[It,Ot,nn,dr]=i.corners?i.corners.map(E=>Math.max(0,Math.min(E,i.hx-.5,i.hy-.5)/w)):[dt,dt,dt,dt];R("uCorners",It,Ot,nn,dr),R("uFieldCorners",Ce(It),Ce(Ot),Ce(nn),Ce(dr)),R("uBodyX",i.bodyX/w),R("uDrop",(i.droplet?.x??0)/w,(i.droplet?.r??0)/w,(i.droplet?.k??0)/w);let Wt=i.droplets,fr=Wt?Math.min($r.length,Wt.length):0;R("uDropCount",fr);for(let E=0;E<fr;E++)R($r[E],Wt[E].x/w,Wt[E].y/w,Wt[E].r/w,Wt[E].k/w);let Pe=i.blob;R("uBlob",(Pe?.x??0)/w,(Pe?.y??0)/w,(Pe?.hx??0)/w,(Pe?.hy??0)/w),R("uBlobShape",(Pe?.r??0)/w,(Pe?.k??0)/w),R("uBlobNeck",(Pe?.neck?.x??0)/w,(Pe?.neck?.w??0)/w),R("uBlobFade",Pe?.fade?.amount??0,Pe?.fade?.reach??.5);let rt=Pe?.material;R("uBlobMat",Z(rt?.frost??0),Math.max(0,rt?.blur??0)/w,Math.max(.05,rt?.bendCurve??1.6),.35*Math.max(.05,rt?.bendDepth??1)),R("uBlobLine",Math.max(0,rt?.borderWidth??0)/w,Z(rt?.borderAlpha??0),rt?1:0,Z(rt?.borderShade??1));let Gn=rt?.color??i.color;R("uBlobLook",Gn[0],Gn[1],Gn[2],Math.max(0,rt?.saturation??i.tune?.saturation??1)),R("uBevel",Math.max(i.bevel,2));let je=i.tune??{};R("uRim",.55*i.strength*(je.rim??1)),R("uCaustic",.08*i.strength*(je.caustic??1)),R("uInner",.1*i.strength*(je.inner??1)),R("uTopRefl",.3*i.strength*(je.reflection??1)),R("uTopBase",.02*i.strength*(je.reflection??1)),R("uRimWidth",Math.max(.05,je.rimWidth??1)),R("uFresnel",.02*(je.fresnel??1));let hr=i.reflection?Z(i.reflection.height*oe.reach,oe.reachMin,Math.max(oe.reachMin,oe.reachMax)):0,ca=Math.max(.01,oe.depth)*Math.max(1,Math.min(i.hx,i.hy,hr||1/0))/w;R("uMirror",Z(oe.line)*Fe,oe.band*Fe,ca,Z(oe.dim)),R("uSoft",Math.max(0,oe.soft)*hr/w);let Nn=Math.max(oe.near+oe.mid+oe.far,.001);R("uSeen",oe.near/Nn,oe.mid/Nn,oe.far/Nn,Math.max(0,oe.gain)),R("uBounce",Math.max(0,oe.bounce),Z(oe.tint)*Ae),R("uFall",Math.max(.05,oe.fall)),R("uUnder",Math.max(0,oe.under),Math.max(oe.under+.001,oe.underFull)),R("uBendCurve",Math.max(.05,je.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,je.bendDepth??1)),R("uSaturation",Math.max(0,je.saturation??1)),R("uFrostEdge",Math.max(.05,je.frostEdge??1)),R("uShadow",i.shadow*i.strength),R("uShadowSoft",i.shadowSoftness),R("uShadowOffset",i.shadowOffset),R("uShadowFlush",i.shadowFlush?1:0),R("uSurface",...i.surface),R("uColor",...i.color),R("uEdgeClear",i.edgeClear),R("uBorder",...i.border??i.color);let Un=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;R("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+Un)/w:0),R("uOutline",...i.outline?.color??i.color,Un?Z(i.outline.alpha):0),R("uOutlineWidth",Un/w),R("uBorderAlpha",Z(i.borderAlpha??1));let{aim:mr,mix:da}=ut(i);R("uLightDir",Math.cos(mr),Math.sin(mr)),R("uLightMix",da);let ft=i.glow??Ze(n);R("uGlow",(ft?.x??0)/w,(ft?.y??0)/w,(ft?.r??0)/w,Math.max(0,ft?.amount??0)),R("uGlowHalo",ft?.halo?ft.halo.around==="blob"&&Pe?2:1:0,Z(ft?.halo?.amount??0)),R("uGlowBlob",Z(ft?.blob??1));let pe=He.get(n),Ft=i.lightOf&&i.lightOf!==n?He.get(i.lightOf):void 0;if(Ft)pe={...Ft,x:Ft.x+Ft.sx-Ft.bodyX-i.screenX,y:Ft.y+Ft.sy-i.screenY};else if(Ie.on&&i.pointerLight!==!1){if(!pe){let _e=Ne(n);pe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!_e&&getComputedStyle(_e).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},He.set(n,pe)}pe.sx=i.screenX+i.bodyX,pe.sy=i.screenY,pe.hx=i.hx,pe.hy=i.hy,pe.bodyX=i.bodyX,pe.blob=Pe?{x:Pe.x,y:Pe.y,hx:Pe.hx,hy:Pe.hy}:null;let E=pe.press||ge.id!==-1&&T(n,pe)&&_(n);E!==pe.press&&(_t=!0,E&&(pe.x=ge.x-i.screenX,pe.y=ge.y-i.screenY,pe.onBlob=Bn(pe)&&(Math.abs(ge.x-pe.sx)>pe.hx||Math.abs(ge.y-pe.sy)>pe.hy))),pe.press=E}let rn=pe?ct(pe,i):null;rn?R("uLight",rn[0]/w,rn[1]/w,rn[2]/w,rn[3]):R("uLight",0,0,1,0);let Mt=n.button===!0&&at.on?Je.get(n):void 0,wn=Mt?Math.min(Ye,Mt.length/zt):0;R("uNearCount",wn),wn&&R("uNearFade",Math.max(.01,at.lightFade));for(let E=0;E<wn;E++){let _e=yt[E];for(let De=0;De<_e.length;De++){let qe=E*zt+De*4;R(_e[De],Mt[qe],Mt[qe+1],Mt[qe+2],Mt[qe+3])}R(kt[E],Mt[E*zt+zt-2],Mt[E*zt+zt-1])}if(ee&&L.sent.length===Se.length&&Se.every((E,_e)=>E===L.sent[_e]))return;L.sent=Se.slice(),(t.width<O||t.height<V)&&(t.width=Math.max(t.width,O),t.height=Math.max(t.height,V)),e.viewport(0,0,O,V),e.activeTexture(e.TEXTURE0),F&&me?F.held=x(F.back,me.back.canvas,!0,ke):e.bindTexture(e.TEXTURE_2D,F?.back.tex??Be.back),e.activeTexture(e.TEXTURE1),F&&me?.front&&Le?x(F.front,me.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Le&&F?.front.tex||Be.front),re&&Qe?([re.pic,re.was]=[re.was,re.pic],e.activeTexture(e.TEXTURE5),x(re.next,H.canvas,!0)):re&&(e.activeTexture(re.since?e.TEXTURE5:e.TEXTURE2),x(re.since?re.next:re.pic,H.canvas,!0)),At?.since&&(en>=1?ae(At):ve(At,en,O,V)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,At?.pic.tex||Be.back),jt();let pr=I&&!Pe?.material?Math.max(0,I.blur??0)*Math.min(1,Math.max(.05,je.frostEdge??1))*U:0,ht=pr>=it.sigma&&4*i.hx*i.hy*U*U>=it.area?Math.min(it.most,Math.floor(pr/it.texel)):0,gr=ht>=2?Math.ceil(O/ht)+1:0,br=ht>=2?Math.ceil(V/ht)+1:0;if(ht>=2&&dn(gr,br)){let E=1/(ht*de.w),_e=1/(ht*de.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Be.front),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,gr,br),e.uniform4f(Et,1,ht,E,_e),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,O,V),e.bindTexture(e.TEXTURE_2D,de.tex),e.uniform4f(Et,2,ht,E,_e),bt=2}else bt&&(e.uniform4f(Et,0,1,0,0),bt=0);let Xe=la(i,U,O,V,wn,!!ft?.halo);Xe&&(e.enable(e.SCISSOR_TEST),e.scissor(Xe.x,V-Xe.y-Xe.h,Xe.w,Xe.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,O,V),Xe?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,Xe.x,t.height-V+Xe.y,Xe.w,Xe.h,Xe.x,Xe.y,Xe.w,Xe.h)):n.ctx.drawImage(t,0,t.height-V,O,V,0,0,O,V),n.drawn?.()},Qt=new Set,tr=n=>{let r=!1;for(let f of[...Qt])f(n)?r=!0:Qt.delete(f);return r},mn=!1,pn=0,nr=n=>{let r=pn?Math.min((n-pn)/1e3,.03333333333333333):.016666666666666666;pn=n,mn=tr(r),mn?requestAnimationFrame(nr):pn=0},rr=()=>{mn||!Qt.size||(mn=!0,requestAnimationFrame(nr))},gn=0,bn=0,ua=n=>{if(gn=0,Tt)return;let r=bn?Math.min((n-bn)/1e3,1/30):1/60;bn=n;let f=Zt.matches,m=fe.active&&!f?1:0,y=fe.mix;fe.mix+=(m-fe.mix)*Math.min(1,r*6),Math.abs(fe.mix-m)<.002&&(fe.mix=m);let p=fe.moved||fe.mix!==y;fe.moved=!1;let i=fe.mix!==m;Ee=Ge||i,tr(r)&&(i=Ee=!0);let L=at.on;if(!L&&Je.size){for(let w of Je.keys())w.near=void 0,w.dirty=!0;Je.clear()}let B=[],U=!1,O=!1,V=hn;hn=!1;for(let w of Ve){let I=w.step(r,f),ee=Bt(w,r,f),F=I||ee,me=D(w,r,f),Le=Ue(w,r,f),he=me||Le;(F||he)&&(i=Ee=!0);let ke=L&&w.button===!0;ke&&w.visible!==An.has(w)&&(V=!0);let Ae=le.delete(w);if(!w.visible)continue;let Fe=w.repaint===!0;if(w.around==="changed"){let we=te.get(w);we&&U?O=!0:(w.around=void 0,we&&(U=Ae=we.due=!0))}if(F||he||w.dirty||Fe||p||Ae){let we=!(F||he||w.dirty||Fe||p),re=w.dirty;w.dirty=!1,w.repaint=!1;let Qe=!(F||he||re||Fe);ke?B.push({v:w,refresh:re,repaint:F||re||Fe,kept:we,lightOnly:Qe}):Pn(w,re,F||re||Fe,void 0,we,Qe)}}if(L&&(B.length||V)){let w=new Map;for(let F of B)w.set(F.v,F.v.lens(F.refresh));let{changed:I,regrouped:ee}=oa(w);for(let F of B)Pn(F.v,F.refresh,F.repaint||ee.has(F.v),w.get(F.v),F.kept,F.lightOnly&&!I.has(F.v)&&!ee.has(F.v));for(let F of I)F.visible&&!B.some(me=>me.v===F)&&Pn(F,!1,ee.has(F),w.get(F))}if(_t&&(i=!0),_t=!1,i)for(let w of Y)w.busy=!0;if(Y.length=0,Ge=i,i)be();else{gn||(bn=0);let w=!1;for(let[I,ee]of te)ee.busy&&(ee.busy=!1,ee.due=!0,ee.at=0,I.repaint=!0,w=!0);w&&be()}(le.size||O)&&be()},be=()=>{!gn&&!Tt&&(gn=requestAnimationFrame(ua))},xn=()=>{for(let n of Ve)n.dirty=!0;be()},ar=120,$e={at:0,timer:0,boxes:new Set,beside:new Set},or=()=>{let n=ar-(performance.now()-$e.at);if(n>1){$e.timer=window.setTimeout(or,n);return}$e.timer=0,$e.boxes.clear();let r=!1;for(let f of $e.beside)Ve.has(f)&&(f.around="changed",r=!0);$e.beside.clear(),r&&be()};window.addEventListener("scroll",n=>{let r=n.target instanceof Element?n.target:null;if(!(!r||!te.size)){if(!$e.boxes.has(r)){$e.boxes.add(r);let f;for(let[m,y]of te){if(!m.visible||!y.w||$e.beside.has(m)||r.contains(m.canvas))continue;f??=r.getBoundingClientRect();let p=m.canvas.getBoundingClientRect();f.right>p.left-y.reach&&f.left<p.right+y.reach&&f.bottom>p.top-y.reach&&f.top<p.bottom+y.reach&&($e.beside.add(m),m.around="moving")}}$e.at=n.timeStamp,$e.timer||($e.timer=window.setTimeout(or,ar))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(fe.x=n.clientX,fe.y=n.clientY,fe.active=!0,fe.moved=!0,be())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{fe.active=!1,fe.moved=!0,be()}),window.addEventListener("pointerdown",n=>{if(!xe.on||n.button!==0||Zt.matches||!(n.target instanceof Node)||jn.has(n))return;let r=null,f=null;for(let p of Ve){let i=Ne(p);if(!(p.pull!==!0||!i||!i.contains(n.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Te.get(p)?.by)return;(!f||f.contains(i))&&(r=p,f=i)}}if(!r||!f)return;let m=wt(r);if(!m.moved){let p=getComputedStyle(f).translate;m.own=!p||p==="none"?null:p.split(" ")}let y=nt(f,m);m.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:y.x,cy:y.y,lastX:y.x,lastY:y.y,size:Math.max(f.offsetWidth,f.offsetHeight)},m.driftX=m.driftY=0,r.held=!0,be()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let r of Te.values())r.by?.id===n.pointerId&&(r.by.nowX=n.clientX,r.by.nowY=n.clientY,be())},{passive:!0,capture:!0});let ir=n=>{for(let[r,f]of Te)f.by?.id===n.pointerId&&(Ct(r,f),be())};window.addEventListener("pointerup",ir,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ir,{passive:!0,capture:!0});let Dn=()=>{fe.moved=!0,be()};window.addEventListener("pointermove",n=>{!Ie.on||n.pointerId!==ge.id||(ge.x=n.clientX,ge.y=n.clientY,ge.over=n.target,Dn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!Ie.on||n.button!==0||jn.has(n)||(ge.x=n.clientX,ge.y=n.clientY,ge.over=n.target,ge.id=n.pointerId,Dn())},{passive:!0,capture:!0});let sr=n=>{if(n.pointerId===ge.id){ge.id=-1;for(let r of He.values())r.press=!1;Dn()}};window.addEventListener("pointerup",sr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",sr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||jn.has(n)||!(n.target instanceof Node))return;let r=n.target instanceof Element?n.target.closest(X):null,f=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,m=null,y=null;for(let i of Ve){let L=Ne(i);!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0?!(i.pressArea??L).contains(n.target):!f||i.choices===!1||!i.visible||!L.contains(f))||(!y||y.contains(L))&&(m=i,y=L)}let p=m&&ue(m,n.clientX,n.clientY,m.button===!0?void 0:f??void 0);p&&(p.by=n.pointerId)},{passive:!0,capture:!0});let lr=n=>{for(let r of K.values())r.by===n.pointerId&&(r.by=-1,be())};window.addEventListener("pointerup",lr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",lr,{passive:!0,capture:!0});let ur=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&n.repeat)return;if(!r){for(let L of K.values())L.key=!1;return be()}let f=document.activeElement;if(!f)return;let m=f.closest(X),y=m&&!m.matches('[data-disabled], [aria-disabled="true"]')?m:null,p=null,i=null;for(let L of Ve){let B=Ne(L);if(!(!B||B.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(L.button===!0){if(!f.contains(L.canvas))continue;let U=ue(L);U&&(U.key=!0)}else y&&L.choices!==!1&&L.visible&&B.contains(y)&&(!i||i.contains(B))&&(p=L,i=B)}if(p&&y){let L=y.getBoundingClientRect(),B=ue(p,L.left+L.width/2,L.top+L.height/2,y);B&&(B.key=!0)}be()};window.addEventListener("keydown",ur,!0),window.addEventListener("keyup",ur,!0),window.addEventListener("focusout",()=>{for(let n of K.values())n.key=!1;be()},!0);let cr=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&(!Ie.on||n.repeat))return;let f=document.activeElement;for(let[m,y]of He){let p=r&&!y.free&&!!f&&f.contains(m.canvas);p&&!y.key&&!y.press&&(y.x=y.bodyX,y.y=0),y.key=p}be()};return window.addEventListener("keydown",cr,!0),window.addEventListener("keyup",cr,!0),window.addEventListener("focusout",()=>{for(let n of He.values())n.key=!1;be()},!0),new MutationObserver(xn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(xn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",xn),window.addEventListener("resize",xn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Tt=!0;for(let n of Ve)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of Te){let f=Ne(n);n.held=!1,f&&r.moved&&(f.style.translate=""),f&&r.scaled&&(f.style.scale="")}Te.clear(),rr(),Yt=void 0}),{add:n=>{Ve.add(n),hn=!0,be()},remove:n=>{Ve.delete(n),He.delete(n),K.delete(n),n.button===!0&&(hn=!0,be()),Je.delete(n),An.delete(n),n.near=void 0;let r=Te.get(n);if(r){Te.delete(n),n.held=!1;let y=Ne(n);y&&r.moved&&(y.style.translate=""),y&&r.scaled&&(y.style.scale="")}let f=te.get(n);f&&(te.delete(n),le.delete(n),clearTimeout(f.timer),e.deleteTexture(f.pic.tex),e.deleteTexture(f.was.tex),e.deleteTexture(f.next.tex));let m=A.get(n);m&&(A.delete(n),e.deleteTexture(m.back.tex),e.deleteTexture(m.front.tex))},wake:be,light:(n,r)=>{n.button===!0||r?.press?ue(n,void 0,void 0,void 0,r?.on,r?.press===!0&&n.button!==!0,r?.brief):ue(n,void 0,void 0,r?.on??Ne(n)??void 0,void 0,!1,r?.brief)},lit:n=>(K.get(n)?.glow.x??0)>.004||(He.get(n)?.glow.x??0)>.004,drive:n=>(Qt.add(n),Tt?rr():be(),()=>{Qt.delete(n)}),resolveColor:fn}}var Yt;function Kr(){return typeof window>"u"?null:(Yt===void 0&&Jn()==="ready"&&(Yt=ao()),Yt??null)}var Qn=80,Cn=Qn*1.35/120,oo=.12,io=.35,so=100,lo=80;function jr(e,t,a){let s=getComputedStyle(e).borderTopLeftRadius;return s.endsWith("%")?Math.min(t,a)*parseFloat(s)/100:parseFloat(s)||0}var Zr=new WeakMap;function Jr(e,t,a,s,o,u,h,b){let l=Zr.get(t);l||Zr.set(t,l=new Map);let c=l.get(a);if(!c){let g=t.cloneNode(!0);g.removeAttribute("class"),g.setAttribute("xmlns","http://www.w3.org/2000/svg");let d=getComputedStyle(t);g.setAttribute("width",String((parseFloat(d.width)||u)*4)),g.setAttribute("height",String((parseFloat(d.height)||h)*4));let x=[t,...t.querySelectorAll("*")],S=[g,...g.querySelectorAll("*")];x.forEach((k,G)=>{let N=getComputedStyle(k);for(let C of["fill","stroke"])S[G].style[C]=N[C]===N.color?"currentColor":N[C];for(let C of["fill-opacity","fill-rule","stroke-width","stroke-linecap","stroke-linejoin","stroke-dasharray","opacity"])S[G].style.setProperty(C,N.getPropertyValue(C))}),g.style.color=a,c=new Image,c.onload=b,c.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`,l.set(a,c)}c.complete&&c.naturalWidth&&e.drawImage(c,s,o,u,h)}var Qr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ea(e,t,a,s,o,u,h){let b=a.getBoundingClientRect(),l=b.width/a.offsetWidth||1;e.scale(1/l,1/l),t.scale(1/l,1/l);let c;try{c=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let g=d=>{if(d instanceof HTMLCanvasElement||d.hasAttribute("data-lente-fora"))return;let x=getComputedStyle(d);if(x.display==="none"||x.visibility==="hidden")return;let S=d.getBoundingClientRect(),k=S.left-b.left,G=S.top-b.top;if(d instanceof SVGSVGElement){if(S.width<1||S.height<1)return;Jr(e,d,o(x.color),k,G,S.width,S.height,u),Jr(t,d,s,k,G,S.width,S.height,u);return}if(x.display!=="contents"&&S.width>1&&S.height>1){let N=Math.min(parseFloat(x.borderTopLeftRadius)||0,S.width/2,S.height/2);d!==h&&d!==a&&Qr(x.backgroundColor)&&(e.beginPath(),e.roundRect(k,G,S.width,S.height,N),e.fillStyle=x.backgroundColor,e.fill());let C=d===a?0:parseFloat(x.borderTopWidth)||0;C>0&&x.borderTopStyle!=="none"&&Qr(x.borderTopColor)&&(e.beginPath(),e.roundRect(k+C/2,G+C/2,S.width-C,S.height-C,Math.max(0,N-C/2)),e.lineWidth=C,e.strokeStyle=x.borderTopColor,e.stroke())}for(let N of d.childNodes)if(N instanceof Element)g(N);else if(N.nodeType===Node.TEXT_NODE&&N.textContent?.trim()){let C=document.createRange();C.selectNodeContents(N);let z=C.getBoundingClientRect();if(z.width<1)continue;let M=N.textContent.trim(),v=x.textTransform==="uppercase"?M.toLocaleUpperCase(c):x.textTransform==="lowercase"?M.toLocaleLowerCase(c):M;for(let[P,A]of[[e,o(x.color)],[t,s]]){P.font=`${x.fontStyle} ${x.fontWeight} ${parseFloat(x.fontSize)*l}px ${x.fontFamily}`,P.letterSpacing=x.letterSpacing==="normal"?"0px":x.letterSpacing,P.textAlign="left",P.textBaseline="alphabetic";let H=P.measureText(v);P.fillStyle=A,P.fillText(v,z.left-b.left,z.top-b.top+(z.height-H.fontBoundingBoxAscent-H.fontBoundingBoxDescent)/2+H.fontBoundingBoxAscent)}}};g(a)}function ta(e,t){let a="horizontal",s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.style.cssText="position:absolute;z-index:30;max-width:none;pointer-events:none;width:0;height:0";let o=s.getContext("2d"),u=Kr();if(!o||!u)return null;e.prepend(s);let h=()=>{let T=t.escolhido();return T?t.marca(T):null},b=window.matchMedia("(prefers-reduced-motion: reduce)"),l=null,c=!1,g=!1,d=!1,x=-1,S=!1,k=null,G=null,N=!1,C=!1,z=0,M=0,v=null,P=[0,0,0],A=[1,1,1],H="white",Y=[1,1,1],te=T=>{let[_,D,X]=T.map(K=>K<=.04045?K/12.92:((K+.055)/1.055)**2.4);return .2126*_+.7152*D+.0722*X},ie=T=>{let _=u.resolveColor(T),D=te([0,1,2].map(K=>ot(Y[K],_[K],_[3]))),X=te(Y);return(Math.max(D,X)+.05)/(Math.min(D,X)+.05)},le=()=>H,W={x:0,v:0},J={x:0,v:0},se={x:0,v:0},$={x:0,v:0},q={x:0,v:0},ce={x:0,v:0},j={x:1,v:0},ne=T=>{W.x=T.x,J.x=T.y,se.x=T.w,$.x=T.h,q.x=T.r??Math.min(T.w,T.h)/2,W.v=J.v=se.v=$.v=q.v=0},ae=()=>e.getBoundingClientRect().width/e.offsetWidth||1,ve=T=>{let _=ae(),D=e.getBoundingClientRect(),X=T.getBoundingClientRect();return{left:(X.left-D.left)/_,top:(X.top-D.top)/_,width:X.width/_,height:X.height/_}},ye=()=>[...e.querySelectorAll(t.itens)].map(T=>{let _=ve(T);return{el:T,x:_.left+_.width/2,y:_.top+_.height/2,w:_.width,h:_.height}}),Q=T=>T.length>=2&&Math.min(...T.map(_=>_.x+_.w/2))>Math.max(...T.map(_=>_.x-_.w/2))&&Math.max(...T.map(_=>_.y))-Math.min(...T.map(_=>_.y))>.5,Ee=()=>{if(a==="vertical"||a==="horizontal")g=a==="vertical";else{let T=e.getAttribute("aria-orientation")??e.getAttribute("data-orientation");g=T==="vertical"||T==="horizontal"?T==="vertical":Q(ye())}e.style.touchAction=g?"pan-x":"pan-y"},Ge=(T,_,D,X,K)=>{if(g){let ue=D.map(Ue=>Ue.y);return{x:X.x,y:Z(_,Math.min(...ue),Math.max(...ue)),w:X.w,h:X.h,r:K}}let Re=D.map(ue=>ue.x);return{x:Z(T,Math.min(...Re),Math.max(...Re)),y:X.y,w:X.w,h:X.h,r:K}},Be=(T,_,D=ye())=>{let X=g&&Q(D),K=null,Re=1/0;for(let ue of D){let Ue=g?Math.abs(ue.y-_)+(X?0:Math.max(0,Math.abs(ue.x-T)-ue.w/2)*4):Math.abs(ue.x-T)+Math.abs(ue.y-_)*4;Ue<Re&&(Re=Ue,K=ue)}return K},Oe=()=>{c=!1,St=!1,ce.x=ce.v=0,N=C=!1,j.x=1,j.v=0,v?.cancel(),v=null,l&&ne(l),delete e.dataset.glassMoving,delete e.dataset.glassTraveling,Se.dirty=!0,t.sobre?.(null),t.chegou?.(),setTimeout(()=>{c||(H=t.cores().texto)},400)},St=!1,it=!1,Et=()=>{c||!l||(ne(l),c=!0,de++,it=!1)},bt=!1,de=0,dn="",$t=()=>{!l||c||(bt=!0,s.style.opacity="0",Et(),u.wake(),setTimeout(Kt,150))},Kt=()=>{bt&&(bt=!1,Oe(),o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,s.width,s.height),s.style.opacity="")},Se={canvas:s,ctx:o,dirty:!1,visible:!1,step:(T,_)=>{if(!c||!l)return!1;if(_)return Oe(),!1;let D=l,X=k!==null||G!==null;if(X){let ct=ye(),Ye=k??W.x,yt=G??J.x,kt=Be(Ye,yt,ct);kt&&ct.length&&(D=Ge(Ye,yt,ct,kt,l.r))}else N&&(D={x:W.x,y:J.x,w:se.x,h:$.x,r:l.r});let K=X?cn.drag:cn.slide,Re=Ke(W,D.x,K,T),ue=Ke(J,D.y,K,T),Ue=Ke(se,D.w,K,T),Ze=Ke($,D.h,K,T),Te=D.r!==null&&Ke(q,D.r,K,T),wt=!X&&Math.hypot(W.x-D.x,J.x-D.y)>(g?l.h:l.w)*.06;St=wt,d&&t.sobre?.(Be(W.x,J.x)?.el??null);let nt=d||wt||N;!nt&&ce.x<.5||C?delete e.dataset.glassTraveling:"glassMoving"in e.dataset&&(e.dataset.glassTraveling="");let Ct=Ke(ce,nt?1:0,cn.press,T);!nt&&ce.x<.05&&!it&&(it=!0,t.chegou?.()),nt&&(it=!1);let Bt=Ke(j,C?0:1,cn.press,T);if(C&&j.x<.02)return Oe(),!1;let ut=Re||ue||Ue||Ze||Ct||Te||Bt;return!ut&&!d&&!N&&!u.lit(Se)&&Oe(),ut},lens:()=>{if(!c||!l)return null;let T=Z(j.x,0,1.15);if(T<.02)return null;let _=Z(ce.x,-.12,1.15),D=Z(ce.x),X=1-D,K=16,Re=Math.max(l.h,$.x),ue=Math.round(Re*.3+6),Ue=Math.round(Re*1.1+8),Ze=e.getBoundingClientRect(),Te=$.x/Qn*T,wt=1+io*_,nt=se.x/2*(1+oo*_)*T,Ct=$.x/2*wt*T,Bt=ot(Qn*.42,62*Cn,D),ut=l.r===null,ct=ut?999:Math.min(q.x*wt*T,nt,Ct);return{left:-K,top:-ue,width:e.offsetWidth+2*K,height:e.offsetHeight+ue+Ue,unit:Te,cx:K+W.x,cy:ue+J.x,hx:nt,hy:Ct,radius:ct,bodyX:0,bevel:ut?Bt:Math.min(Bt,ct/Te*1.2),band:ut?void 0:Bt*.35,shadow:.12*ot(.55,1,D),shadowSoftness:34*Cn*ot(.6,1,D),shadowOffset:22*Cn*ot(.5,1,D),strength:D,color:P,surface:A,edgeClear:0,refraction:{paint:(Ye,yt)=>{let kt=[de,H,e.offsetWidth,e.offsetHeight,ue,Ue,devicePixelRatio,"glassTraveling"in e.dataset].join();if(kt===dn)return!1;dn=kt,Ye.translate(K,ue),yt.translate(K,ue),t.fundo&&(Ye.save(),t.fundo(Ye,e.offsetWidth,e.offsetHeight),Ye.restore()),ea(Ye,yt,e,H,le,()=>{de++,Se.dirty=!0,u.wake()},t.escolhido())},refract:ot(6,25,D)*Cn*ot(.06,1,D),magnify:.12*D,dispersion:.07*D,blurCenter:0,blurEdge:.8,frost:X},cursorLight:!0,pointerLight:!0,screenX:Ze.left+W.x,screenY:Ze.top+J.x}},drawn:()=>{bt||!c||"glassMoving"in e.dataset||(e.dataset.glassMoving="",e.dataset.glassTraveling="")},lost:()=>{clearTimeout(z),clearTimeout(M),d=!1,x=-1,k=G=null,Oe()}},xt=()=>{let T=t.escolhido(),_=h();if(!_||!T)return null;let D=ve(_);if(D.width<2||D.height<2)return null;let X=t.cores(),K=u.resolveColor(X.cor);P=[K[0],K[1],K[2]];let Re=u.resolveColor(X.pista);A=[Re[0],Re[1],Re[2]],Y=A;let ue=getComputedStyle(T);c||(H=X.texto);let Ue=jr(_,D.width,D.height);(ue.overflowX!=="visible"||ue.overflowY!=="visible")&&(Ue=Math.max(Ue,jr(T,D.width,D.height)));let Ze=D.width,Te=D.height;return{x:D.left+Ze/2,y:D.top+Te/2,w:Ze,h:Te,r:Ue>=Math.min(Ze,Te)/2-.5?null:Ue}},st=T=>{Kt();let _=H,D=l,X=xt();if(!(X&&D&&Math.abs(X.x-D.x)<.5&&Math.abs(X.y-D.y)<.5&&Math.abs(X.w-D.w)<.5&&Math.abs(X.h-D.h)<.5&&X.r===D.r)){if(N&&(N=C=!1,clearTimeout(M),v?.cancel(),v=null),!T||S||!X||!D||!Se.visible||b.matches){l=X,c&&!d&&Oe();return}de++,Et(),l=X,u.wake()}};st(!1);let R=document.createElement("canvas").getContext("2d");R&&l&&ea(R,R,e,H,le,()=>{},null);let Nt=0,jt=0,Rt=!1,Ve=T=>(T.clientX-e.getBoundingClientRect().left)/ae(),Zt=T=>(T.clientY-e.getBoundingClientRect().top)/ae(),Tt=()=>{if(z=0,!d||c||!l||!Se.visible)return;let T=ye();if(!T.length)return;let _=k??Nt,D=G??jt,X=Be(_,D,T);if(!X)return;ne(Ge(_,D,T,X,l.r)),j.x=j.v=0,ce.x=1,ce.v=0,N=c=!0,k=_,G=D;let K=h();v=K?.animate([{opacity:getComputedStyle(K).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,u.wake()},Ut=()=>{M=0,!(!N||d)&&(C=!0,v?.reverse(),u.wake())},lt=T=>{if(T.pointerId!==x)return;let _=Ve(T),D=Zt(T);!Rt&&Math.abs(g?D-jt:_-Nt)<4||(Rt=!0,g?G=D:k=_,z&&(clearTimeout(z),Tt()),u.wake())},vt=T=>{if(T.pointerId===x){if(x=-1,removeEventListener("pointermove",lt),removeEventListener("pointerup",vt),removeEventListener("pointercancel",vt),clearTimeout(z),z=0,d=!1,Rt&&(k!==null||G!==null)&&T.type==="pointerup"){let _=Be(k??W.x,G??J.x);_&&_.el!==t.escolhido()?_.el.click():N=!1}N&&(T.type==="pointercancel"?Ut():M=window.setTimeout(Ut,lo)),k=G=null,u.wake()}},Lt=T=>{if(S=!1,Kt(),t.pode&&!t.pode()||T.button!==0||x!==-1||b.matches||!l||!Se.visible)return;let _=T.target instanceof Element?T.target.closest(t.itens):null;if(!_)return;clearTimeout(z),clearTimeout(M),C&&Oe(),Ee(),d=!0,x=T.pointerId,Rt=!1,Nt=Ve(T),jt=Zt(T),!c&&_!==t.escolhido()&&!_.matches(':disabled, [aria-disabled="true"], [data-disabled]')?z=window.setTimeout(Tt,so):Et(),addEventListener("pointermove",lt),addEventListener("pointerup",vt),addEventListener("pointercancel",vt),u.wake()},fn=()=>{S=!0},fe=T=>{x!==-1&&T.preventDefault()};e.addEventListener("pointerdown",Lt),e.addEventListener("keydown",fn,{capture:!0}),e.addEventListener("dragstart",fe);let ge=e.style.touchAction;Ee();let He=new MutationObserver(()=>Ee());He.observe(e,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let _t=new IntersectionObserver(([T])=>{Se.visible=T.isIntersecting});_t.observe(e),Se.visible=e.offsetWidth>0;let Ne=new ResizeObserver(()=>{Ee(),c||st(!1)});return Ne.observe(e),u.add(Se),{sync:st,tira:()=>{u.remove(Se),s.remove(),o.clearRect(0,0,s.width,s.height),_t.disconnect(),Ne.disconnect(),He.disconnect(),e.removeEventListener("pointerdown",Lt),e.removeEventListener("keydown",fn,{capture:!0}),e.removeEventListener("dragstart",fe),removeEventListener("pointermove",lt),removeEventListener("pointerup",vt),removeEventListener("pointercancel",vt),clearTimeout(z),clearTimeout(M),v?.cancel(),e.style.touchAction=ge,delete e.dataset.glassMoving,delete e.dataset.glassTraveling},aquece:$t,para:()=>{c&&!d&&(Oe(),o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,s.width,s.height))},ativa:()=>c,viaja:()=>c&&(St||d)}}return ba(uo);})();
