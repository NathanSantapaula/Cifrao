(()=>{var ge,Br,ja,En,zo,Eo,Ar,Mo,Pr,Xo,Wo,Ka,co=Symbol.for("pv"),To={},Ro=[],Ja=/^m(i|n|o|s|text|space)$/,$o=Array.isArray,Vo=Ro.slice,Nn=Object.assign;function Dn(t){t&&t.parentNode&&t.remove()}function fo(t,e,n){var s,r,a,i={},d=arguments.length;for(a in e)a=="key"?s=e[a]:a=="ref"&&typeof t!="function"?r=e[a]:i[a]=e[a];return d>2&&(i.children=d>3?Vo.call(arguments,2):n),uo(t,i,s,r,null)}function uo(t,e,n,s,r){var a={type:t,props:e,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:co,__v:r||++Br,__i:-1,__u:0};return!r&&ge.vnode&&ge.vnode(a),a}function Dt(t){return t.children}function Tn(t,e){this.props=t,this.context=e,this.__g=0}function On(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&On(t.__,t.__i+1)}function Cr(t){(8&t.__g||(t.__g|=8,En.push(t),Eo++))&&zo==ge.debounceRendering||((zo=ge.debounceRendering)||queueMicrotask)(Fr)}function Fr(){try{for(var t,e,n,s,r,a,i,d=1;En.length;)if(ge.__k&&ge.__k(),En.length>d&&En.sort(Ar),t=En.shift(),d=En.length,t&&8&t.__g&&(r=t.__P)&&(s=(e=t.__v).__e,a=[],i=[],(n=Nn({constructor:co},e)).__v=e.__v+1,ge.vnode&&ge.vnode(n),Yo(r,n,e,t.__n,r.namespaceURI,32&e.__u?[s]:null,a,s||On(e),32&e.__u,i),n.__v=e.__v,n.__.__k[n.__i]=n,Gr(a,n,i),e.__=e.__e=null,n.__e!=s))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(h){return h&&(n.__e=h.__e)})}finally{(Eo=En.length)&&(zo||queueMicrotask)(Fr)}}function Dr(t,e,n,s,r,a,i,d,h,b,u){var g,y,f,T,O,G,A,L=s.__k||Ro;for($o(e)||(e=[e]),h=Za(n,e,L,h,G=e.length),g=0;g<G;g++)(f=n.__k[g])!=null&&(y=~f.__i&&L[f.__i]||To,f.__i=g,A=Yo(t,f,y,r,a,i,d,h,b,u),T=f.__e,(y.ref!=f.ref||8&y.__u)&&(y.ref&&jo(y.ref,null,f,y),f.ref&&u.push(f.ref,f.__c||T,f)),O=O||T,!(4&f.__u)||f.__v&&h&&h==y.__e&&typeof f.type=="function"?typeof f.type=="function"&&A!==void 0?h=A:T&&(h=T.nextSibling):h=Nr(f,h,t,!y.__v),y.__&&(y.__=y.__e=null),f.__u&=-21);return n.__e=O,h}function Za(t,e,n,s,r){var a,i,d,h,b,u,g,y,f,T=n.length,O=T,G=0,A=0,L=t.__k=Array(r);for(a=0;a<r;a++)(i=e[a])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=L[a]=uo(null,i):$o(i)?i=L[a]=uo(Dt,{children:i}):i.constructor===co&&i.__b?i=L[a]=uo(i.type,i.props,i.key,i.ref,i.__v):L[a]=i,h=a+G,i.__=t,i.__b=t.__b+1,d=null,~(b=i.__i=Qa(i,n,h,O))&&(O--,(d=n[b])&&(d.__u|=2)),d&&d.__v?(i.__u|=16,b==h-1?G--:b==h+1?G++:b!=h&&(b>h?G--:G++,A=1)):(~b||(r>T?G--:r<T&&G++),typeof i.type!="function"&&(i.__u|=4))):L[a]=null;if(A){for(u=[],g=[],a=0;a<r;a++)if((i=L[a])&&16&i.__u){for(G=0,y=u.length;G<y;)u[f=G+y>>1]<i.__i?G=f+1:y=f;u[G]=i.__i,g[a]=G+1}for(G=u.length;a--;)g[a]&&(g[a]==G?G--:L[a].__u|=4)}if(O)for(a=0;a<T;a++)!(d=n[a])||2&d.__u||(d.__e==s&&(s=On(d)),Ko(d,d));return s}function Nr(t,e,n,s){var r,a,i,d,h;if(typeof t.type=="function"){if(t.props.__P)return e;if(r=t.__k)for(a=0;a<r.length;a++)(i=r[a])&&(i.__=t,e=Nr(i,e,n,!1));return e}for(e&&!e.parentNode&&(e=On(t))&&!e.parentNode&&(e=null),d=t.__e,h=e;h&&h.nodeType==8;)h=h.nextSibling;for(d!=h&&(!s&&n.moveBefore&&d.parentNode?n.moveBefore(d,e):n.insertBefore(d,e||null)),e=d;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function qo(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&($o(t)?t.some(function(n){qo(n,e)}):e.push(t)),e}function Qa(t,e,n,s){var r,a=t.key,i=t.type,d=e[n],h=d&&!(2&d.__u);if(d===null&&a==null||h&&a==d.key&&i==d.type)return n;if(s>(h?1:0)){for(r=n-1;r>=0;r--)if((d=e[r])&&!(2&d.__u)&&a==d.key&&i==d.type)return r;for(r=n+1;r<e.length;r++)if((d=e[r])&&!(2&d.__u)&&a==d.key&&i==d.type)return r}return-1}function Lr(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function _o(t,e,n,s,r){var a,i;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(e in s)n&&e in n||Lr(t.style,e);if(n)for(e in n)s&&n[e]===s[e]||Lr(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof s=="function"||(i=Wo[e]||(Wo[e]=es(e)),(t.__a||(t.__a={}))[e]=Xo,a=e!=(e=e.replace(Pr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,i,a):t.removeEventListener(e,i,a));else{if(r=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function es(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[Mo]==null)e[Mo]=Xo++;else if(e[Mo]<this.__a[t])return;return n(ge.event?ge.event(e):e)}}}function Yo(t,e,n,s,r,a,i,d,h,b){var u,g,y,f,T,O,G,A,L,S,M,Q,V,se,te,ie,ue,m,E=e.type;if(e.constructor!==co)return null;128&n.__u&&(h=32&n.__u,u=n.__c.__z)&&(e.__u|=h,g=a=[],u.nodeType==8?d=So(u,a):a.push(u),d=a[0]||d),(u=ge.__b)&&u(e);e:if(typeof E=="function"){y=i.length;try{if(A=e.props,L=(u=E.prototype)&&u.render,S=(u=E.contextType)&&s[u.__c],M=u?S?S.props.value:u.__:s,(f=n.__c)?(e.__c=f,2&f.__g&&(f.__g|=1)):(L?e.__c=f=new E(A,M):(e.__c=f=new Tn(A,M),f.constructor=E,f.render=ns),S&&S.sub(f),f.state||(f.state={}),f.__n=s,f.__g|=8,f.__h=[],f.__k=[]),L&&(f.__s||(f.__s=f.state),E.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=Nn({},f.__s)),Nn(f.__s,E.getDerivedStateFromProps(A,f.__s)))),T=f.props,O=f.state,f.__v=e,n.__c){if(A!==T&&L&&!E.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(A,M),e.__v==n.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(A,f.__s,M)===!1){e.__v!=n.__v&&(f.props=A,f.state=f.__s,f.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(_){_&&(_.__=e)}),Ro.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&i.push(f),d=On(n);break e}f.componentWillUpdate&&f.componentWillUpdate(A,f.__s,M),L&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(T,O,G)})}else L&&!E.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),L&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=M,f.props=A,f.__P=t,f.__g&=-5,Q=ge.__r,V=L?1:25;do f.__g&=-9,Q&&Q(e),u=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&--V);L&&(Ro.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(s=Nn({},s,f.getChildContext())),L&&n.__c&&f.getSnapshotBeforeUpdate&&(G=f.getSnapshotBeforeUpdate(T,O)),se=u&&u.type===Dt&&u.key==null?u.props.children:u,A.__P&&(u=d,r=(t=A.__P).namespaceURI,h=a=null,n.props&&n.props.__P!=t&&(n.__k.some(function(_){_&&Ko(_,_)}),n.__k=null),d=n.__k&&On(n,0)),d=Dr(t,se,e,n,s,r,a,i,d,h,b),A.__P&&(e.__e=null,d=u),e.__u&=-161,g&&g.some(Dn),f.__h.length&&i.push(f),1&f.__g&&(f.__g&=-4)}catch(_){if(i.length=y,e.__v=null,h||a)if(_&&_.then){if(e.__u|=128|h,a){for(~(ue=a.indexOf(d||void 0))||(ue=a.length);(m=a[ue-1])&&m.nodeType==8;)ue--;for(;ue<a.length;ue++)if(m=a[ue])if(a[ue]=null,te){if(m==ie)break}else{if(m.nodeType!=8)break;m.data.startsWith("$s")&&(ie=So(te=m))}}if(!te){for(;d&&d.nodeType==8&&d.nextSibling;)d=d.nextSibling;te=d}(u=So(te=e.__c.__z||(e.__c.__z=te)))?(e.__e=te,d=u):e.__e=d,d=d&&d.nextSibling}else a&&a.some(Dn);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(X){X&&(X.__=e)}),_&&_.then||Or(e),(u=n.__c)&&u.__v!=e&&((e.__c=u).__v=e),ge.__e(_,e,n)}}else d=e.__e=ts(n.__e,e,n,s,r,a,i,h,b,t);return(u=ge.diffed)&&u(e),d}function So(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Or(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Or))}function Gr(t,e,n){for(var s=0;s<n.length;)jo(n[s++],n[s++],n[s++]);ge.__c&&ge.__c(e,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(a){a.call(r)})}catch(a){ge.__e(a,r.__v)}})}function ts(t,e,n,s,r,a,i,d,h,b){var u,g,y,f,T,O,G,A,L=n.props||To,S=e.props,M=e.type;if(M=="svg"?r="http://www.w3.org/2000/svg":M=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),a){for(u=0;u<a.length;u++)if((T=a[u])&&(M?T.localName==M:T.nodeType==3)){t=T,a[u]=null;break}}if(!t){if(A=b.ownerDocument||document,!M)return A.createTextNode(S);t=A.createElementNS(r,M,S.is?S:b),d&&(ge.__m&&ge.__m(e,a),d=!1),a=null}if(M){if(b=M=="template"&&t.content||t,a=M=="textarea"&&S.defaultValue!=null?null:a&&Vo.call(b.childNodes),!d&&a)for(L={},u=0;u<t.attributes.length;u++)L[(T=t.attributes[u]).name]=T.value;for(u in L)T=L[u],u=="dangerouslySetInnerHTML"?y=T:u=="children"||u in S||u=="value"&&"defaultValue"in S||u=="checked"&&"defaultChecked"in S||_o(t,u,null,T,r);for(u in S)T=S[u],u=="children"?f=T:u=="dangerouslySetInnerHTML"?g=T:u=="value"?O=T:u=="checked"?G=T:d&&typeof T!="function"||L[u]===T||_o(t,u,T,L[u],r);g?(d||y&&(g.__html==y.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),e.__k=[]):(y&&(t.textContent=""),(M=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&Ja.test(M))&&(r="http://www.w3.org/1999/xhtml"),Dr(b,f,e,n,s,r,a,i,a?a[0]:n.__k&&On(n,0),d,h),a&&a.some(Dn)),d&&M!="textarea"||(u="value",M=="progress"&&O==null?t.removeAttribute(u):O==null||O===t[u]&&(M!="progress"||O)||_o(t,u,O,L[u],r),u="checked",G!=null&&G!=t[u]&&_o(t,u,G,L[u],r))}else L===S||d&&t.data==S||(t.data=S);return t}function jo(t,e,n,s){try{typeof t=="function"?e?e.__x=t(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(r){ge.__e(r,n)}}function Ko(t,e,n){var s,r,a,i;if(ge.unmount&&ge.unmount(t),!(s=t.ref)||s.current&&s.current!=t.__e||jo(s,null,e,t),s=t.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(d){ge.__e(d,e)}s.__P=s.__n=null}if(s=t.__k)for(i=0;i<s.length;i++)s[i]&&Ko(s[i],e,typeof t.type!="function"||n&&!t.props.__P);n||((s=t.__c)&&(s=s.__z)&&(r=So(s,a=[]))&&(s==t.__e&&a.some(Dn),Dn(r),Dn(s)),Dn(t.__e)),t.__e=t.__c=t.__=null}function ns(t,e,n){return this.constructor(t,n)}function jn(t,e){var n,s,r,a;ge.__&&ge.__(t,e),e.nodeType==9&&(e=e.documentElement),s=(n=t&&32&t.__u)?null:e.__k,e.__k=uo(Dt,{children:[t]}),r=[],a=[],Yo(e,e.__k,s||To,To,e.namespaceURI,s?null:e.firstChild?Vo.call(e.childNodes):null,r,s?s.__e:e.firstChild,n,a),Gr(r,e.__k,a),e.__k.props.children=null}ge={__e:function(t,e,n,s){for(var r,a,i;e=e.__;)if((r=e.__c)&&(e=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((i=(a=r.constructor)&&a.getDerivedStateFromError)&&r.setState(a.getDerivedStateFromError(t)),r.componentDidCatch&&(r.componentDidCatch(t,s||{}),i=1),i&&8&r.__g)return void(r.__g|=2)}catch(d){t=d}}throw Eo=0,t}},Br=0,ja=function(t){return t!=null&&t.constructor===co},Tn.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=Nn({},this.state)),typeof t=="function"&&(t=t(Nn({},n),this.props)),t&&(Nn(n,t),this.__v&&(e&&this.__k.push(e),Cr(this)))},Tn.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),Cr(this))},Tn.prototype.render=Dt,En=[],Eo=0,Ar=function(t,e){return t.__v.__b-e.__v.__b},Mo=Symbol(),Pr=/(PointerCapture)$|Capture$/i,Xo=0,Wo={},Ka=0;var Vr,Gn,Ir,os=Object.is,Jo=0,qr=[],ko=[],ht=ge,Hr=ht.__r,Ur=ht.diffed,zr=ht.__c,Wr=ht.unmount;function Yr(t){var e=Vr++;ht.__h&&ht.__h(Gn,e,Jo||t),Jo=0;var n=Gn.__H||(Gn.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function mn(t,e){var n=Yr(3);!ht.__s&&Jr(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,Gn.__H.__h.push(n))}function Et(t){return Jo=5,jr(function(){return{current:t}},[])}function jr(t,e){var n=Yr(7);return Jr(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function Kr(t){for(var e,n=[],s=function(){try{ho(e)}catch(r){t?ht.__e(r,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw r},n.push(e))}};e=ko.shift();)s();ko=n}function rs(){var t;do for(Kr(1);t=qr.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(ho),e.__h.some(Zo),e.__h=[]}catch(n){e.__h=[],ht.__e(n,t.__v)}}while(ko.length)}ht.__k=Kr,ht.__r=function(t){Hr&&Hr(t);var e=t.__c,n=e.__H;n&&(Gn==e?e.__h=[]:(n.__h.some(ho),n.__h.some(Zo)),n.__h=[],n.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),Gn=e,Vr=0},ht.diffed=function(t){Ur&&Ur(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&$r(qr.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),Gn=null},ht.__c=function(t,e){e.some(function(n){try{n.__h.some(ho),n.__h=n.__h.filter(function(s){return!s.__||Zo(s)})}catch(s){n.__h=[function(){throw s}]}}),zr&&zr(t,e)},ht.unmount=function(t){Wr&&Wr(t);var e,n,s=t.__c;s&&s.__H&&(s.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,$r(ko.push(r))}else ho(r)}catch(a){e=a}}),s.__H=void 0,e&&ht.__e(e,s.__v))};var Xr=typeof requestAnimationFrame=="function";function as(t){var e=function(){clearTimeout(n),Xr&&cancelAnimationFrame(s),setTimeout(t)},n=setTimeout(e,35),s=Xr&&requestAnimationFrame(e)}function $r(t){t!=1&&Ir==ht.requestAnimationFrame||((Ir=ht.requestAnimationFrame)||as)(rs)}function ho(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function Zo(t){t.__c=t.__()}function Jr(t,e){return!t||t.length!=e.length||e.some(function(n,s){return!os(n,t[s])})}var Zr=Object.assign;var cs=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var ds=Symbol.for("react.element"),fs=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,hs=/[A-Z0-9]/g,ms=typeof document<"u";var ps=function(t){return/fil|che|rad/.test(t)};Tn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(Tn.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Qr=ge.event;ge.event=function(t){return Qr&&(t=Qr(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var gs={configurable:!0,get:function(){return this.class}},ea=ge.vnode;ge.vnode=function(t){if(typeof t.type=="string")(function(s){var r=s.props,a=s.type,i={},d=a.indexOf("-")==-1;for(var h in r){var b=r[h];if(!(h=="value"&&"defaultValue"in r&&b==null||ms&&h=="children"&&a=="noscript"||h=="class"||h=="className")){if(h=="style"&&b&&b.constructor==Object){var u=void 0;for(var g in b)typeof b[g]!="number"||cs.test(g)||(u||(u=b=Zr({},b)),b[g]+="px")}else if(h=="defaultValue"&&"value"in r&&r.value==null)h="value";else if(h=="download"&&b===!0)b="";else if(h=="translate"&&b==="no")b=!1;else if(h[0]=="o"&&h[1]=="n"){var y=h.toLowerCase();y=="ondoubleclick"?h="ondblclick":y!="onchange"||a!="input"&&a!="textarea"||ps(r.type)?y=="onfocus"?h="onfocusin":y=="onblur"&&(h="onfocusout"):y=h="oninput",y=="oninput"&&i[h=y]&&(h="oninputCapture")}else d&&h!="children"&&fs.test(h)?h=h.replace(hs,"-$&").toLowerCase():b===null&&(b=void 0);i[h]=b}}a=="select"&&(function(f,T){var O=T.defaultValue!=null?T.defaultValue:T.multiple&&Array.isArray(T.value)?T.value:null;O!=null&&(T.value=qo(f.children).forEach(function(G){G.props.selected=T.multiple?O.indexOf(G.props.value)!=-1:O==G.props.value}))})(r,i),r.class&&!r.className?(i.class=r.class,Object.defineProperty(i,"className",gs)):r.className&&(i.class=i.className=r.className),s.props=i})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=Zr({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=ds,ea&&ea(t)};var bs=["TopLeft","TopRight","BottomRight","BottomLeft"];function ta(t,e,n){let s=t.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,n/2);let r=t.borderTopLeftRadius;return!r.includes("%")&&!r.includes(" ")&&r===t.borderTopRightRadius&&r===t.borderBottomRightRadius&&r===t.borderBottomLeftRadius?Math.min(parseFloat(r)||0,e/2,n/2):bs.map(a=>{let[i="0",d=i]=t[`border${a}Radius`].split(" ");return{x:Math.max(0,In(i,e)),y:Math.max(0,In(d,n))}})}var ca=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),vs=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(n=>({x:Math.max(0,n.x-e),y:Math.max(0,n.y-e)})),po=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function pn(t,e){let n=[],s=0,r=0;for(let a=0;a<t.length;a++){let i=t[a];i==="("?s++:i===")"?s--:i===e&&s===0&&(n.push(t.slice(r,a)),r=a+1)}return n.push(t.slice(r)),n.map(a=>a.trim()).filter(Boolean)}var In=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Kn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?In(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function nr(t,e,n){let[s,r,a,i]=pn(t," ");return i?[s==="right"?e-Kn(r,e):Kn(r,e),a==="bottom"?n-Kn(i,n):Kn(i,n)]:((s==="top"||s==="bottom"||r==="left"||r==="right")&&([s,r]=[r,s]),[Kn(s,e),Kn(r,n)])}var na=new WeakMap;function Zn(t,e=""){let n=na.get(t);if(n&&n.key===e)return n.ok;let s=!1;try{let r=document.createElement("canvas");r.width=r.height=1;let a=r.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(t,0,0,1,1),a.getImageData(0,0,1,1),s=!0)}catch{}return na.set(t,{key:e,ok:s}),s}var Qo=new WeakMap;function or(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=Qo.get(t);if(!n){let s=n=new Set;Qo.set(t,s),t.addEventListener("load",()=>{Qo.delete(t),s.forEach(r=>r())},{once:!0})}return n.add(e),!1}var xs=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Co=new Map;function da(t){let e=Co.get(t);return e||(Co.size>200&&Co.clear(),e=new Image,xs(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Co.set(t,e)),e}function oa(t,e,n,s,r,a,i){let d=i.objectFit,h=r.w,b=r.h;if(d!=="fill"){let f=Math.min(r.w/n,r.h/s),T=d==="cover"?Math.max(r.w/n,r.h/s):d==="none"?1:d==="scale-down"?Math.min(1,f):f;h=n*T,b=s*T}let[u,g]=nr(i.objectPosition,r.w-h,r.h-b),y=ca(a)||h>r.w+.5||b>r.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(r.x,r.y,r.w,r.h,a),t.clip()),t.drawImage(e,r.x+u,r.y+g,h,b),y&&t.restore()}var ra=new WeakMap,aa=!1;function ws(t,e,n,s,r,a){if(aa)return;let i=`${n}|${a}|${Math.round(s.w)}x${Math.round(s.h)}`,d=ra.get(e);if(!d||d.key!==i){let h=e.cloneNode(!0),b=[e,...e.querySelectorAll("*")],u=[h,...h.querySelectorAll("*")];b.forEach((y,f)=>{let T=getComputedStyle(y),O=u[f];O.removeAttribute("class"),O.style.fill=T.fill,O.style.stroke=T.stroke,O.style.animation="none"}),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(s.w)),h.setAttribute("height",String(s.h)),h.style.color=n;let g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,d={key:i,image:g},ra.set(e,d)}or(d.image,r)&&(Zn(d.image)?t.drawImage(d.image,s.x,s.y,s.w,s.h):aa=!0)}function sa(t,e){let n=[];for(let s of t){let r=pn(s," "),a=[];for(;r.length&&/^-?[\d.]+(%|px)$/.test(r[r.length-1]);)a.unshift(r.pop());if(!r.length)continue;let i=r.join(" ").replace(/currentcolor/gi,e);a.length||n.push({color:i,at:null,px:!1});for(let d of a)n.push({color:i,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function fa(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!s)return null;let r=!!s[1],a=pn(s[3],","),i=a[0]??"",d=i.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),h=d===""&&i!=="";if(s[2]==="linear"){let T=Math.PI,O="",G=h;if(/^to\s/.test(d)){let L=/top/.test(d)?"t":/bottom/.test(d)?"b":"",S=/left/.test(d)?"l":/right/.test(d)?"r":"";L&&S?O=L+S:T={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[L||S]??Math.PI,G=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let L=parseFloat(d);T=d.endsWith("turn")?L*Math.PI*2:d.endsWith("grad")?L*Math.PI/200:d.endsWith("rad")?L:L*Math.PI/180,G=!0}let A=sa(G?a.slice(1):a,e);return A&&{kind:"linear",repeating:r,stops:A,angle:T,corner:O}}let b=h||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[u="",g="center"]=b?d.split(/\s*\bat\s+/):[],y=u.match(/-?[\d.]+(px|%)/g)??[],f=sa(b?a.slice(1):a,e);return f&&{kind:"radial",repeating:r,stops:f,circle:/circle/.test(u)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:y,at:g}}var Lo=new Map;function ys(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,s=Lo.get(n);return s||(Lo.size>300&&Lo.clear(),s=pn(e,",").map(r=>fa(r,t.color)),Lo.set(n,s)),s}function ia(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function la(t,e,n,s=1){let r=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);r[0]===null&&(r[0]=0),r[r.length-1]===null&&(r[r.length-1]=1);for(let u=1;u<r.length;u++){if(r[u]===null){let g=u;for(;r[g]===null;)g++;let y=r[u-1],f=Math.max(r[g],y);for(let T=u;T<g;T++)r[T]=y+(f-y)*(T-u+1)/(g-u+1)}r[u]=Math.max(r[u],r[u-1])}let a=[];t.forEach((u,g)=>{let y=r[g],f=t[g-1],T=t[g+1],O=!po(u.color),G=O&&!!f&&po(f.color),A=O&&!!T&&po(T.color);G&&a.push([y,ia(f.color)]),A&&a.push([y,ia(T.color)]),!G&&!A&&a.push([y,u.color])});let i=a[0][0],d=a[a.length-1][0],h=d-i;if(n&&h>1e-4){let u=Math.floor(-i/h),g=Math.ceil((s-i)/h)-u;if(g>200)return null;let y=a;a=[];for(let f=u;f<u+g;f++)for(let[T,O]of y)a.push([T+f*h,O]);i+=u*h,d=i+g*h}let b=Math.max(d-i,.02/Math.max(e,1e-6));return{from:i,to:i+b,stops:a.map(([u,g])=>[Math.min(1,Math.max(0,(u-i)/b)),g])}}function ha(t,e,n,s){if(e.kind==="linear"){let T=e.angle;if(e.corner){let V=Math.atan2(s,n);T={tr:V,br:Math.PI-V,bl:Math.PI+V,tl:-V}[e.corner]??V}let O=Math.sin(T),G=Math.cos(T),A=Math.abs(n*O)+Math.abs(s*G),L=la(e.stops,A,e.repeating);if(!L)return;let S=V=>n/2+O*A*(V-.5),M=V=>s/2-G*A*(V-.5),Q=t.createLinearGradient(S(L.from),M(L.from),S(L.to),M(L.to));for(let[V,se]of L.stops)Q.addColorStop(V,se);t.fillStyle=Q,t.fillRect(0,0,n,s);return}let[r,a]=nr(e.at,n,s),i=[Math.abs(r),Math.abs(n-r)],d=[Math.abs(a),Math.abs(s-a)],h=e.extent.startsWith("closest")?Math.min:Math.max,b=h(...i),u=h(...d);if(e.size.length?(b=In(e.size[0],n),u=e.size[1]?In(e.size[1],s):b):e.circle?b=u=e.extent.endsWith("corner")?Math.hypot(b,u):h(b,u):e.extent.endsWith("corner")&&(b*=Math.SQRT2,u*=Math.SQRT2),b<.01||u<.01)return;let g=la(e.stops,b,e.repeating,Math.hypot(Math.max(...i)/b,Math.max(...d)/u));if(!g)return;let y=Math.max(0,b*g.from),f=t.createRadialGradient(0,0,y,0,0,Math.max(b*g.to,y+.001));for(let[T,O]of g.stops)f.addColorStop(T,O);t.save(),t.translate(r,a),t.scale(1,u/b),t.fillStyle=f,t.fillRect(-r,-a*b/u,n,s*b/u),t.restore()}function _s(t,e,n,s,r){let a=ys(e),i=pn(e.backgroundSize,","),d=pn(e.backgroundPosition,","),h=pn(e.backgroundRepeat,",");for(let b=a.length-1;b>=0;b--){let u=a[b];if(!u)continue;let g=null,y=n.w,f=n.h;if(u.kind==="url"){if(g=da(u.src),!or(g,r)||!Zn(g))continue;y=g.naturalWidth,f=g.naturalHeight}let T=i[b%i.length]??"auto";if(T==="cover"||T==="contain"){let E=(T==="cover"?Math.max:Math.min)(n.w/y,n.h/f);y*=E,f*=E}else{let[E="auto",_="auto"]=pn(T," "),X=y/f;E!=="auto"&&(y=In(E,n.w)),_!=="auto"&&(f=In(_,n.h)),g&&E!=="auto"&&_==="auto"&&(f=y/X),g&&E==="auto"&&_!=="auto"&&(y=f*X)}if(!(y>=.5&&f>=.5))continue;let[O,G]=nr(d[b%d.length]??"0% 0%",n.w-y,n.h-f),A=h[b%h.length]??"repeat",[L,S=L]=A.split(" "),M=A!=="repeat-y"&&L!=="no-repeat",Q=A!=="repeat-x"&&S!=="no-repeat",V=n.x+O,se=n.y+G,te=M?Math.floor((s.x-V)/y):0,ie=M?Math.floor((s.x+s.w-V-.01)/y):0,ue=Q?Math.floor((s.y-se)/f):0,m=Q?Math.floor((s.y+s.h-se-.01)/f):0;if(!((ie-te+1)*(m-ue+1)>400))try{for(let E=ue;E<=m;E++)for(let _=te;_<=ie;_++)t.save(),t.translate(V+_*y,se+E*f),g?t.drawImage(g,0,0,y,f):ha(t,u,y,f),t.restore()}catch{t.restore()}}}function Ms(t,e,n,s,r,a,i,d){let h=e.textContent??"",b=h.replace(/\s+/g," ").trim();if(!b)return;d.selectNodeContents(e);let u=[...d.getClientRects()].filter(S=>S.width>.5);if(!u.some(i))return;let g=n.textTransform;g==="uppercase"?b=b.toLocaleUpperCase(a):g==="lowercase"?b=b.toLocaleLowerCase(a):g==="capitalize"&&(b=b.replace(/(^|\s)(\S)/g,(S,M,Q)=>M+Q.toUpperCase()));let y=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let f=t.measureText("Hg\u0130\u015F"),T=f.fontBoundingBoxAscent,O=f.fontBoundingBoxDescent,G=t.measureText(" ").width,A=b.split(" "),L=0;u.forEach((S,M)=>{let Q="";if(M===u.length-1)Q=A.slice(L).join(" ");else for(;L<A.length;){let te=Q?`${Q} ${A[L]}`:A[L];if(Q&&t.measureText(te).width>S.width+1)break;Q=te,L++}if(!Q||!i(S))return;let V=M===0&&!y&&/^\s/.test(h)&&S.width-t.measureText(Q).width>G*.5?G:0,se=S.top-r+(S.height-(T+O))/2+T;t.fillText(Q,S.left-s+V,se)})}var on;function Ss(t,e,n,s){let r=t.getTransform(),a=r.a,i=r.d,d=Math.max(0,Math.floor(e.x*a+r.e)),h=Math.max(0,Math.floor(e.y*i+r.f)),b=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a+r.e))-d,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*i+r.f))-h;if(b<1||u<1)return;let g=Math.ceil(s*a*3);on??(on=document.createElement("canvas")),on.width=b+2*g,on.height=u+2*g;let y=on.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,d,h,b,u,g,g,b,u),y.drawImage(on,g,g,1,u,0,g,g,u),y.drawImage(on,g+b-1,g,1,u,g+b,g,g,u),y.drawImage(on,0,g,b+2*g,1,0,0,b+2*g,g),y.drawImage(on,0,g+u-1,b+2*g,1,0,g+u,b+2*g,g),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(d,h,b,u),t.filter=`blur(${s*a}px)`,t.drawImage(on,d-g,h-g),t.restore())}function Es(t,e){let n=t.maskImage||t.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||pn(n,",").length!==1)return null;let s=t.maskSize||"auto",r=t.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(r))return null;let i=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?e.w:e.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(b,u,g,y)=>`${i*Number(u)/100+(g==="-"?-1:1)*Number(y)}px`);if(d.includes("calc("))return null;let h=fa(d,t.color);return h&&h.kind!=="url"?h:null}var er=[],mo=0;function Ts(t,e,n,s){let r=t.getTransform(),a=Math.max(0,Math.floor(e.x*r.a+r.e)),i=Math.max(0,Math.floor(e.y*r.d+r.f)),d=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r.a+r.e))-a,h=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*r.d+r.f))-i;if(d<1||h<1)return;let b=er[mo]??(er[mo]=[document.createElement("canvas"),document.createElement("canvas")]),u=b.map(f=>(f.width=d,f.height=h,f.getContext("2d"))),[g,y]=u;if(!g||!y)return void s();g.drawImage(t.canvas,a,i,d,h,0,0,d,h),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),mo++;try{s()}finally{mo--,t.restore()}y.drawImage(t.canvas,a,i,d,h,0,0,d,h);try{for(let[f,T]of[[g,"destination-out"],[y,"destination-in"]])f.globalCompositeOperation=T,f.setTransform(r.a,0,0,r.d,r.e-a+e.x*r.a,r.f-i+e.y*r.d),ha(f,n,e.w,e.h),f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(a,i,d,h),t.drawImage(b[0],a,i),t.globalCompositeOperation="lighter",t.drawImage(b[1],a,i),t.restore()}function Rs(t,e){let n=t.position!=="static",s=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ks(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let O=new Path2D;return O.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),O}let s=/^inset\((.*)\)$/s.exec(t);if(!s)return null;let[r,a=""]=s[1].split(/\s+round\s+/),i=(O,G)=>O.endsWith("%")?parseFloat(O)/100*G:parseFloat(O)||0,d=r.trim().split(/\s+/),h=i(d[0],e.h),b=i(d[1]??d[0],e.w),u=i(d[2]??d[0],e.h),g=i(d[3]??d[1]??d[0],e.w),y=Math.max(0,e.w-g-b),f=Math.max(0,e.h-h-u),T=new Path2D;return T.roundRect(e.x+g,e.y+h,y,f,Math.min(a?i(a.trim().split(/\s+/)[0],Math.min(y,f)):0,y/2,f/2)),T}var Cs=["Top","Right","Bottom","Left"],Jn=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],ua=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,tr;function Ls(t){if(tr?.of===t)return tr.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return tr={of:t,is:e},e}function rr(t,e,n){let{origin:s,region:r,pinnedIn:a,skip:i,onStale:d,cacheKey:h=document.documentElement.className,found:b}=n,u=s.left,g=s.top,y=[],f=S=>!r||S.right>r.left&&S.left<r.right&&S.bottom>r.top&&S.top<r.bottom,T=Ls(document.documentElement.lang),O=document.createRange(),G=(S,M,Q=!1,V=getComputedStyle(S),se)=>{if(i?.(S))return;let te=V.display;if(te==="none"||V.visibility==="hidden")return;let ie=M*Number(V.opacity);if(ie<.01)return;let ue=Q||S===e?"":V.position;if(ue==="sticky"&&(b?.pinned.push(S),b&&(b.touched=!0)),ue==="fixed"){y.push({element:S,opacity:M}),b?.pinned.push(S);return}let m=()=>{let H=/flex|grid/.test(te),W=[];if(V.contentVisibility==="hidden")return;let N=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let I of S.childNodes){if(N!==void 0&&I!==N)continue;if(!(I instanceof Element)){W.push({node:I,childStyle:null,layer:1,z:0});continue}let F=getComputedStyle(I),U,xe=F.position;if(xe!=="fixed"&&xe!=="sticky"&&F.display!=="contents"&&(U=I.getBoundingClientRect(),ua(U)||!f(U)))continue;let[ke,Ae]=Rs(F,H);W.push({node:I,childStyle:F,layer:ke,z:Ae,rect:U})}W.sort((I,F)=>I.layer-F.layer||I.z-F.z);for(let{node:I,childStyle:F,rect:U}of W)F?G(I,ie,!1,F,U):I.nodeType===Node.TEXT_NODE&&(t.globalAlpha=ie,Ms(t,I,V,u,g,T,f,O))};if(te==="contents"){m();return}let E=se??S.getBoundingClientRect();if(ua(E)||!f(E))return;if(b){if(Q)b.touched=!0;else if(!b.loose){let H=S.style;b.loose=V.animationName!=="none"||V.backgroundImage!=="none"&&V.backgroundAttachment.includes("fixed")||!!H&&!!(H.transform||H.translate||H.rotate||H.scale)}}let _={x:E.left-u,y:E.top-g,w:E.width,h:E.height},X=ks(V.clipPath,_);X&&(t.save(),t.clip(X));try{let H=Es(V,_);H?Ts(t,_,H,()=>L(S,V,E,_,ie,m,te==="inline")):L(S,V,E,_,ie,m,te==="inline")}finally{X&&t.restore()}},A=(S,M,Q)=>{let V=S.backgroundClip!=="text",se=V?S.backgroundColor:"";if(V&&po(se)&&(t.beginPath(),t.roundRect(M.x,M.y,M.w,M.h,Q()),t.fillStyle=se,t.fill()),V&&S.backgroundImage!=="none"){let te={...M};r&&(te.x=Math.max(M.x,r.left-u),te.y=Math.max(M.y,r.top-g),te.w=Math.min(M.x+M.w,r.right-u)-te.x,te.h=Math.min(M.y+M.h,r.bottom-g)-te.y);let ie=S.backgroundAttachment.includes("fixed")?{x:-u,y:-g,w:innerWidth,h:innerHeight}:M;t.save(),t.beginPath(),t.roundRect(M.x,M.y,M.w,M.h,Q()),t.clip(),_s(t,S,ie,te,d),t.restore()}if(S.borderWidth!=="0px"){let te=Cs.map(W=>({width:parseFloat(S[`border${W}Width`])||0,line:S[`border${W}Style`],color:S[`border${W}Color`]})),[ie,ue,m,E]=te.map(W=>W.width),_=te.every(W=>W.width===ie&&W.line===te[0].line&&W.color===te[0].color),X=[[M.x,M.y],[M.x+M.w,M.y],[M.x+M.w,M.y+M.h],[M.x,M.y+M.h]],H=[[M.x+E,M.y+ie],[M.x+M.w-ue,M.y+ie],[M.x+M.w-ue,M.y+M.h-m],[M.x+E,M.y+M.h-m]];te.forEach(({width:W,line:N,color:I},F)=>{if(!(!(W>0)||N==="none"||!po(I)||_&&F>0)){if(t.save(),t.beginPath(),_)t.roundRect(M.x+W/2,M.y+W/2,M.w-W,M.h-W,vs(Q(),W/2));else{let[U,xe,ke,Ae]=[X[F],X[(F+1)%4],H[(F+1)%4],H[F]];ca(Q())&&(t.roundRect(M.x,M.y,M.w,M.h,Q()),t.clip(),t.beginPath());for(let[ot,Tt]of[Jn(U,Ae),Jn(xe,ke),Jn(ke,xe),Jn(Ae,U)])t.lineTo(ot,Tt);t.clip(),t.beginPath();let Pe=[(U[0]+Ae[0])/2,(U[1]+Ae[1])/2],nt=[(xe[0]+ke[0])/2,(xe[1]+ke[1])/2];t.moveTo(...Jn(Pe,nt)),t.lineTo(...Jn(nt,Pe))}t.lineWidth=W,t.strokeStyle=I,t.setLineDash(N==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},L=(S,M,Q,V,se,te,ie)=>{let ue,m=()=>ue??(ue=ta(M,Q.width,Q.height)),E=/blur\(([\d.]+)px\)/.exec(M.backdropFilter);E&&Ss(t,V,m(),Number(E[1])),t.globalAlpha=se;let _=ie?S.getClientRects():void 0;if(_&&_.length>1){let H=(M.boxDecorationBreak||M.getPropertyValue("-webkit-box-decoration-break"))==="clone",W=M.direction==="rtl",N=0;for(let F of _)N+=F.width;let I=0;for(let F of _){let U={x:F.left-u,y:F.top-g,w:F.width,h:F.height};t.save(),t.beginPath(),t.rect(U.x,U.y,U.w,U.h),t.clip(),H||(U.x-=W?N-I-F.width:I,U.w=N),I+=F.width;let xe;A(M,U,()=>xe??(xe=ta(M,U.w,U.h))),t.restore()}}else A(M,V,m);if(S instanceof SVGSVGElement){ws(t,S,M.color,V,d,h);return}if(S instanceof HTMLCanvasElement){S.width&&S.height&&Zn(S)&&t.drawImage(S,V.x,V.y,V.w,V.h);return}if(S instanceof HTMLImageElement){let H=S.currentSrc||S.src;if(!H)return;let W=S.complete&&S.naturalWidth&&Zn(S,H)?S:da(H);or(W,d)&&Zn(W,H)&&oa(t,W,W.naturalWidth,W.naturalHeight,V,m(),M);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&Zn(S,S.currentSrc)&&oa(t,S,S.videoWidth,S.videoHeight,V,m(),M);return}let X=S!==e&&M.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;X&&(t.save(),t.beginPath(),t.roundRect(V.x,V.y,V.w,V.h,m()),t.clip()),te(),X&&t.restore()};G(e,1);for(let S=0;S<y.length;S++){if(a){let M=y[S].element.getBoundingClientRect();if(!(M.right>a.left&&M.left<a.right&&M.bottom>a.top&&M.top<a.bottom))continue}G(y[S].element,y[S].opacity,!0)}t.globalAlpha=1}function Bo(t,e,n,s,r){rr(t,e,{...r,origin:n,region:{left:n.left-s,top:n.top-s,right:n.left+n.width+s,bottom:n.top+n.height+s}})}function Ye(t,e,{omega:n,zeta:s},r){let a=t.x-e;if(s>.9995){let h=t.v+n*a,b=Math.exp(-n*r);t.x=e+(a+h*r)*b,t.v=(t.v-n*h*r)*b}else{let h=n*Math.sqrt(1-s*s),b=(t.v+s*n*a)/h,u=Math.exp(-s*n*r),g=Math.cos(h*r),y=Math.sin(h*r),f=(a*g+b*y)*u;t.x=e+f,t.v=u*h*(b*g-a*y)-s*n*f}let i=Math.max(1,Math.abs(e)),d=Math.abs(t.x-e)<5e-4*i&&Math.abs(t.v)<.005*i;return d&&(t.x=e,t.v=0),!d}var go={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},we={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},ar={...go,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Bs={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ma={...go,stack:3.5,hold:.5},ki={...ar,stack:ma.stack,hold:ma.hold},Me={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},bt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Le={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},zt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function sr(t){return zt.on?Math.min(Math.max(zt.reach*t,zt.reachMin),Math.max(zt.reachMin,zt.reachMax)):0}var Jt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},bo=new WeakSet;var ba=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function pa(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var Te=(t,e,n)=>t+(e-t)*n,ne=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Kt=(t,e,n)=>{let s=ne((n-t)/(e-t));return s*s*(3-2*s)},Hn=(t,e,n)=>[Te(t[0],e[0],n),Te(t[1],e[1],n),Te(t[2],e[2],n)],va=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,As=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Po(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(As(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Qn=120,ga=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ps=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Fs=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Ds=`#version 300 es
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
`;function Ns(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let n=(o,l)=>{let p=e.createShader(o);return p?(e.shaderSource(p,l),e.compileShader(p),p):null},s=n(e.VERTEX_SHADER,Ps),r=n(e.FRAGMENT_SHADER,Ds),a=e.createProgram();if(!s||!r||!a)return null;if(e.attachShader(a,s),e.attachShader(a,r),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){for(let o of[s,r])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let i=e.getAttribLocation(a,"a");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},h=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},b=o=>{let l=e.createTexture();return e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),h(o),o&&e.generateMipmap(e.TEXTURE_2D),l},u=d(),g=(o,l,p,v)=>o.tex&&o.w===l&&o.h===p?(e.bindTexture(e.TEXTURE_2D,o.tex),!1):(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),h(v),e.texStorage2D(e.TEXTURE_2D,v?Math.floor(Math.log2(Math.max(l,p)))+1:1,e.RGBA8,l,p),o.w=l,o.h=p,!0),y=(o,l,p,v)=>{let R=l.width,w=l.height;if(g(o,R,w,p)&&(v=null),v&&u.ctx){let c=Math.min(R,Math.max(u.canvas.width,v.w)),k=Math.min(w,Math.max(u.canvas.height,v.h));(u.canvas.width!==c||u.canvas.height!==k)&&(u.canvas.width=c,u.canvas.height=k),v={x:Math.min(v.x,R-c),y:Math.min(v.y,w-k),w:c,h:k};let z=u.ctx;z.globalCompositeOperation="copy",z.imageSmoothingEnabled=!1,z.drawImage(l,v.x,v.y,v.w,v.h,0,0,v.w,v.h),e.texSubImage2D(e.TEXTURE_2D,0,v.x,w-v.y-v.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else v=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,l);return p&&e.generateMipmap(e.TEXTURE_2D),v??null},f=d(),T=d();if(!f.ctx||!T.ctx)return null;let O=12,G=new Map,A=0,L=(o,l)=>{let p=d();return p.canvas.width=o,p.canvas.height=l,p},S=(o,l,p,v)=>{let R=`${o}x${l}|${p}x${v}`,w=G.get(R);if(!w){if(G.size>=O){let c="",k=1/0;for(let[J,re]of G)re.used<k&&([c,k]=[J,re.used]);let z=G.get(c);for(let J of z?[z.back,z.front]:[])J&&(J.canvas.width=J.canvas.height=0);G.delete(c)}G.set(R,w={back:L(o,l),front:null,used:0})}return p&&!w.front&&(w.front=L(p,v)),w.used=++A,w},M={most:2},Q=(o,l)=>{let p=o.refraction;if(!p||o.blob?.material||ne(p.blurMix??1)<1)return 0;let v=Math.max(0,p.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*l;return v>0?ne(Math.floor(Math.log2(v*.8)-.5),0,M.most):0},V=new Map,se=d();if(!se.ctx)return null;let te=[],ie=new Map,ue=.5,m=new Set,E=.25,_=2,X=document.createElement("canvas"),H=X.getContext("2d",{willReadFrequently:!0}),W=o=>{if(!H)return null;let l=Math.max(1,Math.round(o.width*E)),p=Math.max(1,Math.round(o.height*E));return(X.width<l||X.height<p)&&(X.width=Math.max(X.width,l),X.height=Math.max(X.height,p)),H.globalCompositeOperation="copy",H.imageSmoothingQuality="high",H.drawImage(o,0,0,o.width,o.height,0,0,l,p),H.getImageData(0,0,l,p).data},N=(o,l)=>{if(o.length!==l.length)return!0;for(let p=0;p<o.length;p++)if(Math.abs(o[p]-l[p])>_)return!0;return!1},I,F=()=>{if(I!==void 0)return I;I=null;let o=n(e.FRAGMENT_SHADER,Fs),l=e.createProgram(),p=e.createFramebuffer();return!o||!l||!p||(e.attachShader(l,s),e.attachShader(l,o),e.bindAttribLocation(l,i,"a"),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))?null:(e.useProgram(l),e.uniform1i(e.getUniformLocation(l,"uWas"),4),e.uniform1i(e.getUniformLocation(l,"uNext"),5),e.useProgram(a),I={program:l,at:e.getUniformLocation(l,"uMix"),fbo:p,sure:!1})},U=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},xe=(o,l,p,v)=>{let R=F();if(!R)return U(o);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,o.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,o.next.tex),e.activeTexture(e.TEXTURE2),g(o.pic,o.w,o.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,R.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o.pic.tex,0),!R.sure&&(R.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),I=null,U(o);e.viewport(0,0,o.w,o.h),e.useProgram(R.program),e.uniform4f(R.at,o.dx,o.dy,l,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(a),e.viewport(0,0,p,v),e.generateMipmap(e.TEXTURE_2D)},ke=400,Ae=2e3,Pe=!1,nt=!1,ot={back:b(!0),front:b(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ot.front),e.activeTexture(e.TEXTURE0);let Tt=120,Oe={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(a,"uBack"),0),e.uniform1i(e.getUniformLocation(a,"uFront"),1),e.uniform1i(e.getUniformLocation(a,"uAround"),2);let ct={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(a,"uFrostPic"),3);let Ot=e.getUniformLocation(a,"uFrostPass"),Gt=0,de={tex:null,fbo:null,w:0,h:0,broken:!1},bn=(o,l)=>{if(de.broken)return!1;if(de.tex&&de.w>=o&&de.h>=l)return!0;let p=Math.max(de.w,o),v=Math.max(de.h,l);return de.tex&&e.deleteTexture(de.tex),de.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,de.tex),h(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,p,v),de.fbo??(de.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,de.tex,0),de.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),de.w=p,de.h=v,!de.broken},D=new Map,Xt=o=>(D.has(o)||D.set(o,e.getUniformLocation(a,o)),D.get(o)??null),Ge=[],Ze=[],Rt=[],P=(o,l,p,v,R)=>{Ze.push(o),Rt.push(p===void 0?1:v===void 0?2:R===void 0?3:4),Ge.push(l,p??0,v??0,R??0)},Ee=new Map,vn=()=>{for(let o=0;o<Ze.length;o++){let l=o*4,p=Ge[l],v=Ge[l+1],R=Ge[l+2],w=Ge[l+3],c=Ee.get(Ze[o]);if(c&&c[0]===p&&c[1]===v&&c[2]===R&&c[3]===w)continue;c?[c[0],c[1],c[2],c[3]]=[p,v,R,w]:Ee.set(Ze[o],c=[p,v,R,w]);let k=Xt(Ze[o]);Rt[o]===1?e.uniform1f(k,p):Rt[o]===2?e.uniform2f(k,p,v):Rt[o]===3?e.uniform3f(k,p,v,R):e.uniform4f(k,p,v,R,w)}},rn=new WeakMap,We=new Set,Zt=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Qt=document.createElement("canvas");Qt.width=Qt.height=1;let yt=Qt.getContext("2d",{willReadFrequently:!0}),an=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ct=new Map,en=o=>{if(!yt)return[1,1,1,1];let l=an.test(o)&&!/currentcolor/i.test(o),p=l?Ct.get(o):void 0;if(p)return[p[0],p[1],p[2],p[3]];let v=document.createElement("span");v.style.color=o,document.body.appendChild(v);let R=getComputedStyle(v).color;v.remove(),yt.clearRect(0,0,1,1),yt.fillStyle=R,yt.fillRect(0,0,1,1);let[w,c,k,z]=yt.getImageData(0,0,1,1).data;return l&&(Ct.size>400&&Ct.clear(),Ct.set(o,[w/255,c/255,k/255,z/255])),[w/255,c/255,k/255,z/255]},Se={x:0,y:0,active:!1,moved:!1,mix:0},C={x:0,y:0,over:null,id:-1},q=new Map,j=!1,K=o=>o.canvas.parentElement,fe=o=>!!o.blob&&Math.abs(C.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(C.y-(o.sy+o.blob.y))<=o.blob.hy,Ie=(o,l)=>{if((Math.abs(C.x-l.sx)>l.hx||Math.abs(C.y-l.sy)>l.hy)&&!fe(l))return!1;if(l.free)return!0;let p=K(o);return!!p&&C.over instanceof Node&&p.contains(C.over)&&!p.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ye=o=>{let l=K(o);for(let[p,v]of q){let R=K(p);if(p!==o&&!v.free&&p.visible&&l&&R&&R!==l&&l.contains(R)&&Ie(p,v))return!1}return!0},rt=(o,l,p)=>{let v=q.get(o);if(!v)return!1;let R=v.press||v.key,w=Me.on&&R?Me.press:0;if(p){let c=v.glow.x!==w;return v.glow.x=w,v.glow.v=0,c}return Ye(v.glow,w,R?{omega:2*Math.PI/Math.max(Me.rise,.01),zeta:ne(1-Me.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Me.fade,.01),zeta:1},l)},be=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",je=new Map,Ce=(o,l=!1)=>{if(l)return{...Ce(o),...Bs};if(o<=0)return go;if(o>=1)return ar;let p={...go};for(let v of Object.keys(p))p[v]=Te(go[v],ar[v],o);return p},Lt=(o,l,p,v,R,w=!1,c=!1)=>{let k=K(o);if(!k)return null;let z=je.get(o);z||je.set(o,z={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=k.getBoundingClientRect();z.glow.x<.08&&(z.spread.x=z.spread.v=0),z.x=l===void 0?0:ne(l-(J.left+J.width/2),-J.width/2,J.width/2),z.y=p===void 0?0:ne(p-(J.top+J.height/2),-J.height/2,J.height/2),z.choice=!!v,z.halo=w,z.brief=c,z.height=(v??R??k).offsetHeight,z.small=v?0:1-Kt(2,2.4,(R??k).offsetWidth/Math.max(z.height,1));let re=Ce(z.small,z.brief);return z.level=Math.min(Math.max(z.glow.x,0)+(v?re.select:1),re.stack),z.hold=re.hold,Be(),z},sn=(o,l,p)=>{let v=je.get(o);if(!v)return!1;if(p){let J=v.glow.x!==0;return v.glow.x=v.glow.v=v.spread.x=v.spread.v=v.hold=0,J}let R=v.by!==-1||v.key||v.hold>0,w=v.hold>0;v.hold=Math.max(0,v.hold-l);let c=Ce(v.small,v.brief),k=Ye(v.glow,R?v.level:0,{omega:R?c.riseSpeed:c.fadeSpeed,zeta:1},l),z=Ye(v.spread,R||v.glow.x>.004?1:0,{omega:c.spreadSpeed,zeta:1},l);return w||k||z&&v.glow.x>.004},Bt=o=>{let l=je.get(o);if(!l||l.glow.x<=.004)return;let p=Ce(l.small,l.brief),v=Math.max(.5,o.grow??1),R=ne(l.spread.x),w=l.choice?p.selectReach+p.selectSpread*R:p.reach+p.spread*R;return{x:l.x/v,y:l.y/v,r:l.height*w,amount:Math.max(0,l.glow.x)*p.amount,blob:1,halo:l.halo?{around:"body",amount:p.halo}:void 0}},Qe=new Map,It=o=>{let l=Qe.get(o);return l||Qe.set(o,l={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),l},Xe=(o,l)=>{let p=o.getBoundingClientRect();return{x:p.left+p.width/2-l.x.x,y:p.top+p.height/2-l.y.x}},At=(o,l)=>{l.by=null,o.held=!1},tn=(o,l,p)=>{let v=Qe.get(o);if(!v&&o.grow===void 0)return!1;let R=K(o);if(!R)return!1;let w=v??It(o);w.by&&(o.pull!==!0||!Le.on)&&At(o,w);let c=1,k=1,z=!1;if(p)w.x.x=w.x.v=w.y.x=w.y.v=w.driftX=w.driftY=0;else if(w.by||w.x.x!==0||w.y.x!==0||w.x.v!==0||w.y.v!==0||w.driftX!==0||w.driftY!==0){let ve=Math.max(R.offsetWidth,1),he=Math.max(R.offsetHeight,1),_e=Math.max(ve,he),De=_e<=Le.smallUntil,oe=0,ce=0,ee=w.by;if(ee){let Ue=Xe(R,w),Ht=De?ee.nowX-ee.x-(Ue.x-ee.cx):ee.nowX-ne(ee.nowX,Ue.x-ve/2,Ue.x+ve/2),qt=De?ee.nowY-ee.y-(Ue.y-ee.cy):ee.nowY-ne(ee.nowY,Ue.y-he/2,Ue.y+he/2),Ut=De?Le.smallReach+Le.smallReachPerPx*_e:Math.min(Le.reachMax,Le.reach+Le.reachPerPx*_e);oe=pa(Ht,Ut,Le.resistance),ce=pa(qt,Ut,Le.resistance),l>0&&(w.driftX+=((Ue.x-ee.lastX)/l-w.driftX)*Math.min(1,l*Le.driftIn),w.driftY+=((Ue.y-ee.lastY)/l-w.driftY)*Math.min(1,l*Le.driftIn)),ee.lastX=Ue.x,ee.lastY=Ue.y}else w.driftX=Math.abs(w.driftX)<1?0:w.driftX*Math.exp(-l*Le.driftOut),w.driftY=Math.abs(w.driftY)<1?0:w.driftY*Math.exp(-l*Le.driftOut);let Re=ee?{omega:2*Math.PI/(Le.follow+Le.followPerPx*ee.size),zeta:1}:{omega:2*Math.PI/Le.release,zeta:1-Le.releaseBounce},it=Ye(w.x,oe,Re,l),lt=Ye(w.y,ce,Re,l),ut=De?Le.smallStretchMax:Le.stretchMax,ae=(Ue,Ht,qt)=>Math.min(ut,Le.stretch*Math.abs(Ue.x)/Ht+Le.stretchPerSpeed*Math.abs(Ue.v)+Le.stretchPerDrift*Math.abs(qt)),Ve=ae(w.x,ve,w.driftX),Vt=ae(w.y,he,w.driftY);c=(1+Ve)/Math.sqrt(1+Vt),k=(1+Vt)/Math.sqrt(1+Ve),z=!!ee||it||lt||w.driftX!==0||w.driftY!==0}let J=Math.abs(w.x.x)>.01||Math.abs(w.y.x)>.01,re=`${w.x.x.toFixed(3)}px`,le=`${w.y.x.toFixed(3)}px`,x=J?w.own?`calc(${w.own[0]} + ${re}) calc(${w.own[1]??"0px"} + ${le})`:`${re} ${le}`:"",Y=o.grow??1,Z=Math.abs(c-1)<1e-4&&Math.abs(k-1)<1e-4,$=Z?Y===1?"":Y.toFixed(4):`${(Y*c).toFixed(5)} ${(Y*k).toFixed(5)}`;(x!==w.moved||$!==w.scaled)&&(z=!0),x!==w.moved&&(R.style.translate=w.moved=x),$!==w.scaled&&(R.style.scale=w.scaled=$);let pe=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return pe.x=J?w.x.x:0,pe.y=J?w.y.x:0,pe.sx=Z?1:c,pe.sy=Z?1:k,z},no=o=>{let l=Se.x-o.screenX,p=Se.y-o.screenY,v=Math.hypot(l,p),R=o.cursorLight?Se.mix:0;return{aim:R>0&&v>.5?Math.round(Math.atan2(p,l)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:R}},xo=(o,l)=>{let p=Me.on&&l.pointerLight!==!1?ne(o.glow.x):0;if(p<=0)return null;let v=.2126*l.surface[0]+.7152*l.surface[1]+.0722*l.surface[2],R=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(l.hx,l.hy),w=ne(Me.size*2*R,Me.sizeMin,Math.max(Me.sizeMin,Me.sizeMax));return[o.x,o.y,w,p*ne(Te(Me.strengthDark,Me.strength,Kt(.25,.6,v)))]},me=4,vt=Array.from({length:me},(o,l)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(p=>`${p}[${l}]`)),at=Array.from({length:me},(o,l)=>`uNearPair[${l}]`),He=vt[0].length*4+2,dt=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ne((1-o.refraction.frost)/.4):0,xt=o=>{let l=o.reflection?ne(o.reflection.height*we.reach,we.reachMin,Math.max(we.reachMin,we.reachMax)):0;return{deep:Math.max(.01,we.depth)*Math.max(1,Math.min(o.hx,o.hy,l||1/0)),reach:dt(o)>0&&o.reflection?l:0,soft:Math.max(0,we.soft)*l}},$e=new Map,ln=new Set,nn=!1,Un=(o,l)=>{let p=K(o);if(!p||!l||l.width<2||l.height<2)return null;let v=l.scale&&l.scale>0?l.scale:1,R=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)),w=l.refraction?(l.band??0)*l.unit:0;return{v:o,m:l,host:p,g:v,sx:l.screenX,sy:l.screenY,x:l.screenX+l.bodyX*v,y:l.screenY,hx:Math.max(l.hx,.5*l.unit)*v,hy:Math.max(l.hy,.5*l.unit)*v,r:R*v,fr:Math.min(Math.max(R,w),Math.max(0,Math.min(l.hx,l.hy)-.5))*v,rest:Qn*l.unit*v,du:l.unit*v}},zn=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,mt=(o,l,p,v,R)=>{let w=1/o.du,c=l.m,k=c.refraction,z=c.border?Math.max(0,c.borderWidth??1):0,J=c.border??c.color;R.push((l.x-o.sx)*w,(l.y-o.sy)*w,l.hx*w,l.hy*w),R.push(l.r*w,l.fr*w,Math.max(p*w,.001),Math.max(c.bevel,2)*l.du*w),R.push(c.color[0],c.color[1],c.color[2],k?ne(k.frost):0),R.push(J[0],J[1],J[2],z>0?ne(c.borderAlpha??1):0),R.push((k?.refract??0)*l.du*w,k?1:0,z*l.g*w,no(c).aim),R.push(c.shadow*c.strength,c.shadowSoftness*l.du*w,c.shadowOffset*l.du*w,l.du*w);let re=xt(c),le=dt(o.m);R.push(re.deep*l.g*w,re.reach*l.g*w,re.soft*l.g*w,le>0?dt(c)/le:0);let x=c.glow??Bt(l.v);x?R.push((l.sx+x.x*l.g-o.sx)*w,(l.sy+x.y*l.g-o.sy)*w,x.r*l.g*w,Math.max(0,x.amount)):R.push(0,0,1,0);let Y=q.get(l.v),Z=Y?xo(Y,c):null;Z?R.push((l.sx+Z[0]*l.g-o.sx)*w,(l.sy+Z[1]*l.g-o.sy)*w,Z[2]*l.g*w,Z[3]):R.push(0,0,1,0);let[$,pe]=[zn(o.host),zn(l.host)];R.push(($!==pe?pe>$:o.host.compareDocumentPosition(l.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,v)},Pt=o=>{let l=[],p=new Set;for(let c of We){if(c.button!==!0||!c.visible)continue;p.add(c);let k=o.get(c);k===void 0&&o.set(c,k=c.lens(!1));let z=Un(c,k);z&&l.push(z)}ln=p;let v=new Set,R=new Set,w=new Set;for(let c of l){let k=[];for(let x of l){if(x===c||c.host.contains(x.host)||x.host.contains(c.host))continue;let Y=sr(Math.min(c.rest,x.rest));if(Y<=0)continue;let Z=Math.max(Math.abs(x.x-c.x)-c.hx-x.hx,Math.abs(x.y-c.y)-c.hy-x.hy),$=Y*(1-Kt(.5,1,Z/Y));$>.05&&k.push({b:x,gap:Z,k:$,join:(1-Kt(Y/4,Y/2,Z))*ne(zt.light)})}k.sort((x,Y)=>x.gap-Y.gap);let z=[],J=[];for(let{b:x,k:Y,join:Z}of k.slice(0,me))mt(c,x,Y,Z,z),J.push(x.host);let re=$e.get(c.v);((re?.length??0)!==z.length||z.some((x,Y)=>x!==re[Y]))&&v.add(c.v),z.length?($e.set(c.v,z),w.add(c.v)):$e.delete(c.v);let le=c.v.near??[];(le.length!==J.length||J.some(x=>!le.includes(x)))&&(c.v.near=J.length?J:void 0,R.add(c.v))}for(let c of[...$e.keys()])w.has(c)||($e.delete(c),v.add(c));return{changed:v,regrouped:R}},un={grain:32,most:.85},Wn=(o,l,p,v,R,w)=>{let c=l.refraction;if(!c?.part||w||(c.blur??0)>0||(c.radial??0)>0||c.bezel&&c.bezel.depth>0||c.magnify<=-1||l.blob||l.droplet&&l.droplet.r>0||l.droplets?.length||o.button===!0&&zt.on&&$e.get(o)?.length)return null;let k=l.unit,z=c.magnify>=0?1:1/(1+c.magnify),J=Math.max(l.hx,k/2)+2,re=Math.max(l.hy,k/2)+2,le=Math.abs(c.refract)*(1+.35*Math.abs(c.dispersion))*k,x=Math.max(c.blurCenter,c.blurEdge)+Math.log2(Math.max(k*p/2.27,.001)),Y=2**(Math.ceil(Math.max(x,0))+2)+4,Z=(_e,De,oe)=>{let ce=Math.max(0,Math.floor(ne(_e*p,0,oe)-Y)),ee=Math.min(oe,Math.ceil(ne(De*p,0,oe)+Y)),Re=Math.min(oe,Math.ceil((ee-ce)/un.grain)*un.grain);return[Math.max(0,Math.min(ce,oe-Re)),Re]},[$,pe]=Z(l.cx+Math.min(0,z*(l.bodyX-J))-le,l.cx+Math.max(0,z*(l.bodyX+J))+le,v),[ve,he]=Z(l.cy-z*re-le,l.cy+z*re+le,R);return pe*he<un.most*v*R?{x:$,y:ve,w:pe,h:he}:null},Xn=(o,l)=>!o||!!l&&o.x<=l.x&&o.y<=l.y&&o.x+o.w>=l.x+l.w&&o.y+o.h>=l.y+l.h,Fe={pad:3,most:.85},_t=(o,l,p,v,R,w)=>{if(R||w||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let c=o.unit,k=Math.max(o.hx/c,.5),z=Math.max(o.hy/c,.5),J=k,re=z,le=z;if(o.shadow*o.strength>0){let _e=o.shadowSoftness,De=o.shadowOffset;if(!(_e>0)||!Number.isFinite(De))return null;J=k+1.5*_e,re=z+Math.max(0,_e-De,1.5*_e-1.6*De),le=z+Math.max(0,_e+De,1.5*_e+1.6*De)}let x=c*l,Y=(o.cx+o.bodyX)/c,Z=o.cy/c,$=Math.max(0,Math.floor((Y-J)*x)-Fe.pad),pe=Math.min(p,Math.ceil((Y+J)*x)+Fe.pad),ve=Math.max(0,Math.floor((Z-re)*x)-Fe.pad),he=Math.min(v,Math.ceil((Z+le)*x)+Fe.pad);return pe>$&&he>ve&&(pe-$)*(he-ve)<Fe.most*p*v?{x:$,y:ve,w:pe-$,h:he-ve}:null},kn=(o,l,p,v,R=!1,w=!1)=>{let c=v!==void 0?v:o.lens(l),k=rn.get(o);if(k||rn.set(o,k={sent:[],box:""}),!c||c.width<2||c.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),k.sent.length=0;return}let z=`${c.left}|${c.top}|${c.width}|${c.height}`;if(z!==k.box){k.box=z;let B=o.canvas.style;B.left=`${c.left}px`,B.top=`${c.top}px`,B.width=`${c.width}px`,B.height=`${c.height}px`}let J=Math.min(window.devicePixelRatio||1,2),re=Math.max(2,Math.round(c.width*J)),le=Math.max(2,Math.round(c.height*J));(o.canvas.width!==re||o.canvas.height!==le)&&(o.canvas.width=re,o.canvas.height=le,k.sent.length=0);let x=c.unit,Y=c.refraction,Z=!0,$,pe,ve=!!Y&&Y.paint.length>1,he=Q(c,J),_e=Y?.part?Wn(o,c,J,re,le,he):null;if(Y){$=V.get(o),$||V.set(o,$={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let B=performance.now(),gt=$.w===re&&$.h===le&&$.skip===he,ft=Xn($.held,_e);Se.active&&Math.abs(Se.x-c.screenX)<=c.width/2+Oe.reach&&Math.abs(Se.y-c.screenY)<=c.height/2+Oe.reach&&($.near=B);let St=w&&B-$.near>Oe.after;if(Z=!p&&gt&&ft&&(R||St||B-$.at<Tt),!Z){let Yt=he?Math.max(2,Math.ceil(re/2**he)):re,jt=he?Math.max(2,Math.ceil(le/2**he)):le,Je=S(Yt,jt,ve?re:0,ve?le:0);Je.back.ctx.setTransform(1,0,0,1,0,0),Je.back.ctx.clearRect(0,0,Yt,jt),he?Je.back.ctx.setTransform(Yt/c.width,0,0,jt/c.height,0,0):Je.back.ctx.setTransform(J,0,0,J,0,0),ve&&Je.front&&(Je.front.ctx.setTransform(1,0,0,1,0,0),Je.front.ctx.clearRect(0,0,re,le),Je.front.ctx.setTransform(J,0,0,J,0,0)),Z=Y.paint(Je.back.ctx,(Je.front??T).ctx)===!1&&gt&&ft,Z||(pe=Je,$.w=re,$.h=le,$.skip=he,$.at=B)}}Ge.length=Ze.length=Rt.length=0;let De=Y?ne((1-Y.frost)/.4):0,oe=c.strength*Math.max(0,c.tune?.mirror??1)*De,ce=oe>.001?c.reflection:void 0;if(l&&c.reflection&&!ce){let B=ie.get(o);B&&(B.due=!0)}let ee,Re=!1,it,lt=-1;if(ce){let B=ie.get(o);B||(we.fade>0&&F(),ie.set(o,B={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),it=B;let gt=B,ft=ne(ce.height*we.reach,we.reachMin,Math.max(we.reachMin,we.reachMax)),St=Math.max(2,Math.ceil((c.width+2*ft)*ue)),Yt=Math.max(2,Math.ceil((c.height+2*ft)*ue)),jt=performance.now();if((l||ce.live&&p||B.w!==St||B.h!==Yt||B.reach!==ft)&&(B.due=!0),!(B.due&&B.w&&o.around==="moving"&&!ce.live)){if(B.due&&B.w&&Pe&&!ce.live&&jt-B.at<Ae)B.busy=!0;else if(B.due&&B.w&&jt-B.at<ke)B.timer||(B.timer=window.setTimeout(()=>{gt.timer=0,ie.get(o)===gt&&(o.repaint=!0,Be())},ke-(jt-B.at)));else if(B.due){B.due=!1,(se.canvas.width!==St||se.canvas.height!==Yt)&&(se.canvas.width=St,se.canvas.height=Yt);let Je=se.ctx;Je.setTransform(1,0,0,1,0,0),Je.clearRect(0,0,St,Yt),Je.setTransform(ue,0,0,ue,ft*ue,ft*ue),ce.paint(Je,ft),ee=B,B.since&&jt-B.since>=B.over&&U(B);let Rr=Math.max(0,ce.live?Math.min(we.fade,ke):we.fade),kr=B.pic.tex!==null&&B.w===St&&B.h===Yt&&B.reach===ft,Uo=Rr>0?W(se.canvas):null;kr&&Uo&&B.glance&&N(Uo,B.glance)&&F()?(Re=!0,B.since=jt,B.over=Rr,B.even=!!ce.live,B.dx=(c.left-B.left)*ue/St,B.dy=-(c.top-B.top)*ue/Yt):kr||(B.since=0),B.glance=Uo,B.w=St,B.h=Yt,B.at=jt,B.left=c.left,B.top=c.top,B.reach=ft,te.push(B),Z=!1}}if(B.since){Z=!1;let Je=(jt-B.since)/B.over;lt=Je>=1?1:B.even?Je:.5-.5*Math.cos(Math.PI*Je),Je<1&&m.add(o)}P("uAroundBox",(B.left-c.left-B.reach)/x,(B.top-c.top-B.reach)/x,B.w/ue/x,B.h/ue/x),P("uAroundScale",ue*x),P("uReach",ft/x)}else P("uAroundBox",0,0,1,1),P("uAroundScale",1),P("uReach",0);P("uTextured",Y?1:0),P("uRefract",Y?.refract??0),P("uMag",Y?.magnify??0),P("uDisp",Y?.dispersion??0),P("uBlurCenter",Y?.blurCenter??0),P("uBlurEdge",Y?.blurEdge??0),P("uBlurShift",Math.log2(Math.max(x*J/2.27,.001))),P("uFrost",Y?.frost??0),P("uBackSkip",he),P("uFrostBlur",Math.max(0,Y?.blur??0)/x),P("uFrostMix",ne(Y?.blurMix??1));let ut=Math.max(0,Y?.radial??0);P("uRadial",ut*window.innerWidth/x,ut*window.innerHeight/x);let ae=Y?.bezel&&Y.bezel.depth>0?Y.bezel:void 0;P("uBezel",ae?ae.depth/x:0,ae?ae.bend/x:0,ae?ne(ae.zoom??1,.25,8):1,ae?Math.max(0,ae.split??0):0),P("uBezelShine",ae?ne(ae.shine??0):0),P("uCssPx",1/x),P("uSize",re,le),P("uRoom",Math.max(0,c.room?.x??0)*J,Math.max(0,c.room?.top??0)*J),P("uUnit",x*J),P("uDevicePx",1/(x*J)),P("uCenter",c.cx/x,c.cy/x),P("uHalf",Math.max(c.hx/x,.5),Math.max(c.hy/x,.5));let Ve=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)/x);P("uRadius",Ve);let Vt=Y?ae?ae.depth/x:c.band??0:0;P("uBand",Vt);let Ue=B=>Math.min(Math.max(B,Vt),Math.max(0,(Math.min(c.hx,c.hy)-.5)/x));P("uFieldRadius",Ue(Ve));let[Ht,qt,Ut,An]=c.corners?c.corners.map(B=>Math.max(0,Math.min(B,c.hx-.5,c.hy-.5)/x)):[Ve,Ve,Ve,Ve];P("uCorners",Ht,qt,Ut,An),P("uFieldCorners",Ue(Ht),Ue(qt),Ue(Ut),Ue(An)),P("uBodyX",c.bodyX/x),P("uDrop",(c.droplet?.x??0)/x,(c.droplet?.r??0)/x,(c.droplet?.k??0)/x);let dn=c.droplets,so=dn?Math.min(ga.length,dn.length):0;P("uDropCount",so);for(let B=0;B<so;B++)P(ga[B],dn[B].x/x,dn[B].y/x,dn[B].r/x,dn[B].k/x);let Ke=c.blob;P("uBlob",(Ke?.x??0)/x,(Ke?.y??0)/x,(Ke?.hx??0)/x,(Ke?.hy??0)/x),P("uBlobShape",(Ke?.r??0)/x,(Ke?.k??0)/x),P("uBlobNeck",(Ke?.neck?.x??0)/x,(Ke?.neck?.w??0)/x),P("uBlobFade",Ke?.fade?.amount??0,Ke?.fade?.reach??.5);let Ft=Ke?.material;P("uBlobMat",ne(Ft?.frost??0),Math.max(0,Ft?.blur??0)/x,Math.max(.05,Ft?.bendCurve??1.6),.35*Math.max(.05,Ft?.bendDepth??1)),P("uBlobLine",Math.max(0,Ft?.borderWidth??0)/x,ne(Ft?.borderAlpha??0),Ft?1:0,ne(Ft?.borderShade??1));let et=Ft?.color??c.color;P("uBlobLook",et[0],et[1],et[2],Math.max(0,Ft?.saturation??c.tune?.saturation??1)),P("uBevel",Math.max(c.bevel,2));let Ne=c.tune??{};P("uRim",.55*c.strength*(Ne.rim??1)),P("uCaustic",.08*c.strength*(Ne.caustic??1)),P("uInner",.1*c.strength*(Ne.inner??1)),P("uTopRefl",.3*c.strength*(Ne.reflection??1)),P("uTopBase",.02*c.strength*(Ne.reflection??1)),P("uRimWidth",Math.max(.05,Ne.rimWidth??1)),P("uFresnel",.02*(Ne.fresnel??1));let Pn=c.reflection?ne(c.reflection.height*we.reach,we.reachMin,Math.max(we.reachMin,we.reachMax)):0,Yn=Math.max(.01,we.depth)*Math.max(1,Math.min(c.hx,c.hy,Pn||1/0))/x;P("uMirror",ne(we.line)*oe,we.band*oe,Yn,ne(we.dim)),P("uSoft",Math.max(0,we.soft)*Pn/x);let io=Math.max(we.near+we.mid+we.far,.001);P("uSeen",we.near/io,we.mid/io,we.far/io,Math.max(0,we.gain)),P("uBounce",Math.max(0,we.bounce),ne(we.tint)*De),P("uFall",Math.max(.05,we.fall)),P("uUnder",Math.max(0,we.under),Math.max(we.under+.001,we.underFull)),P("uBendCurve",Math.max(.05,Ne.bendCurve??1.6)),P("uEdgeBand",.35*Math.max(.05,Ne.bendDepth??1)),P("uSaturation",Math.max(0,Ne.saturation??1)),P("uFrostEdge",Math.max(.05,Ne.frostEdge??1)),P("uShadow",c.shadow*c.strength),P("uShadowSoft",c.shadowSoftness),P("uShadowOffset",c.shadowOffset),P("uShadowFlush",c.shadowFlush?1:0),P("uSurface",...c.surface),P("uColor",...c.color),P("uEdgeClear",c.edgeClear),P("uBorder",...c.border??c.color);let _n=c.outline&&c.outline.alpha>0?Math.max(0,c.outline.width):0;P("uBorderWidth",c.border?(Math.max(0,c.borderWidth??1)+_n)/x:0),P("uOutline",...c.outline?.color??c.color,_n?ne(c.outline.alpha):0),P("uOutlineWidth",_n/x),P("uBorderAlpha",ne(c.borderAlpha??1));let{aim:Mn,mix:fn}=no(c);P("uLightDir",Math.cos(Mn),Math.sin(Mn)),P("uLightMix",fn);let tt=c.glow??Bt(o);P("uGlow",(tt?.x??0)/x,(tt?.y??0)/x,(tt?.r??0)/x,Math.max(0,tt?.amount??0)),P("uGlowHalo",tt?.halo?tt.halo.around==="blob"&&Ke?2:1:0,ne(tt?.halo?.amount??0)),P("uGlowBlob",ne(tt?.blob??1));let ze=q.get(o),Fn=c.lightOf&&c.lightOf!==o?q.get(c.lightOf):void 0;if(Fn)ze={...Fn,x:Fn.x+Fn.sx-Fn.bodyX-c.screenX,y:Fn.y+Fn.sy-c.screenY};else if(Me.on&&c.pointerLight!==!1){if(!ze){let gt=K(o);ze={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!gt&&getComputedStyle(gt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},q.set(o,ze)}ze.sx=c.screenX+c.bodyX,ze.sy=c.screenY,ze.hx=c.hx,ze.hy=c.hy,ze.bodyX=c.bodyX,ze.blob=Ke?{x:Ke.x,y:Ke.y,hx:Ke.hx,hy:Ke.hy}:null;let B=ze.press||C.id!==-1&&Ie(o,ze)&&ye(o);B!==ze.press&&(j=!0,B&&(ze.x=C.x-c.screenX,ze.y=C.y-c.screenY,ze.onBlob=fe(ze)&&(Math.abs(C.x-ze.sx)>ze.hx||Math.abs(C.y-ze.sy)>ze.hy))),ze.press=B}let lo=ze?xo(ze,c):null;lo?P("uLight",lo[0]/x,lo[1]/x,lo[2]/x,lo[3]):P("uLight",0,0,1,0);let Sn=o.button===!0&&zt.on?$e.get(o):void 0,yo=Sn?Math.min(me,Sn.length/He):0;P("uNearCount",yo),yo&&P("uNearFade",Math.max(.01,zt.lightFade));for(let B=0;B<yo;B++){let gt=vt[B];for(let ft=0;ft<gt.length;ft++){let St=B*He+ft*4;P(gt[ft],Sn[St],Sn[St+1],Sn[St+2],Sn[St+3])}P(at[B],Sn[B*He+He-2],Sn[B*He+He-1])}if(Z&&k.sent.length===Ge.length&&Ge.every((B,gt)=>B===k.sent[gt]))return;k.sent=Ge.slice(),(t.width<re||t.height<le)&&(t.width=Math.max(t.width,re),t.height=Math.max(t.height,le)),e.viewport(0,0,re,le),e.activeTexture(e.TEXTURE0),$&&pe?$.held=y($.back,pe.back.canvas,!0,_e):e.bindTexture(e.TEXTURE_2D,$?.back.tex??ot.back),e.activeTexture(e.TEXTURE1),$&&pe?.front&&ve?y($.front,pe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ve&&$?.front.tex||ot.front),ee&&Re?([ee.pic,ee.was]=[ee.was,ee.pic],e.activeTexture(e.TEXTURE5),y(ee.next,se.canvas,!0)):ee&&(e.activeTexture(ee.since?e.TEXTURE5:e.TEXTURE2),y(ee.since?ee.next:ee.pic,se.canvas,!0)),it?.since&&(lt>=1?U(it):xe(it,lt,re,le)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,it?.pic.tex||ot.back),vn();let Sr=Y&&!Ke?.material?Math.max(0,Y.blur??0)*Math.min(1,Math.max(.05,Ne.frostEdge??1))*J:0,hn=Sr>=ct.sigma&&4*c.hx*c.hy*J*J>=ct.area?Math.min(ct.most,Math.floor(Sr/ct.texel)):0,Er=hn>=2?Math.ceil(re/hn)+1:0,Tr=hn>=2?Math.ceil(le/hn)+1:0;if(hn>=2&&bn(Er,Tr)){let B=1/(hn*de.w),gt=1/(hn*de.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ot.front),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Er,Tr),e.uniform4f(Ot,1,hn,B,gt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,re,le),e.bindTexture(e.TEXTURE_2D,de.tex),e.uniform4f(Ot,2,hn,B,gt),Gt=2}else Gt&&(e.uniform4f(Ot,0,1,0,0),Gt=0);let wt=_t(c,J,re,le,yo,!!tt?.halo);wt&&(e.enable(e.SCISSOR_TEST),e.scissor(wt.x,le-wt.y-wt.h,wt.w,wt.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,re,le),wt?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,wt.x,t.height-le+wt.y,wt.w,wt.h,wt.x,wt.y,wt.w,wt.h)):o.ctx.drawImage(t,0,t.height-le,re,le,0,0,re,le),o.drawn?.()},xn=new Set,Mt=o=>{let l=!1;for(let p of[...xn])p(o)?l=!0:xn.delete(p);return l},Cn=!1,Ln=0,wo=o=>{let l=Ln?Math.min((o-Ln)/1e3,.03333333333333333):.016666666666666666;Ln=o,Cn=Mt(l),Cn?requestAnimationFrame(wo):Ln=0},$n=()=>{Cn||!xn.size||(Cn=!0,requestAnimationFrame(wo))},wn=0,cn=0,oo=o=>{if(wn=0,kt)return;let l=cn?Math.min((o-cn)/1e3,1/30):1/60;cn=o;let p=Zt.matches,v=Se.active&&!p?1:0,R=Se.mix;Se.mix+=(v-Se.mix)*Math.min(1,l*6),Math.abs(Se.mix-v)<.002&&(Se.mix=v);let w=Se.moved||Se.mix!==R;Se.moved=!1;let c=Se.mix!==v;Pe=nt||c,Mt(l)&&(c=Pe=!0);let k=zt.on;if(!k&&$e.size){for(let x of $e.keys())x.near=void 0,x.dirty=!0;$e.clear()}let z=[],J=!1,re=!1,le=nn;nn=!1;for(let x of We){let Y=x.step(l,p),Z=tn(x,l,p),$=Y||Z,pe=rt(x,l,p),ve=sn(x,l,p),he=pe||ve;($||he)&&(c=Pe=!0);let _e=k&&x.button===!0;_e&&x.visible!==ln.has(x)&&(le=!0);let De=m.delete(x);if(!x.visible)continue;let oe=x.repaint===!0;if(x.around==="changed"){let ce=ie.get(x);ce&&J?re=!0:(x.around=void 0,ce&&(J=De=ce.due=!0))}if($||he||x.dirty||oe||w||De){let ce=!($||he||x.dirty||oe||w),ee=x.dirty;x.dirty=!1,x.repaint=!1;let Re=!($||he||ee||oe);_e?z.push({v:x,refresh:ee,repaint:$||ee||oe,kept:ce,lightOnly:Re}):kn(x,ee,$||ee||oe,void 0,ce,Re)}}if(k&&(z.length||le)){let x=new Map;for(let $ of z)x.set($.v,$.v.lens($.refresh));let{changed:Y,regrouped:Z}=Pt(x);for(let $ of z)kn($.v,$.refresh,$.repaint||Z.has($.v),x.get($.v),$.kept,$.lightOnly&&!Y.has($.v)&&!Z.has($.v));for(let $ of Y)$.visible&&!z.some(pe=>pe.v===$)&&kn($,!1,Z.has($),x.get($))}if(j&&(c=!0),j=!1,c)for(let x of te)x.busy=!0;if(te.length=0,nt=c,c)Be();else{wn||(cn=0);let x=!1;for(let[Y,Z]of ie)Z.busy&&(Z.busy=!1,Z.due=!0,Z.at=0,Y.repaint=!0,x=!0);x&&Be()}(m.size||re)&&Be()},Be=()=>{!wn&&!kt&&(wn=requestAnimationFrame(oo))},Bn=()=>{for(let o of We)o.dirty=!0;Be()},qe=120,st={at:0,timer:0,boxes:new Set,beside:new Set},$t=()=>{let o=qe-(performance.now()-st.at);if(o>1){st.timer=window.setTimeout($t,o);return}st.timer=0,st.boxes.clear();let l=!1;for(let p of st.beside)We.has(p)&&(p.around="changed",l=!0);st.beside.clear(),l&&Be()};window.addEventListener("scroll",o=>{let l=o.target instanceof Element?o.target:null;if(!(!l||!ie.size)){if(!st.boxes.has(l)){st.boxes.add(l);let p;for(let[v,R]of ie){if(!v.visible||!R.w||st.beside.has(v)||l.contains(v.canvas))continue;p??(p=l.getBoundingClientRect());let w=v.canvas.getBoundingClientRect();p.right>w.left-R.reach&&p.left<w.right+R.reach&&p.bottom>w.top-R.reach&&p.top<w.bottom+R.reach&&(st.beside.add(v),v.around="moving")}}st.at=o.timeStamp,st.timer||(st.timer=window.setTimeout($t,qe))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Se.x=o.clientX,Se.y=o.clientY,Se.active=!0,Se.moved=!0,Be())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Se.active=!1,Se.moved=!0,Be()}),window.addEventListener("pointerdown",o=>{if(!Le.on||o.button!==0||Zt.matches||!(o.target instanceof Node)||bo.has(o))return;let l=null,p=null;for(let w of We){let c=K(w);if(!(w.pull!==!0||!c||!c.contains(o.target)||c.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Qe.get(w)?.by)return;(!p||p.contains(c))&&(l=w,p=c)}}if(!l||!p)return;let v=It(l);if(!v.moved){let w=getComputedStyle(p).translate;v.own=!w||w==="none"?null:w.split(" ")}let R=Xe(p,v);v.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:R.x,cy:R.y,lastX:R.x,lastY:R.y,size:Math.max(p.offsetWidth,p.offsetHeight)},v.driftX=v.driftY=0,l.held=!0,Be()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let l of Qe.values())l.by?.id===o.pointerId&&(l.by.nowX=o.clientX,l.by.nowY=o.clientY,Be())},{passive:!0,capture:!0});let pt=o=>{for(let[l,p]of Qe)p.by?.id===o.pointerId&&(At(l,p),Be())};window.addEventListener("pointerup",pt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",pt,{passive:!0,capture:!0});let ro=()=>{Se.moved=!0,Be()};window.addEventListener("pointermove",o=>{!Me.on||o.pointerId!==C.id||(C.x=o.clientX,C.y=o.clientY,C.over=o.target,ro())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Me.on||o.button!==0||bo.has(o)||(C.x=o.clientX,C.y=o.clientY,C.over=o.target,C.id=o.pointerId,ro())},{passive:!0,capture:!0});let Vn=o=>{if(o.pointerId===C.id){C.id=-1;for(let l of q.values())l.press=!1;ro()}};window.addEventListener("pointerup",Vn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Vn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||bo.has(o)||!(o.target instanceof Node))return;let l=o.target instanceof Element?o.target.closest(be):null,p=l&&!l.matches('[data-disabled], [aria-disabled="true"]')?l:null,v=null,R=null;for(let c of We){let k=K(c);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(c.button===!0?!(c.pressArea??k).contains(o.target):!p||c.choices===!1||!c.visible||!k.contains(p))||(!R||R.contains(k))&&(v=c,R=k)}let w=v&&Lt(v,o.clientX,o.clientY,v.button===!0?void 0:p??void 0);w&&(w.by=o.pointerId)},{passive:!0,capture:!0});let ao=o=>{for(let l of je.values())l.by===o.pointerId&&(l.by=-1,Be())};window.addEventListener("pointerup",ao,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ao,{passive:!0,capture:!0});let qn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let l=o.type==="keydown";if(l&&o.repeat)return;if(!l){for(let k of je.values())k.key=!1;return Be()}let p=document.activeElement;if(!p)return;let v=p.closest(be),R=v&&!v.matches('[data-disabled], [aria-disabled="true"]')?v:null,w=null,c=null;for(let k of We){let z=K(k);if(!(!z||z.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!p.contains(k.canvas))continue;let J=Lt(k);J&&(J.key=!0)}else R&&k.choices!==!1&&k.visible&&z.contains(R)&&(!c||c.contains(z))&&(w=k,c=z)}if(w&&R){let k=R.getBoundingClientRect(),z=Lt(w,k.left+k.width/2,k.top+k.height/2,R);z&&(z.key=!0)}Be()};window.addEventListener("keydown",qn,!0),window.addEventListener("keyup",qn,!0),window.addEventListener("focusout",()=>{for(let o of je.values())o.key=!1;Be()},!0);let yn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let l=o.type==="keydown";if(l&&(!Me.on||o.repeat))return;let p=document.activeElement;for(let[v,R]of q){let w=l&&!R.free&&!!p&&p.contains(v.canvas);w&&!R.key&&!R.press&&(R.x=R.bodyX,R.y=0),R.key=w}Be()};return window.addEventListener("keydown",yn,!0),window.addEventListener("keyup",yn,!0),window.addEventListener("focusout",()=>{for(let o of q.values())o.key=!1;Be()},!0),new MutationObserver(Bn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Bn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Bn),window.addEventListener("resize",Bn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{kt=!0;for(let o of We)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,l]of Qe){let p=K(o);o.held=!1,p&&l.moved&&(p.style.translate=""),p&&l.scaled&&(p.style.scale="")}Qe.clear(),$n(),Ao=void 0}),{add:o=>{We.add(o),nn=!0,Be()},remove:o=>{We.delete(o),q.delete(o),je.delete(o),o.button===!0&&(nn=!0,Be()),$e.delete(o),ln.delete(o),o.near=void 0;let l=Qe.get(o);if(l){Qe.delete(o),o.held=!1;let R=K(o);R&&l.moved&&(R.style.translate=""),R&&l.scaled&&(R.style.scale="")}let p=ie.get(o);p&&(ie.delete(o),m.delete(o),clearTimeout(p.timer),e.deleteTexture(p.pic.tex),e.deleteTexture(p.was.tex),e.deleteTexture(p.next.tex));let v=V.get(o);v&&(V.delete(o),e.deleteTexture(v.back.tex),e.deleteTexture(v.front.tex))},wake:Be,light:(o,l)=>{o.button===!0||l?.press?Lt(o,void 0,void 0,void 0,l?.on,l?.press===!0&&o.button!==!0,l?.brief):Lt(o,void 0,void 0,l?.on??K(o)??void 0,void 0,!1,l?.brief)},lit:o=>(je.get(o)?.glow.x??0)>.004||(q.get(o)?.glow.x??0)>.004,drive:o=>(xn.add(o),kt?$n():Be(),()=>{xn.delete(o)}),resolveColor:en}}var Ao;function Fo(){return typeof window>"u"?null:(Ao===void 0&&(Ao=Ns()),Ao)}var Os=Symbol.for("pv"),Gs=0;function gn(t,e,n,s,r,a){e||(e={});var i,d,h=e;if("ref"in h&&typeof t!="function")for(d in h={},e)d=="ref"?i=e[d]:h[d]=e[d];var b={type:t,props:h,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Os,__v:--Gs,__i:-1,__u:0};return(r||a)&&(b.__source=r,b.__self=a),ge.vnode&&ge.vnode(b),b}var xa=1.08,Is=1.04,wa=.08,Hs=6,Us=.25,ya=new WeakMap;var _a=.16,Ma=.15,Do={x:24,y:20},vo={amount:.5,in:30,out:5,even:4,back:12},No={after:120,apart:50},Sa=0,Ea=0;function zs(t,e){let n=()=>{let s=Math.max(Sa,Ea+No.after)-performance.now();if(s>0)return t(window.setTimeout(n,s));Sa=performance.now()+No.apart,t(0),e()};t(window.setTimeout(n,No.after))}var ir=24,lr=128,ur=`
${ba}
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
`;function Ws(){return gn("style",{href:"liquid-glass",precedence:"default",children:ur})}function Ta({material:t="clear",droplet:e="none",tint:n=.6,blur:s=0,backdrop:r,live:a=!1,slack:i=0,except:d,trigger:h,disabled:b=!1,swell:u=!0,pulse:g,pulseHold:y,pull:f=!0,restHeight:T,optics:O}){let G=Et(null),A=Et(e);A.current=e;let L=Math.max(0,typeof i=="number"?i:i.x??0),S=Math.max(0,typeof i=="number"?i:i.y??0),M=typeof i=="object"&&!!i.fixedWidth,Q=Et({tint:n,blur:s,optics:O,restHeight:T});Q.current={tint:n,blur:s,optics:O,restHeight:T};let V=Et(null);mn(()=>V.current?.(),[e,n,s,O,T]);let se=Et(null),te=Et(y);te.current=y;let ie=Et(null),ue=Et(e);mn(()=>{let E=ue.current;ue.current=e,E!==e&&E!=="none"&&e!=="none"&&ie.current?.()},[e]);let m=Et(g);return mn(()=>{Object.is(m.current,g)||(m.current=g,se.current?.())},[g]),mn(()=>{let E=G.current,_=E?.parentElement,X=E?.getContext("2d"),H=b?null:Fo();if(!E||!_||!X||!H)return;let W=t==="clear",N=0,I=0,F=!1,U=null,xe=null,ke=[1,1,1],Ae=[[1,1,1],[1,1,1]],Pe=null,nt=1,ot=null,Tt=!1,Oe=1,ct=!1,Ot=!1,Gt=!1,de=!1,bn=!1,D={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Xt={x:0,v:0},Ge={x:0,v:0},Ze={x:0,v:0},Rt={x:1,v:0},P={x:0,v:0},Ee=[],vn=[],rn=(me,vt,at,He)=>{let dt=`${vt.toFixed(1)}|${at.toFixed(3)}|${He.toFixed(3)}`;if(vn[me]===dt)return;vn[me]=dt;let xt=Ee[me].el.style;xt.setProperty("--glass-drop-x",`${vt.toFixed(1)}px`),xt.setProperty("--glass-drop-size",at.toFixed(3)),xt.setProperty("--glass-drop-out",He.toFixed(3))},We=0,Zt=0,kt=0,Qt=0,yt=[],an=0,Ct=0,en=0,Se=!1,C=()=>{Se=!1,de?(Ge.v+=Do.x,Ze.v+=Do.y):en=_a},q=0,j=0,K="",fe="",Ie="",ye=me=>{K!==me&&(K=me,me?_.style.setProperty("--glass-bend",me):_.style.removeProperty("--glass-bend"))},rt=()=>1+2*Hs/Math.max(N,1),be={canvas:E,ctx:X,dirty:!0,visible:!1,button:u,pull:f&&u,grow:1,step:(me,vt)=>{if(vt){Xt.x=Ge.x=Ze.x=Xt.v=Ge.v=Ze.v=0,P.x=F&&A.current==="apart"?1:0,P.v=0;for(let Fe of yt)Fe.x=P.x,Fe.v=0;return an=P.x?0:1,j=de?1:0,Ct=en=q=0,Se=!1,ye(""),Rt.x=1,be.grow=1,Oe!==1&&(be.dirty=!0),Oe=1,!1}let at=Ct>0;Ct=Math.max(0,Ct-me);let He=en>0;en=Math.max(0,en-me);let dt=de||at||He?1:0,xt=Gt||u&&be.held===!0||at,$e=xt?Math.min(xa,rt()):dt?Math.min(Is,rt()):1,ln=Ye(Xt,xt?1:0,bt.press,me),nn=Ye(Ge,dt,bt.hoverX,me),Un=Ye(Ze,dt,bt.hoverY,me),zn=Ye(Rt,$e,bt.press,me),mt=A.current==="apart"&&be.visible&&!Gt,Pt=Ee.length>0,un=F?Ye(P,mt?1:0,Pt?mt?bt.budBody:bt.budIn:mt?bt.dropletOut:bt.dropletIn,me):!1;Qt=Pt&&mt?Qt+me:0;for(let Fe=0;Fe<Ee.length;Fe++){let _t=mt&&Qt>=Jt.wait+(Fe?Jt.lead+(Fe-1)*Jt.stagger:0);(Ye(yt[Fe]??(yt[Fe]={x:0,v:0}),_t?1:0,_t?bt.budOut:bt.budIn,me)||mt&&!_t)&&(un=!0)}an=ne(an+(mt?-1:1)*me*12),Se&&(mt||P.x<Ma)&&C(),q=ne(q+((at?1:0)-q)*Math.min(1,me*(at?vo.in:vo.out))),!at&&q<.004&&(q=0),j=ne(j+(dt-j)*Math.min(1,me*(dt>j?vo.even:vo.back)));let Wn=q*vo.amount*2*wa;ye(q?`${(1+Wn*(Ge.x-j)*I/Math.max(N,1)).toFixed(4)} ${(1+Wn*(Ze.x-j)).toFixed(4)}`:""),be.grow=Rt.x;let Xn=1-Oe>.004;return Oe=Xn?Oe+(1-Oe)*Math.min(1,me*14):1,ln||nn||Un||zn||un||at||He||Se||q>0||Xn||W&&a&&be.visible},lens:me=>{if(me){N=_.offsetWidth,I=_.offsetHeight;let x=getComputedStyle(_),Y=oe=>oe.endsWith("%")?Math.min(N,I)*parseFloat(oe)/100:parseFloat(oe)||0,Z=Y(x.borderTopLeftRadius);U=Z>=Math.min(N,I)/2-.5?null:Z;let $=[Z,Y(x.borderTopRightRadius),Y(x.borderBottomRightRadius),Y(x.borderBottomLeftRadius)];xe=U!==null&&$.some(oe=>Math.abs(oe-Z)>.01)?$:null;let pe=F,ve=A.current==="none"?[]:[..._.children].filter(oe=>oe.hasAttribute("data-glass-drop"));F=ve.length>0;let he=ve.length===1?ve[0].dataset.glassDrop:"",_e=he==="above"||he==="beside";Ee=ve.length>1||_e?ve.map(oe=>({x:oe.offsetLeft+_.clientLeft+oe.offsetWidth/2-N/2,y:oe.offsetTop+_.clientTop+oe.offsetHeight/2-I/2,r:oe.offsetWidth/2,el:oe})).sort((oe,ce)=>oe.x-ce.x).slice(0,4):[],vn.length=0,We=Ee.length>1?Math.max(0,N/2-(Ee[0].x-Ee[0].r-Math.max(0,Ee[1].x-Ee[1].r-Ee[0].x-Ee[0].r))):0,Zt=he==="above"?Math.max(0,-I/2-(Ee[0].y-Ee[0].r)):0,kt=he!=="beside"?0:Ee[0].x<0?-Math.max(0,-N/2-(Ee[0].x-Ee[0].r)):Math.max(0,Ee[0].x+Ee[0].r-N/2),F!==pe&&H.wake();let De=H.resolveColor(Po(_.parentElement));if(ke=[De[0],De[1],De[2]],W){let oe=Q.current.optics,ce=.2126*ke[0]+.7152*ke[1]+.0722*ke[2],ee=oe?.tintColor||getComputedStyle(_).getPropertyValue("--glass-tint").trim()||(ce>.5?"":oe?.dark?.tintColor??""),Re=ee?H.resolveColor(ee):null,it=Re?[Re[0],Re[1],Re[2]]:ce>.5?[1,1,1]:[0,0,0],lt=.2126*it[0]+.7152*it[1]+.0722*it[2]>.5?"light":"dark";_.dataset.glassTone!==lt&&(_.dataset.glassTone=lt),Tt=lt==="dark",Ae=[it,it];let ut=Tt?{...oe,...oe?.dark}:oe,ae=ut?.borderColor&&(ut.borderAlpha??0)>0?H.resolveColor(ut.borderColor):null;Pe=ae?[[ae[0],ae[1],ae[2]],[ae[0],ae[1],ae[2]]]:null,nt=ae?ne((ut?.borderAlpha??0)*ae[3]):1;let Ve=(ut?.outlineAlpha??0)>0?H.resolveColor(ut?.outlineColor||"#000000"):null;ot=Ve?{color:[Ve[0],Ve[1],Ve[2]],alpha:ne((ut?.outlineAlpha??0)*Ve[3])}:null,Oe=1,Ot=!0}else{let oe="glassReady"in _.dataset,ce=_.style.transition;_.style.transition="none",oe&&delete _.dataset.glassReady;let ee=getComputedStyle(_),Re=H.resolveColor(ee.backgroundColor),it=ee.borderTopStyle==="solid"&&parseFloat(ee.borderTopWidth)||0,lt=H.resolveColor(ee.borderTopColor),ut=ee.backgroundImage!=="none"||ee.borderTopStyle!=="solid"&&ee.borderTopStyle!=="none";oe&&(_.dataset.glassReady="",getComputedStyle(_).backgroundColor),_.style.transition=ce;let ae=Hn(ke,[Re[0],Re[1],Re[2]],Re[3]),Ve=it>0&&lt[3]>.02?Hn(ae,[lt[0],lt[1],lt[2]],lt[3]):null;ct=ut||Re[3]<.02&&!Ve;let Vt=Ot?Hn(Ae[0],Ae[1],Oe):ae,Ue=Ot&&Pe?Hn(Pe[0],Pe[1],Oe):Ve??ae,Ht=Ot&&(Vt.some((qt,Ut)=>Math.abs(qt-ae[Ut])>.004)||!!Pe!=!!Ve);Ae=[Vt,ae],Pe=Ve?[Ue,Ve]:null,Oe=Ht?0:1,Ot=!0,Ht&&H.wake()}}if(N<2||I<2)return null;if(ct)return bn&&(bn=!1,delete _.dataset.glassReady),null;let vt=ne(Xt.x,-.12,1.15),at=Math.max(.5,Rt.x),He=Te(1,Math.min(xa,rt()),vt)/at,dt=I*wa/at,xt=Ee.length>0,$e=F?ne(P.x,0,xt?1.2:1.06):0,ln=xt?We*$e:I*(1+Us)*$e,nn=Zt*(1-$e),Un=Math.abs(kt)*(1-$e),zn=Math.sign(kt),mt=Math.max(1,Q.current.restHeight??I),Pt=I/2*He+dt*Ze.x,un=(N/2-I/2)*He+dt*Te(Ge.x-Ze.x,Ge.x*.5,Kt(0,.15,$e)),Wn=xt?Math.ceil((Ee[Ee.length-1].x-(N/2-We))*Jt.overshoot)+2:0,Xn=Math.max(N/2*He+dt*Ge.x,!xt&&$e>.001?un+Pt:0),Fe=be.pulled?.sx??1,_t=be.pulled?.sy??1,kn=Fe===1&&_t===1?0:Math.max(N,I)<=Le.smallUntil?Le.smallStretchMax:Le.stretchMax,xn=u?Math.ceil(sr(I)/4)+3:0,Mt=Q.current.optics,Cn=(Mt?.shadow??1)>0,Ln=(u?34:34*.6)*Math.max(.05,Mt?.shadowSoftness??1)*1.5,wo=((u?22:22*.5)*Math.max(0,Mt?.shadowOffset??1)*1.6+Ln)/Qn,$n=Cn&&(Mt?.shadowSoftness??1)>1?Math.ceil(mt*Ln/Qn)+8:0,wn=Mt?.bendMode!=="bezel"?0:Mt.bendDepth===void 0?Math.min(.3*Math.min(N,I),36):ne(Mt.bendDepth)*Math.min(N,I)/2,cn=wn>0?{depth:wn,bend:(Mt?.refraction??2)*.5*wn,zoom:Mt?.zoom,split:.2*Math.max(0,Mt?.dispersion??.6),shine:Mt?.rimShine}:void 0,oo=cn&&cn.bend<0?Math.ceil(-cn.bend)+2:0,Be=x=>Math.max(8,Math.ceil(Xn*(1+x)-N/2+2),xn,Wn,$n,oo,kt?Math.ceil(Math.abs(kt))+10:0),Bn=x=>Math.max(10,Math.ceil(Pt*(1+x)-I/2+2),xn,Math.ceil($n/3),oo,Zt?Math.ceil(Zt)+10:0),qe=Be(kn),st=Bn(kn),$t=Math.max(Cn?Math.round(mt*Math.max(.8,wo+.08)+4)+($n?8:0):st,oo),pt=st+(L>0||S>0?(ir-(Math.ceil(I)+st+$t)%ir)%ir:0),ro=kn?{x:qe-Be(0),top:st-Bn(0)}:void 0,Vn=L>0&&!M?(lr-(Math.ceil(N)+2*qe)%lr)%lr:0,ao=`${qe+N/2}px ${pt+I/2}px`,qn=Fe===1&&_t===1?"":`${(1/Fe).toFixed(6)} ${(1/_t).toFixed(6)}`;(qn!==fe||qn&&ao!==Ie)&&(E.style.transformOrigin=Ie=ao,E.style.scale=fe=qn);let yn=_.getBoundingClientRect(),o=ne(Xt.x),l=mt/Qn,p=Te(Qn*.42,62,o),v=U===null?999:U*(Pt/(I/2)),R=xe?xe.map(x=>x*(Pt/(I/2))):void 0,{tint:w,blur:c,optics:k}=Q.current,z=Math.max(ne(k?.light??1,0,3),1e-4),J=I*.34*_t*Kt(0,.15,$e)*(1-Kt(.8,1,$e)),re=Math.hypot(Pt*_t,ln*He*Fe/2)-Pt*_t,le=xt?Ee.flatMap((x,Y)=>{let Z=Math.min(yt[Y]?.x??0,1+Jt.overshoot),$=Te(Jt.seed,1,Kt(0,Math.min(1,Jt.grown+Y*Jt.grownStep),Z)),pe=Te(Te(Ee[0].x,x.x,ne(Jt.from)),x.x,Z);if(rn(Y,pe-x.x,$,ne(Z)),Z<=.001)return[];let ve=mt*Jt.softness*Kt(0,.15,Z)*(1-Kt(.8,1,Z));return[{x:pe,y:x.y+nn/2,r:x.r*$,k:ve*(1-.6*an)}]}):void 0;return{left:-qe-_.clientLeft,top:-pt-_.clientTop,width:N+2*qe+Vn,height:I+pt+$t,room:ro,unit:l,cx:qe+N/2,cy:pt+I/2-nn/2,hx:((N/2-ln/2)*He+dt*Ge.x)*Fe+Un/2,hy:Pt*_t+nn/2,radius:v,corners:R,bodyX:-ln/2*He*Fe+zn*Un/2,droplets:le,droplet:!xt&&$e>.001?{x:un*Fe,r:Pt*_t,k:Te(J,Math.min(J,4*re),an)}:void 0,bevel:(U===null?p:Math.min(p,v/l*1.2))*Math.max(.05,k?.bevel??1),band:U===null||F?void 0:p*.35*Math.max(.05,k?.bendDepth??1),shadow:.12*Te(.55,1,o)*Math.max(0,k?.shadow??1)/z,shadowSoftness:34*Te(.6,1,o)*Math.max(.05,k?.shadowSoftness??1),shadowOffset:22*Te(.5,1,o)*Math.max(0,k?.shadowOffset??1),shadowFlush:k?.shadowFlush,strength:z,tune:k&&{rim:k.rim,rimWidth:k.rimWidth,fresnel:k.fresnel,inner:k.inner,reflection:k.reflection,caustic:k.caustic,mirror:k.mirror,bendCurve:k.bendCurve,bendDepth:k.bendDepth,saturation:k.saturation,frostEdge:k.frostEdge},color:Hn(Ae[0],Ae[1],Oe),border:Pe?Hn(Pe[0],Pe[1],Oe):void 0,borderAlpha:W?nt:void 0,borderWidth:W?k?.borderWidth:void 0,outline:W&&ot?{...ot,width:Math.max(0,k?.outlineWidth??1)}:void 0,surface:ke,edgeClear:.2,cursorLight:k?.cursorLight??!0,pointerLight:!0,reflection:W?{height:mt,live:a,paint:(x,Y)=>{let Z=_.getBoundingClientRect(),$={left:Z.left+(Z.width-N)/2-qe,top:Z.top+(Z.height-I)/2-pt,width:N+2*qe+Vn,height:I+pt+$t};Bo(x,(r?_.closest(r):null)??document.body,$,Y,{skip:pe=>pe===_||pe.hasAttribute("data-glass-skip")||!!d&&pe.matches(d),onStale:Ce})}}:void 0,refraction:W?{paint:x=>{x.translate(qe,pt);let Y=va(ke),Z=Y!==D.fill;D.fill=Y,x.fillStyle=Y,x.fillRect(-qe,-pt,N+2*qe+Vn,I+pt+$t);let $=(r?_.closest(r):null)??document.body,pe=_.getBoundingClientRect(),ve=pe.left+(pe.width-N)/2,he=pe.top+(pe.height-I)/2,_e=x.canvas,De=`${_e.width}:${_e.height}:${Math.round(ve*2)}:${Math.round(he*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,oe=performance.now();D.ctx||(D.ctx=D.canvas.getContext("2d"));let ce={left:ve-qe,top:he-pt,right:ve+N+qe,bottom:he+I+$t},ee=ve-D.lx+scrollX-D.sx,Re=he-D.ly+scrollY-D.sy,it=D.pinned.filter(et=>{let Ne=et.getBoundingClientRect();return Ne.width>0&&Ne.height>0&&Ne.right>ce.left&&Ne.left<ce.right&&Ne.bottom>ce.top&&Ne.top<ce.bottom}),lt=scrollX===D.sx&&scrollY===D.sy?it.every(et=>D.painted.includes(et)):D.rigid&&!it.length&&!D.pins.some(et=>et.right>ee-qe&&et.left<ee+N+qe&&et.bottom>Re-pt&&et.top<Re+I+$t),ut=!a&&lt&&D.size===`${_e.width}:${_e.height}`&&Math.abs(ee)<.05&&Math.abs(Re)<.05,ae=x.getTransform(),Ve=De!==D.key,Vt=!a&&D.ex+D.ey>0&&lt&&ae.a===D.a&&ae.d===D.d&&ee-qe>D.box.left-.05&&Re-pt>D.box.top-.05&&ee+N+qe<D.box.right+.05&&Re+I+$t<D.box.bottom+.05,Ue=D.scrolled;D.scrolled=!1,D.near!==be.near&&(D.near=be.near,D.stale=!0);let Ht=oe-D.at>(a?12:"glassRapido"in _.dataset?30:120),qt=ut&&Ue,Ut=!!D.ctx&&(D.stale||(Vt?Z:Ve&&!ut||Ht&&!qt));if(clearTimeout(D.timer),D.timer=0,D.ctx&&Ut){D.stale=!1,D.key=De,D.at=oe,D.size=`${_e.width}:${_e.height}`,D.lx=ve,D.ly=he,D.sx=scrollX,D.sy=scrollY;let et=a?0:L,Ne=a?0:S,Pn=Math.round(et*ae.a),Yn=Math.round(Ne*ae.d);D.ex=Pn,D.ey=Yn,D.a=ae.a,D.d=ae.d,D.e=ae.e,D.f=ae.f,D.box={left:-qe-et,top:-pt-Ne,right:N+qe+et,bottom:I+$t+Ne};let io={left:ce.left-et,top:ce.top-Ne,right:ce.right+et,bottom:ce.bottom+Ne};(D.canvas.width!==_e.width+2*Pn||D.canvas.height!==_e.height+2*Yn)&&(D.canvas.width=_e.width+2*Pn,D.canvas.height=_e.height+2*Yn);let _n=D.ctx;_n.setTransform(1,0,0,1,0,0),_n.clearRect(0,0,D.canvas.width,D.canvas.height),_n.setTransform(ae.a,ae.b,ae.c,ae.d,ae.e+Pn,ae.f+Yn);let Mn={pinned:[],touched:!1,loose:!1};rr(_n,$,{origin:{left:ve,top:he},region:io,pinnedIn:ce,skip:fn=>fn===_||fn.hasAttribute("data-glass-skip")||!!be.near?.includes(fn)||!!d&&fn.matches(d),onStale:()=>{D.stale=!0,be.dirty=!0,H.wake()},found:Mn}),D.pinned=Mn.pinned,D.rigid=!Mn.loose,D.painted=[],D.pins=[];for(let fn of Mn.touched?Mn.pinned:[]){let tt=fn.getBoundingClientRect();tt.width>0&&tt.height>0&&tt.right>ce.left&&tt.left<ce.right&&tt.bottom>ce.top&&tt.top<ce.bottom&&(D.painted.push(fn),D.pins.push({left:tt.left-ve,top:tt.top-he,right:tt.right-ve,bottom:tt.bottom-he}))}}x.save(),x.setTransform(1,0,0,1,0,0);let An=Vt&&!Ut,dn=An?-Math.round(D.ex+D.a*ee+D.e-ae.e):-D.ex,so=An?-Math.round(D.ey+D.d*Re+D.f-ae.f):-D.ey;x.drawImage(D.canvas,dn,so),x.restore(),(An?!ut||!Ue&&oe-D.at>No.after:qt&&Ht&&!Ut)&&zs(et=>D.timer=et,()=>{D.stale=!0,be.repaint=!0,H.wake()});let Ke=`${_e.width}:${_e.height}:${dn}:${so}`,Ft=Ke!==D.read;return D.read=Ke,An&&Ft&&(Ea=oe),Ut||Z||Ft},refract:Te(44,37,o)*Math.max(0,k?.refraction??1),magnify:Math.max(0,k?.magnify??0),dispersion:Math.max(0,k?.dispersion??.12),blurCenter:Math.max(0,k?.clearBlur??.35),blurEdge:Math.max(0,k?.clearBlurEdge??2.2),frost:ne(Tt?k?.dark?.tint??w:w),blur:c,blurMix:k?.frostMix,radial:k?.bendMode==="radial"?.065*Math.max(0,k?.refraction??1):void 0,bezel:cn}:void 0,screenX:yn.left+yn.width/2,screenY:yn.top+yn.height/2,scale:yn.width/Math.max(N*Fe,.001)}},drawn:()=>{bn||(bn=!0,_.dataset.glassReady="")},lost:()=>{delete _.dataset.glassReady,be.grow=1}},je=()=>_.matches(":disabled, [aria-disabled='true']"),Ce=()=>{be.dirty=!0,H.wake()};V.current=Ce,ie.current=()=>{!u||_.matches(":disabled")||(F&&A.current==="merged"&&P.x>=Ma?Se=!0:C(),Ce())},se.current=()=>{!u||_.matches(":disabled")||(de&&(Ge.v+=Do.x,Ze.v+=Do.y),Ct=Math.max(0,te.current??_a),H.light(be),Ce())},ya.set(_,()=>{H.light(be),Ce()});let Lt=()=>ya.delete(_),sn=()=>{!u||je()||(Gt=!0,H.wake())},Bt=()=>{Gt=!1,H.wake()},Qe=me=>{!u||me.pointerType!=="mouse"||je()||(de=!0,Ce())},It=()=>{Gt=!1,de=!1,Ce()},Xe=(h?_.closest(h):null)??_;Xe!==_&&(be.pressArea=Xe),Xe.addEventListener("pointerdown",sn),Xe.addEventListener("pointerup",Bt),Xe.addEventListener("pointercancel",Bt),Xe.addEventListener("pointerenter",Qe),Xe.addEventListener("pointerleave",It);let At=new IntersectionObserver(([me])=>{be.visible=me.isIntersecting,Ce()});At.observe(_);let tn=new ResizeObserver(Ce);tn.observe(_),_.addEventListener("glass-measure",Ce);let no=new MutationObserver(Ce);no.observe(_,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let xo=me=>{let vt=me.target instanceof Element?me.target:null;if(!vt)D.scrolled=!0;else if(vt.contains(_))D.stale=!0;else{let at=vt.getBoundingClientRect(),He=E.getBoundingClientRect();if(!(at.right>He.left&&at.left<He.right&&at.bottom>He.top&&at.top<He.bottom))return}be.repaint=!0,H.wake()};return H.add(be),()=>{H.remove(be),clearTimeout(D.timer),X.clearRect(0,0,E.width,E.height),At.disconnect(),tn.disconnect(),_.removeEventListener("glass-measure",Ce),no.disconnect(),Xe.removeEventListener("pointerdown",sn),Xe.removeEventListener("pointerup",Bt),Xe.removeEventListener("pointercancel",Bt),Xe.removeEventListener("pointerenter",Qe),Xe.removeEventListener("pointerleave",It),delete _.dataset.glassReady,delete _.dataset.glassTone,_.style.removeProperty("--glass-bend");for(let me of Ee)for(let vt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])me.el.style.removeProperty(vt);E.style.scale="",V.current=null,se.current=null,ie.current=null,Lt()}},[t,r,a,L,S,M,d,h,b,u,f]),gn(Dt,{children:[gn(Ws,{}),gn("canvas",{ref:G,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var cr=80,Oo=cr*1.35/120,Xs=.12,$s=.35,Vs=100,qs=80;function Ra(t,e,n){let s=getComputedStyle(t).borderTopLeftRadius;return s.endsWith("%")?Math.min(e,n)*parseFloat(s)/100:parseFloat(s)||0}var ka=new WeakMap;function Ca(t,e,n,s,r,a,i,d){let h=ka.get(e);h||ka.set(e,h=new Map);let b=h.get(n);if(!b){let u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(a)),u.setAttribute("height",String(i)),u.style.color=n,b=new Image,b.onload=d,b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,h.set(n,b)}b.complete&&b.naturalWidth&&t.drawImage(b,s,r,a,i)}var La=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Ys(t,e,n,s,r,a){let i=n.getBoundingClientRect(),d;try{d=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let h=b=>{if(b instanceof HTMLCanvasElement||b.hasAttribute("data-glass-highlight"))return;let u=getComputedStyle(b);if(u.display==="none"||u.visibility==="hidden")return;let g=b.getBoundingClientRect(),y=g.left-i.left,f=g.top-i.top;if(b instanceof SVGSVGElement){if(g.width<1||g.height<1)return;Ca(t,b,r(u.color),y,f,g.width,g.height,a),Ca(e,b,s,y,f,g.width,g.height,a);return}if(u.display!=="contents"&&g.width>1&&g.height>1){let T=Math.min(parseFloat(u.borderTopLeftRadius)||0,g.width/2,g.height/2);La(u.backgroundColor)&&(t.beginPath(),t.roundRect(y,f,g.width,g.height,T),t.fillStyle=u.backgroundColor,t.fill());let O=parseFloat(u.borderTopWidth)||0;O>0&&u.borderTopStyle!=="none"&&La(u.borderTopColor)&&(t.beginPath(),t.roundRect(y+O/2,f+O/2,g.width-O,g.height-O,Math.max(0,T-O/2)),t.lineWidth=O,t.strokeStyle=u.borderTopColor,t.stroke())}for(let T of b.childNodes)if(T instanceof Element)h(T);else if(T.nodeType===Node.TEXT_NODE&&T.textContent?.trim()){let O=document.createRange();O.selectNodeContents(T);let G=O.getBoundingClientRect();if(G.width<1)continue;let A=T.textContent.trim(),L=u.textTransform==="uppercase"?A.toLocaleUpperCase(d):u.textTransform==="lowercase"?A.toLocaleLowerCase(d):A;for(let[S,M]of[[t,r(u.color)],[e,s]]){S.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,S.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing,S.textAlign="left",S.textBaseline="alphabetic";let Q=S.measureText(L);S.fillStyle=M,S.fillText(L,G.left-i.left,G.top-i.top+(G.height-Q.fontBoundingBoxAscent-Q.fontBoundingBoxDescent)/2+Q.fontBoundingBoxAscent)}}};h(n)}function Ba({value:t,orientation:e,disabled:n=!1}){let s=Et(null),r=Et(null);return mn(()=>{let a=s.current,i=a?.parentElement,d=a?.getContext("2d"),h=n?null:Fo();if(!a||!i||!d||!h)return;let b=window.matchMedia("(prefers-reduced-motion: reduce)"),u=null,g=!1,y=!1,f=!1,T=-1,O=!1,G=null,A=null,L=!1,S=!1,M=0,Q=0,V=0,se=0,te=null,ie=[0,0,0],ue=[1,1,1],m="white",E=[1,1,1],_=C=>{let[q,j,K]=C.map(fe=>fe<=.04045?fe/12.92:((fe+.055)/1.055)**2.4);return .2126*q+.7152*j+.0722*K},X=C=>{let q=h.resolveColor(C),j=_([0,1,2].map(fe=>Te(E[fe],q[fe],q[3]))),K=_(E);return(Math.max(j,K)+.05)/(Math.min(j,K)+.05)},H=C=>!i.style.getPropertyValue("--glass-op-clara")&&X(m)>=X(C)?m:C,W={x:0,v:0},N={x:0,v:0},I={x:0,v:0},F={x:0,v:0},U={x:0,v:0},xe={x:0,v:0},ke={x:1,v:0},Ae=C=>{W.x=C.x,N.x=C.y,I.x=C.w,F.x=C.h,U.x=C.r??Math.min(C.w,C.h)/2,W.v=N.v=I.v=F.v=U.v=0},Pe=()=>[...i.querySelectorAll("[data-glass-op]")].map(C=>{let q=i.getBoundingClientRect(),j=C.getBoundingClientRect();return{el:C,x:j.left-q.left+j.width/2,y:j.top-q.top+j.height/2,w:j.width,h:j.height}}),nt=C=>C.length>=2&&Math.min(...C.map(q=>q.x+q.w/2))>Math.max(...C.map(q=>q.x-q.w/2))&&Math.max(...C.map(q=>q.y))-Math.min(...C.map(q=>q.y))>.5,ot=()=>{if(e==="vertical"||e==="horizontal")y=e==="vertical";else{let C=i.getAttribute("aria-orientation")??i.getAttribute("data-orientation");y=C==="vertical"||C==="horizontal"?C==="vertical":nt(Pe())}i.style.touchAction=y?"pan-x":"pan-y"},Tt=(C,q,j,K,fe)=>{if(y){let ye=j.map(rt=>rt.y);return{x:K.x,y:ne(q,Math.min(...ye),Math.max(...ye)),w:K.w,h:K.h,r:fe}}let Ie=j.map(ye=>ye.x);return{x:ne(C,Math.min(...Ie),Math.max(...Ie)),y:K.y,w:K.w,h:K.h,r:fe}},Oe=(C,q,j=Pe())=>{let K=y&&nt(j),fe=null,Ie=1/0;for(let ye of j){let rt=y?Math.abs(ye.y-q)+(K?0:Math.max(0,Math.abs(ye.x-C)-ye.w/2)*4):Math.abs(ye.x-C)+Math.abs(ye.y-q)*4;rt<Ie&&(Ie=rt,fe=ye)}return fe},ct=()=>{g=!1,xe.x=xe.v=0,L=S=!1,ke.x=1,ke.v=0,te?.cancel(),te=null,u&&Ae(u),delete i.dataset.glassMoving,delete i.dataset.glassTraveling,de.dirty=!0,setTimeout(()=>{let C=i.querySelector("[data-glass-highlight]")?.parentElement;!g&&C&&(m=getComputedStyle(C).color)},400)},Ot=!1,Gt=()=>{g||!u||(Ae(u),g=!0)},de={canvas:a,ctx:d,dirty:!1,visible:!1,step:(C,q)=>{if(!g||!u)return!1;if(q)return ct(),!1;let j=u,K=G!==null||A!==null;if(K){let It=Pe(),Xe=G??W.x,At=A??N.x,tn=Oe(Xe,At,It);tn&&It.length&&(j=Tt(Xe,At,It,tn,u.r))}else L&&(j={x:W.x,y:N.x,w:I.x,h:F.x,r:u.r});let fe=K?bt.drag:bt.slide,Ie=Ye(W,j.x,fe,C),ye=Ye(N,j.y,fe,C),rt=Ye(I,j.w,fe,C),be=Ye(F,j.h,fe,C),je=j.r!==null&&Ye(U,j.r,fe,C),Ce=!K&&Math.hypot(W.x-j.x,N.x-j.y)>(y?u.h:u.w)*.06;Ot&&!Ce&&!f&&!L&&!S&&h.light(de,{brief:!0}),Ot=Ce;let Lt=f||Ce||L;!Lt||S?delete i.dataset.glassTraveling:"glassMoving"in i.dataset&&(i.dataset.glassTraveling="");let sn=Ye(xe,Lt?1:0,bt.press,C),Bt=Ye(ke,S?0:1,bt.press,C);if(S&&ke.x<.02)return ct(),!1;let Qe=Ie||ye||rt||be||sn||je||Bt;return!Qe&&!f&&!L&&!h.lit(de)&&ct(),Qe},lens:()=>{if(!g||!u)return null;let C=ne(ke.x,0,1.15);if(C<.02)return null;let q=ne(xe.x,-.12,1.15),j=ne(xe.x),K=1-j,fe=16,Ie=Math.max(u.h,F.x),ye=Math.round(Ie*.3+6),rt=Math.round(Ie*1.1+8),be=i.getBoundingClientRect(),je=F.x/cr*C,Ce=1+$s*q,Lt=I.x/2*(1+Xs*q)*C,sn=F.x/2*Ce*C,Bt=Te(cr*.42,62*Oo,j),Qe=u.r===null,It=Qe?999:Math.min(U.x*Ce*C,Lt,sn);return{left:-fe,top:-ye,width:i.offsetWidth+2*fe,height:i.offsetHeight+ye+rt,unit:je,cx:fe+W.x,cy:ye+N.x,hx:Lt,hy:sn,radius:It,bodyX:0,bevel:Qe?Bt:Math.min(Bt,It/je*1.2),band:Qe?void 0:Bt*.35,shadow:.12*Te(.55,1,j),shadowSoftness:34*Oo*Te(.6,1,j),shadowOffset:22*Oo*Te(.5,1,j),strength:j,color:ie,surface:ue,edgeClear:0,refraction:{paint:(Xe,At)=>{Xe.translate(fe,ye),At.translate(fe,ye),Ys(Xe,At,i,m,H,()=>{de.dirty=!0,h.wake()})},refract:Te(6,37,j)*Oo*Te(.06,1,j),magnify:.12*j,dispersion:.12*j,blurCenter:Te(.35,4,K),blurEdge:Te(2.2,4,K),frost:K},cursorLight:!0,pointerLight:!0,reflection:{height:Ie,paint:(Xe,At)=>{Bo(Xe,document.body,{left:be.left-fe,top:be.top-ye,width:i.offsetWidth+2*fe,height:i.offsetHeight+ye+rt},At,{skip:tn=>tn===a||tn.hasAttribute("data-glass-skip"),onStale:()=>{de.dirty=!0,h.wake()}})}},screenX:be.left+W.x,screenY:be.top+N.x}},drawn:()=>{!g||"glassMoving"in i.dataset||(i.dataset.glassMoving="",i.dataset.glassTraveling="")},lost:()=>{clearTimeout(M),clearTimeout(Q),f=!1,T=-1,G=A=null,ct()}},bn=()=>{let C=i.querySelector("[data-glass-highlight]"),q=C?.parentElement;if(!C||!q)return null;let j=i.getBoundingClientRect(),K=q.getBoundingClientRect();if(K.width<2||K.height<2)return null;let fe=h.resolveColor(getComputedStyle(C).backgroundColor);ie=[fe[0],fe[1],fe[2]];let Ie=h.resolveColor(getComputedStyle(i).getPropertyValue("--glass-chao").trim()||Po(i.parentElement));ue=[Ie[0],Ie[1],Ie[2]];let ye=h.resolveColor(getComputedStyle(i).backgroundColor);E=[Te(Ie[0],ye[0],ye[3]),Te(Ie[1],ye[1],ye[3]),Te(Ie[2],ye[2],ye[3])];let rt=getComputedStyle(q);g||(m=rt.color);let be=Ra(C,K.width,K.height);(rt.overflowX!=="visible"||rt.overflowY!=="visible")&&(be=Math.max(be,Ra(q,K.width,K.height)));let je=K.width,Ce=K.height;return{x:K.left-j.left+je/2,y:K.top-j.top+Ce/2,w:je,h:Ce,r:be>=Math.min(je,Ce)/2-.5?null:be}},D=C=>{let q=m,j=u,K=bn();if(!(K&&j&&Math.abs(K.x-j.x)<.5&&Math.abs(K.y-j.y)<.5&&Math.abs(K.w-j.w)<.5&&Math.abs(K.h-j.h)<.5&&K.r===j.r)){if(L&&(L=S=!1,clearTimeout(Q),te?.cancel(),te=null),!C||O||!K||!j||!de.visible||b.matches){u=K,g&&!f&&ct();return}m=q,Gt(),u=K,h.wake()}};r.current=D,D(!1);let Xt=0,Ge=0,Ze=!1,Rt=C=>C.clientX-i.getBoundingClientRect().left,P=C=>C.clientY-i.getBoundingClientRect().top,Ee=()=>{if(M=0,!f||g||!u||!de.visible)return;let C=Pe();if(!C.length)return;let q=G??Xt,j=A??Ge,K=Oe(q,j,C);if(!K)return;Ae(Tt(q,j,C,K,u.r)),ke.x=ke.v=0,xe.x=1,xe.v=0,L=g=!0,G=q,A=j;let fe=i.querySelector("[data-glass-highlight]");te=fe?.animate([{opacity:getComputedStyle(fe).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,h.wake()},vn=()=>{Q=0,!(!L||f)&&(S=!0,te?.reverse(),h.wake())},rn=C=>{if(C.pointerId!==T)return;se=performance.now();let q=Rt(C),j=P(C);!Ze&&Math.abs(y?j-Ge:q-Xt)<4||(Ze=!0,y?A=j:G=q,M&&(clearTimeout(M),Ee()),h.wake())},We=C=>{if(C.pointerId===T){if(T=-1,removeEventListener("pointermove",rn),removeEventListener("pointerup",We),removeEventListener("pointercancel",We),clearTimeout(M),M=0,f=!1,Ze&&(G!==null||A!==null)&&C.type==="pointerup"){let q=Oe(G??W.x,A??N.x);q&&!q.el.querySelector("[data-glass-highlight]")?(q.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),q.el.click()):L=!1}L&&(C.type==="pointercancel"?vn():Q=window.setTimeout(vn,qs)),G=A=null,h.wake(),clearTimeout(V),V=window.setTimeout(()=>{g&&!f&&ct(),h.wake()},1200)}},Zt=()=>{T=-1,removeEventListener("pointermove",rn),removeEventListener("pointerup",We),removeEventListener("pointercancel",We),clearTimeout(M),M=0,f=!1,G=A=null,ct(),h.wake()},kt=C=>{if(O=!1,T!==-1&&performance.now()-se>800&&Zt(),C.button!==0||T!==-1||b.matches||!u||!de.visible)return;let q=C.target instanceof Element?C.target.closest("[data-glass-op]"):null;if(!q)return;clearTimeout(M),clearTimeout(Q),S&&ct(),ot(),f=!0,T=C.pointerId,se=performance.now(),clearTimeout(V),V=window.setTimeout(function K(){T!==-1&&(performance.now()-se>4e3?Zt():V=window.setTimeout(K,1e3))},1e3),Ze=!1,Xt=Rt(C),Ge=P(C),!g&&!q.querySelector("[data-glass-highlight]")&&!q.matches(':disabled, [aria-disabled="true"], [data-disabled]')?M=window.setTimeout(Ee,Vs):Gt(),addEventListener("pointermove",rn),addEventListener("pointerup",We),addEventListener("pointercancel",We),h.wake()},Qt=()=>{O=!0},yt=C=>{T!==-1&&C.preventDefault()};i.addEventListener("pointerdown",kt),i.addEventListener("keydown",Qt,{capture:!0}),i.addEventListener("dragstart",yt);let an=i.style.touchAction;ot();let Ct=new MutationObserver(()=>ot());Ct.observe(i,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let en=new IntersectionObserver(([C])=>{de.visible=C.isIntersecting});en.observe(i);let Se=new ResizeObserver(()=>{ot(),g||D(!1)});return Se.observe(i),h.add(de),()=>{h.remove(de),d.clearRect(0,0,a.width,a.height),en.disconnect(),Se.disconnect(),Ct.disconnect(),i.removeEventListener("pointerdown",kt),i.removeEventListener("keydown",Qt,{capture:!0}),i.removeEventListener("dragstart",yt),removeEventListener("pointermove",rn),removeEventListener("pointerup",We),removeEventListener("pointercancel",We),clearTimeout(M),clearTimeout(Q),clearTimeout(V),te?.cancel(),i.style.touchAction=an,r.current=null,delete i.dataset.glassMoving,delete i.dataset.glassTraveling}},[n,e]),mn(()=>{r.current?.(!0)},[t]),gn(Dt,{children:gn("canvas",{ref:s,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}function Aa(t,e,n,s,r,a){let i=Math.max(0,Math.min(a,s/2,r/2));t.beginPath(),t.roundRect(e,n,Math.max(s,0),Math.max(r,0),i)}function Pa(t,e){let{x:n,y:s,length:r,height:a,fillEnd:i}=e;Aa(t,n,s-a/2,r,a,a/2),t.fillStyle=e.track,t.fill();let d=Math.max(n+a,i);i<=n||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Aa(t,n,s-a/2,d-n,a,a/2),t.fillStyle=e.accent,t.fill(),t.restore())}function Fa(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function dr(t,e,n,s,r){let a=t.x-e;if(s>.9995){let d=t.v+n*a,h=Math.exp(-n*r);t.x=e+(a+d*r)*h,t.v=(t.v-n*d*r)*h}else{let d=n*Math.sqrt(1-s*s),h=(t.v+s*n*a)/d,b=Math.exp(-s*n*r),u=Math.cos(d*r),g=Math.sin(d*r),y=(a*u+h*g)*b;t.x=e+y,t.v=b*d*(h*u-a*g)-s*n*y}let i=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return i&&(t.x=e,t.v=0),!i}var fr={omega:16,zeta:.6};var Wt=(t,e,n)=>t+(e-t)*n,hr=t=>Math.max(0,Math.min(1,t)),mr={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function Da(t,e,n,s,r=mr){let a=Math.max(-.12,Math.min(1.15,t)),i=hr(t),d=Wt(e.w/2,n.w/2,a),h=Wt(e.h/2,n.h/2,a),b=s*(1-i),u=1-b;return{hx:d,hy:h,radius:Math.min(Wt(e.h/2,r.cornerRadius,i),Math.min(d,h)-1),bevel:Math.max(Wt(e.h*.42,r.bevelWidth,i),2),refract:Wt(r.restRefraction,r.refraction,i)*Wt(.06,1,u),mag:r.magnification*i,disp:r.dispersion*u,blurCenter:Wt(r.blurCenter,r.frostBlur,b),blurEdge:Wt(r.blurEdge,r.frostBlur,b),frost:b,rim:r.rimIntensity*Wt(.04,1,u),caustic:r.causticStrength*u,inner:r.innerShading*u,topRefl:r.topReflection*u,shadowOpacity:r.shadowOpacity*Wt(.55,1,i)*u,shadowSoftness:r.shadowSoftness*Wt(.6,1,i),shadowOffset:r.shadowOffset*Wt(.5,1,i)}}var Na={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function Oa(t){let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var js=2.27;function Ks(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Js=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),Zs=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Qs=`#version 300 es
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
`,Ga=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function Ia(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function Ha(t){let e=t.closest("[data-glass-tema]")?.getAttribute("data-glass-tema");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function pr(t,e){let[n,s,r]=Oa(e);t[0]=n,t[1]=s,t[2]=r}async function ei(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let n=e,s=0,r=0,a,i=new Float32Array(0),d=!1;function h(){let m=(N,I)=>{let F=n.createShader(N);return n.shaderSource(F,I),n.compileShader(F),F},E=m(n.VERTEX_SHADER,Zs),_=m(n.FRAGMENT_SHADER,Qs),X=n.createProgram();if(n.attachShader(X,E),n.attachShader(X,_),n.bindAttribLocation(X,0,"aPos"),n.bindAttribLocation(X,1,"aUv"),n.linkProgram(X),!n.getProgramParameter(X,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let N of[E,_])n.getShaderParameter(N,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(N));throw new Error("The glass shader did not link")}n.useProgram(X),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,Js,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let H=n.getUniformBlockIndex(X,"Lens");n.uniformBlockBinding(X,H,0);let W=n.getActiveUniforms(X,n.getUniformIndices(X,[...Ga]),n.UNIFORM_OFFSET);return a=Object.fromEntries(Ga.map((N,I)=>[N,W[I]/4])),i=new Float32Array(n.getActiveUniformBlockParameter(X,H,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,i.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(X,"uBack"),0),n.uniform1i(n.getUniformLocation(X,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}d=h();function b(m,E,_,X){return n.activeTexture(n.TEXTURE0+E),m?n.bindTexture(n.TEXTURE_2D,m):(m=n.createTexture(),n.bindTexture(n.TEXTURE_2D,m),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,X?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,_),X&&n.generateMipmap(n.TEXTURE_2D),m}let u=new Set,g=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,f=()=>{y||(y=requestAnimationFrame(ue))};t.addEventListener("webglcontextlost",m=>{m.preventDefault(),d=!1}),t.addEventListener("webglcontextrestored",()=>{for(let m of u)m.bgTex=m.fgTex=null,m.dirty=!0;s=t.width,r=t.height,d=h(),f()});let T=new IntersectionObserver(m=>{for(let E of m)for(let _ of u)_.canvas===E.target&&(_.visible=E.isIntersecting,_.visible&&(_.dirty=!0));f()}),O=()=>{u.forEach(m=>m.dirty=!0),f()};new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function G(m,E){let _=Math.min(window.devicePixelRatio||1,2),X=Math.max(2,Math.round(E.width*_)),H=Math.max(2,Math.round(E.height*_));if(!(X===m.devW&&H===m.devH&&_===m.dpr)){m.devW=X,m.devH=H,m.dpr=_,m.canvas.width=X,m.canvas.height=H;for(let W of[m.bgCanvas,m.fgCanvas])W.width=X,W.height=H}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",m=>{A.x=m.clientX,A.y=m.clientY,A.active=!0,A.moved=!0,f()},{passive:!0}),window.addEventListener("scroll",()=>{A.moved=!0,f()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,f()});for(let m of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(m,f,{passive:!0,capture:!0});let L={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",m=>{!Me.on||m.pointerId!==L.id||(L.x=m.clientX,L.y=m.clientY,L.over=m.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",m=>{!Me.on||m.button!==0||bo.has(m)||(L.x=m.clientX,L.y=m.clientY,L.over=m.target,L.id=m.pointerId)},{passive:!0,capture:!0});let S=m=>{if(m.pointerId===L.id){L.id=-1;for(let E of u)E.light.press=!1}};window.addEventListener("pointerup",S,{passive:!0,capture:!0}),window.addEventListener("pointercancel",S,{passive:!0,capture:!0});let M=m=>{if(m.key!==" "&&m.key!=="Enter")return;let E=m.type==="keydown";if(E&&(!Me.on||m.repeat))return;let _=document.activeElement;for(let X of u){let H=X.canvas.parentElement,W=E&&!!_&&!!H&&(H.contains(_)||_.contains(H));W&&!X.light.key&&!X.light.press&&(X.light.x=X.light.y=0),X.light.key=W}f()};window.addEventListener("keydown",M,!0),window.addEventListener("keyup",M,!0),window.addEventListener("focusout",()=>{for(let m of u)m.light.key=!1;f()},!0);function Q(m,E,_,X){let H=m.light,W=m.u.light;if(!Me.on&&H.glow.x===0&&W[3]===0)return{changed:!1,moving:!1};if(Me.on&&m.lensHx>0&&L.id!==-1&&!H.press){let nt=m.canvas.getBoundingClientRect(),ot=nt.left+m.lensX*E.unit,Tt=nt.top+m.lensY*E.unit,Oe=m.canvas.parentElement;Math.abs(L.x-ot)<=m.lensHx*E.unit&&Math.abs(L.y-Tt)<=m.lensHy*E.unit&&Oe&&L.over instanceof Node&&Oe.contains(L.over)&&!Oe.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(H.press=!0,H.x=L.x-ot,H.y=L.y-Tt)}let N=H.press||H.key,I=Me.on&&N?Me.press:0,F=!1;X?(H.glow.x=I,H.glow.v=0):F=Ye(H.glow,I,N?{omega:2*Math.PI/Math.max(Me.rise,.01),zeta:Math.min(1,Math.max(.05,1-Me.riseBounce))}:{omega:2*Math.PI/Math.max(Me.fade,.01),zeta:1},_);let U=Math.min(1,Math.max(0,H.glow.x)),xe=Ha(m.canvas)==="dark"?Me.strengthDark:Me.strength,ke=Math.min(Math.max(Me.sizeMin,Me.sizeMax),Math.max(Me.sizeMin,Me.size*2*Math.max(m.lensHx,m.lensHy)*E.unit)),Ae=U>0?[H.x/E.unit,H.y/E.unit,ke/E.unit,U*Math.min(1,Math.max(0,xe))]:[0,0,1,0],Pe=Ae[0]!==W[0]||Ae[1]!==W[1]||Ae[2]!==W[2]||Ae[3]!==W[3];if(Pe)for(let nt=0;nt<4;nt++)W[nt]=Ae[nt];return{changed:Pe,moving:F}}function V(m,E){let _=m.canvas.getBoundingClientRect(),X=A.x-(_.left+m.lensX*E.unit),H=A.y-(_.top+m.lensY*E.unit),N=Math.hypot(X,H)>.5?Math.round(Math.atan2(H,X)*(360/Math.PI)):m.aim,I=E.cursorLight?A.mix:0,F=I===m.u.lightMix&&(I===0||N===m.aim);return N!==m.aim&&(m.aim=N,m.u.lightDir[0]=Math.cos(N*Math.PI/360),m.u.lightDir[1]=Math.sin(N*Math.PI/360)),m.u.lightMix=I,!F}function se(m){if(!d||!m.bgTex||!m.fgTex)return;(s<m.devW||r<m.devH)&&(s=t.width=Math.max(s,m.devW),r=t.height=Math.max(r,m.devH)),n.viewport(0,r-m.devH,m.devW,m.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,m.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,m.fgTex);let E=m.u;i.set(E.size,a.uSize),i[a.uUnit]=E.unit,i[a.uDevicePx]=E.devicePx,i[a.uBlurShift]=E.blurShift,i.set(E.center,a.uCenter),i.set(E.half,a.uHalf),i[a.uRadius]=E.radius,i[a.uBevel]=E.bevel,i[a.uRefract]=E.refract,i[a.uMag]=E.mag,i[a.uDisp]=E.disp,i[a.uBlurC]=E.blurC,i[a.uBlurE]=E.blurE,i[a.uFrost]=E.frost,i[a.uRim]=E.rim,i[a.uCaustic]=E.caustic,i[a.uInner]=E.inner,i[a.uTopRefl]=E.topRefl,i[a.uShOp]=E.shOp,i[a.uShSoft]=E.shSoft,i[a.uShOff]=E.shOff,i.set(E.stretch,a.uStretch),i.set(E.shift,a.uShift),i.set(E.frostCenter,a.uFrostCenter),i.set(E.frostEdge,a.uFrostEdge),i.set(E.surface,a.uSurface),i[a.uLensOn]=E.lensOn,i.set(E.lightDir,a.uLightDir),i[a.uLightMix]=E.lightMix,i.set(E.light,a.uLight),i[a.uFgHide]=E.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,i),n.drawArrays(n.TRIANGLES,0,6),m.ctx.clearRect(0,0,m.devW,m.devH),m.ctx.drawImage(t,0,0,m.devW,m.devH,0,0,m.devW,m.devH)}function te(m,E){let _=performance.now(),X=m.spec();G(m,X);let H=Ha(m.canvas),W=Na[H],N=m.bgCanvas.getContext("2d"),I=m.fgCanvas.getContext("2d");for(let xe of[N,I])xe.setTransform(1,0,0,1,0,0),xe.clearRect(0,0,m.devW,m.devH),xe.setTransform(m.dpr,0,0,m.dpr,0,0);let F=X.draw(N,I,W,H);d&&(m.bgTex=b(m.bgTex,0,m.bgCanvas,!0),m.fgTex=b(m.fgTex,1,m.fgCanvas,!1));let U=m.u;U.size[0]=m.devW,U.size[1]=m.devH,U.unit=X.unit*m.dpr,U.devicePx=1/(X.unit*m.dpr),U.blurShift=Math.log2(Math.max(X.unit*m.dpr/js,.001)),U.center[0]=F.x,U.center[1]=F.y,U.half[0]=Math.max(F.hx,.5),U.half[1]=Math.max(F.hy,.5),U.radius=Math.max(0,Math.min(F.radius,Math.min(F.hx,F.hy)-.5)),U.bevel=Math.max(F.bevel,1),U.refract=F.refract,U.mag=F.mag,U.disp=F.disp,U.blurC=F.blurCenter,U.blurE=F.blurEdge,U.frost=F.frost,U.rim=F.rim,U.caustic=F.caustic,U.inner=F.inner,U.topRefl=F.topRefl,U.shOp=F.shadowOpacity,U.shSoft=F.shadowSoftness,U.shOff=F.shadowOffset,U.stretch[0]=F.stretchX,U.stretch[1]=F.stretchY,U.shift[0]=F.shiftX,U.shift[1]=0,pr(U.frostCenter,F.frostCenter??W.frostCenter),pr(U.frostEdge,F.frostEdge??W.frostEdge),(E||!m.surface)&&(m.surface=getComputedStyle(m.canvas).getPropertyValue("--glass-surface").trim()||W.surface),pr(U.surface,m.surface.startsWith("#")?m.surface:W.surface),U.lensOn=F.visible===!1?0:1,U.fgHide=X.fgUnderLens??0,m.lensX=F.x,m.lensY=F.y,m.lensHx=F.visible===!1?0:F.hx*F.stretchX,m.lensHy=F.visible===!1?0:F.hy*F.stretchY,V(m,X),se(m),m.renders++,m.renderMs+=performance.now()-_}let ie=0;function ue(m){y=0;let E=ie?Math.min((m-ie)/1e3,1/30):1/60;ie=m;let _=A.active?1:0,X=A.mix;A.mix=g.matches?_:A.mix+(_-A.mix)*Math.min(1,E*6),Math.abs(A.mix-_)<.002&&(A.mix=_);let H=A.moved||A.mix!==X;A.moved=!1;let W=A.mix!==_;for(let N of u){let I=N.spec(),F=I.step?.(E,g.matches)??!1;if(F&&(W=!0),!N.visible)continue;let U=Q(N,I,E,g.matches);if(U.moving&&(W=!0),F||N.dirty||I.alwaysRender){let xe=N.dirty;N.dirty=!1,te(N,xe),I.alwaysRender&&(W=!0)}else if(H&&N.devW>0){let xe=N.spec();(xe.cursorLight&&V(N,xe)||U.changed)&&se(N)}else U.changed&&N.devW>0&&se(N)}W?y=requestAnimationFrame(ue):ie=0}return f(),{async createView(m,E){let _={canvas:m,ctx:m.getContext("2d",{willReadFrequently:!1}),spec:E,bgCanvas:Ia(),fgCanvas:Ia(),bgTex:null,fgTex:null,u:Ks(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return u.add(_),T.observe(m),G(_,E()),f(),{invalidate:()=>{_.dirty=!0,f()},stats:()=>({renders:_.renders,ms:_.renderMs}),dispose:()=>{u.delete(_),T.unobserve(m),n.deleteTexture(_.bgTex),n.deleteTexture(_.fgTex)}}}}}var gr=null;function Ua(){return gr??(gr=ei()),gr}var eo=60,Go=51,br=(eo-Go)/2,Nt={x:60,top:50,bottom:130},vr=new Map,Io=new Map,ti=t=>`${t.dataset.act||""}|${t.getAttribute("aria-label")||""}|${t.querySelector("input")?.getAttribute("name")||""}`,za=t=>(t.getAttribute("aria-checked")??String(!!t.querySelector("input")?.checked))==="true";function ni(t){return"#"+(t.match(/[\d.]+/g)||[]).map(Number).slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,"0")).join("")}function oi(t){for(let e=t.parentElement;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor,s=n.match(/[\d.]+/g);if(s&&(s.length<4||+s[3]>.6))return n}return getComputedStyle(document.body).backgroundColor}var ri=t=>{let[e,n,s]=(t.match(/[\d.]+/g)||[]).map(Number);return .299*e+.587*n+.114*s>140};function ai(t,e){let n=t.offsetWidth,s=t.offsetHeight,r=s/eo,a=n/r,i=Math.min(a*.59,a-br*2-8),d=a-i-br*2,h=ti(t),b=()=>za(t),u={x:vr.has(h)?vr.get(h):b()?1:0,v:0},g={x:0,v:0},y=!1,f=oi(t);t.setAttribute("data-glass-tema",ri(f)?"light":"dark"),t.style.setProperty("--glass-surface",ni(f));let T=document.createElement("canvas");T.setAttribute("data-glass-sw",""),T.setAttribute("aria-hidden","true"),T.style.cssText=`position:absolute;pointer-events:none;z-index:2;left:${-Nt.x*r}px;top:${-Nt.top*r}px;width:${(a+Nt.x*2)*r}px;height:${(eo+Nt.top+Nt.bottom)*r}px`,t.append(T);let O=null,G=!1;Promise.resolve(Ua()).then(M=>M.createView(T,()=>({width:(a+Nt.x*2)*r,height:(eo+Nt.top+Nt.bottom)*r,unit:r,cursorLight:!0,step(Q,V){let se=b()?1:0;if(vr.set(h,se),V)return u.x=se,u.v=0,g.x=y?1:0,!1;let te=Math.abs(u.x-se)>.08,ie=dr(u,se,15,.7,Q),ue=dr(g,y||te?1:0,fr.omega,fr.zeta,Q);return ie||ue},draw(Q,V,se){Pa(Q,{x:Nt.x*r,y:(Nt.top+eo/2)*r,length:n,height:s,fillEnd:Nt.x*r+n,track:se.track,accent:e,fillOpacity:hr(u.x)});let te={...Fa(mr,Go*1.55/120),refraction:26,cornerRadius:999};return{...Da(g.x,{w:i,h:Go},{w:i*1.55,h:Go*1.55},1,te),x:Nt.x+br+i/2+u.x*d,y:Nt.top+eo/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}))).then(M=>{if(G)return M.dispose();O=M,requestAnimationFrame(()=>t.setAttribute("data-glass-sw-pronto",""))}).catch(()=>T.remove());let A=()=>{y=!1,O?.invalidate()},L=()=>{y=!0,O?.invalidate()},S=new MutationObserver(()=>O?.invalidate());S.observe(t,{attributes:!0,attributeFilter:["aria-checked"]}),t.addEventListener("pointerdown",L),t.addEventListener("change",()=>O?.invalidate()),addEventListener("pointerup",A),addEventListener("pointercancel",A),Io.set(t,()=>{G=!0,O?.dispose(),S.disconnect(),removeEventListener("pointerup",A),removeEventListener("pointercancel",A),T.remove()})}function Wa(t){for(let[e,n]of[...Io])e.isConnected||(n(),Io.delete(e));if(!(typeof WebGL2RenderingContext>"u"))for(let e of document.querySelectorAll(t)){if(Io.has(e)||!e.offsetHeight||e.closest("[data-glass-skip]"))continue;let n=e.matches("button")?e:e.querySelector("span");if(!n)continue;let s=getComputedStyle(n).getPropertyValue("--glass-sw-on").trim();if(!s){let r=getComputedStyle(n);s=za(e)?(r.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g)||[]).pop()||r.backgroundColor:getComputedStyle(document.documentElement).getPropertyValue("--bas-tom-1").trim()||"#1F45FF"}ai(e,s)}}zt.on=!1;ge.__e=t=>console.error("[vidro]",t);var Rn=new Map,Va=new WeakMap,Xa=new WeakMap;function qa(t){let e=[],n={nodeType:1,parentNode:t,ownerDocument:document,namespaceURI:t.namespaceURI,get firstChild(){return e[0]??null},get childNodes(){return e},insertBefore(s,r){let a=r?e.indexOf(r):-1;if(a>=0)e.splice(a,0,s),t.insertBefore(s,r);else{let i=e[e.length-1];t.insertBefore(s,i?i.nextSibling:t.firstChild),e.push(s)}return s},appendChild(s){return n.insertBefore(s,null)},removeChild(s){let r=e.indexOf(s);return r>=0&&e.splice(r,1),s.remove(),s},contains:s=>e.includes(s)};return n}function wr(t,e={}){if(Rn.has(t))return;t.setAttribute("data-glass-host","");let n=qa(t);jn(fo(Ta,e),n);for(let s of[...t.children])s.tagName==="STYLE"&&s.getAttribute("href")==="liquid-glass"&&s.remove();Rn.set(t,n),Va.set(t,e)}function yr(t){let e=Rn.get(t);e&&(jn(null,e),Rn.delete(t))}function xr(){let t=performance.now();for(let e of[...Rn.keys()]){if(!e.isConnected||"glassReady"in e.dataset||t-(Xa.get(e)??-1e9)<1500)continue;let n=e.getBoundingClientRect();if(n.width<2||n.height<2||n.bottom<0||n.top>innerHeight||n.right<0||n.left>innerWidth)continue;let s=Va.get(e)??{};s.material!=="tinted"&&(Xa.set(e,t),yr(e),wr(e,s))}}function si(){for(let t of[...Rn.keys()])t.isConnected||yr(t)}var to=new Map,_r=["aria-pressed","aria-selected","aria-checked"],Ya=t=>{let e=t.previousElementSibling;return e instanceof HTMLInputElement?e.checked:t.classList.contains("on")||_r.some(n=>t.getAttribute(n)==="true")},Mr=t=>[...t.querySelectorAll(":scope > button, :scope > label > span")],$a=t=>`${t.className}|${t.getAttribute("aria-label")}|${Mr(t).map(e=>e.dataset.act+":"+e.dataset.v).join()}`;function Ho(t){let e=to.get(t);if(!e)return;let n=e.ops.findIndex(Ya);e.ops.forEach((s,r)=>{for(let a of["background","box-shadow","backdrop-filter","-webkit-backdrop-filter"])r===n?s.style.setProperty(a,"none","important"):s.style.removeProperty(a);r===n?s.style.setProperty("border-color","transparent","important"):s.style.removeProperty("border-color")}),n<0?e.marca.remove():e.marca.parentElement!==e.ops[n]&&e.ops[n].prepend(e.marca),jn(fo(Ba,{value:n}),e.pai)}function ii(t){let e=Mr(t),n=e.find(Ya);if(to.has(t)||e.length<2||!n||!n.offsetWidth)return;let s=getComputedStyle(n),r=document.createElement("span");r.setAttribute("data-glass-highlight",""),r.setAttribute("aria-hidden","true");let a=parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=="none"?`inset 0 0 0 ${s.borderTopWidth} ${s.borderTopColor}`:"";r.style.cssText=`background:${s.background};box-shadow:${[s.boxShadow==="none"?"":s.boxShadow,a].filter(Boolean).join(",")||"none"}`,t.setAttribute("data-glass-abas","");for(let h of e)h.setAttribute("data-glass-op","");let i=getComputedStyle(e.find(h=>h!==n)).color;t.style.setProperty("--glass-op",i),(i.match(/[\d.]+/g)||[]).slice(0,3).every(h=>+h>180)&&t.style.setProperty("--glass-op-clara","1");let d=new MutationObserver(()=>Ho(t));to.set(t,{pai:qa(t),marca:r,ops:e,olho:d}),Ho(t),d.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class",..._r]}),t.addEventListener("change",()=>Ho(t))}function li(t){for(let[e,n]of[...to]){if(e.isConnected)continue;let s=$a(e),r=n.ops.every(a=>a.dataset.act)?[...document.querySelectorAll(t)].find(a=>!to.has(a)&&$a(a)===s):null;if(!r){n.olho.disconnect(),jn(null,n.pai),to.delete(e);continue}Mr(r).forEach((a,i)=>{let d=n.ops[i];d.className=a.className;for(let h of _r)a.hasAttribute(h)?d.setAttribute(h,a.getAttribute(h)):d.removeAttribute(h)}),r.replaceWith(e),Ho(e)}}function ui(t,e,n="",s=""){if(!document.getElementById("lg-css")){let u=document.createElement("style");u.id="lg-css",u.textContent=ur,document.head.append(u)}let r=()=>{if(n&&(li(n),document.querySelectorAll(n).forEach(ii)),si(),s)try{Wa(s)}catch(u){console.error("[vidro]",u)}for(let u of document.querySelectorAll(t)){if(Rn.has(u)||u.closest("[data-glass-skip]"))continue;let g=e(u);g&&wr(u,g)}i()},a=0,i=()=>{clearTimeout(a),a=window.setTimeout(()=>{for(let u of Rn.keys())u.dispatchEvent(new Event("glass-measure"));xr()},350)},d=!1,h=u=>u.nodeName==="CANVAS"||u.nodeName==="STYLE"||u instanceof Element&&u.hasAttribute("data-glass-highlight"),b=()=>{d||(d=!0,requestAnimationFrame(()=>{d=!1,r()}))};new MutationObserver(u=>{u.every(g=>[...g.addedNodes,...g.removedNodes].every(h))||b()}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("animationend",b,{capture:!0}),r();for(let u of[1200,3e3,6e3])setTimeout(xr,u);addEventListener("scroll",i,{passive:!0,capture:!0})}window.LiquidGlass={iniciar:ui,ligar:wr,desligar:yr,reavivar:xr};})();
