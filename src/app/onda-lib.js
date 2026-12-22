/* Onda que atravessa a tela (usada por onda.js). Código de terceiros, empacotado (esbuild) a partir de
   https://liquidglass.onemorethink.dev/r/sweep.json: dom-snapshot, glass-wave-model e glass-wave-renderer.
   e da lente das abas, https://liquidglass.onemorethink.dev/r/tabs.json: engine e glass-lens (sem React; o shader só com o que a barra usa).
   Mudança nossa: os shaders compilam sem travar a tela (state()) e o branco no miolo da onda é regulável (core).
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
var OndaLib=(()=>{var go=Object.defineProperty;var $a=Object.getOwnPropertyDescriptor;var Ya=Object.getOwnPropertyNames;var Va=Object.prototype.hasOwnProperty;var qa=(e,t)=>{for(var r in t)go(e,r,{get:t[r],enumerable:!0})},Ka=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ya(t))!Va.call(e,s)&&s!==r&&go(e,s,{get:()=>t[s],enumerable:!(i=$a(t,s))||i.enumerable});return e};var ja=e=>Ka(go({},"__esModule",{value:!0}),e);var as={};qa(as,{COVER_ZONE:()=>Kn,POPUP_CSS:()=>Ua,WaveRenderer:()=>ro,createMorph:()=>Wa,defaultStyle:()=>ia,drawDom:()=>na,duration:()=>So,glassEngineState:()=>Lo,ligaLente:()=>Ca,lightStyle:()=>sa,makeParticles:()=>da,newFront:()=>To,particleAt:()=>ha,rimLumps:()=>ua,waveFront:()=>ca});var Za=["TopLeft","TopRight","BottomRight","BottomLeft"];function Xo(e,t,r){let i=e.borderRadius;if(i&&!i.includes("%")&&!i.includes(" ")&&!i.includes("/"))return Math.min(parseFloat(i)||0,t/2,r/2);let s=e.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===e.borderTopRightRadius&&s===e.borderBottomRightRadius&&s===e.borderBottomLeftRadius?Math.min(parseFloat(s)||0,t/2,r/2):Za.map(l=>{let[f="0",w=f]=e[`border${l}Radius`].split(" ");return{x:Math.max(0,Cn(f,t)),y:Math.max(0,Cn(w,r))}})}var Jo=e=>typeof e=="number"?e>0:e.some(t=>t.x>0&&t.y>0),Ja=(e,t)=>typeof e=="number"?Math.max(0,e-t):e.map(r=>({x:Math.max(0,r.x-t),y:Math.max(0,r.y-t)})),Yn=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function xn(e,t){let r=[],i=0,s=0;for(let l=0;l<e.length;l++){let f=e[l];f==="("?i++:f===")"?i--:f===t&&i===0&&(r.push(e.slice(s,l)),s=l+1)}return r.push(e.slice(s)),r.map(l=>l.trim()).filter(Boolean)}var Cn=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function On(e,t){if(!e)return t/2;let r=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return r?t*Number(r[1])/100+(r[2]==="-"?-1:1)*Number(r[3]):/^-?[\d.]/.test(e)?Cn(e,t):e==="left"||e==="top"?0:e==="right"||e==="bottom"?t:t/2}function wo(e,t,r){let[i,s,l,f]=xn(e," ");return f?[i==="right"?t-On(s,t):On(s,t),l==="bottom"?r-On(f,r):On(f,r)]:((i==="top"||i==="bottom"||s==="left"||s==="right")&&([i,s]=[s,i]),[On(i,t),On(s,r)])}var Ho=new WeakMap;function In(e,t=""){let r=Ho.get(e);if(r&&r.key===t)return r.ok;let i=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let l=s.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(e,0,0,1,1),l.getImageData(0,0,1,1),i=!0)}catch{}return Ho.set(e,{key:t,ok:i}),i}var bo=new WeakMap;function yo(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let r=bo.get(e);if(!r){let i=r=new Set;bo.set(e,i),e.addEventListener("load",()=>{bo.delete(e),i.forEach(s=>s())},{once:!0})}return r.add(t),!1}var Qa=e=>{try{let t=new URL(e,location.href);return t.protocol==="data:"||t.protocol==="blob:"||t.origin===location.origin}catch{return!1}},eo=new Map;function Qo(e){let t=eo.get(e);return t||(eo.size>200&&eo.clear(),t=new Image,Qa(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,eo.set(e,t)),t}function $o(e,t,r,i,s,l,f){let w=f.objectFit,u=s.w,c=s.h;if(w!=="fill"){let L=Math.min(s.w/r,s.h/i),R=w==="cover"?Math.max(s.w/r,s.h/i):w==="none"?1:w==="scale-down"?Math.min(1,L):L;u=r*R,c=i*R}let[m,h]=wo(f.objectPosition,s.w-u,s.h-c),g=Jo(l)||u>s.w+.5||c>s.h+.5;g&&(e.save(),e.beginPath(),e.roundRect(s.x,s.y,s.w,s.h,l),e.clip()),e.drawImage(t,s.x+m,s.y+h,u,c),g&&e.restore()}var Yo=new WeakMap,Vo=!1;function er(e,t,r,i,s,l){if(Vo)return;let f=`${r}|${l}|${Math.round(i.w)}x${Math.round(i.h)}`,w=Yo.get(t);if(!w||w.key!==f){let u=t.cloneNode(!0),c=[t,...t.querySelectorAll("*")],m=[u,...u.querySelectorAll("*")];c.forEach((g,L)=>{let R=getComputedStyle(g),$=m[L];$.removeAttribute("class"),$.style.fill=R.fill,$.style.stroke=R.stroke,$.style.animation="none"}),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(i.w)),u.setAttribute("height",String(i.h)),u.style.color=r;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,w={key:f,image:h},Yo.set(t,w)}yo(w.image,s)&&(In(w.image)?e.drawImage(w.image,i.x,i.y,i.w,i.h):Vo=!0)}function qo(e,t){let r=[];for(let i of e){let s=xn(i," "),l=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)l.unshift(s.pop());if(!s.length)continue;let f=s.join(" ").replace(/currentcolor/gi,t);l.length||r.push({color:f,at:null,px:!1});for(let w of l)r.push({color:f,at:parseFloat(w),px:w.endsWith("px")})}return r.length>1?r:null}function ea(e,t){let r=/^url\((['"]?)(.*)\1\)$/.exec(e);if(r)return{kind:"url",src:r[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!i)return null;let s=!!i[1],l=xn(i[3],","),f=l[0]??"",w=f.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),u=w===""&&f!=="";if(i[2]==="linear"){let R=Math.PI,$="",D=u;if(/^to\s/.test(w)){let X=/top/.test(w)?"t":/bottom/.test(w)?"b":"",k=/left/.test(w)?"l":/right/.test(w)?"r":"";X&&k?$=X+k:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[X||k]??Math.PI,D=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(w)){let X=parseFloat(w);R=w.endsWith("turn")?X*Math.PI*2:w.endsWith("grad")?X*Math.PI/200:w.endsWith("rad")?X:X*Math.PI/180,D=!0}let G=qo(D?l.slice(1):l,t);return G&&{kind:"linear",repeating:s,stops:G,angle:R,corner:$}}let c=u||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(w),[m="",h="center"]=c?w.split(/\s*\bat\s+/):[],g=m.match(/-?[\d.]+(px|%)/g)??[],L=qo(c?l.slice(1):l,t);return L&&{kind:"radial",repeating:s,stops:L,circle:/circle/.test(m)||g.length===1,extent:/(closest|farthest)-(side|corner)/.exec(m)?.[0]??"farthest-corner",size:g,at:h}}var to=new Map;function tr(e){let t=e.backgroundImage,r=/currentcolor/i.test(t)?`${t}|${e.color}`:t,i=to.get(r);return i||(to.size>300&&to.clear(),i=xn(t,",").map(s=>ea(s,e.color)),to.set(r,i)),i}function Ko(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let r=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return r?`${r[1]} / 0)`:e}function jo(e,t,r,i=1){let s=e.map(m=>m.at===null?null:m.px?m.at/Math.max(t,1e-6):m.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let m=1;m<s.length;m++){if(s[m]===null){let h=m;for(;s[h]===null;)h++;let g=s[m-1],L=Math.max(s[h],g);for(let R=m;R<h;R++)s[R]=g+(L-g)*(R-m+1)/(h-m+1)}s[m]=Math.max(s[m],s[m-1])}let l=[];e.forEach((m,h)=>{let g=s[h],L=e[h-1],R=e[h+1],$=!Yn(m.color),D=$&&!!L&&Yn(L.color),G=$&&!!R&&Yn(R.color);D&&l.push([g,Ko(L.color)]),G&&l.push([g,Ko(R.color)]),!D&&!G&&l.push([g,m.color])});let f=l[0][0],w=l[l.length-1][0],u=w-f;if(r&&u>1e-4){let m=Math.floor(-f/u),h=Math.ceil((i-f)/u)-m;if(h>200)return null;let g=l;l=[];for(let L=m;L<m+h;L++)for(let[R,$]of g)l.push([R+L*u,$]);f+=m*u,w=f+h*u}let c=Math.max(w-f,.02/Math.max(t,1e-6));return{from:f,to:f+c,stops:l.map(([m,h])=>[Math.min(1,Math.max(0,(m-f)/c)),h])}}function ta(e,t,r,i){if(t.kind==="linear"){let R=t.angle;if(t.corner){let H=Math.atan2(i,r);R={tr:H,br:Math.PI-H,bl:Math.PI+H,tl:-H}[t.corner]??H}let $=Math.sin(R),D=Math.cos(R),G=Math.abs(r*$)+Math.abs(i*D),X=jo(t.stops,G,t.repeating);if(!X)return;let k=H=>r/2+$*G*(H-.5),y=H=>i/2-D*G*(H-.5),q=e.createLinearGradient(k(X.from),y(X.from),k(X.to),y(X.to));for(let[H,me]of X.stops)q.addColorStop(H,me);e.fillStyle=q,e.fillRect(0,0,r,i);return}let[s,l]=wo(t.at,r,i),f=[Math.abs(s),Math.abs(r-s)],w=[Math.abs(l),Math.abs(i-l)],u=t.extent.startsWith("closest")?Math.min:Math.max,c=u(...f),m=u(...w);if(t.size.length?(c=Cn(t.size[0],r),m=t.size[1]?Cn(t.size[1],i):c):t.circle?c=m=t.extent.endsWith("corner")?Math.hypot(c,m):u(c,m):t.extent.endsWith("corner")&&(c*=Math.SQRT2,m*=Math.SQRT2),c<.01||m<.01)return;let h=jo(t.stops,c,t.repeating,Math.hypot(Math.max(...f)/c,Math.max(...w)/m));if(!h)return;let g=Math.max(0,c*h.from),L=e.createRadialGradient(0,0,g,0,0,Math.max(c*h.to,g+.001));for(let[R,$]of h.stops)L.addColorStop(R,$);e.save(),e.translate(s,l),e.scale(1,m/c),e.fillStyle=L,e.fillRect(-s,-l*c/m,r,i*c/m),e.restore()}function nr(e,t,r,i,s){let l=tr(t),f=xn(t.backgroundSize,","),w=xn(t.backgroundPosition,","),u=xn(t.backgroundRepeat,",");for(let c=l.length-1;c>=0;c--){let m=l[c];if(!m)continue;let h=null,g=r.w,L=r.h;if(m.kind==="url"){if(h=Qo(m.src),!yo(h,s)||!In(h))continue;g=h.naturalWidth,L=h.naturalHeight}let R=f[c%f.length]??"auto";if(R==="cover"||R==="contain"){let ue=(R==="cover"?Math.max:Math.min)(r.w/g,r.h/L);g*=ue,L*=ue}else{let[ue="auto",be="auto"]=xn(R," "),Te=g/L;ue!=="auto"&&(g=Cn(ue,r.w)),be!=="auto"&&(L=Cn(be,r.h)),h&&ue!=="auto"&&be==="auto"&&(L=g/Te),h&&ue==="auto"&&be!=="auto"&&(g=L*Te)}if(!(g>=.5&&L>=.5))continue;let[$,D]=wo(w[c%w.length]??"0% 0%",r.w-g,r.h-L),G=u[c%u.length]??"repeat",[X,k=X]=G.split(" "),y=G!=="repeat-y"&&X!=="no-repeat",q=G!=="repeat-x"&&k!=="no-repeat",H=r.x+$,me=r.y+D,de=y?Math.floor((i.x-H)/g):0,se=y?Math.floor((i.x+i.w-H-.01)/g):0,Le=q?Math.floor((i.y-me)/L):0,Ee=q?Math.floor((i.y+i.h-me-.01)/L):0;if(!((se-de+1)*(Ee-Le+1)>400))try{for(let ue=Le;ue<=Ee;ue++)for(let be=de;be<=se;be++)e.save(),e.translate(H+be*g,me+ue*L),h?e.drawImage(h,0,0,g,L):ta(e,m,g,L),e.restore()}catch{e.restore()}}}function or(e,t,r,i,s,l,f,w){let u=t.textContent??"",c=u.replace(/\s+/g," ").trim();if(!c)return;w.selectNodeContents(t);let m=[...w.getClientRects()].filter(k=>k.width>.5);if(!m.some(f))return;let h=r.textTransform;h==="uppercase"?c=c.toLocaleUpperCase(l):h==="lowercase"?c=c.toLocaleLowerCase(l):h==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(k,y,q)=>y+q.toUpperCase()));let g=r.direction==="rtl";e.font=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing=r.letterSpacing==="normal"?"0px":r.letterSpacing),e.direction=g?"rtl":"ltr",e.textAlign="left",e.fillStyle=r.color,e.textBaseline="alphabetic";let L=e.measureText("Hg\u0130\u015F"),R=L.fontBoundingBoxAscent,$=L.fontBoundingBoxDescent,D=e.measureText(" ").width,G=c.split(" "),X=0;m.forEach((k,y)=>{let q="";if(y===m.length-1)q=G.slice(X).join(" ");else for(;X<G.length;){let de=q?`${q} ${G[X]}`:G[X];if(q&&e.measureText(de).width>k.width+1)break;q=de,X++}if(!q||!f(k))return;let H=y===0&&!g&&/^\s/.test(u)&&k.width-e.measureText(q).width>D*.5?D:0,me=k.top-s+(k.height-(R+$))/2+R;e.fillText(q,k.left-i+H,me)})}var bn;function ar(e,t,r,i){let s=e.getTransform(),l=s.a,f=s.d,w=Math.max(0,Math.floor(t.x*l+s.e)),u=Math.max(0,Math.floor(t.y*f+s.f)),c=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*l+s.e))-w,m=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*f+s.f))-u;if(c<1||m<1)return;let h=Math.ceil(i*l*3);bn??=document.createElement("canvas"),bn.width=c+2*h,bn.height=m+2*h;let g=bn.getContext("2d");g&&(g.imageSmoothingEnabled=!1,g.drawImage(e.canvas,w,u,c,m,h,h,c,m),g.drawImage(bn,h,h,1,m,0,h,h,m),g.drawImage(bn,h+c-1,h,1,m,h+c,h,h,m),g.drawImage(bn,0,h,c+2*h,1,0,0,c+2*h,h),g.drawImage(bn,0,h+m-1,c+2*h,1,0,h+m,c+2*h,h),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,r),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(w,u,c,m),e.filter=`blur(${i*l}px)`,e.drawImage(bn,w-h,u-h),e.restore())}function rr(e,t){let r=e.maskImage||e.webkitMaskImage;if(!r||r==="none"||!r.includes("gradient(")||xn(r,",").length!==1)return null;let i=e.maskSize||"auto",s=e.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;let f=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(r)?t.w:t.h,w=r.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,m,h,g)=>`${f*Number(m)/100+(h==="-"?-1:1)*Number(g)}px`);if(w.includes("calc("))return null;let u=ea(w,e.color);return u&&u.kind!=="url"?u:null}var sr=[],xo=0;function ir(e,t,r,i){let s=e.getTransform(),l=Math.max(0,Math.floor(t.x*s.a+s.e)),f=Math.max(0,Math.floor(t.y*s.d+s.f)),w=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*s.a+s.e))-l,u=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*s.d+s.f))-f;if(w<1||u<1)return;let c=sr[xo]??=[document.createElement("canvas"),document.createElement("canvas")],m=c.map(L=>(L.width=w,L.height=u,L.getContext("2d"))),[h,g]=m;if(!h||!g)return void i();h.drawImage(e.canvas,l,f,w,u,0,0,w,u),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),xo++;try{i()}finally{xo--,e.restore()}g.drawImage(e.canvas,l,f,w,u,0,0,w,u);try{for(let[L,R]of[[h,"destination-out"],[g,"destination-in"]])L.globalCompositeOperation=R,L.setTransform(s.a,0,0,s.d,s.e-l+t.x*s.a,s.f-f+t.y*s.d),ta(L,r,t.w,t.h),L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(l,f,w,u),e.drawImage(c[0],l,f),e.globalCompositeOperation="lighter",e.drawImage(c[1],l,f),e.restore()}function lr(e,t){let r=e.position!=="static",i=(r||t)&&e.zIndex!=="auto"&&parseInt(e.zIndex,10)||0;return i?[i<0?0:3,i]:[r||e.opacity!=="1"||e.transform!=="none"||e.filter!=="none"||e.isolation==="isolate"||(e.backdropFilter||"none")!=="none"?2:1,0]}function cr(e,t){if(!e||e==="none")return null;let r=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(r){let $=new Path2D;return $.addPath(new Path2D(r[1]),new DOMMatrix().translate(t.x,t.y)),$}let i=/^inset\((.*)\)$/s.exec(e);if(!i)return null;let[s,l=""]=i[1].split(/\s+round\s+/),f=($,D)=>$.endsWith("%")?parseFloat($)/100*D:parseFloat($)||0,w=s.trim().split(/\s+/),u=f(w[0],t.h),c=f(w[1]??w[0],t.w),m=f(w[2]??w[0],t.h),h=f(w[3]??w[1]??w[0],t.w),g=Math.max(0,t.w-h-c),L=Math.max(0,t.h-u-m),R=new Path2D;return R.roundRect(t.x+h,t.y+u,g,L,Math.min(l?f(l.trim().split(/\s+/)[0],Math.min(g,L)):0,g/2,L/2)),R}var ur=["Top","Right","Bottom","Left"],_n=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],Zo=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,vo;function dr(e){if(vo?.of===e)return vo.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return vo={of:e,is:t},t}function na(e,t,r){let{origin:i,region:s,pinnedIn:l,skip:f,onStale:w,cacheKey:u=document.documentElement.className,found:c}=r,m=i.left,h=i.top,g=[],L=k=>!s||k.right>s.left&&k.left<s.right&&k.bottom>s.top&&k.top<s.bottom,R=dr(document.documentElement.lang),$=document.createRange(),D=(k,y,q=!1,H=getComputedStyle(k),me)=>{if(f?.(k))return;let de=H.display;if(de==="none"||H.visibility==="hidden")return;let se=y*Number(H.opacity);if(se<.01)return;let Le=q||k===t?"":H.position;if(Le==="fixed"||Le==="sticky"){g.push({element:k,opacity:y}),c?.pinned.push(k);return}let Ee=()=>{let he=/flex|grid/.test(de),ae=[];if(H.contentVisibility==="hidden")return;let Ae=k instanceof HTMLDetailsElement&&!k.open?k.querySelector(":scope > summary"):void 0;for(let pe of k.childNodes){if(Ae!==void 0&&pe!==Ae)continue;if(!(pe instanceof Element)){ae.push({node:pe,childStyle:null,layer:1,z:0});continue}let ge=getComputedStyle(pe),ye,Xe=ge.position;if(Xe!=="fixed"&&Xe!=="sticky"&&ge.display!=="contents"&&(ye=pe.getBoundingClientRect(),Zo(ye)||!L(ye)))continue;let[Ze,xe]=lr(ge,he);ae.push({node:pe,childStyle:ge,layer:Ze,z:xe,rect:ye})}ae.sort((pe,ge)=>pe.layer-ge.layer||pe.z-ge.z);for(let{node:pe,childStyle:ge,rect:ye}of ae)ge?D(pe,se,!1,ge,ye):pe.nodeType===Node.TEXT_NODE&&(e.globalAlpha=se,or(e,pe,H,m,h,R,L,$))};if(de==="contents"){Ee();return}let ue=me??k.getBoundingClientRect();if(Zo(ue)||!L(ue))return;if(c){if(q)c.touched=!0;else if(!c.loose){let he=k.style;c.loose=H.animationName!=="none"||H.backgroundImage!=="none"&&H.backgroundAttachment.includes("fixed")||!!he&&!!(he.transform||he.translate||he.rotate||he.scale)}}let be={x:ue.left-m,y:ue.top-h,w:ue.width,h:ue.height},Te=cr(H.clipPath,be);Te&&(e.save(),e.clip(Te));try{let he=rr(H,be);he?ir(e,be,he,()=>X(k,H,ue,be,se,Ee,de==="inline")):X(k,H,ue,be,se,Ee,de==="inline")}finally{Te&&e.restore()}},G=(k,y,q)=>{let H=k.backgroundClip!=="text",me=H?k.backgroundColor:"";if(H&&Yn(me)&&(e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,q()),e.fillStyle=me,e.fill()),H&&k.backgroundImage!=="none"){let de={...y};s&&(de.x=Math.max(y.x,s.left-m),de.y=Math.max(y.y,s.top-h),de.w=Math.min(y.x+y.w,s.right-m)-de.x,de.h=Math.min(y.y+y.h,s.bottom-h)-de.y);let se=k.backgroundAttachment.includes("fixed")?{x:-m,y:-h,w:innerWidth,h:innerHeight}:y;e.save(),e.beginPath(),e.roundRect(y.x,y.y,y.w,y.h,q()),e.clip(),nr(e,k,se,de,w),e.restore()}if(k.borderWidth!=="0px"){let de=ur.map(ae=>({width:parseFloat(k[`border${ae}Width`])||0,line:k[`border${ae}Style`],color:k[`border${ae}Color`]})),[se,Le,Ee,ue]=de.map(ae=>ae.width),be=de.every(ae=>ae.width===se&&ae.line===de[0].line&&ae.color===de[0].color),Te=[[y.x,y.y],[y.x+y.w,y.y],[y.x+y.w,y.y+y.h],[y.x,y.y+y.h]],he=[[y.x+ue,y.y+se],[y.x+y.w-Le,y.y+se],[y.x+y.w-Le,y.y+y.h-Ee],[y.x+ue,y.y+y.h-Ee]];de.forEach(({width:ae,line:Ae,color:pe},ge)=>{if(!(!(ae>0)||Ae==="none"||!Yn(pe)||be&&ge>0)){if(e.save(),e.beginPath(),be)e.roundRect(y.x+ae/2,y.y+ae/2,y.w-ae,y.h-ae,Ja(q(),ae/2));else{let[ye,Xe,Ze,xe]=[Te[ge],Te[(ge+1)%4],he[(ge+1)%4],he[ge]];Jo(q())&&(e.roundRect(y.x,y.y,y.w,y.h,q()),e.clip(),e.beginPath());for(let[st,wt]of[_n(ye,xe),_n(Xe,Ze),_n(Ze,Xe),_n(xe,ye)])e.lineTo(st,wt);e.clip(),e.beginPath();let je=[(ye[0]+xe[0])/2,(ye[1]+xe[1])/2],pt=[(Xe[0]+Ze[0])/2,(Xe[1]+Ze[1])/2];e.moveTo(..._n(je,pt)),e.lineTo(..._n(pt,je))}e.lineWidth=ae,e.strokeStyle=pe,e.setLineDash(Ae==="dashed"?[4,3]:[]),e.stroke(),e.restore()}})}},X=(k,y,q,H,me,de,se)=>{let Le,Ee=()=>Le??=Xo(y,q.width,q.height),ue=/blur\(([\d.]+)px\)/.exec(y.backdropFilter);ue&&ar(e,H,Ee(),Number(ue[1])),e.globalAlpha=me;let be=se?k.getClientRects():void 0;if(be&&be.length>1){let he=(y.boxDecorationBreak||y.getPropertyValue("-webkit-box-decoration-break"))==="clone",ae=y.direction==="rtl",Ae=0;for(let ge of be)Ae+=ge.width;let pe=0;for(let ge of be){let ye={x:ge.left-m,y:ge.top-h,w:ge.width,h:ge.height};e.save(),e.beginPath(),e.rect(ye.x,ye.y,ye.w,ye.h),e.clip(),he||(ye.x-=ae?Ae-pe-ge.width:pe,ye.w=Ae),pe+=ge.width;let Xe;G(y,ye,()=>Xe??=Xo(y,ye.w,ye.h)),e.restore()}}else G(y,H,Ee);if(k instanceof SVGSVGElement){er(e,k,y.color,H,w,u);return}if(k instanceof HTMLCanvasElement){k.width&&k.height&&In(k)&&e.drawImage(k,H.x,H.y,H.w,H.h);return}if(k instanceof HTMLImageElement){let he=k.currentSrc||k.src;if(!he)return;let ae=k.complete&&k.naturalWidth&&In(k,he)?k:Qo(he);yo(ae,w)&&In(ae,he)&&$o(e,ae,ae.naturalWidth,ae.naturalHeight,H,Ee(),y);return}if(k instanceof HTMLVideoElement){k.readyState>=2&&k.videoWidth&&In(k,k.currentSrc)&&$o(e,k,k.videoWidth,k.videoHeight,H,Ee(),y);return}let Te=k!==t&&y.overflow!=="visible"&&k!==document.body&&k!==document.documentElement;Te&&(e.save(),e.beginPath(),e.roundRect(H.x,H.y,H.w,H.h,Ee()),e.clip()),de(),Te&&e.restore()};D(t,1);for(let k=0;k<g.length;k++){if(l){let y=g[k].element.getBoundingClientRect();if(!(y.right>l.left&&y.left<l.right&&y.bottom>l.top&&y.top<l.bottom))continue}D(g[k].element,g[k].opacity,!0)}e.globalAlpha=1}var qn={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var ra={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function hr(e){for(let t in qn)if(qn[t]===e)return ra[t];return e}var Un={colour:.6,blur:.35,trail:.5};function sa(e){let t={...e};return t.strength*=Un.colour,t.rimStrength*=Un.colour,t.hairlineOpacity*=Un.colour,t.gatherGlow*=Un.colour,t.blur*=Un.blur,t.blurBehind*=Un.trail,(e.palette===qn.mono||e.palette===ra.mono)&&(t.hairlineOpacity=0),t.palette=hr(e.palette),t}function ia(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:qn.colorful};return e!=="center"?t:{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:qn.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function So(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Eo(e,t,r,i){let s=(l,f,w)=>{let u=1-l;return 3*u*u*l*f+3*u*l*l*w+l*l*l};return l=>{if(l<=0)return 0;if(l>=1)return 1;let f=0,w=1;for(let u=0;u<24;u++){let c=(f+w)/2;s(c,e,r)<l?f=c:w=c}return s((f+w)/2,t,i)}}var la=Eo(.22,1,.36,1),Vn=[.22,1,.36,1],oa=la;function fr(e){let t=e.easeX1??.22,r=e.easeY1??1,i=e.easeX2??.36,s=e.easeY2??1;return t===.22&&r===1&&i===.36&&s===1?la:((t!==Vn[0]||r!==Vn[1]||i!==Vn[2]||s!==Vn[3])&&(Vn=[t,r,i,s],oa=Eo(Math.min(Math.max(t,0),1),r,Math.min(Math.max(i,0),1),s)),oa)}var aa=Eo(.42,0,.58,1),Ft=(e,t,r)=>{let i=Math.min(Math.max((r-e)/(t-e),0),1);return i*i*(3-2*i)};function To(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Kn=60,mr=1.4,pr=.22,gr=.5,br=100,xr=.45,vr=.2,wr=.55;function ca(e,t,r,i,s,l,f){let w=So(s),u=Math.min(Math.max(e,0),1)*w,c=u-s.anticipation,m=Ft(0,Math.max(s.anticipation,.001),u),h=Math.min(Math.max(c/s.travel,0),1),g=fr(s)(h),L=s.type==="center",R=s.type==="horizontal",$=L?1:mr,D=t.x+t.w/2,G=t.y+t.h/2,X=Math.min(t.w,t.h)/2,k=R?t.h:t.w,y=L?0:Math.max(0,k/2-X),q=R?Math.PI/2:0,H=Math.cos(q),me=Math.sin(q),de=0;if(!L&&l){let pt=R?l.y-G:l.x-D;de=Math.min(Math.max(pt/Math.max(k/2,1),-1),1)}let se=de*k/2*s.orientation,Le=de*s.orientation*xr,Ee=q+Le,ue=Ft(0,.45,g),be=Math.cos(Ee),Te=Math.sin(Ee),he=0;for(let pt=0;pt<4;pt++){let st=(pt&1?r:0)-D-se*H,wt=(pt&2?i:0)-G-se*me;he=Math.max(he,Math.hypot((be*st+Te*wt)*$,-Te*st+be*wt))}let ae=he+(s.swell+Kn)*$,Ae=1-Ft(vr,wr,h),pe=X+Math.max(s.launchGap,0),ge=c<0?pe+s.inhale*(1-m):pe+(ae+br-pe)*g,ye=Math.min(gr*Math.max(s.gatherGlow,0),1),Xe=X-s.rimSoftness,Ze=he+(s.rimSoftness+s.swell)*$,xe=f??To(),je=Ft(0,.1,g);return xe.ox=D+se*je*H,xe.oy=G+se*je*me,xe.tilt=q+Le*je,xe.spine=y*(1-ue),xe.radius=ge,xe.moved=g,xe.squash=1+($-1)*Ft(0,.5,g),xe.time=u,xe.energy=Ft(0,.05,h)*Ae,xe.swell=s.swell*Ft(0,.3,g),xe.width=r,xe.height=i,xe.gravity=s.pull*m*(1-Ft(0,pr,c)),xe.glow=c<0?ye*m:(ye+(1-ye)*Ft(0,.07,h))*Ae,xe.clearRadius=Xe+(Ze-Xe)*aa((c-s.linger)/Math.max(s.rimFade,.01)),xe.hairClearRadius=Xe+(Ze-Xe)*aa((c-s.linger-s.hairlineLinger)/Math.max(s.hairlineFade,.01)),xe.rim=s.rimStrength*Ft(0,.1,h)*(1-Ft(.9,1,u/w)),xe.sparkle=Ft(0,Math.max(s.anticipation,.001)*.35,u),xe.flying=Math.max(c,0),xe.launched=c>0,xe.hasCleared=ge>ae,xe.ring=L,xe.sideways=R,xe.hold=L?X:0,xe}var An=7,yr=new Float32Array(An*3),Mo=(e,t,r)=>{let i=Math.sin(e*t+r)*43758.5453;return i-Math.floor(i)};function ua(e,t,r,i,s){let l=Math.max(t/2-i,0),f=Math.max(r/2-i,0),w=4*(l+f+.5*Math.PI*i),u=yr;for(let c=0;c<An;c++){let m=Mo(c,12.9898,1.3),h=Mo(c,78.233,4.1),g=Mo(c,39.425,2.7),L=w*(c+.35*m)/An+e*(-22+44*h)*(1+2*s),R=w/An*(.2+.25*g),$=(.25+.3*s)*Math.sin(e*(1.1+1.2*m)*(1+s)+c*2.4);u[c*3]=L,u[c*3+1]=R,u[c*3+2]=(.2+2.6*h)*(1+$)}return u}var Mr=.22,Sr=.3,no=(e,t,r)=>{let i=Math.sin(e*12.9898+t*78.233+r*37.719)*43758.5453;return i-Math.floor(i)};function da(e){let t=[];for(let r=0;r<Math.round(e.particleCount);r++){let i=r+1,s=f=>i*f%1,l=s(.5497004779);t.push({index:i,column:(s(.7548776662)*2-1)*.92,heading:s(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(s(.8191725134)),drift:15+50*s(.6710436067),sway:3+11*s(.4142135624),swayRate:2.5+3.5*s(.7320508076),twinkleRate:8+12*s(.2360679775),phase:s(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*s(.6457513111)),size:e.particleSize*(.55+.45*l*l),brightness:.3+.7*s(.6055512755),hop:.16+.14*s(.1231056256),hopOffset:s(.472135955)})}return t}function ha(e,t,r,i,s={x:0,y:0,a:0}){let l=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),f=e.brightness*(.7+.3*l),w=Math.min(Math.max(i.particleSpread,0),1),u=r.x+r.w/2,c=r.y+r.h/2;if(!t.launched){let k=t.time/e.hop+e.hopOffset,y=Math.floor(k),q=k-y,H=Ft(0,.25,q)*(1-Ft(.55,1,q)),me=1-Ft(i.anticipation*.75,i.anticipation,t.time),de=t.sparkle*H*me*f*i.gatherDots;if(t.ring){let xe=no(e.index,y,1)*2*Math.PI,je=Math.min(r.w,r.h)/2+i.particleGap+i.particleFlight,st=je+Math.max(i.particleReach-je,0)*no(e.index,y,2)-i.particleFlight*q*q;return s.x=u+Math.cos(xe)*st,s.y=c+Math.sin(xe)*st,s.a=de,s}let se=(t.sideways?r.h:r.w)/2,Le=(t.sideways?r.w:r.h)/2,Ee=(no(e.index,y,1)*2-1)*(se+24),ue=i.particleGap+i.particleFlight,be=ue+Math.max(i.particleReach-ue,0)*no(e.index,y,2),Te=Math.min(r.w,r.h)/2,he=Le+be,ae=Math.min(Math.max(Ee,-se+Te),se-Te),Ae=t.sideways?u+he:u+Ee,pe=t.sideways?c+Ee:c-he,ge=(t.sideways?u+Le:u+ae)-Ae,ye=(t.sideways?c+ae:c-Le)-pe,Xe=Math.max(Math.hypot(ge,ye),1),Ze=i.particleFlight*q*q;return s.x=Ae+ge/Xe*Ze,s.y=pe+ye/Xe*Ze,s.a=de,s}let h=(1-Ft(e.life*.55,e.life,t.flying))*f,g=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let k=Math.min(r.w,r.h)/2,y=k+((t.radius-k)*e.pace+e.drift*t.flying)*w,q=Math.cos(e.heading),H=Math.sin(e.heading);return s.x=t.ox+q*y-H*g,s.y=t.oy+H*y+q*g,s.a=h,s}let L=Math.min(r.w,r.h)/2,R=1+Mr*t.moved*e.pace*w,$=e.column*(t.sideways?r.h:r.w)/2*R+g,D=(L+(t.radius-L)*e.pace*w)*(1-Sr*e.column*e.column)+e.drift*t.flying*w,G=Math.cos(t.tilt),X=Math.sin(t.tilt);return s.x=t.ox+G*$+X*D,s.y=t.oy+X*$-G*D,s.a=h,s}function oo(e){let t=u=>{let c=u/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[r,i,s]=[t(e[0]),t(e[1]),t(e[2])],l=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*s),f=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*s),w=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*s);return[.2104542553*l+.793617785*f-.0040720468*w,1.9779984951*l-2.428592205*f+.4505937099*w,.0259040371*l+.7827717662*f-.808675766*w]}var Ro=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Er=`#version 300 es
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
}`,Tr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Rr=`#version 300 es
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
uniform vec3 uLumps[${An}];
out vec4 outColor;

const float coverZone = ${Kn.toFixed(1)};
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
  for (int i = 0; i < ${An}; i++) {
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
}`,Lr=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,kr=`#version 300 es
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
}`;function fa(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}function ao(e,t,r){let i=e.createProgram();e.attachShader(i,fa(e,e.VERTEX_SHADER,t)),e.attachShader(i,fa(e,e.FRAGMENT_SHADER,r)),e.bindAttribLocation(i,0,"aPos"),e.bindAttribLocation(i,0,"aDot"),e.linkProgram(i);let s=new Map;return{p:i,loc:f=>(s.has(f)||s.set(f,e.getUniformLocation(i,f)),s.get(f))}}var Cr=["uC0","uC1","uC2","uR0","uR1","uR2"],Fn=7;function ma(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var ro=class{constructor(t,r={}){this.canvas=t;this.alpha=!!r.alpha;let i=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=ao(i,Ro,Rr),this.blur=ao(i,Ro,Er),this.copy=ao(i,Ro,Tr),this.dot=ao(i,Lr,kr),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}state(){if(this.lost)return-1;let t=this.gl,r=[this.main,this.blur,this.copy,this.dot],i=t.getExtension("KHR_parallel_shader_compile");return i&&!r.every(s=>t.getProgramParameter(s.p,i.COMPLETION_STATUS_KHR))?0:r.every(s=>t.getProgramParameter(s.p,t.LINK_STATUS))?1:-1}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,r,i,s=!1){let l=this.gl,f=l.createTexture();return l.bindTexture(l.TEXTURE_2D,f),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,i):l.texImage2D(l.TEXTURE_2D,0,l.RGBA,t,r,0,l.RGBA,l.UNSIGNED_BYTE,null),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,s?l.LINEAR_MIPMAP_LINEAR:l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),s&&l.generateMipmap(l.TEXTURE_2D),f}target(t,r){let i=this.gl,s=this.texture(t,r),l=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,l),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,s,0),{tex:s,fb:l,w:t,h:r}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let r=this.gl;r.useProgram(t.p),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.drawArrays(r.TRIANGLE_STRIP,0,4)}blurred(t,r,i,s,l){let f=this.gl,w=r/this.sizePt.w,u=s*w,c=Math.max(1,Math.round(u/5)),m=Math.max(1,Math.round(r/c)),h=Math.max(1,Math.round(i/c)),g=l;(!g||g.w!==m||g.h!==h)&&(this.drop(g),g=this.target(m,h));let L=this.scratch(m,h);f.viewport(0,0,m,h),f.bindFramebuffer(f.FRAMEBUFFER,g.fb),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,t),f.useProgram(this.copy.p),f.uniform1i(this.copy.loc("uTex"),0),f.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let R=u/c;return f.useProgram(this.blur.p),f.uniform1i(this.blur.loc("uTex"),0),f.uniform1f(this.blur.loc("uSigma"),Math.max(R,.01)),f.bindFramebuffer(f.FRAMEBUFFER,L.fb),f.bindTexture(f.TEXTURE_2D,g.tex),f.uniform2f(this.blur.loc("uStep"),1/m,0),this.quadDraw(this.blur),f.bindFramebuffer(f.FRAMEBUFFER,g.fb),f.bindTexture(f.TEXTURE_2D,L.tex),f.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),f.bindFramebuffer(f.FRAMEBUFFER,null),g}scratches=new Map;scratch(t,r){let i=`${t}x${r}`,s=this.scratches.get(i);return s||(s=this.target(t,r),this.scratches.set(i,s)),s}setScreen(t,r,i,s,l="content"){if(!this.ok)return;let f=this.gl,{w,h:u}=ma(t);this.sizePt.w=r,this.sizePt.h=i;let c=this.screens[l];c&&(c.w!==w||c.h!==u)&&(this.dropScreen(c),c=null),c?(f.bindTexture(f.TEXTURE_2D,c.sharp),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,t),f.generateMipmap(f.TEXTURE_2D)):c={sharp:this.texture(w,u,t,!0),near:null,far:null,w,h:u},c.near=this.blurred(c.sharp,c.w,c.h,Fn,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(s,Fn),c.far),this.screens[l]=c,this.farBlur=s}setSize(t,r){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(r,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,r,i,s){if(!this.ok)return;let l=this.screens[t];if(!l)return;let{w:f,h:w}=ma(r);if(i<0||s<0||i+f>l.w||s+w>l.h)return;let u=this.gl;u.bindTexture(u.TEXTURE_2D,l.sharp),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.texSubImage2D(u.TEXTURE_2D,0,i,s,u.RGBA,u.UNSIGNED_BYTE,r),u.generateMipmap(u.TEXTURE_2D)}reblur(t){if(!this.ok)return;let r=this.screens[t];r&&(r.near=this.blurred(r.sharp,r.w,r.h,Fn,r.near),r.far=this.blurred(r.sharp,r.w,r.h,Math.max(this.farBlur,Fn),r.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let r of[this.screens.content,this.screens.revealed])r&&(r.far=this.blurred(r.sharp,r.w,r.h,Math.max(t,Fn),r.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,r,i,s,l={}){if(!this.ok)return;let f=this.screens.content;if(!f&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let w=l.same?f:this.screens.revealed??f,u=this.gl,c=this.canvas.width,m=this.canvas.height;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,c,m),u.disable(u.BLEND);let h=this.main;u.useProgram(h.p);let g=f?null:this.blankTexture();for(let y=0;y<6;y++){let q=y<3?f:w,H=q?y%3===0?q.sharp:y%3===1?q.near.tex:q.far.tex:g;u.activeTexture(u.TEXTURE0+y),u.bindTexture(u.TEXTURE_2D,H),u.uniform1i(h.loc(Cr[y]),y)}u.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),u.uniform2f(h.loc("uPx"),c,m);let L=!!t;if(u.uniform1i(h.loc("uLive"),L?1:0),!t){u.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let R=f?Math.min(Math.max(l.gain??1,0),1):0,$=t.energy*R,D=t.gravity*R,G=this.field;G[0]=t.ox,G[1]=t.oy,G[2]=t.spine,G[3]=t.radius,G[4]=t.squash,G[5]=t.time,G[6]=$,G[7]=t.swell,G[8]=t.width,G[9]=t.height,G[10]=D,G[11]=t.glow,G[12]=t.clearRadius,G[13]=t.rim,G[14]=t.tilt,G[15]=t.ring?1:0,G[16]=t.hold,G[17]=t.launched?1:0,G[18]=t.hairClearRadius,u.uniform1fv(h.loc("uF"),G);let X=$>0;u.uniform1i(h.loc("uContent"),t.hasCleared?0:1),u.uniform1i(h.loc("uRevealed"),t.launched?1:0),u.uniform1i(h.loc("uLens"),X||D>0?1:0),u.uniform1i(h.loc("uSame"),l.same||w===f?1:0),u.uniform1i(h.loc("uRound"),l.round?1:0),u.uniform1f(h.loc("uFloor"),Math.min(Math.max(l.floor??(this.alpha?0:1),0),1)),u.uniform1f(h.loc("uRelease"),Math.max(l.release??0,0)),u.uniform1f(h.loc("uAmplitude"),r.amplitude),u.uniform1f(h.loc("uLensWidth"),r.lensWidth),u.uniform1f(h.loc("uAberration"),r.aberration),u.uniform1f(h.loc("uBlur"),X?Math.max(r.blur,Fn):0),u.uniform1f(h.loc("uBlurAhead"),r.blurAhead),u.uniform1f(h.loc("uBlurBehind"),r.blurBehind),u.uniform1f(h.loc("uNear"),Fn);let k=Math.min(r.palette.colors.length,9);if(this.palKey!==r.palette){this.palKey=r.palette;for(let y=0;y<k;y++)this.pal.set(oo(r.palette.colors[y]),y*3);this.ahead.set(oo(r.palette.ahead)),this.behind.set(oo(r.palette.behind))}if(u.uniform3fv(h.loc("uPal"),this.pal),u.uniform1i(h.loc("uPalCount"),Math.max(k,1)),u.uniform3fv(h.loc("uAhead"),this.ahead),u.uniform3fv(h.loc("uBehind"),this.behind),u.uniform1f(h.loc("uLead"),r.lead),u.uniform1f(h.loc("uTail"),r.tail),u.uniform1f(h.loc("uStrength"),r.strength),u.uniform1f(h.loc("uRimWidth"),r.rimWidth),u.uniform1f(h.loc("uRimSoftness"),r.rimSoftness),u.uniform1f(h.loc("uCorner"),r.cornerRadius),u.uniform1f(h.loc("uUneven"),r.rimUnevenness),u.uniform1f(h.loc("uPulse"),r.rimPulse),u.uniform1f(h.loc("uHairW"),r.hairlineWidth),u.uniform1f(h.loc("uHairO"),r.hairlineOpacity),u.uniform1f(h.loc("uHairWhite"),r.hairlineWhite),u.uniform1f(h.loc("uLight"),l.light?1:0),u.uniform1f(h.loc("uCore"),l.core??(l.light?0:1)),u.uniform3fv(h.loc("uLumps"),i),this.quadDraw(h),s&&s.count>0){let y=this.dot;u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),u.useProgram(y.p),u.uniform2f(y.loc("uSize"),this.sizePt.w,this.sizePt.h);let q=c/this.sizePt.w;u.uniform1f(y.loc("uScale"),q),u.uniform1f(y.loc("uLight"),l.light?1:0),u.uniform1f(y.loc("uPoint"),Math.ceil((r.particleSize+1)*q)+2),u.bindBuffer(u.ARRAY_BUFFER,this.dots),this.dotsSize<s.data.length&&(u.bufferData(u.ARRAY_BUFFER,s.data.byteLength,u.DYNAMIC_DRAW),this.dotsSize=s.data.length),u.bufferSubData(u.ARRAY_BUFFER,0,s.data,0,s.count*3),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,3,u.FLOAT,!1,0,0),u.drawArrays(u.POINTS,0,s.count),u.disable(u.BLEND)}}prime(t,r,i,s,l={}){if(!this.ok)return;let f=this.gl;f.enable(f.SCISSOR_TEST),f.scissor(0,0,1,1),this.render(t,r,i,s,l),f.disable(f.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let r of this.scratches.values())this.drop(r);this.scratches.clear();for(let r of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(r.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}};function ze(e,t,{omega:r,zeta:i},s){let l=e.x-t;if(i>.9995){let u=e.v+r*l,c=Math.exp(-r*s);e.x=t+(l+u*s)*c,e.v=(e.v-r*u*s)*c}else{let u=r*Math.sqrt(1-i*i),c=(e.v+i*r*l)/u,m=Math.exp(-i*r*s),h=Math.cos(u*s),g=Math.sin(u*s),L=(l*h+c*g)*m;e.x=t+L,e.v=m*u*(c*h-l*g)-i*r*L}let f=Math.max(1,Math.abs(t)),w=Math.abs(e.x-t)<5e-4*f&&Math.abs(e.v)<.005*f;return w&&(e.x=t,e.v=0),!w}var Bn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ce={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},jn={...Bn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ar={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},so={...Bn,stack:3.5,hold:.5},ba={...jn,stack:so.stack,hold:so.hold},Bt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},dn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},rt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},un={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Fr(e){return un.on?Math.min(Math.max(un.reach*e,un.reachMin),Math.max(un.reachMin,un.reachMax)):0}var Pn=new WeakSet,Xn={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},Br="default";var xa=e=>e??Br,va=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function pa(e,t,r=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*r/t+1)):0}var wa={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},le={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},De={open:.94,openBounce:.18,close:.56,closeBounce:.1,reach:.43,reachBounce:.47,size:.33,sizeBounce:0,reachAcross:.54,reachAcrossBounce:.28,sizeAcross:.58,sizeAcrossBounce:.2,round:.5,roundFrom:.55,roundUntil:.85,labelFrom:.01,labelTo:.12,labelBlur:3,contentFrom:.3,contentTo:.7,closeFade:.12,contentBlur:8,contentZoom:.22,contentZoomFrom:.45,frostFrom:0,frostTo:.3},re=(e,t,r)=>e+(t-e)*r,W=(e,t=0,r=1)=>Math.max(t,Math.min(r,e)),We=(e,t,r)=>{let i=W((r-e)/(t-e));return i*i*(3-2*i)},ya=(e,t,r)=>[re(e[0],t[0],r),re(e[1],t[1],r),re(e[2],t[2],r)],Ma=e=>`rgb(${Math.round(e[0]*255)} ${Math.round(e[1]*255)} ${Math.round(e[2]*255)})`,Pr=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function Sa(e){for(let t=e;t;t=t.parentElement){let r=getComputedStyle(t).backgroundColor;if(Pr(r))return r}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Dr=120,ga=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Gr=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,zr=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Nr=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
const vec3 uDrop = vec3(0.0);
const vec4 uDrops[4] = vec4[4](vec4(0.0),vec4(0.0),vec4(0.0),vec4(0.0));
const float uDropCount = 0.0;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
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
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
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
`,vn;function Lo(){return vn===void 0&&(vn=Or()),!vn||Wn===null?"none":!Wn&&vn.khr&&!vn.gl.getProgramParameter(vn.program,vn.khr.COMPLETION_STATUS_KHR)?"building":"ready"}function Or(){let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0});if(!t)return null;let r=t.getExtension("KHR_parallel_shader_compile"),i=(w,u)=>{let c=t.createShader(w);return c?(t.shaderSource(c,u),t.compileShader(c),c):null},s=i(t.VERTEX_SHADER,Gr),l=i(t.FRAGMENT_SHADER,Nr),f=t.createProgram();return!s||!l||!f?null:(t.attachShader(f,s),t.attachShader(f,l),t.linkProgram(f),{gl:t,glCanvas:e,compile:i,vs:s,fs:l,program:f,khr:r})}function _r(){if(!vn)return null;let{gl:e,glCanvas:t,compile:r,vs:i,fs:s,program:l}=vn;if(!e.getProgramParameter(l,e.LINK_STATUS)){for(let n of[i,s])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let f=e.getAttribLocation(l,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);let w=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},u=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},c=n=>{let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),u(n),n&&e.generateMipmap(e.TEXTURE_2D),o},m=w(),h=(n,o,d,p)=>n.tex&&n.w===o&&n.h===d?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),u(p),e.texStorage2D(e.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(o,d)))+1:1,e.RGBA8,o,d),n.w=o,n.h=d,!0),g=(n,o,d,p)=>{let E=o.width,x=o.height;if(h(n,E,x,d)&&(p=null),p&&m.ctx){let a=Math.min(E,Math.max(m.canvas.width,p.w)),S=Math.min(x,Math.max(m.canvas.height,p.h));(m.canvas.width!==a||m.canvas.height!==S)&&(m.canvas.width=a,m.canvas.height=S),p={x:Math.min(p.x,E-a),y:Math.min(p.y,x-S),w:a,h:S};let A=m.ctx;A.globalCompositeOperation="copy",A.imageSmoothingEnabled=!1,A.drawImage(o,p.x,p.y,p.w,p.h,0,0,p.w,p.h),e.texSubImage2D(e.TEXTURE_2D,0,p.x,x-p.y-p.h,e.RGBA,e.UNSIGNED_BYTE,m.canvas)}else p=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o);return d&&e.generateMipmap(e.TEXTURE_2D),p??null},L=w(),R=w();if(!L.ctx||!R.ctx)return null;let $=12,D=new Map,G=0,X=(n,o)=>{let d=w();return d.canvas.width=n,d.canvas.height=o,d},k=(n,o,d,p)=>{let E=`${n}x${o}|${d}x${p}`,x=D.get(E);if(!x){if(D.size>=$){let a="",S=1/0;for(let[O,te]of D)te.used<S&&([a,S]=[O,te.used]);let A=D.get(a);for(let O of A?[A.back,A.front]:[])O&&(O.canvas.width=O.canvas.height=0);D.delete(a)}D.set(E,x={back:X(n,o),front:null,used:0})}return d&&!x.front&&(x.front=X(d,p)),x.used=++G,x},y={most:2},q=(n,o)=>{let d=n.refraction;if(!d||n.blob?.material||W(d.blurMix??1)<1)return 0;let p=Math.max(0,d.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*o;return p>0?W(Math.floor(Math.log2(p*.8)-.5),0,y.most):0},H=new Map,me=w();if(!me.ctx)return null;let de=[],se=new Map,Le=.5,Ee=new Set,ue=.25,be=2,Te=document.createElement("canvas"),he=Te.getContext("2d",{willReadFrequently:!0}),ae=n=>{if(!he)return null;let o=Math.max(1,Math.round(n.width*ue)),d=Math.max(1,Math.round(n.height*ue));return(Te.width<o||Te.height<d)&&(Te.width=Math.max(Te.width,o),Te.height=Math.max(Te.height,d)),he.globalCompositeOperation="copy",he.imageSmoothingQuality="high",he.drawImage(n,0,0,n.width,n.height,0,0,o,d),he.getImageData(0,0,o,d).data},Ae=(n,o)=>{if(n.length!==o.length)return!0;for(let d=0;d<n.length;d++)if(Math.abs(n[d]-o[d])>be)return!0;return!1},pe,ge=()=>{if(pe!==void 0)return pe;pe=null;let n=r(e.FRAGMENT_SHADER,zr),o=e.createProgram(),d=e.createFramebuffer();return!n||!o||!d||(e.attachShader(o,i),e.attachShader(o,n),e.bindAttribLocation(o,f,"a"),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))?null:(e.useProgram(o),e.uniform1i(e.getUniformLocation(o,"uWas"),4),e.uniform1i(e.getUniformLocation(o,"uNext"),5),e.useProgram(l),pe={program:o,at:e.getUniformLocation(o,"uMix"),fbo:d,sure:!1})},ye=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},Xe=(n,o,d,p)=>{let E=ge();if(!E)return ye(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),h(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,E.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!E.sure&&(E.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),pe=null,ye(n);e.viewport(0,0,n.w,n.h),e.useProgram(E.program),e.uniform4f(E.at,n.dx,n.dy,o,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(l),e.viewport(0,0,d,p),e.generateMipmap(e.TEXTURE_2D)},Ze=400,xe=2e3,je=!1,pt=!1,st={back:c(!0),front:c(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,st.front),e.activeTexture(e.TEXTURE0);let wt=120,Yt={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(l,"uBack"),0),e.uniform1i(e.getUniformLocation(l,"uFront"),1),e.uniform1i(e.getUniformLocation(l,"uAround"),2);let Mt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(l,"uFrostPic"),3);let Qt=e.getUniformLocation(l,"uFrostPass"),en=0,Ne={tex:null,fbo:null,w:0,h:0,broken:!1},yn=(n,o)=>{if(Ne.broken)return!1;if(Ne.tex&&Ne.w>=n&&Ne.h>=o)return!0;let d=Math.max(Ne.w,n),p=Math.max(Ne.h,o);return Ne.tex&&e.deleteTexture(Ne.tex),Ne.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ne.tex),u(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,d,p),Ne.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,Ne.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ne.tex,0),Ne.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),Ne.w=d,Ne.h=p,!Ne.broken},qe=new Map,Pt=n=>(qe.has(n)||qe.set(n,e.getUniformLocation(l,n)),qe.get(n)??null),Ke=[],gt=[],St=[],F=(n,o,d,p,E)=>{gt.push(n),St.push(d===void 0?1:p===void 0?2:E===void 0?3:4),Ke.push(o,d??0,p??0,E??0)},It=new Map,bt=()=>{for(let n=0;n<gt.length;n++){let o=n*4,d=Ke[o],p=Ke[o+1],E=Ke[o+2],x=Ke[o+3],a=It.get(gt[n]);if(a&&a[0]===d&&a[1]===p&&a[2]===E&&a[3]===x)continue;a?[a[0],a[1],a[2],a[3]]=[d,p,E,x]:It.set(gt[n],a=[d,p,E,x]);let S=Pt(gt[n]);St[n]===1?e.uniform1f(S,d):St[n]===2?e.uniform2f(S,d,p):St[n]===3?e.uniform3f(S,d,p,E):e.uniform4f(S,d,p,E,x)}},Dt=new WeakMap,Et=new Set,ft=window.matchMedia("(prefers-reduced-motion: reduce)"),tn=!1,Gt=document.createElement("canvas");Gt.width=Gt.height=1;let Ut=Gt.getContext("2d",{willReadFrequently:!0}),Wt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Vt=new Map,sn=n=>{if(!Ut)return[1,1,1,1];let o=Wt.test(n)&&!/currentcolor/i.test(n),d=o?Vt.get(n):void 0;if(d)return[d[0],d[1],d[2],d[3]];let p=document.createElement("span");p.style.color=n,document.body.appendChild(p);let E=getComputedStyle(p).color;p.remove(),Ut.clearRect(0,0,1,1),Ut.fillStyle=E,Ut.fillRect(0,0,1,1);let[x,a,S,A]=Ut.getImageData(0,0,1,1).data;return o&&(Vt.size>400&&Vt.clear(),Vt.set(n,[x/255,a/255,S/255,A/255])),[x/255,a/255,S/255,A/255]},Oe={x:0,y:0,active:!1,moved:!1,mix:0},Fe={x:0,y:0,over:null,id:-1},it=new Map,mt=!1,Re=n=>n.canvas.parentElement,qt=n=>!!n.blob&&Math.abs(Fe.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(Fe.y-(n.sy+n.blob.y))<=n.blob.hy,N=(n,o)=>{if((Math.abs(Fe.x-o.sx)>o.hx||Math.abs(Fe.y-o.sy)>o.hy)&&!qt(o))return!1;if(o.free)return!0;let d=Re(n);return!!d&&Fe.over instanceof Node&&d.contains(Fe.over)&&!d.matches(':disabled, [data-disabled], [aria-disabled="true"]')},K=n=>{let o=Re(n);for(let[d,p]of it){let E=Re(d);if(d!==n&&!p.free&&d.visible&&o&&E&&E!==o&&o.contains(E)&&N(d,p))return!1}return!0},j=(n,o,d)=>{let p=it.get(n);if(!p)return!1;let E=p.press||p.key,x=Bt.on&&E?Bt.press:0;if(d){let a=p.glow.x!==x;return p.glow.x=x,p.glow.v=0,a}return ze(p.glow,x,E?{omega:2*Math.PI/Math.max(Bt.rise,.01),zeta:W(1-Bt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Bt.fade,.01),zeta:1},o)},ie=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",fe=new Map,nt=(n,o=!1)=>{if(o)return{...nt(n),...Ar};if(n<=0)return Bn;if(n>=1)return jn;let d={...Bn};for(let p of Object.keys(d))d[p]=re(Bn[p],jn[p],n);return d},Ge=(n,o,d,p,E,x=!1,a=!1)=>{let S=Re(n);if(!S)return null;let A=fe.get(n);A||fe.set(n,A={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let O=S.getBoundingClientRect();A.glow.x<.08&&(A.spread.x=A.spread.v=0),A.x=o===void 0?0:W(o-(O.left+O.width/2),-O.width/2,O.width/2),A.y=d===void 0?0:W(d-(O.top+O.height/2),-O.height/2,O.height/2),A.choice=!!p,A.halo=x,A.brief=a,A.height=(p??E??S).offsetHeight,A.small=p?0:1-We(2,2.4,(E??S).offsetWidth/Math.max(A.height,1));let te=nt(A.small,A.brief);return A.level=Math.min(Math.max(A.glow.x,0)+(p?te.select:1),te.stack),A.hold=te.hold,M(),A},Ye=(n,o,d)=>{let p=fe.get(n);if(!p)return!1;if(d){let O=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,O}let E=p.by!==-1||p.key||p.hold>0,x=p.hold>0;p.hold=Math.max(0,p.hold-o);let a=nt(p.small,p.brief),S=ze(p.glow,E?p.level:0,{omega:E?a.riseSpeed:a.fadeSpeed,zeta:1},o),A=ze(p.spread,E||p.glow.x>.004?1:0,{omega:a.spreadSpeed,zeta:1},o);return x||S||A&&p.glow.x>.004},Nt=n=>{let o=fe.get(n);if(!o||o.glow.x<=.004)return;let d=nt(o.small,o.brief),p=Math.max(.5,n.grow??1),E=W(o.spread.x),x=o.choice?d.selectReach+d.selectSpread*E:d.reach+d.spread*E;return{x:o.x/p,y:o.y/p,r:o.height*x,amount:Math.max(0,o.glow.x)*d.amount,blob:1,halo:o.halo?{around:"body",amount:d.halo}:void 0}},Se=new Map,Xt=n=>{let o=Se.get(n);return o||Se.set(n,o={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),o},Kt=(n,o)=>{let d=n.getBoundingClientRect();return{x:d.left+d.width/2-o.x.x,y:d.top+d.height/2-o.y.x}},nn=(n,o)=>{o.by=null,n.held=!1},hn=(n,o,d)=>{let p=Se.get(n);if(!p&&n.grow===void 0)return!1;let E=Re(n);if(!E)return!1;let x=p??Xt(n);x.by&&(n.pull!==!0||!rt.on)&&nn(n,x);let a=1,S=1,A=!1;if(d)x.x.x=x.x.v=x.y.x=x.y.v=x.driftX=x.driftY=0;else if(x.by||x.x.x!==0||x.y.x!==0||x.x.v!==0||x.y.v!==0||x.driftX!==0||x.driftY!==0){let $e=Math.max(E.offsetWidth,1),Pe=Math.max(E.offsetHeight,1),ot=Math.max($e,Pe),ct=ot<=rt.smallUntil,ut=0,et=0,Me=x.by;if(Me){let at=Kt(E,x),fn=ct?Me.nowX-Me.x-(at.x-Me.cx):Me.nowX-W(Me.nowX,at.x-$e/2,at.x+$e/2),mn=ct?Me.nowY-Me.y-(at.y-Me.cy):Me.nowY-W(Me.nowY,at.y-Pe/2,at.y+Pe/2),Hn=ct?rt.smallReach+rt.smallReachPerPx*ot:Math.min(rt.reachMax,rt.reach+rt.reachPerPx*ot);ut=pa(fn,Hn,rt.resistance),et=pa(mn,Hn,rt.resistance),o>0&&(x.driftX+=((at.x-Me.lastX)/o-x.driftX)*Math.min(1,o*rt.driftIn),x.driftY+=((at.y-Me.lastY)/o-x.driftY)*Math.min(1,o*rt.driftIn)),Me.lastX=at.x,Me.lastY=at.y}else x.driftX=Math.abs(x.driftX)<1?0:x.driftX*Math.exp(-o*rt.driftOut),x.driftY=Math.abs(x.driftY)<1?0:x.driftY*Math.exp(-o*rt.driftOut);let Rt=Me?{omega:2*Math.PI/(rt.follow+rt.followPerPx*Me.size),zeta:1}:{omega:2*Math.PI/rt.release,zeta:1-rt.releaseBounce},Zt=ze(x.x,ut,Rt,o),Sn=ze(x.y,et,Rt,o),En=ct?rt.smallStretchMax:rt.stretchMax,Lt=(at,fn,mn)=>Math.min(En,rt.stretch*Math.abs(at.x)/fn+rt.stretchPerSpeed*Math.abs(at.v)+rt.stretchPerDrift*Math.abs(mn)),$t=Lt(x.x,$e,x.driftX),Ln=Lt(x.y,Pe,x.driftY);a=(1+$t)/Math.sqrt(1+Ln),S=(1+Ln)/Math.sqrt(1+$t),A=!!Me||Zt||Sn||x.driftX!==0||x.driftY!==0}let O=Math.abs(x.x.x)>.01||Math.abs(x.y.x)>.01,te=`${x.x.x.toFixed(3)}px`,J=`${x.y.x.toFixed(3)}px`,v=O?x.own?`calc(${x.own[0]} + ${te}) calc(${x.own[1]??"0px"} + ${J})`:`${te} ${J}`:"",Y=n.grow??1,ne=Math.abs(a-1)<1e-4&&Math.abs(S-1)<1e-4,U=ne?Y===1?"":Y.toFixed(4):`${(Y*a).toFixed(5)} ${(Y*S).toFixed(5)}`;(v!==x.moved||U!==x.scaled)&&(A=!0),v!==x.moved&&(E.style.translate=x.moved=v),U!==x.scaled&&(E.style.scale=x.scaled=U);let ke=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return ke.x=O?x.x.x:0,ke.y=O?x.y.x:0,ke.sx=ne?1:a,ke.sy=ne?1:S,A},Ht=n=>{let o=Oe.x-n.screenX,d=Oe.y-n.screenY,p=Math.hypot(o,d),E=n.cursorLight?Oe.mix:0;return{aim:E>0&&p>.5?Math.round(Math.atan2(d,o)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:E}},on=(n,o)=>{let d=Bt.on&&o.pointerLight!==!1?W(n.glow.x):0;if(d<=0)return null;let p=.2126*o.surface[0]+.7152*o.surface[1]+.0722*o.surface[2],E=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(o.hx,o.hy),x=W(Bt.size*2*E,Bt.sizeMin,Math.max(Bt.sizeMin,Bt.sizeMax));return[n.x,n.y,x,d*W(re(Bt.strengthDark,Bt.strength,We(.25,.6,p)))]},Ct=4,jt=Array.from({length:Ct},(n,o)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(d=>`${d}[${o}]`)),ln=Array.from({length:Ct},(n,o)=>`uNearPair[${o}]`),Mn=jt[0].length*4+2,Rn=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*W((1-n.refraction.frost)/.4):0,Jn=n=>{let o=n.reflection?W(n.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0;return{deep:Math.max(.01,Ce.depth)*Math.max(1,Math.min(n.hx,n.hy,o||1/0)),reach:Rn(n)>0&&n.reflection?o:0,soft:Math.max(0,Ce.soft)*o}},Ot=new Map,Dn=new Set,Gn=!1,zn=(n,o)=>{let d=Re(n);if(!d||!o||o.width<2||o.height<2)return null;let p=o.scale&&o.scale>0?o.scale:1,E=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)),x=o.refraction?(o.band??0)*o.unit:0;return{v:n,m:o,host:d,g:p,sx:o.screenX,sy:o.screenY,x:o.screenX+o.bodyX*p,y:o.screenY,hx:Math.max(o.hx,.5*o.unit)*p,hy:Math.max(o.hy,.5*o.unit)*p,r:E*p,fr:Math.min(Math.max(E,x),Math.max(0,Math.min(o.hx,o.hy)-.5))*p,rest:Dr*o.unit*p,du:o.unit*p}},uo=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,Po=(n,o,d,p,E)=>{let x=1/n.du,a=o.m,S=a.refraction,A=a.border?Math.max(0,a.borderWidth??1):0,O=a.border??a.color;E.push((o.x-n.sx)*x,(o.y-n.sy)*x,o.hx*x,o.hy*x),E.push(o.r*x,o.fr*x,Math.max(d*x,.001),Math.max(a.bevel,2)*o.du*x),E.push(a.color[0],a.color[1],a.color[2],S?W(S.frost):0),E.push(O[0],O[1],O[2],A>0?W(a.borderAlpha??1):0),E.push((S?.refract??0)*o.du*x,S?1:0,A*o.g*x,Ht(a).aim),E.push(a.shadow*a.strength,a.shadowSoftness*o.du*x,a.shadowOffset*o.du*x,o.du*x);let te=Jn(a),J=Rn(n.m);E.push(te.deep*o.g*x,te.reach*o.g*x,te.soft*o.g*x,J>0?Rn(a)/J:0);let v=a.glow??Nt(o.v);v?E.push((o.sx+v.x*o.g-n.sx)*x,(o.sy+v.y*o.g-n.sy)*x,v.r*o.g*x,Math.max(0,v.amount)):E.push(0,0,1,0);let Y=it.get(o.v),ne=Y?on(Y,a):null;ne?E.push((o.sx+ne[0]*o.g-n.sx)*x,(o.sy+ne[1]*o.g-n.sy)*x,ne[2]*o.g*x,ne[3]):E.push(0,0,1,0);let[U,ke]=[uo(n.host),uo(o.host)];E.push((U!==ke?ke>U:n.host.compareDocumentPosition(o.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},b=n=>{let o=[],d=new Set;for(let a of Et){if(a.button!==!0||!a.visible)continue;d.add(a);let S=n.get(a);S===void 0&&n.set(a,S=a.lens(!1));let A=zn(a,S);A&&o.push(A)}Dn=d;let p=new Set,E=new Set,x=new Set;for(let a of o){let S=[];for(let v of o){if(v===a||a.host.contains(v.host)||v.host.contains(a.host))continue;let Y=Fr(Math.min(a.rest,v.rest));if(Y<=0)continue;let ne=Math.max(Math.abs(v.x-a.x)-a.hx-v.hx,Math.abs(v.y-a.y)-a.hy-v.hy),U=Y*(1-We(.5,1,ne/Y));U>.05&&S.push({b:v,gap:ne,k:U,join:(1-We(Y/4,Y/2,ne))*W(un.light)})}S.sort((v,Y)=>v.gap-Y.gap);let A=[],O=[];for(let{b:v,k:Y,join:ne}of S.slice(0,Ct))Po(a,v,Y,ne,A),O.push(v.host);let te=Ot.get(a.v);((te?.length??0)!==A.length||A.some((v,Y)=>v!==te[Y]))&&p.add(a.v),A.length?(Ot.set(a.v,A),x.add(a.v)):Ot.delete(a.v);let J=a.v.near??[];(J.length!==O.length||O.some(v=>!J.includes(v)))&&(a.v.near=O.length?O:void 0,E.add(a.v))}for(let a of[...Ot.keys()])x.has(a)||(Ot.delete(a),p.add(a));return{changed:p,regrouped:E}},T={grain:32,most:.85},C=(n,o,d,p,E,x)=>{let a=o.refraction;if(!a?.part||x||(a.blur??0)>0||(a.radial??0)>0||a.bezel&&a.bezel.depth>0||a.magnify<=-1||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length||n.button===!0&&un.on&&Ot.get(n)?.length)return null;let S=o.unit,A=a.magnify>=0?1:1/(1+a.magnify),O=Math.max(o.hx,S/2)+2,te=Math.max(o.hy,S/2)+2,J=Math.abs(a.refract)*(1+.35*Math.abs(a.dispersion))*S,v=Math.max(a.blurCenter,a.blurEdge)+Math.log2(Math.max(S*d/2.27,.001)),Y=2**(Math.ceil(Math.max(v,0))+2)+4,ne=(ot,ct,ut)=>{let et=Math.max(0,Math.floor(W(ot*d,0,ut)-Y)),Me=Math.min(ut,Math.ceil(W(ct*d,0,ut)+Y)),Rt=Math.min(ut,Math.ceil((Me-et)/T.grain)*T.grain);return[Math.max(0,Math.min(et,ut-Rt)),Rt]},[U,ke]=ne(o.cx+Math.min(0,A*(o.bodyX-O))-J,o.cx+Math.max(0,A*(o.bodyX+O))+J,p),[$e,Pe]=ne(o.cy-A*te-J,o.cy+A*te+J,E);return ke*Pe<T.most*p*E?{x:U,y:$e,w:ke,h:Pe}:null},P=(n,o)=>!n||!!o&&n.x<=o.x&&n.y<=o.y&&n.x+n.w>=o.x+o.w&&n.y+n.h>=o.y+o.h,V={pad:3,most:.85},ce=(n,o,d,p,E,x)=>{if(E||x||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let a=n.unit,S=Math.max(n.hx/a,.5),A=Math.max(n.hy/a,.5),O=S,te=A,J=A;if(n.shadow*n.strength>0){let ot=n.shadowSoftness,ct=n.shadowOffset;if(!(ot>0)||!Number.isFinite(ct))return null;O=S+1.5*ot,te=A+Math.max(0,ot-ct,1.5*ot-1.6*ct),J=A+Math.max(0,ot+ct,1.5*ot+1.6*ct)}let v=a*o,Y=(n.cx+n.bodyX)/a,ne=n.cy/a,U=Math.max(0,Math.floor((Y-O)*v)-V.pad),ke=Math.min(d,Math.ceil((Y+O)*v)+V.pad),$e=Math.max(0,Math.floor((ne-te)*v)-V.pad),Pe=Math.min(p,Math.ceil((ne+J)*v)+V.pad);return ke>U&&Pe>$e&&(ke-U)*(Pe-$e)<V.most*d*p?{x:U,y:$e,w:ke-U,h:Pe-$e}:null},I=(n,o,d,p,E=!1,x=!1)=>{let a=p!==void 0?p:n.lens(o),S=Dt.get(n);if(S||Dt.set(n,S={sent:[],box:""}),!a||a.width<2||a.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),S.sent.length=0;return}let A=`${a.left}|${a.top}|${a.width}|${a.height}`;if(A!==S.box){S.box=A;let B=n.canvas.style;B.left=`${a.left}px`,B.top=`${a.top}px`,B.width=`${a.width}px`,B.height=`${a.height}px`}let O=Math.min(window.devicePixelRatio||1,3),te=Math.max(2,Math.round(a.width*O)),J=Math.max(2,Math.round(a.height*O));(n.canvas.width!==te||n.canvas.height!==J)&&(n.canvas.width=te,n.canvas.height=J,S.sent.length=0);let v=a.unit,Y=a.refraction,ne=!0,U,ke,$e=!!Y&&Y.paint.length>1,Pe=q(a,O),ot=Y?.part?C(n,a,O,te,J,Pe):null;if(Y){U=H.get(n),U||H.set(n,U={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let B=performance.now(),At=U.w===te&&U.h===J&&U.skip===Pe,kt=P(U.held,ot);Oe.active&&Math.abs(Oe.x-a.screenX)<=a.width/2+Yt.reach&&Math.abs(Oe.y-a.screenY)<=a.height/2+Yt.reach&&(U.near=B);let _t=x&&B-U.near>Yt.after;if(ne=!d&&At&&kt&&(E||_t||B-U.at<wt),!ne){let an=Pe?Math.max(2,Math.ceil(te/2**Pe)):te,rn=Pe?Math.max(2,Math.ceil(J/2**Pe)):J,dt=k(an,rn,$e?te:0,$e?J:0);dt.back.ctx.setTransform(1,0,0,1,0,0),dt.back.ctx.clearRect(0,0,an,rn),Pe?dt.back.ctx.setTransform(an/a.width,0,0,rn/a.height,0,0):dt.back.ctx.setTransform(O,0,0,O,0,0),$e&&dt.front&&(dt.front.ctx.setTransform(1,0,0,1,0,0),dt.front.ctx.clearRect(0,0,te,J),dt.front.ctx.setTransform(O,0,0,O,0,0)),ne=Y.paint(dt.back.ctx,(dt.front??R).ctx)===!1&&At&&kt,ne||(ke=dt,U.w=te,U.h=J,U.skip=Pe,U.at=B)}}Ke.length=gt.length=St.length=0;let ct=Y?W((1-Y.frost)/.4):0,ut=a.strength*Math.max(0,a.tune?.mirror??1)*ct,et=ut>.001?a.reflection:void 0;if(o&&a.reflection&&!et){let B=se.get(n);B&&(B.due=!0)}let Me,Rt=!1,Zt,Sn=-1;if(et){let B=se.get(n);B||(Ce.fade>0&&ge(),se.set(n,B={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Zt=B;let At=B,kt=W(et.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)),_t=Math.max(2,Math.ceil((a.width+2*kt)*Le)),an=Math.max(2,Math.ceil((a.height+2*kt)*Le)),rn=performance.now();if((o||et.live&&d||B.w!==_t||B.h!==an||B.reach!==kt)&&(B.due=!0),!(B.due&&B.w&&n.around==="moving"&&!et.live)){if(B.due&&B.w&&je&&!et.live&&rn-B.at<xe)B.busy=!0;else if(B.due&&B.w&&rn-B.at<Ze)B.timer||(B.timer=window.setTimeout(()=>{At.timer=0,se.get(n)===At&&(n.repaint=!0,M())},Ze-(rn-B.at)));else if(B.due){B.due=!1,(me.canvas.width!==_t||me.canvas.height!==an)&&(me.canvas.width=_t,me.canvas.height=an);let dt=me.ctx;dt.setTransform(1,0,0,1,0,0),dt.clearRect(0,0,_t,an),dt.setTransform(Le,0,0,Le,kt*Le,kt*Le),et.paint(dt,kt),Me=B,B.since&&rn-B.since>=B.over&&ye(B);let Uo=Math.max(0,et.live?Math.min(Ce.fade,Ze):Ce.fade),Wo=B.pic.tex!==null&&B.w===_t&&B.h===an&&B.reach===kt,po=Uo>0?ae(me.canvas):null;Wo&&po&&B.glance&&Ae(po,B.glance)&&ge()?(Rt=!0,B.since=rn,B.over=Uo,B.even=!!et.live,B.dx=(a.left-B.left)*Le/_t,B.dy=-(a.top-B.top)*Le/an):Wo||(B.since=0),B.glance=po,B.w=_t,B.h=an,B.at=rn,B.left=a.left,B.top=a.top,B.reach=kt,de.push(B),ne=!1}}if(B.since){ne=!1;let dt=(rn-B.since)/B.over;Sn=dt>=1?1:B.even?dt:.5-.5*Math.cos(Math.PI*dt),dt<1&&Ee.add(n)}F("uAroundBox",(B.left-a.left-B.reach)/v,(B.top-a.top-B.reach)/v,B.w/Le/v,B.h/Le/v),F("uAroundScale",Le*v),F("uReach",kt/v)}else F("uAroundBox",0,0,1,1),F("uAroundScale",1),F("uReach",0);F("uTextured",Y?1:0),F("uRefract",Y?.refract??0),F("uMag",Y?.magnify??0),F("uDisp",Y?.dispersion??0),F("uBlurCenter",Y?.blurCenter??0),F("uBlurEdge",Y?.blurEdge??0),F("uBlurShift",Math.log2(Math.max(v*O/2.27,.001))),F("uFrost",Y?.frost??0),F("uBackSkip",Pe),F("uFrostBlur",Math.max(0,Y?.blur??0)/v),F("uFrostMix",W(Y?.blurMix??1));let En=Math.max(0,Y?.radial??0);F("uRadial",En*window.innerWidth/v,En*window.innerHeight/v);let Lt=Y?.bezel&&Y.bezel.depth>0?Y.bezel:void 0;F("uBezel",Lt?Lt.depth/v:0,Lt?Lt.bend/v:0,Lt?W(Lt.zoom??1,.25,8):1,Lt?Math.max(0,Lt.split??0):0),F("uBezelShine",Lt?W(Lt.shine??0):0),F("uCssPx",1/v),F("uSize",te,J),F("uRoom",Math.max(0,a.room?.x??0)*O,Math.max(0,a.room?.top??0)*O),F("uUnit",v*O),F("uDevicePx",1/(v*O)),F("uCenter",a.cx/v,a.cy/v),F("uHalf",Math.max(a.hx/v,.5),Math.max(a.hy/v,.5));let $t=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)/v);F("uRadius",$t);let Ln=Y?Lt?Lt.depth/v:a.band??0:0;F("uBand",Ln);let at=B=>Math.min(Math.max(B,Ln),Math.max(0,(Math.min(a.hx,a.hy)-.5)/v));F("uFieldRadius",at($t));let[fn,mn,Hn,Do]=a.corners?a.corners.map(B=>Math.max(0,Math.min(B,a.hx-.5,a.hy-.5)/v)):[$t,$t,$t,$t];F("uCorners",fn,mn,Hn,Do),F("uFieldCorners",at(fn),at(mn),at(Hn),at(Do)),F("uBodyX",a.bodyX/v),F("uDrop",(a.droplet?.x??0)/v,(a.droplet?.r??0)/v,(a.droplet?.k??0)/v);let Nn=a.droplets,Go=Nn?Math.min(ga.length,Nn.length):0;F("uDropCount",Go);for(let B=0;B<Go;B++)F(ga[B],Nn[B].x/v,Nn[B].y/v,Nn[B].r/v,Nn[B].k/v);let yt=a.blob;F("uBlob",(yt?.x??0)/v,(yt?.y??0)/v,(yt?.hx??0)/v,(yt?.hy??0)/v),F("uBlobShape",(yt?.r??0)/v,(yt?.k??0)/v),F("uBlobNeck",(yt?.neck?.x??0)/v,(yt?.neck?.w??0)/v),F("uBlobFade",yt?.fade?.amount??0,yt?.fade?.reach??.5);let cn=yt?.material;F("uBlobMat",W(cn?.frost??0),Math.max(0,cn?.blur??0)/v,Math.max(.05,cn?.bendCurve??1.6),.35*Math.max(.05,cn?.bendDepth??1)),F("uBlobLine",Math.max(0,cn?.borderWidth??0)/v,W(cn?.borderAlpha??0),cn?1:0,W(cn?.borderShade??1));let ho=cn?.color??a.color;F("uBlobLook",ho[0],ho[1],ho[2],Math.max(0,cn?.saturation??a.tune?.saturation??1)),F("uBevel",Math.max(a.bevel,2));let Jt=a.tune??{};F("uRim",.55*a.strength*(Jt.rim??1)),F("uCaustic",.08*a.strength*(Jt.caustic??1)),F("uInner",.1*a.strength*(Jt.inner??1)),F("uTopRefl",.3*a.strength*(Jt.reflection??1)),F("uTopBase",.02*a.strength*(Jt.reflection??1)),F("uRimWidth",Math.max(.05,Jt.rimWidth??1)),F("uFresnel",.02*(Jt.fresnel??1));let zo=a.reflection?W(a.reflection.height*Ce.reach,Ce.reachMin,Math.max(Ce.reachMin,Ce.reachMax)):0,Xa=Math.max(.01,Ce.depth)*Math.max(1,Math.min(a.hx,a.hy,zo||1/0))/v;F("uMirror",W(Ce.line)*ut,Ce.band*ut,Xa,W(Ce.dim)),F("uSoft",Math.max(0,Ce.soft)*zo/v);let fo=Math.max(Ce.near+Ce.mid+Ce.far,.001);F("uSeen",Ce.near/fo,Ce.mid/fo,Ce.far/fo,Math.max(0,Ce.gain)),F("uBounce",Math.max(0,Ce.bounce),W(Ce.tint)*ct),F("uFall",Math.max(.05,Ce.fall)),F("uUnder",Math.max(0,Ce.under),Math.max(Ce.under+.001,Ce.underFull)),F("uBendCurve",Math.max(.05,Jt.bendCurve??1.6)),F("uEdgeBand",.35*Math.max(.05,Jt.bendDepth??1)),F("uSaturation",Math.max(0,Jt.saturation??1)),F("uFrostEdge",Math.max(.05,Jt.frostEdge??1)),F("uShadow",a.shadow*a.strength),F("uShadowSoft",a.shadowSoftness),F("uShadowOffset",a.shadowOffset),F("uShadowFlush",a.shadowFlush?1:0),F("uSurface",...a.surface),F("uColor",...a.color),F("uEdgeClear",a.edgeClear),F("uBorder",...a.border??a.color);let mo=a.outline&&a.outline.alpha>0?Math.max(0,a.outline.width):0;F("uBorderWidth",a.border?(Math.max(0,a.borderWidth??1)+mo)/v:0),F("uOutline",...a.outline?.color??a.color,mo?W(a.outline.alpha):0),F("uOutlineWidth",mo/v),F("uBorderAlpha",W(a.borderAlpha??1));let{aim:No,mix:Ha}=Ht(a);F("uLightDir",Math.cos(No),Math.sin(No)),F("uLightMix",Ha);let pn=a.glow??Nt(n);F("uGlow",(pn?.x??0)/v,(pn?.y??0)/v,(pn?.r??0)/v,Math.max(0,pn?.amount??0)),F("uGlowHalo",pn?.halo?pn.halo.around==="blob"&&yt?2:1:0,W(pn?.halo?.amount??0)),F("uGlowBlob",W(pn?.blob??1));let tt=it.get(n),kn=a.lightOf&&a.lightOf!==n?it.get(a.lightOf):void 0;if(kn)tt={...kn,x:kn.x+kn.sx-kn.bodyX-a.screenX,y:kn.y+kn.sy-a.screenY};else if(Bt.on&&a.pointerLight!==!1){if(!tt){let At=Re(n);tt={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!At&&getComputedStyle(At).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},it.set(n,tt)}tt.sx=a.screenX+a.bodyX,tt.sy=a.screenY,tt.hx=a.hx,tt.hy=a.hy,tt.bodyX=a.bodyX,tt.blob=yt?{x:yt.x,y:yt.y,hx:yt.hx,hy:yt.hy}:null;let B=tt.press||Fe.id!==-1&&N(n,tt)&&K(n);B!==tt.press&&(mt=!0,B&&(tt.x=Fe.x-a.screenX,tt.y=Fe.y-a.screenY,tt.onBlob=qt(tt)&&(Math.abs(Fe.x-tt.sx)>tt.hx||Math.abs(Fe.y-tt.sy)>tt.hy))),tt.press=B}let $n=tt?on(tt,a):null;$n?F("uLight",$n[0]/v,$n[1]/v,$n[2]/v,$n[3]):F("uLight",0,0,1,0);let Tn=n.button===!0&&un.on?Ot.get(n):void 0,Qn=Tn?Math.min(Ct,Tn.length/Mn):0;F("uNearCount",Qn),Qn&&F("uNearFade",Math.max(.01,un.lightFade));for(let B=0;B<Qn;B++){let At=jt[B];for(let kt=0;kt<At.length;kt++){let _t=B*Mn+kt*4;F(At[kt],Tn[_t],Tn[_t+1],Tn[_t+2],Tn[_t+3])}F(ln[B],Tn[B*Mn+Mn-2],Tn[B*Mn+Mn-1])}if(ne&&S.sent.length===Ke.length&&Ke.every((B,At)=>B===S.sent[At]))return;S.sent=Ke.slice(),(t.width<te||t.height<J)&&(t.width=Math.max(t.width,te),t.height=Math.max(t.height,J)),e.viewport(0,0,te,J),e.activeTexture(e.TEXTURE0),U&&ke?U.held=g(U.back,ke.back.canvas,!0,ot):e.bindTexture(e.TEXTURE_2D,U?.back.tex??st.back),e.activeTexture(e.TEXTURE1),U&&ke?.front&&$e?g(U.front,ke.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,$e&&U?.front.tex||st.front),Me&&Rt?([Me.pic,Me.was]=[Me.was,Me.pic],e.activeTexture(e.TEXTURE5),g(Me.next,me.canvas,!0)):Me&&(e.activeTexture(Me.since?e.TEXTURE5:e.TEXTURE2),g(Me.since?Me.next:Me.pic,me.canvas,!0)),Zt?.since&&(Sn>=1?ye(Zt):Xe(Zt,Sn,te,J)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Zt?.pic.tex||st.back),bt();let Oo=Y&&!yt?.material?Math.max(0,Y.blur??0)*Math.min(1,Math.max(.05,Jt.frostEdge??1))*O:0,gn=Oo>=Mt.sigma&&4*a.hx*a.hy*O*O>=Mt.area?Math.min(Mt.most,Math.floor(Oo/Mt.texel)):0,_o=gn>=2?Math.ceil(te/gn)+1:0,Io=gn>=2?Math.ceil(J/gn)+1:0;if(gn>=2&&yn(_o,Io)){let B=1/(gn*Ne.w),At=1/(gn*Ne.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,st.front),e.bindFramebuffer(e.FRAMEBUFFER,Ne.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,_o,Io),e.uniform4f(Qt,1,gn,B,At),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,te,J),e.bindTexture(e.TEXTURE_2D,Ne.tex),e.uniform4f(Qt,2,gn,B,At),en=2}else en&&(e.uniform4f(Qt,0,1,0,0),en=0);let zt=ce(a,O,te,J,Qn,!!pn?.halo);zt&&(e.enable(e.SCISSOR_TEST),e.scissor(zt.x,J-zt.y-zt.h,zt.w,zt.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,te,J),zt?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,zt.x,t.height-J+zt.y,zt.w,zt.h,zt.x,zt.y,zt.w,zt.h)):n.ctx.drawImage(t,0,t.height-J,te,J,0,0,te,J),n.drawn?.()},we=new Set,Je=n=>{let o=!1;for(let d of[...we])d(n)?o=!0:we.delete(d);return o},ve=!1,Ue=0,ee=n=>{let o=Ue?Math.min((n-Ue)/1e3,.03333333333333333):.016666666666666666;Ue=n,ve=Je(o),ve?requestAnimationFrame(ee):Ue=0},_e=()=>{ve||!we.size||(ve=!0,requestAnimationFrame(ee))},Qe=0,xt=0,Ie=n=>{if(Qe=0,tn)return;let o=xt?Math.min((n-xt)/1e3,1/30):1/60;xt=n;let d=ft.matches,p=Oe.active&&!d?1:0,E=Oe.mix;Oe.mix+=(p-Oe.mix)*Math.min(1,o*6),Math.abs(Oe.mix-p)<.002&&(Oe.mix=p);let x=Oe.moved||Oe.mix!==E;Oe.moved=!1;let a=Oe.mix!==p;je=pt||a,Je(o)&&(a=je=!0);let S=un.on;if(!S&&Ot.size){for(let v of Ot.keys())v.near=void 0,v.dirty=!0;Ot.clear()}let A=[],O=!1,te=!1,J=Gn;Gn=!1;for(let v of Et){let Y=v.step(o,d),ne=hn(v,o,d),U=Y||ne,ke=j(v,o,d),$e=Ye(v,o,d),Pe=ke||$e;(U||Pe)&&(a=je=!0);let ot=S&&v.button===!0;ot&&v.visible!==Dn.has(v)&&(J=!0);let ct=Ee.delete(v);if(!v.visible)continue;let ut=v.repaint===!0;if(v.around==="changed"){let et=se.get(v);et&&O?te=!0:(v.around=void 0,et&&(O=ct=et.due=!0))}if(U||Pe||v.dirty||ut||x||ct){let et=!(U||Pe||v.dirty||ut||x),Me=v.dirty;v.dirty=!1,v.repaint=!1;let Rt=!(U||Pe||Me||ut);ot?A.push({v,refresh:Me,repaint:U||Me||ut,kept:et,lightOnly:Rt}):I(v,Me,U||Me||ut,void 0,et,Rt)}}if(S&&(A.length||J)){let v=new Map;for(let U of A)v.set(U.v,U.v.lens(U.refresh));let{changed:Y,regrouped:ne}=b(v);for(let U of A)I(U.v,U.refresh,U.repaint||ne.has(U.v),v.get(U.v),U.kept,U.lightOnly&&!Y.has(U.v)&&!ne.has(U.v));for(let U of Y)U.visible&&!A.some(ke=>ke.v===U)&&I(U,!1,ne.has(U),v.get(U))}if(mt&&(a=!0),mt=!1,a)for(let v of de)v.busy=!0;if(de.length=0,pt=a,a)M();else{Qe||(xt=0);let v=!1;for(let[Y,ne]of se)ne.busy&&(ne.busy=!1,ne.due=!0,ne.at=0,Y.repaint=!0,v=!0);v&&M()}(Ee.size||te)&&M()},M=()=>{!Qe&&!tn&&(Qe=requestAnimationFrame(Ie))},Q=()=>{for(let n of Et)n.dirty=!0;M()},oe=120,Be={at:0,timer:0,boxes:new Set,beside:new Set},He=()=>{let n=oe-(performance.now()-Be.at);if(n>1){Be.timer=window.setTimeout(He,n);return}Be.timer=0,Be.boxes.clear();let o=!1;for(let d of Be.beside)Et.has(d)&&(d.around="changed",o=!0);Be.beside.clear(),o&&M()};window.addEventListener("scroll",n=>{let o=n.target instanceof Element?n.target:null;if(!(!o||!se.size)){if(!Be.boxes.has(o)){Be.boxes.add(o);let d;for(let[p,E]of se){if(!p.visible||!E.w||Be.beside.has(p)||o.contains(p.canvas))continue;d??=o.getBoundingClientRect();let x=p.canvas.getBoundingClientRect();d.right>x.left-E.reach&&d.left<x.right+E.reach&&d.bottom>x.top-E.reach&&d.top<x.bottom+E.reach&&(Be.beside.add(p),p.around="moving")}}Be.at=n.timeStamp,Be.timer||(Be.timer=window.setTimeout(He,oe))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(Oe.x=n.clientX,Oe.y=n.clientY,Oe.active=!0,Oe.moved=!0,M())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Oe.active=!1,Oe.moved=!0,M()}),window.addEventListener("pointerdown",n=>{if(!rt.on||n.button!==0||ft.matches||!(n.target instanceof Node)||Pn.has(n))return;let o=null,d=null;for(let x of Et){let a=Re(x);if(!(x.pull!==!0||!a||!a.contains(n.target)||a.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Se.get(x)?.by)return;(!d||d.contains(a))&&(o=x,d=a)}}if(!o||!d)return;let p=Xt(o);if(!p.moved){let x=getComputedStyle(d).translate;p.own=!x||x==="none"?null:x.split(" ")}let E=Kt(d,p);p.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:E.x,cy:E.y,lastX:E.x,lastY:E.y,size:Math.max(d.offsetWidth,d.offsetHeight)},p.driftX=p.driftY=0,o.held=!0,M()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let o of Se.values())o.by?.id===n.pointerId&&(o.by.nowX=n.clientX,o.by.nowY=n.clientY,M())},{passive:!0,capture:!0});let z=n=>{for(let[o,d]of Se)d.by?.id===n.pointerId&&(nn(o,d),M())};window.addEventListener("pointerup",z,{passive:!0,capture:!0}),window.addEventListener("pointercancel",z,{passive:!0,capture:!0});let Z=()=>{Oe.moved=!0,M()};window.addEventListener("pointermove",n=>{!Bt.on||n.pointerId!==Fe.id||(Fe.x=n.clientX,Fe.y=n.clientY,Fe.over=n.target,Z())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!Bt.on||n.button!==0||Pn.has(n)||(Fe.x=n.clientX,Fe.y=n.clientY,Fe.over=n.target,Fe.id=n.pointerId,Z())},{passive:!0,capture:!0});let _=n=>{if(n.pointerId===Fe.id){Fe.id=-1;for(let o of it.values())o.press=!1;Z()}};window.addEventListener("pointerup",_,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||Pn.has(n)||!(n.target instanceof Node))return;let o=n.target instanceof Element?n.target.closest(ie):null,d=o&&!o.matches('[data-disabled], [aria-disabled="true"]')?o:null,p=null,E=null;for(let a of Et){let S=Re(a);!S||S.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(a.button===!0?!(a.pressArea??S).contains(n.target):!d||a.choices===!1||!a.visible||!S.contains(d))||(!E||E.contains(S))&&(p=a,E=S)}let x=p&&Ge(p,n.clientX,n.clientY,p.button===!0?void 0:d??void 0);x&&(x.by=n.pointerId)},{passive:!0,capture:!0});let lt=n=>{for(let o of fe.values())o.by===n.pointerId&&(o.by=-1,M())};window.addEventListener("pointerup",lt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",lt,{passive:!0,capture:!0});let vt=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&n.repeat)return;if(!o){for(let S of fe.values())S.key=!1;return M()}let d=document.activeElement;if(!d)return;let p=d.closest(ie),E=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,x=null,a=null;for(let S of Et){let A=Re(S);if(!(!A||A.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(S.button===!0){if(!d.contains(S.canvas))continue;let O=Ge(S);O&&(O.key=!0)}else E&&S.choices!==!1&&S.visible&&A.contains(E)&&(!a||a.contains(A))&&(x=S,a=A)}if(x&&E){let S=E.getBoundingClientRect(),A=Ge(x,S.left+S.width/2,S.top+S.height/2,E);A&&(A.key=!0)}M()};window.addEventListener("keydown",vt,!0),window.addEventListener("keyup",vt,!0),window.addEventListener("focusout",()=>{for(let n of fe.values())n.key=!1;M()},!0);let Tt=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&(!Bt.on||n.repeat))return;let d=document.activeElement;for(let[p,E]of it){let x=o&&!E.free&&!!d&&d.contains(p.canvas);x&&!E.key&&!E.press&&(E.x=E.bodyX,E.y=0),E.key=x}M()};return window.addEventListener("keydown",Tt,!0),window.addEventListener("keyup",Tt,!0),window.addEventListener("focusout",()=>{for(let n of it.values())n.key=!1;M()},!0),new MutationObserver(Q).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Q).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Q),window.addEventListener("resize",Q,{passive:!0}),t.addEventListener("webglcontextlost",()=>{tn=!0;for(let n of Et)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,o]of Se){let d=Re(n);n.held=!1,d&&o.moved&&(d.style.translate=""),d&&o.scaled&&(d.style.scale="")}Se.clear(),_e(),Wn=void 0}),{add:n=>{Et.add(n),Gn=!0,M()},remove:n=>{Et.delete(n),it.delete(n),fe.delete(n),n.button===!0&&(Gn=!0,M()),Ot.delete(n),Dn.delete(n),n.near=void 0;let o=Se.get(n);if(o){Se.delete(n),n.held=!1;let E=Re(n);E&&o.moved&&(E.style.translate=""),E&&o.scaled&&(E.style.scale="")}let d=se.get(n);d&&(se.delete(n),Ee.delete(n),clearTimeout(d.timer),e.deleteTexture(d.pic.tex),e.deleteTexture(d.was.tex),e.deleteTexture(d.next.tex));let p=H.get(n);p&&(H.delete(n),e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex))},wake:M,light:(n,o)=>{n.button===!0||o?.press?Ge(n,void 0,void 0,void 0,o?.on,o?.press===!0&&n.button!==!0,o?.brief):Ge(n,void 0,void 0,o?.on??Re(n)??void 0,void 0,!1,o?.brief)},lit:n=>(fe.get(n)?.glow.x??0)>.004||(it.get(n)?.glow.x??0)>.004,drive:n=>(we.add(n),tn?_e():M(),()=>{we.delete(n)}),resolveColor:sn}}var Wn;function Zn(){return typeof window>"u"?null:(Wn===void 0&&Lo()==="ready"&&(Wn=_r()),Wn??null)}var ko=80,io=ko*1.35/120,Ir=.12,Ur=.35,Wr=100,Xr=80;function Ea(e,t,r){let i=getComputedStyle(e).borderTopLeftRadius;return i.endsWith("%")?Math.min(t,r)*parseFloat(i)/100:parseFloat(i)||0}var Ta=new WeakMap;function Ra(e,t,r,i,s,l,f,w){let u=Ta.get(t);u||Ta.set(t,u=new Map);let c=u.get(r);if(!c){let m=t.cloneNode(!0);m.removeAttribute("class"),m.setAttribute("xmlns","http://www.w3.org/2000/svg");let h=getComputedStyle(t);m.setAttribute("width",String((parseFloat(h.width)||l)*4)),m.setAttribute("height",String((parseFloat(h.height)||f)*4));let g=[t,...t.querySelectorAll("*")],L=[m,...m.querySelectorAll("*")];g.forEach((R,$)=>{let D=getComputedStyle(R);for(let G of["fill","stroke"])L[$].style[G]=D[G]===D.color?"currentColor":D[G];for(let G of["fill-opacity","fill-rule","stroke-width","stroke-linecap","stroke-linejoin","stroke-dasharray","opacity"])L[$].style.setProperty(G,D.getPropertyValue(G))}),m.style.color=r,c=new Image,c.onload=w,c.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(m))}`,u.set(r,c)}c.complete&&c.naturalWidth&&e.drawImage(c,i,s,l,f)}var La=e=>!!e&&e!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ka(e,t,r,i,s,l,f){let w=r.getBoundingClientRect(),u=w.width/r.offsetWidth||1;e.scale(1/u,1/u),t.scale(1/u,1/u);let c;try{c=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let m=h=>{if(h instanceof HTMLCanvasElement||h.hasAttribute("data-lente-fora"))return;let g=getComputedStyle(h);if(g.display==="none"||g.visibility==="hidden")return;let L=h.getBoundingClientRect(),R=L.left-w.left,$=L.top-w.top;if(h instanceof SVGSVGElement){if(L.width<1||L.height<1)return;Ra(e,h,s(g.color),R,$,L.width,L.height,l),Ra(t,h,i,R,$,L.width,L.height,l);return}if(g.display!=="contents"&&L.width>1&&L.height>1){let D=Math.min(parseFloat(g.borderTopLeftRadius)||0,L.width/2,L.height/2);h!==f&&h!==r&&La(g.backgroundColor)&&(e.beginPath(),e.roundRect(R,$,L.width,L.height,D),e.fillStyle=g.backgroundColor,e.fill());let G=h===r?0:parseFloat(g.borderTopWidth)||0;G>0&&g.borderTopStyle!=="none"&&La(g.borderTopColor)&&(e.beginPath(),e.roundRect(R+G/2,$+G/2,L.width-G,L.height-G,Math.max(0,D-G/2)),e.lineWidth=G,e.strokeStyle=g.borderTopColor,e.stroke())}for(let D of h.childNodes)if(D instanceof Element)m(D);else if(D.nodeType===Node.TEXT_NODE&&D.textContent?.trim()){let G=document.createRange();G.selectNodeContents(D);let X=G.getBoundingClientRect();if(X.width<1)continue;let k=D.textContent.trim(),y=g.textTransform==="uppercase"?k.toLocaleUpperCase(c):g.textTransform==="lowercase"?k.toLocaleLowerCase(c):k;for(let[q,H]of[[e,s(g.color)],[t,i]]){q.font=`${g.fontStyle} ${g.fontWeight} ${parseFloat(g.fontSize)*u}px ${g.fontFamily}`,q.letterSpacing=g.letterSpacing==="normal"?"0px":g.letterSpacing,q.textAlign="left",q.textBaseline="alphabetic";let me=q.measureText(y);q.fillStyle=H,q.fillText(y,X.left-w.left,X.top-w.top+(X.height-me.fontBoundingBoxAscent-me.fontBoundingBoxDescent)/2+me.fontBoundingBoxAscent)}}};m(r)}function Ca(e,t){let r="horizontal",i=document.createElement("canvas");i.setAttribute("aria-hidden","true"),i.style.cssText="position:absolute;z-index:30;max-width:none;pointer-events:none;width:0;height:0";let s=i.getContext("2d"),l=Zn();if(!s||!l)return null;e.prepend(i);let f=()=>{let N=t.escolhido();return N?t.marca(N):null},w=window.matchMedia("(prefers-reduced-motion: reduce)"),u=null,c=!1,m=!1,h=!1,g=-1,L=!1,R=null,$=null,D=!1,G=!1,X=0,k=0,y=null,q=[0,0,0],H=[1,1,1],me="white",de=[1,1,1],se=N=>{let[K,j,ie]=N.map(fe=>fe<=.04045?fe/12.92:((fe+.055)/1.055)**2.4);return .2126*K+.7152*j+.0722*ie},Le=N=>{let K=l.resolveColor(N),j=se([0,1,2].map(fe=>re(de[fe],K[fe],K[3]))),ie=se(de);return(Math.max(j,ie)+.05)/(Math.min(j,ie)+.05)},Ee=N=>Le(me)>=Le(N)?me:N,ue={x:0,v:0},be={x:0,v:0},Te={x:0,v:0},he={x:0,v:0},ae={x:0,v:0},Ae={x:0,v:0},pe={x:1,v:0},ge=N=>{ue.x=N.x,be.x=N.y,Te.x=N.w,he.x=N.h,ae.x=N.r??Math.min(N.w,N.h)/2,ue.v=be.v=Te.v=he.v=ae.v=0},ye=()=>e.getBoundingClientRect().width/e.offsetWidth||1,Xe=N=>{let K=ye(),j=e.getBoundingClientRect(),ie=N.getBoundingClientRect();return{left:(ie.left-j.left)/K,top:(ie.top-j.top)/K,width:ie.width/K,height:ie.height/K}},Ze=()=>[...e.querySelectorAll(t.itens)].map(N=>{let K=Xe(N);return{el:N,x:K.left+K.width/2,y:K.top+K.height/2,w:K.width,h:K.height}}),xe=N=>N.length>=2&&Math.min(...N.map(K=>K.x+K.w/2))>Math.max(...N.map(K=>K.x-K.w/2))&&Math.max(...N.map(K=>K.y))-Math.min(...N.map(K=>K.y))>.5,je=()=>{if(r==="vertical"||r==="horizontal")m=r==="vertical";else{let N=e.getAttribute("aria-orientation")??e.getAttribute("data-orientation");m=N==="vertical"||N==="horizontal"?N==="vertical":xe(Ze())}e.style.touchAction=m?"pan-x":"pan-y"},pt=(N,K,j,ie,fe)=>{if(m){let Ge=j.map(Ye=>Ye.y);return{x:ie.x,y:W(K,Math.min(...Ge),Math.max(...Ge)),w:ie.w,h:ie.h,r:fe}}let nt=j.map(Ge=>Ge.x);return{x:W(N,Math.min(...nt),Math.max(...nt)),y:ie.y,w:ie.w,h:ie.h,r:fe}},st=(N,K,j=Ze())=>{let ie=m&&xe(j),fe=null,nt=1/0;for(let Ge of j){let Ye=m?Math.abs(Ge.y-K)+(ie?0:Math.max(0,Math.abs(Ge.x-N)-Ge.w/2)*4):Math.abs(Ge.x-N)+Math.abs(Ge.y-K)*4;Ye<nt&&(nt=Ye,fe=Ge)}return fe},wt=()=>{c=!1,Yt=!1,Ae.x=Ae.v=0,D=G=!1,pe.x=1,pe.v=0,y?.cancel(),y=null,u&&ge(u),delete e.dataset.glassMoving,delete e.dataset.glassTraveling,Ke.dirty=!0,t.sobre?.(null),t.chegou?.(),setTimeout(()=>{c||(me=t.cores().texto)},400)},Yt=!1,Mt=!1,Qt=()=>{c||!u||(ge(u),c=!0,Ne++,Mt=!1)},en=!1,Ne=0,yn="",qe=()=>{!u||c||(en=!0,i.style.opacity="0",Qt(),l.wake(),setTimeout(Pt,150))},Pt=()=>{en&&(en=!1,wt(),s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,i.width,i.height),i.style.opacity="")},Ke={canvas:i,ctx:s,dirty:!1,visible:!1,step:(N,K)=>{if(!c||!u)return!1;if(K)return wt(),!1;let j=u,ie=R!==null||$!==null;if(ie){let on=Ze(),Ct=R??ue.x,jt=$??be.x,ln=st(Ct,jt,on);ln&&on.length&&(j=pt(Ct,jt,on,ln,u.r))}else D&&(j={x:ue.x,y:be.x,w:Te.x,h:he.x,r:u.r});let fe=ie?dn.drag:dn.slide,nt=ze(ue,j.x,fe,N),Ge=ze(be,j.y,fe,N),Ye=ze(Te,j.w,fe,N),Nt=ze(he,j.h,fe,N),Se=j.r!==null&&ze(ae,j.r,fe,N),Xt=!ie&&Math.hypot(ue.x-j.x,be.x-j.y)>(m?u.h:u.w)*.06;Yt=Xt,h&&t.sobre?.(st(ue.x,be.x)?.el??null);let Kt=h||Xt||D;!Kt&&Ae.x<.5||G?delete e.dataset.glassTraveling:"glassMoving"in e.dataset&&(e.dataset.glassTraveling="");let nn=ze(Ae,Kt?1:0,dn.press,N);!Kt&&Ae.x<.05&&!Mt&&(Mt=!0,t.chegou?.()),Kt&&(Mt=!1);let hn=ze(pe,G?0:1,dn.press,N);if(G&&pe.x<.02)return wt(),!1;let Ht=nt||Ge||Ye||Nt||nn||Se||hn;return!Ht&&!h&&!D&&!l.lit(Ke)&&wt(),Ht},lens:()=>{if(!c||!u)return null;let N=W(pe.x,0,1.15);if(N<.02)return null;let K=W(Ae.x,-.12,1.15),j=W(Ae.x),ie=1-j,fe=16,nt=Math.max(u.h,he.x),Ge=Math.round(nt*.3+6),Ye=Math.round(nt*1.1+8),Nt=e.getBoundingClientRect(),Se=he.x/ko*N,Xt=1+Ur*K,Kt=Te.x/2*(1+Ir*K)*N,nn=he.x/2*Xt*N,hn=re(ko*.42,62*io,j),Ht=u.r===null,on=Ht?999:Math.min(ae.x*Xt*N,Kt,nn);return{left:-fe,top:-Ge,width:e.offsetWidth+2*fe,height:e.offsetHeight+Ge+Ye,unit:Se,cx:fe+ue.x,cy:Ge+be.x,hx:Kt,hy:nn,radius:on,bodyX:0,bevel:Ht?hn:Math.min(hn,on/Se*1.2),band:Ht?void 0:hn*.35,shadow:.12*re(.55,1,j),shadowSoftness:34*io*re(.6,1,j),shadowOffset:22*io*re(.5,1,j),strength:j,color:q,surface:H,edgeClear:0,refraction:{paint:(Ct,jt)=>{let ln=[Ne,me,e.offsetWidth,e.offsetHeight,Ge,Ye,devicePixelRatio,"glassTraveling"in e.dataset].join();if(ln===yn)return!1;yn=ln,Ct.translate(fe,Ge),jt.translate(fe,Ge),t.fundo&&(Ct.save(),t.fundo(Ct,e.offsetWidth,e.offsetHeight),Ct.restore()),ka(Ct,jt,e,me,Ee,()=>{Ne++,Ke.dirty=!0,l.wake()},t.escolhido())},refract:re(6,25,j)*io*re(.06,1,j),magnify:.12*j,dispersion:.07*j,blurCenter:0,blurEdge:.8,frost:ie},cursorLight:!0,pointerLight:!0,screenX:Nt.left+ue.x,screenY:Nt.top+be.x}},drawn:()=>{en||!c||"glassMoving"in e.dataset||(e.dataset.glassMoving="",e.dataset.glassTraveling="")},lost:()=>{clearTimeout(X),clearTimeout(k),h=!1,g=-1,R=$=null,wt()}},gt=()=>{let N=t.escolhido(),K=f();if(!K||!N)return null;let j=Xe(K);if(j.width<2||j.height<2)return null;let ie=t.cores(),fe=l.resolveColor(ie.cor);q=[fe[0],fe[1],fe[2]];let nt=l.resolveColor(ie.pista);H=[nt[0],nt[1],nt[2]],de=H;let Ge=getComputedStyle(N);c||(me=ie.texto);let Ye=Ea(K,j.width,j.height);(Ge.overflowX!=="visible"||Ge.overflowY!=="visible")&&(Ye=Math.max(Ye,Ea(N,j.width,j.height)));let Nt=j.width,Se=j.height;return{x:j.left+Nt/2,y:j.top+Se/2,w:Nt,h:Se,r:Ye>=Math.min(Nt,Se)/2-.5?null:Ye}},St=N=>{Pt();let K=me,j=u,ie=gt();if(!(ie&&j&&Math.abs(ie.x-j.x)<.5&&Math.abs(ie.y-j.y)<.5&&Math.abs(ie.w-j.w)<.5&&Math.abs(ie.h-j.h)<.5&&ie.r===j.r)){if(D&&(D=G=!1,clearTimeout(k),y?.cancel(),y=null),!N||L||!ie||!j||!Ke.visible||w.matches){u=ie,c&&!h&&wt();return}me=K,Ne++,Qt(),u=ie,l.wake()}};St(!1);let F=document.createElement("canvas").getContext("2d");F&&u&&ka(F,F,e,me,Ee,()=>{},null);let It=0,bt=0,Dt=!1,Et=N=>(N.clientX-e.getBoundingClientRect().left)/ye(),ft=N=>(N.clientY-e.getBoundingClientRect().top)/ye(),tn=()=>{if(X=0,!h||c||!u||!Ke.visible)return;let N=Ze();if(!N.length)return;let K=R??It,j=$??bt,ie=st(K,j,N);if(!ie)return;ge(pt(K,j,N,ie,u.r)),pe.x=pe.v=0,Ae.x=1,Ae.v=0,D=c=!0,R=K,$=j;let fe=f();y=fe?.animate([{opacity:getComputedStyle(fe).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,l.wake()},Gt=()=>{k=0,!(!D||h)&&(G=!0,y?.reverse(),l.wake())},Ut=N=>{if(N.pointerId!==g)return;let K=Et(N),j=ft(N);!Dt&&Math.abs(m?j-bt:K-It)<4||(Dt=!0,m?$=j:R=K,X&&(clearTimeout(X),tn()),l.wake())},Wt=N=>{if(N.pointerId===g){if(g=-1,removeEventListener("pointermove",Ut),removeEventListener("pointerup",Wt),removeEventListener("pointercancel",Wt),clearTimeout(X),X=0,h=!1,Dt&&(R!==null||$!==null)&&N.type==="pointerup"){let K=st(R??ue.x,$??be.x);K&&K.el!==t.escolhido()?K.el.click():D=!1}D&&(N.type==="pointercancel"?Gt():k=window.setTimeout(Gt,Xr)),R=$=null,l.wake()}},Vt=N=>{if(L=!1,Pt(),t.pode&&!t.pode()||N.button!==0||g!==-1||w.matches||!u||!Ke.visible)return;let K=N.target instanceof Element?N.target.closest(t.itens):null;if(!K)return;clearTimeout(X),clearTimeout(k),G&&wt(),je(),h=!0,g=N.pointerId,Dt=!1,It=Et(N),bt=ft(N),!c&&K!==t.escolhido()&&!K.matches(':disabled, [aria-disabled="true"], [data-disabled]')?X=window.setTimeout(tn,Wr):Qt(),addEventListener("pointermove",Ut),addEventListener("pointerup",Wt),addEventListener("pointercancel",Wt),l.wake()},sn=()=>{L=!0},Oe=N=>{g!==-1&&N.preventDefault()};e.addEventListener("pointerdown",Vt),e.addEventListener("keydown",sn,{capture:!0}),e.addEventListener("dragstart",Oe);let Fe=e.style.touchAction;je();let it=new MutationObserver(()=>je());it.observe(e,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let mt=new IntersectionObserver(([N])=>{Ke.visible=N.isIntersecting});mt.observe(e),Ke.visible=e.offsetWidth>0;let Re=new ResizeObserver(()=>{je(),c||St(!1)});return Re.observe(e),l.add(Ke),{sync:St,tira:()=>{l.remove(Ke),i.remove(),s.clearRect(0,0,i.width,i.height),mt.disconnect(),Re.disconnect(),it.disconnect(),e.removeEventListener("pointerdown",Vt),e.removeEventListener("keydown",sn,{capture:!0}),e.removeEventListener("dragstart",Oe),removeEventListener("pointermove",Ut),removeEventListener("pointerup",Wt),removeEventListener("pointercancel",Wt),clearTimeout(X),clearTimeout(k),y?.cancel(),e.style.touchAction=Fe,delete e.dataset.glassMoving,delete e.dataset.glassTraveling},aquece:qe,para:()=>{c&&!h&&(wt(),s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,i.width,i.height))},ativa:()=>c,viaja:()=>c&&(Yt||h)}}var Hr=(e,t)=>e(window.setTimeout(()=>{e(0),t()},200)),Aa=120,Fa=.6,ht={tint:.6,darkTint:.6,dark:[0,0,0],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.5,bendCurve:12,bendDepth:.7},$r=.92,wn={alpha:.08,darkAlpha:.79,width:.3},ms={tint:ht.tint,blur:ht.blur,optics:{borderColor:"#000000",borderAlpha:wn.alpha,borderWidth:wn.width,frostMix:ht.frostMix,frostEdge:ht.frostEdge,saturation:ht.saturation,bendDepth:ht.bendDepth,bendCurve:ht.bendCurve,dark:{tintColor:"#000000",borderColor:"#ffffff",borderAlpha:wn.darkAlpha}}},lo=16,Yr=1,Co=28,Vr=56,Ve={...wa,smallNeckSoftness:40,smallNeck:.8,smallNeckWide:1.3,closeSpeed:40},Ao=":is([role=option],[role=menuitem],[data-glass-item])",_a=7,Ba=e=>Math.min(e,_a)*Ve.itemsGap+Math.max(Ve.itemsFade,.01),Pa=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",qr=":is([role=listbox],[role=menu],[data-glass-list])",Da=.07,Ia=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],Kr={omega:28,zeta:1},jr={omega:16,zeta:1},Zr=.3,Ga=1.08,Jr=1.04,Qr=.08,es=6,ts=.16,za=.7,Fo={lift:.55,bloom:7,alpha:.65},Bo={duration:.4,gap:.01,blur:10},co=1.06,ns=2,Na=(e,t)=>e*(window.devicePixelRatio||1)>=ns?`blur(${e.toFixed(t)}px)`:"";function os(e,t,r,i,s){let l=Math.min(e.r,e.hx,e.hy),f=c=>{let m=Math.abs(t*c)+i*c,h=Math.abs(r*c)+s*c;if(m>e.hx+.5||h>e.hy+.5)return!1;let g=m-(e.hx-l),L=h-(e.hy-l);return g<=0||L<=0||g*g+L*L<=(l+.5)*(l+.5)};if(f(1))return 1;let w=.2,u=1;for(let c=0;c<12;c++){let m=(w+u)/2;f(m)?w=m:u=m}return w}var Ua=`
${va}
${[...Ia,"--glass-list-lit"].map(e=>`@property ${e}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${_a}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Bo.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Bo.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Bo.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,Oa=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function Wa(e,t,r){let i,s=()=>xa(i)==="quick",l=t==="morph",f=t==="grow",w=r==="bottom"?-1:1,u=null,c=null,m=null,h=null,g=null,L=null,R={x:0,v:0},$={x:0,v:0},D={x:0,v:0},G={x:0,v:0},X={x:0,v:0},k={x:0,v:0},y={x:0,v:0},q={x:0,v:0},H={x:0,v:0},me=[k,y,q,H],de=0,se={x:0,v:0},Le=0,Ee=!1,ue={x:0,v:0},be={x:0,v:0},Te={x:0,v:0},he={x:1,v:0},ae={x:0,v:0},Ae={x:0,v:0},pe={x:0,y:0},ge=0,ye=!1,Xe=!1,Ze="",xe=b=>{Ze!==b&&(Ze=b,c&&(b?c.dataset.glassLabel=b:delete c.dataset.glassLabel))},je=0,pt=(b,T)=>1-We(2,2.4,b/Math.max(T,1)),st=()=>{let b=l?so:Bn,T=l?ba:jn;if(je<=0)return b;if(je>=1)return T;let C={...b};for(let P of Object.keys(C))C[P]=re(b[P],T[P],je);return C},wt=0,Yt=!1,Mt=!1,Qt=!1,en=!1,Ne=0,yn=!0,qe=!1,Pt=!1,Ke=!1,gt=!1,St=!1,F=[],It=0,bt=null,Dt=!1,Et=!1,ft=1,tn=[1,1,1],Gt=[1,1,1],Ut=Fa,Wt=ht.tint,Vt=[1,1,1],sn=!0,Oe=24,Fe=()=>!!m&&m.hasAttribute("data-open")&&!m.hasAttribute("data-ending-style"),it=()=>h?.getAnimations().forEach(b=>b.finish()),mt=0,Re=0,qt=-1,N=-1,K=(b,T,C,P)=>{if(!m)return!1;if(f){let ee=C?b:We(De.contentFrom,Math.max(De.contentTo,De.contentFrom+.01),W(R.x));Re=!C&&!b?Math.min(ee,Math.max(0,Re-T/Math.max(De.closeFade,.01))):ee,mt=Re>0?99:0}else if(l){let ee=C?b:We(0,Math.max(le.contentFade,.01),W(X.x));Re=!C&&!b&&le.closeSoft>.5?Math.min(ee,Math.max(0,Re-T/Math.max(le.closeFade,.01))):ee,mt=Re>0?99:0}else P!==void 0?(mt=P,Re=Math.max(0,Re-T/Da)):C?(mt=b?99:0,Re=b):b?(Re=1,R.x>Ve.itemsAt&&(mt=Math.min(mt+T,99))):(Re=Math.max(0,Re-T/Da),Re||(mt=0));let V=m.style,ce=(ee,_e)=>{V.getPropertyValue(ee)!==_e&&V.setProperty(ee,_e)},I=m.querySelectorAll(Ao),we=I.length;if(mt===0)qt=-1;else if(qt<0||we!==N){qt=0,N=we;for(let ee of I)qt=Math.max(qt,parseFloat(ee.style.getPropertyValue("--glass-i")||getComputedStyle(ee).getPropertyValue("--glass-i"))||0)}let Je=Math.max(Ve.itemsFade,.01),ve=Ba(Math.max(qt,we));ce("--glass-items",(qt<0?mt:Math.min(mt,ve)).toFixed(3)),ce("--glass-out",Re.toFixed(3)),ce("--glass-gap",String(Ve.itemsGap)),ce("--glass-fade",String(Je));let Ue=!l&&!f&&(!!b||P!==void 0)&&mt<ve;return Ue!=="glassArriving"in m.dataset&&(Ue?m.dataset.glassArriving="":delete m.dataset.glassArriving),l||f?!1:b?Ue:Re>0},j=new WeakMap,ie=(b,T,C)=>{let P=j.get(b);P||j.set(b,P={}),P[T]!==C&&(P[T]=C,b.style.setProperty(T,C))},fe=null,nt=()=>fe?.isConnected&&m?.contains(fe)?fe:fe=m?.querySelector(qr)??null,Ge=()=>{let b=m?.getBoundingClientRect();return b&&b.width>2&&b.height>2?b:null},Ye=!1,Nt=()=>{if(!l||!c||le.closeSoft>.5)return;let b=Ge(),T=c.getBoundingClientRect(),C=b?b.top+b.height/2-(T.top+T.height/2):0;D.x=0,D.v=(C<-4?1:-1)*le.kick*le.closeKick/Math.max(le.weight,.1),Ye=D.v!==0},Se=()=>{g&&(g.dirty=!0),L&&(L.dirty=!0),u?.wake()},Xt=(b,T,C=1,P=!1,V=!P&&!Fe())=>{if(!c||f&&P)return;f&&(V=!1);let ce=c.getBoundingClientRect();ae.x<.08&&(Ae.x=Ae.v=0);let I=P?1/0:.5;pe.x=b===void 0?0:W(b-(ce.left+ce.width/2),-ce.width*I,ce.width*I),pe.y=T===void 0?0:W(T-(ce.top+ce.height/2),-ce.height*I,ce.height*I),je=pt(c.offsetWidth,c.offsetHeight);let we=st();wt=Math.min(Math.max(ae.x,0)+C*(P?we.select:1),we.stack),ye=V,Xe=P,ge=we.hold},Kt=b=>{let T=ye&&Fe(),C=st(),P=T?R.x<C.coverUntil:Mt||g?.held===!0||ge>0;ge=Math.max(0,ge-b);let V=ze(ae,P?wt:0,{omega:P?C.riseSpeed:T?C.coverFadeSpeed:C.fadeSpeed,zeta:1},b),ce=ze(Ae,P||ae.x>.004?1:0,{omega:C.spreadSpeed,zeta:1},b);return ge>0||V||ce&&ae.x>.004},nn=()=>1+2*es/Math.max(c?.offsetWidth??1,1),hn=(b,T)=>{if(!c)return!1;let C=!Fe()&&R.x<.004;if(T)return ue.x=be.x=Te.x=ue.v=be.v=Te.v=he.v=0,he.x=1,ae.x=ae.v=Ae.x=Ae.v=ge=0,g&&(g.grow=1),Ne=0,yn=C,xe(""),!1;C&&!yn&&(l&&le.closeSoft>.5||(Ne=ts),l&&le.closeSoft<=.5&&ae.x<za&&Xt(void 0,void 0,za-Math.max(ae.x,0),!1,!1),l&&xe("in")),C||xe(""),yn=C;let P=Ne>0;Ne=Math.max(0,Ne-b);let V=(Yt||P)&&C?1:0;g&&(g.pull=C);let ce=(Mt||g?.held===!0)&&C,I=ce?Math.min(Ga,nn()):V?Math.min(Jr,nn()):1,we=ze(ue,ce?1:0,dn.press,b),Je=ze(be,V,dn.hoverX,b),ve=ze(Te,V,dn.hoverY,b),Ue=ze(he,I,dn.press,b);g&&(g.grow=he.x);let ee=Kt(b);return we||Je||ve||Ue||ee||P},Ht=()=>({frost:Wt,blur:ht.blur,bendCurve:ht.bendCurve,bendDepth:ht.bendDepth,borderAlpha:sn?wn.alpha:wn.darkAlpha,borderWidth:wn.width,color:Vt,saturation:ht.saturation,borderShade:sn?0:1}),on=()=>{if(!c)return null;let b=c.getBoundingClientRect(),T=Math.max(.5,Number(he.x.toFixed(4))),C={x:g?.pulled?.sx??1,y:g?.pulled?.sy??1},P=T===1&&C.x===1&&C.y===1?b:new DOMRect(b.left+(b.width-c.offsetWidth)/2,b.top+(b.height-c.offsetHeight)/2,c.offsetWidth,c.offsetHeight);if(P.width<2||P.height<2)return null;je=pt(P.width,P.height);let V=re(1,Math.min(Ga,nn()),W(ue.x,-.12,1.15)),ce=P.height*Qr,I=Ge(),we=W($.x,0,1.1),Je=Math.round(D.x*128)/128,ve=l?0:Je;I&&(ft=I.top<P.top?-1:1);let Ue=I?we*We(0,.6,W(R.x)):0,ee={cx:P.left+P.width/2,cy:P.top+P.height/2+ft*(Ve.triggerSag*Ue-Ve.triggerJolt*ve)+(l?w*le.throw*Je:0),hx:(P.width/2*V+ce*be.x)*C.x-1.5*Ue+3.2*ve,hy:(P.height/2*V+ce*Te.x)*C.y+Ue-2*ve},_e,Qe=0;if(Pt=!1,I&&!l&&!f){let a=W(R.x,-.04,1.08),S=W(a),A=ft<0?P.top:P.bottom,O=ft<0?I.bottom:I.top,te=ft<0?I.top:I.bottom,J=ft*Ve.panelJolt*ve*We(0,.35,S),v=re(A-ft*6,O-ft*Ve.neckPull*we,We(0,Zr,S))+J,Y=re(A-ft,te,a)+J*.5,ne=re(P.width*.3,I.width/2,a)*(1-.012*ve),U=Math.max(Math.abs(Y-v)/2,.5);Qe=We(0,48,ft*(Y-A));let ke=1-We(2,2.4,P.width/P.height),$e=Math.max(re(Ve.neckSoftness,Ve.smallNeckSoftness,ke)*we*We(0,90,ft*(Y-A)),.05);Pt=$e>2*Math.max(ft*(v-(ee.cy+ft*ee.hy)),0),Pt!=="glassJoined"in c.dataset&&(Pt?c.dataset.glassJoined="":delete c.dataset.glassJoined),_e={x:re(ee.cx,I.left+I.width/2,S)-ee.cx,y:(v+Y)/2-ee.cy,hx:ne,hy:U,r:Math.min(re(Oe,Oe*1.8,we),ne,U),k:$e,neck:{x:0,w:Math.max(P.width*re(.2,.6,W(we)),ke*P.height*re(Ve.smallNeck,Ve.smallNeckWide,W(we)))},fade:{amount:W(Ve.smallEdgeFade)*ke,reach:Ve.smallEdgeReach},material:Ht()}}let xt;if(I&&l&&m){let a=Math.abs(I.height-P.height)>=Math.abs(I.width-P.width),S=R.x,A=G.x,O=W(1-le.pinch*(S-A),.5,1.3),te=Math.max(re(re(Math.min(ee.hx,ee.hy),ee.hx,W(le.seed)),I.width/2,a?A:S)*(a?O:1),1),J=Math.max(re(ee.hy,I.height/2,a?S:A)*(a?1:O),1),v=re(ee.cx,I.left+I.width/2,a?A:S),Y=re(ee.cy,I.top+I.height/2,a?S:A)-w*le.drop*(W(S)-Math.min(se.x,W(S))),ne=Math.min(re(Math.min(te,J),Oe,We(Math.min(le.cornersFrom,.99),1,W(X.x))),te,J),U=nt();Qe=We(0,48,2*Math.max(te-ee.hx,J-ee.hy)),_e={x:v-ee.cx,y:Y-ee.cy,hx:te,hy:J,r:ne,k:le.gooey>.5?Math.max(le.softness,.05):.05,material:Ht()};let ke=te/(I.width/2),$e=J/(I.height/2),Pe=Math.sqrt(ke*$e);xt={cx:v,cy:Y,hx:te,hy:J,r:ne,zoomX:re(1,W(Pe*W(ke/Pe,1/co,co),.1,1.5),W(le.zoom)),zoomY:re(1,W(Pe*W($e/Pe,1/co,co),.1,1.5),W(le.zoom)),list:U&&{L:I.left+m.clientLeft+U.offsetLeft,T:I.top+m.clientTop+U.offsetTop,W:U.offsetWidth,H:U.offsetHeight}}}let Ie;if(I&&f&&m){let a=R.x,S=I.top>=P.bottom-.5||I.bottom<=P.top+.5,A=I.left>=P.right-.5||I.right<=P.left+.5,O=Math.abs(I.left+I.width/2-ee.cx)/Math.max(I.width,1),te=Math.abs(I.top+I.height/2-ee.cy)/Math.max(I.height,1),J=S===A?te>=O:S,v=(Zt,Sn,En,Lt,$t,Ln)=>{let at=Lt-Sn,fn=W(Math.abs(En-Zt)/Math.max(Math.abs(at),1)),mn=re($t,Ln,fn);return{half:Math.max(Sn+at*mn,.5),mid:Zt+(En-Zt)*$t+fn*Math.sign(En-Zt)*at*($t-mn)}},Y=v(ee.cx,ee.hx,I.left+I.width/2,I.width/2,J?q.x:k.x,J?H.x:y.x),ne=v(ee.cy,ee.hy,I.top+I.height/2,I.height/2,J?k.x:q.x,J?y.x:H.x),U=Y.half,ke=ne.half,$e=Y.mid,Pe=ne.mid,ot=Math.min(U,ke),ct=W(a),ut=re(Math.min(ee.hx,ee.hy),Math.min(Oe,ot),ct),et=Math.min(ot,Math.max(ut,2*De.round*ot)),Me=Math.min(ot,re(ut,et,1-We(De.roundFrom,Math.max(De.roundUntil,De.roundFrom+.01),ct))),Rt=nt();Qe=We(0,48,2*Math.max(U-ee.hx,ke-ee.hy)),_e={x:$e-ee.cx,y:Pe-ee.cy,hx:U,hy:ke,r:Me,k:.05,material:Ht()},Ie={cx:$e,cy:Pe,hx:U,hy:ke,r:Me,alongY:J,dir:Math.sign(J?I.top+I.height/2-ee.cy:I.left+I.width/2-ee.cx)||1,list:Rt&&{L:I.left+m.clientLeft+Rt.offsetLeft,T:I.top+m.clientTop+Rt.offsetTop,W:Rt.offsetWidth,H:Rt.offsetHeight}}}let M=W(R.x),Q=I?f?We(De.frostFrom,Math.max(De.frostTo,De.frostFrom+.01),M):l?We(le.frostFrom,Math.max(le.frostTo,le.frostFrom+.01),W(X.x)):(1-We(0,.35,W(we)))*We(.35,.8,M):0,oe={y:ee.cy-(P.top+P.height/2),sx:1+(3.2*ve-1.5*Ue)/(P.width/2),sy:1+(Ue-2*ve)/(P.height/2)},Be=I?.75*ft*Ve.panelJolt*ve*We(0,.35,W(R.x)):0,He=st(),z=ye&&_e&&He.cover>0?We(0,1,M):0,Z=W(Ae.x),_=l&&Xe&&le.closeSoft>.5&&!Fe(),lt=_?1-We(0,1,M):0,vt=P.height*T*(Xe?He.selectReach+He.selectSpread*Z:He.reach+He.spread*Z),Tt=ae.x>.004?{x:re(re(pe.x,0,lt),_e?.x??0,z),y:re(re(pe.y-oe.y,0,lt),_e?.y??0,z),r:re(re(vt,Math.min(vt,P.height*T*le.closeGlowReach),lt),Math.max(vt,2*He.cover*Math.hypot(_e?.hx??0,_e?.hy??0)),z),amount:Math.max(0,ae.x)*He.amount*(Xe&&!_?We(Math.min(He.selectLeave,.99),1,M):1),blob:ye||Xe?1:0,spill:He.halo}:void 0,n={hostLeft:c.clientLeft,hostTop:c.clientTop,left:m?.clientLeft??0,top:m?.clientTop??0},o=!!xt&&Dt&&(M>=.004||Fe()),d=window.devicePixelRatio||1,p=a=>Math.round(a*d)/d,E={left:p(P.left),top:p(P.top),right:p(P.right),bottom:p(P.bottom)},x=!!Ie&&Q>=.999&&M>=De.labelTo;return{a:P,c:I,sc:T,stretch:C,seam:E,body:ee,blob:_e,t:M,card:Q,out:Qe,sway:oe,ride:Be,lit:Tt,edge:n,morph:xt,grow:Ie,onPanel:o,parted:f?x:l?!!_e&&Q>=.999:Q>0&&!Pt}},Ct=null,jt=!1,ln=()=>(jt||(jt=!0,Ct=on(),queueMicrotask(()=>jt=!1)),Ct),Mn=b=>{let T=(M,Q,oe,Be)=>{M&&(oe===Be?M.style.removeProperty(Q):M.style.getPropertyValue(Q)!==oe&&M.style.setProperty(Q,oe))},C=nt();if(T(c,"--glass-sway-y",`${b.sway.y.toFixed(2)}px`,"0.00px"),T(c,"--glass-sway-sx",b.sway.sx.toFixed(4),"1.0000"),T(c,"--glass-sway-sy",b.sway.sy.toFixed(4),"1.0000"),f){let M=b.grow?We(De.labelFrom,Math.max(De.labelTo,De.labelFrom+.01),b.t):0;c&&M>0!="glassMorphing"in c.dataset&&(M>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),T(c,"--glass-label",(1-M).toFixed(3),"1.000"),T(c,"--glass-label-blur",`${(De.labelBlur*M).toFixed(2)}px`,"0.00px");let Q=b.grow,oe=Q?.list,Be=W((b.t-De.contentZoomFrom)/Math.max(1-De.contentZoomFrom,.01)),He=Q&&oe&&Re>0?1+De.contentZoom*(1-Be)**1.5:1,z=Math.abs(He-1)>5e-4,Z=Q&&oe&&z&&!Q.alongY?Q.dir*(He-1)*oe.W/2:0,_=Q&&oe&&z&&Q.alongY?Q.dir*(He-1)*oe.H/2:0;T(C,"--glass-zoom",z?He.toFixed(4):"",""),T(C,"--glass-ride-x",Z?`${Z.toFixed(2)}px`:"",""),T(C,"--glass-ride-y",_?`${_.toFixed(2)}px`:"","");let lt=oe?oe.L+oe.W/2:0,vt=oe?oe.T+oe.H/2:0,Tt=Q&&oe?[oe.H/2+(Q.cy-Q.hy-_-vt)/He,oe.W/2-(Q.cx+Q.hx-Z-lt)/He,oe.H/2-(Q.cy+Q.hy-_-vt)/He,oe.W/2+(Q.cx-Q.hx-Z-lt)/He]:null,n=!!Q&&!!Tt&&Re>0&&Tt.some(d=>d>.5);T(C,"--glass-clip",n?`inset(${Tt.map(d=>`${d.toFixed(1)}px`).join(" ")} round ${(Q.r/He).toFixed(1)}px)`:"","");let o=Re>0&&Re<1?De.contentBlur*(1-Re):0;T(C,"--glass-soft",Na(o,1),"");return}if(!l)return T(C,"--glass-ride-y",`${b.ride.toFixed(2)}px`,"0.00px");let P=We(0,le.labelOut,b.t);c&&P>0!="glassMorphing"in c.dataset&&(P>0?c.dataset.glassMorphing="":delete c.dataset.glassMorphing),T(c,"--glass-label",(1-P).toFixed(3),"1.000"),T(c,"--glass-label-blur",`${(le.labelBlur*P).toFixed(2)}px`,"0.00px");let V=b.morph,ce=V?.list,I=(M,Q)=>{if(!b.lit)return"";let oe=Math.hypot(M-b.lit.x,Q-b.lit.y)/Math.max(b.lit.r,1),Be=b.lit.amount*Math.exp(-oe*oe);return Be<.02?"":`brightness(${(1+Be*Fo.lift).toFixed(3)}) drop-shadow(0 0 ${(Fo.bloom*Math.min(Be,1)).toFixed(1)}px rgb(255 255 255 / ${(Fo.alpha*Math.min(Be/2,1)).toFixed(3)}))`};if(T(c,"--glass-lit",I(0,0),""),T(C,"--glass-list-lit",V&&b.lit?.blob?I(V.cx-b.body.cx,V.cy-b.body.cy):"",""),!V||!ce||!b.c||Math.abs(R.x-1)<.001&&Math.abs(G.x-1)<.001&&X.x>.999&&se.x>.9995){for(let M of Ia)T(C,M,"","");return}let we=os(V,(ce.L+ce.W/2-(b.c.left+b.c.width/2))*V.zoomX,(ce.T+ce.H/2-(b.c.top+b.c.height/2))*V.zoomY,ce.W/2*V.zoomX,ce.H/2*V.zoomY),Je=V.zoomX*we,ve=V.zoomY*we,Ue=ce.L+ce.W/2,ee=ce.T+ce.H/2,_e=V.cx+(Ue-(b.c.left+b.c.width/2))*Je,Qe=V.cy+(ee-(b.c.top+b.c.height/2))*ve,xt=[ce.H/2+(V.cy-V.hy-Qe)/ve,ce.W/2-(V.cx+V.hx-_e)/Je,ce.H/2-(V.cy+V.hy-Qe)/ve,ce.W/2+(V.cx-V.hx-_e)/Je],Ie=le.contentBlur*(1-We(0,1,W(X.x)));T(C,"--glass-ride-x",`${(_e-Ue).toFixed(2)}px`,""),T(C,"--glass-ride-y",`${(Qe-ee).toFixed(2)}px`,""),T(C,"--glass-zoom",`${Je.toFixed(4)} ${ve.toFixed(4)}`,""),T(C,"--glass-clip",`inset(${xt.map(M=>`${M.toFixed(1)}px`).join(" ")} round ${(V.r/Je).toFixed(1)}px / ${(V.r/ve).toFixed(1)}px)`,""),T(C,"--glass-soft",Na(Ie,2),"")},Rn=(b,T,C,P,V=0)=>{let ce=T.a.height*T.sc/Aa;return{width:b.W,height:b.H,unit:ce,cx:T.body.cx-b.L,cy:T.body.cy-b.T,hx:T.body.hx,hy:T.body.hy,radius:999,bodyX:0,blob:T.blob,bevel:Aa*.42,shadow:0,shadowSoftness:34*re(.6,1,T.t),shadowOffset:22*re(.5,1,T.t),strength:1-V,tune:{bendCurve:re(1.6,ht.bendCurve,V),bendDepth:re(1,ht.bendDepth,V),saturation:re(1,ht.saturation,V),frostEdge:ht.frostEdge,fresnel:0},color:V>0?ya(Gt,Vt,V):Gt,border:V>0?sn?[0,0,0]:[1,1,1]:void 0,borderAlpha:V>0?V*(sn?wn.alpha:wn.darkAlpha):void 0,borderWidth:V>0?wn.width:void 0,surface:tn,edgeClear:.2,cursorLight:V<.5,glow:T.lit&&(T.blob&&!T.parted&&T.lit.blob?{...T.lit,halo:{around:"blob",amount:T.out*T.lit.spill}}:T.lit),refraction:{paint:I=>{let we=Ma(tn),Je=we!==C.fill;if(C.fill=we,I.fillStyle=we,I.fillRect(0,0,b.W,b.H),b.W>0)return Je;let ve=I.canvas,Ue=`${ve.width}:${ve.height}:${b.L}:${b.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,ee=performance.now();C.ctx||(C.ctx=C.canvas.getContext("2d"));let _e={left:b.L,top:b.T,right:b.L+b.W,bottom:b.T+b.H},Qe=C.rigid&&C.size===`${ve.width}:${ve.height}`&&Math.abs(b.L-C.left+scrollX-C.sx)<.05&&Math.abs(b.T-C.top+scrollY-C.sy)<.05&&!C.pinned.some(Q=>{let oe=Q.getBoundingClientRect();return oe.width>0&&oe.height>0&&oe.right>_e.left&&oe.left<_e.right&&oe.bottom>_e.top&&oe.top<_e.bottom}),xt=ee-C.at>120,Ie=Qe&&C.scrolled;C.scrolled=!1;let M=!!C.ctx&&(C.stale||Ue!==C.key&&!Qe||!qe&&xt&&!Ie);if(clearTimeout(C.timer),C.timer=0,Ie&&xt&&!M&&!qe&&Hr(Q=>C.timer=Q,()=>{C.stale=!0,g&&(g.repaint=!0),L&&(L.repaint=!0),u?.wake()}),C.ctx&&M){C.stale=!1,C.key=Ue,C.at=ee,C.size=`${ve.width}:${ve.height}`,C.left=b.L,C.top=b.T,C.sx=scrollX,C.sy=scrollY,(C.canvas.width!==ve.width||C.canvas.height!==ve.height)&&(C.canvas.width=ve.width,C.canvas.height=ve.height),C.ctx.setTransform(1,0,0,1,0,0),C.ctx.clearRect(0,0,ve.width,ve.height),C.ctx.setTransform(I.getTransform());let Q={pinned:[],touched:!1,loose:!1};drawDom(C.ctx,document.body,{origin:{left:b.L,top:b.T},region:_e,skip:oe=>oe===c||oe===m||oe.hasAttribute("data-glass-skip"),onStale:()=>{C.stale=!0,P()},found:Q}),C.pinned=Q.pinned,C.rigid=!Q.loose&&!Q.touched}return I.save(),I.setTransform(1,0,0,1,0,0),I.drawImage(C.canvas,0,0),I.restore(),M||Je},refract:44,magnify:0,dispersion:re(.12,0,V),blurCenter:.35,blurEdge:2.2,frost:re(Ut,Wt,V),blur:ht.blur*V,blurMix:ht.frostMix},screenX:T.body.cx,screenY:T.body.cy}},Jn=(b,T)=>{},Ot=(b,T)=>b.grow&&b.blob?{cx:b.grow.cx-T.L,cy:b.grow.cy-T.T,hx:b.grow.hx,hy:b.grow.hy,radius:b.grow.r,blob:void 0,glow:b.lit&&{...b.lit,x:b.lit.x-b.blob.x,y:b.lit.y-b.blob.y,halo:void 0},screenX:b.grow.cx,screenY:b.grow.cy}:null,Dn=()=>{if(!c||!u)return;let b=u.resolveColor(Sa(c.parentElement));tn=[b[0],b[1],b[2]];let T=.2126*b[0]+.7152*b[1]+.0722*b[2]>.5;if(Gt=T?[1,1,1]:[0,0,0],Ut=Fa,Wt=T?ht.tint:ht.darkTint,Vt=T?[1,1,1]:ht.dark,"glassFill"in c.dataset){let P="glassReady"in c.dataset;P&&delete c.dataset.glassReady;let V=u.resolveColor(getComputedStyle(c).backgroundColor);P&&(c.dataset.glassReady=""),V[3]>.02&&(Gt=[V[0],V[1],V[2]],Ut=1,Wt=$r,Vt=Gt,T=.2126*Gt[0]+.7152*Gt[1]+.0722*Gt[2]>.5)}sn=T;let C=T?"light":"dark";if(c.dataset.glassTone!==C&&(c.dataset.glassTone=C),m){m.dataset.glassTone!==C&&(m.dataset.glassTone=C),Oe=parseFloat(getComputedStyle(m).borderTopLeftRadius)||24;let P=`${c.offsetWidth}px`;e&&m.style.width!==P&&(m.style.width=P)}},Gn=b=>{let T=b?.parentElement,C=b?.getContext("2d");if(u=Zn(),!b||!T||!C||!u)return()=>{};let P=u;c=T,T.dataset.glassAnchor="",i&&(T.dataset.glassTempo=i);let V=Oa(),ce=[V],I=(z,Z)=>{let _=Fe()?1:0,lt=!!Ge();if(Z){R.x=G.x=X.x=se.x=_,R.v=G.v=X.v=se.v=$.x=$.v=D.x=D.v=0;for(let a of me)a.x=_,a.v=0;return Ye=!1,K(_,z,!0),F=[],bt=null,_||it(),qe=!1}if(_&&R.x===0&&!gt){for(let a of[...ce,zn])a&&(a.stale=!0);F=[],It=0}if(f){if(gt=!!_,_&&!lt)return qe=!0;let a=_?{omega:2*Math.PI/Math.max(s()?Xn.menu.open:De.open,.05),zeta:1-W(De.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(s()?Xn.menu.close:De.close,.05),zeta:1-W(De.closeBounce,0,.95)};qe=ze(R,_,a,z);let S=s()?Xn.menu.open/Math.max(De.open,.05):1,A=(Y,ne)=>_?{omega:2*Math.PI/Math.max(Y*S,.05),zeta:1-W(ne,0,.95)}:a,O=ze(k,_,A(De.reach,De.reachBounce),z),te=ze(y,_,A(De.size,De.sizeBounce),z),J=ze(q,_,A(De.reachAcross,De.reachAcrossBounce),z),v=ze(H,_,A(De.sizeAcross,De.sizeAcrossBounce),z);if(qe=qe||O||te||J||v,K(_,z,!1),!_&&R.x<=.012&&Math.abs(R.v)<=.15){R.x=R.v=0;for(let Y of me)Y.x=Y.v=0;Ee||(Ee=!0,K(0,z,!0),it(),Se()),qe=!1}else Ee=!1;return qe}if(s()){let a=l?Xn.morph:Xn.stretch;z*=_?a.open:a.close}if(_)Le=0,Ye=!1;else if(l&&bt===null&&R.x>.004&&Le<le.closeDelay)return Le+=z,qe=!0;let vt=l&&le.closeSoft>.5;if(!_&&bt===null&&F.length>1&&R.x>.004&&!vt){let a=Ba(Math.max(qt,m?.querySelectorAll(Ao).length??0)),S=F.length-1,A=O=>l?Math.abs(O.open-1)<.012&&Math.abs(O.cross-1)<.012&&O.calm>.95&&Math.abs(O.rc)<.01&&O.drop>.995:O.open>=.995&&O.bridge<=.02&&O.reveal>=a;for(;S>0&&A(F[S]);)S--;bt=F[Math.min(S+1,F.length-1)].t}if(_&&bt!==null){let a=bt;F=F.filter(S=>S.t<=a),It=a,bt=null,R.v=G.v=X.v=$.v=D.v=0,gt=R.x>.02}if(bt!==null){if(bt-=z*(l?le.closePace:Ve.closeSpeed/Math.max(Ve.openSpeed,.1)),bt<=0)return bt=null,F=[],R.x=R.v=G.x=G.v=X.x=X.v=se.x=se.v=$.x=$.v=D.x=D.v=0,gt=St=Ke=!1,K(0,z,!0),Nt(),it(),Se(),qe=Ye;let a=F.length-2;for(;a>0&&F[a].t>bt;)a--;let S=F[a],A=F[a+1],O=W((bt-S.t)/Math.max(A.t-S.t,1e-4));return R.x=re(S.open,A.open,O),$.x=re(S.bridge,A.bridge,O),D.x=re(S.rc,A.rc,O),G.x=re(S.cross,A.cross,O),X.x=re(S.calm,A.calm,O),se.x=re(S.drop,A.drop,O),se.v=0,R.v=G.v=X.v=$.v=D.v=0,St=S.snapped,Ke=Pt,K(0,z,!1,re(S.reveal,A.reveal,O)),qe=!0}if(l){let a={omega:vt?le.closeSpeed:le.openSpeed*1.5,zeta:1},S=Math.max(le.weight,.1);_&&!gt&&(gt=!0,R.x>.02?de=Math.max(le.openDelay,le.dropDelay):(de=0,D.v+=le.kick/S)),_||(gt=!1);let A=_===1&&de<le.openDelay;_&&(de+=z);let O=A||ze(R,_,_?{omega:le.openSpeed,zeta:le.openDamping}:a,z),te=A||ze(G,_,_?{omega:le.crossSpeed,zeta:le.crossDamping}:a,z),J=A||ze(X,_,_?{omega:le.calmSpeed,zeta:1}:a,z),v=_===1&&de>=le.dropDelay,Y=_===1&&!v||ze(se,v?1:_,_?{omega:le.dropSpeed,zeta:Math.min(le.dropDamping,1)}:a,z),ne=ze(D,0,_||Ye?{omega:le.swingSpeed/Math.sqrt(S),zeta:Math.min(le.swingDamping,.999)}:a,z);return ne&&Math.abs(D.x)<.006&&Math.abs(D.v)<.02&&(D.x=D.v=0,ne=!1),K(_,z,!1),!_&&Math.max(R.x,G.x,X.x)<.004?((R.x||G.x||X.x)&&(Nt(),ne=Ye),R.x=R.v=G.x=G.v=X.x=X.v=se.x=se.v=0,ne||(D.x=D.v=0,Ye=!1),(Ye||!Ee)&&(it(),Se()),Ee=!Ye,qe=Ye):(Ee=!1,qe=O||te||J||ne||Y,_&&qe&&F.length<1500&&(It+=z,F.push({t:It,open:R.x,bridge:0,rc:D.x,reveal:mt,snapped:!1,cross:G.x,calm:X.x,drop:se.x})),qe)}let Tt=Math.max(Ve.weight,.1),n=Ve.kick/Tt,o=ze(R,_,_?{omega:Ve.openSpeed,zeta:Ve.openDamping}:{omega:Ve.closeSpeed,zeta:.7},z),d=lt&&(_?R.x<Ve.detachAt:!0),p=ze($,d?1:0,d||!_?Kr:St?jr:{omega:Ve.snapSpeed,zeta:1},z);_&&!gt&&R.x>.02&&(gt=!0,D.v+=n*.5),_||(gt=St=!1),Ke&&!Pt&&_&&!St&&(St=!0,D.v+=n),!Ke&&Pt&&!_&&(D.v+=n*.5),Ke=Pt;let E=ze(D,0,{omega:Ve.recoilSpeed/Math.sqrt(Tt),zeta:Math.min(Ve.recoilDamping,.999)},z);E&&Math.abs(D.x)<.006&&Math.abs(D.v)<.02&&(D.x=D.v=0,E=!1);let x=K(_,z,!1);return!_&&R.x<.004&&it(),qe=o||p||E||x,_&&qe&&F.length<1500&&(It+=z,F.push({t:It,open:R.x,bridge:$.x,rc:D.x,reveal:mt,snapped:St,cross:0,calm:0,drop:0})),qe},we={canvas:b,ctx:C,dirty:!0,visible:!1,choices:f,pull:!0,grow:1,step:(z,Z)=>{let _=Fe(),lt=Z||_!==en&&Qt;en=_;let vt=I(z,lt);return hn(z,lt)||vt},lens:z=>{z&&Dn();let Z=ln();if(!Z||(Mn(Z),Z.onPanel||Z.grow&&Z.parted&&Dt))return null;let{a:_}=Z,lt=l?Math.ceil(Math.abs(le.throw)*le.kick/(Math.sqrt(Math.max(le.weight,.1))*Math.max(le.swingSpeed,1))):0,vt=Math.ceil(Math.max(0,Z.stretch.x-1)*_.width*.5),Tt=Math.ceil(Math.max(0,Z.stretch.y-1)*_.height*.5),n={L:Math.floor(_.left-lo-vt),T:Math.floor(_.top-lo-lt-Tt),W:Math.ceil(_.width+2*(lo+vt))+1,H:Math.ceil(_.height*1.8+2*(lo+Tt)+lt)+1},o=Z.sc*Z.stretch.x,d=Z.sc*Z.stretch.y;ie(b,"transform-origin",`${_.left+_.width/2-n.L}px ${_.top+_.height/2-n.T}px`),ie(b,"scale",o===1&&d===1?"":o===d?(1/o).toFixed(6):`${(1/o).toFixed(6)} ${(1/d).toFixed(6)}`);let p=Yr;return ie(b,"clip-path",Z.c&&Dt&&!Z.parted?`inset(${Z.seam.top-n.T-p}px ${n.L+n.W-Z.seam.right-p}px ${n.T+n.H-Z.seam.bottom-p}px ${Z.seam.left-n.L-p}px)`:""),{...Rn(n,Z,V,Se,Z.grow?Z.card:0),reflection:Jn(n,_.height),blob:Z.parted?void 0:Z.blob,...Ot(Z,n),left:n.L-_.left-Z.edge.hostLeft,top:n.T-_.top-Z.edge.hostTop}},drawn:()=>{Et||(Et=!0,T.dataset.glassReady="")},lost:()=>{Et=!1,delete T.dataset.glassReady,we.grow=1,delete T.dataset.glassMorphing,m&&(m.dataset.glassOff=""),it()}};g=we;let Je=()=>T.matches(":disabled, [aria-disabled='true']"),ve=z=>{Je()||z.button>0||Pn.has(z)||(Mt=!0,Xt(z.clientX,z.clientY),Se())},Ue=()=>{Mt=!1,Se()},ee=null,_e=z=>{if(Pn.has(z)||z.button!==0||z.pointerType==="touch"||!(z.target instanceof Element))return;let Z=z.target.closest("[aria-haspopup]");!Z||!T.contains(Z)||Z.matches(":disabled, [data-disabled], [aria-disabled='true']")||Z.getAttribute("aria-expanded")==="true"||Fe()||(z.stopPropagation(),ee={id:z.pointerId,control:Z},ve(z))},Qe=z=>{let Z=ee;if(!Z||z.pointerId!==Z.id||(ee=null,Mt=!1,Se(),z.type!=="pointerup"||!(z.target instanceof Node)||!Z.control.contains(z.target)))return;let _=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:z.pointerId,pointerType:z.pointerType,isPrimary:z.isPrimary,button:0,buttons:1,pressure:.5,width:z.width,height:z.height,clientX:z.clientX,clientY:z.clientY,screenX:z.screenX,screenY:z.screenY,ctrlKey:z.ctrlKey,shiftKey:z.shiftKey,altKey:z.altKey,metaKey:z.metaKey});Pn.add(_),Z.control.dispatchEvent(_),Se()},xt=z=>{z.pointerType!=="mouse"||Je()||(Yt=!0,Se())},Ie=()=>{Mt=Yt=!1,Se()},M=()=>{Qt=!0},Q=()=>{Qt=!1};addEventListener("keydown",M,{capture:!0}),addEventListener("pointerdown",Q,{capture:!0}),T.addEventListener("pointerdown",_e,{capture:!0}),addEventListener("pointerup",Qe,{capture:!0}),addEventListener("pointercancel",Qe,{capture:!0}),T.addEventListener("pointerdown",ve),T.addEventListener("pointerup",Ue),T.addEventListener("pointercancel",Ue),T.addEventListener("pointerenter",xt),T.addEventListener("pointerleave",Ie);let oe=new IntersectionObserver(([z])=>{we.visible=z.isIntersecting,Se()});oe.observe(T);let Be=new ResizeObserver(Se);Be.observe(T);let He=z=>{if(!(z.target instanceof Element))for(let Z of[...ce,zn])Z&&(Z.scrolled=!0);g&&(g.repaint=!0),L&&(L.repaint=!0),P.wake()};return addEventListener("scroll",He,{passive:!0,capture:!0}),P.add(we),()=>{removeEventListener("keydown",M,{capture:!0}),removeEventListener("pointerdown",Q,{capture:!0}),T.removeEventListener("pointerdown",_e,{capture:!0}),removeEventListener("pointerup",Qe,{capture:!0}),removeEventListener("pointercancel",Qe,{capture:!0}),T.removeEventListener("pointerdown",ve),T.removeEventListener("pointerup",Ue),T.removeEventListener("pointercancel",Ue),T.removeEventListener("pointerenter",xt),T.removeEventListener("pointerleave",Ie);for(let z of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])T.style.removeProperty(z);delete T.dataset.glassAnchor,delete T.dataset.glassMorphing,xe(""),Mt=Yt=!1,P.remove(we),C.clearRect(0,0,b.width,b.height),oe.disconnect(),Be.disconnect(),removeEventListener("scroll",He,{capture:!0});for(let z of ce)clearTimeout(z.timer);delete T.dataset.glassReady,delete T.dataset.glassTone,g=null,c=null}},zn=null;return{setTrigger:Gn,setPanel:(b,T,C)=>{let P=b?.parentElement,V=b?.getContext("2d");if(!b||!P||!V)return()=>{};let ce=Zn();if(!ce)return P.dataset.glassOff="",()=>{};u=ce,m=P,h=T;let I=zn=Oa(),we={canvas:b,ctx:V,dirty:!0,visible:P.hasAttribute("data-open"),choices:f,step:()=>qe,lens:Ie=>{Ie&&Dn();let M=ln();if(!M?.c||M.t<.004&&!Fe())return Dt=!1,null;let{a:Q,c:oe}=M,Be=Math.floor(Math.min(Q.left,oe.left)-Co),He=l?w*le.drop:0,z=Math.floor(Math.min(Q.top,oe.top)-Co-Math.max(He,0)),Z={L:Be,T:z,W:Math.ceil(Math.max(Q.right,oe.right)+Co-Be),H:Math.ceil(Math.max(Q.bottom,oe.bottom)+Vr+Math.max(-He,0)-z)},_=M.seam.left-Be,lt=M.seam.top-z;if(ie(b,"clip-path",M.parted||M.morph?"":((n,o,d)=>`path(evenodd,"M0 0H${Z.W}V${Z.H}H0Z M${_+d} ${lt}H${n-d}A${d} ${d} 0 0 1 ${n-d} ${o}H${_+d}A${d} ${d} 0 0 1 ${_+d} ${lt}Z")`)(M.seam.right-Be,M.seam.bottom-z,Math.min(M.seam.right-M.seam.left,M.seam.bottom-M.seam.top)/2)),C&&M.blob){let n=M.body.cx+M.blob.x,o=M.body.cy+M.blob.y;ie(C,"inset",`${(o-M.blob.hy-oe.top-M.edge.top).toFixed(1)}px ${(oe.right-n-M.blob.hx-M.edge.left).toFixed(1)}px ${(oe.bottom-o-M.blob.hy-M.edge.top).toFixed(1)}px ${(n-M.blob.hx-oe.left-M.edge.left).toFixed(1)}px`),ie(C,"border-radius",`${M.blob.r.toFixed(1)}px`),ie(C,"opacity",M.out.toFixed(3))}let vt=M.parted&&M.blob&&!M.grow?{cx:M.body.cx+M.blob.x-Z.L,cy:M.body.cy+M.blob.y-Z.T,hx:M.blob.hx,hy:M.blob.hy,radius:M.blob.r,blob:void 0,glow:M.lit&&M.lit.blob?{...M.lit,x:M.lit.x-M.blob.x,y:M.lit.y-M.blob.y,halo:{around:"body",amount:M.out*M.lit.spill}}:void 0,screenX:M.body.cx+M.blob.x,screenY:M.body.cy+M.blob.y}:{},Tt=!M.parted&&!M.morph&&g?g:void 0;return M.grow?{...Rn(Z,M,I,Se,M.card),...Ot(M,Z),reflection:M.parted?void 0:Jn(Z,Q.height),lightOf:Tt,left:Be-oe.left-M.edge.left,top:z-oe.top-M.edge.top}:{...Rn(Z,M,I,Se,M.parted?1:M.morph?M.card:0),...vt,lightOf:Tt,left:Be-oe.left-M.edge.left,top:z-oe.top-M.edge.top}},drawn:()=>{Dt||(Dt=!0,g&&(g.dirty=!0))},lost:()=>{P.dataset.glassOff=""}};L=we;let Je=Ie=>!!Ie&&!Ie.matches("[data-disabled], [aria-disabled='true']"),ve=Ie=>{Ie.button>0||!(Ie.target instanceof Element)||!Je(Ie.target.closest(Pa))||(Xt(Ie.clientX,Ie.clientY,1,!0),Se())},Ue=Ie=>{if(Ie.key!=="Enter"&&Ie.key!==" ")return;let M=document.activeElement?.closest(Pa)??P.querySelector(`${Ao}[data-highlighted]`);if(!Je(M)||!P.contains(M))return;let Q=M.getBoundingClientRect();Xt(Q.left+Q.width/2,Q.top+Q.height/2,1,!0),Se()};P.addEventListener("pointerdown",ve),P.addEventListener("keydown",Ue);let ee=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,_e=new MutationObserver(Ie=>{let M=(P.getAttribute("style")??"").replace(ee,"");if(Ie.every(Q=>Q.attributeName==="style")){Ie.some(Q=>(Q.oldValue??"").replace(ee,"")!==M)&&(g&&(g.repaint=!0),we.repaint=!0,ce.wake());return}Fe()&&(we.visible=!0),Se()});_e.observe(P,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let Qe=new ResizeObserver(Se);Qe.observe(P);let xt=new IntersectionObserver(([Ie])=>{we.visible=Ie.isIntersecting,Se()});return xt.observe(P),ce.add(we),Se(),()=>{ce.remove(we),P.removeEventListener("pointerdown",ve),P.removeEventListener("keydown",Ue),V.clearRect(0,0,b.width,b.height),_e.disconnect(),Qe.disconnect(),xt.disconnect(),delete P.dataset.glassTone,L=null,clearTimeout(I.timer),zn=null,Dt=!1,m=null,h=null,Se()}},setTempo:b=>{i=b,c&&(b?c.dataset.glassTempo=b:delete c.dataset.glassTempo)}}}return ja(as);})();
