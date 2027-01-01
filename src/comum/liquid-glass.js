(()=>{var nt,wr,li,to,wa,Yo,_r,qo,Mr,Ea,_a,Er,Oo=Symbol.for("pv"),jo={},Ko=[],ui=/^m(i|n|o|s|text|space)$/,Sa=Array.isArray,Ta=Ko.slice,co=Object.assign;function uo(t){t&&t.parentNode&&t.remove()}function oo(t,e,n){var a,s,r,i={},l=arguments.length;for(r in e)r=="key"?a=e[r]:r=="ref"&&typeof t!="function"?s=e[r]:i[r]=e[r];return l>2&&(i.children=l>3?Ta.call(arguments,2):n),Do(t,i,a,s,null)}function Do(t,e,n,a,s){var r={type:t,props:e,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Oo,__v:s||++wr,__i:-1,__u:0};return!s&&nt.vnode&&nt.vnode(r),r}function bn(t){return t.children}function no(t,e){this.props=t,this.context=e,this.__g=0}function fo(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&fo(t.__,t.__i+1)}function Ma(t){(8&t.__g||(t.__g|=8,to.push(t),Yo++))&&wa==nt.debounceRendering||((wa=nt.debounceRendering)||queueMicrotask)(Sr)}function Sr(){try{for(var t,e,n,a,s,r,i,l=1;to.length;)if(nt.__k&&nt.__k(),to.length>l&&to.sort(_r),t=to.shift(),l=to.length,t&&8&t.__g&&(s=t.__P)&&(a=(e=t.__v).__e,r=[],i=[],(n=co({constructor:Oo},e)).__v=e.__v+1,nt.vnode&&nt.vnode(n),Ca(s,n,e,t.__n,s.namespaceURI,32&e.__u?[a]:null,r,a||fo(e),32&e.__u,i),n.__v=e.__v,n.__.__k[n.__i]=n,kr(r,n,i),e.__=e.__e=null,n.__e!=a))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(d){return d&&(n.__e=d.__e)})}finally{(Yo=to.length)&&(wa||queueMicrotask)(Sr)}}function Tr(t,e,n,a,s,r,i,l,d,g,c){var h,p,m,_,O,L,B,C=a.__k||Ko;for(Sa(e)||(e=[e]),d=ci(n,e,C,d,L=e.length),h=0;h<L;h++)(m=n.__k[h])!=null&&(p=~m.__i&&C[m.__i]||jo,m.__i=h,B=Ca(t,m,p,s,r,i,l,d,g,c),_=m.__e,(p.ref!=m.ref||8&p.__u)&&(p.ref&&ka(p.ref,null,m,p),m.ref&&c.push(m.ref,m.__c||_,m)),O=O||_,!(4&m.__u)||m.__v&&d&&d==p.__e&&typeof m.type=="function"?typeof m.type=="function"&&B!==void 0?d=B:_&&(d=_.nextSibling):d=Rr(m,d,t,!p.__v),p.__&&(p.__=p.__e=null),m.__u&=-21);return n.__e=O,d}function ci(t,e,n,a,s){var r,i,l,d,g,c,h,p,m,_=n.length,O=_,L=0,B=0,C=t.__k=Array(s);for(r=0;r<s;r++)(i=e[r])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=C[r]=Do(null,i):Sa(i)?i=C[r]=Do(bn,{children:i}):i.constructor===Oo&&i.__b?i=C[r]=Do(i.type,i.props,i.key,i.ref,i.__v):C[r]=i,d=r+L,i.__=t,i.__b=t.__b+1,l=null,~(g=i.__i=di(i,n,d,O))&&(O--,(l=n[g])&&(l.__u|=2)),l&&l.__v?(i.__u|=16,g==d-1?L--:g==d+1?L++:g!=d&&(g>d?L--:L++,B=1)):(~g||(s>_?L--:s<_&&L++),typeof i.type!="function"&&(i.__u|=4))):C[r]=null;if(B){for(c=[],h=[],r=0;r<s;r++)if((i=C[r])&&16&i.__u){for(L=0,p=c.length;L<p;)c[m=L+p>>1]<i.__i?L=m+1:p=m;c[L]=i.__i,h[r]=L+1}for(L=c.length;r--;)h[r]&&(h[r]==L?L--:C[r].__u|=4)}if(O)for(r=0;r<_;r++)!(l=n[r])||2&l.__u||(l.__e==a&&(a=fo(l)),La(l,l));return a}function Rr(t,e,n,a){var s,r,i,l,d;if(typeof t.type=="function"){if(t.props.__P)return e;if(s=t.__k)for(r=0;r<s.length;r++)(i=s[r])&&(i.__=t,e=Rr(i,e,n,!1));return e}for(e&&!e.parentNode&&(e=fo(t))&&!e.parentNode&&(e=null),l=t.__e,d=e;d&&d.nodeType==8;)d=d.nextSibling;for(l!=d&&(!a&&n.moveBefore&&l.parentNode?n.moveBefore(l,e):n.insertBefore(l,e||null)),e=l;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Ra(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(Sa(t)?t.some(function(n){Ra(n,e)}):e.push(t)),e}function di(t,e,n,a){var s,r=t.key,i=t.type,l=e[n],d=l&&!(2&l.__u);if(l===null&&r==null||d&&r==l.key&&i==l.type)return n;if(a>(d?1:0)){for(s=n-1;s>=0;s--)if((l=e[s])&&!(2&l.__u)&&r==l.key&&i==l.type)return s;for(s=n+1;s<e.length;s++)if((l=e[s])&&!(2&l.__u)&&r==l.key&&i==l.type)return s}return-1}function yr(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function $o(t,e,n,a,s){var r,i;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)n&&e in n||yr(t.style,e);if(n)for(e in n)a&&n[e]===a[e]||yr(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof a=="function"||(i=_a[e]||(_a[e]=fi(e)),(t.__a||(t.__a={}))[e]=Ea,r=e!=(e=e.replace(Mr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,i,r):t.removeEventListener(e,i,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function fi(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[qo]==null)e[qo]=Ea++;else if(e[qo]<this.__a[t])return;return n(nt.event?nt.event(e):e)}}}function Ca(t,e,n,a,s,r,i,l,d,g){var c,h,p,m,_,O,L,B,C,T,R,pe,oe,ye,be,Fe,Te,b,S=e.type;if(e.constructor!==Oo)return null;128&n.__u&&(d=32&n.__u,c=n.__c.__z)&&(e.__u|=d,h=r=[],c.nodeType==8?l=Vo(c,r):r.push(c),l=r[0]||l),(c=nt.__b)&&c(e);e:if(typeof S=="function"){p=i.length;try{if(B=e.props,C=(c=S.prototype)&&c.render,T=(c=S.contextType)&&a[c.__c],R=c?T?T.props.value:c.__:a,(m=n.__c)?(e.__c=m,2&m.__g&&(m.__g|=1)):(C?e.__c=m=new S(B,R):(e.__c=m=new no(B,R),m.constructor=S,m.render=mi),T&&T.sub(m),m.state||(m.state={}),m.__n=a,m.__g|=8,m.__h=[],m.__k=[]),C&&(m.__s||(m.__s=m.state),S.getDerivedStateFromProps&&(m.__s==m.state&&(m.__s=co({},m.__s)),co(m.__s,S.getDerivedStateFromProps(B,m.__s)))),_=m.props,O=m.state,m.__v=e,n.__c){if(B!==_&&C&&!S.getDerivedStateFromProps&&m.componentWillReceiveProps&&m.componentWillReceiveProps(B,R),e.__v==n.__v&&!(8&m.__g)||!(4&m.__g)&&m.shouldComponentUpdate&&m.shouldComponentUpdate(B,m.__s,R)===!1){e.__v!=n.__v&&(m.props=B,m.state=m.__s,m.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(E){E&&(E.__=e)}),Ko.push.apply(m.__h,m.__k),m.__k=[],m.__h.length&&i.push(m),l=fo(n);break e}m.componentWillUpdate&&m.componentWillUpdate(B,m.__s,R),C&&m.componentDidUpdate&&m.__h.push(function(){m.componentDidUpdate(_,O,L)})}else C&&!S.getDerivedStateFromProps&&m.componentWillMount&&m.componentWillMount(),C&&m.componentDidMount&&m.__h.push(m.componentDidMount);m.context=R,m.props=B,m.__P=t,m.__g&=-5,pe=nt.__r,oe=C?1:25;do m.__g&=-9,pe&&pe(e),c=m.render(m.props,m.state=m.__s,m.context);while(8&m.__g&&--oe);C&&(Ko.push.apply(m.__h,m.__k),m.__k=[]),m.state=m.__s,m.getChildContext&&(a=co({},a,m.getChildContext())),C&&n.__c&&m.getSnapshotBeforeUpdate&&(L=m.getSnapshotBeforeUpdate(_,O)),ye=c&&c.type===bn&&c.key==null?c.props.children:c,B.__P&&(c=l,s=(t=B.__P).namespaceURI,d=r=null,n.props&&n.props.__P!=t&&(n.__k.some(function(E){E&&La(E,E)}),n.__k=null),l=n.__k&&fo(n,0)),l=Tr(t,ye,e,n,a,s,r,i,l,d,g),B.__P&&(e.__e=null,l=c),e.__u&=-161,h&&h.some(uo),m.__h.length&&i.push(m),1&m.__g&&(m.__g&=-4)}catch(E){if(i.length=p,e.__v=null,d||r)if(E&&E.then){if(e.__u|=128|d,r){for(~(Te=r.indexOf(l||void 0))||(Te=r.length);(b=r[Te-1])&&b.nodeType==8;)Te--;for(;Te<r.length;Te++)if(b=r[Te])if(r[Te]=null,be){if(b==Fe)break}else{if(b.nodeType!=8)break;b.data.startsWith("$s")&&(Fe=Vo(be=b))}}if(!be){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;be=l}(c=Vo(be=e.__c.__z||(e.__c.__z=be)))?(e.__e=be,l=c):e.__e=l,l=l&&l.nextSibling}else r&&r.some(uo);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(J){J&&(J.__=e)}),E&&E.then||Cr(e),(c=n.__c)&&c.__v!=e&&((e.__c=c).__v=e),nt.__e(E,e,n)}}else l=e.__e=hi(n.__e,e,n,a,s,r,i,d,g,t);return(c=nt.diffed)&&c(e),l}function Vo(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Cr(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Cr))}function kr(t,e,n){for(var a=0;a<n.length;)ka(n[a++],n[a++],n[a++]);nt.__c&&nt.__c(e,t),t.some(function(s){try{t=s.__h,s.__h=[],t.some(function(r){r.call(s)})}catch(r){nt.__e(r,s.__v)}})}function hi(t,e,n,a,s,r,i,l,d,g){var c,h,p,m,_,O,L,B,C=n.props||jo,T=e.props,R=e.type;if(R=="svg"?s="http://www.w3.org/2000/svg":R=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((_=r[c])&&(R?_.localName==R:_.nodeType==3)){t=_,r[c]=null;break}}if(!t){if(B=g.ownerDocument||document,!R)return B.createTextNode(T);t=B.createElementNS(s,R,T.is?T:g),l&&(nt.__m&&nt.__m(e,r),l=!1),r=null}if(R){if(g=R=="template"&&t.content||t,r=R=="textarea"&&T.defaultValue!=null?null:r&&Ta.call(g.childNodes),!l&&r)for(C={},c=0;c<t.attributes.length;c++)C[(_=t.attributes[c]).name]=_.value;for(c in C)_=C[c],c=="dangerouslySetInnerHTML"?p=_:c=="children"||c in T||c=="value"&&"defaultValue"in T||c=="checked"&&"defaultChecked"in T||$o(t,c,null,_,s);for(c in T)_=T[c],c=="children"?m=_:c=="dangerouslySetInnerHTML"?h=_:c=="value"?O=_:c=="checked"?L=_:l&&typeof _!="function"||C[c]===_||$o(t,c,_,C[c],s);h?(l||p&&(h.__html==p.__html||h.__html==t.innerHTML)||(t.innerHTML=h.__html),e.__k=[]):(p&&(t.textContent=""),(R=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&ui.test(R))&&(s="http://www.w3.org/1999/xhtml"),Tr(g,m,e,n,a,s,r,i,r?r[0]:n.__k&&fo(n,0),l,d),r&&r.some(uo)),l&&R!="textarea"||(c="value",R=="progress"&&O==null?t.removeAttribute(c):O==null||O===t[c]&&(R!="progress"||O)||$o(t,c,O,C[c],s),c="checked",L!=null&&L!=t[c]&&$o(t,c,L,C[c],s))}else C===T||l&&t.data==T||(t.data=T);return t}function ka(t,e,n,a){try{typeof t=="function"?e?e.__x=t(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(s){nt.__e(s,n)}}function La(t,e,n){var a,s,r,i;if(nt.unmount&&nt.unmount(t),!(a=t.ref)||a.current&&a.current!=t.__e||ka(a,null,e,t),a=t.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(l){nt.__e(l,e)}a.__P=a.__n=null}if(a=t.__k)for(i=0;i<a.length;i++)a[i]&&La(a[i],e,typeof t.type!="function"||n&&!t.props.__P);n||((a=t.__c)&&(a=a.__z)&&(s=Vo(a,r=[]))&&(a==t.__e&&r.some(uo),uo(s),uo(a)),uo(t.__e)),t.__e=t.__c=t.__=null}function mi(t,e,n){return this.constructor(t,n)}function In(t,e){var n,a,s,r;nt.__&&nt.__(t,e),e.nodeType==9&&(e=e.documentElement),a=(n=t&&32&t.__u)?null:e.__k,e.__k=Do(bn,{children:[t]}),s=[],r=[],Ca(e,e.__k,a||jo,jo,e.namespaceURI,a?null:e.firstChild?Ta.call(e.childNodes):null,s,a?a.__e:e.firstChild,n,r),kr(s,e.__k,r),e.__k.props.children=null}function vo(t){function e(n){var a,s;return this.getChildContext||(a=new Set,(s={})[e.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&a.forEach(function(i){i.__g|=4,Ma(i)})},this.sub=function(r){a.add(r);var i=r.componentWillUnmount;r.componentWillUnmount=function(){a.delete(r),i&&i.call(r)}}),n.children}return e.__c="__cC"+Er++,e.__=t,e.Provider=(e.Consumer=function(n,a){return n.children(a)}).contextType=e,e}nt={__e:function(t,e,n,a){for(var s,r,i;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((i=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(t)),s.componentDidCatch&&(s.componentDidCatch(t,a||{}),i=1),i&&8&s.__g)return void(s.__g|=2)}catch(l){t=l}}throw Yo=0,t}},wr=0,li=function(t){return t!=null&&t.constructor===Oo},no.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=co({},this.state)),typeof t=="function"&&(t=t(co({},n),this.props)),t&&(co(n,t),this.__v&&(e&&this.__k.push(e),Ma(this)))},no.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),Ma(this))},no.prototype.render=bn,to=[],Yo=0,_r=function(t,e){return t.__v.__b-e.__v.__b},qo=Symbol(),Mr=/(PointerCapture)$|Capture$/i,Ea=0,_a={},Er=0;var Gr,Yn,Lr,pi=Object.is,Fa=0,Hr=[],Jo=[],dn=nt,Fr=dn.__r,Pr=dn.diffed,Ar=dn.__c,Br=dn.unmount;function Aa(t){var e=Gr++;dn.__h&&dn.__h(Yn,e,Fa||t),Fa=0;var n=Yn.__H||(Yn.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function Cn(t,e){var n=Aa(3);!dn.__s&&Ir(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,Yn.__H.__h.push(n))}function Zt(t){return Fa=5,Zo(function(){return{current:t}},[])}function Zo(t,e){var n=Aa(7);return Ir(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function Ba(t){var e=Yn.context[t.__c],n=Aa(9);return n.c=t,e?(n.__==null&&(n.__=!0,e.sub(Yn)),e.props.value):t.__}function Nr(t){for(var e,n=[],a=function(){try{Go(e)}catch(s){t?dn.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},n.push(e))}};e=Jo.shift();)a();Jo=n}function gi(){var t;do for(Nr(1);t=Hr.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(Go),e.__h.some(Pa),e.__h=[]}catch(n){e.__h=[],dn.__e(n,t.__v)}}while(Jo.length)}dn.__k=Nr,dn.__r=function(t){Fr&&Fr(t);var e=t.__c,n=e.__H;n&&(Yn==e?e.__h=[]:(n.__h.some(Go),n.__h.some(Pa)),n.__h=[],n.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})),Yn=e,Gr=0},dn.diffed=function(t){Pr&&Pr(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Or(Hr.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),Yn=null},dn.__c=function(t,e){e.some(function(n){try{n.__h.some(Go),n.__h=n.__h.filter(function(a){return!a.__||Pa(a)})}catch(a){n.__h=[function(){throw a}]}}),Ar&&Ar(t,e)},dn.unmount=function(t){Br&&Br(t);var e,n,a=t.__c;a&&a.__H&&(a.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,Or(Jo.push(s))}else Go(s)}catch(r){e=r}}),a.__H=void 0,e&&dn.__e(e,a.__v))};var Dr=typeof requestAnimationFrame=="function";function bi(t){var e=function(){clearTimeout(n),Dr&&cancelAnimationFrame(a),setTimeout(t)},n=setTimeout(e,35),a=Dr&&requestAnimationFrame(e)}function Or(t){t!=1&&Lr==dn.requestAnimationFrame||((Lr=dn.requestAnimationFrame)||bi)(gi)}function Go(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function Pa(t){t.__c=t.__()}function Ir(t,e){return!t||t.length!=e.length||e.some(function(n,a){return!pi(n,t[a])})}var zr=Object.assign;var wi=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var _i=Symbol.for("react.element"),Mi=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ei=/[A-Z0-9]/g,Si=typeof document<"u";var Ti=function(t){return/fil|che|rad/.test(t)};no.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(no.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Ur=nt.event;nt.event=function(t){return Ur&&(t=Ur(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Ri={configurable:!0,get:function(){return this.class}},Wr=nt.vnode;nt.vnode=function(t){if(typeof t.type=="string")(function(a){var s=a.props,r=a.type,i={},l=r.indexOf("-")==-1;for(var d in s){var g=s[d];if(!(d=="value"&&"defaultValue"in s&&g==null||Si&&d=="children"&&r=="noscript"||d=="class"||d=="className")){if(d=="style"&&g&&g.constructor==Object){var c=void 0;for(var h in g)typeof g[h]!="number"||wi.test(h)||(c||(c=g=zr({},g)),g[h]+="px")}else if(d=="defaultValue"&&"value"in s&&s.value==null)d="value";else if(d=="download"&&g===!0)g="";else if(d=="translate"&&g==="no")g=!1;else if(d[0]=="o"&&d[1]=="n"){var p=d.toLowerCase();p=="ondoubleclick"?d="ondblclick":p!="onchange"||r!="input"&&r!="textarea"||Ti(s.type)?p=="onfocus"?d="onfocusin":p=="onblur"&&(d="onfocusout"):p=d="oninput",p=="oninput"&&i[d=p]&&(d="oninputCapture")}else l&&d!="children"&&Mi.test(d)?d=d.replace(Ei,"-$&").toLowerCase():g===null&&(g=void 0);i[d]=g}}r=="select"&&(function(m,_){var O=_.defaultValue!=null?_.defaultValue:_.multiple&&Array.isArray(_.value)?_.value:null;O!=null&&(_.value=Ra(m.children).forEach(function(L){L.props.selected=_.multiple?O.indexOf(L.props.value)!=-1:O==L.props.value}))})(s,i),s.class&&!s.className?(i.class=s.class,Object.defineProperty(i,"className",Ri)):s.className&&(i.class=i.className=s.className),a.props=i})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=zr({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=_i,Wr&&Wr(t)};var Ci=["TopLeft","TopRight","BottomRight","BottomLeft"];function Xr(t,e,n){let a=t.borderRadius;if(a&&!a.includes("%")&&!a.includes(" ")&&!a.includes("/"))return Math.min(parseFloat(a)||0,e/2,n/2);let s=t.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===t.borderTopRightRadius&&s===t.borderBottomRightRadius&&s===t.borderBottomLeftRadius?Math.min(parseFloat(s)||0,e/2,n/2):Ci.map(r=>{let[i="0",l=i]=t[`border${r}Radius`].split(" ");return{x:Math.max(0,ho(i,e)),y:Math.max(0,ho(l,n))}})}var es=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),ki=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(n=>({x:Math.max(0,n.x-e),y:Math.max(0,n.y-e)})),Mo=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function jn(t,e){let n=[],a=0,s=0;for(let r=0;r<t.length;r++){let i=t[r];i==="("?a++:i===")"?a--:i===e&&a===0&&(n.push(t.slice(s,r)),s=r+1)}return n.push(t.slice(s)),n.map(r=>r.trim()).filter(Boolean)}var ho=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function yo(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?ho(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Ha(t,e,n){let[a,s,r,i]=jn(t," ");return i?[a==="right"?e-yo(s,e):yo(s,e),r==="bottom"?n-yo(i,n):yo(i,n)]:((a==="top"||a==="bottom"||s==="left"||s==="right")&&([a,s]=[s,a]),[yo(a,e),yo(s,n)])}var $r=new WeakMap;function _o(t,e=""){let n=$r.get(t);if(n&&n.key===e)return n.ok;let a=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let r=s.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(t,0,0,1,1),r.getImageData(0,0,1,1),a=!0)}catch{}return $r.set(t,{key:e,ok:a}),a}var Da=new WeakMap;function Na(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=Da.get(t);if(!n){let a=n=new Set;Da.set(t,a),t.addEventListener("load",()=>{Da.delete(t),a.forEach(s=>s())},{once:!0})}return n.add(e),!1}var Li=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Qo=new Map;function ts(t){let e=Qo.get(t);return e||(Qo.size>200&&Qo.clear(),e=new Image,Li(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Qo.set(t,e)),e}function qr(t,e,n,a,s,r,i){let l=i.objectFit,d=s.w,g=s.h;if(l!=="fill"){let m=Math.min(s.w/n,s.h/a),_=l==="cover"?Math.max(s.w/n,s.h/a):l==="none"?1:l==="scale-down"?Math.min(1,m):m;d=n*_,g=a*_}let[c,h]=Ha(i.objectPosition,s.w-d,s.h-g),p=es(r)||d>s.w+.5||g>s.h+.5;p&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,r),t.clip()),t.drawImage(e,s.x+c,s.y+h,d,g),p&&t.restore()}var Vr=new WeakMap,Yr=!1;function Fi(t,e,n,a,s,r){if(Yr)return;let i=`${n}|${r}|${Math.round(a.w)}x${Math.round(a.h)}`,l=Vr.get(e);if(!l||l.key!==i){let d=e.cloneNode(!0),g=[e,...e.querySelectorAll("*")],c=[d,...d.querySelectorAll("*")];g.forEach((p,m)=>{let _=getComputedStyle(p),O=c[m];O.removeAttribute("class"),O.style.fill=_.fill,O.style.stroke=_.stroke,O.style.animation="none"}),d.setAttribute("xmlns","http://www.w3.org/2000/svg"),d.setAttribute("width",String(a.w)),d.setAttribute("height",String(a.h)),d.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(d))}`,l={key:i,image:h},Vr.set(e,l)}Na(l.image,s)&&(_o(l.image)?t.drawImage(l.image,a.x,a.y,a.w,a.h):Yr=!0)}function jr(t,e){let n=[];for(let a of t){let s=jn(a," "),r=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)r.unshift(s.pop());if(!s.length)continue;let i=s.join(" ").replace(/currentcolor/gi,e);r.length||n.push({color:i,at:null,px:!1});for(let l of r)n.push({color:i,at:parseFloat(l),px:l.endsWith("px")})}return n.length>1?n:null}function ns(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!a)return null;let s=!!a[1],r=jn(a[3],","),i=r[0]??"",l=i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),d=l===""&&i!=="";if(a[2]==="linear"){let _=Math.PI,O="",L=d;if(/^to\s/.test(l)){let C=/top/.test(l)?"t":/bottom/.test(l)?"b":"",T=/left/.test(l)?"l":/right/.test(l)?"r":"";C&&T?O=C+T:_={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[C||T]??Math.PI,L=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(l)){let C=parseFloat(l);_=l.endsWith("turn")?C*Math.PI*2:l.endsWith("grad")?C*Math.PI/200:l.endsWith("rad")?C:C*Math.PI/180,L=!0}let B=jr(L?r.slice(1):r,e);return B&&{kind:"linear",repeating:s,stops:B,angle:_,corner:O}}let g=d||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(l),[c="",h="center"]=g?l.split(/\s*\bat\s+/):[],p=c.match(/-?[\d.]+(px|%)/g)??[],m=jr(g?r.slice(1):r,e);return m&&{kind:"radial",repeating:s,stops:m,circle:/circle/.test(c)||p.length===1,extent:/(closest|farthest)-(side|corner)/.exec(c)?.[0]??"farthest-corner",size:p,at:h}}var ea=new Map;function Pi(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,a=ea.get(n);return a||(ea.size>300&&ea.clear(),a=jn(e,",").map(s=>ns(s,t.color)),ea.set(n,a)),a}function Kr(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function Jr(t,e,n,a=1){let s=t.map(c=>c.at===null?null:c.px?c.at/Math.max(e,1e-6):c.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let c=1;c<s.length;c++){if(s[c]===null){let h=c;for(;s[h]===null;)h++;let p=s[c-1],m=Math.max(s[h],p);for(let _=c;_<h;_++)s[_]=p+(m-p)*(_-c+1)/(h-c+1)}s[c]=Math.max(s[c],s[c-1])}let r=[];t.forEach((c,h)=>{let p=s[h],m=t[h-1],_=t[h+1],O=!Mo(c.color),L=O&&!!m&&Mo(m.color),B=O&&!!_&&Mo(_.color);L&&r.push([p,Kr(m.color)]),B&&r.push([p,Kr(_.color)]),!L&&!B&&r.push([p,c.color])});let i=r[0][0],l=r[r.length-1][0],d=l-i;if(n&&d>1e-4){let c=Math.floor(-i/d),h=Math.ceil((a-i)/d)-c;if(h>200)return null;let p=r;r=[];for(let m=c;m<c+h;m++)for(let[_,O]of p)r.push([_+m*d,O]);i+=c*d,l=i+h*d}let g=Math.max(l-i,.02/Math.max(e,1e-6));return{from:i,to:i+g,stops:r.map(([c,h])=>[Math.min(1,Math.max(0,(c-i)/g)),h])}}function os(t,e,n,a){if(e.kind==="linear"){let _=e.angle;if(e.corner){let oe=Math.atan2(a,n);_={tr:oe,br:Math.PI-oe,bl:Math.PI+oe,tl:-oe}[e.corner]??oe}let O=Math.sin(_),L=Math.cos(_),B=Math.abs(n*O)+Math.abs(a*L),C=Jr(e.stops,B,e.repeating);if(!C)return;let T=oe=>n/2+O*B*(oe-.5),R=oe=>a/2-L*B*(oe-.5),pe=t.createLinearGradient(T(C.from),R(C.from),T(C.to),R(C.to));for(let[oe,ye]of C.stops)pe.addColorStop(oe,ye);t.fillStyle=pe,t.fillRect(0,0,n,a);return}let[s,r]=Ha(e.at,n,a),i=[Math.abs(s),Math.abs(n-s)],l=[Math.abs(r),Math.abs(a-r)],d=e.extent.startsWith("closest")?Math.min:Math.max,g=d(...i),c=d(...l);if(e.size.length?(g=ho(e.size[0],n),c=e.size[1]?ho(e.size[1],a):g):e.circle?g=c=e.extent.endsWith("corner")?Math.hypot(g,c):d(g,c):e.extent.endsWith("corner")&&(g*=Math.SQRT2,c*=Math.SQRT2),g<.01||c<.01)return;let h=Jr(e.stops,g,e.repeating,Math.hypot(Math.max(...i)/g,Math.max(...l)/c));if(!h)return;let p=Math.max(0,g*h.from),m=t.createRadialGradient(0,0,p,0,0,Math.max(g*h.to,p+.001));for(let[_,O]of h.stops)m.addColorStop(_,O);t.save(),t.translate(s,r),t.scale(1,c/g),t.fillStyle=m,t.fillRect(-s,-r*g/c,n,a*g/c),t.restore()}function Ai(t,e,n,a,s){let r=Pi(e),i=jn(e.backgroundSize,","),l=jn(e.backgroundPosition,","),d=jn(e.backgroundRepeat,",");for(let g=r.length-1;g>=0;g--){let c=r[g];if(!c)continue;let h=null,p=n.w,m=n.h;if(c.kind==="url"){if(h=ts(c.src),!Na(h,s)||!_o(h))continue;p=h.naturalWidth,m=h.naturalHeight}let _=i[g%i.length]??"auto";if(_==="cover"||_==="contain"){let S=(_==="cover"?Math.max:Math.min)(n.w/p,n.h/m);p*=S,m*=S}else{let[S="auto",E="auto"]=jn(_," "),J=p/m;S!=="auto"&&(p=ho(S,n.w)),E!=="auto"&&(m=ho(E,n.h)),h&&S!=="auto"&&E==="auto"&&(m=p/J),h&&S==="auto"&&E!=="auto"&&(p=m*J)}if(!(p>=.5&&m>=.5))continue;let[O,L]=Ha(l[g%l.length]??"0% 0%",n.w-p,n.h-m),B=d[g%d.length]??"repeat",[C,T=C]=B.split(" "),R=B!=="repeat-y"&&C!=="no-repeat",pe=B!=="repeat-x"&&T!=="no-repeat",oe=n.x+O,ye=n.y+L,be=R?Math.floor((a.x-oe)/p):0,Fe=R?Math.floor((a.x+a.w-oe-.01)/p):0,Te=pe?Math.floor((a.y-ye)/m):0,b=pe?Math.floor((a.y+a.h-ye-.01)/m):0;if(!((Fe-be+1)*(b-Te+1)>400))try{for(let S=Te;S<=b;S++)for(let E=be;E<=Fe;E++)t.save(),t.translate(oe+E*p,ye+S*m),h?t.drawImage(h,0,0,p,m):os(t,c,p,m),t.restore()}catch{t.restore()}}}function Bi(t,e,n,a,s,r,i,l){let d=e.textContent??"",g=d.replace(/\s+/g," ").trim();if(!g)return;l.selectNodeContents(e);let c=[...l.getClientRects()].filter(T=>T.width>.5);if(!c.some(i))return;let h=n.textTransform;h==="uppercase"?g=g.toLocaleUpperCase(r):h==="lowercase"?g=g.toLocaleLowerCase(r):h==="capitalize"&&(g=g.replace(/(^|\s)(\S)/g,(T,R,pe)=>R+pe.toUpperCase()));let p=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=p?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let m=t.measureText("Hg\u0130\u015F"),_=m.fontBoundingBoxAscent,O=m.fontBoundingBoxDescent,L=t.measureText(" ").width,B=g.split(" "),C=0;return c.forEach((T,R)=>{let pe="";if(R===c.length-1)pe=B.slice(C).join(" ");else for(;C<B.length;){let be=pe?`${pe} ${B[C]}`:B[C];if(pe&&t.measureText(be).width>T.width+1)break;pe=be,C++}if(!pe||!i(T))return;let oe=R===0&&!p&&/^\s/.test(d)&&T.width-t.measureText(pe).width>L*.5?L:0,ye=T.top-s+(T.height-(_+O))/2+_;t.fillText(pe,T.left-a+oe,ye)}),c}var zn;function Di(t,e,n,a){let s=t.getTransform(),r=s.a,i=s.d,l=Math.max(0,Math.floor(e.x*r+s.e)),d=Math.max(0,Math.floor(e.y*i+s.f)),g=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r+s.e))-l,c=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*i+s.f))-d;if(g<1||c<1)return;let h=Math.ceil(a*r*3);zn??(zn=document.createElement("canvas")),zn.width=g+2*h,zn.height=c+2*h;let p=zn.getContext("2d");p&&(p.imageSmoothingEnabled=!1,p.drawImage(t.canvas,l,d,g,c,h,h,g,c),p.drawImage(zn,h,h,1,c,0,h,h,c),p.drawImage(zn,h+g-1,h,1,c,h+g,h,h,c),p.drawImage(zn,0,h,g+2*h,1,0,0,g+2*h,h),p.drawImage(zn,0,h+c-1,g+2*h,1,0,h+c,g+2*h,h),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(l,d,g,c),t.filter=`blur(${a*r}px)`,t.drawImage(zn,l-h,d-h),t.restore())}function Oi(t,e){let n=t.maskImage||t.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||jn(n,",").length!==1)return null;let a=t.maskSize||"auto",s=t.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;let i=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?e.w:e.h,l=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(g,c,h,p)=>`${i*Number(c)/100+(h==="-"?-1:1)*Number(p)}px`);if(l.includes("calc("))return null;let d=ns(l,t.color);return d&&d.kind!=="url"?d:null}var Oa=[],Ho=0;function Gi(t,e,n,a){let s=t.getTransform(),r=Math.max(0,Math.floor(e.x*s.a+s.e)),i=Math.max(0,Math.floor(e.y*s.d+s.f)),l=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s.a+s.e))-r,d=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s.d+s.f))-i;if(l<1||d<1)return;let g=Oa[Ho]??(Oa[Ho]=[document.createElement("canvas"),document.createElement("canvas")]),c=g.map(m=>(m.width=l,m.height=d,m.getContext("2d"))),[h,p]=c;if(!h||!p)return void a();h.drawImage(t.canvas,r,i,l,d,0,0,l,d),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),Ho++;try{a()}finally{Ho--,t.restore()}p.drawImage(t.canvas,r,i,l,d,0,0,l,d);try{for(let[m,_]of[[h,"destination-out"],[p,"destination-in"]])m.globalCompositeOperation=_,m.setTransform(s.a,0,0,s.d,s.e-r+e.x*s.a,s.f-i+e.y*s.d),os(m,n,e.w,e.h),m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(r,i,l,d),t.drawImage(g[0],r,i),t.globalCompositeOperation="lighter",t.drawImage(g[1],r,i),t.restore()}function Hi(t,e){let n=t.position!=="static",a=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return a?[a<0?0:3,a]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Ni(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let O=new Path2D;return O.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),O}let a=/^inset\((.*)\)$/s.exec(t);if(!a)return null;let[s,r=""]=a[1].split(/\s+round\s+/),i=(O,L)=>O.endsWith("%")?parseFloat(O)/100*L:parseFloat(O)||0,l=s.trim().split(/\s+/),d=i(l[0],e.h),g=i(l[1]??l[0],e.w),c=i(l[2]??l[0],e.h),h=i(l[3]??l[1]??l[0],e.w),p=Math.max(0,e.w-h-g),m=Math.max(0,e.h-d-c),_=new Path2D;return _.roundRect(e.x+h,e.y+d,p,m,Math.min(r?i(r.trim().split(/\s+/)[0],Math.min(p,m)):0,p/2,m/2)),_}var Ii=["Top","Right","Bottom","Left"],wo=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Zr=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Ga;function zi(t){if(Ga?.of===t)return Ga.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Ga={of:t,is:e},e}var Qr=4;function mo(t,e,n){let{origin:a,region:s,pinnedIn:r,skip:i,onStale:l,cacheKey:d=document.documentElement.className,found:g}=n,c=a.left,h=a.top,p=[],m=T=>!s||T.right>s.left&&T.left<s.right&&T.bottom>s.top&&T.top<s.bottom,_=zi(document.documentElement.lang),O=document.createRange(),L=(T,R,pe=!1,oe=getComputedStyle(T),ye)=>{if(i?.(T))return;let be=oe.display;if(be==="none"||oe.visibility==="hidden")return;let Fe=R*Number(oe.opacity);if(Fe<.01)return;let Te=pe||T===e?"":oe.position;if(Te==="sticky"&&(g?.pinned.push(T),g&&(g.touched=!0)),Te==="fixed"){p.push({element:T,opacity:R}),g?.pinned.push(T);return}let b=()=>{let X=/flex|grid/.test(be),$=[];if(oe.contentVisibility==="hidden")return;let U=T instanceof HTMLDetailsElement&&!T.open?T.querySelector(":scope > summary"):void 0;for(let N of T.childNodes){if(U!==void 0&&N!==U)continue;if(!(N instanceof Element)){$.push({node:N,childStyle:null,layer:1,z:0});continue}let z=getComputedStyle(N),te,Re=z.position;if(Re!=="fixed"&&Re!=="sticky"&&z.display!=="contents"&&(te=N.getBoundingClientRect(),Zr(te)||!m(te)))continue;let[Pe,We]=Hi(z,X);$.push({node:N,childStyle:z,layer:Pe,z:We,rect:te})}$.sort((N,z)=>N.layer-z.layer||N.z-z.z);for(let{node:N,childStyle:z,rect:te}of $)if(z)L(N,Fe,!1,z,te);else if(N.nodeType===Node.TEXT_NODE){t.globalAlpha=Fe;let Re=Bi(t,N,oe,c,h,_,m,O),Pe=g?.within;Pe&&!g.text&&Re&&Mo(oe.color)&&(g.text=Re.some(We=>Math.min(We.right,Pe.right)-Math.max(We.left,Pe.left)>Qr&&Math.min(We.bottom,Pe.bottom)-Math.max(We.top,Pe.top)>Qr))}};if(be==="contents"){b();return}let S=ye??T.getBoundingClientRect();if(Zr(S)||!m(S))return;if(g){if(pe)g.touched=!0;else if(!g.loose){let X=T.style;g.loose=oe.animationName!=="none"||oe.backgroundImage!=="none"&&oe.backgroundAttachment.includes("fixed")||!!X&&!!(X.transform||X.translate||X.rotate||X.scale)}}let E={x:S.left-c,y:S.top-h,w:S.width,h:S.height},J=Ni(oe.clipPath,E);J&&(t.save(),t.clip(J));try{let X=Oi(oe,E);X?Gi(t,E,X,()=>C(T,oe,S,E,Fe,b,be==="inline")):C(T,oe,S,E,Fe,b,be==="inline")}finally{J&&t.restore()}},B=(T,R,pe)=>{let oe=T.backgroundClip!=="text",ye=oe?T.backgroundColor:"";if(oe&&Mo(ye)&&(t.beginPath(),t.roundRect(R.x,R.y,R.w,R.h,pe()),t.fillStyle=ye,t.fill()),oe&&T.backgroundImage!=="none"){let be={...R};s&&(be.x=Math.max(R.x,s.left-c),be.y=Math.max(R.y,s.top-h),be.w=Math.min(R.x+R.w,s.right-c)-be.x,be.h=Math.min(R.y+R.h,s.bottom-h)-be.y);let Fe=T.backgroundAttachment.includes("fixed")?{x:-c,y:-h,w:innerWidth,h:innerHeight}:R;t.save(),t.beginPath(),t.roundRect(R.x,R.y,R.w,R.h,pe()),t.clip(),Ai(t,T,Fe,be,l),t.restore()}if(T.borderWidth!=="0px"){let be=Ii.map($=>({width:parseFloat(T[`border${$}Width`])||0,line:T[`border${$}Style`],color:T[`border${$}Color`]})),[Fe,Te,b,S]=be.map($=>$.width),E=be.every($=>$.width===Fe&&$.line===be[0].line&&$.color===be[0].color),J=[[R.x,R.y],[R.x+R.w,R.y],[R.x+R.w,R.y+R.h],[R.x,R.y+R.h]],X=[[R.x+S,R.y+Fe],[R.x+R.w-Te,R.y+Fe],[R.x+R.w-Te,R.y+R.h-b],[R.x+S,R.y+R.h-b]];be.forEach(({width:$,line:U,color:N},z)=>{if(!(!($>0)||U==="none"||!Mo(N)||E&&z>0)){if(t.save(),t.beginPath(),E)t.roundRect(R.x+$/2,R.y+$/2,R.w-$,R.h-$,ki(pe(),$/2));else{let[te,Re,Pe,We]=[J[z],J[(z+1)%4],X[(z+1)%4],X[z]];es(pe())&&(t.roundRect(R.x,R.y,R.w,R.h,pe()),t.clip(),t.beginPath());for(let[vt,qe]of[wo(te,We),wo(Re,Pe),wo(Pe,Re),wo(We,te)])t.lineTo(vt,qe);t.clip(),t.beginPath();let rt=[(te[0]+We[0])/2,(te[1]+We[1])/2],xt=[(Re[0]+Pe[0])/2,(Re[1]+Pe[1])/2];t.moveTo(...wo(rt,xt)),t.lineTo(...wo(xt,rt))}t.lineWidth=$,t.strokeStyle=N,t.setLineDash(U==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},C=(T,R,pe,oe,ye,be,Fe)=>{let Te,b=()=>Te??(Te=Xr(R,pe.width,pe.height)),S=/blur\(([\d.]+)px\)/.exec(R.backdropFilter);S&&Di(t,oe,b(),Number(S[1])),t.globalAlpha=ye;let E=Fe?T.getClientRects():void 0;if(E&&E.length>1){let X=(R.boxDecorationBreak||R.getPropertyValue("-webkit-box-decoration-break"))==="clone",$=R.direction==="rtl",U=0;for(let z of E)U+=z.width;let N=0;for(let z of E){let te={x:z.left-c,y:z.top-h,w:z.width,h:z.height};t.save(),t.beginPath(),t.rect(te.x,te.y,te.w,te.h),t.clip(),X||(te.x-=$?U-N-z.width:N,te.w=U),N+=z.width;let Re;B(R,te,()=>Re??(Re=Xr(R,te.w,te.h))),t.restore()}}else B(R,oe,b);if(T===e&&e!==document.body)for(let X of["::after","::before"]){let $=getComputedStyle(T,X);$.content==="none"||$.display==="none"||$.position!=="absolute"||!/gradient/.test($.backgroundImage)||Math.abs(parseFloat($.width)-oe.w)>1||Math.abs(parseFloat($.height)-oe.h)>1||(t.globalAlpha=ye*Number($.opacity),B($,oe,b),t.globalAlpha=ye)}if(T instanceof SVGSVGElement){Fi(t,T,R.color,oe,l,d);return}if(T instanceof HTMLCanvasElement){T.width&&T.height&&_o(T)&&t.drawImage(T,oe.x,oe.y,oe.w,oe.h);return}if(T instanceof HTMLImageElement){let X=T.currentSrc||T.src;if(!X)return;let $=T.complete&&T.naturalWidth&&_o(T,X)?T:ts(X);Na($,l)&&_o($,X)&&qr(t,$,$.naturalWidth,$.naturalHeight,oe,b(),R);return}if(T instanceof HTMLVideoElement){T.readyState>=2&&T.videoWidth&&_o(T,T.currentSrc)&&qr(t,T,T.videoWidth,T.videoHeight,oe,b(),R);return}let J=T!==e&&R.overflow!=="visible"&&T!==document.body&&T!==document.documentElement;J&&(t.save(),t.beginPath(),t.roundRect(oe.x,oe.y,oe.w,oe.h,b()),t.clip()),be(),J&&t.restore()};L(e,1);for(let T=0;T<p.length;T++){if(r){let R=p[T].element.getBoundingClientRect();if(!(R.right>r.left&&R.left<r.right&&R.bottom>r.top&&R.top<r.bottom))continue}L(p[T].element,p[T].opacity,!0)}t.globalAlpha=1}function Eo(t,e,n,a,s){mo(t,e,{...s,origin:n,region:{left:n.left-a,top:n.top-a,right:n.left+n.width+a,bottom:n.top+n.height+a}})}function Je(t,e,{omega:n,zeta:a},s){let r=t.x-e;if(a>.9995){let d=t.v+n*r,g=Math.exp(-n*s);t.x=e+(r+d*s)*g,t.v=(t.v-n*d*s)*g}else{let d=n*Math.sqrt(1-a*a),g=(t.v+a*n*r)/d,c=Math.exp(-a*n*s),h=Math.cos(d*s),p=Math.sin(d*s),m=(r*h+g*p)*c;t.x=e+m,t.v=c*d*(g*h-r*p)-a*n*m}let i=Math.max(1,Math.abs(e)),l=Math.abs(t.x-e)<5e-4*i&&Math.abs(t.v)<.005*i;return l&&(t.x=e,t.v=0),!l}var po={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},lt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},No={...po,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ui={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ta={...po,stack:1.3,hold:.5},ss={...No,stack:ta.stack,hold:ta.hold},dt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},$t={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_t={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},kn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ia(t){return kn.on?Math.min(Math.max(kn.reach*t,kn.reachMin),Math.max(kn.reachMin,kn.reachMax)):0}var Gn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Kn=new WeakSet,To={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},Wi="default";var za=t=>t??Wi,na=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function as(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var is={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},Ce={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:0,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},ct={open:.94,openBounce:.18,close:.56,closeBounce:.1,reach:.43,reachBounce:.47,size:.33,sizeBounce:0,reachAcross:.54,reachAcrossBounce:.28,sizeAcross:.58,sizeAcrossBounce:.2,round:.5,roundFrom:.55,roundUntil:.85,labelFrom:.01,labelTo:.12,labelBlur:3,contentFrom:.3,contentTo:.7,closeFade:.12,contentBlur:8,contentZoom:.22,contentZoomFrom:.45,frostFrom:0,frostTo:.3},ie=(t,e,n)=>t+(e-t)*n,I=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),at=(t,e,n)=>{let a=I((n-t)/(e-t));return a*a*(3-2*a)},Jn=(t,e,n)=>[ie(t[0],e[0],n),ie(t[1],e[1],n),ie(t[2],e[2],n)],oa=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Xi=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ro(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(Xi(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Ro=120,rs=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],$i=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,qi=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ls=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
#ifdef FACE
uniform vec4 uTab;
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
// How much its light leans to the pointer's side; under 0, the light is the kit's own.
uniform float uFaceAim;
// How much of the glass is the face (under 1: laid over the lens's own), how far its frost gathers,
// and how far past the body it fades out over a blob.
uniform vec3 uFaceMore;
// Coloured glass: its colour and how much of it. How far the rim parts the colours; 1 = corners that ease into the edges.
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
// The frame of a Card on another glass (GlassLens.frame): its light, its dark line; how much of it the body takes; 1 = there is one.
uniform vec4 uFrame;
uniform vec2 uFrameOn;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
// The lifted lens of a tab bar (GlassTabBar): the optics of github.com/unzoid/liquid-glass (MIT,
// notice in glass-tab-bar-motion.ts), its numbers as they stand, in CSS px. Two rays per point:
// the bar and the page behind it pass round the lens, not magnified, pushed out past the rim
// they were near (so the bar's own edge bends in towards the middle), while the labels on the
// front layer are magnified and curl in at the rim.
// uTab: how far the lens is up, its size with it, the magnification, 1 = dark glass.
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
// A thin line that fades out from the edge towards positive d.
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
// A gaussian edge: 0 far below x, 1 far above it.
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The light on a frosted face, from straight above: a faint shade inside the lit edge and along
// the flanks, a sheen just inside the top and the bottom, and a thin line of light on the rim.
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  // (Below 0: the kit's own light is laid on it instead, in main.)
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  // (follow: how much of it comes from the pointer's side, on the glass that asks for it.)
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  // The side the pointer is on is the lit one, the far side only answers it.
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
// The dark line just outside the rim, over what lies there: darkest on the flanks.
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
// A capsule: the way out at a point, and how far out it is.
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  // (On dark glass the ink takes some of the light behind it.)
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
// What the lens shows at a point. (Its light, rim and shadow are the kit's own, or tabFace's.)
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  // The colours part along the rim: seven images, each in its share of the spectrum.
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
// The lens over a bar with a frosted face: its light goes with the bar's. Outside it, a soft ring
// of shadow just past its lower edge, and a hairline round it.
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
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
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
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
#ifdef FACE
// Corners that ease into the edges: a squircle at smoothing 0.8125, that of
// github.com/unzoid/liquid-glass (corners.glsl, MIT, notice in glass-surface.tsx), its fit as it
// stands. A corner of radius r keeps a circular arc in its middle and leaves it over a stretch that
// reaches (1 + s) r along each edge; a side too short for that eases in less (s). psi: the angle
// round the arc's centre from the edge's own axis. Returns rho / r and its slope.
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  // The corner lies between the rays (1, -s.y) and (-s.x, 1).
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

#ifdef FACE
// The frost of a frosted face: as frosted, averaged as colour^gamma (uFaceBend.w).
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
// A frosted face at a point (design units) d from the rim, n the way out there. frost: what lies behind,
// already bent and blurred. The tone, the colour around it caught by the rim, and the light.
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  // (No lift: clear glass, which has no tone of its own.)
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  // The outermost point sees both sides of the edge.
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  // Colour brighter than what is under the rim, up to 60px off, spills onto it.
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    // (Read from the picture of the surroundings: the glass's own ends well before that.)
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      // Sharp glass: a narrow fan of points, so that one stroke counts for little.
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  // Laid over the lens's own glass: that one is drawn too, and has the frost's own pass to itself.
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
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
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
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
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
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
    // Lengths built into the look (in design units) follow the shared design unit.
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

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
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
#ifdef FACE
  if (faced) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  // Where the frame of a Card goes: all of the shape, or what came out of the body.
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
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

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      // The light of a press is the kit's own (GLOW, LIGHT).
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
    }
  }
#endif

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    // Under the kit's own light: everything below is what liquid glass gets.
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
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
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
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
    // Radial bend, then frost: the old SVG card's rim.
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
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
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
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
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
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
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
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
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

  // Rim light + fresnel; leans a little towards the cursor when there is one.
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
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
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
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    // Colour brighter than what is under the rim spills onto it, as on the Card. (It is read from
    // the glass's own picture of the page, so from no further off than that has room for.)
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`,ao;function us(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let n=e.getExtension("KHR_parallel_shader_compile"),a=(l,d)=>{let g=e.createShader(l);return g?(e.shaderSource(g,d),e.compileShader(g),g):null},s=a(e.VERTEX_SHADER,$i),r=a(e.FRAGMENT_SHADER,ls),i=e.createProgram();return!s||!r||!i?null:(e.attachShader(i,s),e.attachShader(i,r),e.linkProgram(i),{glCanvas:t,gl:e,compile:a,vs:s,fs:r,program:i,parallel:n})}function Co(){if(So!==void 0)return So?"ready":"none";if(ao===void 0&&(ao=us()),!ao)return"none";let{gl:t,program:e,parallel:n}=ao;return n&&!t.isContextLost()&&!t.getProgramParameter(e,n.COMPLETION_STATUS_KHR)?"building":"ready"}function Vi(){if(ao===void 0&&(ao=us()),!ao)return null;let{glCanvas:t,gl:e,compile:n,vs:a,fs:s,program:r}=ao;if(!e.getProgramParameter(r,e.LINK_STATUS)){for(let o of[a,s])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let i=e.getAttribLocation(r,"a");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let l=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},d=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},g=o=>{let u=e.createTexture();return e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),d(o),o&&e.generateMipmap(e.TEXTURE_2D),u},c=l(),h=(o,u,y,v)=>o.tex&&o.w===u&&o.h===y?(e.bindTexture(e.TEXTURE_2D,o.tex),!1):(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),d(v),e.texStorage2D(e.TEXTURE_2D,v?Math.floor(Math.log2(Math.max(u,y)))+1:1,e.RGBA8,u,y),o.w=u,o.h=y,!0),p=(o,u,y,v)=>{let k=u.width,x=u.height;if(h(o,k,x,y)&&(v=null),v&&c.ctx){let f=Math.min(k,Math.max(c.canvas.width,v.w)),q=Math.min(x,Math.max(c.canvas.height,v.h));(c.canvas.width!==f||c.canvas.height!==q)&&(c.canvas.width=f,c.canvas.height=q),v={x:Math.min(v.x,k-f),y:Math.min(v.y,x-q),w:f,h:q};let ne=c.ctx;ne.globalCompositeOperation="copy",ne.imageSmoothingEnabled=!1,ne.drawImage(u,v.x,v.y,v.w,v.h,0,0,v.w,v.h),e.texSubImage2D(e.TEXTURE_2D,0,v.x,x-v.y-v.h,e.RGBA,e.UNSIGNED_BYTE,c.canvas)}else v=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,u);return y&&e.generateMipmap(e.TEXTURE_2D),v??null},m=l(),_=l();if(!m.ctx||!_.ctx)return null;let O=12,L=new Map,B=0,C=(o,u)=>{let y=l();return y.canvas.width=o,y.canvas.height=u,y},T=(o,u,y,v)=>{let k=`${o}x${u}|${y}x${v}`,x=L.get(k);if(!x){if(L.size>=O){let f="",q=1/0;for(let[V,W]of L)W.used<q&&([f,q]=[V,W.used]);let ne=L.get(f);for(let V of ne?[ne.back,ne.front]:[])V&&(V.canvas.width=V.canvas.height=0);L.delete(f)}L.set(k,x={back:C(o,u),front:null,used:0})}return y&&!x.front&&(x.front=C(y,v)),x.used=++B,x},R={most:2},pe=(o,u)=>{let y=o.refraction;if(!y||o.blob?.material||I(y.blurMix??1)<1)return 0;let v=Math.max(0,y.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*u;return v>0?I(Math.floor(Math.log2(v*.8)-.5),0,R.most):0},oe=new Map,ye=l();if(!ye.ctx)return null;let be=[],Fe=new Map,Te=.5,b=new Set,S=.25,E=2,J=document.createElement("canvas"),X=J.getContext("2d",{willReadFrequently:!0}),$=o=>{if(!X)return null;let u=Math.max(1,Math.round(o.width*S)),y=Math.max(1,Math.round(o.height*S));return(J.width<u||J.height<y)&&(J.width=Math.max(J.width,u),J.height=Math.max(J.height,y)),X.globalCompositeOperation="copy",X.imageSmoothingQuality="high",X.drawImage(o,0,0,o.width,o.height,0,0,u,y),X.getImageData(0,0,u,y).data},U=(o,u)=>{if(o.length!==u.length)return!0;for(let y=0;y<o.length;y++)if(Math.abs(o[y]-u[y])>E)return!0;return!1},N,z=()=>{if(N!==void 0)return N;N=null;let o=n(e.FRAGMENT_SHADER,qi),u=e.createProgram(),y=e.createFramebuffer();return!o||!u||!y||(e.attachShader(u,a),e.attachShader(u,o),e.bindAttribLocation(u,i,"a"),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS))?null:(e.useProgram(u),e.uniform1i(e.getUniformLocation(u,"uWas"),4),e.uniform1i(e.getUniformLocation(u,"uNext"),5),e.useProgram(D.program),N={program:u,at:e.getUniformLocation(u,"uMix"),fbo:y,sure:!1})},te=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},Re=(o,u,y,v)=>{let k=z();if(!k)return te(o);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,o.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,o.next.tex),e.activeTexture(e.TEXTURE2),h(o.pic,o.w,o.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,k.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o.pic.tex,0),!k.sure&&(k.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),N=null,te(o);e.viewport(0,0,o.w,o.h),e.useProgram(k.program),e.uniform4f(k.at,o.dx,o.dy,u,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(D.program),e.viewport(0,0,y,v),e.generateMipmap(e.TEXTURE_2D)},Pe=400,We=2e3,rt=!1,xt=!1,vt={back:g(!0),front:g(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,vt.front),e.activeTexture(e.TEXTURE0);let qe=120,ze={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let st={area:15e4,sigma:5,texel:2.5,most:3},Oe={tex:null,fbo:null,w:0,h:0,broken:!1},Ot=(o,u)=>{if(Oe.broken)return!1;if(Oe.tex&&Oe.w>=o&&Oe.h>=u)return!0;let y=Math.max(Oe.w,o),v=Math.max(Oe.h,u);return Oe.tex&&e.deleteTexture(Oe.tex),Oe.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Oe.tex),d(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,y,v),Oe.fbo??(Oe.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,Oe.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe.tex,0),Oe.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),Oe.w=y,Oe.h=v,!Oe.broken},yt=o=>(e.useProgram(o),e.uniform1i(e.getUniformLocation(o,"uBack"),0),e.uniform1i(e.getUniformLocation(o,"uFront"),1),e.uniform1i(e.getUniformLocation(o,"uAround"),2),e.uniform1i(e.getUniformLocation(o,"uFrostPic"),3),{program:o,at:new Map,held:new Map,frostPassAt:e.getUniformLocation(o,"uFrostPass"),frostPassHeld:0}),Qt=yt(r),D=Qt,Tt,tt=()=>{if(Tt!==void 0)return;Tt=null;let o=n(e.FRAGMENT_SHADER,ls.replace(`
`,`
#define FACE
`)),u=e.createProgram();!o||!u||(e.attachShader(u,a),e.attachShader(u,o),e.bindAttribLocation(u,i,"a"),e.linkProgram(u),Tt={started:u})},Ft=()=>(tt(),Tt?Tt.ready?Tt.ready:e.getProgramParameter(Tt.started,e.LINK_STATUS)?Tt.ready=D=yt(Tt.started):(console.warn("[liquid-glass] the frosted surface failed to compile",e.getAttachedShaders(Tt.started)?.map(o=>e.getShaderInfoLog(o)).join(" ")),Tt=null,Qt):Qt),vn=o=>{let{at:u}=D;return u.has(o)||u.set(o,e.getUniformLocation(D.program,o)),u.get(o)??null},ft=[],Ve=[],mt=[],G=(o,u,y,v,k)=>{Ve.push(o),mt.push(y===void 0?1:v===void 0?2:k===void 0?3:4),ft.push(u,y??0,v??0,k??0)},wt=()=>{let{held:o}=D;for(let u=0;u<Ve.length;u++){let y=u*4,v=ft[y],k=ft[y+1],x=ft[y+2],f=ft[y+3],q=o.get(Ve[u]);if(q&&q[0]===v&&q[1]===k&&q[2]===x&&q[3]===f)continue;q?[q[0],q[1],q[2],q[3]]=[v,k,x,f]:o.set(Ve[u],q=[v,k,x,f]);let ne=vn(Ve[u]);mt[u]===1?e.uniform1f(ne,v):mt[u]===2?e.uniform2f(ne,v,k):mt[u]===3?e.uniform3f(ne,v,k,x):e.uniform4f(ne,v,k,x,f)}},en=new WeakMap,Pt=new Set,Ct=window.matchMedia("(prefers-reduced-motion: reduce)"),sn=!1,It=document.createElement("canvas");It.width=It.height=1;let Vt=It.getContext("2d",{willReadFrequently:!0}),yn=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,tn=new Map,Z=o=>{if(!Vt)return[1,1,1,1];let u=yn.test(o)&&!/currentcolor/i.test(o),y=u?tn.get(o):void 0;if(y)return[y[0],y[1],y[2],y[3]];let v=document.createElement("span");v.style.color=o,document.body.appendChild(v);let k=getComputedStyle(v).color;v.remove(),Vt.clearRect(0,0,1,1),Vt.fillStyle=k,Vt.fillRect(0,0,1,1);let[x,f,q,ne]=Vt.getImageData(0,0,1,1).data;return u&&(tn.size>400&&tn.clear(),tn.set(o,[x/255,f/255,q/255,ne/255])),[x/255,f/255,q/255,ne/255]},ae={x:0,y:0,active:!1,moved:!1,mix:0},j={x:0,y:0,over:null,id:-1},he=new Map,Ee=!1,Ye=o=>o.canvas.parentElement,Be=o=>!!o.blob&&Math.abs(j.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(j.y-(o.sy+o.blob.y))<=o.blob.hy,Ze=(o,u)=>{if((Math.abs(j.x-u.sx)>u.hx||Math.abs(j.y-u.sy)>u.hy)&&!Be(u))return!1;if(u.free)return!0;let y=Ye(o);return!!y&&j.over instanceof Node&&y.contains(j.over)&&!y.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ue=o=>{let u=Ye(o);for(let[y,v]of he){let k=Ye(y);if(y!==o&&!v.free&&y.visible&&u&&k&&k!==u&&u.contains(k)&&Ze(y,v))return!1}return!0},fn=(o,u,y)=>{let v=he.get(o);if(!v)return!1;let k=v.press||v.key,x=dt.on&&k?dt.press:0;if(y){let f=v.glow.x!==x;return v.glow.x=x,v.glow.v=0,f}return Je(v.glow,x,k?{omega:2*Math.PI/Math.max(dt.rise,.01),zeta:I(1-dt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(dt.fade,.01),zeta:1},u)},ut=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Yt=new Map,jt=(o,u=!1)=>{if(u)return{...jt(o),...Ui};if(o<=0)return po;if(o>=1)return No;let y={...po};for(let v of Object.keys(y))y[v]=ie(po[v],No[v],o);return y},zt=(o,u,y,v,k,x=!1,f=!1)=>{let q=Ye(o);if(!q)return null;let ne=Yt.get(o);ne||Yt.set(o,ne={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let V=q.getBoundingClientRect();ne.glow.x<.08&&(ne.spread.x=ne.spread.v=0),ne.x=u===void 0?0:I(u-(V.left+V.width/2),-V.width/2,V.width/2),ne.y=y===void 0?0:I(y-(V.top+V.height/2),-V.height/2,V.height/2),ne.choice=!!v,ne.halo=x,ne.brief=f,ne.height=(v??k??q).offsetHeight,ne.small=v?0:1-at(2,2.4,(k??q).offsetWidth/Math.max(ne.height,1));let W=jt(ne.small,ne.brief),re=o.button===!0?1:o.flash??1;return ne.level=Math.min(Math.max(ne.glow.x,0)+(v?W.select:re),W.stack*re),ne.hold=W.hold,me(),ne},wn=(o,u,y)=>{let v=Yt.get(o);if(!v)return!1;if(y){let V=v.glow.x!==0;return v.glow.x=v.glow.v=v.spread.x=v.spread.v=v.hold=0,V}let k=v.by!==-1||v.key||v.hold>0,x=v.hold>0;v.hold=Math.max(0,v.hold-u);let f=jt(v.small,v.brief),q=Je(v.glow,k?v.level:0,{omega:k?f.riseSpeed:f.fadeSpeed,zeta:1},u),ne=Je(v.spread,k||v.glow.x>.004?1:0,{omega:f.spreadSpeed,zeta:1},u);return x||q||ne&&v.glow.x>.004},hn=o=>{let u=Yt.get(o);if(!u||u.glow.x<=.004)return;let y=jt(u.small,u.brief),v=Math.max(.5,o.grow??1),k=I(u.spread.x),x=u.choice?y.selectReach+y.selectSpread*k:y.reach+y.spread*k;return{x:u.x/v,y:u.y/v,r:u.height*x,amount:Math.max(0,u.glow.x)*y.amount,blob:1,halo:u.halo?{around:"body",amount:y.halo}:void 0}},je=new Map,mn=o=>{let u=je.get(o);return u||je.set(o,u={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),u},it=(o,u)=>{let y=o.getBoundingClientRect();return{x:y.left+y.width/2-u.x.x,y:y.top+y.height/2-u.y.x}},Pn=(o,u)=>{u.by=null,o.held=!1},Po=(o,u,y)=>{let v=je.get(o);if(!v&&o.grow===void 0)return!1;let k=Ye(o);if(!k)return!1;let x=v??mn(o);x.by&&(o.pull!==!0||!_t.on)&&Pn(o,x);let f=1,q=1,ne=!1;if(y)x.x.x=x.x.v=x.y.x=x.y.v=x.driftX=x.driftY=0;else if(x.by||x.x.x!==0||x.y.x!==0||x.x.v!==0||x.y.v!==0||x.driftX!==0||x.driftY!==0){let ve=Math.max(k.offsetWidth,1),Xe=Math.max(k.offsetHeight,1),ge=Math.max(ve,Xe),De=ge<=_t.smallUntil,Ae=0,Ie=0,Me=x.by;if(Me){let pt=it(k,x),gn=De?Me.nowX-Me.x-(pt.x-Me.cx):Me.nowX-I(Me.nowX,pt.x-ve/2,pt.x+ve/2),an=De?Me.nowY-Me.y-(pt.y-Me.cy):Me.nowY-I(Me.nowY,pt.y-Xe/2,pt.y+Xe/2),Hn=De?_t.smallReach+_t.smallReachPerPx*ge:Math.min(_t.reachMax,_t.reach+_t.reachPerPx*ge);Ae=as(gn,Hn,_t.resistance),Ie=as(an,Hn,_t.resistance),u>0&&(x.driftX+=((pt.x-Me.lastX)/u-x.driftX)*Math.min(1,u*_t.driftIn),x.driftY+=((pt.y-Me.lastY)/u-x.driftY)*Math.min(1,u*_t.driftIn)),Me.lastX=pt.x,Me.lastY=pt.y}else x.driftX=Math.abs(x.driftX)<1?0:x.driftX*Math.exp(-u*_t.driftOut),x.driftY=Math.abs(x.driftY)<1?0:x.driftY*Math.exp(-u*_t.driftOut);let Ke=Me?{omega:2*Math.PI/(_t.follow+_t.followPerPx*Me.size),zeta:1}:{omega:2*Math.PI/_t.release,zeta:1-_t.releaseBounce},At=Je(x.x,Ae,Ke,u),$e=Je(x.y,Ie,Ke,u),Nt=De?_t.smallStretchMax:_t.stretchMax,Tn=(pt,gn,an)=>Math.min(Nt,_t.stretch*Math.abs(pt.x)/gn+_t.stretchPerSpeed*Math.abs(pt.v)+_t.stretchPerDrift*Math.abs(an)),Bt=Tn(x.x,ve,x.driftX),et=Tn(x.y,Xe,x.driftY);f=(1+Bt)/Math.sqrt(1+et),q=(1+et)/Math.sqrt(1+Bt),ne=!!Me||At||$e||x.driftX!==0||x.driftY!==0}let V=Math.abs(x.x.x)>.01||Math.abs(x.y.x)>.01,W=`${x.x.x.toFixed(3)}px`,re=`${x.y.x.toFixed(3)}px`,w=V?x.own?`calc(${x.own[0]} + ${W}) calc(${x.own[1]??"0px"} + ${re})`:`${W} ${re}`:"",ee=o.grow??1,ce=Math.abs(f-1)<1e-4&&Math.abs(q-1)<1e-4,K=ce?ee===1?"":ee.toFixed(4):`${(ee*f).toFixed(5)} ${(ee*q).toFixed(5)}`;(w!==x.moved||K!==x.scaled)&&(ne=!0),w!==x.moved&&(k.style.translate=x.moved=w),K!==x.scaled&&(k.style.scale=x.scaled=K);let _e=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return _e.x=V?x.x.x:0,_e.y=V?x.y.x:0,_e.sx=ce?1:f,_e.sy=ce?1:q,ne},Qe=o=>{let u=ae.x-o.screenX,y=ae.y-o.screenY,v=Math.hypot(u,y),k=o.cursorLight||o.face?.follow?ae.mix:0;return{aim:k>0&&v>.5?Math.round(Math.atan2(y,u)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:k}},ln=(o,u)=>{let y=dt.on&&u.pointerLight!==!1?I(o.glow.x):0;if(y<=0)return null;let v=.2126*u.surface[0]+.7152*u.surface[1]+.0722*u.surface[2],k=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(u.hx,u.hy),x=I(dt.size*2*k,dt.sizeMin,Math.max(dt.sizeMin,dt.sizeMax));return[o.x,o.y,x,y*I(ie(dt.strengthDark,dt.strength,at(.25,.6,v)))]},Et=4,Gt=Array.from({length:Et},(o,u)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(y=>`${y}[${u}]`)),nn=Array.from({length:Et},(o,u)=>`uNearPair[${u}]`),kt=Gt[0].length*4+2,on=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*I((1-(o.face?.kitLight??o.refraction.frost))/.4):0,Un=o=>{let u=o.reflection?I(o.reflection.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)):0;return{deep:Math.max(.01,lt.depth)*Math.max(1,Math.min(o.hx,o.hy,u||1/0)),reach:on(o)>0&&o.reflection?u:0,soft:Math.max(0,lt.soft)*u}},Ut=new Map,An=new Set,Bn=!1,Jt=(o,u)=>{let y=Ye(o);if(!y||!u||u.width<2||u.height<2)return null;let v=u.scale&&u.scale>0?u.scale:1,k=Math.max(0,Math.min(u.radius,u.hx-.5,u.hy-.5)),x=u.refraction?(u.band??0)*u.unit:0;return{v:o,m:u,host:y,dialog:y.closest('dialog, [role="dialog"], [role="alertdialog"]'),g:v,sx:u.screenX,sy:u.screenY,x:u.screenX+u.bodyX*v,y:u.screenY,hx:Math.max(u.hx,.5*u.unit)*v,hy:Math.max(u.hy,.5*u.unit)*v,r:k*v,fr:Math.min(Math.max(k,x),Math.max(0,Math.min(u.hx,u.hy)-.5))*v,rest:Ro*u.unit*v,du:u.unit*v}},pn=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,Rn=(o,u,y,v,k)=>{let x=1/o.du,f=u.m,q=f.refraction,ne=f.border?Math.max(0,f.borderWidth??1):0,V=f.border??f.color;k.push((u.x-o.sx)*x,(u.y-o.sy)*x,u.hx*x,u.hy*x),k.push(u.r*x,u.fr*x,Math.max(y*x,.001),Math.max(f.bevel,2)*u.du*x),k.push(f.color[0],f.color[1],f.color[2],q?I(q.frost):0),k.push(V[0],V[1],V[2],ne>0?I(f.borderAlpha??1):0),k.push((q?.refract??0)*u.du*x,q?1:0,ne*u.g*x,Qe(f).aim),k.push(f.shadow*f.strength,f.shadowSoftness*u.du*x,f.shadowOffset*u.du*x,u.du*x);let W=Un(f),re=on(o.m);k.push(W.deep*u.g*x,W.reach*u.g*x,W.soft*u.g*x,re>0?on(f)/re:0);let w=f.glow??hn(u.v);w?k.push((u.sx+w.x*u.g-o.sx)*x,(u.sy+w.y*u.g-o.sy)*x,w.r*u.g*x,Math.max(0,w.amount)):k.push(0,0,1,0);let ee=he.get(u.v),ce=ee?ln(ee,f):null;ce?k.push((u.sx+ce[0]*u.g-o.sx)*x,(u.sy+ce[1]*u.g-o.sy)*x,ce[2]*u.g*x,ce[3]):k.push(0,0,1,0);let[K,_e]=[pn(o.host),pn(u.host)];k.push((K!==_e?_e>K:o.host.compareDocumentPosition(u.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,v)},so=o=>{let u=[],y=new Set;for(let f of Pt){if(f.button!==!0||!f.visible)continue;y.add(f);let q=o.get(f);q===void 0&&o.set(f,q=f.lens(!1));let ne=Jt(f,q);ne&&u.push(ne)}An=y;let v=new Set,k=new Set,x=new Set;for(let f of u){let q=[];for(let w of u){if(w===f||f.dialog!==w.dialog||f.host.contains(w.host)||w.host.contains(f.host))continue;let ee=Ia(Math.min(f.rest,w.rest));if(ee<=0)continue;let ce=Math.max(Math.abs(w.x-f.x)-f.hx-w.hx,Math.abs(w.y-f.y)-f.hy-w.hy),K=ee*(1-at(.5,1,ce/ee));K>.05&&q.push({b:w,gap:ce,k:K,join:(1-at(ee/4,ee/2,ce))*I(kn.light)})}q.sort((w,ee)=>w.gap-ee.gap);let ne=[],V=[];for(let{b:w,k:ee,join:ce}of q.slice(0,Et))Rn(f,w,ee,ce,ne),V.push(w.host);let W=Ut.get(f.v);((W?.length??0)!==ne.length||ne.some((w,ee)=>w!==W[ee]))&&v.add(f.v),ne.length?(Ut.set(f.v,ne),x.add(f.v)):Ut.delete(f.v);let re=f.v.near??[];(re.length!==V.length||V.some(w=>!re.includes(w)))&&(f.v.near=V.length?V:void 0,k.add(f.v))}for(let f of[...Ut.keys()])x.has(f)||(Ut.delete(f),v.add(f));return{changed:v,regrouped:k}},Wn={grain:32,most:.85},Ht=(o,u,y,v,k,x)=>{let f=u.refraction;if(!f?.part||x||u.face||(f.blur??0)>0||(f.radial??0)>0||f.bezel&&f.bezel.depth>0||f.magnify<=-1||u.blob||u.droplet&&u.droplet.r>0||u.droplets?.length||o.button===!0&&kn.on&&Ut.get(o)?.length)return null;let q=u.unit,ne=f.magnify>=0?1:1/(1+f.magnify),V=Math.max(u.hx,q/2)+2,W=Math.max(u.hy,q/2)+2,re=Math.abs(f.refract)*(1+.35*Math.abs(f.dispersion))*q,w=Math.max(f.blurCenter,f.blurEdge)+Math.log2(Math.max(q*y/2.27,.001)),ee=2**(Math.ceil(Math.max(w,0))+2)+4,ce=(ge,De,Ae)=>{let Ie=Math.max(0,Math.floor(I(ge*y,0,Ae)-ee)),Me=Math.min(Ae,Math.ceil(I(De*y,0,Ae)+ee)),Ke=Math.min(Ae,Math.ceil((Me-Ie)/Wn.grain)*Wn.grain);return[Math.max(0,Math.min(Ie,Ae-Ke)),Ke]},[K,_e]=ce(u.cx+Math.min(0,ne*(u.bodyX-V))-re,u.cx+Math.max(0,ne*(u.bodyX+V))+re,v),[ve,Xe]=ce(u.cy-ne*W-re,u.cy+ne*W+re,k);return _e*Xe<Wn.most*v*k?{x:K,y:ve,w:_e,h:Xe}:null},M=(o,u)=>!o||!!u&&o.x<=u.x&&o.y<=u.y&&o.x+o.w>=u.x+u.w&&o.y+o.h>=u.y+u.h,F={pad:3,most:.85},A=(o,u,y,v,k,x)=>{if(k||x||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let f=o.unit,q=Math.max(o.hx/f,.5),ne=Math.max(o.hy/f,.5),V=q,W=ne,re=ne;if(o.face){let ge=(2.6*o.face.shadow.sigma+o.face.shadow.y+3)/f;V=q+ge,W=ne+ge,re=ne+ge}if((!o.face||(o.face.share??1)<1)&&o.shadow*o.strength>0){let ge=o.shadowSoftness,De=o.shadowOffset;if(!(ge>0)||!Number.isFinite(De))return null;V=Math.max(V,q+1.5*ge),W=Math.max(W,ne+Math.max(0,ge-De,1.5*ge-1.6*De)),re=Math.max(re,ne+Math.max(0,ge+De,1.5*ge+1.6*De))}let w=f*u,ee=(o.cx+o.bodyX)/f,ce=o.cy/f,K=Math.max(0,Math.floor((ee-V)*w)-F.pad),_e=Math.min(y,Math.ceil((ee+V)*w)+F.pad),ve=Math.max(0,Math.floor((ce-W)*w)-F.pad),Xe=Math.min(v,Math.ceil((ce+re)*w)+F.pad);return _e>K&&Xe>ve&&(_e-K)*(Xe-ve)<F.most*y*v?{x:K,y:ve,w:_e-K,h:Xe-ve}:null},se=(o,u,y,v,k=!1,x=!1)=>{let f=v!==void 0?v:o.lens(u),q=en.get(o);if(q||en.set(o,q={sent:[],box:""}),!f||f.width<2||f.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),q.sent.length=0;return}let ne=`${f.left}|${f.top}|${f.width}|${f.height}`;if(ne!==q.box){q.box=ne;let H=o.canvas.style;H.left=`${f.left}px`,H.top=`${f.top}px`,H.width=`${f.width}px`,H.height=`${f.height}px`}let V=Math.min(window.devicePixelRatio||1,2),W=Math.max(2,Math.round(f.width*V)),re=Math.max(2,Math.round(f.height*V));(o.canvas.width!==W||o.canvas.height!==re)&&(o.canvas.width=W,o.canvas.height=re,q.sent.length=0);let w=f.unit,ee=f.refraction,ce=!0,K,_e,ve=!!ee&&ee.paint.length>1,Xe=pe(f,V),ge=ee?.part?Ht(o,f,V,W,re,Xe):null;if(ee){K=oe.get(o),K||oe.set(o,K={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let H=performance.now(),Wt=K.w===W&&K.h===re&&K.skip===Xe,cn=M(K.held,ge);ae.active&&Math.abs(ae.x-f.screenX)<=f.width/2+ze.reach&&Math.abs(ae.y-f.screenY)<=f.height/2+ze.reach&&(K.near=H);let Sn=x&&H-K.near>ze.after;if(ce=!y&&Wt&&cn&&(k||Sn||H-K.at<qe),!ce){let Dn=Xe?Math.max(2,Math.ceil(W/2**Xe)):W,On=Xe?Math.max(2,Math.ceil(re/2**Xe)):re,Xt=T(Dn,On,ve?W:0,ve?re:0);Xt.back.ctx.setTransform(1,0,0,1,0,0),Xt.back.ctx.clearRect(0,0,Dn,On),Xe?Xt.back.ctx.setTransform(Dn/f.width,0,0,On/f.height,0,0):Xt.back.ctx.setTransform(V,0,0,V,0,0),ve&&Xt.front&&(Xt.front.ctx.setTransform(1,0,0,1,0,0),Xt.front.ctx.clearRect(0,0,W,re),Xt.front.ctx.setTransform(V,0,0,V,0,0)),ce=ee.paint(Xt.back.ctx,(Xt.front??_).ctx)===!1&&Wt&&cn,ce||(_e=Xt,K.w=W,K.h=re,K.skip=Xe,K.at=H)}}ft.length=Ve.length=mt.length=0;let De=ee?I((1-(f.face?.kitLight??ee.frost))/.4):0,Ae=f.strength*Math.max(0,f.tune?.mirror??1)*De,Ie=!!f.face&&f.face.kitLight===void 0,Me=Ie||Ae>.001?f.reflection:void 0;if(u&&f.reflection&&!Me){let H=Fe.get(o);H&&(H.due=!0)}let Ke,At=!1,$e,Nt=-1;if(Me){let H=Fe.get(o);H||(lt.fade>0&&z(),Fe.set(o,H={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),$e=H;let Wt=H,cn=I(Me.height*lt.reach,Ie?84:lt.reachMin,Math.max(lt.reachMin,lt.reachMax,Ie?84:0)),Sn=Math.max(2,Math.ceil((f.width+2*cn)*Te)),Dn=Math.max(2,Math.ceil((f.height+2*cn)*Te)),On=performance.now();if((u||Me.live&&y||H.w!==Sn||H.h!==Dn||H.reach!==cn)&&(H.due=!0),!(H.due&&H.w&&o.around==="moving"&&!Me.live)){if(H.due&&H.w&&rt&&!Me.live&&On-H.at<We)H.busy=!0;else if(H.due&&H.w&&On-H.at<Pe)H.timer||(H.timer=window.setTimeout(()=>{Wt.timer=0,Fe.get(o)===Wt&&(o.repaint=!0,me())},Pe-(On-H.at)));else if(H.due){H.due=!1,(ye.canvas.width!==Sn||ye.canvas.height!==Dn)&&(ye.canvas.width=Sn,ye.canvas.height=Dn);let Xt=ye.ctx;Xt.setTransform(1,0,0,1,0,0),Xt.clearRect(0,0,Sn,Dn),Xt.setTransform(Te,0,0,Te,cn*Te,cn*Te),Me.paint(Xt,cn),Ke=H,H.since&&On-H.since>=H.over&&te(H);let xr=Math.max(0,Me.live?Math.min(lt.fade,Pe):lt.fade),vr=H.pic.tex!==null&&H.w===Sn&&H.h===Dn&&H.reach===cn,ya=xr>0?$(ye.canvas):null;vr&&ya&&H.glance&&U(ya,H.glance)&&z()?(At=!0,H.since=On,H.over=xr,H.even=!!Me.live,H.dx=(f.left-H.left)*Te/Sn,H.dy=-(f.top-H.top)*Te/Dn):vr||(H.since=0),H.glance=ya,H.w=Sn,H.h=Dn,H.at=On,H.left=f.left,H.top=f.top,H.reach=cn,be.push(H),ce=!1}}if(H.since){ce=!1;let Xt=(On-H.since)/H.over;Nt=Xt>=1?1:H.even?Xt:.5-.5*Math.cos(Math.PI*Xt),Xt<1&&b.add(o)}G("uAroundBox",(H.left-f.left-H.reach)/w,(H.top-f.top-H.reach)/w,H.w/Te/w,H.h/Te/w),G("uAroundScale",Te*w),G("uReach",cn/w)}else G("uAroundBox",0,0,1,1),G("uAroundScale",1),G("uReach",0);G("uTextured",ee?1:0),G("uRefract",ee?.refract??0),G("uMag",ee?.magnify??0),G("uDisp",ee?.dispersion??0),G("uBlurCenter",ee?.blurCenter??0),G("uBlurEdge",ee?.blurEdge??0),G("uBlurShift",Math.log2(Math.max(w*V/2.27,.001))),G("uFrost",ee?.frost??0),G("uBackSkip",Xe),G("uFrostBlur",Math.max(0,ee?.blur??0)/w),G("uFrostMix",I(ee?.blurMix??1));let Tn=Math.max(0,ee?.radial??0);G("uRadial",Tn*window.innerWidth/w,Tn*window.innerHeight/w);let Bt=ee?.bezel&&ee.bezel.depth>0?ee.bezel:void 0;G("uBezel",Bt?Bt.depth/w:0,Bt?Bt.bend/w:0,Bt?I(Bt.zoom??1,.25,8):1,Bt?Math.max(0,Bt.split??0):0),G("uBezelShine",Bt?I(Bt.shine??0):0);let et=f.face;if(et||ee?.tab||f.frame){let H=f.frame;G("uFrame",H?.shine??0,H?.sheen??0,H?.hairline??0,H?.hairlineCap??0),G("uFrameOn",I(H?.body??0),H?1:0),G("uTab",ee?.tab?.lift??0,ee?.tab?.size??0,ee?.tab?.zoom??1,ee?.tab?.dark?1:0),G("uFace",et?.lift??0,et?.gain??0,et?.curve??0,et?.saturation??0),G("uFaceBend",et?.bezel??0,et?.pull??0,I(et?.dim??0),et?.gamma??1),G("uFaceLight",et?.shine??0,et?.sheen??0,et?.hairline??0,et?.hairlineCap??0),G("uFaceMore",I(et?.share??1),Math.max(0,et?.frost??ee?.blur??0)/w,Math.max(1,et?.spread??3)/w);let Wt=et?.tint;G("uFaceTint",Wt?.color[0]??0,Wt?.color[1]??0,Wt?.color[2]??0,I(Wt?.alpha??0)),G("uFaceMade",et?.split??0,et?.squircle?1:I(H?.body??0)),G("uFaceAim",et?.kitLight!==void 0?-1:(et?.follow??0)*Qe(f).mix),G("uFaceCast",et?.shadow.y??0,et?.shadow.sigma??1,et?.shadow.alpha??0,ee?.tab?.px??1)}G("uCssPx",1/w),G("uSize",W,re),G("uRoom",Math.max(0,f.room?.x??0)*V,Math.max(0,f.room?.top??0)*V),G("uUnit",w*V),G("uDevicePx",1/(w*V)),G("uCenter",f.cx/w,f.cy/w),G("uHalf",Math.max(f.hx/w,.5),Math.max(f.hy/w,.5));let pt=Math.max(0,Math.min(f.radius,f.hx-.5,f.hy-.5)/w);G("uRadius",pt);let gn=ee?Bt?Bt.depth/w:f.band??0:0;G("uBand",gn);let an=H=>Math.min(Math.max(H,gn),Math.max(0,(Math.min(f.hx,f.hy)-.5)/w));G("uFieldRadius",an(pt));let[Hn,Xn,io,$n]=f.corners?f.corners.map(H=>Math.max(0,Math.min(H,f.hx-.5,f.hy-.5)/w)):[pt,pt,pt,pt];G("uCorners",Hn,Xn,io,$n),G("uFieldCorners",an(Hn),an(Xn),an(io),an($n)),G("uBodyX",f.bodyX/w),G("uDrop",(f.droplet?.x??0)/w,(f.droplet?.r??0)/w,(f.droplet?.k??0)/w);let St=f.droplets,rn=St?Math.min(rs.length,St.length):0;G("uDropCount",rn);for(let H=0;H<rn;H++)G(rs[H],St[H].x/w,St[H].y/w,St[H].r/w,St[H].k/w);let Dt=f.blob;G("uBlob",(Dt?.x??0)/w,(Dt?.y??0)/w,(Dt?.hx??0)/w,(Dt?.hy??0)/w),G("uBlobShape",(Dt?.r??0)/w,(Dt?.k??0)/w),G("uBlobNeck",(Dt?.neck?.x??0)/w,(Dt?.neck?.w??0)/w),G("uBlobFade",Dt?.fade?.amount??0,Dt?.fade?.reach??.5);let _n=Dt?.material;G("uBlobMat",I(_n?.frost??0),Math.max(0,_n?.blur??0)/w,Math.max(.05,_n?.bendCurve??1.6),.35*Math.max(.05,_n?.bendDepth??1)),G("uBlobLine",Math.max(0,_n?.borderWidth??0)/w,I(_n?.borderAlpha??0),_n?1:0,I(_n?.borderShade??1));let Ao=_n?.color??f.color;G("uBlobLook",Ao[0],Ao[1],Ao[2],Math.max(0,_n?.saturation??f.tune?.saturation??1)),G("uBevel",Math.max(f.bevel,2));let un=f.tune??{};G("uRim",.55*f.strength*(un.rim??1)),G("uCaustic",.08*f.strength*(un.caustic??1)),G("uInner",.1*f.strength*(un.inner??1)),G("uTopRefl",.3*f.strength*(un.reflection??1)),G("uTopBase",.02*f.strength*(un.reflection??1)),G("uRimWidth",Math.max(.05,un.rimWidth??1)),G("uFresnel",.02*(un.fresnel??1));let Qn=f.reflection?I(f.reflection.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)):0,Nn=Math.max(.01,lt.depth)*Math.max(1,Math.min(f.hx,f.hy,Qn||1/0))/w;G("uMirror",I(lt.line)*Ae,lt.band*Ae,Nn,I(lt.dim)),G("uSoft",Math.max(0,lt.soft)*Qn/w);let En=Math.max(lt.near+lt.mid+lt.far,.001);G("uSeen",lt.near/En,lt.mid/En,lt.far/En,Math.max(0,lt.gain)),G("uBounce",Math.max(0,lt.bounce),I(lt.tint)*De),G("uFall",Math.max(.05,lt.fall)),G("uUnder",Math.max(0,lt.under),Math.max(lt.under+.001,lt.underFull)),G("uBendCurve",Math.max(.05,un.bendCurve??1.6)),G("uEdgeBand",.35*Math.max(.05,un.bendDepth??1)),G("uSaturation",Math.max(0,un.saturation??1)),G("uFrostEdge",Math.max(.05,un.frostEdge??1)),G("uShadow",f.shadow*f.strength),G("uShadowSoft",f.shadowSoftness),G("uShadowOffset",f.shadowOffset),G("uShadowFlush",f.shadowFlush?1:0),G("uSurface",...f.surface),G("uColor",...f.color),G("uEdgeClear",f.edgeClear),G("uBorder",...f.border??f.color);let xa=f.outline&&f.outline.alpha>0?Math.max(0,f.outline.width):0;G("uBorderWidth",f.border?(Math.max(0,f.borderWidth??1)+xa)/w:0),G("uOutline",...f.outline?.color??f.color,xa?I(f.outline.alpha):0),G("uOutlineWidth",xa/w),G("uBorderAlpha",I(f.borderAlpha??1));let{aim:mr,mix:ii}=Qe(f);G("uLightDir",Math.cos(mr),Math.sin(mr)),G("uLightMix",ii);let qn=f.glow??hn(o);G("uGlow",(qn?.x??0)/w,(qn?.y??0)/w,(qn?.r??0)/w,Math.max(0,qn?.amount??0)),G("uGlowHalo",qn?.halo?qn.halo.around==="blob"&&Dt?2:1:0,I(qn?.halo?.amount??0)),G("uGlowBlob",I(qn?.blob??1));let Lt=he.get(o),lo=f.lightOf&&f.lightOf!==o?he.get(f.lightOf):void 0;if(lo)Lt={...lo,x:lo.x+lo.sx-lo.bodyX-f.screenX,y:lo.y+lo.sy-f.screenY};else if(dt.on&&f.pointerLight!==!1){if(!Lt){let Wt=Ye(o);Lt={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Wt&&getComputedStyle(Wt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},he.set(o,Lt)}Lt.sx=f.screenX+f.bodyX,Lt.sy=f.screenY,Lt.hx=f.hx,Lt.hy=f.hy,Lt.bodyX=f.bodyX,Lt.blob=Dt?{x:Dt.x,y:Dt.y,hx:Dt.hx,hy:Dt.hy}:null;let H=Lt.press||j.id!==-1&&Ze(o,Lt)&&Ue(o);H!==Lt.press&&(Ee=!0,H&&(Lt.x=j.x-f.screenX,Lt.y=j.y-f.screenY,Lt.onBlob=Be(Lt)&&(Math.abs(j.x-Lt.sx)>Lt.hx||Math.abs(j.y-Lt.sy)>Lt.hy))),Lt.press=H}let Bo=Lt?ln(Lt,f):null;Bo?G("uLight",Bo[0]/w,Bo[1]/w,Bo[2]/w,Bo[3]):G("uLight",0,0,1,0);let eo=o.button===!0&&kn.on?Ut.get(o):void 0,Xo=eo?Math.min(Et,eo.length/kt):0;G("uNearCount",Xo),Xo&&G("uNearFade",Math.max(.01,kn.lightFade));for(let H=0;H<Xo;H++){let Wt=Gt[H];for(let cn=0;cn<Wt.length;cn++){let Sn=H*kt+cn*4;G(Wt[cn],eo[Sn],eo[Sn+1],eo[Sn+2],eo[Sn+3])}G(nn[H],eo[H*kt+kt-2],eo[H*kt+kt-1])}if(ce&&q.sent.length===ft.length&&ft.every((H,Wt)=>H===q.sent[Wt]))return;q.sent=ft.slice(),(t.width<W||t.height<re)&&(t.width=Math.max(t.width,W),t.height=Math.max(t.height,re)),e.viewport(0,0,W,re),e.activeTexture(e.TEXTURE0),K&&_e?K.held=p(K.back,_e.back.canvas,!0,ge):e.bindTexture(e.TEXTURE_2D,K?.back.tex??vt.back),e.activeTexture(e.TEXTURE1),K&&_e?.front&&ve?p(K.front,_e.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ve&&K?.front.tex||vt.front),Ke&&At?([Ke.pic,Ke.was]=[Ke.was,Ke.pic],e.activeTexture(e.TEXTURE5),p(Ke.next,ye.canvas,!0)):Ke&&(e.activeTexture(Ke.since?e.TEXTURE5:e.TEXTURE2),p(Ke.since?Ke.next:Ke.pic,ye.canvas,!0)),$e?.since&&(Nt>=1?te($e):Re($e,Nt,W,re)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,$e?.pic.tex||vt.back);let va=et||ee?.tab||f.frame?Ft():Qt;D!==va&&(D=va,e.useProgram(va.program)),wt();let pr=ee&&!Dt?.material?Math.max(0,ee.blur??0)*Math.min(1,Math.max(.05,un.frostEdge??1))*V:0,Vn=pr>=st.sigma&&4*f.hx*f.hy*V*V>=st.area?Math.min(st.most,Math.floor(pr/st.texel)):0,gr=Vn>=2?Math.ceil(W/Vn)+1:0,br=Vn>=2?Math.ceil(re/Vn)+1:0;if(Vn>=2&&Ot(gr,br)){let H=1/(Vn*Oe.w),Wt=1/(Vn*Oe.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,vt.front),e.bindFramebuffer(e.FRAMEBUFFER,Oe.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,gr,br),e.uniform4f(D.frostPassAt,1,Vn,H,Wt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,W,re),e.bindTexture(e.TEXTURE_2D,Oe.tex),e.uniform4f(D.frostPassAt,2,Vn,H,Wt),D.frostPassHeld=2}else D.frostPassHeld&&(e.uniform4f(D.frostPassAt,0,1,0,0),D.frostPassHeld=0);let Mn=A(f,V,W,re,Xo,!!qn?.halo);Mn&&(e.enable(e.SCISSOR_TEST),e.scissor(Mn.x,re-Mn.y-Mn.h,Mn.w,Mn.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,W,re),Mn?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,Mn.x,t.height-re+Mn.y,Mn.w,Mn.h,Mn.x,Mn.y,Mn.w,Mn.h)):o.ctx.drawImage(t,0,t.height-re,W,re,0,0,W,re),o.drawn?.()},le=new Set,Se=o=>{let u=!1;for(let y of[...le])y(o)?u=!0:le.delete(y);return u},de=!1,Ge=0,gt=o=>{let u=Ge?Math.min((o-Ge)/1e3,.03333333333333333):.016666666666666666;Ge=o,de=Se(u),de?requestAnimationFrame(gt):Ge=0},ue=()=>{de||!le.size||(de=!0,requestAnimationFrame(gt))},He=0,ot=0,bt=o=>{if(He=0,sn)return;let u=ot?Math.min((o-ot)/1e3,1/30):1/60;ot=o;let y=Ct.matches,v=ae.active&&!y?1:0,k=ae.mix;ae.mix+=(v-ae.mix)*Math.min(1,u*6),Math.abs(ae.mix-v)<.002&&(ae.mix=v);let x=ae.moved||ae.mix!==k;ae.moved=!1;let f=ae.mix!==v;rt=xt||f,Se(u)&&(f=rt=!0);let q=kn.on;if(!q&&Ut.size){for(let w of Ut.keys())w.near=void 0,w.dirty=!0;Ut.clear()}let ne=[],V=!1,W=!1,re=Bn;Bn=!1;for(let w of Pt){let ee=w.step(u,y),ce=Po(w,u,y),K=ee||ce,_e=fn(w,u,y),ve=wn(w,u,y),Xe=_e||ve;(K||Xe)&&(f=rt=!0);let ge=q&&w.button===!0;ge&&w.visible!==An.has(w)&&(re=!0);let De=b.delete(w);if(!w.visible)continue;let Ae=w.repaint===!0;if(w.around==="changed"){let Ie=Fe.get(w);Ie&&V?W=!0:(w.around=void 0,Ie&&(V=De=Ie.due=!0))}if(K||Xe||w.dirty||Ae||x||De){let Ie=!(K||Xe||w.dirty||Ae||x),Me=w.dirty;w.dirty=!1,w.repaint=!1;let Ke=!(K||Xe||Me||Ae);ge?ne.push({v:w,refresh:Me,repaint:K||Me||Ae,kept:Ie,lightOnly:Ke}):se(w,Me,K||Me||Ae,void 0,Ie,Ke)}}if(q&&(ne.length||re)){let w=new Map;for(let K of ne)w.set(K.v,K.v.lens(K.refresh));let{changed:ee,regrouped:ce}=so(w);for(let K of ne)se(K.v,K.refresh,K.repaint||ce.has(K.v),w.get(K.v),K.kept,K.lightOnly&&!ee.has(K.v)&&!ce.has(K.v));for(let K of ee)K.visible&&!ne.some(_e=>_e.v===K)&&se(K,!1,ce.has(K),w.get(K))}if(Ee&&(f=!0),Ee=!1,f)for(let w of be)w.busy=!0;if(be.length=0,xt=f,f)me();else{He||(ot=0);let w=!1;for(let[ee,ce]of Fe)ce.busy&&(ce.busy=!1,ce.due=!0,ce.at=0,ee.repaint=!0,w=!0);w&&me()}(b.size||W)&&me()},me=()=>{!He&&!sn&&(He=requestAnimationFrame(bt))},ke=()=>{for(let o of Pt)o.dirty=!0;me()},Le=120,P={at:0,timer:0,boxes:new Set,beside:new Set},we=()=>{let o=Le-(performance.now()-P.at);if(o>1){P.timer=window.setTimeout(we,o);return}P.timer=0,P.boxes.clear();let u=!1;for(let y of P.beside)Pt.has(y)&&(y.around="changed",u=!0);P.beside.clear(),u&&me()};window.addEventListener("scroll",o=>{let u=o.target instanceof Element?o.target:null;if(!(!u||!Fe.size)){if(!P.boxes.has(u)){P.boxes.add(u);let y;for(let[v,k]of Fe){if(!v.visible||!k.w||P.beside.has(v)||u.contains(v.canvas))continue;y??(y=u.getBoundingClientRect());let x=v.canvas.getBoundingClientRect();y.right>x.left-k.reach&&y.left<x.right+k.reach&&y.bottom>x.top-k.reach&&y.top<x.bottom+k.reach&&(P.beside.add(v),v.around="moving")}}P.at=o.timeStamp,P.timer||(P.timer=window.setTimeout(we,Le))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(ae.x=o.clientX,ae.y=o.clientY,ae.active=!0,ae.moved=!0,me())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ae.active=!1,ae.moved=!0,me()}),window.addEventListener("pointerdown",o=>{if(!_t.on||o.button!==0||Ct.matches||!(o.target instanceof Node)||Kn.has(o))return;let u=null,y=null;for(let x of Pt){let f=Ye(x);if(!(x.pull!==!0||!f||!f.contains(o.target)||f.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(je.get(x)?.by)return;(!y||y.contains(f))&&(u=x,y=f)}}if(!u||!y)return;let v=mn(u);if(!v.moved){let x=getComputedStyle(y).translate;v.own=!x||x==="none"?null:x.split(" ")}let k=it(y,v);v.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:k.x,cy:k.y,lastX:k.x,lastY:k.y,size:Math.max(y.offsetWidth,y.offsetHeight)},v.driftX=v.driftY=0,u.held=!0,me()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let u of je.values())u.by?.id===o.pointerId&&(u.by.nowX=o.clientX,u.by.nowY=o.clientY,me())},{passive:!0,capture:!0});let xe=o=>{for(let[u,y]of je)y.by?.id===o.pointerId&&(Pn(u,y),me())};window.addEventListener("pointerup",xe,{passive:!0,capture:!0}),window.addEventListener("pointercancel",xe,{passive:!0,capture:!0});let Ne=()=>{ae.moved=!0,me()};window.addEventListener("pointermove",o=>{!dt.on||o.pointerId!==j.id||(j.x=o.clientX,j.y=o.clientY,j.over=o.target,Ne())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!dt.on||o.button!==0||Kn.has(o)||(j.x=o.clientX,j.y=o.clientY,j.over=o.target,j.id=o.pointerId,Ne())},{passive:!0,capture:!0});let ht=o=>{if(o.pointerId===j.id){j.id=-1;for(let u of he.values())u.press=!1;Ne()}};window.addEventListener("pointerup",ht,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ht,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Kn.has(o)||!(o.target instanceof Node))return;let u=o.target instanceof Element?o.target.closest(ut):null,y=u&&!u.matches('[data-disabled], [aria-disabled="true"]')?u:null,v=null,k=null;for(let f of Pt){let q=Ye(f);!q||q.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(f.button===!0||!!f.flash?!(f.pressArea??q).contains(o.target):!y||f.choices===!1||!f.visible||!q.contains(y))||(!k||k.contains(q))&&(v=f,k=q)}let x=v&&zt(v,o.clientX,o.clientY,v.button===!0||v.flash?void 0:y??void 0);x&&(x.by=o.pointerId)},{passive:!0,capture:!0});let Y=o=>{for(let u of Yt.values())u.by===o.pointerId&&(u.by=-1,me())};window.addEventListener("pointerup",Y,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Y,{passive:!0,capture:!0});let fe=o=>{if(o.key!==" "&&o.key!=="Enter")return;let u=o.type==="keydown";if(u&&o.repeat)return;if(!u){for(let q of Yt.values())q.key=!1;return me()}let y=document.activeElement;if(!y)return;let v=y.closest(ut),k=v&&!v.matches('[data-disabled], [aria-disabled="true"]')?v:null,x=null,f=null;for(let q of Pt){let ne=Ye(q);if(!(!ne||ne.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(q.button===!0){if(!y.contains(q.canvas))continue;let V=zt(q);V&&(V.key=!0)}else k&&q.choices!==!1&&q.visible&&ne.contains(k)&&(!f||f.contains(ne))&&(x=q,f=ne)}if(x&&k){let q=k.getBoundingClientRect(),ne=zt(x,q.left+q.width/2,q.top+q.height/2,k);ne&&(ne.key=!0)}me()};window.addEventListener("keydown",fe,!0),window.addEventListener("keyup",fe,!0),window.addEventListener("focusout",()=>{for(let o of Yt.values())o.key=!1;me()},!0);let Q=o=>{if(o.key!==" "&&o.key!=="Enter")return;let u=o.type==="keydown";if(u&&(!dt.on||o.repeat))return;let y=document.activeElement;for(let[v,k]of he){let x=u&&!k.free&&!!y&&y.contains(v.canvas);x&&!k.key&&!k.press&&(k.x=k.bodyX,k.y=0),k.key=x}me()};return window.addEventListener("keydown",Q,!0),window.addEventListener("keyup",Q,!0),window.addEventListener("focusout",()=>{for(let o of he.values())o.key=!1;me()},!0),new MutationObserver(ke).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ke).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ke),window.addEventListener("resize",ke,{passive:!0}),t.addEventListener("webglcontextlost",()=>{sn=!0;for(let o of Pt)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,u]of je){let y=Ye(o);o.held=!1,y&&u.moved&&(y.style.translate=""),y&&u.scaled&&(y.style.scale="")}je.clear(),ue(),So=void 0}),{prepare:tt,add:o=>{Pt.add(o),Bn=!0,me()},remove:o=>{Pt.delete(o),he.delete(o),Yt.delete(o),o.button===!0&&(Bn=!0,me()),Ut.delete(o),An.delete(o),o.near=void 0;let u=je.get(o);if(u){je.delete(o),o.held=!1;let k=Ye(o);k&&u.moved&&(k.style.translate=""),k&&u.scaled&&(k.style.scale="")}let y=Fe.get(o);y&&(Fe.delete(o),b.delete(o),clearTimeout(y.timer),e.deleteTexture(y.pic.tex),e.deleteTexture(y.was.tex),e.deleteTexture(y.next.tex));let v=oe.get(o);v&&(oe.delete(o),e.deleteTexture(v.back.tex),e.deleteTexture(v.front.tex))},wake:me,light:(o,u)=>{o.button===!0||u?.press?zt(o,void 0,void 0,void 0,u?.on,u?.press===!0&&o.button!==!0,u?.brief):zt(o,void 0,void 0,u?.on??Ye(o)??void 0,void 0,!1,u?.brief)},lit:o=>(Yt.get(o)?.glow.x??0)>.004||(he.get(o)?.glow.x??0)>.004,drive:o=>(le.add(o),sn?ue():me(),()=>{le.delete(o)}),resolveColor:Z}}var So;function Ln(){return typeof window>"u"?null:(So===void 0&&(So=Vi()),So)}var Yi=Symbol.for("pv"),ji=0;function Kt(t,e,n,a,s,r){e||(e={});var i,l,d=e;if("ref"in d&&typeof t!="function")for(l in d={},e)l=="ref"?i=e[l]:d[l]=e[l];var g={type:t,props:d,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Yi,__v:--ji,__i:-1,__u:0};return(s||r)&&(g.__source=s,g.__self=r),nt.vnode&&nt.vnode(g),g}var cs=1.08,Ki=1.04,ds=.08,Ji=6,Zi=.25,fs=new WeakMap;var hs=.16,ms=.15,aa={x:24,y:20},Io={amount:.5,in:30,out:5,even:4,back:12},ra={after:120,apart:50},ps=0,gs=0;function Xa(t,e){let n=()=>{let a=Math.max(ps,gs+ra.after)-performance.now();if(a>0)return t(window.setTimeout(n,a));ps=performance.now()+ra.apart,t(0),e()};t(window.setTimeout(n,ra.after))}var Ua=24,Wa=128,$a=`
${na}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function qa(){return Kt("style",{href:"liquid-glass",precedence:"default",children:$a})}function bs({material:t="clear",droplet:e="none",tint:n=.6,blur:a=0,backdrop:s,live:r=!1,slack:i=0,except:l,trigger:d,disabled:g=!1,swell:c=!0,pulse:h,pulseHold:p,pull:m=!0,restHeight:_,optics:O}){let L=Zt(null),B=Zt(e);B.current=e;let C=Math.max(0,typeof i=="number"?i:i.x??0),T=Math.max(0,typeof i=="number"?i:i.y??0),R=typeof i=="object"&&!!i.fixedWidth,pe=Zt({tint:n,blur:a,optics:O,restHeight:_});pe.current={tint:n,blur:a,optics:O,restHeight:_};let oe=Zt(null);Cn(()=>oe.current?.(),[e,n,a,O,_]);let ye=Zt(null),be=Zt(p);be.current=p;let Fe=Zt(null),Te=Zt(e);Cn(()=>{let S=Te.current;Te.current=e,S!==e&&S!=="none"&&e!=="none"&&Fe.current?.()},[e]);let b=Zt(h);return Cn(()=>{Object.is(b.current,h)||(b.current=h,ye.current?.())},[h]),Cn(()=>{let S=L.current,E=S?.parentElement,J=S?.getContext("2d"),X=g?null:Ln();if(!S||!E||!J||!X)return;let $=t==="clear",U=0,N=0,z=!1,te=null,Re=null,Pe=[1,1,1],We=[[1,1,1],[1,1,1]],rt=null,xt=1,vt=null,qe=!1,ze=1,st=!1,Oe=!1,Ot=!1,yt=!1,Qt=!1,D={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Tt={x:0,v:0},tt={x:0,v:0},Ft={x:0,v:0},vn={x:1,v:0},ft={x:0,v:0},Ve=[],mt=[],G=(Qe,ln,Et,Gt)=>{let nn=`${ln.toFixed(1)}|${Et.toFixed(3)}|${Gt.toFixed(3)}`;if(mt[Qe]===nn)return;mt[Qe]=nn;let kt=Ve[Qe].el.style;kt.setProperty("--glass-drop-x",`${ln.toFixed(1)}px`),kt.setProperty("--glass-drop-size",Et.toFixed(3)),kt.setProperty("--glass-drop-out",Gt.toFixed(3))},wt=0,en=0,Pt=0,Ct=0,sn=[],It=0,Vt=0,yn=0,tn=!1,Z=()=>{tn=!1,yt?(tt.v+=aa.x,Ft.v+=aa.y):yn=hs},ae=0,j=0,he="",Ee="",Ye="",Be=Qe=>{he!==Qe&&(he=Qe,Qe?E.style.setProperty("--glass-bend",Qe):E.style.removeProperty("--glass-bend"))},Ze=()=>1+2*Ji/Math.max(U,1),Ue={canvas:S,ctx:J,dirty:!0,visible:!1,button:c,pull:m&&c,grow:1,step:(Qe,ln)=>{if(ln){Tt.x=tt.x=Ft.x=Tt.v=tt.v=Ft.v=0,ft.x=z&&B.current==="apart"?1:0,ft.v=0;for(let Ht of sn)Ht.x=ft.x,Ht.v=0;return It=ft.x?0:1,j=yt?1:0,Vt=yn=ae=0,tn=!1,Be(""),vn.x=1,Ue.grow=1,ze!==1&&(Ue.dirty=!0),ze=1,!1}let Et=Vt>0;Vt=Math.max(0,Vt-Qe);let Gt=yn>0;yn=Math.max(0,yn-Qe);let nn=yt||Et||Gt?1:0,kt=Ot||c&&Ue.held===!0||Et,on=kt?Math.min(cs,Ze()):nn?Math.min(Ki,Ze()):1,Un=Je(Tt,kt?1:0,$t.press,Qe),Ut=Je(tt,nn,$t.hoverX,Qe),An=Je(Ft,nn,$t.hoverY,Qe),Bn=Je(vn,on,$t.press,Qe),Jt=B.current==="apart"&&Ue.visible&&!Ot,pn=Ve.length>0,Rn=z?Je(ft,Jt?1:0,pn?Jt?$t.budBody:$t.budIn:Jt?$t.dropletOut:$t.dropletIn,Qe):!1;Ct=pn&&Jt?Ct+Qe:0;for(let Ht=0;Ht<Ve.length;Ht++){let M=Jt&&Ct>=Gn.wait+(Ht?Gn.lead+(Ht-1)*Gn.stagger:0);(Je(sn[Ht]??(sn[Ht]={x:0,v:0}),M?1:0,M?$t.budOut:$t.budIn,Qe)||Jt&&!M)&&(Rn=!0)}It=I(It+(Jt?-1:1)*Qe*12),tn&&(Jt||ft.x<ms)&&Z(),ae=I(ae+((Et?1:0)-ae)*Math.min(1,Qe*(Et?Io.in:Io.out))),!Et&&ae<.004&&(ae=0),j=I(j+(nn-j)*Math.min(1,Qe*(nn>j?Io.even:Io.back)));let so=ae*Io.amount*2*ds;Be(ae?`${(1+so*(tt.x-j)*N/Math.max(U,1)).toFixed(4)} ${(1+so*(Ft.x-j)).toFixed(4)}`:""),Ue.grow=vn.x;let Wn=1-ze>.004;return ze=Wn?ze+(1-ze)*Math.min(1,Qe*14):1,Un||Ut||An||Bn||Rn||Et||Gt||tn||ae>0||Wn||$&&r&&Ue.visible},lens:Qe=>{if(Qe){U=E.offsetWidth,N=E.offsetHeight;let W=getComputedStyle(E),re=ge=>ge.endsWith("%")?Math.min(U,N)*parseFloat(ge)/100:parseFloat(ge)||0,w=re(W.borderTopLeftRadius);te=w>=Math.min(U,N)/2-.5?null:w;let ee=[w,re(W.borderTopRightRadius),re(W.borderBottomRightRadius),re(W.borderBottomLeftRadius)];Re=te!==null&&ee.some(ge=>Math.abs(ge-w)>.01)?ee:null;let ce=z,K=B.current==="none"?[]:[...E.children].filter(ge=>ge.hasAttribute("data-glass-drop"));z=K.length>0;let _e=K.length===1?K[0].dataset.glassDrop:"",ve=_e==="above"||_e==="beside";Ve=K.length>1||ve?K.map(ge=>({x:ge.offsetLeft+E.clientLeft+ge.offsetWidth/2-U/2,y:ge.offsetTop+E.clientTop+ge.offsetHeight/2-N/2,r:ge.offsetWidth/2,el:ge})).sort((ge,De)=>ge.x-De.x).slice(0,4):[],mt.length=0,wt=Ve.length>1?Math.max(0,U/2-(Ve[0].x-Ve[0].r-Math.max(0,Ve[1].x-Ve[1].r-Ve[0].x-Ve[0].r))):0,en=_e==="above"?Math.max(0,-N/2-(Ve[0].y-Ve[0].r)):0,Pt=_e!=="beside"?0:Ve[0].x<0?-Math.max(0,-U/2-(Ve[0].x-Ve[0].r)):Math.max(0,Ve[0].x+Ve[0].r-U/2),z!==ce&&X.wake();let Xe=X.resolveColor(ro(E.parentElement));if(Pe=[Xe[0],Xe[1],Xe[2]],$){let ge=pe.current.optics,De=.2126*Pe[0]+.7152*Pe[1]+.0722*Pe[2],Ae=ge?.tintColor||getComputedStyle(E).getPropertyValue("--glass-tint").trim()||(De>.5?"":ge?.dark?.tintColor??""),Ie=Ae?X.resolveColor(Ae):null,Me=Ie?[Ie[0],Ie[1],Ie[2]]:De>.5?[1,1,1]:[0,0,0],Ke=.2126*Me[0]+.7152*Me[1]+.0722*Me[2]>.5?"light":"dark";E.dataset.glassTone!==Ke&&(E.dataset.glassTone=Ke),qe=Ke==="dark",We=[Me,Me];let At=qe?{...ge,...ge?.dark}:ge,$e=At?.borderColor&&(At.borderAlpha??0)>0?X.resolveColor(At.borderColor):null;rt=$e?[[$e[0],$e[1],$e[2]],[$e[0],$e[1],$e[2]]]:null,xt=$e?I((At?.borderAlpha??0)*$e[3]):1;let Nt=(At?.outlineAlpha??0)>0?X.resolveColor(At?.outlineColor||"#000000"):null;vt=Nt?{color:[Nt[0],Nt[1],Nt[2]],alpha:I((At?.outlineAlpha??0)*Nt[3])}:null,ze=1,Oe=!0}else{let ge="glassReady"in E.dataset,De=E.style.transition;E.style.transition="none",ge&&delete E.dataset.glassReady;let Ae=getComputedStyle(E),Ie=X.resolveColor(Ae.backgroundColor),Me=Ae.borderTopStyle==="solid"&&parseFloat(Ae.borderTopWidth)||0,Ke=X.resolveColor(Ae.borderTopColor),At=Ae.backgroundImage!=="none"||Ae.borderTopStyle!=="solid"&&Ae.borderTopStyle!=="none";ge&&(E.dataset.glassReady="",getComputedStyle(E).backgroundColor),E.style.transition=De;let $e=Jn(Pe,[Ie[0],Ie[1],Ie[2]],Ie[3]),Nt=Me>0&&Ke[3]>.02?Jn($e,[Ke[0],Ke[1],Ke[2]],Ke[3]):null;st=At||Ie[3]<.02&&!Nt;let Tn=Oe?Jn(We[0],We[1],ze):$e,Bt=Oe&&rt?Jn(rt[0],rt[1],ze):Nt??$e,et=Oe&&(Tn.some((pt,gn)=>Math.abs(pt-$e[gn])>.004)||!!rt!=!!Nt);We=[Tn,$e],rt=Nt?[Bt,Nt]:null,ze=et?0:1,Oe=!0,et&&X.wake()}}if(U<2||N<2)return null;if(st)return Qt&&(Qt=!1,delete E.dataset.glassReady),null;let ln=I(Tt.x,-.12,1.15),Et=Math.max(.5,vn.x),Gt=ie(1,Math.min(cs,Ze()),ln)/Et,nn=N*ds/Et,kt=Ve.length>0,on=z?I(ft.x,0,kt?1.2:1.06):0,Un=kt?wt*on:N*(1+Zi)*on,Ut=en*(1-on),An=Math.abs(Pt)*(1-on),Bn=Math.sign(Pt),Jt=Math.max(1,pe.current.restHeight??N),pn=N/2*Gt+nn*Ft.x,Rn=(U/2-N/2)*Gt+nn*ie(tt.x-Ft.x,tt.x*.5,at(0,.15,on)),so=kt?Math.ceil((Ve[Ve.length-1].x-(U/2-wt))*Gn.overshoot)+2:0,Wn=Math.max(U/2*Gt+nn*tt.x,!kt&&on>.001?Rn+pn:0),Ht=Ue.pulled?.sx??1,M=Ue.pulled?.sy??1,F=Ht===1&&M===1?0:Math.max(U,N)<=_t.smallUntil?_t.smallStretchMax:_t.stretchMax,A=c?Math.ceil(Ia(N)/4)+3:0,se=pe.current.optics,le=(se?.shadow??1)>0,Se=(c?34:34*.6)*Math.max(.05,se?.shadowSoftness??1)*1.5,de=((c?22:22*.5)*Math.max(0,se?.shadowOffset??1)*1.6+Se)/Ro,Ge=le&&(se?.shadowSoftness??1)>1?Math.ceil(Jt*Se/Ro)+8:0,gt=se?.bendMode!=="bezel"?0:se.bendDepth===void 0?Math.min(.3*Math.min(U,N),36):I(se.bendDepth)*Math.min(U,N)/2,ue=gt>0?{depth:gt,bend:(se?.refraction??2)*.5*gt,zoom:se?.zoom,split:.2*Math.max(0,se?.dispersion??.6),shine:se?.rimShine}:void 0,He=ue&&ue.bend<0?Math.ceil(-ue.bend)+2:0,ot=W=>Math.max(8,Math.ceil(Wn*(1+W)-U/2+2),A,so,Ge,He,Pt?Math.ceil(Math.abs(Pt))+10:0),bt=W=>Math.max(10,Math.ceil(pn*(1+W)-N/2+2),A,Math.ceil(Ge/3),He,en?Math.ceil(en)+10:0),me=ot(F),ke=bt(F),Le=Math.max(le?Math.round(Jt*Math.max(.8,de+.08)+4)+(Ge?8:0):ke,He),P=ke+(C>0||T>0?(Ua-(Math.ceil(N)+ke+Le)%Ua)%Ua:0),we=F?{x:me-ot(0),top:ke-bt(0)}:void 0,xe=C>0&&!R?(Wa-(Math.ceil(U)+2*me)%Wa)%Wa:0,Ne=`${me+U/2}px ${P+N/2}px`,ht=Ht===1&&M===1?"":`${(1/Ht).toFixed(6)} ${(1/M).toFixed(6)}`;(ht!==Ee||ht&&Ne!==Ye)&&(S.style.transformOrigin=Ye=Ne,S.style.scale=Ee=ht);let Y=E.getBoundingClientRect(),fe=I(Tt.x),Q=Jt/Ro,o=ie(Ro*.42,62,fe),u=te===null?999:te*(pn/(N/2)),y=Re?Re.map(W=>W*(pn/(N/2))):void 0,{tint:v,blur:k,optics:x}=pe.current,f=Math.max(I(x?.light??1,0,3),1e-4),q=N*.34*M*at(0,.15,on)*(1-at(.8,1,on)),ne=Math.hypot(pn*M,Un*Gt*Ht/2)-pn*M,V=kt?Ve.flatMap((W,re)=>{let w=Math.min(sn[re]?.x??0,1+Gn.overshoot),ee=ie(Gn.seed,1,at(0,Math.min(1,Gn.grown+re*Gn.grownStep),w)),ce=ie(ie(Ve[0].x,W.x,I(Gn.from)),W.x,w);if(G(re,ce-W.x,ee,I(w)),w<=.001)return[];let K=Jt*Gn.softness*at(0,.15,w)*(1-at(.8,1,w));return[{x:ce,y:W.y+Ut/2,r:W.r*ee,k:K*(1-.6*It)}]}):void 0;return{left:-me-E.clientLeft,top:-P-E.clientTop,width:U+2*me+xe,height:N+P+Le,room:we,unit:Q,cx:me+U/2,cy:P+N/2-Ut/2,hx:((U/2-Un/2)*Gt+nn*tt.x)*Ht+An/2,hy:pn*M+Ut/2,radius:u,corners:y,bodyX:-Un/2*Gt*Ht+Bn*An/2,droplets:V,droplet:!kt&&on>.001?{x:Rn*Ht,r:pn*M,k:ie(q,Math.min(q,4*ne),It)}:void 0,bevel:(te===null?o:Math.min(o,u/Q*1.2))*Math.max(.05,x?.bevel??1),band:te===null||z?void 0:o*.35*Math.max(.05,x?.bendDepth??1),shadow:.12*ie(.55,1,fe)*Math.max(0,x?.shadow??1)/f,shadowSoftness:34*ie(.6,1,fe)*Math.max(.05,x?.shadowSoftness??1),shadowOffset:22*ie(.5,1,fe)*Math.max(0,x?.shadowOffset??1),shadowFlush:x?.shadowFlush,strength:f,tune:x&&{rim:x.rim,rimWidth:x.rimWidth,fresnel:x.fresnel,inner:x.inner,reflection:x.reflection,caustic:x.caustic,mirror:x.mirror,bendCurve:x.bendCurve,bendDepth:x.bendDepth,saturation:x.saturation,frostEdge:x.frostEdge},color:Jn(We[0],We[1],ze),border:rt?Jn(rt[0],rt[1],ze):void 0,borderAlpha:$?xt:void 0,borderWidth:$?x?.borderWidth:void 0,outline:$&&vt?{...vt,width:Math.max(0,x?.outlineWidth??1)}:void 0,surface:Pe,edgeClear:.2,cursorLight:x?.cursorLight??!0,pointerLight:!0,reflection:$?{height:Jt,live:r,paint:(W,re)=>{let w=E.getBoundingClientRect(),ee={left:w.left+(w.width-U)/2-me,top:w.top+(w.height-N)/2-P,width:U+2*me+xe,height:N+P+Le};Eo(W,(s?E.closest(s):null)??document.body,ee,re,{skip:ce=>ce===E||ce.hasAttribute("data-glass-skip")&&!(s&&ce.matches(s))||!!l&&ce.matches(l),onStale:ut})}}:void 0,refraction:$?{paint:W=>{W.translate(me,P);let re=oa(Pe),w=re!==D.fill;D.fill=re,W.fillStyle=re,W.fillRect(-me,-P,U+2*me+xe,N+P+Le);let ee=(s?E.closest(s):null)??document.body,ce=E.getBoundingClientRect(),K=ce.left+(ce.width-U)/2,_e=ce.top+(ce.height-N)/2,ve=W.canvas,Xe=`${ve.width}:${ve.height}:${Math.round(K*2)}:${Math.round(_e*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,ge=performance.now();D.ctx||(D.ctx=D.canvas.getContext("2d"));let De={left:K-me,top:_e-P,right:K+U+me,bottom:_e+N+Le},Ae=K-D.lx+scrollX-D.sx,Ie=_e-D.ly+scrollY-D.sy,Me=D.pinned.filter(St=>{let rn=St.getBoundingClientRect();return rn.width>0&&rn.height>0&&rn.right>De.left&&rn.left<De.right&&rn.bottom>De.top&&rn.top<De.bottom}),Ke=scrollX===D.sx&&scrollY===D.sy?Me.every(St=>D.painted.includes(St)):D.rigid&&!Me.length&&!D.pins.some(St=>St.right>Ae-me&&St.left<Ae+U+me&&St.bottom>Ie-P&&St.top<Ie+N+Le),At=!r&&Ke&&D.size===`${ve.width}:${ve.height}`&&Math.abs(Ae)<.05&&Math.abs(Ie)<.05,$e=W.getTransform(),Nt=Xe!==D.key,Tn=!r&&D.ex+D.ey>0&&Ke&&$e.a===D.a&&$e.d===D.d&&Ae-me>D.box.left-.05&&Ie-P>D.box.top-.05&&Ae+U+me<D.box.right+.05&&Ie+N+Le<D.box.bottom+.05,Bt=D.scrolled;D.scrolled=!1,D.near!==Ue.near&&(D.near=Ue.near,D.stale=!0);let et=ge-D.at>(r?12:"glassRapido"in E.dataset?30:120),pt=At&&Bt,gn=!!D.ctx&&(D.stale||(Tn?w:Nt&&!At||et&&!pt));if(clearTimeout(D.timer),D.timer=0,D.ctx&&gn){D.stale=!1,D.key=Xe,D.at=ge,D.size=`${ve.width}:${ve.height}`,D.lx=K,D.ly=_e,D.sx=scrollX,D.sy=scrollY;let St=r?0:C,rn=r?0:T,Dt=Math.round(St*$e.a),_n=Math.round(rn*$e.d);D.ex=Dt,D.ey=_n,D.a=$e.a,D.d=$e.d,D.e=$e.e,D.f=$e.f,D.box={left:-me-St,top:-P-rn,right:U+me+St,bottom:N+Le+rn};let Ao={left:De.left-St,top:De.top-rn,right:De.right+St,bottom:De.bottom+rn};(D.canvas.width!==ve.width+2*Dt||D.canvas.height!==ve.height+2*_n)&&(D.canvas.width=ve.width+2*Dt,D.canvas.height=ve.height+2*_n);let un=D.ctx;un.setTransform(1,0,0,1,0,0),un.clearRect(0,0,D.canvas.width,D.canvas.height),un.setTransform($e.a,$e.b,$e.c,$e.d,$e.e+Dt,$e.f+_n);let Qn={pinned:[],touched:!1,loose:!1};mo(un,ee,{origin:{left:K,top:_e},region:Ao,pinnedIn:De,skip:Nn=>Nn===E||Nn.hasAttribute("data-glass-skip")&&!(s&&Nn.matches(s))||!!Ue.near?.includes(Nn)||!!l&&Nn.matches(l),onStale:()=>{D.stale=!0,Ue.dirty=!0,X.wake()},found:Qn}),D.pinned=Qn.pinned,D.rigid=!Qn.loose,D.painted=[],D.pins=[];for(let Nn of Qn.touched?Qn.pinned:[]){let En=Nn.getBoundingClientRect();En.width>0&&En.height>0&&En.right>De.left&&En.left<De.right&&En.bottom>De.top&&En.top<De.bottom&&(D.painted.push(Nn),D.pins.push({left:En.left-K,top:En.top-_e,right:En.right-K,bottom:En.bottom-_e}))}}W.save(),W.setTransform(1,0,0,1,0,0);let an=Tn&&!gn,Hn=an?-Math.round(D.ex+D.a*Ae+D.e-$e.e):-D.ex,Xn=an?-Math.round(D.ey+D.d*Ie+D.f-$e.f):-D.ey;W.drawImage(D.canvas,Hn,Xn),W.restore(),(an?!At||!Bt&&ge-D.at>ra.after:pt&&et&&!gn)&&Xa(St=>D.timer=St,()=>{D.stale=!0,Ue.repaint=!0,X.wake()});let io=`${ve.width}:${ve.height}:${Hn}:${Xn}`,$n=io!==D.read;return D.read=io,an&&$n&&(gs=ge),gn||w||$n},refract:ie(44,37,fe)*Math.max(0,x?.refraction??1),magnify:Math.max(0,x?.magnify??0),dispersion:Math.max(0,x?.dispersion??.12),blurCenter:Math.max(0,x?.clearBlur??.35),blurEdge:Math.max(0,x?.clearBlurEdge??2.2),frost:I(qe?x?.dark?.tint??v:v),blur:k,blurMix:x?.frostMix,radial:x?.bendMode==="radial"?.065*Math.max(0,x?.refraction??1):void 0,bezel:ue}:void 0,screenX:Y.left+Y.width/2,screenY:Y.top+Y.height/2,scale:Y.width/Math.max(U*Ht,.001)}},drawn:()=>{Qt||(Qt=!0,E.dataset.glassReady="")},lost:()=>{delete E.dataset.glassReady,Ue.grow=1}},fn=()=>E.matches(":disabled, [aria-disabled='true']"),ut=()=>{Ue.dirty=!0,X.wake()};oe.current=ut,Fe.current=()=>{!c||E.matches(":disabled")||(z&&B.current==="merged"&&ft.x>=ms?tn=!0:Z(),ut())},ye.current=()=>{!c||E.matches(":disabled")||(yt&&(tt.v+=aa.x,Ft.v+=aa.y),Vt=Math.max(0,be.current??hs),X.light(Ue),ut())},fs.set(E,()=>{X.light(Ue),ut()});let Yt=()=>fs.delete(E),jt=()=>{!c||fn()||(Ot=!0,X.wake())},zt=()=>{Ot=!1,X.wake()},wn=Qe=>{!c||Qe.pointerType!=="mouse"||fn()||(yt=!0,ut())},hn=()=>{Ot=!1,yt=!1,ut()},je=(d?E.closest(d):null)??E;je!==E&&(Ue.pressArea=je),je.addEventListener("pointerdown",jt),je.addEventListener("pointerup",zt),je.addEventListener("pointercancel",zt),je.addEventListener("pointerenter",wn),je.addEventListener("pointerleave",hn);let mn=new IntersectionObserver(([Qe])=>{Ue.visible=Qe.isIntersecting,ut()});mn.observe(E);let it=new ResizeObserver(ut);it.observe(E),E.addEventListener("glass-measure",ut);let Pn=new MutationObserver(ut);Pn.observe(E,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Po=Qe=>{let ln=Qe.target instanceof Element?Qe.target:null;if(!ln)D.scrolled=!0;else if(ln.contains(E))D.stale=!0;else{let Et=ln.getBoundingClientRect(),Gt=S.getBoundingClientRect();if(!(Et.right>Gt.left&&Et.left<Gt.right&&Et.bottom>Gt.top&&Et.top<Gt.bottom))return}Ue.repaint=!0,X.wake()};return X.add(Ue),()=>{X.remove(Ue),clearTimeout(D.timer),J.clearRect(0,0,S.width,S.height),mn.disconnect(),it.disconnect(),E.removeEventListener("glass-measure",ut),Pn.disconnect(),je.removeEventListener("pointerdown",jt),je.removeEventListener("pointerup",zt),je.removeEventListener("pointercancel",zt),je.removeEventListener("pointerenter",wn),je.removeEventListener("pointerleave",hn),delete E.dataset.glassReady,delete E.dataset.glassTone,E.style.removeProperty("--glass-bend");for(let Qe of Ve)for(let ln of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Qe.el.style.removeProperty(ln);S.style.scale="",oe.current=null,ye.current=null,Fe.current=null,Yt()}},[t,s,r,C,T,R,l,d,g,c,m]),Kt(bn,{children:[Kt(qa,{}),Kt("canvas",{ref:L,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Va=80,sa=Va*1.35/120,Qi=.12,el=.35,tl=100,nl=80;function xs(t,e,n){let a=getComputedStyle(t).borderTopLeftRadius;return a.endsWith("%")?Math.min(e,n)*parseFloat(a)/100:parseFloat(a)||0}var vs=new WeakMap;function ys(t,e,n,a,s,r,i,l){let d=vs.get(e);d||vs.set(e,d=new Map);let g=d.get(n);if(!g){let c=e.cloneNode(!0);c.removeAttribute("class"),c.setAttribute("xmlns","http://www.w3.org/2000/svg"),c.setAttribute("width",String(r)),c.setAttribute("height",String(i)),c.style.color=n,g=new Image,g.onload=l,g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(c))}`,d.set(n,g)}g.complete&&g.naturalWidth&&t.drawImage(g,a,s,r,i)}var ws=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ol(t,e,n,a,s,r){let i=n.getBoundingClientRect(),l;try{l=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let d=g=>{if(g instanceof HTMLCanvasElement||g.hasAttribute("data-glass-highlight"))return;let c=getComputedStyle(g);if(c.display==="none"||c.visibility==="hidden")return;let h=g.getBoundingClientRect(),p=h.left-i.left,m=h.top-i.top;if(g instanceof SVGSVGElement){if(h.width<1||h.height<1)return;ys(t,g,s(c.color),p,m,h.width,h.height,r),ys(e,g,a,p,m,h.width,h.height,r);return}if(c.display!=="contents"&&h.width>1&&h.height>1){let _=Math.min(parseFloat(c.borderTopLeftRadius)||0,h.width/2,h.height/2);ws(c.backgroundColor)&&(t.beginPath(),t.roundRect(p,m,h.width,h.height,_),t.fillStyle=c.backgroundColor,t.fill());let O=parseFloat(c.borderTopWidth)||0;O>0&&c.borderTopStyle!=="none"&&ws(c.borderTopColor)&&(t.beginPath(),t.roundRect(p+O/2,m+O/2,h.width-O,h.height-O,Math.max(0,_-O/2)),t.lineWidth=O,t.strokeStyle=c.borderTopColor,t.stroke())}for(let _ of g.childNodes)if(_ instanceof Element)d(_);else if(_.nodeType===Node.TEXT_NODE&&_.textContent?.trim()){let O=document.createRange();O.selectNodeContents(_);let L=O.getBoundingClientRect();if(L.width<1)continue;let B=_.textContent.trim(),C=c.textTransform==="uppercase"?B.toLocaleUpperCase(l):c.textTransform==="lowercase"?B.toLocaleLowerCase(l):B;for(let[T,R]of[[t,s(c.color)],[e,a]]){T.font=`${c.fontStyle} ${c.fontWeight} ${c.fontSize} ${c.fontFamily}`,T.letterSpacing=c.letterSpacing==="normal"?"0px":c.letterSpacing,T.textAlign="left",T.textBaseline="alphabetic";let pe=T.measureText(C);T.fillStyle=R,T.fillText(C,L.left-i.left,L.top-i.top+(L.height-pe.fontBoundingBoxAscent-pe.fontBoundingBoxDescent)/2+pe.fontBoundingBoxAscent)}}};d(n)}function _s({value:t,orientation:e,disabled:n=!1}){let a=Zt(null),s=Zt(null);return Cn(()=>{let r=a.current,i=r?.parentElement,l=r?.getContext("2d"),d=n?null:Ln();if(!r||!i||!l||!d)return;let g=window.matchMedia("(prefers-reduced-motion: reduce)"),c=null,h=!1,p=!1,m=!1,_=-1,O=!1,L=null,B=null,C=!1,T=!1,R=0,pe=0,oe=0,ye=0,be=null,Fe=[0,0,0],Te=[1,1,1],b="white",S=[1,1,1],E=Z=>{let[ae,j,he]=Z.map(Ee=>Ee<=.04045?Ee/12.92:((Ee+.055)/1.055)**2.4);return .2126*ae+.7152*j+.0722*he},J=Z=>{let ae=d.resolveColor(Z),j=E([0,1,2].map(Ee=>ie(S[Ee],ae[Ee],ae[3]))),he=E(S);return(Math.max(j,he)+.05)/(Math.min(j,he)+.05)},X=Z=>!i.style.getPropertyValue("--glass-op-clara")&&J(b)>=J(Z)?b:Z,$={x:0,v:0},U={x:0,v:0},N={x:0,v:0},z={x:0,v:0},te={x:0,v:0},Re={x:0,v:0},Pe={x:1,v:0},We=Z=>{$.x=Z.x,U.x=Z.y,N.x=Z.w,z.x=Z.h,te.x=Z.r??Math.min(Z.w,Z.h)/2,$.v=U.v=N.v=z.v=te.v=0},rt=()=>[...i.querySelectorAll("[data-glass-op]")].map(Z=>{let ae=i.getBoundingClientRect(),j=Z.getBoundingClientRect();return{el:Z,x:j.left-ae.left+j.width/2,y:j.top-ae.top+j.height/2,w:j.width,h:j.height}}),xt=Z=>Z.length>=2&&Math.min(...Z.map(ae=>ae.x+ae.w/2))>Math.max(...Z.map(ae=>ae.x-ae.w/2))&&Math.max(...Z.map(ae=>ae.y))-Math.min(...Z.map(ae=>ae.y))>.5,vt=()=>{if(e==="vertical"||e==="horizontal")p=e==="vertical";else{let Z=i.getAttribute("aria-orientation")??i.getAttribute("data-orientation");p=Z==="vertical"||Z==="horizontal"?Z==="vertical":xt(rt())}i.style.touchAction=p?"pan-x":"pan-y"},qe=(Z,ae,j,he,Ee)=>{if(p){let Be=j.map(Ze=>Ze.y);return{x:he.x,y:I(ae,Math.min(...Be),Math.max(...Be)),w:he.w,h:he.h,r:Ee}}let Ye=j.map(Be=>Be.x);return{x:I(Z,Math.min(...Ye),Math.max(...Ye)),y:he.y,w:he.w,h:he.h,r:Ee}},ze=(Z,ae,j=rt())=>{let he=p&&xt(j),Ee=null,Ye=1/0;for(let Be of j){let Ze=p?Math.abs(Be.y-ae)+(he?0:Math.max(0,Math.abs(Be.x-Z)-Be.w/2)*4):Math.abs(Be.x-Z)+Math.abs(Be.y-ae)*4;Ze<Ye&&(Ye=Ze,Ee=Be)}return Ee},st=()=>{h=!1,Re.x=Re.v=0,C=T=!1,Pe.x=1,Pe.v=0,be?.cancel(),be=null,c&&We(c),delete i.dataset.glassMoving,delete i.dataset.glassTraveling,yt.dirty=!0,setTimeout(()=>{let Z=i.querySelector("[data-glass-highlight]")?.parentElement;!h&&Z&&(b=getComputedStyle(Z).color)},400)},Oe=!1,Ot=()=>{h||!c||(We(c),h=!0)},yt={canvas:r,ctx:l,dirty:!1,visible:!1,step:(Z,ae)=>{if(!h||!c)return!1;if(ae)return st(),!1;let j=c,he=L!==null||B!==null;if(he){let hn=rt(),je=L??$.x,mn=B??U.x,it=ze(je,mn,hn);it&&hn.length&&(j=qe(je,mn,hn,it,c.r))}else C&&(j={x:$.x,y:U.x,w:N.x,h:z.x,r:c.r});let Ee=he?$t.drag:$t.slide,Ye=Je($,j.x,Ee,Z),Be=Je(U,j.y,Ee,Z),Ze=Je(N,j.w,Ee,Z),Ue=Je(z,j.h,Ee,Z),fn=j.r!==null&&Je(te,j.r,Ee,Z),ut=!he&&Math.hypot($.x-j.x,U.x-j.y)>(p?c.h:c.w)*.06;Oe&&!ut&&!m&&!C&&!T&&d.light(yt,{brief:!0}),Oe=ut;let Yt=m||ut||C;!Yt||T?delete i.dataset.glassTraveling:"glassMoving"in i.dataset&&(i.dataset.glassTraveling="");let jt=Je(Re,Yt?1:0,$t.press,Z),zt=Je(Pe,T?0:1,$t.press,Z);if(T&&Pe.x<.02)return st(),!1;let wn=Ye||Be||Ze||Ue||jt||fn||zt;return!wn&&!m&&!C&&!d.lit(yt)&&st(),wn},lens:()=>{if(!h||!c)return null;let Z=I(Pe.x,0,1.15);if(Z<.02)return null;let ae=I(Re.x,-.12,1.15),j=I(Re.x),he=1-j,Ee=16,Ye=Math.max(c.h,z.x),Be=Math.round(Ye*.3+6),Ze=Math.round(Ye*1.1+8),Ue=i.getBoundingClientRect(),fn=z.x/Va*Z,ut=1+el*ae,Yt=N.x/2*(1+Qi*ae)*Z,jt=z.x/2*ut*Z,zt=ie(Va*.42,62*sa,j),wn=c.r===null,hn=wn?999:Math.min(te.x*ut*Z,Yt,jt);return{left:-Ee,top:-Be,width:i.offsetWidth+2*Ee,height:i.offsetHeight+Be+Ze,unit:fn,cx:Ee+$.x,cy:Be+U.x,hx:Yt,hy:jt,radius:hn,bodyX:0,bevel:wn?zt:Math.min(zt,hn/fn*1.2),band:wn?void 0:zt*.35,shadow:.12*ie(.55,1,j),shadowSoftness:34*sa*ie(.6,1,j),shadowOffset:22*sa*ie(.5,1,j),strength:j,color:Fe,surface:Te,edgeClear:0,refraction:{paint:(je,mn)=>{je.translate(Ee,Be),mn.translate(Ee,Be),ol(je,mn,i,b,X,()=>{yt.dirty=!0,d.wake()})},refract:ie(6,37,j)*sa*ie(.06,1,j),magnify:.12*j,dispersion:.12*j,blurCenter:ie(.35,4,he),blurEdge:ie(2.2,4,he),frost:he},cursorLight:!0,pointerLight:!0,reflection:{height:Ye,paint:(je,mn)=>{Eo(je,document.body,{left:Ue.left-Ee,top:Ue.top-Be,width:i.offsetWidth+2*Ee,height:i.offsetHeight+Be+Ze},mn,{skip:it=>it===r||it.hasAttribute("data-glass-skip"),onStale:()=>{yt.dirty=!0,d.wake()}})}},screenX:Ue.left+$.x,screenY:Ue.top+U.x}},drawn:()=>{!h||"glassMoving"in i.dataset||(i.dataset.glassMoving="",i.dataset.glassTraveling="")},lost:()=>{clearTimeout(R),clearTimeout(pe),m=!1,_=-1,L=B=null,st()}},Qt=()=>{let Z=i.querySelector("[data-glass-highlight]"),ae=Z?.parentElement;if(!Z||!ae)return null;let j=i.getBoundingClientRect(),he=ae.getBoundingClientRect();if(he.width<2||he.height<2)return null;let Ee=d.resolveColor(getComputedStyle(Z).backgroundColor),Ye=d.resolveColor(getComputedStyle(i).getPropertyValue("--glass-chao").trim()||ro(i.parentElement));Te=[Ye[0],Ye[1],Ye[2]];let Be=d.resolveColor(getComputedStyle(i).backgroundColor);S=[ie(Ye[0],Be[0],Be[3]),ie(Ye[1],Be[1],Be[3]),ie(Ye[2],Be[2],Be[3])],Fe=[ie(S[0],Ee[0],Ee[3]),ie(S[1],Ee[1],Ee[3]),ie(S[2],Ee[2],Ee[3])];let Ze=getComputedStyle(ae);h||(b=Ze.color);let Ue=xs(Z,he.width,he.height);(Ze.overflowX!=="visible"||Ze.overflowY!=="visible")&&(Ue=Math.max(Ue,xs(ae,he.width,he.height)));let fn=he.width,ut=he.height;return{x:he.left-j.left+fn/2,y:he.top-j.top+ut/2,w:fn,h:ut,r:Ue>=Math.min(fn,ut)/2-.5?null:Ue}},D=Z=>{let ae=b,j=c,he=Qt();if(!(he&&j&&Math.abs(he.x-j.x)<.5&&Math.abs(he.y-j.y)<.5&&Math.abs(he.w-j.w)<.5&&Math.abs(he.h-j.h)<.5&&he.r===j.r)){if(C&&(C=T=!1,clearTimeout(pe),be?.cancel(),be=null),!Z||O||!he||!j||!yt.visible||g.matches){c=he,h&&!m&&st();return}b=ae,Ot(),c=he,d.wake()}};s.current=D,D(!1);let Tt=0,tt=0,Ft=!1,vn=Z=>Z.clientX-i.getBoundingClientRect().left,ft=Z=>Z.clientY-i.getBoundingClientRect().top,Ve=()=>{if(R=0,!m||h||!c||!yt.visible)return;let Z=rt();if(!Z.length)return;let ae=L??Tt,j=B??tt,he=ze(ae,j,Z);if(!he)return;We(qe(ae,j,Z,he,c.r)),Pe.x=Pe.v=0,Re.x=1,Re.v=0,C=h=!0,L=ae,B=j;let Ee=i.querySelector("[data-glass-highlight]");be=Ee?.animate([{opacity:getComputedStyle(Ee).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,d.wake()},mt=()=>{pe=0,!(!C||m)&&(T=!0,be?.reverse(),d.wake())},G=Z=>{if(Z.pointerId!==_)return;ye=performance.now();let ae=vn(Z),j=ft(Z);!Ft&&Math.abs(p?j-tt:ae-Tt)<4||(Ft=!0,p?B=j:L=ae,R&&(clearTimeout(R),Ve()),d.wake())},wt=Z=>{if(Z.pointerId===_){if(_=-1,removeEventListener("pointermove",G),removeEventListener("pointerup",wt),removeEventListener("pointercancel",wt),clearTimeout(R),R=0,m=!1,Ft&&(L!==null||B!==null)&&Z.type==="pointerup"){let ae=ze(L??$.x,B??U.x);ae&&!ae.el.querySelector("[data-glass-highlight]")?(ae.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),ae.el.click()):C=!1}C&&(Z.type==="pointercancel"?mt():pe=window.setTimeout(mt,nl)),L=B=null,d.wake(),clearTimeout(oe),oe=window.setTimeout(()=>{h&&!m&&st(),d.wake()},1200)}},en=()=>{_=-1,removeEventListener("pointermove",G),removeEventListener("pointerup",wt),removeEventListener("pointercancel",wt),clearTimeout(R),R=0,m=!1,L=B=null,st(),d.wake()},Pt=Z=>{if(O=!1,_!==-1&&performance.now()-ye>800&&en(),Z.button!==0||_!==-1||g.matches||!c||!yt.visible)return;let ae=Z.target instanceof Element?Z.target.closest("[data-glass-op]"):null;if(!ae)return;clearTimeout(R),clearTimeout(pe),T&&st(),vt(),m=!0,_=Z.pointerId,ye=performance.now(),clearTimeout(oe),oe=window.setTimeout(function he(){_!==-1&&(performance.now()-ye>4e3?en():oe=window.setTimeout(he,1e3))},1e3),Ft=!1,Tt=vn(Z),tt=ft(Z),!h&&!ae.querySelector("[data-glass-highlight]")&&!ae.matches(':disabled, [aria-disabled="true"], [data-disabled]')?R=window.setTimeout(Ve,tl):Ot(),addEventListener("pointermove",G),addEventListener("pointerup",wt),addEventListener("pointercancel",wt),d.wake()},Ct=()=>{O=!0},sn=Z=>{_!==-1&&Z.preventDefault()};i.addEventListener("pointerdown",Pt),i.addEventListener("keydown",Ct,{capture:!0}),i.addEventListener("dragstart",sn);let It=i.style.touchAction;vt();let Vt=new MutationObserver(()=>vt());Vt.observe(i,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let yn=new IntersectionObserver(([Z])=>{yt.visible=Z.isIntersecting});yn.observe(i);let tn=new ResizeObserver(()=>{vt(),h||D(!1)});return tn.observe(i),d.add(yt),()=>{d.remove(yt),l.clearRect(0,0,r.width,r.height),yn.disconnect(),tn.disconnect(),Vt.disconnect(),i.removeEventListener("pointerdown",Pt),i.removeEventListener("keydown",Ct,{capture:!0}),i.removeEventListener("dragstart",sn),removeEventListener("pointermove",G),removeEventListener("pointerup",wt),removeEventListener("pointercancel",wt),clearTimeout(R),clearTimeout(pe),clearTimeout(oe),be?.cancel(),i.style.touchAction=It,s.current=null,delete i.dataset.glassMoving,delete i.dataset.glassTraveling}},[n,e]),Cn(()=>{s.current?.(!0)},[t]),Kt(bn,{children:Kt("canvas",{ref:a,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}var Ms="hybrid",al=vo(null);function Es(t,e="liquid"){let n=Ba(al);return t??n??e}var ko={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},zo={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};var Ya={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function Ss(t,e,n,a,s=!1,r=.5){let i=a?ko.dark:ko.light,l=Math.max(1,Math.min(e,n)),d=I((l-64)/96),{control:g,panel:c,floating:h,floatingDark:p}=ko.shadow,m=t==="hybrid",_=t==="clear",O=t==="frosted"?I(r)-.5:0,L=1-(a?.3:.5)*O;return{...O?{...i,lift:a?i.lift:I(i.lift*(1+.5*O)),gain:i.gain*L,curve:i.curve*L,saturation:i.saturation*(1-.4*O)}:i,...O?{frost:ko.frost*(1+.8*O)}:void 0,..._?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:zo.split}:void 0,...m&&a?Ya.dark:void 0,shine:i.shine*(m?Ya.shine:1),..._?a?zo.dark:zo.light:void 0,dark:a,follow:m&&!a?Ya.follow:void 0,...m&&a?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,l*(_?zo.bezel:.25)),pull:Math.min(_?zo.pull:1,120/l),shadow:s?a?p:h:{y:ie(g.y,c.y,d),sigma:ie(g.sigma,c.sigma,d),alpha:ie(g.alpha,c.alpha,d)}}}var Ts=120,rl=.6,qt={tint:.6,darkTint:.6,dark:[.1,.17,.62],blur:10.25,frostMix:.89,frostEdge:1.15,saturation:1.15,bendCurve:12,bendDepth:.7},sl=.92,il=56,Hu={surface:"liquid",tint:qt.tint,blur:qt.blur,optics:{frame:!0,borderAlpha:0,frostMix:qt.frostMix,frostEdge:qt.frostEdge,saturation:qt.saturation,bendDepth:qt.bendDepth,bendCurve:qt.bendCurve,dark:{tintColor:"#000000",borderAlpha:0}}},ia=16,ll=1,ja=28,ul=56,Mt=is,Ka=":is([role=option],[role=menuitem],[data-glass-item])",Bs=7,Rs=t=>Math.min(t,Bs)*Mt.itemsGap+Math.max(Mt.itemsFade,.01),Cs=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",cl=":is([role=listbox],[role=menu],[data-glass-list])",ks=.07,Ds=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],dl={omega:28,zeta:1},fl={omega:16,zeta:1},hl=.3,Ls=1.08,ml=1.04,pl=.08,gl=6,bl=.16,Fs=.7,Ja={lift:.55,bloom:7,alpha:.65},Za={duration:.4,gap:.01,blur:10},la=1.06,xl=2,Ps=(t,e)=>t*(window.devicePixelRatio||1)>=xl?`blur(${t.toFixed(e)}px)`:"";function vl(t,e,n,a,s){let r=Math.min(t.r,t.hx,t.hy),i=g=>{let c=Math.abs(e*g)+a*g,h=Math.abs(n*g)+s*g;if(c>t.hx+.5||h>t.hy+.5)return!1;let p=c-(t.hx-r),m=h-(t.hy-r);return p<=0||m<=0||p*p+m*m<=(r+.5)*(r+.5)};if(i(1))return 1;let l=.2,d=1;for(let g=0;g<12;g++){let c=(l+d)/2;i(c)?l=c:d=c}return l}var Qa=`
${na}
${[...Ds,"--glass-list-lit"].map(t=>`@property ${t}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${Bs}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Za.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Za.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Za.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,As=()=>({canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",left:0,top:0,sx:0,sy:0,pinned:[],rigid:!1,scrolled:!1,timer:0});function yl(t,e,n,a,s=rl){let r,i=()=>za(r)==="quick",l=e==="morph",d=e==="grow",g=n==="bottom"?-1:1,c=null,h=null,p=null,m=null,_=null,O=null,L={x:0,v:0},B={x:0,v:0},C={x:0,v:0},T={x:0,v:0},R={x:0,v:0},pe={x:0,v:0},oe={x:0,v:0},ye={x:0,v:0},be={x:0,v:0},Fe=[pe,oe,ye,be],Te=0,b={x:0,v:0},S=0,E=!1,J={x:0,v:0},X={x:0,v:0},$={x:0,v:0},U={x:1,v:0},N={x:0,v:0},z={x:0,v:0},te={x:0,y:0},Re=0,Pe=!1,We=!1,rt="",xt=M=>{rt!==M&&(rt=M,h&&(M?h.dataset.glassLabel=M:delete h.dataset.glassLabel))},vt=0,qe=(M,F)=>1-at(2,2.4,M/Math.max(F,1)),ze=()=>{let M=l?ta:po,F=l?ss:No;if(vt<=0)return M;if(vt>=1)return F;let A={...M};for(let se of Object.keys(A))A[se]=ie(M[se],F[se],vt);return A},st=0,Oe=!1,Ot=!1,yt=!1,Qt=!1,D=0,Tt=!0,tt=!1,Ft=!1,vn=!1,ft=!1,Ve=!1,mt=[],G=0,wt=null,en=!1,Pt=!1,Ct=1,sn=[1,1,1],It=[1,1,1],Vt=s,yn="liquid",tn=qt.tint,Z=[1,1,1],ae=!0,j=24,he=()=>(a?h?.closest(a):null)??document.body,Ee=()=>!!p&&p.hasAttribute("data-open")&&!p.hasAttribute("data-ending-style"),Ye=()=>m?.getAnimations().forEach(M=>M.finish()),Be=0,Ze=0,Ue=-1,fn=-1,ut=(M,F,A,se)=>{if(!p)return!1;if(d){let ot=A?M:at(ct.contentFrom,Math.max(ct.contentTo,ct.contentFrom+.01),I(L.x));Ze=!A&&!M?Math.min(ot,Math.max(0,Ze-F/Math.max(ct.closeFade,.01))):ot,Be=Ze>0?99:0}else if(l){let ot=A?M:at(0,Math.max(Ce.contentFade,.01),I(R.x));Ze=!A&&!M&&Ce.closeSoft>.5?Math.min(ot,Math.max(0,Ze-F/Math.max(Ce.closeFade,.01))):ot,Be=Ze>0?99:0}else se!==void 0?(Be=se,Ze=Math.max(0,Ze-F/ks)):A?(Be=M?99:0,Ze=M):M?(Ze=1,L.x>Mt.itemsAt&&(Be=Math.min(Be+F,99))):(Ze=Math.max(0,Ze-F/ks),Ze||(Be=0));let le=p.style,Se=(ot,bt)=>{le.getPropertyValue(ot)!==bt&&le.setProperty(ot,bt)},de=p.querySelectorAll(Ka),Ge=de.length;if(Be===0)Ue=-1;else if(Ue<0||Ge!==fn){Ue=0,fn=Ge;for(let ot of de)Ue=Math.max(Ue,parseFloat(ot.style.getPropertyValue("--glass-i")||getComputedStyle(ot).getPropertyValue("--glass-i"))||0)}let gt=Math.max(Mt.itemsFade,.01),ue=Rs(Math.max(Ue,Ge));Se("--glass-items",(Ue<0?Be:Math.min(Be,ue)).toFixed(3)),Se("--glass-out",Ze.toFixed(3)),Se("--glass-gap",String(Mt.itemsGap)),Se("--glass-fade",String(gt));let He=!l&&!d&&(!!M||se!==void 0)&&Be<ue;return He!=="glassArriving"in p.dataset&&(He?p.dataset.glassArriving="":delete p.dataset.glassArriving),l||d?!1:M?He:Ze>0},Yt=new WeakMap,jt=(M,F,A)=>{let se=Yt.get(M);se||Yt.set(M,se={}),se[F]!==A&&(se[F]=A,M.style.setProperty(F,A))},zt=null,wn=()=>zt?.isConnected&&p?.contains(zt)?zt:zt=p?.querySelector(cl)??null,hn=()=>{let M=p?.getBoundingClientRect();return M&&M.width>2&&M.height>2?M:null},je=!1,mn=()=>{if(!l||!h||Ce.closeSoft>.5)return;let M=hn(),F=h.getBoundingClientRect(),A=M?M.top+M.height/2-(F.top+F.height/2):0;C.x=0,C.v=(A<-4?1:-1)*Ce.kick*Ce.closeKick/Math.max(Ce.weight,.1),je=C.v!==0},it=()=>{_&&(_.dirty=!0),O&&(O.dirty=!0),c?.wake()},Pn=(M,F,A=1,se=!1,le=!se&&!Ee())=>{if(!h||d&&se)return;d&&(le=!1);let Se=h.getBoundingClientRect();N.x<.08&&(z.x=z.v=0);let de=se?1/0:.5;te.x=M===void 0?0:I(M-(Se.left+Se.width/2),-Se.width*de,Se.width*de),te.y=F===void 0?0:I(F-(Se.top+Se.height/2),-Se.height*de,Se.height*de),vt=qe(h.offsetWidth,h.offsetHeight);let Ge=ze();st=Math.min(Math.max(N.x,0)+A*(se?Ge.select:1),Ge.stack),Pe=le,We=se,Re=Ge.hold},Po=M=>{let F=Pe&&Ee(),A=ze(),se=F?L.x<A.coverUntil:Ot||_?.held===!0||Re>0;Re=Math.max(0,Re-M);let le=Je(N,se?st:0,{omega:se?A.riseSpeed:F?A.coverFadeSpeed:A.fadeSpeed,zeta:1},M),Se=Je(z,se||N.x>.004?1:0,{omega:A.spreadSpeed,zeta:1},M);return Re>0||le||Se&&N.x>.004},Qe=()=>1+2*gl/Math.max(h?.offsetWidth??1,1),ln=(M,F)=>{if(!h)return!1;let A=!Ee()&&L.x<.004;if(F)return J.x=X.x=$.x=J.v=X.v=$.v=U.v=0,U.x=1,N.x=N.v=z.x=z.v=Re=0,_&&(_.grow=1),D=0,Tt=A,xt(""),!1;A&&!Tt&&(l&&Ce.closeSoft>.5||(D=bl),l&&Ce.closeSoft<=.5&&N.x<Fs&&Pn(void 0,void 0,Fs-Math.max(N.x,0),!1,!1),l&&xt("in")),A||xt(""),Tt=A;let se=D>0;D=Math.max(0,D-M);let le=(Oe||se)&&A?1:0;_&&(_.pull=A);let Se=(Ot||_?.held===!0)&&A,de=Se?Math.min(Ls,Qe()):le?Math.min(ml,Qe()):1,Ge=Je(J,Se?1:0,$t.press,M),gt=Je(X,le,$t.hoverX,M),ue=Je($,le,$t.hoverY,M),He=Je(U,de,$t.press,M);_&&(_.grow=U.x);let ot=Po(M);return Ge||gt||ue||He||ot||se},Et=()=>({frost:tn,blur:qt.blur,bendCurve:qt.bendCurve,bendDepth:qt.bendDepth,color:Z,saturation:qt.saturation}),Gt=()=>{if(!h)return null;let M=h.getBoundingClientRect(),F=Math.max(.5,Number(U.x.toFixed(4))),A={x:_?.pulled?.sx??1,y:_?.pulled?.sy??1},se=h.offsetWidth,le=h.offsetHeight,Se=Math.abs(M.width-se)>=1||Math.abs(M.height-le)>=1,de=F===1&&A.x===1&&A.y===1&&!Se?M:new DOMRect(M.left+(M.width-se)/2,M.top+(M.height-le)/2,se,le);if(de.width<2||de.height<2)return null;vt=qe(de.width,de.height);let Ge=ie(1,Math.min(Ls,Qe()),I(J.x,-.12,1.15)),gt=de.height*pl,ue=hn(),He=I(B.x,0,1.1),ot=Math.round(C.x*128)/128,bt=l?0:ot;ue&&(Ct=ue.top<de.top?-1:1);let me=ue?He*at(0,.6,I(L.x)):0,ke={cx:de.left+de.width/2,cy:de.top+de.height/2+Ct*(Mt.triggerSag*me-Mt.triggerJolt*bt)+(l?g*Ce.throw*ot:0),hx:(de.width/2*Ge+gt*X.x)*A.x-1.5*me+3.2*bt,hy:(de.height/2*Ge+gt*$.x)*A.y+me-2*bt},Le,P=0;if(Ft=!1,ue&&!l&&!d){let w=I(L.x,-.04,1.08),ee=I(w),ce=Ct<0?de.top:de.bottom,K=Ct<0?ue.bottom:ue.top,_e=Ct<0?ue.top:ue.bottom,ve=Ct*Mt.panelJolt*bt*at(0,.35,ee),Xe=ie(ce-Ct*6,K-Ct*Mt.neckPull*He,at(0,hl,ee))+ve,ge=ie(ce-Ct,_e,w)+ve*.5,De=ie(de.width*.3,ue.width/2,w)*(1-.012*bt),Ae=Math.max(Math.abs(ge-Xe)/2,.5);P=at(0,48,Ct*(ge-ce));let Ie=1-at(2,2.4,de.width/de.height),Me=Math.max(ie(Mt.neckSoftness,Mt.smallNeckSoftness,Ie)*He*at(0,90,Ct*(ge-ce)),.05);Ft=Me>2*Math.max(Ct*(Xe-(ke.cy+Ct*ke.hy)),0),Le={x:ie(ke.cx,ue.left+ue.width/2,ee)-ke.cx,y:(Xe+ge)/2-ke.cy,hx:De,hy:Ae,r:Math.min(ie(j,j*1.8,He),De,Ae),k:Me,neck:{x:0,w:Math.max(de.width*ie(.2,.6,I(He)),Ie*de.height*ie(Mt.smallNeck,Mt.smallNeckWide,I(He)))},fade:{amount:I(Mt.smallEdgeFade)*Ie,reach:Mt.smallEdgeReach},material:Et()}}let we;if(ue&&l&&p){let w=Math.abs(ue.height-de.height)>=Math.abs(ue.width-de.width),ee=L.x,ce=T.x,K=I(1-Ce.pinch*(ee-ce),.5,1.3),_e=Math.max(ie(ie(Math.min(ke.hx,ke.hy),ke.hx,I(Ce.seed)),ue.width/2,w?ce:ee)*(w?K:1),1),ve=Math.max(ie(ke.hy,ue.height/2,w?ee:ce)*(w?1:K),1),Xe=ie(ke.cx,ue.left+ue.width/2,w?ce:ee),ge=ie(ke.cy,ue.top+ue.height/2,w?ee:ce)-g*Ce.drop*(I(ee)-Math.min(b.x,I(ee))),De=Math.min(ie(Math.min(_e,ve),j,at(Math.min(Ce.cornersFrom,.99),1,I(R.x))),_e,ve),Ae=wn();P=at(0,48,2*Math.max(_e-ke.hx,ve-ke.hy)),Le={x:Xe-ke.cx,y:ge-ke.cy,hx:_e,hy:ve,r:De,k:Ce.gooey>.5?Math.max(Ce.softness,.05):.05,material:Et()};let Ie=_e/(ue.width/2),Me=ve/(ue.height/2),Ke=Math.sqrt(Ie*Me);we={cx:Xe,cy:ge,hx:_e,hy:ve,r:De,zoomX:ie(1,I(Ke*I(Ie/Ke,1/la,la),.1,1.5),I(Ce.zoom)),zoomY:ie(1,I(Ke*I(Me/Ke,1/la,la),.1,1.5),I(Ce.zoom)),list:Ae&&{L:ue.left+p.clientLeft+Ae.offsetLeft,T:ue.top+p.clientTop+Ae.offsetTop,W:Ae.offsetWidth,H:Ae.offsetHeight}}}let xe;if(ue&&d&&p){let w=L.x,ee=ue.top>=de.bottom-.5||ue.bottom<=de.top+.5,ce=ue.left>=de.right-.5||ue.right<=de.left+.5,K=Math.abs(ue.left+ue.width/2-ke.cx)/Math.max(ue.width,1),_e=Math.abs(ue.top+ue.height/2-ke.cy)/Math.max(ue.height,1),ve=ee===ce?_e>=K:ee,Xe=(pt,gn,an,Hn,Xn,io)=>{let $n=Hn-gn,St=I(Math.abs(an-pt)/Math.max(Math.abs($n),1)),rn=ie(Xn,io,St);return{half:Math.max(gn+$n*rn,.5),mid:pt+(an-pt)*Xn+St*Math.sign(an-pt)*$n*(Xn-rn)}},ge=Xe(ke.cx,ke.hx,ue.left+ue.width/2,ue.width/2,ve?ye.x:pe.x,ve?be.x:oe.x),De=Xe(ke.cy,ke.hy,ue.top+ue.height/2,ue.height/2,ve?pe.x:ye.x,ve?oe.x:be.x),Ae=ge.half,Ie=De.half,Me=ge.mid,Ke=De.mid,At=Math.min(Ae,Ie),$e=I(w),Nt=ie(Math.min(ke.hx,ke.hy),Math.min(j,At),$e),Tn=Math.min(At,Math.max(Nt,2*ct.round*At)),Bt=Math.min(At,ie(Nt,Tn,1-at(ct.roundFrom,Math.max(ct.roundUntil,ct.roundFrom+.01),$e))),et=wn();P=at(0,48,2*Math.max(Ae-ke.hx,Ie-ke.hy)),Le={x:Me-ke.cx,y:Ke-ke.cy,hx:Ae,hy:Ie,r:Bt,k:.05,material:Et()},xe={cx:Me,cy:Ke,hx:Ae,hy:Ie,r:Bt,alongY:ve,dir:Math.sign(ve?ue.top+ue.height/2-ke.cy:ue.left+ue.width/2-ke.cx)||1,list:et&&{L:ue.left+p.clientLeft+et.offsetLeft,T:ue.top+p.clientTop+et.offsetTop,W:et.offsetWidth,H:et.offsetHeight}}}let Ne=I(L.x),ht=ue?d?at(ct.frostFrom,Math.max(ct.frostTo,ct.frostFrom+.01),Ne):l?at(Ce.frostFrom,Math.max(Ce.frostTo,Ce.frostFrom+.01),I(R.x)):(1-at(0,.35,I(He)))*at(.35,.8,Ne):0,Y={y:ke.cy-(de.top+de.height/2),sx:1+(3.2*bt-1.5*me)/(de.width/2),sy:1+(me-2*bt)/(de.height/2)},fe=ue?.75*Ct*Mt.panelJolt*bt*at(0,.35,I(L.x)):0,Q=ze(),o=Pe&&Le&&Q.cover>0?at(0,1,Ne):0,u=I(z.x),y=l&&We&&Ce.closeSoft>.5&&!Ee(),v=y?1-at(0,1,Ne):0,k=de.height*F*(We?Q.selectReach+Q.selectSpread*u:Q.reach+Q.spread*u),x=N.x>.004?{x:ie(ie(te.x,0,v),Le?.x??0,o),y:ie(ie(te.y-Y.y,0,v),Le?.y??0,o),r:ie(ie(k,Math.min(k,de.height*F*Ce.closeGlowReach),v),Math.max(k,2*Q.cover*Math.hypot(Le?.hx??0,Le?.hy??0)),o),amount:Math.max(0,N.x)*Q.amount*(We&&!y?at(Math.min(Q.selectLeave,.99),1,Ne):1),blob:Pe||We?1:0,spill:Q.halo}:void 0,f={hostLeft:h.clientLeft,hostTop:h.clientTop,left:p?.clientLeft??0,top:p?.clientTop??0},q=!!we&&en&&(Ne>=.004||Ee()),ne=window.devicePixelRatio||1,V=w=>Math.round(w*ne)/ne,W={left:V(de.left),top:V(de.top),right:V(de.right),bottom:V(de.bottom)},re=!!xe&&ht>=.999&&Ne>=ct.labelTo;return{a:de,c:ue,sc:F,stretch:A,seam:W,body:ke,blob:Le,t:Ne,card:ht,out:P,sway:Y,ride:fe,lit:x,edge:f,morph:we,grow:xe,onPanel:q,parted:d?re:l?!!Le&&ht>=.999:ht>0&&!Ft}},nn=null,kt=!1,on=()=>(kt||(kt=!0,nn=Gt(),queueMicrotask(()=>kt=!1)),nn),Un=M=>{let F=(P,we,xe,Ne)=>{P&&(xe===Ne?P.style.removeProperty(we):P.style.getPropertyValue(we)!==xe&&P.style.setProperty(we,xe))},A=wn();if(F(h,"--glass-sway-y",`${M.sway.y.toFixed(2)}px`,"0.00px"),F(h,"--glass-sway-sx",M.sway.sx.toFixed(4),"1.0000"),F(h,"--glass-sway-sy",M.sway.sy.toFixed(4),"1.0000"),d){let P=M.grow?at(ct.labelFrom,Math.max(ct.labelTo,ct.labelFrom+.01),M.t):0;h&&P>0!="glassMorphing"in h.dataset&&(P>0?h.dataset.glassMorphing="":delete h.dataset.glassMorphing),F(h,"--glass-label",(1-P).toFixed(3),"1.000"),F(h,"--glass-label-blur",`${(ct.labelBlur*P).toFixed(2)}px`,"0.00px");let we=M.grow,xe=we?.list,Ne=I((M.t-ct.contentZoomFrom)/Math.max(1-ct.contentZoomFrom,.01)),ht=we&&xe&&Ze>0?1+ct.contentZoom*(1-Ne)**1.5:1,Y=Math.abs(ht-1)>5e-4,fe=we&&xe&&Y&&!we.alongY?we.dir*(ht-1)*xe.W/2:0,Q=we&&xe&&Y&&we.alongY?we.dir*(ht-1)*xe.H/2:0;F(A,"--glass-zoom",Y?ht.toFixed(4):"",""),F(A,"--glass-ride-x",fe?`${fe.toFixed(2)}px`:"",""),F(A,"--glass-ride-y",Q?`${Q.toFixed(2)}px`:"","");let o=xe?xe.L+xe.W/2:0,u=xe?xe.T+xe.H/2:0,y=we&&xe?[xe.H/2+(we.cy-we.hy-Q-u)/ht,xe.W/2-(we.cx+we.hx-fe-o)/ht,xe.H/2-(we.cy+we.hy-Q-u)/ht,xe.W/2+(we.cx-we.hx-fe-o)/ht]:null,v=!!we&&!!y&&Ze>0&&y.some(x=>x>.5);F(A,"--glass-clip",v?`inset(${y.map(x=>`${x.toFixed(1)}px`).join(" ")} round ${(we.r/ht).toFixed(1)}px)`:"","");let k=Ze>0&&Ze<1?ct.contentBlur*(1-Ze):0;F(A,"--glass-soft",Ps(k,1),"");return}if(!l)return F(A,"--glass-ride-y",`${M.ride.toFixed(2)}px`,"0.00px");let se=at(0,Ce.labelOut,M.t);h&&se>0!="glassMorphing"in h.dataset&&(se>0?h.dataset.glassMorphing="":delete h.dataset.glassMorphing),F(h,"--glass-label",(1-se).toFixed(3),"1.000"),F(h,"--glass-label-blur",`${(Ce.labelBlur*se).toFixed(2)}px`,"0.00px");let le=M.morph,Se=le?.list,de=(P,we)=>{if(!M.lit)return"";let xe=Math.hypot(P-M.lit.x,we-M.lit.y)/Math.max(M.lit.r,1),Ne=M.lit.amount*Math.exp(-xe*xe);return Ne<.02?"":`brightness(${(1+Ne*Ja.lift).toFixed(3)}) drop-shadow(0 0 ${(Ja.bloom*Math.min(Ne,1)).toFixed(1)}px rgb(255 255 255 / ${(Ja.alpha*Math.min(Ne/2,1)).toFixed(3)}))`};if(F(h,"--glass-lit",de(0,0),""),F(A,"--glass-list-lit",le&&M.lit?.blob?de(le.cx-M.body.cx,le.cy-M.body.cy):"",""),!le||!Se||!M.c||Math.abs(L.x-1)<.001&&Math.abs(T.x-1)<.001&&R.x>.999&&b.x>.9995){for(let P of Ds)F(A,P,"","");return}let Ge=Ce.zoom===0?1:vl(le,(Se.L+Se.W/2-(M.c.left+M.c.width/2))*le.zoomX,(Se.T+Se.H/2-(M.c.top+M.c.height/2))*le.zoomY,Se.W/2*le.zoomX,Se.H/2*le.zoomY),gt=le.zoomX*Ge,ue=le.zoomY*Ge,He=Se.L+Se.W/2,ot=Se.T+Se.H/2,bt=le.cx+(He-(M.c.left+M.c.width/2))*gt,me=le.cy+(ot-(M.c.top+M.c.height/2))*ue,ke=[Se.H/2+(le.cy-le.hy-me)/ue,Se.W/2-(le.cx+le.hx-bt)/gt,Se.H/2-(le.cy+le.hy-me)/ue,Se.W/2+(le.cx-le.hx-bt)/gt],Le=Ce.contentBlur*(1-at(0,1,I(R.x)));F(A,"--glass-ride-x",`${(bt-He).toFixed(2)}px`,""),F(A,"--glass-ride-y",`${(me-ot).toFixed(2)}px`,""),F(A,"--glass-zoom",`${gt.toFixed(4)} ${ue.toFixed(4)}`,""),F(A,"--glass-clip",`inset(${ke.map(P=>`${P.toFixed(1)}px`).join(" ")} round ${(le.r/gt).toFixed(1)}px / ${(le.r/ue).toFixed(1)}px)`,""),F(A,"--glass-soft",Ps(Le,2),"")},Ut=(M,F,A,se,le=0)=>{let Se=F.a.height*F.sc/Ts,de=yn!=="liquid"&&Vt<1&&le<1?Ss(yn,F.a.width,F.a.height,!ae):void 0;return de&&(de.share=Math.min(1-le,.9999),de.frost=ko.frost,de.spread=ie(il,3,at(.55,.95,F.t)),de.kitLight!==void 0&&(de.kitLight=Vt)),{face:de,frame:void 0,width:M.W,height:M.H,unit:Se,cx:F.body.cx-M.L,cy:F.body.cy-M.T,hx:F.body.hx,hy:F.body.hy,radius:999,bodyX:0,blob:F.blob,bevel:Ts*.42,shadow:.12*ie(.55,1,F.t),shadowSoftness:34*ie(.6,1,F.t),shadowOffset:22*ie(.5,1,F.t),strength:1-le,tune:{bendCurve:ie(1.6,qt.bendCurve,le),bendDepth:ie(1,qt.bendDepth,le),saturation:ie(1,qt.saturation,le),frostEdge:qt.frostEdge,fresnel:1-le},color:le>0?Jn(It,Z,le):It,surface:sn,edgeClear:.2,cursorLight:le<.5,glow:F.lit&&(F.blob&&!F.parted&&F.lit.blob?{...F.lit,halo:{around:"blob",amount:F.out*F.lit.spill}}:F.lit),refraction:{paint:Ge=>{let gt=oa(sn),ue=gt!==A.fill;A.fill=gt,Ge.fillStyle=gt,Ge.fillRect(0,0,M.W,M.H);let He=Ge.canvas,ot=`${He.width}:${He.height}:${M.L}:${M.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`,bt=performance.now();A.ctx||(A.ctx=A.canvas.getContext("2d"));let me={left:M.L,top:M.T,right:M.L+M.W,bottom:M.T+M.H},ke=A.rigid&&A.size===`${He.width}:${He.height}`&&Math.abs(M.L-A.left+scrollX-A.sx)<.05&&Math.abs(M.T-A.top+scrollY-A.sy)<.05&&!A.pinned.some(xe=>{let Ne=xe.getBoundingClientRect();return Ne.width>0&&Ne.height>0&&Ne.right>me.left&&Ne.left<me.right&&Ne.bottom>me.top&&Ne.top<me.bottom}),Le=bt-A.at>120,P=ke&&A.scrolled;A.scrolled=!1;let we=!!A.ctx&&(A.stale||ot!==A.key&&!ke||!tt&&Le&&!P);if(clearTimeout(A.timer),A.timer=0,P&&Le&&!we&&!tt&&Xa(xe=>A.timer=xe,()=>{A.stale=!0,_&&(_.repaint=!0),O&&(O.repaint=!0),c?.wake()}),A.ctx&&we){A.stale=!1,A.key=ot,A.at=bt,A.size=`${He.width}:${He.height}`,A.left=M.L,A.top=M.T,A.sx=scrollX,A.sy=scrollY,(A.canvas.width!==He.width||A.canvas.height!==He.height)&&(A.canvas.width=He.width,A.canvas.height=He.height),A.ctx.setTransform(1,0,0,1,0,0),A.ctx.clearRect(0,0,He.width,He.height),A.ctx.setTransform(Ge.getTransform());let xe=F.a,Ne={pinned:[],touched:!1,loose:!1,text:!1,within:{left:xe.left,top:xe.top,right:xe.left+xe.width,bottom:xe.top+xe.height}};mo(A.ctx,he(),{origin:{left:M.L,top:M.T},region:me,skip:ht=>ht===h||ht===p||ht.hasAttribute("data-glass-skip")&&ht!==he(),onStale:()=>{A.stale=!0,se()},found:Ne}),A.pinned=Ne.pinned,A.rigid=!Ne.loose&&!Ne.touched}return Ge.save(),Ge.setTransform(1,0,0,1,0,0),Ge.drawImage(A.canvas,0,0),Ge.restore(),we||ue},refract:44,magnify:0,dispersion:ie(.12,0,le),blurCenter:.35,blurEdge:2.2,frost:ie(Vt,tn,le),blur:qt.blur*le,blurMix:qt.frostMix},screenX:F.body.cx,screenY:F.body.cy}},An=(M,F)=>({height:F,paint:(A,se)=>{Eo(A,he(),{left:M.L,top:M.T,width:M.W,height:M.H},se,{skip:le=>le===h||le===p||le.hasAttribute("data-glass-skip")&&le!==he(),onStale:it})}}),Bn=(M,F)=>M.grow&&M.blob?{cx:M.grow.cx-F.L,cy:M.grow.cy-F.T,hx:M.grow.hx,hy:M.grow.hy,radius:M.grow.r,blob:void 0,glow:M.lit&&{...M.lit,x:M.lit.x-M.blob.x,y:M.lit.y-M.blob.y,halo:void 0},screenX:M.grow.cx,screenY:M.grow.cy}:null,Jt=()=>{if(!h||!c)return;let M=c.resolveColor(ro(h.parentElement));sn=[M[0],M[1],M[2]];let F=.2126*M[0]+.7152*M[1]+.0722*M[2]>.5;if(It=F?[1,1,1]:[0,0,0],Vt=s,a&&(It=[1,1,1]),tn=F?qt.tint:qt.darkTint,Z=F?[1,1,1]:qt.dark,"glassFill"in h.dataset){let se="glassReady"in h.dataset;se&&delete h.dataset.glassReady;let le=c.resolveColor(getComputedStyle(h).backgroundColor);se&&(h.dataset.glassReady=""),le[3]>.02&&(It=[le[0],le[1],le[2]],Vt=1,tn=sl,Z=It,F=.2126*It[0]+.7152*It[1]+.0722*It[2]>.5)}ae=F;let A=F?"light":"dark";if(h.dataset.glassTone!==A&&(h.dataset.glassTone=A),p){p.dataset.glassTone!==A&&(p.dataset.glassTone=A),j=parseFloat(getComputedStyle(p).borderTopLeftRadius)||24;let se=`${h.offsetWidth}px`;t&&p.style.width!==se&&(p.style.width=se)}},pn=M=>{let F=M?.parentElement,A=M?.getContext("2d");if(c=Ln(),!M||!F||!A||!c)return()=>{};let se=c;h=F,F.dataset.glassAnchor="",r&&(F.dataset.glassTempo=r);let le=As(),Se=[le],de=(Y,fe)=>{let Q=Ee()?1:0,o=!!hn();if(fe){L.x=T.x=R.x=b.x=Q,L.v=T.v=R.v=b.v=B.x=B.v=C.x=C.v=0;for(let V of Fe)V.x=Q,V.v=0;return je=!1,ut(Q,Y,!0),mt=[],wt=null,Q||Ye(),tt=!1}if(Q&&L.x===0&&!ft){!Ot&&!Re&&N.x<.08&&Pn(void 0,void 0,1,!1,!0);for(let V of[...Se,Rn])V&&(V.stale=!0);mt=[],G=0}if(d){if(ft=!!Q,Q&&!o)return tt=!0;let V=Q?{omega:2*Math.PI/Math.max(i()?To.menu.open:ct.open,.05),zeta:1-I(ct.openBounce,0,.95)}:{omega:2*Math.PI/Math.max(i()?To.menu.close:ct.close,.05),zeta:1-I(ct.closeBounce,0,.95)};tt=Je(L,Q,V,Y);let W=i()?To.menu.open/Math.max(ct.open,.05):1,re=(_e,ve)=>Q?{omega:2*Math.PI/Math.max(_e*W,.05),zeta:1-I(ve,0,.95)}:V,w=Je(pe,Q,re(ct.reach,ct.reachBounce),Y),ee=Je(oe,Q,re(ct.size,ct.sizeBounce),Y),ce=Je(ye,Q,re(ct.reachAcross,ct.reachAcrossBounce),Y),K=Je(be,Q,re(ct.sizeAcross,ct.sizeAcrossBounce),Y);if(tt=tt||w||ee||ce||K,ut(Q,Y,!1),!Q&&L.x<=.012&&Math.abs(L.v)<=.15){L.x=L.v=0;for(let _e of Fe)_e.x=_e.v=0;E||(E=!0,ut(0,Y,!0),Ye(),it()),tt=!1}else E=!1;return tt}if(i()){let V=l?To.morph:To.stretch;Y*=Q?V.open:V.close}if(Q)S=0,je=!1;else if(l&&wt===null&&L.x>.004&&S<Ce.closeDelay)return S+=Y,tt=!0;let u=l&&Ce.closeSoft>.5;if(!Q&&wt===null&&mt.length>1&&L.x>.004&&!u){let V=Rs(Math.max(Ue,p?.querySelectorAll(Ka).length??0)),W=mt.length-1,re=w=>l?Math.abs(w.open-1)<.012&&Math.abs(w.cross-1)<.012&&w.calm>.95&&Math.abs(w.rc)<.01&&w.drop>.995:w.open>=.995&&w.bridge<=.02&&w.reveal>=V;for(;W>0&&re(mt[W]);)W--;wt=mt[Math.min(W+1,mt.length-1)].t}if(Q&&wt!==null){let V=wt;mt=mt.filter(W=>W.t<=V),G=V,wt=null,L.v=T.v=R.v=B.v=C.v=0,ft=L.x>.02}if(wt!==null){if(wt-=Y*(l?Ce.closePace:Mt.closeSpeed/Math.max(Mt.openSpeed,.1)),wt<=0)return wt=null,mt=[],L.x=L.v=T.x=T.v=R.x=R.v=b.x=b.v=B.x=B.v=C.x=C.v=0,ft=Ve=vn=!1,ut(0,Y,!0),mn(),Ye(),it(),tt=je;let V=mt.length-2;for(;V>0&&mt[V].t>wt;)V--;let W=mt[V],re=mt[V+1],w=I((wt-W.t)/Math.max(re.t-W.t,1e-4));return L.x=ie(W.open,re.open,w),B.x=ie(W.bridge,re.bridge,w),C.x=ie(W.rc,re.rc,w),T.x=ie(W.cross,re.cross,w),R.x=ie(W.calm,re.calm,w),b.x=ie(W.drop,re.drop,w),b.v=0,L.v=T.v=R.v=B.v=C.v=0,Ve=W.snapped,vn=Ft,ut(0,Y,!1,ie(W.reveal,re.reveal,w)),tt=!0}if(l){let V={omega:u?Ce.closeSpeed:Ce.openSpeed*1.5,zeta:1},W=Math.max(Ce.weight,.1);Q&&!ft&&(ft=!0,L.x>.02?Te=Math.max(Ce.openDelay,Ce.dropDelay):(Te=0,C.v+=Ce.kick/W)),Q||(ft=!1);let re=Q===1&&Te<Ce.openDelay;Q&&(Te+=Y);let w=re||Je(L,Q,Q?{omega:Ce.openSpeed,zeta:Ce.openDamping}:V,Y),ee=re||Je(T,Q,Q?{omega:Ce.crossSpeed,zeta:Ce.crossDamping}:V,Y),ce=re||Je(R,Q,Q?{omega:Ce.calmSpeed,zeta:1}:V,Y),K=Q===1&&Te>=Ce.dropDelay,_e=Q===1&&!K||Je(b,K?1:Q,Q?{omega:Ce.dropSpeed,zeta:Math.min(Ce.dropDamping,1)}:V,Y),ve=Je(C,0,Q||je?{omega:Ce.swingSpeed/Math.sqrt(W),zeta:Math.min(Ce.swingDamping,.999)}:V,Y);return ve&&Math.abs(C.x)<.006&&Math.abs(C.v)<.02&&(C.x=C.v=0,ve=!1),ut(Q,Y,!1),!Q&&Math.max(L.x,T.x,R.x)<.004?((L.x||T.x||R.x)&&(mn(),ve=je),L.x=L.v=T.x=T.v=R.x=R.v=b.x=b.v=0,ve||(C.x=C.v=0,je=!1),(je||!E)&&(Ye(),it()),E=!je,tt=je):(E=!1,tt=w||ee||ce||ve||_e,Q&&tt&&mt.length<1500&&(G+=Y,mt.push({t:G,open:L.x,bridge:0,rc:C.x,reveal:Be,snapped:!1,cross:T.x,calm:R.x,drop:b.x})),tt)}let y=Math.max(Mt.weight,.1),v=Mt.kick/y,k=Je(L,Q,Q?{omega:Mt.openSpeed,zeta:Mt.openDamping}:{omega:Mt.closeSpeed,zeta:.7},Y),x=o&&(Q?L.x<Mt.detachAt:!0),f=Je(B,x?1:0,x||!Q?dl:Ve?fl:{omega:Mt.snapSpeed,zeta:1},Y);Q&&!ft&&L.x>.02&&(ft=!0,C.v+=v*.5),Q||(ft=Ve=!1),vn&&!Ft&&Q&&!Ve&&(Ve=!0,C.v+=v),!vn&&Ft&&!Q&&(C.v+=v*.5),vn=Ft;let q=Je(C,0,{omega:Mt.recoilSpeed/Math.sqrt(y),zeta:Math.min(Mt.recoilDamping,.999)},Y);q&&Math.abs(C.x)<.006&&Math.abs(C.v)<.02&&(C.x=C.v=0,q=!1);let ne=ut(Q,Y,!1);return!Q&&L.x<.004&&Ye(),tt=k||f||q||ne,Q&&tt&&mt.length<1500&&(G+=Y,mt.push({t:G,open:L.x,bridge:B.x,rc:C.x,reveal:Be,snapped:Ve,cross:0,calm:0,drop:0})),tt},Ge={canvas:M,ctx:A,dirty:!0,visible:!1,choices:d,pull:!0,grow:1,step:(Y,fe)=>{let Q=Ee(),o=fe||Q!==Qt&&yt;Qt=Q;let u=de(Y,o);return ln(Y,o)||u},lens:Y=>{Y&&Jt();let fe=on();if(!fe||(Un(fe),fe.onPanel||fe.grow&&fe.parted&&en))return null;let{a:Q}=fe,o=l?Math.ceil(Math.abs(Ce.throw)*Ce.kick/(Math.sqrt(Math.max(Ce.weight,.1))*Math.max(Ce.swingSpeed,1))):0,u=Math.ceil(Math.max(0,fe.stretch.x-1)*Q.width*.5),y=Math.ceil(Math.max(0,fe.stretch.y-1)*Q.height*.5),v={L:Math.floor(Q.left-ia-u),T:Math.floor(Q.top-ia-o-y),W:Math.ceil(Q.width+2*(ia+u))+1,H:Math.ceil(Q.height*1.8+2*(ia+y)+o)+1},k=fe.sc*fe.stretch.x,x=fe.sc*fe.stretch.y;jt(M,"transform-origin",`${Q.left+Q.width/2-v.L}px ${Q.top+Q.height/2-v.T}px`),jt(M,"scale",k===1&&x===1?"":k===x?(1/k).toFixed(6):`${(1/k).toFixed(6)} ${(1/x).toFixed(6)}`);let f=ll;return jt(M,"clip-path",fe.c&&en&&!fe.parted?`inset(${fe.seam.top-v.T-f}px ${v.L+v.W-fe.seam.right-f}px ${v.T+v.H-fe.seam.bottom-f}px ${fe.seam.left-v.L-f}px)`:""),{...Ut(v,fe,le,it,fe.grow?fe.card:0),reflection:An(v,Q.height),blob:fe.parted?void 0:fe.blob,...Bn(fe,v),left:v.L-Q.left-fe.edge.hostLeft,top:v.T-Q.top-fe.edge.hostTop}},drawn:()=>{Pt||(Pt=!0,F.dataset.glassReady="")},lost:()=>{Pt=!1,delete F.dataset.glassReady,Ge.grow=1,delete F.dataset.glassMorphing,p&&(p.dataset.glassOff=""),Ye()}};_=Ge;let gt=()=>F.matches(":disabled, [aria-disabled='true']"),ue=Y=>{gt()||Y.button>0||Kn.has(Y)||(Ot=!0,Pn(Y.clientX,Y.clientY),it())},He=()=>{Ot=!1,it()},ot=null,bt=Y=>{if(Kn.has(Y)||Y.button!==0||Y.pointerType==="touch"||!(Y.target instanceof Element))return;let fe=Y.target.closest("[aria-haspopup]");!fe||!F.contains(fe)||fe.matches(":disabled, [data-disabled], [aria-disabled='true']")||fe.getAttribute("aria-expanded")==="true"||Ee()||(Y.stopPropagation(),ot={id:Y.pointerId,control:fe},ue(Y))},me=Y=>{let fe=ot;if(!fe||Y.pointerId!==fe.id||(ot=null,Ot=!1,it(),Y.type!=="pointerup"||!(Y.target instanceof Node)||!fe.control.contains(Y.target)))return;let Q=new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,composed:!0,view:window,pointerId:Y.pointerId,pointerType:Y.pointerType,isPrimary:Y.isPrimary,button:0,buttons:1,pressure:.5,width:Y.width,height:Y.height,clientX:Y.clientX,clientY:Y.clientY,screenX:Y.screenX,screenY:Y.screenY,ctrlKey:Y.ctrlKey,shiftKey:Y.shiftKey,altKey:Y.altKey,metaKey:Y.metaKey});Kn.add(Q),fe.control.dispatchEvent(Q),it()},ke=Y=>{Y.pointerType!=="mouse"||gt()||(Oe=!0,it())},Le=()=>{Ot=Oe=!1,it()},P=()=>{yt=!0},we=()=>{yt=!1};addEventListener("keydown",P,{capture:!0}),addEventListener("pointerdown",we,{capture:!0}),F.addEventListener("pointerdown",bt,{capture:!0}),addEventListener("pointerup",me,{capture:!0}),addEventListener("pointercancel",me,{capture:!0}),F.addEventListener("pointerdown",ue),F.addEventListener("pointerup",He),F.addEventListener("pointercancel",He),F.addEventListener("pointerenter",ke),F.addEventListener("pointerleave",Le);let xe=new IntersectionObserver(([Y])=>{Ge.visible=Y.isIntersecting,it()});xe.observe(F);let Ne=new ResizeObserver(it);Ne.observe(F);let ht=Y=>{if(!(Y.target instanceof Element))for(let fe of[...Se,Rn])fe&&(fe.scrolled=!0);_&&(_.repaint=!0),O&&(O.repaint=!0),se.wake()};return addEventListener("scroll",ht,{passive:!0,capture:!0}),se.add(Ge),()=>{removeEventListener("keydown",P,{capture:!0}),removeEventListener("pointerdown",we,{capture:!0}),F.removeEventListener("pointerdown",bt,{capture:!0}),removeEventListener("pointerup",me,{capture:!0}),removeEventListener("pointercancel",me,{capture:!0}),F.removeEventListener("pointerdown",ue),F.removeEventListener("pointerup",He),F.removeEventListener("pointercancel",He),F.removeEventListener("pointerenter",ke),F.removeEventListener("pointerleave",Le);for(let Y of["--glass-sway-y","--glass-sway-sx","--glass-sway-sy","--glass-label","--glass-label-blur","--glass-lit"])F.style.removeProperty(Y);delete F.dataset.glassAnchor,delete F.dataset.glassMorphing,xt(""),Ot=Oe=!1,se.remove(Ge),A.clearRect(0,0,M.width,M.height),xe.disconnect(),Ne.disconnect(),removeEventListener("scroll",ht,{capture:!0});for(let Y of Se)clearTimeout(Y.timer);delete F.dataset.glassReady,delete F.dataset.glassTone,_=null,h=null}},Rn=null;return{setTrigger:pn,setPanel:(M,F,A)=>{let se=M?.parentElement,le=M?.getContext("2d");if(!M||!se||!le)return()=>{};let Se=Ln();if(!Se)return se.dataset.glassOff="",()=>{};c=Se,p=se,m=F;let de=Rn=As(),Ge={canvas:M,ctx:le,dirty:!0,visible:se.hasAttribute("data-open"),choices:d,step:()=>tt,lens:Le=>{Le&&Jt();let P=on();if(!P?.c||P.t<.004&&!Ee())return en=!1,null;let{a:we,c:xe}=P,Ne=Math.floor(Math.min(we.left,xe.left)-ja),ht=l?g*Ce.drop:0,Y=Math.floor(Math.min(we.top,xe.top)-ja-Math.max(ht,0)),fe={L:Ne,T:Y,W:Math.ceil(Math.max(we.right,xe.right)+ja-Ne),H:Math.ceil(Math.max(we.bottom,xe.bottom)+ul+Math.max(-ht,0)-Y)},Q=P.seam.left-Ne,o=P.seam.top-Y;if(jt(M,"clip-path",P.parted||P.morph?"":`path(evenodd,"M0 0H${fe.W}V${fe.H}H0Z M${Q} ${o}H${P.seam.right-Ne}V${P.seam.bottom-Y}H${Q}Z")`),A&&P.blob){let v=P.body.cx+P.blob.x,k=P.body.cy+P.blob.y;jt(A,"inset",`${(k-P.blob.hy-xe.top-P.edge.top).toFixed(1)}px ${(xe.right-v-P.blob.hx-P.edge.left).toFixed(1)}px ${(xe.bottom-k-P.blob.hy-P.edge.top).toFixed(1)}px ${(v-P.blob.hx-xe.left-P.edge.left).toFixed(1)}px`),jt(A,"border-radius",`${P.blob.r.toFixed(1)}px`),jt(A,"opacity",P.out.toFixed(3))}let u=P.parted&&P.blob&&!P.grow?{cx:P.body.cx+P.blob.x-fe.L,cy:P.body.cy+P.blob.y-fe.T,hx:P.blob.hx,hy:P.blob.hy,radius:P.blob.r,blob:void 0,glow:P.lit&&P.lit.blob?{...P.lit,x:P.lit.x-P.blob.x,y:P.lit.y-P.blob.y,halo:{around:"body",amount:P.out*P.lit.spill}}:void 0,screenX:P.body.cx+P.blob.x,screenY:P.body.cy+P.blob.y}:{},y=!P.parted&&!P.morph&&_?_:void 0;return P.grow?{...Ut(fe,P,de,it,P.card),...Bn(P,fe),reflection:P.parted?void 0:An(fe,we.height),lightOf:y,left:Ne-xe.left-P.edge.left,top:Y-xe.top-P.edge.top}:{...Ut(fe,P,de,it,P.parted?1:P.morph?P.card:0),...u,lightOf:y,left:Ne-xe.left-P.edge.left,top:Y-xe.top-P.edge.top}},drawn:()=>{en||(en=!0,_&&(_.dirty=!0))},lost:()=>{se.dataset.glassOff=""}};O=Ge;let gt=Le=>!!Le&&!Le.matches("[data-disabled], [aria-disabled='true']"),ue=Le=>{Le.button>0||!(Le.target instanceof Element)||!gt(Le.target.closest(Cs))||(Pn(Le.clientX,Le.clientY,1,!0),it())},He=Le=>{if(Le.key!=="Enter"&&Le.key!==" "||Le.key===" "&&Le.target instanceof HTMLInputElement)return;let P=document.activeElement?.closest(Cs)??se.querySelector(`${Ka}[data-highlighted]`);if(!gt(P)||!se.contains(P))return;let we=P.getBoundingClientRect();Pn(we.left+we.width/2,we.top+we.height/2,1,!0),it()};se.addEventListener("pointerdown",ue),se.addEventListener("keydown",He);let ot=/--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g,bt=new MutationObserver(Le=>{let P=(se.getAttribute("style")??"").replace(ot,"");if(Le.every(we=>we.attributeName==="style")){Le.some(we=>(we.oldValue??"").replace(ot,"")!==P)&&(_&&(_.repaint=!0),Ge.repaint=!0,Se.wake());return}Ee()&&(Ge.visible=!0),it()});bt.observe(se,{attributes:!0,attributeOldValue:!0,attributeFilter:["data-open","data-closed","data-ending-style","data-side","style"]});let me=new ResizeObserver(it);me.observe(se);let ke=new IntersectionObserver(([Le])=>{Ge.visible=Le.isIntersecting,it()});return ke.observe(se),Se.add(Ge),it(),()=>{Se.remove(Ge),se.removeEventListener("pointerdown",ue),se.removeEventListener("keydown",He),le.clearRect(0,0,M.width,M.height),bt.disconnect(),me.disconnect(),ke.disconnect(),delete se.dataset.glassTone,O=null,clearTimeout(de.timer),Rn=null,en=!1,p=null,m=null,it()}},setTempo:M=>{r=M,h&&(M?h.dataset.glassTempo=M:delete h.dataset.glassTempo)},setSurface:M=>{yn!==M&&(yn=M,it())}}}var Nu=vo(null),Os={position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0};function Gs({popup:t}){let e=Zt(null),n=Zt(null),a=Zt(null);return Cn(()=>t.setPanel(e.current,n.current,a.current),[t]),Kt(bn,{children:[Kt("canvas",{ref:e,"aria-hidden":!0,style:Os}),Kt("span",{ref:n,"aria-hidden":!0,"data-glass-hold":""}),Kt("span",{ref:a,"aria-hidden":!0,"data-glass-card-shadow":""})]})}function Hs({popup:t}){let e=Zt(null);return Cn(()=>t.setTrigger(e.current),[t]),Kt(bn,{children:[Kt(qa,{}),Kt("style",{href:"liquid-glass-popup",precedence:"default",children:Qa}),Kt("canvas",{ref:e,"aria-hidden":!0,style:Os})]})}function Ns({matchWidth:t=!1,opening:e="stretch",from:n="top",tempo:a,surface:s,raiz:r,tinta:i}={}){let l=Zo(()=>yl(t,e,n,r,i),[t,e,n,r,i]);return l.setTempo(a),l.setSurface(Es(s,Ms)),l}function Is(t,e,n,a,s,r){let i=Math.max(0,Math.min(r,a/2,s/2));t.beginPath(),t.roundRect(e,n,Math.max(a,0),Math.max(s,0),i)}function zs(t,e){let{x:n,y:a,length:s,height:r,fillEnd:i}=e;Is(t,n,a-r/2,s,r,r/2),t.fillStyle=e.track,t.fill();let l=Math.max(n+r,i);i<=n||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Is(t,n,a-r/2,l-n,r,r/2),t.fillStyle=e.accent,t.fill(),t.restore())}function Us(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function ua(t,e,n,a,s){let r=t.x-e;if(a>.9995){let l=t.v+n*r,d=Math.exp(-n*s);t.x=e+(r+l*s)*d,t.v=(t.v-n*l*s)*d}else{let l=n*Math.sqrt(1-a*a),d=(t.v+a*n*r)/l,g=Math.exp(-a*n*s),c=Math.cos(l*s),h=Math.sin(l*s),p=(r*c+d*h)*g;t.x=e+p,t.v=g*l*(d*c-r*h)-a*n*p}let i=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return i&&(t.x=e,t.v=0),!i}var er={omega:16,zeta:.6};var Fn=(t,e,n)=>t+(e-t)*n,Lo=t=>Math.max(0,Math.min(1,t)),tr={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function Ws(t,e,n,a,s=tr){let r=Math.max(-.12,Math.min(1.15,t)),i=Lo(t),l=Fn(e.w/2,n.w/2,r),d=Fn(e.h/2,n.h/2,r),g=a*(1-i),c=1-g;return{hx:l,hy:d,radius:Math.min(Fn(e.h/2,s.cornerRadius,i),Math.min(l,d)-1),bevel:Math.max(Fn(e.h*.42,s.bevelWidth,i),2),refract:Fn(s.restRefraction,s.refraction,i)*Fn(.06,1,c),mag:s.magnification*i,disp:s.dispersion*c,blurCenter:Fn(s.blurCenter,s.frostBlur,g),blurEdge:Fn(s.blurEdge,s.frostBlur,g),frost:g,rim:s.rimIntensity*Fn(.04,1,c),caustic:s.causticStrength*c,inner:s.innerShading*c,topRefl:s.topReflection*c,shadowOpacity:s.shadowOpacity*Fn(.55,1,i)*c,shadowSoftness:s.shadowSoftness*Fn(.6,1,i),shadowOffset:s.shadowOffset*Fn(.5,1,i)}}var Xs={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function $s(t){let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var wl=2.27;function _l(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Ml=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),El=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Sl=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,qs=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function Vs(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function Ys(t){let e=t.closest("[data-glass-tema]")?.getAttribute("data-glass-tema");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function nr(t,e){let[n,a,s]=$s(e);t[0]=n,t[1]=a,t[2]=s}async function Tl(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let n=e,a=0,s=0,r,i=new Float32Array(0),l=!1;function d(){let b=(U,N)=>{let z=n.createShader(U);return n.shaderSource(z,N),n.compileShader(z),z},S=b(n.VERTEX_SHADER,El),E=b(n.FRAGMENT_SHADER,Sl),J=n.createProgram();if(n.attachShader(J,S),n.attachShader(J,E),n.bindAttribLocation(J,0,"aPos"),n.bindAttribLocation(J,1,"aUv"),n.linkProgram(J),!n.getProgramParameter(J,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let U of[S,E])n.getShaderParameter(U,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(U));throw new Error("The glass shader did not link")}n.useProgram(J),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,Ml,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let X=n.getUniformBlockIndex(J,"Lens");n.uniformBlockBinding(J,X,0);let $=n.getActiveUniforms(J,n.getUniformIndices(J,[...qs]),n.UNIFORM_OFFSET);return r=Object.fromEntries(qs.map((U,N)=>[U,$[N]/4])),i=new Float32Array(n.getActiveUniformBlockParameter(J,X,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,i.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(J,"uBack"),0),n.uniform1i(n.getUniformLocation(J,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}l=d();function g(b,S,E,J){return n.activeTexture(n.TEXTURE0+S),b?n.bindTexture(n.TEXTURE_2D,b):(b=n.createTexture(),n.bindTexture(n.TEXTURE_2D,b),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,J?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,E),J&&n.generateMipmap(n.TEXTURE_2D),b}let c=new Set,h=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,m=()=>{p||(p=requestAnimationFrame(Te))};t.addEventListener("webglcontextlost",b=>{b.preventDefault(),l=!1}),t.addEventListener("webglcontextrestored",()=>{for(let b of c)b.bgTex=b.fgTex=null,b.dirty=!0;a=t.width,s=t.height,l=d(),m()});let _=new IntersectionObserver(b=>{for(let S of b)for(let E of c)E.canvas===S.target&&(E.visible=S.isIntersecting,E.visible&&(E.dirty=!0));m()}),O=()=>{c.forEach(b=>b.dirty=!0),m()};new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function L(b,S){let E=Math.min(window.devicePixelRatio||1,2),J=Math.max(2,Math.round(S.width*E)),X=Math.max(2,Math.round(S.height*E));if(!(J===b.devW&&X===b.devH&&E===b.dpr)){b.devW=J,b.devH=X,b.dpr=E,b.canvas.width=J,b.canvas.height=X;for(let $ of[b.bgCanvas,b.fgCanvas])$.width=J,$.height=X}}let B={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",b=>{B.x=b.clientX,B.y=b.clientY,B.active=!0,B.moved=!0,m()},{passive:!0}),window.addEventListener("scroll",()=>{B.moved=!0,m()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{B.active=!1,B.moved=!0,m()});for(let b of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(b,m,{passive:!0,capture:!0});let C={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",b=>{!dt.on||b.pointerId!==C.id||(C.x=b.clientX,C.y=b.clientY,C.over=b.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",b=>{!dt.on||b.button!==0||Kn.has(b)||(C.x=b.clientX,C.y=b.clientY,C.over=b.target,C.id=b.pointerId)},{passive:!0,capture:!0});let T=b=>{if(b.pointerId===C.id){C.id=-1;for(let S of c)S.light.press=!1}};window.addEventListener("pointerup",T,{passive:!0,capture:!0}),window.addEventListener("pointercancel",T,{passive:!0,capture:!0});let R=b=>{if(b.key!==" "&&b.key!=="Enter")return;let S=b.type==="keydown";if(S&&(!dt.on||b.repeat))return;let E=document.activeElement;for(let J of c){let X=J.canvas.parentElement,$=S&&!!E&&!!X&&(X.contains(E)||E.contains(X));$&&!J.light.key&&!J.light.press&&(J.light.x=J.light.y=0),J.light.key=$}m()};window.addEventListener("keydown",R,!0),window.addEventListener("keyup",R,!0),window.addEventListener("focusout",()=>{for(let b of c)b.light.key=!1;m()},!0);function pe(b,S,E,J){let X=b.light,$=b.u.light;if(!dt.on&&X.glow.x===0&&$[3]===0)return{changed:!1,moving:!1};if(dt.on&&b.lensHx>0&&C.id!==-1&&!X.press){let xt=b.canvas.getBoundingClientRect(),vt=xt.left+b.lensX*S.unit,qe=xt.top+b.lensY*S.unit,ze=b.canvas.parentElement;Math.abs(C.x-vt)<=b.lensHx*S.unit&&Math.abs(C.y-qe)<=b.lensHy*S.unit&&ze&&C.over instanceof Node&&ze.contains(C.over)&&!ze.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(X.press=!0,X.x=C.x-vt,X.y=C.y-qe)}let U=X.press||X.key,N=dt.on&&U?dt.press:0,z=!1;J?(X.glow.x=N,X.glow.v=0):z=Je(X.glow,N,U?{omega:2*Math.PI/Math.max(dt.rise,.01),zeta:Math.min(1,Math.max(.05,1-dt.riseBounce))}:{omega:2*Math.PI/Math.max(dt.fade,.01),zeta:1},E);let te=Math.min(1,Math.max(0,X.glow.x)),Re=Ys(b.canvas)==="dark"?dt.strengthDark:dt.strength,Pe=Math.min(Math.max(dt.sizeMin,dt.sizeMax),Math.max(dt.sizeMin,dt.size*2*Math.max(b.lensHx,b.lensHy)*S.unit)),We=te>0?[X.x/S.unit,X.y/S.unit,Pe/S.unit,te*Math.min(1,Math.max(0,Re))]:[0,0,1,0],rt=We[0]!==$[0]||We[1]!==$[1]||We[2]!==$[2]||We[3]!==$[3];if(rt)for(let xt=0;xt<4;xt++)$[xt]=We[xt];return{changed:rt,moving:z}}function oe(b,S){let E=b.canvas.getBoundingClientRect(),J=B.x-(E.left+b.lensX*S.unit),X=B.y-(E.top+b.lensY*S.unit),U=Math.hypot(J,X)>.5?Math.round(Math.atan2(X,J)*(360/Math.PI)):b.aim,N=S.cursorLight?B.mix:0,z=N===b.u.lightMix&&(N===0||U===b.aim);return U!==b.aim&&(b.aim=U,b.u.lightDir[0]=Math.cos(U*Math.PI/360),b.u.lightDir[1]=Math.sin(U*Math.PI/360)),b.u.lightMix=N,!z}function ye(b){if(!l||!b.bgTex||!b.fgTex)return;(a<b.devW||s<b.devH)&&(a=t.width=Math.max(a,b.devW),s=t.height=Math.max(s,b.devH)),n.viewport(0,s-b.devH,b.devW,b.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,b.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,b.fgTex);let S=b.u;i.set(S.size,r.uSize),i[r.uUnit]=S.unit,i[r.uDevicePx]=S.devicePx,i[r.uBlurShift]=S.blurShift,i.set(S.center,r.uCenter),i.set(S.half,r.uHalf),i[r.uRadius]=S.radius,i[r.uBevel]=S.bevel,i[r.uRefract]=S.refract,i[r.uMag]=S.mag,i[r.uDisp]=S.disp,i[r.uBlurC]=S.blurC,i[r.uBlurE]=S.blurE,i[r.uFrost]=S.frost,i[r.uRim]=S.rim,i[r.uCaustic]=S.caustic,i[r.uInner]=S.inner,i[r.uTopRefl]=S.topRefl,i[r.uShOp]=S.shOp,i[r.uShSoft]=S.shSoft,i[r.uShOff]=S.shOff,i.set(S.stretch,r.uStretch),i.set(S.shift,r.uShift),i.set(S.frostCenter,r.uFrostCenter),i.set(S.frostEdge,r.uFrostEdge),i.set(S.surface,r.uSurface),i[r.uLensOn]=S.lensOn,i.set(S.lightDir,r.uLightDir),i[r.uLightMix]=S.lightMix,i.set(S.light,r.uLight),i[r.uFgHide]=S.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,i),n.drawArrays(n.TRIANGLES,0,6),b.ctx.clearRect(0,0,b.devW,b.devH),b.ctx.drawImage(t,0,0,b.devW,b.devH,0,0,b.devW,b.devH)}function be(b,S){let E=performance.now(),J=b.spec();L(b,J);let X=Ys(b.canvas),$=Xs[X],U=b.bgCanvas.getContext("2d"),N=b.fgCanvas.getContext("2d");for(let Re of[U,N])Re.setTransform(1,0,0,1,0,0),Re.clearRect(0,0,b.devW,b.devH),Re.setTransform(b.dpr,0,0,b.dpr,0,0);let z=J.draw(U,N,$,X);l&&(b.bgTex=g(b.bgTex,0,b.bgCanvas,!0),b.fgTex=g(b.fgTex,1,b.fgCanvas,!1));let te=b.u;te.size[0]=b.devW,te.size[1]=b.devH,te.unit=J.unit*b.dpr,te.devicePx=1/(J.unit*b.dpr),te.blurShift=Math.log2(Math.max(J.unit*b.dpr/wl,.001)),te.center[0]=z.x,te.center[1]=z.y,te.half[0]=Math.max(z.hx,.5),te.half[1]=Math.max(z.hy,.5),te.radius=Math.max(0,Math.min(z.radius,Math.min(z.hx,z.hy)-.5)),te.bevel=Math.max(z.bevel,1),te.refract=z.refract,te.mag=z.mag,te.disp=z.disp,te.blurC=z.blurCenter,te.blurE=z.blurEdge,te.frost=z.frost,te.rim=z.rim,te.caustic=z.caustic,te.inner=z.inner,te.topRefl=z.topRefl,te.shOp=z.shadowOpacity,te.shSoft=z.shadowSoftness,te.shOff=z.shadowOffset,te.stretch[0]=z.stretchX,te.stretch[1]=z.stretchY,te.shift[0]=z.shiftX,te.shift[1]=0,nr(te.frostCenter,z.frostCenter??$.frostCenter),nr(te.frostEdge,z.frostEdge??$.frostEdge),(S||!b.surface)&&(b.surface=getComputedStyle(b.canvas).getPropertyValue("--glass-surface").trim()||$.surface),nr(te.surface,b.surface.startsWith("#")?b.surface:$.surface),te.lensOn=z.visible===!1?0:1,te.fgHide=J.fgUnderLens??0,b.lensX=z.x,b.lensY=z.y,b.lensHx=z.visible===!1?0:z.hx*z.stretchX,b.lensHy=z.visible===!1?0:z.hy*z.stretchY,oe(b,J),ye(b),b.renders++,b.renderMs+=performance.now()-E}let Fe=0;function Te(b){p=0;let S=Fe?Math.min((b-Fe)/1e3,1/30):1/60;Fe=b;let E=B.active?1:0,J=B.mix;B.mix=h.matches?E:B.mix+(E-B.mix)*Math.min(1,S*6),Math.abs(B.mix-E)<.002&&(B.mix=E);let X=B.moved||B.mix!==J;B.moved=!1;let $=B.mix!==E;for(let U of c){let N=U.spec(),z=N.step?.(S,h.matches)??!1;if(z&&($=!0),!U.visible)continue;let te=pe(U,N,S,h.matches);if(te.moving&&($=!0),z||U.dirty||N.alwaysRender){let Re=U.dirty;U.dirty=!1,be(U,Re),N.alwaysRender&&($=!0)}else if(X&&U.devW>0){let Re=U.spec();(Re.cursorLight&&oe(U,Re)||te.changed)&&ye(U)}else te.changed&&U.devW>0&&ye(U)}$?p=requestAnimationFrame(Te):Fe=0}return m(),{async createView(b,S){let E={canvas:b,ctx:b.getContext("2d",{willReadFrequently:!1}),spec:S,bgCanvas:Vs(),fgCanvas:Vs(),bgTex:null,fgTex:null,u:_l(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return c.add(E),_.observe(b),L(E,S()),m(),{invalidate:()=>{E.dirty=!0,m()},stats:()=>({renders:E.renders,ms:E.renderMs}),dispose:()=>{c.delete(E),_.unobserve(b),n.deleteTexture(E.bgTex),n.deleteTexture(E.fgTex)}}}}}var or=null;function js(){return or??(or=Tl()),or}var go=60,Uo=51,ca=(go-Uo)/2,xn={x:60,top:50,bottom:130},da=new Map,fa=new Map,Wo=t=>t.closest("[aria-checked]")||t,Rl=t=>`${Wo(t).dataset.act||""}|${Wo(t).getAttribute("aria-label")||""}|${t.querySelector("input")?.getAttribute("name")||""}`,Ks=t=>(Wo(t).getAttribute("aria-checked")??String(!!t.querySelector("input")?.checked))==="true",ar=(t,e,n)=>"#"+[0,2,4].map(a=>Math.round(parseInt(t.slice(1+a,3+a),16)*(1-n)+parseInt(e.slice(1+a,3+a),16)*n).toString(16).padStart(2,"0")).join(""),rr={c:"#ffe81a",e:"#d9a800"},sr={c:"#2f7bff",e:"#0430c8"};function Cl(t,e,n,a,s,r,i){t.save(),t.beginPath(),t.roundRect(e,n-s/2,a,s,s/2),t.clip();let l=t.createRadialGradient(r,n,s*.35,r,n,a*.5);l.addColorStop(0,i+"66"),l.addColorStop(.5,i+"22"),l.addColorStop(1,i+"00"),t.fillStyle=l,t.fillRect(e,n-s/2,a,s),t.restore()}function kl(t,e,n,a,s){if(!(s<=0)){t.save(),t.globalAlpha=s,t.strokeStyle=t.fillStyle="#ffffff",t.lineCap="round",t.lineWidth=a*.22,t.beginPath(),t.arc(e,n,a*.42,0,Math.PI*2),t.fill();for(let r=0;r<8;r++){let i=r*Math.PI/4;t.beginPath(),t.moveTo(e+Math.cos(i)*a*.68,n+Math.sin(i)*a*.68),t.lineTo(e+Math.cos(i)*a,n+Math.sin(i)*a),t.stroke()}t.restore()}}function Ll(t,e,n,a,s){if(s<=0)return;t.save(),t.globalAlpha=s,t.fillStyle="#ffffff",t.beginPath(),t.arc(e-a*.12,n+a*.06,a*.74,0,Math.PI*2),t.fill(),t.globalCompositeOperation="destination-out",t.beginPath(),t.arc(e+a*.26,n-a*.24,a*.6,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-over";let r=e+a*.62,i=n-a*.55,l=a*.26;t.beginPath(),t.moveTo(r,i-l),t.quadraticCurveTo(r,i,r+l,i),t.quadraticCurveTo(r,i,r,i+l),t.quadraticCurveTo(r,i,r-l,i),t.quadraticCurveTo(r,i,r,i-l),t.fill(),t.restore()}function Fl(t){return"#"+(t.match(/[\d.]+/g)||[]).map(Number).slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,"0")).join("")}function Pl(t){for(let e=t.parentElement;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor,a=n.match(/[\d.]+/g);if(a&&(a.length<4||+a[3]>.6))return n}return getComputedStyle(document.body).backgroundColor}var Al=t=>{let[e,n,a]=(t.match(/[\d.]+/g)||[]).map(Number);return .299*e+.587*n+.114*a>140};function Bl(t,e){let n=t.offsetWidth,a=t.offsetHeight,s=a/go,r=n/s,i=t.matches(".bas-cf-ceu"),l=Math.min(r*(i?.62:.59),r-ca*2-8),d=r-l-ca*2,g=Rl(t),c=()=>Ks(t),h={x:da.has(g)?da.get(g):c()?1:0,v:0},p={x:0,v:0},m=!1,_=null,O=null,L=0,B=!1,C=Pl(t);t.setAttribute("data-glass-tema",Al(C)?"light":"dark"),t.style.setProperty("--glass-surface",Fl(C));let T=document.createElement("canvas");T.setAttribute("data-glass-sw",""),T.setAttribute("aria-hidden","true"),T.style.cssText=`position:absolute;pointer-events:none;z-index:2;left:${-xn.x*s}px;top:${-xn.top*s}px;width:${(r+xn.x*2)*s}px;height:${(go+xn.top+xn.bottom)*s}px`,t.append(T);let R=null,pe=!1;Promise.resolve(js()).then(S=>S.createView(T,()=>({width:(r+xn.x*2)*s,height:(go+xn.top+xn.bottom)*s,unit:s,cursorLight:!0,step(E,J){let X=O??(c()?1:0);if(J)return h.x=X,h.v=0,p.x=m?1:0,!1;let $=O===null&&Math.abs(h.x-X)>.08,U=O!==null?ua(h,X,40,1,E):ua(h,X,15,.7,E);da.set(g,h.x);let N=ua(p,m||$?1:0,er.omega,er.zeta,E);return U||N},draw(E,J,X,$){let U=$==="dark";if(zs(E,{x:xn.x*s,y:(xn.top+go/2)*s,length:n,height:a,fillEnd:xn.x*s+n,track:i?U?"#2b2c33":"#d9dade":X.track,accent:e,fillOpacity:i?0:Lo(h.x)}),i){let Re=Lo(h.x),Pe=(xn.x+ca+l/2+h.x*d)*s,We=(xn.top+go/2)*s,rt=Uo*s*.34;Cl(E,xn.x*s,We,n,a,Pe,ar(rr.c,sr.c,Re)),kl(J,Pe,We,rt,1-Re*2),Ll(J,Pe,We,rt,Re*2-1)}let N={...Us(tr,Uo*1.55/120),refraction:26,cornerRadius:999},z=Ws(p.x,{w:l,h:Uo},{w:l*1.55,h:Uo*1.55},1,N),te=Lo(h.x);return{...z,x:xn.x+ca+l/2+h.x*d,y:xn.top+go/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:i?ar(rr.c,sr.c,te):"#ffffff",frostEdge:i?ar(rr.e,sr.e,te):U?"#d4d7de":"#e9ebef"}}}))).then(S=>{if(pe)return S.dispose();R=S,requestAnimationFrame(()=>t.setAttribute("data-glass-sw-pronto",""))}).catch(()=>T.remove());let oe=()=>{m=!1,R?.invalidate()},ye=S=>S.clientX-t.getBoundingClientRect().left,be=S=>{if(m=!0,!_&&S.button===0){_={id:S.pointerId,x0:ye(S),p0:c()?1:0,mexeu:!1,rastro:[{x:ye(S),t:S.timeStamp}]};try{t.setPointerCapture(S.pointerId)}catch{}}R?.invalidate()},Fe=S=>{let E=_;if(!E||S.pointerId!==E.id)return;for(E.rastro.push({x:ye(S),t:S.timeStamp});E.rastro.length>2&&S.timeStamp-E.rastro[0].t>80;)E.rastro.shift();let J=ye(S)-E.x0;!E.mexeu&&Math.abs(J)<4||(E.mexeu=!0,O=Lo(E.p0+J/(d*s)),R?.invalidate())},Te=S=>{let E=_;if(!E||S.pointerId!==E.id)return;if(_=null,m=!1,!E.mexeu)return R?.invalidate();let J=O??E.p0;if(O=null,L=performance.now()+450,S.type==="pointerup"){let X=E.rastro[0],$=S.timeStamp-X.t,U=$>0&&$<=160?(ye(S)-X.x)/$:0,N=Math.abs(U)>=.11?U>0:J>.5;da.set(g,J),N!==c()&&(B=!0,(t.querySelector("input")||Wo(t)).click())}R?.invalidate()};t.style.touchAction="pan-y",t.addEventListener("pointermove",Fe),t.addEventListener("pointerup",Te),t.addEventListener("pointercancel",Te),t.addEventListener("click",S=>{if(B){B=!1;return}performance.now()<L&&(S.preventDefault(),S.stopImmediatePropagation())},!0);let b=new MutationObserver(()=>R?.invalidate());b.observe(Wo(t),{attributes:!0,attributeFilter:["aria-checked"]}),t.addEventListener("pointerdown",be),t.addEventListener("change",()=>R?.invalidate()),addEventListener("pointerup",oe),addEventListener("pointercancel",oe),fa.set(t,()=>{pe=!0,R?.dispose(),b.disconnect(),removeEventListener("pointerup",oe),removeEventListener("pointercancel",oe),T.remove()})}function Js(t){for(let[e,n]of[...fa])e.isConnected||(n(),fa.delete(e));if(!(typeof WebGL2RenderingContext>"u"))for(let e of document.querySelectorAll(t)){if(fa.has(e)||!e.offsetHeight||e.closest("[data-glass-skip]"))continue;let n=e.matches("button, .bas-cf-ceu")?e:e.querySelector("span");if(!n)continue;let a=getComputedStyle(n).getPropertyValue("--glass-sw-on").trim();if(!a){let s=getComputedStyle(n);a=Ks(e)?(s.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g)||[]).pop()||s.backgroundColor:getComputedStyle(document.documentElement).getPropertyValue("--bas-tom-1").trim()||"#1F45FF"}Bl(e,a)}}var Rt={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Dl=120,Ol=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Gl=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,ha=.19;function Hl(t,e,n,a){let s=l=>l*t*Math.exp(-l/n)+e*Math.exp(-2*l/n);if(t*n/Math.E+e*Math.exp(-96/n)<ha)return 0;if(s(a)>=ha)return a;let r=Math.min(n,a);if(s(r)<ha)return r;let i=a;for(let l=0;l<24;l++){let d=(r+i)/2;s(d)>=ha?r=d:i=d}return i}var Fo;function Zs(){if(Fo!==void 0)return Fo;Fo=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement("canvas"),a=n.getContext("2d");if(!e||!a)return null;let s=(c,h)=>{let p=e.createShader(c);return p?(e.shaderSource(p,h),e.compileShader(p),p):null},r=s(e.VERTEX_SHADER,Ol),i=s(e.FRAGMENT_SHADER,Gl),l=e.createProgram();if(!r||!i||!l)return null;if(e.attachShader(l,r),e.attachShader(l,i),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(let c of[r,i])e.getShaderParameter(c,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(c));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(l,"aPos");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(l,"uPage"),0);let g={};for(let c of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])g[c]=e.getUniformLocation(l,c);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{bo?.end(),Fo=null}),Fo={canvas:t,gl:e,at:g,tex:null,tw:0,th:0,picture:n,ctx:a},Fo}var bo=null,ir=t=>t*t*(3-2*t);function Nl(t,e,n,a){if(!ma())return null;let s=Ln(),r=Zs();if(!s||!r)return null;let{canvas:i,gl:l,at:d,picture:g,ctx:c}=r,h=Math.max(120,e.span??Rt.span),p=h*Rt.reach,m=Math.max(0,Math.floor(t.x-p)),_=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-p)),O=Math.min(innerWidth,Math.ceil(t.x+p)),L=Math.min(innerHeight,Math.ceil(t.y+p)),B=O-m,C=L-_;if(B<8||C<8)return null;let T=Math.min(3,devicePixelRatio||1),R=bo?.gather??0;bo?.end();let pe=qe=>qe.hasAttribute("data-glass-skip")||!!e.skip?.(qe),oe=!1,ye=()=>{oe=!1,c.setTransform(T,0,0,T,0,0),c.fillStyle=ro(document.body),c.fillRect(0,0,B,C),mo(c,document.body,{origin:{left:m,top:_},region:{left:m,top:_,right:O,bottom:L},skip:pe,onStale:()=>{oe=!0}}),l.texSubImage2D(l.TEXTURE_2D,0,0,0,l.RGBA,l.UNSIGNED_BYTE,g),l.generateMipmap(l.TEXTURE_2D)},be=()=>document.getAnimations().some(qe=>{if(qe.playState!=="running")return!1;let ze=qe.effect?.target;if(!ze)return!1;for(let Oe=ze;Oe;Oe=Oe.parentElement)if(pe(Oe))return!1;let st=ze.getBoundingClientRect();return st.width>0&&st.height>0&&st.right>m&&st.left<O&&st.bottom>_&&st.top<L});g.width=Math.round(B*T),g.height=Math.round(C*T),i.width=g.width,i.height=g.height,i.style.left=`${m}px`,i.style.top=`${_}px`,i.style.width=`${B}px`,i.style.height=`${C}px`,l.viewport(0,0,i.width,i.height),l.activeTexture(l.TEXTURE0),!r.tex||r.tw!==g.width||r.th!==g.height?(r.tex&&l.deleteTexture(r.tex),r.tex=l.createTexture(),l.bindTexture(l.TEXTURE_2D,r.tex),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texStorage2D(l.TEXTURE_2D,Math.floor(Math.log2(Math.max(g.width,g.height)))+1,l.RGBA8,g.width,g.height),r.tw=g.width,r.th=g.height):l.bindTexture(l.TEXTURE_2D,r.tex),ye();let Fe=performance.now(),Te=I(h/600,.25,1),b=.5*p/Math.sqrt(Rt.tight);l.uniform2f(d.uRes,B,C),l.uniform1f(d.uDpr,T),l.uniform2f(d.uO,t.x-m,t.y-_),l.uniform1f(d.uSpan,h),l.uniform1f(d.uReach,p),l.uniform1f(d.uScale,Te),l.uniform1f(d.uWidth,b);let S=Rt.pull,E=Rt.falloff*h,J=(e.haze??Rt.haze)*Te;l.uniform2f(d.uLean,S,Rt.falloff),l.uniform4f(d.uWave,e.haze??Rt.haze,Rt.crest,Rt.trough,Rt.wake),l.uniform1f(d.uSplit,Rt.split);let X=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,$=Math.max(0,e.soft??0),U="",N=()=>{let qe=e.keep?.getBoundingClientRect(),ze=qe?`${qe.left},${qe.top},${qe.width},${qe.height}`:"";if(!qe||ze===U)return;U=ze,l.uniform4f(d.uKeep,qe.left+qe.width/2-m,qe.top+qe.height/2-_,qe.width/2,qe.height/2),l.uniform1f(d.uKeepR,Math.min(qe.width/2,qe.height/2,X));let st=e.keep instanceof HTMLElement&&e.keep.offsetWidth?qe.width/e.keep.offsetWidth:1;l.uniform1f(d.uKeepSoft,$*st)};l.uniform4f(d.uKeep,0,0,0,0),l.uniform1f(d.uKeepR,0),l.uniform1f(d.uKeepSoft,0),N();let z=performance.now(),te=!1,Re=()=>{},Pe=()=>{te||(te=!0,Re(),removeEventListener("scroll",We,{capture:!0}),removeEventListener("resize",Pe),i.remove(),bo===rt&&(bo=null))},We=()=>{a?.()||Pe()},rt={end:Pe,gather:R,retake:()=>{ye(),vt()}};bo=rt;let xt=!0,vt=()=>{if(te)return!1;let qe=performance.now();a?.()||(oe?ye():qe-Fe>=Dl&&(Fe=qe,be()&&ye())),e.keep?.isConnected&&!a?.()&&N();let ze=n(qe-z,R,p);if(!ze)return Pe(),!1;rt.gather=ze.gather;let st=ze.ring>0?p:Hl(Math.abs(ze.gather)*S,Math.abs(ze.haze)*J,E,p);if(st<=0)return xt||(xt=!0,l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT)),!0;xt=!1,l.uniform1f(d.uGather,ze.gather),l.uniform1f(d.uHaze,ze.haze),l.uniform1f(d.uFront,ze.front),l.uniform1f(d.uRing,ze.ring),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT);let Oe=Math.max(0,Math.floor((t.x-m-st-1)*T)),Ot=Math.min(i.width,Math.ceil((t.x-m+st+1)*T)),yt=Math.max(0,Math.floor((t.y-_-st-1)*T)),Qt=Math.min(i.height,Math.ceil((t.y-_+st+1)*T)),D=Ot-Oe<i.width||Qt-yt<i.height;return D&&(l.enable(l.SCISSOR_TEST),l.scissor(Oe,i.height-Qt,Math.max(0,Ot-Oe),Math.max(0,Qt-yt))),l.drawArrays(l.TRIANGLES,0,3),D&&l.disable(l.SCISSOR_TEST),!0};return addEventListener("scroll",We,{capture:!0,passive:!0}),addEventListener("resize",Pe),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),i.style.zIndex=String(e.z??2147482999),document.body.appendChild(i),Re=s.drive(vt),{end:Pe,canvas:i}}var Qs=()=>bo?.retake();function ma(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Ln()&&!!Zs()}function lr(t,e={}){let n=1,a=Nl(t,e,(s,r,i)=>{if(s<Rt.in){let p=s/Rt.in;return n=r+(1-r)*ir(p)*p,{gather:n,haze:n,front:0,ring:0}}let l=s-Rt.in,d=I(l/Rt.run);if(d>=1)return null;let g=n*Math.max(0,1-l/Rt.release)**2,c=(Rt.peek+(1-Rt.peek)*(1-(1-d)**2.4))*i,h=(1-d)**1.2*ir(I(l/Rt.ramp))*ir(I(l/Rt.ringIn));return{gather:g,haze:g,front:c,ring:h}});return a&&a.end}kn.on=!1;nt.__e=t=>console.error("[vidro]",t);var Zn=new Map,ga=new WeakMap,ei=new WeakMap;function ba(t){let e=[],n={nodeType:1,parentNode:t,ownerDocument:document,namespaceURI:t.namespaceURI,get firstChild(){return e[0]??null},get childNodes(){return e},insertBefore(a,s){let r=s?e.indexOf(s):-1;if(r>=0)e.splice(r,0,a),t.insertBefore(a,s);else{let i=e[e.length-1];t.insertBefore(a,i?i.nextSibling:t.firstChild),e.push(a)}return a},appendChild(a){return n.insertBefore(a,null)},removeChild(a){let s=e.indexOf(a);return s>=0&&e.splice(s,1),a.remove(),a},contains:a=>e.includes(a)};return n}function cr(t,e={}){if(Zn.has(t))return;t.setAttribute("data-glass-host","");let n=ba(t);In(oo(bs,e),n);for(let a of[...t.children])a.tagName==="STYLE"&&a.getAttribute("href")==="liquid-glass"&&a.remove();Zn.set(t,n),ga.set(t,e)}function dr(t){let e=Zn.get(t);e&&(In(null,e),Zn.delete(t))}function ur(){let t=performance.now();for(let e of[...Zn.keys()]){if(!e.isConnected||"glassReady"in e.dataset||t-(ei.get(e)??-1e9)<1500)continue;let n=e.getBoundingClientRect();if(n.width<2||n.height<2||n.bottom<0||n.top>innerHeight||n.right<0||n.left>innerWidth)continue;let a=ga.get(e)??{};a.material!=="tinted"&&(ei.set(e,t),dr(e),cr(e,a))}}function Il(){for(let t of[...Zn.keys()])t.isConnected||dr(t)}var oi=()=>{let t=document.documentElement;return`${t.dataset.theme}|${t.dataset.custom}|${t.dataset.topo}|${t.style.cssText}`},xo=new Map,fr=["aria-pressed","aria-selected","aria-checked"],ai=t=>{let e=t.previousElementSibling;return e instanceof HTMLInputElement?e.checked:t.classList.contains("on")||fr.some(n=>t.getAttribute(n)==="true")},hr=t=>[...t.querySelectorAll(":scope > button, :scope > label > span")],ti=t=>`${t.className}|${t.getAttribute("aria-label")}|${hr(t).map(e=>e.dataset.act+":"+e.dataset.v).join()}`;function pa(t){let e=xo.get(t);if(!e)return;let n=e.ops.findIndex(ai);e.ops.forEach((a,s)=>{for(let r of["background","box-shadow","backdrop-filter","-webkit-backdrop-filter"])s===n?a.style.setProperty(r,"none","important"):a.style.removeProperty(r);s===n?a.style.setProperty("border-color","transparent","important"):a.style.removeProperty("border-color")}),n<0?e.marca.remove():e.marca.parentElement!==e.ops[n]&&e.ops[n].prepend(e.marca),In(oo(_s,{value:n}),e.pai)}function zl(t){let e=hr(t),n=e.find(ai);if(xo.has(t)||e.length<2||!n||!n.offsetWidth)return;let a=getComputedStyle(n),s=document.createElement("span");s.setAttribute("data-glass-highlight",""),s.setAttribute("aria-hidden","true");let r=parseFloat(a.borderTopWidth)>0&&a.borderTopStyle!=="none"?`inset 0 0 0 ${a.borderTopWidth} ${a.borderTopColor}`:"";s.style.cssText=`background:${a.background};box-shadow:${[a.boxShadow==="none"?"":a.boxShadow,r].filter(Boolean).join(",")||"none"}`,t.setAttribute("data-glass-abas","");for(let d of e)d.setAttribute("data-glass-op","");let i=getComputedStyle(e.find(d=>d!==n)).color;t.style.setProperty("--glass-op",i),(i.match(/[\d.]+/g)||[]).slice(0,3).every(d=>+d>180)&&t.style.setProperty("--glass-op-clara","1");let l=new MutationObserver(()=>pa(t));xo.set(t,{pai:ba(t),marca:s,ops:e,olho:l,tema:oi()}),pa(t),l.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class",...fr]}),t.addEventListener("change",()=>pa(t))}function ni(t){for(let[e,n]of[...xo]){if(e.isConnected)continue;let a=ti(e),s=n.tema===oi()&&n.ops.every(r=>r.dataset.act)?[...document.querySelectorAll(t)].find(r=>!xo.has(r)&&ti(r)===a):null;if(!s){n.olho.disconnect(),In(null,n.pai),xo.delete(e);continue}hr(s).forEach((r,i)=>{let l=n.ops[i];l.className=r.className;for(let d of fr)r.hasAttribute(d)?l.setAttribute(d,r.getAttribute(d)):l.removeAttribute(d)}),s.replaceWith(e),pa(e)}}function Ul(t,e,n="",a=""){if(!document.getElementById("lg-css")){let p=document.createElement("style");p.id="lg-css",p.textContent=$a+Qa,document.head.append(p)}let s=()=>{if(Il(),a)try{Js(a)}catch(_){console.error("[vidro]",_)}let p=()=>Co()==="building"&&(clearTimeout(g),g=window.setTimeout(h,200));if(n){let _=document.querySelectorAll(n);_.length&&!p()?(ni(n),_.forEach(zl)):!_.length&&xo.size&&ni(n)}let m=[];for(let _ of document.querySelectorAll(t)){if(Zn.has(_)||_.closest("[data-glass-skip]"))continue;let O=e(_);O&&m.push([_,O])}if(m.length&&!p())for(let[_,O]of m)cr(_,O);l()},r=()=>Math.max(0,(window.calmaVidro||0)-performance.now()),i=0,l=()=>{clearTimeout(i),i=window.setTimeout(()=>{if(r())return l();for(let p of Zn.keys())p.dispatchEvent(new Event("glass-measure"));ur()},350+r())},d=!1,g=0,c=p=>p.nodeName==="CANVAS"||p.nodeName==="STYLE"||p instanceof Element&&p.hasAttribute("data-glass-highlight"),h=()=>{if(d)return;d=!0;let p=()=>requestAnimationFrame(()=>{if(r())return void setTimeout(p,r());d=!1,s()});p()};new MutationObserver(p=>{p.every(m=>[...m.addedNodes,...m.removedNodes].every(c))||h()}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("animationend",h,{capture:!0}),r()?h():s();for(let p of[1200,3e3,6e3])setTimeout(ur,p);addEventListener("scroll",l,{passive:!0,capture:!0}),matchMedia("(prefers-reduced-motion: reduce)").matches||setInterval(()=>{if(!document.hidden)for(let p of Zn.keys()){let m=ga.get(p)?.backdrop;if(!m||ga.get(p)?.parado||!("glassReady"in p.dataset)||!p.closest(m)||p.closest("#topo"))continue;let _=p.getBoundingClientRect();_.width&&_.bottom>0&&_.top<innerHeight&&(p.dataset.glassRapido="",p.dispatchEvent(new Event("glass-measure")))}},120)}var ri=t=>t.hasAttribute("data-glass-sw-pronto"),si={wake:0,split:0,pull:.03,crest:4,trough:1.5};function Wl(t){if(Co()!=="ready"||!ma())return 0;let e=t.getBoundingClientRect(),n=t.parentElement||t;return setTimeout(()=>{Object.assign(Rt,si),t.isConnected&&lr({x:e.left+e.width/2,y:10+e.height/2},{skip:a=>a===n||ri(a),haze:0,z:905})},40),220}function Xl(t,e,n,a){return Object.assign(Rt,si),Co()!=="ready"||!ma()||!lr({x:t,y:e},{skip:ri,haze:0,...a?{keep:a}:{}})?!1:(n&&setTimeout(()=>{n(),Qs()},Rt.in),!0)}var $l=t=>{for(let e of[...t.children])e.tagName==="STYLE"&&e.remove()};function ql(t,e={}){if(Co()!=="ready"||!Ln())return null;let n,a=ba(t),s=()=>(n=Ns({opening:"morph",surface:"liquid",raiz:e.raiz,tinta:e.tinta}),oo(Hs,{popup:n}));return t.setAttribute("data-glass-host",""),In(oo(s,{}),a),$l(t),{abrir(r){let i=ba(r);return r.dataset.glassPopup=r.dataset.glassSkip=r.dataset.open="",In(oo(Gs,{popup:n}),i),l=>{let d=!1,g=()=>{d||(d=!0,In(null,i),l())};delete r.dataset.open,r.dataset.endingStyle="";let c=r.querySelector("[data-glass-hold]")?.getAnimations()??[];Promise.all(c.map(h=>h.finished)).then(g,g),setTimeout(g,1500)}},solta(){In(null,a)}}}window.LiquidGlass={iniciar:Ul,ligar:cr,desligar:dr,reavivar:ur,chegar:Wl,onda:Xl,menu:ql,estado:Co};})();
