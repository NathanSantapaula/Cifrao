/* Onda que atravessa a tela (usada por onda.js). Código de terceiros, empacotado (esbuild) a partir de
   https://liquidglass.onemorethink.dev/r/sweep.json: dom-snapshot, glass-wave-model e glass-wave-renderer.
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
var OndaLib=(()=>{var ce=Object.defineProperty;var Ye=Object.getOwnPropertyDescriptor;var Ve=Object.getOwnPropertyNames;var Ke=Object.prototype.hasOwnProperty;var je=(t,e)=>{for(var r in e)ce(t,r,{get:e[r],enumerable:!0})},Ze=(t,e,r,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Ve(e))!Ke.call(t,n)&&n!==r&&ce(t,n,{get:()=>e[n],enumerable:!(a=Ye(e,n))||a.enumerable});return t};var Qe=t=>Ze(ce({},"__esModule",{value:!0}),t);var kt={};je(kt,{COVER_ZONE:()=>ne,WaveRenderer:()=>ue,defaultStyle:()=>Ge,drawDom:()=>De,duration:()=>be,lightStyle:()=>We,makeParticles:()=>He,newFront:()=>we,particleAt:()=>qe,rimLumps:()=>Ne,waveFront:()=>Oe});var Je=["TopLeft","TopRight","BottomRight","BottomLeft"];function Re(t,e,r){let a=t.borderRadius;if(a&&!a.includes("%")&&!a.includes(" ")&&!a.includes("/"))return Math.min(parseFloat(a)||0,e/2,r/2);let n=t.borderTopLeftRadius;return!n.includes("%")&&!n.includes(" ")&&n===t.borderTopRightRadius&&n===t.borderBottomRightRadius&&n===t.borderBottomLeftRadius?Math.min(parseFloat(n)||0,e/2,r/2):Je.map(o=>{let[s="0",h=s]=t[`border${o}Radius`].split(" ");return{x:Math.max(0,$(s,e)),y:Math.max(0,$(h,r))}})}var Ce=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),et=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(r=>({x:Math.max(0,r.x-e),y:Math.max(0,r.y-e)})),J=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function q(t,e){let r=[],a=0,n=0;for(let o=0;o<t.length;o++){let s=t[o];s==="("?a++:s===")"?a--:s===e&&a===0&&(r.push(t.slice(n,o)),n=o+1)}return r.push(t.slice(n)),r.map(o=>o.trim()).filter(Boolean)}var $=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function K(t,e){if(!t)return e/2;let r=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return r?e*Number(r[1])/100+(r[2]==="-"?-1:1)*Number(r[3]):/^-?[\d.]/.test(t)?$(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function de(t,e,r){let[a,n,o,s]=q(t," ");return s?[a==="right"?e-K(n,e):K(n,e),o==="bottom"?r-K(s,r):K(s,r)]:((a==="top"||a==="bottom"||n==="left"||n==="right")&&([a,n]=[n,a]),[K(a,e),K(n,r)])}var xe=new WeakMap;function Z(t,e=""){let r=xe.get(t);if(r&&r.key===e)return r.ok;let a=!1;try{let n=document.createElement("canvas");n.width=n.height=1;let o=n.getContext("2d",{willReadFrequently:!0});o&&(o.drawImage(t,0,0,1,1),o.getImageData(0,0,1,1),a=!0)}catch{}return xe.set(t,{key:e,ok:a}),a}var he=new WeakMap;function pe(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let r=he.get(t);if(!r){let a=r=new Set;he.set(t,a),t.addEventListener("load",()=>{he.delete(t),a.forEach(n=>n())},{once:!0})}return r.add(e),!1}var tt=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},ae=new Map;function Le(t){let e=ae.get(t);return e||(ae.size>200&&ae.clear(),e=new Image,tt(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,ae.set(t,e)),e}function ye(t,e,r,a,n,o,s){let h=s.objectFit,i=n.w,u=n.h;if(h!=="fill"){let p=Math.min(n.w/r,n.h/a),b=h==="cover"?Math.max(n.w/r,n.h/a):h==="none"?1:h==="scale-down"?Math.min(1,p):p;i=r*b,u=a*b}let[m,l]=de(s.objectPosition,n.w-i,n.h-u),d=Ce(o)||i>n.w+.5||u>n.h+.5;d&&(t.save(),t.beginPath(),t.roundRect(n.x,n.y,n.w,n.h,o),t.clip()),t.drawImage(e,n.x+m,n.y+l,i,u),d&&t.restore()}var Me=new WeakMap,Te=!1;function nt(t,e,r,a,n,o){if(Te)return;let s=`${r}|${o}|${Math.round(a.w)}x${Math.round(a.h)}`,h=Me.get(e);if(!h||h.key!==s){let i=e.cloneNode(!0),u=[e,...e.querySelectorAll("*")],m=[i,...i.querySelectorAll("*")];u.forEach((d,p)=>{let b=getComputedStyle(d),S=m[p];S.removeAttribute("class"),S.style.fill=b.fill,S.style.stroke=b.stroke,S.style.animation="none"}),i.setAttribute("xmlns","http://www.w3.org/2000/svg"),i.setAttribute("width",String(a.w)),i.setAttribute("height",String(a.h)),i.style.color=r;let l=new Image;l.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(i))}`,h={key:s,image:l},Me.set(e,h)}pe(h.image,n)&&(Z(h.image)?t.drawImage(h.image,a.x,a.y,a.w,a.h):Te=!0)}function Ee(t,e){let r=[];for(let a of t){let n=q(a," "),o=[];for(;n.length&&/^-?[\d.]+(%|px)$/.test(n[n.length-1]);)o.unshift(n.pop());if(!n.length)continue;let s=n.join(" ").replace(/currentcolor/gi,e);o.length||r.push({color:s,at:null,px:!1});for(let h of o)r.push({color:s,at:parseFloat(h),px:h.endsWith("px")})}return r.length>1?r:null}function ke(t,e){let r=/^url\((['"]?)(.*)\1\)$/.exec(t);if(r)return{kind:"url",src:r[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!a)return null;let n=!!a[1],o=q(a[3],","),s=o[0]??"",h=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),i=h===""&&s!=="";if(a[2]==="linear"){let b=Math.PI,S="",A=i;if(/^to\s/.test(h)){let R=/top/.test(h)?"t":/bottom/.test(h)?"b":"",f=/left/.test(h)?"l":/right/.test(h)?"r":"";R&&f?S=R+f:b={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[R||f]??Math.PI,A=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(h)){let R=parseFloat(h);b=h.endsWith("turn")?R*Math.PI*2:h.endsWith("grad")?R*Math.PI/200:h.endsWith("rad")?R:R*Math.PI/180,A=!0}let w=Ee(A?o.slice(1):o,e);return w&&{kind:"linear",repeating:n,stops:w,angle:b,corner:S}}let u=i||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(h),[m="",l="center"]=u?h.split(/\s*\bat\s+/):[],d=m.match(/-?[\d.]+(px|%)/g)??[],p=Ee(u?o.slice(1):o,e);return p&&{kind:"radial",repeating:n,stops:p,circle:/circle/.test(m)||d.length===1,extent:/(closest|farthest)-(side|corner)/.exec(m)?.[0]??"farthest-corner",size:d,at:l}}var ie=new Map;function rt(t){let e=t.backgroundImage,r=/currentcolor/i.test(e)?`${e}|${t.color}`:e,a=ie.get(r);return a||(ie.size>300&&ie.clear(),a=q(e,",").map(n=>ke(n,t.color)),ie.set(r,a)),a}function Ae(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let r=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return r?`${r[1]} / 0)`:t}function Pe(t,e,r,a=1){let n=t.map(m=>m.at===null?null:m.px?m.at/Math.max(e,1e-6):m.at/100);n[0]===null&&(n[0]=0),n[n.length-1]===null&&(n[n.length-1]=1);for(let m=1;m<n.length;m++){if(n[m]===null){let l=m;for(;n[l]===null;)l++;let d=n[m-1],p=Math.max(n[l],d);for(let b=m;b<l;b++)n[b]=d+(p-d)*(b-m+1)/(l-m+1)}n[m]=Math.max(n[m],n[m-1])}let o=[];t.forEach((m,l)=>{let d=n[l],p=t[l-1],b=t[l+1],S=!J(m.color),A=S&&!!p&&J(p.color),w=S&&!!b&&J(b.color);A&&o.push([d,Ae(p.color)]),w&&o.push([d,Ae(b.color)]),!A&&!w&&o.push([d,m.color])});let s=o[0][0],h=o[o.length-1][0],i=h-s;if(r&&i>1e-4){let m=Math.floor(-s/i),l=Math.ceil((a-s)/i)-m;if(l>200)return null;let d=o;o=[];for(let p=m;p<m+l;p++)for(let[b,S]of d)o.push([b+p*i,S]);s+=m*i,h=s+l*i}let u=Math.max(h-s,.02/Math.max(e,1e-6));return{from:s,to:s+u,stops:o.map(([m,l])=>[Math.min(1,Math.max(0,(m-s)/u)),l])}}function Be(t,e,r,a){if(e.kind==="linear"){let b=e.angle;if(e.corner){let g=Math.atan2(a,r);b={tr:g,br:Math.PI-g,bl:Math.PI+g,tl:-g}[e.corner]??g}let S=Math.sin(b),A=Math.cos(b),w=Math.abs(r*S)+Math.abs(a*A),R=Pe(e.stops,w,e.repeating);if(!R)return;let f=g=>r/2+S*w*(g-.5),c=g=>a/2-A*w*(g-.5),v=t.createLinearGradient(f(R.from),c(R.from),f(R.to),c(R.to));for(let[g,D]of R.stops)v.addColorStop(g,D);t.fillStyle=v,t.fillRect(0,0,r,a);return}let[n,o]=de(e.at,r,a),s=[Math.abs(n),Math.abs(r-n)],h=[Math.abs(o),Math.abs(a-o)],i=e.extent.startsWith("closest")?Math.min:Math.max,u=i(...s),m=i(...h);if(e.size.length?(u=$(e.size[0],r),m=e.size[1]?$(e.size[1],a):u):e.circle?u=m=e.extent.endsWith("corner")?Math.hypot(u,m):i(u,m):e.extent.endsWith("corner")&&(u*=Math.SQRT2,m*=Math.SQRT2),u<.01||m<.01)return;let l=Pe(e.stops,u,e.repeating,Math.hypot(Math.max(...s)/u,Math.max(...h)/m));if(!l)return;let d=Math.max(0,u*l.from),p=t.createRadialGradient(0,0,d,0,0,Math.max(u*l.to,d+.001));for(let[b,S]of l.stops)p.addColorStop(b,S);t.save(),t.translate(n,o),t.scale(1,m/u),t.fillStyle=p,t.fillRect(-n,-o*u/m,r,a*u/m),t.restore()}function at(t,e,r,a,n){let o=rt(e),s=q(e.backgroundSize,","),h=q(e.backgroundPosition,","),i=q(e.backgroundRepeat,",");for(let u=o.length-1;u>=0;u--){let m=o[u];if(!m)continue;let l=null,d=r.w,p=r.h;if(m.kind==="url"){if(l=Le(m.src),!pe(l,n)||!Z(l))continue;d=l.naturalWidth,p=l.naturalHeight}let b=s[u%s.length]??"auto";if(b==="cover"||b==="contain"){let T=(b==="cover"?Math.max:Math.min)(r.w/d,r.h/p);d*=T,p*=T}else{let[T="auto",C="auto"]=q(b," "),I=d/p;T!=="auto"&&(d=$(T,r.w)),C!=="auto"&&(p=$(C,r.h)),l&&T!=="auto"&&C==="auto"&&(p=d/I),l&&T==="auto"&&C!=="auto"&&(d=p*I)}if(!(d>=.5&&p>=.5))continue;let[S,A]=de(h[u%h.length]??"0% 0%",r.w-d,r.h-p),w=i[u%i.length]??"repeat",[R,f=R]=w.split(" "),c=w!=="repeat-y"&&R!=="no-repeat",v=w!=="repeat-x"&&f!=="no-repeat",g=r.x+S,D=r.y+A,M=c?Math.floor((a.x-g)/d):0,k=c?Math.floor((a.x+a.w-g-.01)/d):0,_=v?Math.floor((a.y-D)/p):0,B=v?Math.floor((a.y+a.h-D-.01)/p):0;if(!((k-M+1)*(B-_+1)>400))try{for(let T=_;T<=B;T++)for(let C=M;C<=k;C++)t.save(),t.translate(g+C*d,D+T*p),l?t.drawImage(l,0,0,d,p):Be(t,m,d,p),t.restore()}catch{t.restore()}}}function it(t,e,r,a,n,o,s,h){let i=e.textContent??"",u=i.replace(/\s+/g," ").trim();if(!u)return;h.selectNodeContents(e);let m=[...h.getClientRects()].filter(f=>f.width>.5);if(!m.some(s))return;let l=r.textTransform;l==="uppercase"?u=u.toLocaleUpperCase(o):l==="lowercase"?u=u.toLocaleLowerCase(o):l==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(f,c,v)=>c+v.toUpperCase()));let d=r.direction==="rtl";t.font=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=r.letterSpacing==="normal"?"0px":r.letterSpacing),t.direction=d?"rtl":"ltr",t.textAlign="left",t.fillStyle=r.color,t.textBaseline="alphabetic";let p=t.measureText("Hg\u0130\u015F"),b=p.fontBoundingBoxAscent,S=p.fontBoundingBoxDescent,A=t.measureText(" ").width,w=u.split(" "),R=0;m.forEach((f,c)=>{let v="";if(c===m.length-1)v=w.slice(R).join(" ");else for(;R<w.length;){let M=v?`${v} ${w[R]}`:w[R];if(v&&t.measureText(M).width>f.width+1)break;v=M,R++}if(!v||!s(f))return;let g=c===0&&!d&&/^\s/.test(i)&&f.width-t.measureText(v).width>A*.5?A:0,D=f.top-n+(f.height-(b+S))/2+b;t.fillText(v,f.left-a+g,D)})}var H;function ot(t,e,r,a){let n=t.getTransform(),o=n.a,s=n.d,h=Math.max(0,Math.floor(e.x*o+n.e)),i=Math.max(0,Math.floor(e.y*s+n.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*o+n.e))-h,m=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s+n.f))-i;if(u<1||m<1)return;let l=Math.ceil(a*o*3);H??=document.createElement("canvas"),H.width=u+2*l,H.height=m+2*l;let d=H.getContext("2d");d&&(d.imageSmoothingEnabled=!1,d.drawImage(t.canvas,h,i,u,m,l,l,u,m),d.drawImage(H,l,l,1,m,0,l,l,m),d.drawImage(H,l+u-1,l,1,m,l+u,l,l,m),d.drawImage(H,0,l,u+2*l,1,0,0,u+2*l,l),d.drawImage(H,0,l+m-1,u+2*l,1,0,l+m,u+2*l,l),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,r),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(h,i,u,m),t.filter=`blur(${a*o}px)`,t.drawImage(H,h-l,i-l),t.restore())}function st(t,e){let r=t.maskImage||t.webkitMaskImage;if(!r||r==="none"||!r.includes("gradient(")||q(r,",").length!==1)return null;let a=t.maskSize||"auto",n=t.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(n))return null;let s=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(r)?e.w:e.h,h=r.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(u,m,l,d)=>`${s*Number(m)/100+(l==="-"?-1:1)*Number(d)}px`);if(h.includes("calc("))return null;let i=ke(h,t.color);return i&&i.kind!=="url"?i:null}var lt=[],me=0;function ut(t,e,r,a){let n=t.getTransform(),o=Math.max(0,Math.floor(e.x*n.a+n.e)),s=Math.max(0,Math.floor(e.y*n.d+n.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*n.a+n.e))-o,i=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*n.d+n.f))-s;if(h<1||i<1)return;let u=lt[me]??=[document.createElement("canvas"),document.createElement("canvas")],m=u.map(p=>(p.width=h,p.height=i,p.getContext("2d"))),[l,d]=m;if(!l||!d)return void a();l.drawImage(t.canvas,o,s,h,i,0,0,h,i),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),me++;try{a()}finally{me--,t.restore()}d.drawImage(t.canvas,o,s,h,i,0,0,h,i);try{for(let[p,b]of[[l,"destination-out"],[d,"destination-in"]])p.globalCompositeOperation=b,p.setTransform(n.a,0,0,n.d,n.e-o+e.x*n.a,n.f-s+e.y*n.d),Be(p,r,e.w,e.h),p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(o,s,h,i),t.drawImage(u[0],o,s),t.globalCompositeOperation="lighter",t.drawImage(u[1],o,s),t.restore()}function ct(t,e){let r=t.position!=="static",a=(r||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return a?[a<0?0:3,a]:[r||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ht(t,e){if(!t||t==="none")return null;let r=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(r){let S=new Path2D;return S.addPath(new Path2D(r[1]),new DOMMatrix().translate(e.x,e.y)),S}let a=/^inset\((.*)\)$/s.exec(t);if(!a)return null;let[n,o=""]=a[1].split(/\s+round\s+/),s=(S,A)=>S.endsWith("%")?parseFloat(S)/100*A:parseFloat(S)||0,h=n.trim().split(/\s+/),i=s(h[0],e.h),u=s(h[1]??h[0],e.w),m=s(h[2]??h[0],e.h),l=s(h[3]??h[1]??h[0],e.w),d=Math.max(0,e.w-l-u),p=Math.max(0,e.h-i-m),b=new Path2D;return b.roundRect(e.x+l,e.y+i,d,p,Math.min(o?s(o.trim().split(/\s+/)[0],Math.min(d,p)):0,d/2,p/2)),b}var mt=["Top","Right","Bottom","Left"],j=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Fe=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,fe;function ft(t){if(fe?.of===t)return fe.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return fe={of:t,is:e},e}function De(t,e,r){let{origin:a,region:n,pinnedIn:o,skip:s,onStale:h,cacheKey:i=document.documentElement.className,found:u}=r,m=a.left,l=a.top,d=[],p=f=>!n||f.right>n.left&&f.left<n.right&&f.bottom>n.top&&f.top<n.bottom,b=ft(document.documentElement.lang),S=document.createRange(),A=(f,c,v=!1,g=getComputedStyle(f),D)=>{if(s?.(f))return;let M=g.display;if(M==="none"||g.visibility==="hidden")return;let k=c*Number(g.opacity);if(k<.01)return;let _=v||f===e?"":g.position;if(_==="fixed"||_==="sticky"){d.push({element:f,opacity:c}),u?.pinned.push(f);return}let B=()=>{let P=/flex|grid/.test(M),x=[];if(g.contentVisibility==="hidden")return;let G=f instanceof HTMLDetailsElement&&!f.open?f.querySelector(":scope > summary"):void 0;for(let L of f.childNodes){if(G!==void 0&&L!==G)continue;if(!(L instanceof Element)){x.push({node:L,childStyle:null,layer:1,z:0});continue}let E=getComputedStyle(L),F,z=E.position;if(z!=="fixed"&&z!=="sticky"&&E.display!=="contents"&&(F=L.getBoundingClientRect(),Fe(F)||!p(F)))continue;let[U,y]=ct(E,P);x.push({node:L,childStyle:E,layer:U,z:y,rect:F})}x.sort((L,E)=>L.layer-E.layer||L.z-E.z);for(let{node:L,childStyle:E,rect:F}of x)E?A(L,k,!1,E,F):L.nodeType===Node.TEXT_NODE&&(t.globalAlpha=k,it(t,L,g,m,l,b,p,S))};if(M==="contents"){B();return}let T=D??f.getBoundingClientRect();if(Fe(T)||!p(T))return;if(u){if(v)u.touched=!0;else if(!u.loose){let P=f.style;u.loose=g.animationName!=="none"||g.backgroundImage!=="none"&&g.backgroundAttachment.includes("fixed")||!!P&&!!(P.transform||P.translate||P.rotate||P.scale)}}let C={x:T.left-m,y:T.top-l,w:T.width,h:T.height},I=ht(g.clipPath,C);I&&(t.save(),t.clip(I));try{let P=st(g,C);P?ut(t,C,P,()=>R(f,g,T,C,k,B,M==="inline")):R(f,g,T,C,k,B,M==="inline")}finally{I&&t.restore()}},w=(f,c,v)=>{let g=f.backgroundClip!=="text",D=g?f.backgroundColor:"";if(g&&J(D)&&(t.beginPath(),t.roundRect(c.x,c.y,c.w,c.h,v()),t.fillStyle=D,t.fill()),g&&f.backgroundImage!=="none"){let M={...c};n&&(M.x=Math.max(c.x,n.left-m),M.y=Math.max(c.y,n.top-l),M.w=Math.min(c.x+c.w,n.right-m)-M.x,M.h=Math.min(c.y+c.h,n.bottom-l)-M.y);let k=f.backgroundAttachment.includes("fixed")?{x:-m,y:-l,w:innerWidth,h:innerHeight}:c;t.save(),t.beginPath(),t.roundRect(c.x,c.y,c.w,c.h,v()),t.clip(),at(t,f,k,M,h),t.restore()}if(f.borderWidth!=="0px"){let M=mt.map(x=>({width:parseFloat(f[`border${x}Width`])||0,line:f[`border${x}Style`],color:f[`border${x}Color`]})),[k,_,B,T]=M.map(x=>x.width),C=M.every(x=>x.width===k&&x.line===M[0].line&&x.color===M[0].color),I=[[c.x,c.y],[c.x+c.w,c.y],[c.x+c.w,c.y+c.h],[c.x,c.y+c.h]],P=[[c.x+T,c.y+k],[c.x+c.w-_,c.y+k],[c.x+c.w-_,c.y+c.h-B],[c.x+T,c.y+c.h-B]];M.forEach(({width:x,line:G,color:L},E)=>{if(!(!(x>0)||G==="none"||!J(L)||C&&E>0)){if(t.save(),t.beginPath(),C)t.roundRect(c.x+x/2,c.y+x/2,c.w-x,c.h-x,et(v(),x/2));else{let[F,z,U,y]=[I[E],I[(E+1)%4],P[(E+1)%4],P[E]];Ce(v())&&(t.roundRect(c.x,c.y,c.w,c.h,v()),t.clip(),t.beginPath());for(let[X,re]of[j(F,y),j(z,U),j(U,z),j(y,F)])t.lineTo(X,re);t.clip(),t.beginPath();let N=[(F[0]+y[0])/2,(F[1]+y[1])/2],O=[(z[0]+U[0])/2,(z[1]+U[1])/2];t.moveTo(...j(N,O)),t.lineTo(...j(O,N))}t.lineWidth=x,t.strokeStyle=L,t.setLineDash(G==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},R=(f,c,v,g,D,M,k)=>{let _,B=()=>_??=Re(c,v.width,v.height),T=/blur\(([\d.]+)px\)/.exec(c.backdropFilter);T&&ot(t,g,B(),Number(T[1])),t.globalAlpha=D;let C=k?f.getClientRects():void 0;if(C&&C.length>1){let P=(c.boxDecorationBreak||c.getPropertyValue("-webkit-box-decoration-break"))==="clone",x=c.direction==="rtl",G=0;for(let E of C)G+=E.width;let L=0;for(let E of C){let F={x:E.left-m,y:E.top-l,w:E.width,h:E.height};t.save(),t.beginPath(),t.rect(F.x,F.y,F.w,F.h),t.clip(),P||(F.x-=x?G-L-E.width:L,F.w=G),L+=E.width;let z;w(c,F,()=>z??=Re(c,F.w,F.h)),t.restore()}}else w(c,g,B);if(f instanceof SVGSVGElement){nt(t,f,c.color,g,h,i);return}if(f instanceof HTMLCanvasElement){f.width&&f.height&&Z(f)&&t.drawImage(f,g.x,g.y,g.w,g.h);return}if(f instanceof HTMLImageElement){let P=f.currentSrc||f.src;if(!P)return;let x=f.complete&&f.naturalWidth&&Z(f,P)?f:Le(P);pe(x,h)&&Z(x,P)&&ye(t,x,x.naturalWidth,x.naturalHeight,g,B(),c);return}if(f instanceof HTMLVideoElement){f.readyState>=2&&f.videoWidth&&Z(f,f.currentSrc)&&ye(t,f,f.videoWidth,f.videoHeight,g,B(),c);return}let I=f!==e&&c.overflow!=="visible"&&f!==document.body&&f!==document.documentElement;I&&(t.save(),t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,B()),t.clip()),M(),I&&t.restore()};A(e,1);for(let f=0;f<d.length;f++){if(o){let c=d[f].element.getBoundingClientRect();if(!(c.right>o.left&&c.left<o.right&&c.bottom>o.top&&c.top<o.bottom))continue}A(d[f].element,d[f].opacity,!0)}t.globalAlpha=1}var te={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};var ze={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function dt(t){for(let e in te)if(te[e]===t)return ze[e];return t}var Q={colour:.6,blur:.35,trail:.5};function We(t){let e={...t};return e.strength*=Q.colour,e.rimStrength*=Q.colour,e.hairlineOpacity*=Q.colour,e.gatherGlow*=Q.colour,e.blur*=Q.blur,e.blurBehind*=Q.trail,(t.palette===te.mono||t.palette===ze.mono)&&(e.hairlineOpacity=0),e.palette=dt(t.palette),e}function Ge(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:te.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:te.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function be(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function ve(t,e,r,a){let n=(o,s,h)=>{let i=1-o;return 3*i*i*o*s+3*i*o*o*h+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let s=0,h=1;for(let i=0;i<24;i++){let u=(s+h)/2;n(u,t,r)<o?s=u:h=u}return n((s+h)/2,e,a)}}var Ue=ve(.22,1,.36,1),ee=[.22,1,.36,1],Ie=Ue;function pt(t){let e=t.easeX1??.22,r=t.easeY1??1,a=t.easeX2??.36,n=t.easeY2??1;return e===.22&&r===1&&a===.36&&n===1?Ue:((e!==ee[0]||r!==ee[1]||a!==ee[2]||n!==ee[3])&&(ee=[e,r,a,n],Ie=ve(Math.min(Math.max(e,0),1),r,Math.min(Math.max(a,0),1),n)),Ie)}var _e=ve(.42,0,.58,1),W=(t,e,r)=>{let a=Math.min(Math.max((r-t)/(e-t),0),1);return a*a*(3-2*a)};function we(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var ne=60,gt=1.4,bt=.22,vt=.5,wt=100,St=.45,Rt=.2,xt=.55;function Oe(t,e,r,a,n,o,s){let h=be(n),i=Math.min(Math.max(t,0),1)*h,u=i-n.anticipation,m=W(0,Math.max(n.anticipation,.001),i),l=Math.min(Math.max(u/n.travel,0),1),d=pt(n)(l),p=n.type==="center",b=n.type==="horizontal",S=p?1:gt,A=e.x+e.w/2,w=e.y+e.h/2,R=Math.min(e.w,e.h)/2,f=b?e.h:e.w,c=p?0:Math.max(0,f/2-R),v=b?Math.PI/2:0,g=Math.cos(v),D=Math.sin(v),M=0;if(!p&&o){let O=b?o.y-w:o.x-A;M=Math.min(Math.max(O/Math.max(f/2,1),-1),1)}let k=M*f/2*n.orientation,_=M*n.orientation*St,B=v+_,T=W(0,.45,d),C=Math.cos(B),I=Math.sin(B),P=0;for(let O=0;O<4;O++){let X=(O&1?r:0)-A-k*g,re=(O&2?a:0)-w-k*D;P=Math.max(P,Math.hypot((C*X+I*re)*S,-I*X+C*re))}let x=P+(n.swell+ne)*S,G=1-W(Rt,xt,l),L=R+Math.max(n.launchGap,0),E=u<0?L+n.inhale*(1-m):L+(x+wt-L)*d,F=Math.min(vt*Math.max(n.gatherGlow,0),1),z=R-n.rimSoftness,U=P+(n.rimSoftness+n.swell)*S,y=s??we(),N=W(0,.1,d);return y.ox=A+k*N*g,y.oy=w+k*N*D,y.tilt=v+_*N,y.spine=c*(1-T),y.radius=E,y.moved=d,y.squash=1+(S-1)*W(0,.5,d),y.time=i,y.energy=W(0,.05,l)*G,y.swell=n.swell*W(0,.3,d),y.width=r,y.height=a,y.gravity=n.pull*m*(1-W(0,bt,u)),y.glow=u<0?F*m:(F+(1-F)*W(0,.07,l))*G,y.clearRadius=z+(U-z)*_e((u-n.linger)/Math.max(n.rimFade,.01)),y.hairClearRadius=z+(U-z)*_e((u-n.linger-n.hairlineLinger)/Math.max(n.hairlineFade,.01)),y.rim=n.rimStrength*W(0,.1,l)*(1-W(.9,1,i/h)),y.sparkle=W(0,Math.max(n.anticipation,.001)*.35,i),y.flying=Math.max(u,0),y.launched=u>0,y.hasCleared=E>x,y.ring=p,y.sideways=b,y.hold=p?R:0,y}var Y=7,yt=new Float32Array(Y*3),ge=(t,e,r)=>{let a=Math.sin(t*e+r)*43758.5453;return a-Math.floor(a)};function Ne(t,e,r,a,n){let o=Math.max(e/2-a,0),s=Math.max(r/2-a,0),h=4*(o+s+.5*Math.PI*a),i=yt;for(let u=0;u<Y;u++){let m=ge(u,12.9898,1.3),l=ge(u,78.233,4.1),d=ge(u,39.425,2.7),p=h*(u+.35*m)/Y+t*(-22+44*l)*(1+2*n),b=h/Y*(.2+.25*d),S=(.25+.3*n)*Math.sin(t*(1.1+1.2*m)*(1+n)+u*2.4);i[u*3]=p,i[u*3+1]=b,i[u*3+2]=(.2+2.6*l)*(1+S)}return i}var Mt=.22,Tt=.3,oe=(t,e,r)=>{let a=Math.sin(t*12.9898+e*78.233+r*37.719)*43758.5453;return a-Math.floor(a)};function He(t){let e=[];for(let r=0;r<Math.round(t.particleCount);r++){let a=r+1,n=s=>a*s%1,o=n(.5497004779);e.push({index:a,column:(n(.7548776662)*2-1)*.92,heading:n(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(n(.8191725134)),drift:15+50*n(.6710436067),sway:3+11*n(.4142135624),swayRate:2.5+3.5*n(.7320508076),twinkleRate:8+12*n(.2360679775),phase:n(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*n(.6457513111)),size:t.particleSize*(.55+.45*o*o),brightness:.3+.7*n(.6055512755),hop:.16+.14*n(.1231056256),hopOffset:n(.472135955)})}return e}function qe(t,e,r,a,n={x:0,y:0,a:0}){let o=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),s=t.brightness*(.7+.3*o),h=Math.min(Math.max(a.particleSpread,0),1),i=r.x+r.w/2,u=r.y+r.h/2;if(!e.launched){let f=e.time/t.hop+t.hopOffset,c=Math.floor(f),v=f-c,g=W(0,.25,v)*(1-W(.55,1,v)),D=1-W(a.anticipation*.75,a.anticipation,e.time),M=e.sparkle*g*D*s*a.gatherDots;if(e.ring){let y=oe(t.index,c,1)*2*Math.PI,N=Math.min(r.w,r.h)/2+a.particleGap+a.particleFlight,X=N+Math.max(a.particleReach-N,0)*oe(t.index,c,2)-a.particleFlight*v*v;return n.x=i+Math.cos(y)*X,n.y=u+Math.sin(y)*X,n.a=M,n}let k=(e.sideways?r.h:r.w)/2,_=(e.sideways?r.w:r.h)/2,B=(oe(t.index,c,1)*2-1)*(k+24),T=a.particleGap+a.particleFlight,C=T+Math.max(a.particleReach-T,0)*oe(t.index,c,2),I=Math.min(r.w,r.h)/2,P=_+C,x=Math.min(Math.max(B,-k+I),k-I),G=e.sideways?i+P:i+B,L=e.sideways?u+B:u-P,E=(e.sideways?i+_:i+x)-G,F=(e.sideways?u+x:u-_)-L,z=Math.max(Math.hypot(E,F),1),U=a.particleFlight*v*v;return n.x=G+E/z*U,n.y=L+F/z*U,n.a=M,n}let l=(1-W(t.life*.55,t.life,e.flying))*s,d=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let f=Math.min(r.w,r.h)/2,c=f+((e.radius-f)*t.pace+t.drift*e.flying)*h,v=Math.cos(t.heading),g=Math.sin(t.heading);return n.x=e.ox+v*c-g*d,n.y=e.oy+g*c+v*d,n.a=l,n}let p=Math.min(r.w,r.h)/2,b=1+Mt*e.moved*t.pace*h,S=t.column*(e.sideways?r.h:r.w)/2*b+d,A=(p+(e.radius-p)*t.pace*h)*(1-Tt*t.column*t.column)+t.drift*e.flying*h,w=Math.cos(e.tilt),R=Math.sin(e.tilt);return n.x=e.ox+w*S+R*A,n.y=e.oy+R*S-w*A,n.a=l,n}function se(t){let e=i=>{let u=i/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[r,a,n]=[e(t[0]),e(t[1]),e(t[2])],o=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*n),s=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*n),h=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*n);return[.2104542553*o+.793617785*s-.0040720468*h,1.9779984951*o-2.428592205*s+.4505937099*h,.0259040371*o+.7827717662*s-.808675766*h]}var Se=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Et=`#version 300 es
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
}`,At=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Pt=`#version 300 es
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
uniform vec3 uLumps[${Y}];
out vec4 outColor;

const float coverZone = ${ne.toFixed(1)};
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
  for (int i = 0; i < ${Y}; i++) {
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
}`,Ft=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Ct=`#version 300 es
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
}`;function Xe(t,e,r){let a=t.createShader(e);return t.shaderSource(a,r),t.compileShader(a),a}function le(t,e,r){let a=t.createProgram();t.attachShader(a,Xe(t,t.VERTEX_SHADER,e)),t.attachShader(a,Xe(t,t.FRAGMENT_SHADER,r)),t.bindAttribLocation(a,0,"aPos"),t.bindAttribLocation(a,0,"aDot"),t.linkProgram(a);let n=new Map;return{p:a,loc:s=>(n.has(s)||n.set(s,t.getUniformLocation(a,s)),n.get(s))}}var Lt=["uC0","uC1","uC2","uR0","uR1","uR2"],V=7;function $e(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var ue=class{constructor(e,r={}){this.canvas=e;this.alpha=!!r.alpha;let a=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!a,this.gl=a,!a){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=le(a,Se,Pt),this.blur=le(a,Se,Et),this.copy=le(a,Se,At),this.dot=le(a,Ft,Ct),this.quad=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW),this.dots=a.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}state(){if(this.lost)return-1;let e=this.gl,r=[this.main,this.blur,this.copy,this.dot],a=e.getExtension("KHR_parallel_shader_compile");return a&&!r.every(n=>e.getProgramParameter(n.p,a.COMPLETION_STATUS_KHR))?0:r.every(n=>e.getProgramParameter(n.p,e.LINK_STATUS))?1:-1}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,r,a,n=!1){let o=this.gl,s=o.createTexture();return o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,e,r,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,n?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),n&&o.generateMipmap(o.TEXTURE_2D),s}target(e,r){let a=this.gl,n=this.texture(e,r),o=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,n,0),{tex:n,fb:o,w:e,h:r}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let r=this.gl;r.useProgram(e.p),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.drawArrays(r.TRIANGLE_STRIP,0,4)}blurred(e,r,a,n,o){let s=this.gl,h=r/this.sizePt.w,i=n*h,u=Math.max(1,Math.round(i/5)),m=Math.max(1,Math.round(r/u)),l=Math.max(1,Math.round(a/u)),d=o;(!d||d.w!==m||d.h!==l)&&(this.drop(d),d=this.target(m,l));let p=this.scratch(m,l);s.viewport(0,0,m,l),s.bindFramebuffer(s.FRAMEBUFFER,d.fb),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,e),s.useProgram(this.copy.p),s.uniform1i(this.copy.loc("uTex"),0),s.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);let b=i/u;return s.useProgram(this.blur.p),s.uniform1i(this.blur.loc("uTex"),0),s.uniform1f(this.blur.loc("uSigma"),Math.max(b,.01)),s.bindFramebuffer(s.FRAMEBUFFER,p.fb),s.bindTexture(s.TEXTURE_2D,d.tex),s.uniform2f(this.blur.loc("uStep"),1/m,0),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,d.fb),s.bindTexture(s.TEXTURE_2D,p.tex),s.uniform2f(this.blur.loc("uStep"),0,1/l),this.quadDraw(this.blur),s.bindFramebuffer(s.FRAMEBUFFER,null),d}scratches=new Map;scratch(e,r){let a=`${e}x${r}`,n=this.scratches.get(a);return n||(n=this.target(e,r),this.scratches.set(a,n)),n}setScreen(e,r,a,n,o="content"){if(!this.ok)return;let s=this.gl,{w:h,h:i}=$e(e);this.sizePt.w=r,this.sizePt.h=a;let u=this.screens[o];u&&(u.w!==h||u.h!==i)&&(this.dropScreen(u),u=null),u?(s.bindTexture(s.TEXTURE_2D,u.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e),s.generateMipmap(s.TEXTURE_2D)):u={sharp:this.texture(h,i,e,!0),near:null,far:null,w:h,h:i},u.near=this.blurred(u.sharp,u.w,u.h,V,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(n,V),u.far),this.screens[o]=u,this.farBlur=n}setSize(e,r){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(r,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,r,a,n){if(!this.ok)return;let o=this.screens[e];if(!o)return;let{w:s,h}=$e(r);if(a<0||n<0||a+s>o.w||n+h>o.h)return;let i=this.gl;i.bindTexture(i.TEXTURE_2D,o.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texSubImage2D(i.TEXTURE_2D,0,a,n,i.RGBA,i.UNSIGNED_BYTE,r),i.generateMipmap(i.TEXTURE_2D)}reblur(e){if(!this.ok)return;let r=this.screens[e];r&&(r.near=this.blurred(r.sharp,r.w,r.h,V,r.near),r.far=this.blurred(r.sharp,r.w,r.h,Math.max(this.farBlur,V),r.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let r of[this.screens.content,this.screens.revealed])r&&(r.far=this.blurred(r.sharp,r.w,r.h,Math.max(e,V),r.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,r,a,n,o={}){if(!this.ok)return;let s=this.screens.content;if(!s&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let h=o.same?s:this.screens.revealed??s,i=this.gl,u=this.canvas.width,m=this.canvas.height;i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,u,m),i.disable(i.BLEND);let l=this.main;i.useProgram(l.p);let d=s?null:this.blankTexture();for(let c=0;c<6;c++){let v=c<3?s:h,g=v?c%3===0?v.sharp:c%3===1?v.near.tex:v.far.tex:d;i.activeTexture(i.TEXTURE0+c),i.bindTexture(i.TEXTURE_2D,g),i.uniform1i(l.loc(Lt[c]),c)}i.uniform2f(l.loc("uSize"),this.sizePt.w,this.sizePt.h),i.uniform2f(l.loc("uPx"),u,m);let p=!!e;if(i.uniform1i(l.loc("uLive"),p?1:0),!e){i.uniform1i(l.loc("uRevealed"),0),this.quadDraw(l);return}let b=s?Math.min(Math.max(o.gain??1,0),1):0,S=e.energy*b,A=e.gravity*b,w=this.field;w[0]=e.ox,w[1]=e.oy,w[2]=e.spine,w[3]=e.radius,w[4]=e.squash,w[5]=e.time,w[6]=S,w[7]=e.swell,w[8]=e.width,w[9]=e.height,w[10]=A,w[11]=e.glow,w[12]=e.clearRadius,w[13]=e.rim,w[14]=e.tilt,w[15]=e.ring?1:0,w[16]=e.hold,w[17]=e.launched?1:0,w[18]=e.hairClearRadius,i.uniform1fv(l.loc("uF"),w);let R=S>0;i.uniform1i(l.loc("uContent"),e.hasCleared?0:1),i.uniform1i(l.loc("uRevealed"),e.launched?1:0),i.uniform1i(l.loc("uLens"),R||A>0?1:0),i.uniform1i(l.loc("uSame"),o.same||h===s?1:0),i.uniform1i(l.loc("uRound"),o.round?1:0),i.uniform1f(l.loc("uFloor"),Math.min(Math.max(o.floor??(this.alpha?0:1),0),1)),i.uniform1f(l.loc("uRelease"),Math.max(o.release??0,0)),i.uniform1f(l.loc("uAmplitude"),r.amplitude),i.uniform1f(l.loc("uLensWidth"),r.lensWidth),i.uniform1f(l.loc("uAberration"),r.aberration),i.uniform1f(l.loc("uBlur"),R?Math.max(r.blur,V):0),i.uniform1f(l.loc("uBlurAhead"),r.blurAhead),i.uniform1f(l.loc("uBlurBehind"),r.blurBehind),i.uniform1f(l.loc("uNear"),V);let f=Math.min(r.palette.colors.length,9);if(this.palKey!==r.palette){this.palKey=r.palette;for(let c=0;c<f;c++)this.pal.set(se(r.palette.colors[c]),c*3);this.ahead.set(se(r.palette.ahead)),this.behind.set(se(r.palette.behind))}if(i.uniform3fv(l.loc("uPal"),this.pal),i.uniform1i(l.loc("uPalCount"),Math.max(f,1)),i.uniform3fv(l.loc("uAhead"),this.ahead),i.uniform3fv(l.loc("uBehind"),this.behind),i.uniform1f(l.loc("uLead"),r.lead),i.uniform1f(l.loc("uTail"),r.tail),i.uniform1f(l.loc("uStrength"),r.strength),i.uniform1f(l.loc("uRimWidth"),r.rimWidth),i.uniform1f(l.loc("uRimSoftness"),r.rimSoftness),i.uniform1f(l.loc("uCorner"),r.cornerRadius),i.uniform1f(l.loc("uUneven"),r.rimUnevenness),i.uniform1f(l.loc("uPulse"),r.rimPulse),i.uniform1f(l.loc("uHairW"),r.hairlineWidth),i.uniform1f(l.loc("uHairO"),r.hairlineOpacity),i.uniform1f(l.loc("uHairWhite"),r.hairlineWhite),i.uniform1f(l.loc("uLight"),o.light?1:0),i.uniform1f(l.loc("uCore"),o.core??(o.light?0:1)),i.uniform3fv(l.loc("uLumps"),a),this.quadDraw(l),n&&n.count>0){let c=this.dot;i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.useProgram(c.p),i.uniform2f(c.loc("uSize"),this.sizePt.w,this.sizePt.h);let v=u/this.sizePt.w;i.uniform1f(c.loc("uScale"),v),i.uniform1f(c.loc("uLight"),o.light?1:0),i.uniform1f(c.loc("uPoint"),Math.ceil((r.particleSize+1)*v)+2),i.bindBuffer(i.ARRAY_BUFFER,this.dots),this.dotsSize<n.data.length&&(i.bufferData(i.ARRAY_BUFFER,n.data.byteLength,i.DYNAMIC_DRAW),this.dotsSize=n.data.length),i.bufferSubData(i.ARRAY_BUFFER,0,n.data,0,n.count*3),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.drawArrays(i.POINTS,0,n.count),i.disable(i.BLEND)}}prime(e,r,a,n,o={}){if(!this.ok)return;let s=this.gl;s.enable(s.SCISSOR_TEST),s.scissor(0,0,1,1),this.render(e,r,a,n,o),s.disable(s.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let r of this.scratches.values())this.drop(r);this.scratches.clear();for(let r of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(r.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};return Qe(kt);})();
