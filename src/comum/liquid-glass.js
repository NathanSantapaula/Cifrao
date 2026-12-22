(()=>{var we,Ur,ds,Tn,Qo,Fo,zr,Bo,Wr,tr,er,fs,bo=Symbol.for("pv"),Do={},Oo=[],hs=/^m(i|n|o|s|text|space)$/,nr=Array.isArray,or=Oo.slice,Nn=Object.assign;function On(t){t&&t.parentNode&&t.remove()}function vo(t,e,n){var s,a,r,i={},l=arguments.length;for(r in e)r=="key"?s=e[r]:r=="ref"&&typeof t!="function"?a=e[r]:i[r]=e[r];return l>2&&(i.children=l>3?or.call(arguments,2):n),go(t,i,s,a,null)}function go(t,e,n,s,a){var r={type:t,props:e,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:bo,__v:a||++Ur,__i:-1,__u:0};return!a&&we.vnode&&we.vnode(r),r}function It(t){return t.children}function Rn(t,e){this.props=t,this.context=e,this.__g=0}function Gn(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&Gn(t.__,t.__i+1)}function Ir(t){(8&t.__g||(t.__g|=8,Tn.push(t),Fo++))&&Qo==we.debounceRendering||((Qo=we.debounceRendering)||queueMicrotask)(Xr)}function Xr(){try{for(var t,e,n,s,a,r,i,l=1;Tn.length;)if(we.__k&&we.__k(),Tn.length>l&&Tn.sort(zr),t=Tn.shift(),l=Tn.length,t&&8&t.__g&&(a=t.__P)&&(s=(e=t.__v).__e,r=[],i=[],(n=Nn({constructor:bo},e)).__v=e.__v+1,we.vnode&&we.vnode(n),ar(a,n,e,t.__n,a.namespaceURI,32&e.__u?[s]:null,r,s||Gn(e),32&e.__u,i),n.__v=e.__v,n.__.__k[n.__i]=n,Yr(r,n,i),e.__=e.__e=null,n.__e!=s))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(f){return f&&(n.__e=f.__e)})}finally{(Fo=Tn.length)&&(Qo||queueMicrotask)(Xr)}}function $r(t,e,n,s,a,r,i,l,f,m,u){var g,y,h,T,I,H,A,C=s.__k||Oo;for(nr(e)||(e=[e]),f=ms(n,e,C,f,H=e.length),g=0;g<H;g++)(h=n.__k[g])!=null&&(y=~h.__i&&C[h.__i]||Do,h.__i=g,A=ar(t,h,y,a,r,i,l,f,m,u),T=h.__e,(y.ref!=h.ref||8&y.__u)&&(y.ref&&sr(y.ref,null,h,y),h.ref&&u.push(h.ref,h.__c||T,h)),I=I||T,!(4&h.__u)||h.__v&&f&&f==y.__e&&typeof h.type=="function"?typeof h.type=="function"&&A!==void 0?f=A:T&&(f=T.nextSibling):f=Vr(h,f,t,!y.__v),y.__&&(y.__=y.__e=null),h.__u&=-21);return n.__e=I,f}function ms(t,e,n,s,a){var r,i,l,f,m,u,g,y,h,T=n.length,I=T,H=0,A=0,C=t.__k=Array(a);for(r=0;r<a;r++)(i=e[r])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=C[r]=go(null,i):nr(i)?i=C[r]=go(It,{children:i}):i.constructor===bo&&i.__b?i=C[r]=go(i.type,i.props,i.key,i.ref,i.__v):C[r]=i,f=r+H,i.__=t,i.__b=t.__b+1,l=null,~(m=i.__i=ps(i,n,f,I))&&(I--,(l=n[m])&&(l.__u|=2)),l&&l.__v?(i.__u|=16,m==f-1?H--:m==f+1?H++:m!=f&&(m>f?H--:H++,A=1)):(~m||(a>T?H--:a<T&&H++),typeof i.type!="function"&&(i.__u|=4))):C[r]=null;if(A){for(u=[],g=[],r=0;r<a;r++)if((i=C[r])&&16&i.__u){for(H=0,y=u.length;H<y;)u[h=H+y>>1]<i.__i?H=h+1:y=h;u[H]=i.__i,g[r]=H+1}for(H=u.length;r--;)g[r]&&(g[r]==H?H--:C[r].__u|=4)}if(I)for(r=0;r<T;r++)!(l=n[r])||2&l.__u||(l.__e==s&&(s=Gn(l)),ir(l,l));return s}function Vr(t,e,n,s){var a,r,i,l,f;if(typeof t.type=="function"){if(t.props.__P)return e;if(a=t.__k)for(r=0;r<a.length;r++)(i=a[r])&&(i.__=t,e=Vr(i,e,n,!1));return e}for(e&&!e.parentNode&&(e=Gn(t))&&!e.parentNode&&(e=null),l=t.__e,f=e;f&&f.nodeType==8;)f=f.nextSibling;for(l!=f&&(!s&&n.moveBefore&&l.parentNode?n.moveBefore(l,e):n.insertBefore(l,e||null)),e=l;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function rr(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(nr(t)?t.some(function(n){rr(n,e)}):e.push(t)),e}function ps(t,e,n,s){var a,r=t.key,i=t.type,l=e[n],f=l&&!(2&l.__u);if(l===null&&r==null||f&&r==l.key&&i==l.type)return n;if(s>(f?1:0)){for(a=n-1;a>=0;a--)if((l=e[a])&&!(2&l.__u)&&r==l.key&&i==l.type)return a;for(a=n+1;a<e.length;a++)if((l=e[a])&&!(2&l.__u)&&r==l.key&&i==l.type)return a}return-1}function Hr(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function Ao(t,e,n,s,a){var r,i;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(e in s)n&&e in n||Hr(t.style,e);if(n)for(e in n)s&&n[e]===s[e]||Hr(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof s=="function"||(i=er[e]||(er[e]=gs(e)),(t.__a||(t.__a={}))[e]=tr,r=e!=(e=e.replace(Wr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,i,r):t.removeEventListener(e,i,r));else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function gs(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[Bo]==null)e[Bo]=tr++;else if(e[Bo]<this.__a[t])return;return n(we.event?we.event(e):e)}}}function ar(t,e,n,s,a,r,i,l,f,m){var u,g,y,h,T,I,H,A,C,S,E,ee,X,oe,ne,ie,le,p,v=e.type;if(e.constructor!==bo)return null;128&n.__u&&(f=32&n.__u,u=n.__c.__z)&&(e.__u|=f,g=r=[],u.nodeType==8?l=Po(u,r):r.push(u),l=r[0]||l),(u=we.__b)&&u(e);e:if(typeof v=="function"){y=i.length;try{if(A=e.props,C=(u=v.prototype)&&u.render,S=(u=v.contextType)&&s[u.__c],E=u?S?S.props.value:u.__:s,(h=n.__c)?(e.__c=h,2&h.__g&&(h.__g|=1)):(C?e.__c=h=new v(A,E):(e.__c=h=new Rn(A,E),h.constructor=v,h.render=vs),S&&S.sub(h),h.state||(h.state={}),h.__n=s,h.__g|=8,h.__h=[],h.__k=[]),C&&(h.__s||(h.__s=h.state),v.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=Nn({},h.__s)),Nn(h.__s,v.getDerivedStateFromProps(A,h.__s)))),T=h.props,I=h.state,h.__v=e,n.__c){if(A!==T&&C&&!v.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(A,E),e.__v==n.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(A,h.__s,E)===!1){e.__v!=n.__v&&(h.props=A,h.state=h.__s,h.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(x){x&&(x.__=e)}),Oo.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&i.push(h),l=Gn(n);break e}h.componentWillUpdate&&h.componentWillUpdate(A,h.__s,E),C&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(T,I,H)})}else C&&!v.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),C&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=E,h.props=A,h.__P=t,h.__g&=-5,ee=we.__r,X=C?1:25;do h.__g&=-9,ee&&ee(e),u=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--X);C&&(Oo.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(s=Nn({},s,h.getChildContext())),C&&n.__c&&h.getSnapshotBeforeUpdate&&(H=h.getSnapshotBeforeUpdate(T,I)),oe=u&&u.type===It&&u.key==null?u.props.children:u,A.__P&&(u=l,a=(t=A.__P).namespaceURI,f=r=null,n.props&&n.props.__P!=t&&(n.__k.some(function(x){x&&ir(x,x)}),n.__k=null),l=n.__k&&Gn(n,0)),l=$r(t,oe,e,n,s,a,r,i,l,f,m),A.__P&&(e.__e=null,l=u),e.__u&=-161,g&&g.some(On),h.__h.length&&i.push(h),1&h.__g&&(h.__g&=-4)}catch(x){if(i.length=y,e.__v=null,f||r)if(x&&x.then){if(e.__u|=128|f,r){for(~(le=r.indexOf(l||void 0))||(le=r.length);(p=r[le-1])&&p.nodeType==8;)le--;for(;le<r.length;le++)if(p=r[le])if(r[le]=null,ne){if(p==ie)break}else{if(p.nodeType!=8)break;p.data.startsWith("$s")&&(ie=Po(ne=p))}}if(!ne){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;ne=l}(u=Po(ne=e.__c.__z||(e.__c.__z=ne)))?(e.__e=ne,l=u):e.__e=l,l=l&&l.nextSibling}else r&&r.some(On);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(U){U&&(U.__=e)}),x&&x.then||qr(e),(u=n.__c)&&u.__v!=e&&((e.__c=u).__v=e),we.__e(x,e,n)}}else l=e.__e=bs(n.__e,e,n,s,a,r,i,f,m,t);return(u=we.diffed)&&u(e),l}function Po(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function qr(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(qr))}function Yr(t,e,n){for(var s=0;s<n.length;)sr(n[s++],n[s++],n[s++]);we.__c&&we.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(r){r.call(a)})}catch(r){we.__e(r,a.__v)}})}function bs(t,e,n,s,a,r,i,l,f,m){var u,g,y,h,T,I,H,A,C=n.props||Do,S=e.props,E=e.type;if(E=="svg"?a="http://www.w3.org/2000/svg":E=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((T=r[u])&&(E?T.localName==E:T.nodeType==3)){t=T,r[u]=null;break}}if(!t){if(A=m.ownerDocument||document,!E)return A.createTextNode(S);t=A.createElementNS(a,E,S.is?S:m),l&&(we.__m&&we.__m(e,r),l=!1),r=null}if(E){if(m=E=="template"&&t.content||t,r=E=="textarea"&&S.defaultValue!=null?null:r&&or.call(m.childNodes),!l&&r)for(C={},u=0;u<t.attributes.length;u++)C[(T=t.attributes[u]).name]=T.value;for(u in C)T=C[u],u=="dangerouslySetInnerHTML"?y=T:u=="children"||u in S||u=="value"&&"defaultValue"in S||u=="checked"&&"defaultChecked"in S||Ao(t,u,null,T,a);for(u in S)T=S[u],u=="children"?h=T:u=="dangerouslySetInnerHTML"?g=T:u=="value"?I=T:u=="checked"?H=T:l&&typeof T!="function"||C[u]===T||Ao(t,u,T,C[u],a);g?(l||y&&(g.__html==y.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),e.__k=[]):(y&&(t.textContent=""),(E=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&hs.test(E))&&(a="http://www.w3.org/1999/xhtml"),$r(m,h,e,n,s,a,r,i,r?r[0]:n.__k&&Gn(n,0),l,f),r&&r.some(On)),l&&E!="textarea"||(u="value",E=="progress"&&I==null?t.removeAttribute(u):I==null||I===t[u]&&(E!="progress"||I)||Ao(t,u,I,C[u],a),u="checked",H!=null&&H!=t[u]&&Ao(t,u,H,C[u],a))}else C===S||l&&t.data==S||(t.data=S);return t}function sr(t,e,n,s){try{typeof t=="function"?e?e.__x=t(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(a){we.__e(a,n)}}function ir(t,e,n){var s,a,r,i;if(we.unmount&&we.unmount(t),!(s=t.ref)||s.current&&s.current!=t.__e||sr(s,null,e,t),s=t.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(l){we.__e(l,e)}s.__P=s.__n=null}if(s=t.__k)for(i=0;i<s.length;i++)s[i]&&ir(s[i],e,typeof t.type!="function"||n&&!t.props.__P);n||((s=t.__c)&&(s=s.__z)&&(a=Po(s,r=[]))&&(s==t.__e&&r.some(On),On(a),On(s)),On(t.__e)),t.__e=t.__c=t.__=null}function vs(t,e,n){return this.constructor(t,n)}function Zn(t,e){var n,s,a,r;we.__&&we.__(t,e),e.nodeType==9&&(e=e.documentElement),s=(n=t&&32&t.__u)?null:e.__k,e.__k=go(It,{children:[t]}),a=[],r=[],ar(e,e.__k,s||Do,Do,e.namespaceURI,s?null:e.firstChild?or.call(e.childNodes):null,a,s?s.__e:e.firstChild,n,r),Yr(a,e.__k,r),e.__k.props.children=null}we={__e:function(t,e,n,s){for(var a,r,i;e=e.__;)if((a=e.__c)&&(e=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((i=(r=a.constructor)&&r.getDerivedStateFromError)&&a.setState(r.getDerivedStateFromError(t)),a.componentDidCatch&&(a.componentDidCatch(t,s||{}),i=1),i&&8&a.__g)return void(a.__g|=2)}catch(l){t=l}}throw Fo=0,t}},Ur=0,ds=function(t){return t!=null&&t.constructor===bo},Rn.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=Nn({},this.state)),typeof t=="function"&&(t=t(Nn({},n),this.props)),t&&(Nn(n,t),this.__v&&(e&&this.__k.push(e),Ir(this)))},Rn.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),Ir(this))},Rn.prototype.render=It,Tn=[],Fo=0,zr=function(t,e){return t.__v.__b-e.__v.__b},Bo=Symbol(),Wr=/(PointerCapture)$|Capture$/i,tr=0,er={},fs=0;var na,In,jr,xs=Object.is,lr=0,oa=[],No=[],gt=we,Kr=gt.__r,Jr=gt.diffed,Zr=gt.__c,Qr=gt.unmount;function ra(t){var e=na++;gt.__h&&gt.__h(In,e,lr||t),lr=0;var n=In.__H||(In.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function gn(t,e){var n=ra(3);!gt.__s&&ia(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,In.__H.__h.push(n))}function Lt(t){return lr=5,aa(function(){return{current:t}},[])}function aa(t,e){var n=ra(7);return ia(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function sa(t){for(var e,n=[],s=function(){try{xo(e)}catch(a){t?gt.__e(a,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw a},n.push(e))}};e=No.shift();)s();No=n}function ws(){var t;do for(sa(1);t=oa.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(xo),e.__h.some(ur),e.__h=[]}catch(n){e.__h=[],gt.__e(n,t.__v)}}while(No.length)}gt.__k=sa,gt.__r=function(t){Kr&&Kr(t);var e=t.__c,n=e.__H;n&&(In==e?e.__h=[]:(n.__h.some(xo),n.__h.some(ur)),n.__h=[],n.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),In=e,na=0},gt.diffed=function(t){Jr&&Jr(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&ta(oa.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),In=null},gt.__c=function(t,e){e.some(function(n){try{n.__h.some(xo),n.__h=n.__h.filter(function(s){return!s.__||ur(s)})}catch(s){n.__h=[function(){throw s}]}}),Zr&&Zr(t,e)},gt.unmount=function(t){Qr&&Qr(t);var e,n,s=t.__c;s&&s.__H&&(s.__H.__.some(function(a){try{if(a.__P&&a.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}a.__P=n,ta(No.push(a))}else xo(a)}catch(r){e=r}}),s.__H=void 0,e&&gt.__e(e,s.__v))};var ea=typeof requestAnimationFrame=="function";function ys(t){var e=function(){clearTimeout(n),ea&&cancelAnimationFrame(s),setTimeout(t)},n=setTimeout(e,35),s=ea&&requestAnimationFrame(e)}function ta(t){t!=1&&jr==gt.requestAnimationFrame||((jr=gt.requestAnimationFrame)||ys)(ws)}function xo(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function ur(t){t.__c=t.__()}function ia(t,e){return!t||t.length!=e.length||e.some(function(n,s){return!xs(n,t[s])})}var la=Object.assign;var Ts=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var Rs=Symbol.for("react.element"),ks=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Cs=/[A-Z0-9]/g,Ls=typeof document<"u";var As=function(t){return/fil|che|rad/.test(t)};Rn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(Rn.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var ua=we.event;we.event=function(t){return ua&&(t=ua(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Bs={configurable:!0,get:function(){return this.class}},ca=we.vnode;we.vnode=function(t){if(typeof t.type=="string")(function(s){var a=s.props,r=s.type,i={},l=r.indexOf("-")==-1;for(var f in a){var m=a[f];if(!(f=="value"&&"defaultValue"in a&&m==null||Ls&&f=="children"&&r=="noscript"||f=="class"||f=="className")){if(f=="style"&&m&&m.constructor==Object){var u=void 0;for(var g in m)typeof m[g]!="number"||Ts.test(g)||(u||(u=m=la({},m)),m[g]+="px")}else if(f=="defaultValue"&&"value"in a&&a.value==null)f="value";else if(f=="download"&&m===!0)m="";else if(f=="translate"&&m==="no")m=!1;else if(f[0]=="o"&&f[1]=="n"){var y=f.toLowerCase();y=="ondoubleclick"?f="ondblclick":y!="onchange"||r!="input"&&r!="textarea"||As(a.type)?y=="onfocus"?f="onfocusin":y=="onblur"&&(f="onfocusout"):y=f="oninput",y=="oninput"&&i[f=y]&&(f="oninputCapture")}else l&&f!="children"&&ks.test(f)?f=f.replace(Cs,"-$&").toLowerCase():m===null&&(m=void 0);i[f]=m}}r=="select"&&(function(h,T){var I=T.defaultValue!=null?T.defaultValue:T.multiple&&Array.isArray(T.value)?T.value:null;I!=null&&(T.value=rr(h.children).forEach(function(H){H.props.selected=T.multiple?I.indexOf(H.props.value)!=-1:I==H.props.value}))})(a,i),a.class&&!a.className?(i.class=a.class,Object.defineProperty(i,"className",Bs)):a.className&&(i.class=i.className=a.className),s.props=i})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=la({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=Rs,ca&&ca(t)};var Ps=["TopLeft","TopRight","BottomRight","BottomLeft"];function da(t,e,n){let s=t.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,n/2);let a=t.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===t.borderTopRightRadius&&a===t.borderBottomRightRadius&&a===t.borderBottomLeftRadius?Math.min(parseFloat(a)||0,e/2,n/2):Ps.map(r=>{let[i="0",l=i]=t[`border${r}Radius`].split(" ");return{x:Math.max(0,Hn(i,e)),y:Math.max(0,Hn(l,n))}})}var wa=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),Fs=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(n=>({x:Math.max(0,n.x-e),y:Math.max(0,n.y-e)})),yo=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function bn(t,e){let n=[],s=0,a=0;for(let r=0;r<t.length;r++){let i=t[r];i==="("?s++:i===")"?s--:i===e&&s===0&&(n.push(t.slice(a,r)),a=r+1)}return n.push(t.slice(a)),n.map(r=>r.trim()).filter(Boolean)}var Hn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Qn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?Hn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function hr(t,e,n){let[s,a,r,i]=bn(t," ");return i?[s==="right"?e-Qn(a,e):Qn(a,e),r==="bottom"?n-Qn(i,n):Qn(i,n)]:((s==="top"||s==="bottom"||a==="left"||a==="right")&&([s,a]=[a,s]),[Qn(s,e),Qn(a,n)])}var fa=new WeakMap;function to(t,e=""){let n=fa.get(t);if(n&&n.key===e)return n.ok;let s=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let r=a.getContext("2d",{willReadFrequently:!0});r&&(r.drawImage(t,0,0,1,1),r.getImageData(0,0,1,1),s=!0)}catch{}return fa.set(t,{key:e,ok:s}),s}var cr=new WeakMap;function mr(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=cr.get(t);if(!n){let s=n=new Set;cr.set(t,s),t.addEventListener("load",()=>{cr.delete(t),s.forEach(a=>a())},{once:!0})}return n.add(e),!1}var Ds=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Go=new Map;function ya(t){let e=Go.get(t);return e||(Go.size>200&&Go.clear(),e=new Image,Ds(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Go.set(t,e)),e}function ha(t,e,n,s,a,r,i){let l=i.objectFit,f=a.w,m=a.h;if(l!=="fill"){let h=Math.min(a.w/n,a.h/s),T=l==="cover"?Math.max(a.w/n,a.h/s):l==="none"?1:l==="scale-down"?Math.min(1,h):h;f=n*T,m=s*T}let[u,g]=hr(i.objectPosition,a.w-f,a.h-m),y=wa(r)||f>a.w+.5||m>a.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,r),t.clip()),t.drawImage(e,a.x+u,a.y+g,f,m),y&&t.restore()}var ma=new WeakMap,pa=!1;function Os(t,e,n,s,a,r){if(pa)return;let i=`${n}|${r}|${Math.round(s.w)}x${Math.round(s.h)}`,l=ma.get(e);if(!l||l.key!==i){let f=e.cloneNode(!0),m=[e,...e.querySelectorAll("*")],u=[f,...f.querySelectorAll("*")];m.forEach((y,h)=>{let T=getComputedStyle(y),I=u[h];I.removeAttribute("class"),I.style.fill=T.fill,I.style.stroke=T.stroke,I.style.animation="none"}),f.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.setAttribute("width",String(s.w)),f.setAttribute("height",String(s.h)),f.style.color=n;let g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`,l={key:i,image:g},ma.set(e,l)}mr(l.image,a)&&(to(l.image)?t.drawImage(l.image,s.x,s.y,s.w,s.h):pa=!0)}function ga(t,e){let n=[];for(let s of t){let a=bn(s," "),r=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)r.unshift(a.pop());if(!a.length)continue;let i=a.join(" ").replace(/currentcolor/gi,e);r.length||n.push({color:i,at:null,px:!1});for(let l of r)n.push({color:i,at:parseFloat(l),px:l.endsWith("px")})}return n.length>1?n:null}function _a(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!s)return null;let a=!!s[1],r=bn(s[3],","),i=r[0]??"",l=i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),f=l===""&&i!=="";if(s[2]==="linear"){let T=Math.PI,I="",H=f;if(/^to\s/.test(l)){let C=/top/.test(l)?"t":/bottom/.test(l)?"b":"",S=/left/.test(l)?"l":/right/.test(l)?"r":"";C&&S?I=C+S:T={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[C||S]??Math.PI,H=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(l)){let C=parseFloat(l);T=l.endsWith("turn")?C*Math.PI*2:l.endsWith("grad")?C*Math.PI/200:l.endsWith("rad")?C:C*Math.PI/180,H=!0}let A=ga(H?r.slice(1):r,e);return A&&{kind:"linear",repeating:a,stops:A,angle:T,corner:I}}let m=f||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(l),[u="",g="center"]=m?l.split(/\s*\bat\s+/):[],y=u.match(/-?[\d.]+(px|%)/g)??[],h=ga(m?r.slice(1):r,e);return h&&{kind:"radial",repeating:a,stops:h,circle:/circle/.test(u)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:y,at:g}}var Io=new Map;function Ns(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,s=Io.get(n);return s||(Io.size>300&&Io.clear(),s=bn(e,",").map(a=>_a(a,t.color)),Io.set(n,s)),s}function ba(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function va(t,e,n,s=1){let a=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let u=1;u<a.length;u++){if(a[u]===null){let g=u;for(;a[g]===null;)g++;let y=a[u-1],h=Math.max(a[g],y);for(let T=u;T<g;T++)a[T]=y+(h-y)*(T-u+1)/(g-u+1)}a[u]=Math.max(a[u],a[u-1])}let r=[];t.forEach((u,g)=>{let y=a[g],h=t[g-1],T=t[g+1],I=!yo(u.color),H=I&&!!h&&yo(h.color),A=I&&!!T&&yo(T.color);H&&r.push([y,ba(h.color)]),A&&r.push([y,ba(T.color)]),!H&&!A&&r.push([y,u.color])});let i=r[0][0],l=r[r.length-1][0],f=l-i;if(n&&f>1e-4){let u=Math.floor(-i/f),g=Math.ceil((s-i)/f)-u;if(g>200)return null;let y=r;r=[];for(let h=u;h<u+g;h++)for(let[T,I]of y)r.push([T+h*f,I]);i+=u*f,l=i+g*f}let m=Math.max(l-i,.02/Math.max(e,1e-6));return{from:i,to:i+m,stops:r.map(([u,g])=>[Math.min(1,Math.max(0,(u-i)/m)),g])}}function Ma(t,e,n,s){if(e.kind==="linear"){let T=e.angle;if(e.corner){let X=Math.atan2(s,n);T={tr:X,br:Math.PI-X,bl:Math.PI+X,tl:-X}[e.corner]??X}let I=Math.sin(T),H=Math.cos(T),A=Math.abs(n*I)+Math.abs(s*H),C=va(e.stops,A,e.repeating);if(!C)return;let S=X=>n/2+I*A*(X-.5),E=X=>s/2-H*A*(X-.5),ee=t.createLinearGradient(S(C.from),E(C.from),S(C.to),E(C.to));for(let[X,oe]of C.stops)ee.addColorStop(X,oe);t.fillStyle=ee,t.fillRect(0,0,n,s);return}let[a,r]=hr(e.at,n,s),i=[Math.abs(a),Math.abs(n-a)],l=[Math.abs(r),Math.abs(s-r)],f=e.extent.startsWith("closest")?Math.min:Math.max,m=f(...i),u=f(...l);if(e.size.length?(m=Hn(e.size[0],n),u=e.size[1]?Hn(e.size[1],s):m):e.circle?m=u=e.extent.endsWith("corner")?Math.hypot(m,u):f(m,u):e.extent.endsWith("corner")&&(m*=Math.SQRT2,u*=Math.SQRT2),m<.01||u<.01)return;let g=va(e.stops,m,e.repeating,Math.hypot(Math.max(...i)/m,Math.max(...l)/u));if(!g)return;let y=Math.max(0,m*g.from),h=t.createRadialGradient(0,0,y,0,0,Math.max(m*g.to,y+.001));for(let[T,I]of g.stops)h.addColorStop(T,I);t.save(),t.translate(a,r),t.scale(1,u/m),t.fillStyle=h,t.fillRect(-a,-r*m/u,n,s*m/u),t.restore()}function Gs(t,e,n,s,a){let r=Ns(e),i=bn(e.backgroundSize,","),l=bn(e.backgroundPosition,","),f=bn(e.backgroundRepeat,",");for(let m=r.length-1;m>=0;m--){let u=r[m];if(!u)continue;let g=null,y=n.w,h=n.h;if(u.kind==="url"){if(g=ya(u.src),!mr(g,a)||!to(g))continue;y=g.naturalWidth,h=g.naturalHeight}let T=i[m%i.length]??"auto";if(T==="cover"||T==="contain"){let v=(T==="cover"?Math.max:Math.min)(n.w/y,n.h/h);y*=v,h*=v}else{let[v="auto",x="auto"]=bn(T," "),U=y/h;v!=="auto"&&(y=Hn(v,n.w)),x!=="auto"&&(h=Hn(x,n.h)),g&&v!=="auto"&&x==="auto"&&(h=y/U),g&&v==="auto"&&x!=="auto"&&(y=h*U)}if(!(y>=.5&&h>=.5))continue;let[I,H]=hr(l[m%l.length]??"0% 0%",n.w-y,n.h-h),A=f[m%f.length]??"repeat",[C,S=C]=A.split(" "),E=A!=="repeat-y"&&C!=="no-repeat",ee=A!=="repeat-x"&&S!=="no-repeat",X=n.x+I,oe=n.y+H,ne=E?Math.floor((s.x-X)/y):0,ie=E?Math.floor((s.x+s.w-X-.01)/y):0,le=ee?Math.floor((s.y-oe)/h):0,p=ee?Math.floor((s.y+s.h-oe-.01)/h):0;if(!((ie-ne+1)*(p-le+1)>400))try{for(let v=le;v<=p;v++)for(let x=ne;x<=ie;x++)t.save(),t.translate(X+x*y,oe+v*h),g?t.drawImage(g,0,0,y,h):Ma(t,u,y,h),t.restore()}catch{t.restore()}}}function Is(t,e,n,s,a,r,i,l){let f=e.textContent??"",m=f.replace(/\s+/g," ").trim();if(!m)return;l.selectNodeContents(e);let u=[...l.getClientRects()].filter(S=>S.width>.5);if(!u.some(i))return;let g=n.textTransform;g==="uppercase"?m=m.toLocaleUpperCase(r):g==="lowercase"?m=m.toLocaleLowerCase(r):g==="capitalize"&&(m=m.replace(/(^|\s)(\S)/g,(S,E,ee)=>E+ee.toUpperCase()));let y=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let h=t.measureText("Hg\u0130\u015F"),T=h.fontBoundingBoxAscent,I=h.fontBoundingBoxDescent,H=t.measureText(" ").width,A=m.split(" "),C=0;u.forEach((S,E)=>{let ee="";if(E===u.length-1)ee=A.slice(C).join(" ");else for(;C<A.length;){let ne=ee?`${ee} ${A[C]}`:A[C];if(ee&&t.measureText(ne).width>S.width+1)break;ee=ne,C++}if(!ee||!i(S))return;let X=E===0&&!y&&/^\s/.test(f)&&S.width-t.measureText(ee).width>H*.5?H:0,oe=S.top-a+(S.height-(T+I))/2+T;t.fillText(ee,S.left-s+X,oe)})}var an;function Hs(t,e,n,s){let a=t.getTransform(),r=a.a,i=a.d,l=Math.max(0,Math.floor(e.x*r+a.e)),f=Math.max(0,Math.floor(e.y*i+a.f)),m=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r+a.e))-l,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*i+a.f))-f;if(m<1||u<1)return;let g=Math.ceil(s*r*3);an??(an=document.createElement("canvas")),an.width=m+2*g,an.height=u+2*g;let y=an.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,l,f,m,u,g,g,m,u),y.drawImage(an,g,g,1,u,0,g,g,u),y.drawImage(an,g+m-1,g,1,u,g+m,g,g,u),y.drawImage(an,0,g,m+2*g,1,0,0,m+2*g,g),y.drawImage(an,0,g+u-1,m+2*g,1,0,g+u,m+2*g,g),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(l,f,m,u),t.filter=`blur(${s*r}px)`,t.drawImage(an,l-g,f-g),t.restore())}function Us(t,e){let n=t.maskImage||t.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||bn(n,",").length!==1)return null;let s=t.maskSize||"auto",a=t.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(a))return null;let i=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?e.w:e.h,l=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(m,u,g,y)=>`${i*Number(u)/100+(g==="-"?-1:1)*Number(y)}px`);if(l.includes("calc("))return null;let f=_a(l,t.color);return f&&f.kind!=="url"?f:null}var dr=[],wo=0;function zs(t,e,n,s){let a=t.getTransform(),r=Math.max(0,Math.floor(e.x*a.a+a.e)),i=Math.max(0,Math.floor(e.y*a.d+a.f)),l=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a.a+a.e))-r,f=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*a.d+a.f))-i;if(l<1||f<1)return;let m=dr[wo]??(dr[wo]=[document.createElement("canvas"),document.createElement("canvas")]),u=m.map(h=>(h.width=l,h.height=f,h.getContext("2d"))),[g,y]=u;if(!g||!y)return void s();g.drawImage(t.canvas,r,i,l,f,0,0,l,f),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),wo++;try{s()}finally{wo--,t.restore()}y.drawImage(t.canvas,r,i,l,f,0,0,l,f);try{for(let[h,T]of[[g,"destination-out"],[y,"destination-in"]])h.globalCompositeOperation=T,h.setTransform(a.a,0,0,a.d,a.e-r+e.x*a.a,a.f-i+e.y*a.d),Ma(h,n,e.w,e.h),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(r,i,l,f),t.drawImage(m[0],r,i),t.globalCompositeOperation="lighter",t.drawImage(m[1],r,i),t.restore()}function Ws(t,e){let n=t.position!=="static",s=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Xs(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let I=new Path2D;return I.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),I}let s=/^inset\((.*)\)$/s.exec(t);if(!s)return null;let[a,r=""]=s[1].split(/\s+round\s+/),i=(I,H)=>I.endsWith("%")?parseFloat(I)/100*H:parseFloat(I)||0,l=a.trim().split(/\s+/),f=i(l[0],e.h),m=i(l[1]??l[0],e.w),u=i(l[2]??l[0],e.h),g=i(l[3]??l[1]??l[0],e.w),y=Math.max(0,e.w-g-m),h=Math.max(0,e.h-f-u),T=new Path2D;return T.roundRect(e.x+g,e.y+f,y,h,Math.min(r?i(r.trim().split(/\s+/)[0],Math.min(y,h)):0,y/2,h/2)),T}var $s=["Top","Right","Bottom","Left"],eo=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],xa=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,fr;function Vs(t){if(fr?.of===t)return fr.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return fr={of:t,is:e},e}function _o(t,e,n){let{origin:s,region:a,pinnedIn:r,skip:i,onStale:l,cacheKey:f=document.documentElement.className,found:m}=n,u=s.left,g=s.top,y=[],h=S=>!a||S.right>a.left&&S.left<a.right&&S.bottom>a.top&&S.top<a.bottom,T=Vs(document.documentElement.lang),I=document.createRange(),H=(S,E,ee=!1,X=getComputedStyle(S),oe)=>{if(i?.(S))return;let ne=X.display;if(ne==="none"||X.visibility==="hidden")return;let ie=E*Number(X.opacity);if(ie<.01)return;let le=ee||S===e?"":X.position;if(le==="sticky"&&(m?.pinned.push(S),m&&(m.touched=!0)),le==="fixed"){y.push({element:S,opacity:E}),m?.pinned.push(S);return}let p=()=>{let O=/flex|grid/.test(ne),z=[];if(X.contentVisibility==="hidden")return;let F=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let N of S.childNodes){if(F!==void 0&&N!==F)continue;if(!(N instanceof Element)){z.push({node:N,childStyle:null,layer:1,z:0});continue}let P=getComputedStyle(N),W,he=P.position;if(he!=="fixed"&&he!=="sticky"&&P.display!=="contents"&&(W=N.getBoundingClientRect(),xa(W)||!h(W)))continue;let[be,Pe]=Ws(P,O);z.push({node:N,childStyle:P,layer:be,z:Pe,rect:W})}z.sort((N,P)=>N.layer-P.layer||N.z-P.z);for(let{node:N,childStyle:P,rect:W}of z)P?H(N,ie,!1,P,W):N.nodeType===Node.TEXT_NODE&&(t.globalAlpha=ie,Is(t,N,X,u,g,T,h,I))};if(ne==="contents"){p();return}let v=oe??S.getBoundingClientRect();if(xa(v)||!h(v))return;if(m){if(ee)m.touched=!0;else if(!m.loose){let O=S.style;m.loose=X.animationName!=="none"||X.backgroundImage!=="none"&&X.backgroundAttachment.includes("fixed")||!!O&&!!(O.transform||O.translate||O.rotate||O.scale)}}let x={x:v.left-u,y:v.top-g,w:v.width,h:v.height},U=Xs(X.clipPath,x);U&&(t.save(),t.clip(U));try{let O=Us(X,x);O?zs(t,x,O,()=>C(S,X,v,x,ie,p,ne==="inline")):C(S,X,v,x,ie,p,ne==="inline")}finally{U&&t.restore()}},A=(S,E,ee)=>{let X=S.backgroundClip!=="text",oe=X?S.backgroundColor:"";if(X&&yo(oe)&&(t.beginPath(),t.roundRect(E.x,E.y,E.w,E.h,ee()),t.fillStyle=oe,t.fill()),X&&S.backgroundImage!=="none"){let ne={...E};a&&(ne.x=Math.max(E.x,a.left-u),ne.y=Math.max(E.y,a.top-g),ne.w=Math.min(E.x+E.w,a.right-u)-ne.x,ne.h=Math.min(E.y+E.h,a.bottom-g)-ne.y);let ie=S.backgroundAttachment.includes("fixed")?{x:-u,y:-g,w:innerWidth,h:innerHeight}:E;t.save(),t.beginPath(),t.roundRect(E.x,E.y,E.w,E.h,ee()),t.clip(),Gs(t,S,ie,ne,l),t.restore()}if(S.borderWidth!=="0px"){let ne=$s.map(z=>({width:parseFloat(S[`border${z}Width`])||0,line:S[`border${z}Style`],color:S[`border${z}Color`]})),[ie,le,p,v]=ne.map(z=>z.width),x=ne.every(z=>z.width===ie&&z.line===ne[0].line&&z.color===ne[0].color),U=[[E.x,E.y],[E.x+E.w,E.y],[E.x+E.w,E.y+E.h],[E.x,E.y+E.h]],O=[[E.x+v,E.y+ie],[E.x+E.w-le,E.y+ie],[E.x+E.w-le,E.y+E.h-p],[E.x+v,E.y+E.h-p]];ne.forEach(({width:z,line:F,color:N},P)=>{if(!(!(z>0)||F==="none"||!yo(N)||x&&P>0)){if(t.save(),t.beginPath(),x)t.roundRect(E.x+z/2,E.y+z/2,E.w-z,E.h-z,Fs(ee(),z/2));else{let[W,he,be,Pe]=[U[P],U[(P+1)%4],O[(P+1)%4],O[P]];wa(ee())&&(t.roundRect(E.x,E.y,E.w,E.h,ee()),t.clip(),t.beginPath());for(let[Qe,ge]of[eo(W,Pe),eo(he,be),eo(be,he),eo(Pe,W)])t.lineTo(Qe,ge);t.clip(),t.beginPath();let Ae=[(W[0]+Pe[0])/2,(W[1]+Pe[1])/2],Ve=[(he[0]+be[0])/2,(he[1]+be[1])/2];t.moveTo(...eo(Ae,Ve)),t.lineTo(...eo(Ve,Ae))}t.lineWidth=z,t.strokeStyle=N,t.setLineDash(F==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},C=(S,E,ee,X,oe,ne,ie)=>{let le,p=()=>le??(le=da(E,ee.width,ee.height)),v=/blur\(([\d.]+)px\)/.exec(E.backdropFilter);v&&Hs(t,X,p(),Number(v[1])),t.globalAlpha=oe;let x=ie?S.getClientRects():void 0;if(x&&x.length>1){let O=(E.boxDecorationBreak||E.getPropertyValue("-webkit-box-decoration-break"))==="clone",z=E.direction==="rtl",F=0;for(let P of x)F+=P.width;let N=0;for(let P of x){let W={x:P.left-u,y:P.top-g,w:P.width,h:P.height};t.save(),t.beginPath(),t.rect(W.x,W.y,W.w,W.h),t.clip(),O||(W.x-=z?F-N-P.width:N,W.w=F),N+=P.width;let he;A(E,W,()=>he??(he=da(E,W.w,W.h))),t.restore()}}else A(E,X,p);if(S instanceof SVGSVGElement){Os(t,S,E.color,X,l,f);return}if(S instanceof HTMLCanvasElement){S.width&&S.height&&to(S)&&t.drawImage(S,X.x,X.y,X.w,X.h);return}if(S instanceof HTMLImageElement){let O=S.currentSrc||S.src;if(!O)return;let z=S.complete&&S.naturalWidth&&to(S,O)?S:ya(O);mr(z,l)&&to(z,O)&&ha(t,z,z.naturalWidth,z.naturalHeight,X,p(),E);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&to(S,S.currentSrc)&&ha(t,S,S.videoWidth,S.videoHeight,X,p(),E);return}let U=S!==e&&E.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;U&&(t.save(),t.beginPath(),t.roundRect(X.x,X.y,X.w,X.h,p()),t.clip()),ne(),U&&t.restore()};H(e,1);for(let S=0;S<y.length;S++){if(r){let E=y[S].element.getBoundingClientRect();if(!(E.right>r.left&&E.left<r.right&&E.bottom>r.top&&E.top<r.bottom))continue}H(y[S].element,y[S].opacity,!0)}t.globalAlpha=1}function Ho(t,e,n,s,a){_o(t,e,{...a,origin:n,region:{left:n.left-s,top:n.top-s,right:n.left+n.width+s,bottom:n.top+n.height+s}})}function Ze(t,e,{omega:n,zeta:s},a){let r=t.x-e;if(s>.9995){let f=t.v+n*r,m=Math.exp(-n*a);t.x=e+(r+f*a)*m,t.v=(t.v-n*f*a)*m}else{let f=n*Math.sqrt(1-s*s),m=(t.v+s*n*r)/f,u=Math.exp(-s*n*a),g=Math.cos(f*a),y=Math.sin(f*a),h=(r*g+m*y)*u;t.x=e+h,t.v=u*f*(m*g-r*y)-s*n*h}let i=Math.max(1,Math.abs(e)),l=Math.abs(t.x-e)<5e-4*i&&Math.abs(t.v)<.005*i;return l&&(t.x=e,t.v=0),!l}var Mo={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Me={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},pr={...Mo,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},qs={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Sa={...Mo,stack:3.5,hold:.5},Qi={...pr,stack:Sa.stack,hold:Sa.hold},Te={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},wt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},De={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Xt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function gr(t){return Xt.on?Math.min(Math.max(Xt.reach*t,Xt.reachMin),Math.max(Xt.reachMin,Xt.reachMax)):0}var Qt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},So=new WeakSet;var Ra=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ea(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var Re=(t,e,n)=>t+(e-t)*n,Z=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Zt=(t,e,n)=>{let s=Z((n-t)/(e-t));return s*s*(3-2*s)},Un=(t,e,n)=>[Re(t[0],e[0],n),Re(t[1],e[1],n),Re(t[2],e[2],n)],ka=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Ys=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function no(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(Ys(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var oo=120,Ta=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],js=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ks=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Js=`#version 300 es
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
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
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
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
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
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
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

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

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
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Zs(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let n=(o,c)=>{let b=e.createShader(o);return b?(e.shaderSource(b,c),e.compileShader(b),b):null},s=n(e.VERTEX_SHADER,js),a=n(e.FRAGMENT_SHADER,Js),r=e.createProgram();if(!s||!a||!r)return null;if(e.attachShader(r,s),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){for(let o of[s,a])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let i=e.getAttribLocation(r,"a");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let l=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},f=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},m=o=>{let c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),f(o),o&&e.generateMipmap(e.TEXTURE_2D),c},u=l(),g=(o,c,b,w)=>o.tex&&o.w===c&&o.h===b?(e.bindTexture(e.TEXTURE_2D,o.tex),!1):(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),f(w),e.texStorage2D(e.TEXTURE_2D,w?Math.floor(Math.log2(Math.max(c,b)))+1:1,e.RGBA8,c,b),o.w=c,o.h=b,!0),y=(o,c,b,w)=>{let R=c.width,M=c.height;if(g(o,R,M,b)&&(w=null),w&&u.ctx){let d=Math.min(R,Math.max(u.canvas.width,w.w)),k=Math.min(M,Math.max(u.canvas.height,w.h));(u.canvas.width!==d||u.canvas.height!==k)&&(u.canvas.width=d,u.canvas.height=k),w={x:Math.min(w.x,R-d),y:Math.min(w.y,M-k),w:d,h:k};let $=u.ctx;$.globalCompositeOperation="copy",$.imageSmoothingEnabled=!1,$.drawImage(c,w.x,w.y,w.w,w.h,0,0,w.w,w.h),e.texSubImage2D(e.TEXTURE_2D,0,w.x,M-w.y-w.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else w=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,c);return b&&e.generateMipmap(e.TEXTURE_2D),w??null},h=l(),T=l();if(!h.ctx||!T.ctx)return null;let I=12,H=new Map,A=0,C=(o,c)=>{let b=l();return b.canvas.width=o,b.canvas.height=c,b},S=(o,c,b,w)=>{let R=`${o}x${c}|${b}x${w}`,M=H.get(R);if(!M){if(H.size>=I){let d="",k=1/0;for(let[J,ae]of H)ae.used<k&&([d,k]=[J,ae.used]);let $=H.get(d);for(let J of $?[$.back,$.front]:[])J&&(J.canvas.width=J.canvas.height=0);H.delete(d)}H.set(R,M={back:C(o,c),front:null,used:0})}return b&&!M.front&&(M.front=C(b,w)),M.used=++A,M},E={most:2},ee=(o,c)=>{let b=o.refraction;if(!b||o.blob?.material||Z(b.blurMix??1)<1)return 0;let w=Math.max(0,b.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*c;return w>0?Z(Math.floor(Math.log2(w*.8)-.5),0,E.most):0},X=new Map,oe=l();if(!oe.ctx)return null;let ne=[],ie=new Map,le=.5,p=new Set,v=.25,x=2,U=document.createElement("canvas"),O=U.getContext("2d",{willReadFrequently:!0}),z=o=>{if(!O)return null;let c=Math.max(1,Math.round(o.width*v)),b=Math.max(1,Math.round(o.height*v));return(U.width<c||U.height<b)&&(U.width=Math.max(U.width,c),U.height=Math.max(U.height,b)),O.globalCompositeOperation="copy",O.imageSmoothingQuality="high",O.drawImage(o,0,0,o.width,o.height,0,0,c,b),O.getImageData(0,0,c,b).data},F=(o,c)=>{if(o.length!==c.length)return!0;for(let b=0;b<o.length;b++)if(Math.abs(o[b]-c[b])>x)return!0;return!1},N,P=()=>{if(N!==void 0)return N;N=null;let o=n(e.FRAGMENT_SHADER,Ks),c=e.createProgram(),b=e.createFramebuffer();return!o||!c||!b||(e.attachShader(c,s),e.attachShader(c,o),e.bindAttribLocation(c,i,"a"),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))?null:(e.useProgram(c),e.uniform1i(e.getUniformLocation(c,"uWas"),4),e.uniform1i(e.getUniformLocation(c,"uNext"),5),e.useProgram(r),N={program:c,at:e.getUniformLocation(c,"uMix"),fbo:b,sure:!1})},W=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},he=(o,c,b,w)=>{let R=P();if(!R)return W(o);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,o.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,o.next.tex),e.activeTexture(e.TEXTURE2),g(o.pic,o.w,o.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,R.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o.pic.tex,0),!R.sure&&(R.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),N=null,W(o);e.viewport(0,0,o.w,o.h),e.useProgram(R.program),e.uniform4f(R.at,o.dx,o.dy,c,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(r),e.viewport(0,0,b,w),e.generateMipmap(e.TEXTURE_2D)},be=400,Pe=2e3,Ae=!1,Ve=!1,Qe={back:m(!0),front:m(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Qe.front),e.activeTexture(e.TEXTURE0);let ge=120,me={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(r,"uBack"),0),e.uniform1i(e.getUniformLocation(r,"uFront"),1),e.uniform1i(e.getUniformLocation(r,"uAround"),2);let ke={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(r,"uFrostPic"),3);let et=e.getUniformLocation(r,"uFrostPass"),_t=0,ue={tex:null,fbo:null,w:0,h:0,broken:!1},Ht=(o,c)=>{if(ue.broken)return!1;if(ue.tex&&ue.w>=o&&ue.h>=c)return!0;let b=Math.max(ue.w,o),w=Math.max(ue.h,c);return ue.tex&&e.deleteTexture(ue.tex),ue.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ue.tex),f(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,b,w),ue.fbo??(ue.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ue.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ue.tex,0),ue.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ue.w=b,ue.h=w,!ue.broken},G=new Map,Vt=o=>(G.has(o)||G.set(o,e.getUniformLocation(r,o)),G.get(o)??null),Ue=[],rt=[],At=[],D=(o,c,b,w,R)=>{rt.push(o),At.push(b===void 0?1:w===void 0?2:R===void 0?3:4),Ue.push(c,b??0,w??0,R??0)},Le=new Map,xn=()=>{for(let o=0;o<rt.length;o++){let c=o*4,b=Ue[c],w=Ue[c+1],R=Ue[c+2],M=Ue[c+3],d=Le.get(rt[o]);if(d&&d[0]===b&&d[1]===w&&d[2]===R&&d[3]===M)continue;d?[d[0],d[1],d[2],d[3]]=[b,w,R,M]:Le.set(rt[o],d=[b,w,R,M]);let k=Vt(rt[o]);At[o]===1?e.uniform1f(k,b):At[o]===2?e.uniform2f(k,b,w):At[o]===3?e.uniform3f(k,b,w,R):e.uniform4f(k,b,w,R,M)}},sn=new WeakMap,qe=new Set,en=window.matchMedia("(prefers-reduced-motion: reduce)"),Bt=!1,tn=document.createElement("canvas");tn.width=tn.height=1;let Tt=tn.getContext("2d",{willReadFrequently:!0}),ln=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Pt=new Map,nn=o=>{if(!Tt)return[1,1,1,1];let c=ln.test(o)&&!/currentcolor/i.test(o),b=c?Pt.get(o):void 0;if(b)return[b[0],b[1],b[2],b[3]];let w=document.createElement("span");w.style.color=o,document.body.appendChild(w);let R=getComputedStyle(w).color;w.remove(),Tt.clearRect(0,0,1,1),Tt.fillStyle=R,Tt.fillRect(0,0,1,1);let[M,d,k,$]=Tt.getImageData(0,0,1,1).data;return c&&(Pt.size>400&&Pt.clear(),Pt.set(o,[M/255,d/255,k/255,$/255])),[M/255,d/255,k/255,$/255]},Ce={x:0,y:0,active:!1,moved:!1,mix:0},L={x:0,y:0,over:null,id:-1},q=new Map,j=!1,K=o=>o.canvas.parentElement,de=o=>!!o.blob&&Math.abs(L.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(L.y-(o.sy+o.blob.y))<=o.blob.hy,ze=(o,c)=>{if((Math.abs(L.x-c.sx)>c.hx||Math.abs(L.y-c.sy)>c.hy)&&!de(c))return!1;if(c.free)return!0;let b=K(o);return!!b&&L.over instanceof Node&&b.contains(L.over)&&!b.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Se=o=>{let c=K(o);for(let[b,w]of q){let R=K(b);if(b!==o&&!w.free&&b.visible&&c&&R&&R!==c&&c.contains(R)&&ze(b,w))return!1}return!0},lt=(o,c,b)=>{let w=q.get(o);if(!w)return!1;let R=w.press||w.key,M=Te.on&&R?Te.press:0;if(b){let d=w.glow.x!==M;return w.glow.x=M,w.glow.v=0,d}return Ze(w.glow,M,R?{omega:2*Math.PI/Math.max(Te.rise,.01),zeta:Z(1-Te.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Te.fade,.01),zeta:1},c)},ye=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",tt=new Map,Fe=(o,c=!1)=>{if(c)return{...Fe(o),...qs};if(o<=0)return Mo;if(o>=1)return pr;let b={...Mo};for(let w of Object.keys(b))b[w]=Re(Mo[w],pr[w],o);return b},Ft=(o,c,b,w,R,M=!1,d=!1)=>{let k=K(o);if(!k)return null;let $=tt.get(o);$||tt.set(o,$={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=k.getBoundingClientRect();$.glow.x<.08&&($.spread.x=$.spread.v=0),$.x=c===void 0?0:Z(c-(J.left+J.width/2),-J.width/2,J.width/2),$.y=b===void 0?0:Z(b-(J.top+J.height/2),-J.height/2,J.height/2),$.choice=!!w,$.halo=M,$.brief=d,$.height=(w??R??k).offsetHeight,$.small=w?0:1-Zt(2,2.4,(R??k).offsetWidth/Math.max($.height,1));let ae=Fe($.small,$.brief);return $.level=Math.min(Math.max($.glow.x,0)+(w?ae.select:1),ae.stack),$.hold=ae.hold,Oe(),$},un=(o,c,b)=>{let w=tt.get(o);if(!w)return!1;if(b){let J=w.glow.x!==0;return w.glow.x=w.glow.v=w.spread.x=w.spread.v=w.hold=0,J}let R=w.by!==-1||w.key||w.hold>0,M=w.hold>0;w.hold=Math.max(0,w.hold-c);let d=Fe(w.small,w.brief),k=Ze(w.glow,R?w.level:0,{omega:R?d.riseSpeed:d.fadeSpeed,zeta:1},c),$=Ze(w.spread,R||w.glow.x>.004?1:0,{omega:d.spreadSpeed,zeta:1},c);return M||k||$&&w.glow.x>.004},Dt=o=>{let c=tt.get(o);if(!c||c.glow.x<=.004)return;let b=Fe(c.small,c.brief),w=Math.max(.5,o.grow??1),R=Z(c.spread.x),M=c.choice?b.selectReach+b.selectSpread*R:b.reach+b.spread*R;return{x:c.x/w,y:c.y/w,r:c.height*M,amount:Math.max(0,c.glow.x)*b.amount,blob:1,halo:c.halo?{around:"body",amount:b.halo}:void 0}},at=new Map,Ut=o=>{let c=at.get(o);return c||at.set(o,c={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),c},Ye=(o,c)=>{let b=o.getBoundingClientRect();return{x:b.left+b.width/2-c.x.x,y:b.top+b.height/2-c.y.x}},Ot=(o,c)=>{c.by=null,o.held=!1},on=(o,c,b)=>{let w=at.get(o);if(!w&&o.grow===void 0)return!1;let R=K(o);if(!R)return!1;let M=w??Ut(o);M.by&&(o.pull!==!0||!De.on)&&Ot(o,M);let d=1,k=1,$=!1;if(b)M.x.x=M.x.v=M.y.x=M.y.v=M.driftX=M.driftY=0;else if(M.by||M.x.x!==0||M.y.x!==0||M.x.v!==0||M.y.v!==0||M.driftX!==0||M.driftY!==0){let _e=Math.max(R.offsetWidth,1),pe=Math.max(R.offsetHeight,1),Ee=Math.max(_e,pe),Ie=Ee<=De.smallUntil,re=0,fe=0,te=M.by;if(te){let Xe=Ye(R,M),zt=Ie?te.nowX-te.x-(Xe.x-te.cx):te.nowX-Z(te.nowX,Xe.x-_e/2,Xe.x+_e/2),jt=Ie?te.nowY-te.y-(Xe.y-te.cy):te.nowY-Z(te.nowY,Xe.y-pe/2,Xe.y+pe/2),Wt=Ie?De.smallReach+De.smallReachPerPx*Ee:Math.min(De.reachMax,De.reach+De.reachPerPx*Ee);re=Ea(zt,Wt,De.resistance),fe=Ea(jt,Wt,De.resistance),c>0&&(M.driftX+=((Xe.x-te.lastX)/c-M.driftX)*Math.min(1,c*De.driftIn),M.driftY+=((Xe.y-te.lastY)/c-M.driftY)*Math.min(1,c*De.driftIn)),te.lastX=Xe.x,te.lastY=Xe.y}else M.driftX=Math.abs(M.driftX)<1?0:M.driftX*Math.exp(-c*De.driftOut),M.driftY=Math.abs(M.driftY)<1?0:M.driftY*Math.exp(-c*De.driftOut);let Be=te?{omega:2*Math.PI/(De.follow+De.followPerPx*te.size),zeta:1}:{omega:2*Math.PI/De.release,zeta:1-De.releaseBounce},dt=Ze(M.x,re,Be,c),ft=Ze(M.y,fe,Be,c),ht=Ie?De.smallStretchMax:De.stretchMax,se=(Xe,zt,jt)=>Math.min(ht,De.stretch*Math.abs(Xe.x)/zt+De.stretchPerSpeed*Math.abs(Xe.v)+De.stretchPerDrift*Math.abs(jt)),Ke=se(M.x,_e,M.driftX),Yt=se(M.y,pe,M.driftY);d=(1+Ke)/Math.sqrt(1+Yt),k=(1+Yt)/Math.sqrt(1+Ke),$=!!te||dt||ft||M.driftX!==0||M.driftY!==0}let J=Math.abs(M.x.x)>.01||Math.abs(M.y.x)>.01,ae=`${M.x.x.toFixed(3)}px`,ce=`${M.y.x.toFixed(3)}px`,_=J?M.own?`calc(${M.own[0]} + ${ae}) calc(${M.own[1]??"0px"} + ${ce})`:`${ae} ${ce}`:"",Y=o.grow??1,Q=Math.abs(d-1)<1e-4&&Math.abs(k-1)<1e-4,V=Q?Y===1?"":Y.toFixed(4):`${(Y*d).toFixed(5)} ${(Y*k).toFixed(5)}`;(_!==M.moved||V!==M.scaled)&&($=!0),_!==M.moved&&(R.style.translate=M.moved=_),V!==M.scaled&&(R.style.scale=M.scaled=V);let xe=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return xe.x=J?M.x.x:0,xe.y=J?M.y.x:0,xe.sx=Q?1:d,xe.sy=Q?1:k,$},lo=o=>{let c=Ce.x-o.screenX,b=Ce.y-o.screenY,w=Math.hypot(c,b),R=o.cursorLight?Ce.mix:0;return{aim:R>0&&w>.5?Math.round(Math.atan2(b,c)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:R}},ko=(o,c)=>{let b=Te.on&&c.pointerLight!==!1?Z(o.glow.x):0;if(b<=0)return null;let w=.2126*c.surface[0]+.7152*c.surface[1]+.0722*c.surface[2],R=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(c.hx,c.hy),M=Z(Te.size*2*R,Te.sizeMin,Math.max(Te.sizeMin,Te.sizeMax));return[o.x,o.y,M,b*Z(Re(Te.strengthDark,Te.strength,Zt(.25,.6,w)))]},ve=4,Mt=Array.from({length:ve},(o,c)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(b=>`${b}[${c}]`)),ut=Array.from({length:ve},(o,c)=>`uNearPair[${c}]`),We=Mt[0].length*4+2,mt=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*Z((1-o.refraction.frost)/.4):0,St=o=>{let c=o.reflection?Z(o.reflection.height*Me.reach,Me.reachMin,Math.max(Me.reachMin,Me.reachMax)):0;return{deep:Math.max(.01,Me.depth)*Math.max(1,Math.min(o.hx,o.hy,c||1/0)),reach:mt(o)>0&&o.reflection?c:0,soft:Math.max(0,Me.soft)*c}},je=new Map,cn=new Set,rn=!1,Xn=(o,c)=>{let b=K(o);if(!b||!c||c.width<2||c.height<2)return null;let w=c.scale&&c.scale>0?c.scale:1,R=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)),M=c.refraction?(c.band??0)*c.unit:0;return{v:o,m:c,host:b,g:w,sx:c.screenX,sy:c.screenY,x:c.screenX+c.bodyX*w,y:c.screenY,hx:Math.max(c.hx,.5*c.unit)*w,hy:Math.max(c.hy,.5*c.unit)*w,r:R*w,fr:Math.min(Math.max(R,M),Math.max(0,Math.min(c.hx,c.hy)-.5))*w,rest:oo*c.unit*w,du:c.unit*w}},$n=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,bt=(o,c,b,w,R)=>{let M=1/o.du,d=c.m,k=d.refraction,$=d.border?Math.max(0,d.borderWidth??1):0,J=d.border??d.color;R.push((c.x-o.sx)*M,(c.y-o.sy)*M,c.hx*M,c.hy*M),R.push(c.r*M,c.fr*M,Math.max(b*M,.001),Math.max(d.bevel,2)*c.du*M),R.push(d.color[0],d.color[1],d.color[2],k?Z(k.frost):0),R.push(J[0],J[1],J[2],$>0?Z(d.borderAlpha??1):0),R.push((k?.refract??0)*c.du*M,k?1:0,$*c.g*M,lo(d).aim),R.push(d.shadow*d.strength,d.shadowSoftness*c.du*M,d.shadowOffset*c.du*M,c.du*M);let ae=St(d),ce=mt(o.m);R.push(ae.deep*c.g*M,ae.reach*c.g*M,ae.soft*c.g*M,ce>0?mt(d)/ce:0);let _=d.glow??Dt(c.v);_?R.push((c.sx+_.x*c.g-o.sx)*M,(c.sy+_.y*c.g-o.sy)*M,_.r*c.g*M,Math.max(0,_.amount)):R.push(0,0,1,0);let Y=q.get(c.v),Q=Y?ko(Y,d):null;Q?R.push((c.sx+Q[0]*c.g-o.sx)*M,(c.sy+Q[1]*c.g-o.sy)*M,Q[2]*c.g*M,Q[3]):R.push(0,0,1,0);let[V,xe]=[$n(o.host),$n(c.host)];R.push((V!==xe?xe>V:o.host.compareDocumentPosition(c.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,w)},Nt=o=>{let c=[],b=new Set;for(let d of qe){if(d.button!==!0||!d.visible)continue;b.add(d);let k=o.get(d);k===void 0&&o.set(d,k=d.lens(!1));let $=Xn(d,k);$&&c.push($)}cn=b;let w=new Set,R=new Set,M=new Set;for(let d of c){let k=[];for(let _ of c){if(_===d||d.host.contains(_.host)||_.host.contains(d.host))continue;let Y=gr(Math.min(d.rest,_.rest));if(Y<=0)continue;let Q=Math.max(Math.abs(_.x-d.x)-d.hx-_.hx,Math.abs(_.y-d.y)-d.hy-_.hy),V=Y*(1-Zt(.5,1,Q/Y));V>.05&&k.push({b:_,gap:Q,k:V,join:(1-Zt(Y/4,Y/2,Q))*Z(Xt.light)})}k.sort((_,Y)=>_.gap-Y.gap);let $=[],J=[];for(let{b:_,k:Y,join:Q}of k.slice(0,ve))bt(d,_,Y,Q,$),J.push(_.host);let ae=je.get(d.v);((ae?.length??0)!==$.length||$.some((_,Y)=>_!==ae[Y]))&&w.add(d.v),$.length?(je.set(d.v,$),M.add(d.v)):je.delete(d.v);let ce=d.v.near??[];(ce.length!==J.length||J.some(_=>!ce.includes(_)))&&(d.v.near=J.length?J:void 0,R.add(d.v))}for(let d of[...je.keys()])M.has(d)||(je.delete(d),w.add(d));return{changed:w,regrouped:R}},dn={grain:32,most:.85},Vn=(o,c,b,w,R,M)=>{let d=c.refraction;if(!d?.part||M||(d.blur??0)>0||(d.radial??0)>0||d.bezel&&d.bezel.depth>0||d.magnify<=-1||c.blob||c.droplet&&c.droplet.r>0||c.droplets?.length||o.button===!0&&Xt.on&&je.get(o)?.length)return null;let k=c.unit,$=d.magnify>=0?1:1/(1+d.magnify),J=Math.max(c.hx,k/2)+2,ae=Math.max(c.hy,k/2)+2,ce=Math.abs(d.refract)*(1+.35*Math.abs(d.dispersion))*k,_=Math.max(d.blurCenter,d.blurEdge)+Math.log2(Math.max(k*b/2.27,.001)),Y=2**(Math.ceil(Math.max(_,0))+2)+4,Q=(Ee,Ie,re)=>{let fe=Math.max(0,Math.floor(Z(Ee*b,0,re)-Y)),te=Math.min(re,Math.ceil(Z(Ie*b,0,re)+Y)),Be=Math.min(re,Math.ceil((te-fe)/dn.grain)*dn.grain);return[Math.max(0,Math.min(fe,re-Be)),Be]},[V,xe]=Q(c.cx+Math.min(0,$*(c.bodyX-J))-ce,c.cx+Math.max(0,$*(c.bodyX+J))+ce,w),[_e,pe]=Q(c.cy-$*ae-ce,c.cy+$*ae+ce,R);return xe*pe<dn.most*w*R?{x:V,y:_e,w:xe,h:pe}:null},qn=(o,c)=>!o||!!c&&o.x<=c.x&&o.y<=c.y&&o.x+o.w>=c.x+c.w&&o.y+o.h>=c.y+c.h,Ge={pad:3,most:.85},Rt=(o,c,b,w,R,M)=>{if(R||M||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let d=o.unit,k=Math.max(o.hx/d,.5),$=Math.max(o.hy/d,.5),J=k,ae=$,ce=$;if(o.shadow*o.strength>0){let Ee=o.shadowSoftness,Ie=o.shadowOffset;if(!(Ee>0)||!Number.isFinite(Ie))return null;J=k+1.5*Ee,ae=$+Math.max(0,Ee-Ie,1.5*Ee-1.6*Ie),ce=$+Math.max(0,Ee+Ie,1.5*Ee+1.6*Ie)}let _=d*c,Y=(o.cx+o.bodyX)/d,Q=o.cy/d,V=Math.max(0,Math.floor((Y-J)*_)-Ge.pad),xe=Math.min(b,Math.ceil((Y+J)*_)+Ge.pad),_e=Math.max(0,Math.floor((Q-ae)*_)-Ge.pad),pe=Math.min(w,Math.ceil((Q+ce)*_)+Ge.pad);return xe>V&&pe>_e&&(xe-V)*(pe-_e)<Ge.most*b*w?{x:V,y:_e,w:xe-V,h:pe-_e}:null},Cn=(o,c,b,w,R=!1,M=!1)=>{let d=w!==void 0?w:o.lens(c),k=sn.get(o);if(k||sn.set(o,k={sent:[],box:""}),!d||d.width<2||d.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),k.sent.length=0;return}let $=`${d.left}|${d.top}|${d.width}|${d.height}`;if($!==k.box){k.box=$;let B=o.canvas.style;B.left=`${d.left}px`,B.top=`${d.top}px`,B.width=`${d.width}px`,B.height=`${d.height}px`}let J=Math.min(window.devicePixelRatio||1,2),ae=Math.max(2,Math.round(d.width*J)),ce=Math.max(2,Math.round(d.height*J));(o.canvas.width!==ae||o.canvas.height!==ce)&&(o.canvas.width=ae,o.canvas.height=ce,k.sent.length=0);let _=d.unit,Y=d.refraction,Q=!0,V,xe,_e=!!Y&&Y.paint.length>1,pe=ee(d,J),Ee=Y?.part?Vn(o,d,J,ae,ce,pe):null;if(Y){V=X.get(o),V||X.set(o,V={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let B=performance.now(),xt=V.w===ae&&V.h===ce&&V.skip===pe,pt=qn(V.held,Ee);Ce.active&&Math.abs(Ce.x-d.screenX)<=d.width/2+me.reach&&Math.abs(Ce.y-d.screenY)<=d.height/2+me.reach&&(V.near=B);let Ct=M&&B-V.near>me.after;if(Q=!b&&xt&&pt&&(R||Ct||B-V.at<ge),!Q){let Kt=pe?Math.max(2,Math.ceil(ae/2**pe)):ae,Jt=pe?Math.max(2,Math.ceil(ce/2**pe)):ce,ot=S(Kt,Jt,_e?ae:0,_e?ce:0);ot.back.ctx.setTransform(1,0,0,1,0,0),ot.back.ctx.clearRect(0,0,Kt,Jt),pe?ot.back.ctx.setTransform(Kt/d.width,0,0,Jt/d.height,0,0):ot.back.ctx.setTransform(J,0,0,J,0,0),_e&&ot.front&&(ot.front.ctx.setTransform(1,0,0,1,0,0),ot.front.ctx.clearRect(0,0,ae,ce),ot.front.ctx.setTransform(J,0,0,J,0,0)),Q=Y.paint(ot.back.ctx,(ot.front??T).ctx)===!1&&xt&&pt,Q||(xe=ot,V.w=ae,V.h=ce,V.skip=pe,V.at=B)}}Ue.length=rt.length=At.length=0;let Ie=Y?Z((1-Y.frost)/.4):0,re=d.strength*Math.max(0,d.tune?.mirror??1)*Ie,fe=re>.001?d.reflection:void 0;if(c&&d.reflection&&!fe){let B=ie.get(o);B&&(B.due=!0)}let te,Be=!1,dt,ft=-1;if(fe){let B=ie.get(o);B||(Me.fade>0&&P(),ie.set(o,B={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),dt=B;let xt=B,pt=Z(fe.height*Me.reach,Me.reachMin,Math.max(Me.reachMin,Me.reachMax)),Ct=Math.max(2,Math.ceil((d.width+2*pt)*le)),Kt=Math.max(2,Math.ceil((d.height+2*pt)*le)),Jt=performance.now();if((c||fe.live&&b||B.w!==Ct||B.h!==Kt||B.reach!==pt)&&(B.due=!0),!(B.due&&B.w&&o.around==="moving"&&!fe.live)){if(B.due&&B.w&&Ae&&!fe.live&&Jt-B.at<Pe)B.busy=!0;else if(B.due&&B.w&&Jt-B.at<be)B.timer||(B.timer=window.setTimeout(()=>{xt.timer=0,ie.get(o)===xt&&(o.repaint=!0,Oe())},be-(Jt-B.at)));else if(B.due){B.due=!1,(oe.canvas.width!==Ct||oe.canvas.height!==Kt)&&(oe.canvas.width=Ct,oe.canvas.height=Kt);let ot=oe.ctx;ot.setTransform(1,0,0,1,0,0),ot.clearRect(0,0,Ct,Kt),ot.setTransform(le,0,0,le,pt*le,pt*le),fe.paint(ot,pt),te=B,B.since&&Jt-B.since>=B.over&&W(B);let Nr=Math.max(0,fe.live?Math.min(Me.fade,be):Me.fade),Gr=B.pic.tex!==null&&B.w===Ct&&B.h===Kt&&B.reach===pt,Zo=Nr>0?z(oe.canvas):null;Gr&&Zo&&B.glance&&F(Zo,B.glance)&&P()?(Be=!0,B.since=Jt,B.over=Nr,B.even=!!fe.live,B.dx=(d.left-B.left)*le/Ct,B.dy=-(d.top-B.top)*le/Kt):Gr||(B.since=0),B.glance=Zo,B.w=Ct,B.h=Kt,B.at=Jt,B.left=d.left,B.top=d.top,B.reach=pt,ne.push(B),Q=!1}}if(B.since){Q=!1;let ot=(Jt-B.since)/B.over;ft=ot>=1?1:B.even?ot:.5-.5*Math.cos(Math.PI*ot),ot<1&&p.add(o)}D("uAroundBox",(B.left-d.left-B.reach)/_,(B.top-d.top-B.reach)/_,B.w/le/_,B.h/le/_),D("uAroundScale",le*_),D("uReach",pt/_)}else D("uAroundBox",0,0,1,1),D("uAroundScale",1),D("uReach",0);D("uTextured",Y?1:0),D("uRefract",Y?.refract??0),D("uMag",Y?.magnify??0),D("uDisp",Y?.dispersion??0),D("uBlurCenter",Y?.blurCenter??0),D("uBlurEdge",Y?.blurEdge??0),D("uBlurShift",Math.log2(Math.max(_*J/2.27,.001))),D("uFrost",Y?.frost??0),D("uBackSkip",pe),D("uFrostBlur",Math.max(0,Y?.blur??0)/_),D("uFrostMix",Z(Y?.blurMix??1));let ht=Math.max(0,Y?.radial??0);D("uRadial",ht*window.innerWidth/_,ht*window.innerHeight/_);let se=Y?.bezel&&Y.bezel.depth>0?Y.bezel:void 0;D("uBezel",se?se.depth/_:0,se?se.bend/_:0,se?Z(se.zoom??1,.25,8):1,se?Math.max(0,se.split??0):0),D("uBezelShine",se?Z(se.shine??0):0),D("uCssPx",1/_),D("uSize",ae,ce),D("uRoom",Math.max(0,d.room?.x??0)*J,Math.max(0,d.room?.top??0)*J),D("uUnit",_*J),D("uDevicePx",1/(_*J)),D("uCenter",d.cx/_,d.cy/_),D("uHalf",Math.max(d.hx/_,.5),Math.max(d.hy/_,.5));let Ke=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)/_);D("uRadius",Ke);let Yt=Y?se?se.depth/_:d.band??0:0;D("uBand",Yt);let Xe=B=>Math.min(Math.max(B,Yt),Math.max(0,(Math.min(d.hx,d.hy)-.5)/_));D("uFieldRadius",Xe(Ke));let[zt,jt,Wt,Pn]=d.corners?d.corners.map(B=>Math.max(0,Math.min(B,d.hx-.5,d.hy-.5)/_)):[Ke,Ke,Ke,Ke];D("uCorners",zt,jt,Wt,Pn),D("uFieldCorners",Xe(zt),Xe(jt),Xe(Wt),Xe(Pn)),D("uBodyX",d.bodyX/_),D("uDrop",(d.droplet?.x??0)/_,(d.droplet?.r??0)/_,(d.droplet?.k??0)/_);let hn=d.droplets,ho=hn?Math.min(Ta.length,hn.length):0;D("uDropCount",ho);for(let B=0;B<ho;B++)D(Ta[B],hn[B].x/_,hn[B].y/_,hn[B].r/_,hn[B].k/_);let nt=d.blob;D("uBlob",(nt?.x??0)/_,(nt?.y??0)/_,(nt?.hx??0)/_,(nt?.hy??0)/_),D("uBlobShape",(nt?.r??0)/_,(nt?.k??0)/_),D("uBlobNeck",(nt?.neck?.x??0)/_,(nt?.neck?.w??0)/_),D("uBlobFade",nt?.fade?.amount??0,nt?.fade?.reach??.5);let Gt=nt?.material;D("uBlobMat",Z(Gt?.frost??0),Math.max(0,Gt?.blur??0)/_,Math.max(.05,Gt?.bendCurve??1.6),.35*Math.max(.05,Gt?.bendDepth??1)),D("uBlobLine",Math.max(0,Gt?.borderWidth??0)/_,Z(Gt?.borderAlpha??0),Gt?1:0,Z(Gt?.borderShade??1));let st=Gt?.color??d.color;D("uBlobLook",st[0],st[1],st[2],Math.max(0,Gt?.saturation??d.tune?.saturation??1)),D("uBevel",Math.max(d.bevel,2));let He=d.tune??{};D("uRim",.55*d.strength*(He.rim??1)),D("uCaustic",.08*d.strength*(He.caustic??1)),D("uInner",.1*d.strength*(He.inner??1)),D("uTopRefl",.3*d.strength*(He.reflection??1)),D("uTopBase",.02*d.strength*(He.reflection??1)),D("uRimWidth",Math.max(.05,He.rimWidth??1)),D("uFresnel",.02*(He.fresnel??1));let Fn=d.reflection?Z(d.reflection.height*Me.reach,Me.reachMin,Math.max(Me.reachMin,Me.reachMax)):0,Jn=Math.max(.01,Me.depth)*Math.max(1,Math.min(d.hx,d.hy,Fn||1/0))/_;D("uMirror",Z(Me.line)*re,Me.band*re,Jn,Z(Me.dim)),D("uSoft",Math.max(0,Me.soft)*Fn/_);let mo=Math.max(Me.near+Me.mid+Me.far,.001);D("uSeen",Me.near/mo,Me.mid/mo,Me.far/mo,Math.max(0,Me.gain)),D("uBounce",Math.max(0,Me.bounce),Z(Me.tint)*Ie),D("uFall",Math.max(.05,Me.fall)),D("uUnder",Math.max(0,Me.under),Math.max(Me.under+.001,Me.underFull)),D("uBendCurve",Math.max(.05,He.bendCurve??1.6)),D("uEdgeBand",.35*Math.max(.05,He.bendDepth??1)),D("uSaturation",Math.max(0,He.saturation??1)),D("uFrostEdge",Math.max(.05,He.frostEdge??1)),D("uShadow",d.shadow*d.strength),D("uShadowSoft",d.shadowSoftness),D("uShadowOffset",d.shadowOffset),D("uShadowFlush",d.shadowFlush?1:0),D("uSurface",...d.surface),D("uColor",...d.color),D("uEdgeClear",d.edgeClear),D("uBorder",...d.border??d.color);let Mn=d.outline&&d.outline.alpha>0?Math.max(0,d.outline.width):0;D("uBorderWidth",d.border?(Math.max(0,d.borderWidth??1)+Mn)/_:0),D("uOutline",...d.outline?.color??d.color,Mn?Z(d.outline.alpha):0),D("uOutlineWidth",Mn/_),D("uBorderAlpha",Z(d.borderAlpha??1));let{aim:Sn,mix:mn}=lo(d);D("uLightDir",Math.cos(Sn),Math.sin(Sn)),D("uLightMix",mn);let it=d.glow??Dt(o);D("uGlow",(it?.x??0)/_,(it?.y??0)/_,(it?.r??0)/_,Math.max(0,it?.amount??0)),D("uGlowHalo",it?.halo?it.halo.around==="blob"&&nt?2:1:0,Z(it?.halo?.amount??0)),D("uGlowBlob",Z(it?.blob??1));let $e=q.get(o),Dn=d.lightOf&&d.lightOf!==o?q.get(d.lightOf):void 0;if(Dn)$e={...Dn,x:Dn.x+Dn.sx-Dn.bodyX-d.screenX,y:Dn.y+Dn.sy-d.screenY};else if(Te.on&&d.pointerLight!==!1){if(!$e){let xt=K(o);$e={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!xt&&getComputedStyle(xt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},q.set(o,$e)}$e.sx=d.screenX+d.bodyX,$e.sy=d.screenY,$e.hx=d.hx,$e.hy=d.hy,$e.bodyX=d.bodyX,$e.blob=nt?{x:nt.x,y:nt.y,hx:nt.hx,hy:nt.hy}:null;let B=$e.press||L.id!==-1&&ze(o,$e)&&Se(o);B!==$e.press&&(j=!0,B&&($e.x=L.x-d.screenX,$e.y=L.y-d.screenY,$e.onBlob=de($e)&&(Math.abs(L.x-$e.sx)>$e.hx||Math.abs(L.y-$e.sy)>$e.hy))),$e.press=B}let po=$e?ko($e,d):null;po?D("uLight",po[0]/_,po[1]/_,po[2]/_,po[3]):D("uLight",0,0,1,0);let En=o.button===!0&&Xt.on?je.get(o):void 0,Lo=En?Math.min(ve,En.length/We):0;D("uNearCount",Lo),Lo&&D("uNearFade",Math.max(.01,Xt.lightFade));for(let B=0;B<Lo;B++){let xt=Mt[B];for(let pt=0;pt<xt.length;pt++){let Ct=B*We+pt*4;D(xt[pt],En[Ct],En[Ct+1],En[Ct+2],En[Ct+3])}D(ut[B],En[B*We+We-2],En[B*We+We-1])}if(Q&&k.sent.length===Ue.length&&Ue.every((B,xt)=>B===k.sent[xt]))return;k.sent=Ue.slice(),(t.width<ae||t.height<ce)&&(t.width=Math.max(t.width,ae),t.height=Math.max(t.height,ce)),e.viewport(0,0,ae,ce),e.activeTexture(e.TEXTURE0),V&&xe?V.held=y(V.back,xe.back.canvas,!0,Ee):e.bindTexture(e.TEXTURE_2D,V?.back.tex??Qe.back),e.activeTexture(e.TEXTURE1),V&&xe?.front&&_e?y(V.front,xe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,_e&&V?.front.tex||Qe.front),te&&Be?([te.pic,te.was]=[te.was,te.pic],e.activeTexture(e.TEXTURE5),y(te.next,oe.canvas,!0)):te&&(e.activeTexture(te.since?e.TEXTURE5:e.TEXTURE2),y(te.since?te.next:te.pic,oe.canvas,!0)),dt?.since&&(ft>=1?W(dt):he(dt,ft,ae,ce)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,dt?.pic.tex||Qe.back),xn();let Fr=Y&&!nt?.material?Math.max(0,Y.blur??0)*Math.min(1,Math.max(.05,He.frostEdge??1))*J:0,pn=Fr>=ke.sigma&&4*d.hx*d.hy*J*J>=ke.area?Math.min(ke.most,Math.floor(Fr/ke.texel)):0,Dr=pn>=2?Math.ceil(ae/pn)+1:0,Or=pn>=2?Math.ceil(ce/pn)+1:0;if(pn>=2&&Ht(Dr,Or)){let B=1/(pn*ue.w),xt=1/(pn*ue.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Qe.front),e.bindFramebuffer(e.FRAMEBUFFER,ue.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Dr,Or),e.uniform4f(et,1,pn,B,xt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,ae,ce),e.bindTexture(e.TEXTURE_2D,ue.tex),e.uniform4f(et,2,pn,B,xt),_t=2}else _t&&(e.uniform4f(et,0,1,0,0),_t=0);let Et=Rt(d,J,ae,ce,Lo,!!it?.halo);Et&&(e.enable(e.SCISSOR_TEST),e.scissor(Et.x,ce-Et.y-Et.h,Et.w,Et.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,ae,ce),Et?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,Et.x,t.height-ce+Et.y,Et.w,Et.h,Et.x,Et.y,Et.w,Et.h)):o.ctx.drawImage(t,0,t.height-ce,ae,ce,0,0,ae,ce),o.drawn?.()},wn=new Set,kt=o=>{let c=!1;for(let b of[...wn])b(o)?c=!0:wn.delete(b);return c},Ln=!1,An=0,Co=o=>{let c=An?Math.min((o-An)/1e3,.03333333333333333):.016666666666666666;An=o,Ln=kt(c),Ln?requestAnimationFrame(Co):An=0},Yn=()=>{Ln||!wn.size||(Ln=!0,requestAnimationFrame(Co))},yn=0,fn=0,uo=o=>{if(yn=0,Bt)return;let c=fn?Math.min((o-fn)/1e3,1/30):1/60;fn=o;let b=en.matches,w=Ce.active&&!b?1:0,R=Ce.mix;Ce.mix+=(w-Ce.mix)*Math.min(1,c*6),Math.abs(Ce.mix-w)<.002&&(Ce.mix=w);let M=Ce.moved||Ce.mix!==R;Ce.moved=!1;let d=Ce.mix!==w;Ae=Ve||d,kt(c)&&(d=Ae=!0);let k=Xt.on;if(!k&&je.size){for(let _ of je.keys())_.near=void 0,_.dirty=!0;je.clear()}let $=[],J=!1,ae=!1,ce=rn;rn=!1;for(let _ of qe){let Y=_.step(c,b),Q=on(_,c,b),V=Y||Q,xe=lt(_,c,b),_e=un(_,c,b),pe=xe||_e;(V||pe)&&(d=Ae=!0);let Ee=k&&_.button===!0;Ee&&_.visible!==cn.has(_)&&(ce=!0);let Ie=p.delete(_);if(!_.visible)continue;let re=_.repaint===!0;if(_.around==="changed"){let fe=ie.get(_);fe&&J?ae=!0:(_.around=void 0,fe&&(J=Ie=fe.due=!0))}if(V||pe||_.dirty||re||M||Ie){let fe=!(V||pe||_.dirty||re||M),te=_.dirty;_.dirty=!1,_.repaint=!1;let Be=!(V||pe||te||re);Ee?$.push({v:_,refresh:te,repaint:V||te||re,kept:fe,lightOnly:Be}):Cn(_,te,V||te||re,void 0,fe,Be)}}if(k&&($.length||ce)){let _=new Map;for(let V of $)_.set(V.v,V.v.lens(V.refresh));let{changed:Y,regrouped:Q}=Nt(_);for(let V of $)Cn(V.v,V.refresh,V.repaint||Q.has(V.v),_.get(V.v),V.kept,V.lightOnly&&!Y.has(V.v)&&!Q.has(V.v));for(let V of Y)V.visible&&!$.some(xe=>xe.v===V)&&Cn(V,!1,Q.has(V),_.get(V))}if(j&&(d=!0),j=!1,d)for(let _ of ne)_.busy=!0;if(ne.length=0,Ve=d,d)Oe();else{yn||(fn=0);let _=!1;for(let[Y,Q]of ie)Q.busy&&(Q.busy=!1,Q.due=!0,Q.at=0,Y.repaint=!0,_=!0);_&&Oe()}(p.size||ae)&&Oe()},Oe=()=>{!yn&&!Bt&&(yn=requestAnimationFrame(uo))},Bn=()=>{for(let o of qe)o.dirty=!0;Oe()},Je=120,ct={at:0,timer:0,boxes:new Set,beside:new Set},qt=()=>{let o=Je-(performance.now()-ct.at);if(o>1){ct.timer=window.setTimeout(qt,o);return}ct.timer=0,ct.boxes.clear();let c=!1;for(let b of ct.beside)qe.has(b)&&(b.around="changed",c=!0);ct.beside.clear(),c&&Oe()};window.addEventListener("scroll",o=>{let c=o.target instanceof Element?o.target:null;if(!(!c||!ie.size)){if(!ct.boxes.has(c)){ct.boxes.add(c);let b;for(let[w,R]of ie){if(!w.visible||!R.w||ct.beside.has(w)||c.contains(w.canvas))continue;b??(b=c.getBoundingClientRect());let M=w.canvas.getBoundingClientRect();b.right>M.left-R.reach&&b.left<M.right+R.reach&&b.bottom>M.top-R.reach&&b.top<M.bottom+R.reach&&(ct.beside.add(w),w.around="moving")}}ct.at=o.timeStamp,ct.timer||(ct.timer=window.setTimeout(qt,Je))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Ce.x=o.clientX,Ce.y=o.clientY,Ce.active=!0,Ce.moved=!0,Oe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ce.active=!1,Ce.moved=!0,Oe()}),window.addEventListener("pointerdown",o=>{if(!De.on||o.button!==0||en.matches||!(o.target instanceof Node)||So.has(o))return;let c=null,b=null;for(let M of qe){let d=K(M);if(!(M.pull!==!0||!d||!d.contains(o.target)||d.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(at.get(M)?.by)return;(!b||b.contains(d))&&(c=M,b=d)}}if(!c||!b)return;let w=Ut(c);if(!w.moved){let M=getComputedStyle(b).translate;w.own=!M||M==="none"?null:M.split(" ")}let R=Ye(b,w);w.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:R.x,cy:R.y,lastX:R.x,lastY:R.y,size:Math.max(b.offsetWidth,b.offsetHeight)},w.driftX=w.driftY=0,c.held=!0,Oe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let c of at.values())c.by?.id===o.pointerId&&(c.by.nowX=o.clientX,c.by.nowY=o.clientY,Oe())},{passive:!0,capture:!0});let vt=o=>{for(let[c,b]of at)b.by?.id===o.pointerId&&(Ot(c,b),Oe())};window.addEventListener("pointerup",vt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",vt,{passive:!0,capture:!0});let co=()=>{Ce.moved=!0,Oe()};window.addEventListener("pointermove",o=>{!Te.on||o.pointerId!==L.id||(L.x=o.clientX,L.y=o.clientY,L.over=o.target,co())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Te.on||o.button!==0||So.has(o)||(L.x=o.clientX,L.y=o.clientY,L.over=o.target,L.id=o.pointerId,co())},{passive:!0,capture:!0});let jn=o=>{if(o.pointerId===L.id){L.id=-1;for(let c of q.values())c.press=!1;co()}};window.addEventListener("pointerup",jn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",jn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||So.has(o)||!(o.target instanceof Node))return;let c=o.target instanceof Element?o.target.closest(ye):null,b=c&&!c.matches('[data-disabled], [aria-disabled="true"]')?c:null,w=null,R=null;for(let d of qe){let k=K(d);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(d.button===!0?!(d.pressArea??k).contains(o.target):!b||d.choices===!1||!d.visible||!k.contains(b))||(!R||R.contains(k))&&(w=d,R=k)}let M=w&&Ft(w,o.clientX,o.clientY,w.button===!0?void 0:b??void 0);M&&(M.by=o.pointerId)},{passive:!0,capture:!0});let fo=o=>{for(let c of tt.values())c.by===o.pointerId&&(c.by=-1,Oe())};window.addEventListener("pointerup",fo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",fo,{passive:!0,capture:!0});let Kn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let c=o.type==="keydown";if(c&&o.repeat)return;if(!c){for(let k of tt.values())k.key=!1;return Oe()}let b=document.activeElement;if(!b)return;let w=b.closest(ye),R=w&&!w.matches('[data-disabled], [aria-disabled="true"]')?w:null,M=null,d=null;for(let k of qe){let $=K(k);if(!(!$||$.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!b.contains(k.canvas))continue;let J=Ft(k);J&&(J.key=!0)}else R&&k.choices!==!1&&k.visible&&$.contains(R)&&(!d||d.contains($))&&(M=k,d=$)}if(M&&R){let k=R.getBoundingClientRect(),$=Ft(M,k.left+k.width/2,k.top+k.height/2,R);$&&($.key=!0)}Oe()};window.addEventListener("keydown",Kn,!0),window.addEventListener("keyup",Kn,!0),window.addEventListener("focusout",()=>{for(let o of tt.values())o.key=!1;Oe()},!0);let _n=o=>{if(o.key!==" "&&o.key!=="Enter")return;let c=o.type==="keydown";if(c&&(!Te.on||o.repeat))return;let b=document.activeElement;for(let[w,R]of q){let M=c&&!R.free&&!!b&&b.contains(w.canvas);M&&!R.key&&!R.press&&(R.x=R.bodyX,R.y=0),R.key=M}Oe()};return window.addEventListener("keydown",_n,!0),window.addEventListener("keyup",_n,!0),window.addEventListener("focusout",()=>{for(let o of q.values())o.key=!1;Oe()},!0),new MutationObserver(Bn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Bn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Bn),window.addEventListener("resize",Bn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Bt=!0;for(let o of qe)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,c]of at){let b=K(o);o.held=!1,b&&c.moved&&(b.style.translate=""),b&&c.scaled&&(b.style.scale="")}at.clear(),Yn(),Uo=void 0}),{add:o=>{qe.add(o),rn=!0,Oe()},remove:o=>{qe.delete(o),q.delete(o),tt.delete(o),o.button===!0&&(rn=!0,Oe()),je.delete(o),cn.delete(o),o.near=void 0;let c=at.get(o);if(c){at.delete(o),o.held=!1;let R=K(o);R&&c.moved&&(R.style.translate=""),R&&c.scaled&&(R.style.scale="")}let b=ie.get(o);b&&(ie.delete(o),p.delete(o),clearTimeout(b.timer),e.deleteTexture(b.pic.tex),e.deleteTexture(b.was.tex),e.deleteTexture(b.next.tex));let w=X.get(o);w&&(X.delete(o),e.deleteTexture(w.back.tex),e.deleteTexture(w.front.tex))},wake:Oe,light:(o,c)=>{o.button===!0||c?.press?Ft(o,void 0,void 0,void 0,c?.on,c?.press===!0&&o.button!==!0,c?.brief):Ft(o,void 0,void 0,c?.on??K(o)??void 0,void 0,!1,c?.brief)},lit:o=>(tt.get(o)?.glow.x??0)>.004||(q.get(o)?.glow.x??0)>.004,drive:o=>(wn.add(o),Bt?Yn():Oe(),()=>{wn.delete(o)}),resolveColor:nn}}var Uo;function zn(){return typeof window>"u"?null:(Uo===void 0&&(Uo=Zs()),Uo)}var Qs=Symbol.for("pv"),ei=0;function vn(t,e,n,s,a,r){e||(e={});var i,l,f=e;if("ref"in f&&typeof t!="function")for(l in f={},e)l=="ref"?i=e[l]:f[l]=e[l];var m={type:t,props:f,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Qs,__v:--ei,__i:-1,__u:0};return(a||r)&&(m.__source=a,m.__self=r),we.vnode&&we.vnode(m),m}var Ca=1.08,ti=1.04,La=.08,ni=6,oi=.25,Aa=new WeakMap;var Ba=.16,Pa=.15,zo={x:24,y:20},Eo={amount:.5,in:30,out:5,even:4,back:12},Wo={after:120,apart:50},Fa=0,Da=0;function ri(t,e){let n=()=>{let s=Math.max(Fa,Da+Wo.after)-performance.now();if(s>0)return t(window.setTimeout(n,s));Fa=performance.now()+Wo.apart,t(0),e()};t(window.setTimeout(n,Wo.after))}var br=24,vr=128,xr=`
${Ra}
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
`;function ai(){return vn("style",{href:"liquid-glass",precedence:"default",children:xr})}function Oa({material:t="clear",droplet:e="none",tint:n=.6,blur:s=0,backdrop:a,live:r=!1,slack:i=0,except:l,trigger:f,disabled:m=!1,swell:u=!0,pulse:g,pulseHold:y,pull:h=!0,restHeight:T,optics:I}){let H=Lt(null),A=Lt(e);A.current=e;let C=Math.max(0,typeof i=="number"?i:i.x??0),S=Math.max(0,typeof i=="number"?i:i.y??0),E=typeof i=="object"&&!!i.fixedWidth,ee=Lt({tint:n,blur:s,optics:I,restHeight:T});ee.current={tint:n,blur:s,optics:I,restHeight:T};let X=Lt(null);gn(()=>X.current?.(),[e,n,s,I,T]);let oe=Lt(null),ne=Lt(y);ne.current=y;let ie=Lt(null),le=Lt(e);gn(()=>{let v=le.current;le.current=e,v!==e&&v!=="none"&&e!=="none"&&ie.current?.()},[e]);let p=Lt(g);return gn(()=>{Object.is(p.current,g)||(p.current=g,oe.current?.())},[g]),gn(()=>{let v=H.current,x=v?.parentElement,U=v?.getContext("2d"),O=m?null:zn();if(!v||!x||!U||!O)return;let z=t==="clear",F=0,N=0,P=!1,W=null,he=null,be=[1,1,1],Pe=[[1,1,1],[1,1,1]],Ae=null,Ve=1,Qe=null,ge=!1,me=1,ke=!1,et=!1,_t=!1,ue=!1,Ht=!1,G={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Vt={x:0,v:0},Ue={x:0,v:0},rt={x:0,v:0},At={x:1,v:0},D={x:0,v:0},Le=[],xn=[],sn=(ve,Mt,ut,We)=>{let mt=`${Mt.toFixed(1)}|${ut.toFixed(3)}|${We.toFixed(3)}`;if(xn[ve]===mt)return;xn[ve]=mt;let St=Le[ve].el.style;St.setProperty("--glass-drop-x",`${Mt.toFixed(1)}px`),St.setProperty("--glass-drop-size",ut.toFixed(3)),St.setProperty("--glass-drop-out",We.toFixed(3))},qe=0,en=0,Bt=0,tn=0,Tt=[],ln=0,Pt=0,nn=0,Ce=!1,L=()=>{Ce=!1,ue?(Ue.v+=zo.x,rt.v+=zo.y):nn=Ba},q=0,j=0,K="",de="",ze="",Se=ve=>{K!==ve&&(K=ve,ve?x.style.setProperty("--glass-bend",ve):x.style.removeProperty("--glass-bend"))},lt=()=>1+2*ni/Math.max(F,1),ye={canvas:v,ctx:U,dirty:!0,visible:!1,button:u,pull:h&&u,grow:1,step:(ve,Mt)=>{if(Mt){Vt.x=Ue.x=rt.x=Vt.v=Ue.v=rt.v=0,D.x=P&&A.current==="apart"?1:0,D.v=0;for(let Ge of Tt)Ge.x=D.x,Ge.v=0;return ln=D.x?0:1,j=ue?1:0,Pt=nn=q=0,Ce=!1,Se(""),At.x=1,ye.grow=1,me!==1&&(ye.dirty=!0),me=1,!1}let ut=Pt>0;Pt=Math.max(0,Pt-ve);let We=nn>0;nn=Math.max(0,nn-ve);let mt=ue||ut||We?1:0,St=_t||u&&ye.held===!0||ut,je=St?Math.min(Ca,lt()):mt?Math.min(ti,lt()):1,cn=Ze(Vt,St?1:0,wt.press,ve),rn=Ze(Ue,mt,wt.hoverX,ve),Xn=Ze(rt,mt,wt.hoverY,ve),$n=Ze(At,je,wt.press,ve),bt=A.current==="apart"&&ye.visible&&!_t,Nt=Le.length>0,dn=P?Ze(D,bt?1:0,Nt?bt?wt.budBody:wt.budIn:bt?wt.dropletOut:wt.dropletIn,ve):!1;tn=Nt&&bt?tn+ve:0;for(let Ge=0;Ge<Le.length;Ge++){let Rt=bt&&tn>=Qt.wait+(Ge?Qt.lead+(Ge-1)*Qt.stagger:0);(Ze(Tt[Ge]??(Tt[Ge]={x:0,v:0}),Rt?1:0,Rt?wt.budOut:wt.budIn,ve)||bt&&!Rt)&&(dn=!0)}ln=Z(ln+(bt?-1:1)*ve*12),Ce&&(bt||D.x<Pa)&&L(),q=Z(q+((ut?1:0)-q)*Math.min(1,ve*(ut?Eo.in:Eo.out))),!ut&&q<.004&&(q=0),j=Z(j+(mt-j)*Math.min(1,ve*(mt>j?Eo.even:Eo.back)));let Vn=q*Eo.amount*2*La;Se(q?`${(1+Vn*(Ue.x-j)*N/Math.max(F,1)).toFixed(4)} ${(1+Vn*(rt.x-j)).toFixed(4)}`:""),ye.grow=At.x;let qn=1-me>.004;return me=qn?me+(1-me)*Math.min(1,ve*14):1,cn||rn||Xn||$n||dn||ut||We||Ce||q>0||qn||z&&r&&ye.visible},lens:ve=>{if(ve){F=x.offsetWidth,N=x.offsetHeight;let _=getComputedStyle(x),Y=re=>re.endsWith("%")?Math.min(F,N)*parseFloat(re)/100:parseFloat(re)||0,Q=Y(_.borderTopLeftRadius);W=Q>=Math.min(F,N)/2-.5?null:Q;let V=[Q,Y(_.borderTopRightRadius),Y(_.borderBottomRightRadius),Y(_.borderBottomLeftRadius)];he=W!==null&&V.some(re=>Math.abs(re-Q)>.01)?V:null;let xe=P,_e=A.current==="none"?[]:[...x.children].filter(re=>re.hasAttribute("data-glass-drop"));P=_e.length>0;let pe=_e.length===1?_e[0].dataset.glassDrop:"",Ee=pe==="above"||pe==="beside";Le=_e.length>1||Ee?_e.map(re=>({x:re.offsetLeft+x.clientLeft+re.offsetWidth/2-F/2,y:re.offsetTop+x.clientTop+re.offsetHeight/2-N/2,r:re.offsetWidth/2,el:re})).sort((re,fe)=>re.x-fe.x).slice(0,4):[],xn.length=0,qe=Le.length>1?Math.max(0,F/2-(Le[0].x-Le[0].r-Math.max(0,Le[1].x-Le[1].r-Le[0].x-Le[0].r))):0,en=pe==="above"?Math.max(0,-N/2-(Le[0].y-Le[0].r)):0,Bt=pe!=="beside"?0:Le[0].x<0?-Math.max(0,-F/2-(Le[0].x-Le[0].r)):Math.max(0,Le[0].x+Le[0].r-F/2),P!==xe&&O.wake();let Ie=O.resolveColor(no(x.parentElement));if(be=[Ie[0],Ie[1],Ie[2]],z){let re=ee.current.optics,fe=.2126*be[0]+.7152*be[1]+.0722*be[2],te=re?.tintColor||getComputedStyle(x).getPropertyValue("--glass-tint").trim()||(fe>.5?"":re?.dark?.tintColor??""),Be=te?O.resolveColor(te):null,dt=Be?[Be[0],Be[1],Be[2]]:fe>.5?[1,1,1]:[0,0,0],ft=.2126*dt[0]+.7152*dt[1]+.0722*dt[2]>.5?"light":"dark";x.dataset.glassTone!==ft&&(x.dataset.glassTone=ft),ge=ft==="dark",Pe=[dt,dt];let ht=ge?{...re,...re?.dark}:re,se=ht?.borderColor&&(ht.borderAlpha??0)>0?O.resolveColor(ht.borderColor):null;Ae=se?[[se[0],se[1],se[2]],[se[0],se[1],se[2]]]:null,Ve=se?Z((ht?.borderAlpha??0)*se[3]):1;let Ke=(ht?.outlineAlpha??0)>0?O.resolveColor(ht?.outlineColor||"#000000"):null;Qe=Ke?{color:[Ke[0],Ke[1],Ke[2]],alpha:Z((ht?.outlineAlpha??0)*Ke[3])}:null,me=1,et=!0}else{let re="glassReady"in x.dataset,fe=x.style.transition;x.style.transition="none",re&&delete x.dataset.glassReady;let te=getComputedStyle(x),Be=O.resolveColor(te.backgroundColor),dt=te.borderTopStyle==="solid"&&parseFloat(te.borderTopWidth)||0,ft=O.resolveColor(te.borderTopColor),ht=te.backgroundImage!=="none"||te.borderTopStyle!=="solid"&&te.borderTopStyle!=="none";re&&(x.dataset.glassReady="",getComputedStyle(x).backgroundColor),x.style.transition=fe;let se=Un(be,[Be[0],Be[1],Be[2]],Be[3]),Ke=dt>0&&ft[3]>.02?Un(se,[ft[0],ft[1],ft[2]],ft[3]):null;ke=ht||Be[3]<.02&&!Ke;let Yt=et?Un(Pe[0],Pe[1],me):se,Xe=et&&Ae?Un(Ae[0],Ae[1],me):Ke??se,zt=et&&(Yt.some((jt,Wt)=>Math.abs(jt-se[Wt])>.004)||!!Ae!=!!Ke);Pe=[Yt,se],Ae=Ke?[Xe,Ke]:null,me=zt?0:1,et=!0,zt&&O.wake()}}if(F<2||N<2)return null;if(ke)return Ht&&(Ht=!1,delete x.dataset.glassReady),null;let Mt=Z(Vt.x,-.12,1.15),ut=Math.max(.5,At.x),We=Re(1,Math.min(Ca,lt()),Mt)/ut,mt=N*La/ut,St=Le.length>0,je=P?Z(D.x,0,St?1.2:1.06):0,cn=St?qe*je:N*(1+oi)*je,rn=en*(1-je),Xn=Math.abs(Bt)*(1-je),$n=Math.sign(Bt),bt=Math.max(1,ee.current.restHeight??N),Nt=N/2*We+mt*rt.x,dn=(F/2-N/2)*We+mt*Re(Ue.x-rt.x,Ue.x*.5,Zt(0,.15,je)),Vn=St?Math.ceil((Le[Le.length-1].x-(F/2-qe))*Qt.overshoot)+2:0,qn=Math.max(F/2*We+mt*Ue.x,!St&&je>.001?dn+Nt:0),Ge=ye.pulled?.sx??1,Rt=ye.pulled?.sy??1,Cn=Ge===1&&Rt===1?0:Math.max(F,N)<=De.smallUntil?De.smallStretchMax:De.stretchMax,wn=u?Math.ceil(gr(N)/4)+3:0,kt=ee.current.optics,Ln=(kt?.shadow??1)>0,An=(u?34:34*.6)*Math.max(.05,kt?.shadowSoftness??1)*1.5,Co=((u?22:22*.5)*Math.max(0,kt?.shadowOffset??1)*1.6+An)/oo,Yn=Ln&&(kt?.shadowSoftness??1)>1?Math.ceil(bt*An/oo)+8:0,yn=kt?.bendMode!=="bezel"?0:kt.bendDepth===void 0?Math.min(.3*Math.min(F,N),36):Z(kt.bendDepth)*Math.min(F,N)/2,fn=yn>0?{depth:yn,bend:(kt?.refraction??2)*.5*yn,zoom:kt?.zoom,split:.2*Math.max(0,kt?.dispersion??.6),shine:kt?.rimShine}:void 0,uo=fn&&fn.bend<0?Math.ceil(-fn.bend)+2:0,Oe=_=>Math.max(8,Math.ceil(qn*(1+_)-F/2+2),wn,Vn,Yn,uo,Bt?Math.ceil(Math.abs(Bt))+10:0),Bn=_=>Math.max(10,Math.ceil(Nt*(1+_)-N/2+2),wn,Math.ceil(Yn/3),uo,en?Math.ceil(en)+10:0),Je=Oe(Cn),ct=Bn(Cn),qt=Math.max(Ln?Math.round(bt*Math.max(.8,Co+.08)+4)+(Yn?8:0):ct,uo),vt=ct+(C>0||S>0?(br-(Math.ceil(N)+ct+qt)%br)%br:0),co=Cn?{x:Je-Oe(0),top:ct-Bn(0)}:void 0,jn=C>0&&!E?(vr-(Math.ceil(F)+2*Je)%vr)%vr:0,fo=`${Je+F/2}px ${vt+N/2}px`,Kn=Ge===1&&Rt===1?"":`${(1/Ge).toFixed(6)} ${(1/Rt).toFixed(6)}`;(Kn!==de||Kn&&fo!==ze)&&(v.style.transformOrigin=ze=fo,v.style.scale=de=Kn);let _n=x.getBoundingClientRect(),o=Z(Vt.x),c=bt/oo,b=Re(oo*.42,62,o),w=W===null?999:W*(Nt/(N/2)),R=he?he.map(_=>_*(Nt/(N/2))):void 0,{tint:M,blur:d,optics:k}=ee.current,$=Math.max(Z(k?.light??1,0,3),1e-4),J=N*.34*Rt*Zt(0,.15,je)*(1-Zt(.8,1,je)),ae=Math.hypot(Nt*Rt,cn*We*Ge/2)-Nt*Rt,ce=St?Le.flatMap((_,Y)=>{let Q=Math.min(Tt[Y]?.x??0,1+Qt.overshoot),V=Re(Qt.seed,1,Zt(0,Math.min(1,Qt.grown+Y*Qt.grownStep),Q)),xe=Re(Re(Le[0].x,_.x,Z(Qt.from)),_.x,Q);if(sn(Y,xe-_.x,V,Z(Q)),Q<=.001)return[];let _e=bt*Qt.softness*Zt(0,.15,Q)*(1-Zt(.8,1,Q));return[{x:xe,y:_.y+rn/2,r:_.r*V,k:_e*(1-.6*ln)}]}):void 0;return{left:-Je-x.clientLeft,top:-vt-x.clientTop,width:F+2*Je+jn,height:N+vt+qt,room:co,unit:c,cx:Je+F/2,cy:vt+N/2-rn/2,hx:((F/2-cn/2)*We+mt*Ue.x)*Ge+Xn/2,hy:Nt*Rt+rn/2,radius:w,corners:R,bodyX:-cn/2*We*Ge+$n*Xn/2,droplets:ce,droplet:!St&&je>.001?{x:dn*Ge,r:Nt*Rt,k:Re(J,Math.min(J,4*ae),ln)}:void 0,bevel:(W===null?b:Math.min(b,w/c*1.2))*Math.max(.05,k?.bevel??1),band:W===null||P?void 0:b*.35*Math.max(.05,k?.bendDepth??1),shadow:.12*Re(.55,1,o)*Math.max(0,k?.shadow??1)/$,shadowSoftness:34*Re(.6,1,o)*Math.max(.05,k?.shadowSoftness??1),shadowOffset:22*Re(.5,1,o)*Math.max(0,k?.shadowOffset??1),shadowFlush:k?.shadowFlush,strength:$,tune:k&&{rim:k.rim,rimWidth:k.rimWidth,fresnel:k.fresnel,inner:k.inner,reflection:k.reflection,caustic:k.caustic,mirror:k.mirror,bendCurve:k.bendCurve,bendDepth:k.bendDepth,saturation:k.saturation,frostEdge:k.frostEdge},color:Un(Pe[0],Pe[1],me),border:Ae?Un(Ae[0],Ae[1],me):void 0,borderAlpha:z?Ve:void 0,borderWidth:z?k?.borderWidth:void 0,outline:z&&Qe?{...Qe,width:Math.max(0,k?.outlineWidth??1)}:void 0,surface:be,edgeClear:.2,cursorLight:k?.cursorLight??!0,pointerLight:!0,reflection:z?{height:bt,live:r,paint:(_,Y)=>{let Q=x.getBoundingClientRect(),V={left:Q.left+(Q.width-F)/2-Je,top:Q.top+(Q.height-N)/2-vt,width:F+2*Je+jn,height:N+vt+qt};Ho(_,(a?x.closest(a):null)??document.body,V,Y,{skip:xe=>xe===x||xe.hasAttribute("data-glass-skip")||!!l&&xe.matches(l),onStale:Fe})}}:void 0,refraction:z?{paint:_=>{_.translate(Je,vt);let Y=ka(be),Q=Y!==G.fill;G.fill=Y,_.fillStyle=Y,_.fillRect(-Je,-vt,F+2*Je+jn,N+vt+qt);let V=(a?x.closest(a):null)??document.body,xe=x.getBoundingClientRect(),_e=xe.left+(xe.width-F)/2,pe=xe.top+(xe.height-N)/2,Ee=_.canvas,Ie=`${Ee.width}:${Ee.height}:${Math.round(_e*2)}:${Math.round(pe*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,re=performance.now();G.ctx||(G.ctx=G.canvas.getContext("2d"));let fe={left:_e-Je,top:pe-vt,right:_e+F+Je,bottom:pe+N+qt},te=_e-G.lx+scrollX-G.sx,Be=pe-G.ly+scrollY-G.sy,dt=G.pinned.filter(st=>{let He=st.getBoundingClientRect();return He.width>0&&He.height>0&&He.right>fe.left&&He.left<fe.right&&He.bottom>fe.top&&He.top<fe.bottom}),ft=scrollX===G.sx&&scrollY===G.sy?dt.every(st=>G.painted.includes(st)):G.rigid&&!dt.length&&!G.pins.some(st=>st.right>te-Je&&st.left<te+F+Je&&st.bottom>Be-vt&&st.top<Be+N+qt),ht=!r&&ft&&G.size===`${Ee.width}:${Ee.height}`&&Math.abs(te)<.05&&Math.abs(Be)<.05,se=_.getTransform(),Ke=Ie!==G.key,Yt=!r&&G.ex+G.ey>0&&ft&&se.a===G.a&&se.d===G.d&&te-Je>G.box.left-.05&&Be-vt>G.box.top-.05&&te+F+Je<G.box.right+.05&&Be+N+qt<G.box.bottom+.05,Xe=G.scrolled;G.scrolled=!1,G.near!==ye.near&&(G.near=ye.near,G.stale=!0);let zt=re-G.at>(r?12:"glassRapido"in x.dataset?30:120),jt=ht&&Xe,Wt=!!G.ctx&&(G.stale||(Yt?Q:Ke&&!ht||zt&&!jt));if(clearTimeout(G.timer),G.timer=0,G.ctx&&Wt){G.stale=!1,G.key=Ie,G.at=re,G.size=`${Ee.width}:${Ee.height}`,G.lx=_e,G.ly=pe,G.sx=scrollX,G.sy=scrollY;let st=r?0:C,He=r?0:S,Fn=Math.round(st*se.a),Jn=Math.round(He*se.d);G.ex=Fn,G.ey=Jn,G.a=se.a,G.d=se.d,G.e=se.e,G.f=se.f,G.box={left:-Je-st,top:-vt-He,right:F+Je+st,bottom:N+qt+He};let mo={left:fe.left-st,top:fe.top-He,right:fe.right+st,bottom:fe.bottom+He};(G.canvas.width!==Ee.width+2*Fn||G.canvas.height!==Ee.height+2*Jn)&&(G.canvas.width=Ee.width+2*Fn,G.canvas.height=Ee.height+2*Jn);let Mn=G.ctx;Mn.setTransform(1,0,0,1,0,0),Mn.clearRect(0,0,G.canvas.width,G.canvas.height),Mn.setTransform(se.a,se.b,se.c,se.d,se.e+Fn,se.f+Jn);let Sn={pinned:[],touched:!1,loose:!1};_o(Mn,V,{origin:{left:_e,top:pe},region:mo,pinnedIn:fe,skip:mn=>mn===x||mn.hasAttribute("data-glass-skip")||!!ye.near?.includes(mn)||!!l&&mn.matches(l),onStale:()=>{G.stale=!0,ye.dirty=!0,O.wake()},found:Sn}),G.pinned=Sn.pinned,G.rigid=!Sn.loose,G.painted=[],G.pins=[];for(let mn of Sn.touched?Sn.pinned:[]){let it=mn.getBoundingClientRect();it.width>0&&it.height>0&&it.right>fe.left&&it.left<fe.right&&it.bottom>fe.top&&it.top<fe.bottom&&(G.painted.push(mn),G.pins.push({left:it.left-_e,top:it.top-pe,right:it.right-_e,bottom:it.bottom-pe}))}}_.save(),_.setTransform(1,0,0,1,0,0);let Pn=Yt&&!Wt,hn=Pn?-Math.round(G.ex+G.a*te+G.e-se.e):-G.ex,ho=Pn?-Math.round(G.ey+G.d*Be+G.f-se.f):-G.ey;_.drawImage(G.canvas,hn,ho),_.restore(),(Pn?!ht||!Xe&&re-G.at>Wo.after:jt&&zt&&!Wt)&&ri(st=>G.timer=st,()=>{G.stale=!0,ye.repaint=!0,O.wake()});let nt=`${Ee.width}:${Ee.height}:${hn}:${ho}`,Gt=nt!==G.read;return G.read=nt,Pn&&Gt&&(Da=re),Wt||Q||Gt},refract:Re(44,37,o)*Math.max(0,k?.refraction??1),magnify:Math.max(0,k?.magnify??0),dispersion:Math.max(0,k?.dispersion??.12),blurCenter:Math.max(0,k?.clearBlur??.35),blurEdge:Math.max(0,k?.clearBlurEdge??2.2),frost:Z(ge?k?.dark?.tint??M:M),blur:d,blurMix:k?.frostMix,radial:k?.bendMode==="radial"?.065*Math.max(0,k?.refraction??1):void 0,bezel:fn}:void 0,screenX:_n.left+_n.width/2,screenY:_n.top+_n.height/2,scale:_n.width/Math.max(F*Ge,.001)}},drawn:()=>{Ht||(Ht=!0,x.dataset.glassReady="")},lost:()=>{delete x.dataset.glassReady,ye.grow=1}},tt=()=>x.matches(":disabled, [aria-disabled='true']"),Fe=()=>{ye.dirty=!0,O.wake()};X.current=Fe,ie.current=()=>{!u||x.matches(":disabled")||(P&&A.current==="merged"&&D.x>=Pa?Ce=!0:L(),Fe())},oe.current=()=>{!u||x.matches(":disabled")||(ue&&(Ue.v+=zo.x,rt.v+=zo.y),Pt=Math.max(0,ne.current??Ba),O.light(ye),Fe())},Aa.set(x,()=>{O.light(ye),Fe()});let Ft=()=>Aa.delete(x),un=()=>{!u||tt()||(_t=!0,O.wake())},Dt=()=>{_t=!1,O.wake()},at=ve=>{!u||ve.pointerType!=="mouse"||tt()||(ue=!0,Fe())},Ut=()=>{_t=!1,ue=!1,Fe()},Ye=(f?x.closest(f):null)??x;Ye!==x&&(ye.pressArea=Ye),Ye.addEventListener("pointerdown",un),Ye.addEventListener("pointerup",Dt),Ye.addEventListener("pointercancel",Dt),Ye.addEventListener("pointerenter",at),Ye.addEventListener("pointerleave",Ut);let Ot=new IntersectionObserver(([ve])=>{ye.visible=ve.isIntersecting,Fe()});Ot.observe(x);let on=new ResizeObserver(Fe);on.observe(x),x.addEventListener("glass-measure",Fe);let lo=new MutationObserver(Fe);lo.observe(x,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let ko=ve=>{let Mt=ve.target instanceof Element?ve.target:null;if(!Mt)G.scrolled=!0;else if(Mt.contains(x))G.stale=!0;else{let ut=Mt.getBoundingClientRect(),We=v.getBoundingClientRect();if(!(ut.right>We.left&&ut.left<We.right&&ut.bottom>We.top&&ut.top<We.bottom))return}ye.repaint=!0,O.wake()};return O.add(ye),()=>{O.remove(ye),clearTimeout(G.timer),U.clearRect(0,0,v.width,v.height),Ot.disconnect(),on.disconnect(),x.removeEventListener("glass-measure",Fe),lo.disconnect(),Ye.removeEventListener("pointerdown",un),Ye.removeEventListener("pointerup",Dt),Ye.removeEventListener("pointercancel",Dt),Ye.removeEventListener("pointerenter",at),Ye.removeEventListener("pointerleave",Ut),delete x.dataset.glassReady,delete x.dataset.glassTone,x.style.removeProperty("--glass-bend");for(let ve of Le)for(let Mt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])ve.el.style.removeProperty(Mt);v.style.scale="",X.current=null,oe.current=null,ie.current=null,Ft()}},[t,a,r,C,S,E,l,f,m,u,h]),vn(It,{children:[vn(ai,{}),vn("canvas",{ref:H,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var wr=80,Xo=wr*1.35/120,si=.12,ii=.35,li=100,ui=80;function Na(t,e,n){let s=getComputedStyle(t).borderTopLeftRadius;return s.endsWith("%")?Math.min(e,n)*parseFloat(s)/100:parseFloat(s)||0}var Ga=new WeakMap;function Ia(t,e,n,s,a,r,i,l){let f=Ga.get(e);f||Ga.set(e,f=new Map);let m=f.get(n);if(!m){let u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(r)),u.setAttribute("height",String(i)),u.style.color=n,m=new Image,m.onload=l,m.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,f.set(n,m)}m.complete&&m.naturalWidth&&t.drawImage(m,s,a,r,i)}var Ha=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ci(t,e,n,s,a,r){let i=n.getBoundingClientRect(),l;try{l=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let f=m=>{if(m instanceof HTMLCanvasElement||m.hasAttribute("data-glass-highlight"))return;let u=getComputedStyle(m);if(u.display==="none"||u.visibility==="hidden")return;let g=m.getBoundingClientRect(),y=g.left-i.left,h=g.top-i.top;if(m instanceof SVGSVGElement){if(g.width<1||g.height<1)return;Ia(t,m,a(u.color),y,h,g.width,g.height,r),Ia(e,m,s,y,h,g.width,g.height,r);return}if(u.display!=="contents"&&g.width>1&&g.height>1){let T=Math.min(parseFloat(u.borderTopLeftRadius)||0,g.width/2,g.height/2);Ha(u.backgroundColor)&&(t.beginPath(),t.roundRect(y,h,g.width,g.height,T),t.fillStyle=u.backgroundColor,t.fill());let I=parseFloat(u.borderTopWidth)||0;I>0&&u.borderTopStyle!=="none"&&Ha(u.borderTopColor)&&(t.beginPath(),t.roundRect(y+I/2,h+I/2,g.width-I,g.height-I,Math.max(0,T-I/2)),t.lineWidth=I,t.strokeStyle=u.borderTopColor,t.stroke())}for(let T of m.childNodes)if(T instanceof Element)f(T);else if(T.nodeType===Node.TEXT_NODE&&T.textContent?.trim()){let I=document.createRange();I.selectNodeContents(T);let H=I.getBoundingClientRect();if(H.width<1)continue;let A=T.textContent.trim(),C=u.textTransform==="uppercase"?A.toLocaleUpperCase(l):u.textTransform==="lowercase"?A.toLocaleLowerCase(l):A;for(let[S,E]of[[t,a(u.color)],[e,s]]){S.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,S.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing,S.textAlign="left",S.textBaseline="alphabetic";let ee=S.measureText(C);S.fillStyle=E,S.fillText(C,H.left-i.left,H.top-i.top+(H.height-ee.fontBoundingBoxAscent-ee.fontBoundingBoxDescent)/2+ee.fontBoundingBoxAscent)}}};f(n)}function Ua({value:t,orientation:e,disabled:n=!1}){let s=Lt(null),a=Lt(null);return gn(()=>{let r=s.current,i=r?.parentElement,l=r?.getContext("2d"),f=n?null:zn();if(!r||!i||!l||!f)return;let m=window.matchMedia("(prefers-reduced-motion: reduce)"),u=null,g=!1,y=!1,h=!1,T=-1,I=!1,H=null,A=null,C=!1,S=!1,E=0,ee=0,X=0,oe=0,ne=null,ie=[0,0,0],le=[1,1,1],p="white",v=[1,1,1],x=L=>{let[q,j,K]=L.map(de=>de<=.04045?de/12.92:((de+.055)/1.055)**2.4);return .2126*q+.7152*j+.0722*K},U=L=>{let q=f.resolveColor(L),j=x([0,1,2].map(de=>Re(v[de],q[de],q[3]))),K=x(v);return(Math.max(j,K)+.05)/(Math.min(j,K)+.05)},O=L=>!i.style.getPropertyValue("--glass-op-clara")&&U(p)>=U(L)?p:L,z={x:0,v:0},F={x:0,v:0},N={x:0,v:0},P={x:0,v:0},W={x:0,v:0},he={x:0,v:0},be={x:1,v:0},Pe=L=>{z.x=L.x,F.x=L.y,N.x=L.w,P.x=L.h,W.x=L.r??Math.min(L.w,L.h)/2,z.v=F.v=N.v=P.v=W.v=0},Ae=()=>[...i.querySelectorAll("[data-glass-op]")].map(L=>{let q=i.getBoundingClientRect(),j=L.getBoundingClientRect();return{el:L,x:j.left-q.left+j.width/2,y:j.top-q.top+j.height/2,w:j.width,h:j.height}}),Ve=L=>L.length>=2&&Math.min(...L.map(q=>q.x+q.w/2))>Math.max(...L.map(q=>q.x-q.w/2))&&Math.max(...L.map(q=>q.y))-Math.min(...L.map(q=>q.y))>.5,Qe=()=>{if(e==="vertical"||e==="horizontal")y=e==="vertical";else{let L=i.getAttribute("aria-orientation")??i.getAttribute("data-orientation");y=L==="vertical"||L==="horizontal"?L==="vertical":Ve(Ae())}i.style.touchAction=y?"pan-x":"pan-y"},ge=(L,q,j,K,de)=>{if(y){let Se=j.map(lt=>lt.y);return{x:K.x,y:Z(q,Math.min(...Se),Math.max(...Se)),w:K.w,h:K.h,r:de}}let ze=j.map(Se=>Se.x);return{x:Z(L,Math.min(...ze),Math.max(...ze)),y:K.y,w:K.w,h:K.h,r:de}},me=(L,q,j=Ae())=>{let K=y&&Ve(j),de=null,ze=1/0;for(let Se of j){let lt=y?Math.abs(Se.y-q)+(K?0:Math.max(0,Math.abs(Se.x-L)-Se.w/2)*4):Math.abs(Se.x-L)+Math.abs(Se.y-q)*4;lt<ze&&(ze=lt,de=Se)}return de},ke=()=>{g=!1,he.x=he.v=0,C=S=!1,be.x=1,be.v=0,ne?.cancel(),ne=null,u&&Pe(u),delete i.dataset.glassMoving,delete i.dataset.glassTraveling,ue.dirty=!0,setTimeout(()=>{let L=i.querySelector("[data-glass-highlight]")?.parentElement;!g&&L&&(p=getComputedStyle(L).color)},400)},et=!1,_t=()=>{g||!u||(Pe(u),g=!0)},ue={canvas:r,ctx:l,dirty:!1,visible:!1,step:(L,q)=>{if(!g||!u)return!1;if(q)return ke(),!1;let j=u,K=H!==null||A!==null;if(K){let Ut=Ae(),Ye=H??z.x,Ot=A??F.x,on=me(Ye,Ot,Ut);on&&Ut.length&&(j=ge(Ye,Ot,Ut,on,u.r))}else C&&(j={x:z.x,y:F.x,w:N.x,h:P.x,r:u.r});let de=K?wt.drag:wt.slide,ze=Ze(z,j.x,de,L),Se=Ze(F,j.y,de,L),lt=Ze(N,j.w,de,L),ye=Ze(P,j.h,de,L),tt=j.r!==null&&Ze(W,j.r,de,L),Fe=!K&&Math.hypot(z.x-j.x,F.x-j.y)>(y?u.h:u.w)*.06;et&&!Fe&&!h&&!C&&!S&&f.light(ue,{brief:!0}),et=Fe;let Ft=h||Fe||C;!Ft||S?delete i.dataset.glassTraveling:"glassMoving"in i.dataset&&(i.dataset.glassTraveling="");let un=Ze(he,Ft?1:0,wt.press,L),Dt=Ze(be,S?0:1,wt.press,L);if(S&&be.x<.02)return ke(),!1;let at=ze||Se||lt||ye||un||tt||Dt;return!at&&!h&&!C&&!f.lit(ue)&&ke(),at},lens:()=>{if(!g||!u)return null;let L=Z(be.x,0,1.15);if(L<.02)return null;let q=Z(he.x,-.12,1.15),j=Z(he.x),K=1-j,de=16,ze=Math.max(u.h,P.x),Se=Math.round(ze*.3+6),lt=Math.round(ze*1.1+8),ye=i.getBoundingClientRect(),tt=P.x/wr*L,Fe=1+ii*q,Ft=N.x/2*(1+si*q)*L,un=P.x/2*Fe*L,Dt=Re(wr*.42,62*Xo,j),at=u.r===null,Ut=at?999:Math.min(W.x*Fe*L,Ft,un);return{left:-de,top:-Se,width:i.offsetWidth+2*de,height:i.offsetHeight+Se+lt,unit:tt,cx:de+z.x,cy:Se+F.x,hx:Ft,hy:un,radius:Ut,bodyX:0,bevel:at?Dt:Math.min(Dt,Ut/tt*1.2),band:at?void 0:Dt*.35,shadow:.12*Re(.55,1,j),shadowSoftness:34*Xo*Re(.6,1,j),shadowOffset:22*Xo*Re(.5,1,j),strength:j,color:ie,surface:le,edgeClear:0,refraction:{paint:(Ye,Ot)=>{Ye.translate(de,Se),Ot.translate(de,Se),ci(Ye,Ot,i,p,O,()=>{ue.dirty=!0,f.wake()})},refract:Re(6,37,j)*Xo*Re(.06,1,j),magnify:.12*j,dispersion:.12*j,blurCenter:Re(.35,4,K),blurEdge:Re(2.2,4,K),frost:K},cursorLight:!0,pointerLight:!0,reflection:{height:ze,paint:(Ye,Ot)=>{Ho(Ye,document.body,{left:ye.left-de,top:ye.top-Se,width:i.offsetWidth+2*de,height:i.offsetHeight+Se+lt},Ot,{skip:on=>on===r||on.hasAttribute("data-glass-skip"),onStale:()=>{ue.dirty=!0,f.wake()}})}},screenX:ye.left+z.x,screenY:ye.top+F.x}},drawn:()=>{!g||"glassMoving"in i.dataset||(i.dataset.glassMoving="",i.dataset.glassTraveling="")},lost:()=>{clearTimeout(E),clearTimeout(ee),h=!1,T=-1,H=A=null,ke()}},Ht=()=>{let L=i.querySelector("[data-glass-highlight]"),q=L?.parentElement;if(!L||!q)return null;let j=i.getBoundingClientRect(),K=q.getBoundingClientRect();if(K.width<2||K.height<2)return null;let de=f.resolveColor(getComputedStyle(L).backgroundColor),ze=f.resolveColor(getComputedStyle(i).getPropertyValue("--glass-chao").trim()||no(i.parentElement));le=[ze[0],ze[1],ze[2]];let Se=f.resolveColor(getComputedStyle(i).backgroundColor);v=[Re(ze[0],Se[0],Se[3]),Re(ze[1],Se[1],Se[3]),Re(ze[2],Se[2],Se[3])],ie=[Re(v[0],de[0],de[3]),Re(v[1],de[1],de[3]),Re(v[2],de[2],de[3])];let lt=getComputedStyle(q);g||(p=lt.color);let ye=Na(L,K.width,K.height);(lt.overflowX!=="visible"||lt.overflowY!=="visible")&&(ye=Math.max(ye,Na(q,K.width,K.height)));let tt=K.width,Fe=K.height;return{x:K.left-j.left+tt/2,y:K.top-j.top+Fe/2,w:tt,h:Fe,r:ye>=Math.min(tt,Fe)/2-.5?null:ye}},G=L=>{let q=p,j=u,K=Ht();if(!(K&&j&&Math.abs(K.x-j.x)<.5&&Math.abs(K.y-j.y)<.5&&Math.abs(K.w-j.w)<.5&&Math.abs(K.h-j.h)<.5&&K.r===j.r)){if(C&&(C=S=!1,clearTimeout(ee),ne?.cancel(),ne=null),!L||I||!K||!j||!ue.visible||m.matches){u=K,g&&!h&&ke();return}p=q,_t(),u=K,f.wake()}};a.current=G,G(!1);let Vt=0,Ue=0,rt=!1,At=L=>L.clientX-i.getBoundingClientRect().left,D=L=>L.clientY-i.getBoundingClientRect().top,Le=()=>{if(E=0,!h||g||!u||!ue.visible)return;let L=Ae();if(!L.length)return;let q=H??Vt,j=A??Ue,K=me(q,j,L);if(!K)return;Pe(ge(q,j,L,K,u.r)),be.x=be.v=0,he.x=1,he.v=0,C=g=!0,H=q,A=j;let de=i.querySelector("[data-glass-highlight]");ne=de?.animate([{opacity:getComputedStyle(de).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,f.wake()},xn=()=>{ee=0,!(!C||h)&&(S=!0,ne?.reverse(),f.wake())},sn=L=>{if(L.pointerId!==T)return;oe=performance.now();let q=At(L),j=D(L);!rt&&Math.abs(y?j-Ue:q-Vt)<4||(rt=!0,y?A=j:H=q,E&&(clearTimeout(E),Le()),f.wake())},qe=L=>{if(L.pointerId===T){if(T=-1,removeEventListener("pointermove",sn),removeEventListener("pointerup",qe),removeEventListener("pointercancel",qe),clearTimeout(E),E=0,h=!1,rt&&(H!==null||A!==null)&&L.type==="pointerup"){let q=me(H??z.x,A??F.x);q&&!q.el.querySelector("[data-glass-highlight]")?(q.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),q.el.click()):C=!1}C&&(L.type==="pointercancel"?xn():ee=window.setTimeout(xn,ui)),H=A=null,f.wake(),clearTimeout(X),X=window.setTimeout(()=>{g&&!h&&ke(),f.wake()},1200)}},en=()=>{T=-1,removeEventListener("pointermove",sn),removeEventListener("pointerup",qe),removeEventListener("pointercancel",qe),clearTimeout(E),E=0,h=!1,H=A=null,ke(),f.wake()},Bt=L=>{if(I=!1,T!==-1&&performance.now()-oe>800&&en(),L.button!==0||T!==-1||m.matches||!u||!ue.visible)return;let q=L.target instanceof Element?L.target.closest("[data-glass-op]"):null;if(!q)return;clearTimeout(E),clearTimeout(ee),S&&ke(),Qe(),h=!0,T=L.pointerId,oe=performance.now(),clearTimeout(X),X=window.setTimeout(function K(){T!==-1&&(performance.now()-oe>4e3?en():X=window.setTimeout(K,1e3))},1e3),rt=!1,Vt=At(L),Ue=D(L),!g&&!q.querySelector("[data-glass-highlight]")&&!q.matches(':disabled, [aria-disabled="true"], [data-disabled]')?E=window.setTimeout(Le,li):_t(),addEventListener("pointermove",sn),addEventListener("pointerup",qe),addEventListener("pointercancel",qe),f.wake()},tn=()=>{I=!0},Tt=L=>{T!==-1&&L.preventDefault()};i.addEventListener("pointerdown",Bt),i.addEventListener("keydown",tn,{capture:!0}),i.addEventListener("dragstart",Tt);let ln=i.style.touchAction;Qe();let Pt=new MutationObserver(()=>Qe());Pt.observe(i,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let nn=new IntersectionObserver(([L])=>{ue.visible=L.isIntersecting});nn.observe(i);let Ce=new ResizeObserver(()=>{Qe(),g||G(!1)});return Ce.observe(i),f.add(ue),()=>{f.remove(ue),l.clearRect(0,0,r.width,r.height),nn.disconnect(),Ce.disconnect(),Pt.disconnect(),i.removeEventListener("pointerdown",Bt),i.removeEventListener("keydown",tn,{capture:!0}),i.removeEventListener("dragstart",Tt),removeEventListener("pointermove",sn),removeEventListener("pointerup",qe),removeEventListener("pointercancel",qe),clearTimeout(E),clearTimeout(ee),clearTimeout(X),ne?.cancel(),i.style.touchAction=ln,a.current=null,delete i.dataset.glassMoving,delete i.dataset.glassTraveling}},[n,e]),gn(()=>{a.current?.(!0)},[t]),vn(It,{children:vn("canvas",{ref:s,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}function za(t,e,n,s,a,r){let i=Math.max(0,Math.min(r,s/2,a/2));t.beginPath(),t.roundRect(e,n,Math.max(s,0),Math.max(a,0),i)}function Wa(t,e){let{x:n,y:s,length:a,height:r,fillEnd:i}=e;za(t,n,s-r/2,a,r,r/2),t.fillStyle=e.track,t.fill();let l=Math.max(n+r,i);i<=n||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,za(t,n,s-r/2,l-n,r,r/2),t.fillStyle=e.accent,t.fill(),t.restore())}function Xa(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function $o(t,e,n,s,a){let r=t.x-e;if(s>.9995){let l=t.v+n*r,f=Math.exp(-n*a);t.x=e+(r+l*a)*f,t.v=(t.v-n*l*a)*f}else{let l=n*Math.sqrt(1-s*s),f=(t.v+s*n*r)/l,m=Math.exp(-s*n*a),u=Math.cos(l*a),g=Math.sin(l*a),y=(r*u+f*g)*m;t.x=e+y,t.v=m*l*(f*u-r*g)-s*n*y}let i=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return i&&(t.x=e,t.v=0),!i}var yr={omega:16,zeta:.6};var $t=(t,e,n)=>t+(e-t)*n,ro=t=>Math.max(0,Math.min(1,t)),_r={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function $a(t,e,n,s,a=_r){let r=Math.max(-.12,Math.min(1.15,t)),i=ro(t),l=$t(e.w/2,n.w/2,r),f=$t(e.h/2,n.h/2,r),m=s*(1-i),u=1-m;return{hx:l,hy:f,radius:Math.min($t(e.h/2,a.cornerRadius,i),Math.min(l,f)-1),bevel:Math.max($t(e.h*.42,a.bevelWidth,i),2),refract:$t(a.restRefraction,a.refraction,i)*$t(.06,1,u),mag:a.magnification*i,disp:a.dispersion*u,blurCenter:$t(a.blurCenter,a.frostBlur,m),blurEdge:$t(a.blurEdge,a.frostBlur,m),frost:m,rim:a.rimIntensity*$t(.04,1,u),caustic:a.causticStrength*u,inner:a.innerShading*u,topRefl:a.topReflection*u,shadowOpacity:a.shadowOpacity*$t(.55,1,i)*u,shadowSoftness:a.shadowSoftness*$t(.6,1,i),shadowOffset:a.shadowOffset*$t(.5,1,i)}}var Va={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function qa(t){let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var di=2.27;function fi(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var hi=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),mi=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,pi=`#version 300 es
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
`,Ya=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function ja(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function Ka(t){let e=t.closest("[data-glass-tema]")?.getAttribute("data-glass-tema");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function Mr(t,e){let[n,s,a]=qa(e);t[0]=n,t[1]=s,t[2]=a}async function gi(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let n=e,s=0,a=0,r,i=new Float32Array(0),l=!1;function f(){let p=(F,N)=>{let P=n.createShader(F);return n.shaderSource(P,N),n.compileShader(P),P},v=p(n.VERTEX_SHADER,mi),x=p(n.FRAGMENT_SHADER,pi),U=n.createProgram();if(n.attachShader(U,v),n.attachShader(U,x),n.bindAttribLocation(U,0,"aPos"),n.bindAttribLocation(U,1,"aUv"),n.linkProgram(U),!n.getProgramParameter(U,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let F of[v,x])n.getShaderParameter(F,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(F));throw new Error("The glass shader did not link")}n.useProgram(U),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,hi,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let O=n.getUniformBlockIndex(U,"Lens");n.uniformBlockBinding(U,O,0);let z=n.getActiveUniforms(U,n.getUniformIndices(U,[...Ya]),n.UNIFORM_OFFSET);return r=Object.fromEntries(Ya.map((F,N)=>[F,z[N]/4])),i=new Float32Array(n.getActiveUniformBlockParameter(U,O,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,i.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(U,"uBack"),0),n.uniform1i(n.getUniformLocation(U,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}l=f();function m(p,v,x,U){return n.activeTexture(n.TEXTURE0+v),p?n.bindTexture(n.TEXTURE_2D,p):(p=n.createTexture(),n.bindTexture(n.TEXTURE_2D,p),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,U?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,x),U&&n.generateMipmap(n.TEXTURE_2D),p}let u=new Set,g=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,h=()=>{y||(y=requestAnimationFrame(le))};t.addEventListener("webglcontextlost",p=>{p.preventDefault(),l=!1}),t.addEventListener("webglcontextrestored",()=>{for(let p of u)p.bgTex=p.fgTex=null,p.dirty=!0;s=t.width,a=t.height,l=f(),h()});let T=new IntersectionObserver(p=>{for(let v of p)for(let x of u)x.canvas===v.target&&(x.visible=v.isIntersecting,x.visible&&(x.dirty=!0));h()}),I=()=>{u.forEach(p=>p.dirty=!0),h()};new MutationObserver(I).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(I).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function H(p,v){let x=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(v.width*x)),O=Math.max(2,Math.round(v.height*x));if(!(U===p.devW&&O===p.devH&&x===p.dpr)){p.devW=U,p.devH=O,p.dpr=x,p.canvas.width=U,p.canvas.height=O;for(let z of[p.bgCanvas,p.fgCanvas])z.width=U,z.height=O}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",p=>{A.x=p.clientX,A.y=p.clientY,A.active=!0,A.moved=!0,h()},{passive:!0}),window.addEventListener("scroll",()=>{A.moved=!0,h()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,h()});for(let p of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(p,h,{passive:!0,capture:!0});let C={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",p=>{!Te.on||p.pointerId!==C.id||(C.x=p.clientX,C.y=p.clientY,C.over=p.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",p=>{!Te.on||p.button!==0||So.has(p)||(C.x=p.clientX,C.y=p.clientY,C.over=p.target,C.id=p.pointerId)},{passive:!0,capture:!0});let S=p=>{if(p.pointerId===C.id){C.id=-1;for(let v of u)v.light.press=!1}};window.addEventListener("pointerup",S,{passive:!0,capture:!0}),window.addEventListener("pointercancel",S,{passive:!0,capture:!0});let E=p=>{if(p.key!==" "&&p.key!=="Enter")return;let v=p.type==="keydown";if(v&&(!Te.on||p.repeat))return;let x=document.activeElement;for(let U of u){let O=U.canvas.parentElement,z=v&&!!x&&!!O&&(O.contains(x)||x.contains(O));z&&!U.light.key&&!U.light.press&&(U.light.x=U.light.y=0),U.light.key=z}h()};window.addEventListener("keydown",E,!0),window.addEventListener("keyup",E,!0),window.addEventListener("focusout",()=>{for(let p of u)p.light.key=!1;h()},!0);function ee(p,v,x,U){let O=p.light,z=p.u.light;if(!Te.on&&O.glow.x===0&&z[3]===0)return{changed:!1,moving:!1};if(Te.on&&p.lensHx>0&&C.id!==-1&&!O.press){let Ve=p.canvas.getBoundingClientRect(),Qe=Ve.left+p.lensX*v.unit,ge=Ve.top+p.lensY*v.unit,me=p.canvas.parentElement;Math.abs(C.x-Qe)<=p.lensHx*v.unit&&Math.abs(C.y-ge)<=p.lensHy*v.unit&&me&&C.over instanceof Node&&me.contains(C.over)&&!me.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(O.press=!0,O.x=C.x-Qe,O.y=C.y-ge)}let F=O.press||O.key,N=Te.on&&F?Te.press:0,P=!1;U?(O.glow.x=N,O.glow.v=0):P=Ze(O.glow,N,F?{omega:2*Math.PI/Math.max(Te.rise,.01),zeta:Math.min(1,Math.max(.05,1-Te.riseBounce))}:{omega:2*Math.PI/Math.max(Te.fade,.01),zeta:1},x);let W=Math.min(1,Math.max(0,O.glow.x)),he=Ka(p.canvas)==="dark"?Te.strengthDark:Te.strength,be=Math.min(Math.max(Te.sizeMin,Te.sizeMax),Math.max(Te.sizeMin,Te.size*2*Math.max(p.lensHx,p.lensHy)*v.unit)),Pe=W>0?[O.x/v.unit,O.y/v.unit,be/v.unit,W*Math.min(1,Math.max(0,he))]:[0,0,1,0],Ae=Pe[0]!==z[0]||Pe[1]!==z[1]||Pe[2]!==z[2]||Pe[3]!==z[3];if(Ae)for(let Ve=0;Ve<4;Ve++)z[Ve]=Pe[Ve];return{changed:Ae,moving:P}}function X(p,v){let x=p.canvas.getBoundingClientRect(),U=A.x-(x.left+p.lensX*v.unit),O=A.y-(x.top+p.lensY*v.unit),F=Math.hypot(U,O)>.5?Math.round(Math.atan2(O,U)*(360/Math.PI)):p.aim,N=v.cursorLight?A.mix:0,P=N===p.u.lightMix&&(N===0||F===p.aim);return F!==p.aim&&(p.aim=F,p.u.lightDir[0]=Math.cos(F*Math.PI/360),p.u.lightDir[1]=Math.sin(F*Math.PI/360)),p.u.lightMix=N,!P}function oe(p){if(!l||!p.bgTex||!p.fgTex)return;(s<p.devW||a<p.devH)&&(s=t.width=Math.max(s,p.devW),a=t.height=Math.max(a,p.devH)),n.viewport(0,a-p.devH,p.devW,p.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,p.fgTex);let v=p.u;i.set(v.size,r.uSize),i[r.uUnit]=v.unit,i[r.uDevicePx]=v.devicePx,i[r.uBlurShift]=v.blurShift,i.set(v.center,r.uCenter),i.set(v.half,r.uHalf),i[r.uRadius]=v.radius,i[r.uBevel]=v.bevel,i[r.uRefract]=v.refract,i[r.uMag]=v.mag,i[r.uDisp]=v.disp,i[r.uBlurC]=v.blurC,i[r.uBlurE]=v.blurE,i[r.uFrost]=v.frost,i[r.uRim]=v.rim,i[r.uCaustic]=v.caustic,i[r.uInner]=v.inner,i[r.uTopRefl]=v.topRefl,i[r.uShOp]=v.shOp,i[r.uShSoft]=v.shSoft,i[r.uShOff]=v.shOff,i.set(v.stretch,r.uStretch),i.set(v.shift,r.uShift),i.set(v.frostCenter,r.uFrostCenter),i.set(v.frostEdge,r.uFrostEdge),i.set(v.surface,r.uSurface),i[r.uLensOn]=v.lensOn,i.set(v.lightDir,r.uLightDir),i[r.uLightMix]=v.lightMix,i.set(v.light,r.uLight),i[r.uFgHide]=v.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,i),n.drawArrays(n.TRIANGLES,0,6),p.ctx.clearRect(0,0,p.devW,p.devH),p.ctx.drawImage(t,0,0,p.devW,p.devH,0,0,p.devW,p.devH)}function ne(p,v){let x=performance.now(),U=p.spec();H(p,U);let O=Ka(p.canvas),z=Va[O],F=p.bgCanvas.getContext("2d"),N=p.fgCanvas.getContext("2d");for(let he of[F,N])he.setTransform(1,0,0,1,0,0),he.clearRect(0,0,p.devW,p.devH),he.setTransform(p.dpr,0,0,p.dpr,0,0);let P=U.draw(F,N,z,O);l&&(p.bgTex=m(p.bgTex,0,p.bgCanvas,!0),p.fgTex=m(p.fgTex,1,p.fgCanvas,!1));let W=p.u;W.size[0]=p.devW,W.size[1]=p.devH,W.unit=U.unit*p.dpr,W.devicePx=1/(U.unit*p.dpr),W.blurShift=Math.log2(Math.max(U.unit*p.dpr/di,.001)),W.center[0]=P.x,W.center[1]=P.y,W.half[0]=Math.max(P.hx,.5),W.half[1]=Math.max(P.hy,.5),W.radius=Math.max(0,Math.min(P.radius,Math.min(P.hx,P.hy)-.5)),W.bevel=Math.max(P.bevel,1),W.refract=P.refract,W.mag=P.mag,W.disp=P.disp,W.blurC=P.blurCenter,W.blurE=P.blurEdge,W.frost=P.frost,W.rim=P.rim,W.caustic=P.caustic,W.inner=P.inner,W.topRefl=P.topRefl,W.shOp=P.shadowOpacity,W.shSoft=P.shadowSoftness,W.shOff=P.shadowOffset,W.stretch[0]=P.stretchX,W.stretch[1]=P.stretchY,W.shift[0]=P.shiftX,W.shift[1]=0,Mr(W.frostCenter,P.frostCenter??z.frostCenter),Mr(W.frostEdge,P.frostEdge??z.frostEdge),(v||!p.surface)&&(p.surface=getComputedStyle(p.canvas).getPropertyValue("--glass-surface").trim()||z.surface),Mr(W.surface,p.surface.startsWith("#")?p.surface:z.surface),W.lensOn=P.visible===!1?0:1,W.fgHide=U.fgUnderLens??0,p.lensX=P.x,p.lensY=P.y,p.lensHx=P.visible===!1?0:P.hx*P.stretchX,p.lensHy=P.visible===!1?0:P.hy*P.stretchY,X(p,U),oe(p),p.renders++,p.renderMs+=performance.now()-x}let ie=0;function le(p){y=0;let v=ie?Math.min((p-ie)/1e3,1/30):1/60;ie=p;let x=A.active?1:0,U=A.mix;A.mix=g.matches?x:A.mix+(x-A.mix)*Math.min(1,v*6),Math.abs(A.mix-x)<.002&&(A.mix=x);let O=A.moved||A.mix!==U;A.moved=!1;let z=A.mix!==x;for(let F of u){let N=F.spec(),P=N.step?.(v,g.matches)??!1;if(P&&(z=!0),!F.visible)continue;let W=ee(F,N,v,g.matches);if(W.moving&&(z=!0),P||F.dirty||N.alwaysRender){let he=F.dirty;F.dirty=!1,ne(F,he),N.alwaysRender&&(z=!0)}else if(O&&F.devW>0){let he=F.spec();(he.cursorLight&&X(F,he)||W.changed)&&oe(F)}else W.changed&&F.devW>0&&oe(F)}z?y=requestAnimationFrame(le):ie=0}return h(),{async createView(p,v){let x={canvas:p,ctx:p.getContext("2d",{willReadFrequently:!1}),spec:v,bgCanvas:ja(),fgCanvas:ja(),bgTex:null,fgTex:null,u:fi(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return u.add(x),T.observe(p),H(x,v()),h(),{invalidate:()=>{x.dirty=!0,h()},stats:()=>({renders:x.renders,ms:x.renderMs}),dispose:()=>{u.delete(x),T.unobserve(p),n.deleteTexture(x.bgTex),n.deleteTexture(x.fgTex)}}}}}var Sr=null;function Ja(){return Sr??(Sr=gi()),Sr}var Wn=60,To=51,Vo=(Wn-To)/2,yt={x:60,top:50,bottom:130},qo=new Map,Yo=new Map,Ro=t=>t.closest("[aria-checked]")||t,bi=t=>`${Ro(t).dataset.act||""}|${Ro(t).getAttribute("aria-label")||""}|${t.querySelector("input")?.getAttribute("name")||""}`,Za=t=>(Ro(t).getAttribute("aria-checked")??String(!!t.querySelector("input")?.checked))==="true",Er=(t,e,n)=>"#"+[0,2,4].map(s=>Math.round(parseInt(t.slice(1+s,3+s),16)*(1-n)+parseInt(e.slice(1+s,3+s),16)*n).toString(16).padStart(2,"0")).join(""),Tr={c:"#ffe81a",e:"#d9a800"},Rr={c:"#2f7bff",e:"#0430c8"};function vi(t,e,n,s,a,r,i){t.save(),t.beginPath(),t.roundRect(e,n-a/2,s,a,a/2),t.clip();let l=t.createRadialGradient(r,n,a*.35,r,n,s*.5);l.addColorStop(0,i+"66"),l.addColorStop(.5,i+"22"),l.addColorStop(1,i+"00"),t.fillStyle=l,t.fillRect(e,n-a/2,s,a),t.restore()}function xi(t,e,n,s,a){if(!(a<=0)){t.save(),t.globalAlpha=a,t.strokeStyle=t.fillStyle="#ffffff",t.lineCap="round",t.lineWidth=s*.22,t.beginPath(),t.arc(e,n,s*.42,0,Math.PI*2),t.fill();for(let r=0;r<8;r++){let i=r*Math.PI/4;t.beginPath(),t.moveTo(e+Math.cos(i)*s*.68,n+Math.sin(i)*s*.68),t.lineTo(e+Math.cos(i)*s,n+Math.sin(i)*s),t.stroke()}t.restore()}}function wi(t,e,n,s,a){if(a<=0)return;t.save(),t.globalAlpha=a,t.fillStyle="#ffffff",t.beginPath(),t.arc(e-s*.12,n+s*.06,s*.74,0,Math.PI*2),t.fill(),t.globalCompositeOperation="destination-out",t.beginPath(),t.arc(e+s*.26,n-s*.24,s*.6,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-over";let r=e+s*.62,i=n-s*.55,l=s*.26;t.beginPath(),t.moveTo(r,i-l),t.quadraticCurveTo(r,i,r+l,i),t.quadraticCurveTo(r,i,r,i+l),t.quadraticCurveTo(r,i,r-l,i),t.quadraticCurveTo(r,i,r,i-l),t.fill(),t.restore()}function yi(t){return"#"+(t.match(/[\d.]+/g)||[]).map(Number).slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,"0")).join("")}function _i(t){for(let e=t.parentElement;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor,s=n.match(/[\d.]+/g);if(s&&(s.length<4||+s[3]>.6))return n}return getComputedStyle(document.body).backgroundColor}var Mi=t=>{let[e,n,s]=(t.match(/[\d.]+/g)||[]).map(Number);return .299*e+.587*n+.114*s>140};function Si(t,e){let n=t.offsetWidth,s=t.offsetHeight,a=s/Wn,r=n/a,i=t.matches(".bas-cf-ceu"),l=Math.min(r*(i?.62:.59),r-Vo*2-8),f=r-l-Vo*2,m=bi(t),u=()=>Za(t),g={x:qo.has(m)?qo.get(m):u()?1:0,v:0},y={x:0,v:0},h=!1,T=null,I=null,H=0,A=!1,C=_i(t);t.setAttribute("data-glass-tema",Mi(C)?"light":"dark"),t.style.setProperty("--glass-surface",yi(C));let S=document.createElement("canvas");S.setAttribute("data-glass-sw",""),S.setAttribute("aria-hidden","true"),S.style.cssText=`position:absolute;pointer-events:none;z-index:2;left:${-yt.x*a}px;top:${-yt.top*a}px;width:${(r+yt.x*2)*a}px;height:${(Wn+yt.top+yt.bottom)*a}px`,t.append(S);let E=null,ee=!1;Promise.resolve(Ja()).then(v=>v.createView(S,()=>({width:(r+yt.x*2)*a,height:(Wn+yt.top+yt.bottom)*a,unit:a,cursorLight:!0,step(x,U){let O=I??(u()?1:0);if(U)return g.x=O,g.v=0,y.x=h?1:0,!1;let z=I===null&&Math.abs(g.x-O)>.08,F=I!==null?$o(g,O,40,1,x):$o(g,O,15,.7,x);qo.set(m,g.x);let N=$o(y,h||z?1:0,yr.omega,yr.zeta,x);return F||N},draw(x,U,O){if(Wa(x,{x:yt.x*a,y:(yt.top+Wn/2)*a,length:n,height:s,fillEnd:yt.x*a+n,track:i?"#d9dade":O.track,accent:e,fillOpacity:i?0:ro(g.x)}),i){let P=ro(g.x),W=(yt.x+Vo+l/2+g.x*f)*a,he=(yt.top+Wn/2)*a,be=To*a*.34;vi(x,yt.x*a,he,n,s,W,Er(Tr.c,Rr.c,P)),xi(U,W,he,be,1-P*2),wi(U,W,he,be,P*2-1)}let z={...Xa(_r,To*1.55/120),refraction:26,cornerRadius:999},F=$a(y.x,{w:l,h:To},{w:l*1.55,h:To*1.55},1,z),N=ro(g.x);return{...F,x:yt.x+Vo+l/2+g.x*f,y:yt.top+Wn/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:i?Er(Tr.c,Rr.c,N):"#ffffff",frostEdge:i?Er(Tr.e,Rr.e,N):"#e9ebef"}}}))).then(v=>{if(ee)return v.dispose();E=v,requestAnimationFrame(()=>t.setAttribute("data-glass-sw-pronto",""))}).catch(()=>S.remove());let X=()=>{h=!1,E?.invalidate()},oe=v=>v.clientX-t.getBoundingClientRect().left,ne=v=>{if(h=!0,!T&&v.button===0){T={id:v.pointerId,x0:oe(v),p0:u()?1:0,mexeu:!1,rastro:[{x:oe(v),t:v.timeStamp}]};try{t.setPointerCapture(v.pointerId)}catch{}}E?.invalidate()},ie=v=>{let x=T;if(!x||v.pointerId!==x.id)return;for(x.rastro.push({x:oe(v),t:v.timeStamp});x.rastro.length>2&&v.timeStamp-x.rastro[0].t>80;)x.rastro.shift();let U=oe(v)-x.x0;!x.mexeu&&Math.abs(U)<4||(x.mexeu=!0,I=ro(x.p0+U/(f*a)),E?.invalidate())},le=v=>{let x=T;if(!x||v.pointerId!==x.id)return;if(T=null,h=!1,!x.mexeu)return E?.invalidate();let U=I??x.p0;if(I=null,H=performance.now()+450,v.type==="pointerup"){let O=x.rastro[0],z=v.timeStamp-O.t,F=z>0&&z<=160?(oe(v)-O.x)/z:0,N=Math.abs(F)>=.11?F>0:U>.5;qo.set(m,U),N!==u()&&(A=!0,(t.querySelector("input")||Ro(t)).click())}E?.invalidate()};t.style.touchAction="pan-y",t.addEventListener("pointermove",ie),t.addEventListener("pointerup",le),t.addEventListener("pointercancel",le),t.addEventListener("click",v=>{if(A){A=!1;return}performance.now()<H&&(v.preventDefault(),v.stopImmediatePropagation())},!0);let p=new MutationObserver(()=>E?.invalidate());p.observe(Ro(t),{attributes:!0,attributeFilter:["aria-checked"]}),t.addEventListener("pointerdown",ne),t.addEventListener("change",()=>E?.invalidate()),addEventListener("pointerup",X),addEventListener("pointercancel",X),Yo.set(t,()=>{ee=!0,E?.dispose(),p.disconnect(),removeEventListener("pointerup",X),removeEventListener("pointercancel",X),S.remove()})}function Qa(t){for(let[e,n]of[...Yo])e.isConnected||(n(),Yo.delete(e));if(!(typeof WebGL2RenderingContext>"u"))for(let e of document.querySelectorAll(t)){if(Yo.has(e)||!e.offsetHeight||e.closest("[data-glass-skip]"))continue;let n=e.matches("button, .bas-cf-ceu")?e:e.querySelector("span");if(!n)continue;let s=getComputedStyle(n).getPropertyValue("--glass-sw-on").trim();if(!s){let a=getComputedStyle(n);s=Za(e)?(a.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g)||[]).pop()||a.backgroundColor:getComputedStyle(document.documentElement).getPropertyValue("--bas-tom-1").trim()||"#1F45FF"}Si(e,s)}}var Ne={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Ei=120,Ti=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ri=`#version 300 es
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
}`,jo=.19;function ki(t,e,n,s){let a=l=>l*t*Math.exp(-l/n)+e*Math.exp(-2*l/n);if(t*n/Math.E+e*Math.exp(-96/n)<jo)return 0;if(a(s)>=jo)return s;let r=Math.min(n,s);if(a(r)<jo)return r;let i=s;for(let l=0;l<24;l++){let f=(r+i)/2;a(f)>=jo?r=f:i=f}return i}var ao;function ts(){if(ao!==void 0)return ao;ao=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement("canvas"),s=n.getContext("2d");if(!e||!s)return null;let a=(u,g)=>{let y=e.createShader(u);return y?(e.shaderSource(y,g),e.compileShader(y),y):null},r=a(e.VERTEX_SHADER,Ti),i=a(e.FRAGMENT_SHADER,Ri),l=e.createProgram();if(!r||!i||!l)return null;if(e.attachShader(l,r),e.attachShader(l,i),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(let u of[r,i])e.getShaderParameter(u,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(u));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let f=e.getAttribLocation(l,"aPos");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(l,"uPage"),0);let m={};for(let u of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])m[u]=e.getUniformLocation(l,u);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{so?.end(),ao=null}),ao={canvas:t,gl:e,at:m,tex:null,tw:0,th:0,picture:n,ctx:s},ao}var so=null,kr=t=>t*t*(3-2*t);function ns(t,e,n,s){if(!Ko())return null;let a=zn(),r=ts();if(!a||!r)return null;let{canvas:i,gl:l,at:f,picture:m,ctx:u}=r,g=Math.max(120,e.span??Ne.span),y=g*Ne.reach,h=Math.max(0,Math.floor(t.x-y)),T=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-y)),I=Math.min(innerWidth,Math.ceil(t.x+y)),H=Math.min(innerHeight,Math.ceil(t.y+y)),A=I-h,C=H-T;if(A<8||C<8)return null;let S=Math.min(2,devicePixelRatio||1),E=so?.gather??0;so?.end();let ee=ge=>ge.hasAttribute("data-glass-skip")||!!e.skip?.(ge),X=!1,oe=()=>{X=!1,u.setTransform(S,0,0,S,0,0),u.fillStyle=no(document.body),u.fillRect(0,0,A,C),_o(u,document.body,{origin:{left:h,top:T},region:{left:h,top:T,right:I,bottom:H},skip:ee,onStale:()=>{X=!0}}),l.texSubImage2D(l.TEXTURE_2D,0,0,0,l.RGBA,l.UNSIGNED_BYTE,m),l.generateMipmap(l.TEXTURE_2D)},ne=()=>document.getAnimations().some(ge=>{if(ge.playState!=="running")return!1;let me=ge.effect?.target;if(!me)return!1;for(let et=me;et;et=et.parentElement)if(ee(et))return!1;let ke=me.getBoundingClientRect();return ke.width>0&&ke.height>0&&ke.right>h&&ke.left<I&&ke.bottom>T&&ke.top<H});m.width=Math.round(A*S),m.height=Math.round(C*S),i.width=m.width,i.height=m.height,i.style.left=`${h}px`,i.style.top=`${T}px`,i.style.width=`${A}px`,i.style.height=`${C}px`,l.viewport(0,0,i.width,i.height),l.activeTexture(l.TEXTURE0),!r.tex||r.tw!==m.width||r.th!==m.height?(r.tex&&l.deleteTexture(r.tex),r.tex=l.createTexture(),l.bindTexture(l.TEXTURE_2D,r.tex),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texStorage2D(l.TEXTURE_2D,Math.floor(Math.log2(Math.max(m.width,m.height)))+1,l.RGBA8,m.width,m.height),r.tw=m.width,r.th=m.height):l.bindTexture(l.TEXTURE_2D,r.tex),oe();let ie=performance.now(),le=Z(g/600,.25,1),p=.5*y/Math.sqrt(Ne.tight);l.uniform2f(f.uRes,A,C),l.uniform1f(f.uDpr,S),l.uniform2f(f.uO,t.x-h,t.y-T),l.uniform1f(f.uSpan,g),l.uniform1f(f.uReach,y),l.uniform1f(f.uScale,le),l.uniform1f(f.uWidth,p);let v=Ne.pull,x=Ne.falloff*g,U=(e.haze??Ne.haze)*le;l.uniform2f(f.uLean,v,Ne.falloff),l.uniform4f(f.uWave,e.haze??Ne.haze,Ne.crest,Ne.trough,Ne.wake),l.uniform1f(f.uSplit,Ne.split);let O=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,z=Math.max(0,e.soft??0),F="",N=()=>{let ge=e.keep?.getBoundingClientRect(),me=ge?`${ge.left},${ge.top},${ge.width},${ge.height}`:"";if(!ge||me===F)return;F=me,l.uniform4f(f.uKeep,ge.left+ge.width/2-h,ge.top+ge.height/2-T,ge.width/2,ge.height/2),l.uniform1f(f.uKeepR,Math.min(ge.width/2,ge.height/2,O));let ke=e.keep instanceof HTMLElement&&e.keep.offsetWidth?ge.width/e.keep.offsetWidth:1;l.uniform1f(f.uKeepSoft,z*ke)};l.uniform4f(f.uKeep,0,0,0,0),l.uniform1f(f.uKeepR,0),l.uniform1f(f.uKeepSoft,0),N();let P=performance.now(),W=!1,he=()=>{},be=()=>{W||(W=!0,he(),removeEventListener("scroll",Pe,{capture:!0}),removeEventListener("resize",be),i.remove(),so===Ae&&(so=null))},Pe=()=>{s?.()||be()},Ae={end:be,gather:E};so=Ae;let Ve=!0,Qe=()=>{if(W)return!1;let ge=performance.now();s?.()||(X?oe():ge-ie>=Ei&&(ie=ge,ne()&&oe())),e.keep?.isConnected&&!s?.()&&N();let me=n(ge-P,E,y);if(!me)return be(),!1;Ae.gather=me.gather;let ke=me.ring>0?y:ki(Math.abs(me.gather)*v,Math.abs(me.haze)*U,x,y);if(ke<=0)return Ve||(Ve=!0,l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT)),!0;Ve=!1,l.uniform1f(f.uGather,me.gather),l.uniform1f(f.uHaze,me.haze),l.uniform1f(f.uFront,me.front),l.uniform1f(f.uRing,me.ring),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT);let et=Math.max(0,Math.floor((t.x-h-ke-1)*S)),_t=Math.min(i.width,Math.ceil((t.x-h+ke+1)*S)),ue=Math.max(0,Math.floor((t.y-T-ke-1)*S)),Ht=Math.min(i.height,Math.ceil((t.y-T+ke+1)*S)),G=_t-et<i.width||Ht-ue<i.height;return G&&(l.enable(l.SCISSOR_TEST),l.scissor(et,i.height-Ht,Math.max(0,_t-et),Math.max(0,Ht-ue))),l.drawArrays(l.TRIANGLES,0,3),G&&l.disable(l.SCISSOR_TEST),!0};return addEventListener("scroll",Pe,{capture:!0,passive:!0}),addEventListener("resize",be),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),document.body.appendChild(i),he=a.drive(Qe),{end:be,canvas:i}}function Ko(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!zn()&&!!ts()}function os(t,e={}){let n=1,s=ns(t,e,(a,r,i)=>{if(a<Ne.in){let y=a/Ne.in;return n=r+(1-r)*kr(y)*y,{gather:n,haze:n,front:0,ring:0}}let l=a-Ne.in,f=Z(l/Ne.run);if(f>=1)return null;let m=n*Math.max(0,1-l/Ne.release)**2,u=(Ne.peek+(1-Ne.peek)*(1-(1-f)**2.4))*i,g=(1-f)**1.2*kr(Z(l/Ne.ramp))*kr(Z(l/Ne.ringIn));return{gather:m,haze:m,front:u,ring:g}});return s&&s.end}var es=2;function rs(t,e={}){let n=0,s=0,a=0,r=0,i=!1,l=ns(t,e,(f,m,u)=>({gather:n,haze:s,front:a*u,ring:r}),()=>i);return l&&{lean:(f,m=f)=>{n=Z(f,0,es),s=Z(m)},ripple:(f,m)=>{a=Z(f),r=Z(m,0,es)},still:()=>{i=!0},end:l.end,canvas:l.canvas}}Xt.on=!1;we.__e=t=>console.error("[vidro]",t);var kn=new Map,is=new WeakMap,as=new WeakMap;function ls(t){let e=[],n={nodeType:1,parentNode:t,ownerDocument:document,namespaceURI:t.namespaceURI,get firstChild(){return e[0]??null},get childNodes(){return e},insertBefore(s,a){let r=a?e.indexOf(a):-1;if(r>=0)e.splice(r,0,s),t.insertBefore(s,a);else{let i=e[e.length-1];t.insertBefore(s,i?i.nextSibling:t.firstChild),e.push(s)}return s},appendChild(s){return n.insertBefore(s,null)},removeChild(s){let a=e.indexOf(s);return a>=0&&e.splice(a,1),s.remove(),s},contains:s=>e.includes(s)};return n}function Lr(t,e={}){if(kn.has(t))return;t.setAttribute("data-glass-host","");let n=ls(t);Zn(vo(Oa,e),n);for(let s of[...t.children])s.tagName==="STYLE"&&s.getAttribute("href")==="liquid-glass"&&s.remove();kn.set(t,n),is.set(t,e)}function Ar(t){let e=kn.get(t);e&&(Zn(null,e),kn.delete(t))}function Cr(){let t=performance.now();for(let e of[...kn.keys()]){if(!e.isConnected||"glassReady"in e.dataset||t-(as.get(e)??-1e9)<1500)continue;let n=e.getBoundingClientRect();if(n.width<2||n.height<2||n.bottom<0||n.top>innerHeight||n.right<0||n.left>innerWidth)continue;let s=is.get(e)??{};s.material!=="tinted"&&(as.set(e,t),Ar(e),Lr(e,s))}}function Ci(){for(let t of[...kn.keys()])t.isConnected||Ar(t)}var io=new Map,Br=["aria-pressed","aria-selected","aria-checked"],us=t=>{let e=t.previousElementSibling;return e instanceof HTMLInputElement?e.checked:t.classList.contains("on")||Br.some(n=>t.getAttribute(n)==="true")},Pr=t=>[...t.querySelectorAll(":scope > button, :scope > label > span")],ss=t=>`${t.className}|${t.getAttribute("aria-label")}|${Pr(t).map(e=>e.dataset.act+":"+e.dataset.v).join()}`;function Jo(t){let e=io.get(t);if(!e)return;let n=e.ops.findIndex(us);e.ops.forEach((s,a)=>{for(let r of["background","box-shadow","backdrop-filter","-webkit-backdrop-filter"])a===n?s.style.setProperty(r,"none","important"):s.style.removeProperty(r);a===n?s.style.setProperty("border-color","transparent","important"):s.style.removeProperty("border-color")}),n<0?e.marca.remove():e.marca.parentElement!==e.ops[n]&&e.ops[n].prepend(e.marca),Zn(vo(Ua,{value:n}),e.pai)}function Li(t){let e=Pr(t),n=e.find(us);if(io.has(t)||e.length<2||!n||!n.offsetWidth)return;let s=getComputedStyle(n),a=document.createElement("span");a.setAttribute("data-glass-highlight",""),a.setAttribute("aria-hidden","true");let r=parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=="none"?`inset 0 0 0 ${s.borderTopWidth} ${s.borderTopColor}`:"";a.style.cssText=`background:${s.background};box-shadow:${[s.boxShadow==="none"?"":s.boxShadow,r].filter(Boolean).join(",")||"none"}`,t.setAttribute("data-glass-abas","");for(let f of e)f.setAttribute("data-glass-op","");let i=getComputedStyle(e.find(f=>f!==n)).color;t.style.setProperty("--glass-op",i),(i.match(/[\d.]+/g)||[]).slice(0,3).every(f=>+f>180)&&t.style.setProperty("--glass-op-clara","1");let l=new MutationObserver(()=>Jo(t));io.set(t,{pai:ls(t),marca:a,ops:e,olho:l}),Jo(t),l.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class",...Br]}),t.addEventListener("change",()=>Jo(t))}function Ai(t){for(let[e,n]of[...io]){if(e.isConnected)continue;let s=ss(e),a=n.ops.every(r=>r.dataset.act)?[...document.querySelectorAll(t)].find(r=>!io.has(r)&&ss(r)===s):null;if(!a){n.olho.disconnect(),Zn(null,n.pai),io.delete(e);continue}Pr(a).forEach((r,i)=>{let l=n.ops[i];l.className=r.className;for(let f of Br)r.hasAttribute(f)?l.setAttribute(f,r.getAttribute(f)):l.removeAttribute(f)}),a.replaceWith(e),Jo(e)}}function Bi(t,e,n="",s=""){if(!document.getElementById("lg-css")){let u=document.createElement("style");u.id="lg-css",u.textContent=xr,document.head.append(u)}let a=()=>{if(n&&(Ai(n),document.querySelectorAll(n).forEach(Li)),Ci(),s)try{Qa(s)}catch(u){console.error("[vidro]",u)}for(let u of document.querySelectorAll(t)){if(kn.has(u)||u.closest("[data-glass-skip]"))continue;let g=e(u);g&&Lr(u,g)}i()},r=0,i=()=>{clearTimeout(r),r=window.setTimeout(()=>{for(let u of kn.keys())u.dispatchEvent(new Event("glass-measure"));Cr()},350)},l=!1,f=u=>u.nodeName==="CANVAS"||u.nodeName==="STYLE"||u instanceof Element&&u.hasAttribute("data-glass-highlight"),m=()=>{l||(l=!0,requestAnimationFrame(()=>{l=!1,a()}))};new MutationObserver(u=>{u.every(g=>[...g.addedNodes,...g.removedNodes].every(f))||m()}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("animationend",m,{capture:!0}),a();for(let u of[1200,3e3,6e3])setTimeout(Cr,u);addEventListener("scroll",i,{passive:!0,capture:!0})}var cs=t=>t.hasAttribute("data-glass-sw-pronto");function Pi(t){if(!Ko())return 0;let e=t.getBoundingClientRect(),n=t.parentElement||t;return setTimeout(()=>{t.isConnected&&os({x:e.left+e.width/2,y:e.top+e.height/2},{skip:s=>s===n||cs(s),haze:40})},40),220}function Fi(t,e,n){if(!Ko())return!1;let s=rs({x:t,y:e},{skip:cs});if(!s)return!1;let a=r=>r*r*(3-2*r);return requestAnimationFrame(()=>requestAnimationFrame(()=>{s.still(),n?.();let r=performance.now(),i=Ne.run,l=f=>{let m=Math.min(1,(f-r)/i);s.ripple(Ne.peek+(1-Ne.peek)*(1-(1-m)**2.4),(1-m)**1.2*a(Math.min(1,(f-r)/Ne.ramp))),m<1?requestAnimationFrame(l):s.end()};requestAnimationFrame(l)})),!0}window.LiquidGlass={iniciar:Bi,ligar:Lr,desligar:Ar,reavivar:Cr,chegar:Pi,onda:Fi};})();
