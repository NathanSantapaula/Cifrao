(()=>{var xe,Gr,os,Tn,Jo,Bo,Ir,Co,Hr,Qo,Zo,rs,go=Symbol.for("pv"),Ao={},Po=[],as=/^m(i|n|o|s|text|space)$/,er=Array.isArray,tr=Po.slice,Nn=Object.assign;function On(t){t&&t.parentNode&&t.remove()}function bo(t,e,n){var s,r,a,l={},i=arguments.length;for(a in e)a=="key"?s=e[a]:a=="ref"&&typeof t!="function"?r=e[a]:l[a]=e[a];return i>2&&(l.children=i>3?tr.call(arguments,2):n),po(t,l,s,r,null)}function po(t,e,n,s,r){var a={type:t,props:e,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:go,__v:r||++Gr,__i:-1,__u:0};return!r&&xe.vnode&&xe.vnode(a),a}function Gt(t){return t.children}function Rn(t,e){this.props=t,this.context=e,this.__g=0}function Gn(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&Gn(t.__,t.__i+1)}function Or(t){(8&t.__g||(t.__g|=8,Tn.push(t),Bo++))&&Jo==xe.debounceRendering||((Jo=xe.debounceRendering)||queueMicrotask)(Ur)}function Ur(){try{for(var t,e,n,s,r,a,l,i=1;Tn.length;)if(xe.__k&&xe.__k(),Tn.length>i&&Tn.sort(Ir),t=Tn.shift(),i=Tn.length,t&&8&t.__g&&(r=t.__P)&&(s=(e=t.__v).__e,a=[],l=[],(n=Nn({constructor:go},e)).__v=e.__v+1,xe.vnode&&xe.vnode(n),or(r,n,e,t.__n,r.namespaceURI,32&e.__u?[s]:null,a,s||Gn(e),32&e.__u,l),n.__v=e.__v,n.__.__k[n.__i]=n,$r(a,n,l),e.__=e.__e=null,n.__e!=s))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(f){return f&&(n.__e=f.__e)})}finally{(Bo=Tn.length)&&(Jo||queueMicrotask)(Ur)}}function zr(t,e,n,s,r,a,l,i,f,p,u){var b,w,h,E,z,G,A,C=s.__k||Po;for(er(e)||(e=[e]),f=ss(n,e,C,f,G=e.length),b=0;b<G;b++)(h=n.__k[b])!=null&&(w=~h.__i&&C[h.__i]||Ao,h.__i=b,A=or(t,h,w,r,a,l,i,f,p,u),E=h.__e,(w.ref!=h.ref||8&w.__u)&&(w.ref&&rr(w.ref,null,h,w),h.ref&&u.push(h.ref,h.__c||E,h)),z=z||E,!(4&h.__u)||h.__v&&f&&f==w.__e&&typeof h.type=="function"?typeof h.type=="function"&&A!==void 0?f=A:E&&(f=E.nextSibling):f=Wr(h,f,t,!w.__v),w.__&&(w.__=w.__e=null),h.__u&=-21);return n.__e=z,f}function ss(t,e,n,s,r){var a,l,i,f,p,u,b,w,h,E=n.length,z=E,G=0,A=0,C=t.__k=Array(r);for(a=0;a<r;a++)(l=e[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l!="object"||l.constructor===String?l=C[a]=po(null,l):er(l)?l=C[a]=po(Gt,{children:l}):l.constructor===go&&l.__b?l=C[a]=po(l.type,l.props,l.key,l.ref,l.__v):C[a]=l,f=a+G,l.__=t,l.__b=t.__b+1,i=null,~(p=l.__i=is(l,n,f,z))&&(z--,(i=n[p])&&(i.__u|=2)),i&&i.__v?(l.__u|=16,p==f-1?G--:p==f+1?G++:p!=f&&(p>f?G--:G++,A=1)):(~p||(r>E?G--:r<E&&G++),typeof l.type!="function"&&(l.__u|=4))):C[a]=null;if(A){for(u=[],b=[],a=0;a<r;a++)if((l=C[a])&&16&l.__u){for(G=0,w=u.length;G<w;)u[h=G+w>>1]<l.__i?G=h+1:w=h;u[G]=l.__i,b[a]=G+1}for(G=u.length;a--;)b[a]&&(b[a]==G?G--:C[a].__u|=4)}if(z)for(a=0;a<E;a++)!(i=n[a])||2&i.__u||(i.__e==s&&(s=Gn(i)),ar(i,i));return s}function Wr(t,e,n,s){var r,a,l,i,f;if(typeof t.type=="function"){if(t.props.__P)return e;if(r=t.__k)for(a=0;a<r.length;a++)(l=r[a])&&(l.__=t,e=Wr(l,e,n,!1));return e}for(e&&!e.parentNode&&(e=Gn(t))&&!e.parentNode&&(e=null),i=t.__e,f=e;f&&f.nodeType==8;)f=f.nextSibling;for(i!=f&&(!s&&n.moveBefore&&i.parentNode?n.moveBefore(i,e):n.insertBefore(i,e||null)),e=i;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function nr(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(er(t)?t.some(function(n){nr(n,e)}):e.push(t)),e}function is(t,e,n,s){var r,a=t.key,l=t.type,i=e[n],f=i&&!(2&i.__u);if(i===null&&a==null||f&&a==i.key&&l==i.type)return n;if(s>(f?1:0)){for(r=n-1;r>=0;r--)if((i=e[r])&&!(2&i.__u)&&a==i.key&&l==i.type)return r;for(r=n+1;r<e.length;r++)if((i=e[r])&&!(2&i.__u)&&a==i.key&&l==i.type)return r}return-1}function Nr(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function ko(t,e,n,s,r){var a,l;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(e in s)n&&e in n||Nr(t.style,e);if(n)for(e in n)s&&n[e]===s[e]||Nr(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof s=="function"||(l=Zo[e]||(Zo[e]=ls(e)),(t.__a||(t.__a={}))[e]=Qo,a=e!=(e=e.replace(Hr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,l,a):t.removeEventListener(e,l,a));else{if(r=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function ls(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[Co]==null)e[Co]=Qo++;else if(e[Co]<this.__a[t])return;return n(xe.event?xe.event(e):e)}}}function or(t,e,n,s,r,a,l,i,f,p){var u,b,w,h,E,z,G,A,C,M,T,Z,X,le,ne,re,ie,m,x=e.type;if(e.constructor!==go)return null;128&n.__u&&(f=32&n.__u,u=n.__c.__z)&&(e.__u|=f,b=a=[],u.nodeType==8?i=Lo(u,a):a.push(u),i=a[0]||i),(u=xe.__b)&&u(e);e:if(typeof x=="function"){w=l.length;try{if(A=e.props,C=(u=x.prototype)&&u.render,M=(u=x.contextType)&&s[u.__c],T=u?M?M.props.value:u.__:s,(h=n.__c)?(e.__c=h,2&h.__g&&(h.__g|=1)):(C?e.__c=h=new x(A,T):(e.__c=h=new Rn(A,T),h.constructor=x,h.render=cs),M&&M.sub(h),h.state||(h.state={}),h.__n=s,h.__g|=8,h.__h=[],h.__k=[]),C&&(h.__s||(h.__s=h.state),x.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=Nn({},h.__s)),Nn(h.__s,x.getDerivedStateFromProps(A,h.__s)))),E=h.props,z=h.state,h.__v=e,n.__c){if(A!==E&&C&&!x.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(A,T),e.__v==n.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(A,h.__s,T)===!1){e.__v!=n.__v&&(h.props=A,h.state=h.__s,h.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(S){S&&(S.__=e)}),Po.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&l.push(h),i=Gn(n);break e}h.componentWillUpdate&&h.componentWillUpdate(A,h.__s,T),C&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(E,z,G)})}else C&&!x.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),C&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=T,h.props=A,h.__P=t,h.__g&=-5,Z=xe.__r,X=C?1:25;do h.__g&=-9,Z&&Z(e),u=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--X);C&&(Po.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(s=Nn({},s,h.getChildContext())),C&&n.__c&&h.getSnapshotBeforeUpdate&&(G=h.getSnapshotBeforeUpdate(E,z)),le=u&&u.type===Gt&&u.key==null?u.props.children:u,A.__P&&(u=i,r=(t=A.__P).namespaceURI,f=a=null,n.props&&n.props.__P!=t&&(n.__k.some(function(S){S&&ar(S,S)}),n.__k=null),i=n.__k&&Gn(n,0)),i=zr(t,le,e,n,s,r,a,l,i,f,p),A.__P&&(e.__e=null,i=u),e.__u&=-161,b&&b.some(On),h.__h.length&&l.push(h),1&h.__g&&(h.__g&=-4)}catch(S){if(l.length=w,e.__v=null,f||a)if(S&&S.then){if(e.__u|=128|f,a){for(~(ie=a.indexOf(i||void 0))||(ie=a.length);(m=a[ie-1])&&m.nodeType==8;)ie--;for(;ie<a.length;ie++)if(m=a[ie])if(a[ie]=null,ne){if(m==re)break}else{if(m.nodeType!=8)break;m.data.startsWith("$s")&&(re=Lo(ne=m))}}if(!ne){for(;i&&i.nodeType==8&&i.nextSibling;)i=i.nextSibling;ne=i}(u=Lo(ne=e.__c.__z||(e.__c.__z=ne)))?(e.__e=ne,i=u):e.__e=i,i=i&&i.nextSibling}else a&&a.some(On);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(I){I&&(I.__=e)}),S&&S.then||Xr(e),(u=n.__c)&&u.__v!=e&&((e.__c=u).__v=e),xe.__e(S,e,n)}}else i=e.__e=us(n.__e,e,n,s,r,a,l,f,p,t);return(u=xe.diffed)&&u(e),i}function Lo(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Xr(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Xr))}function $r(t,e,n){for(var s=0;s<n.length;)rr(n[s++],n[s++],n[s++]);xe.__c&&xe.__c(e,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(a){a.call(r)})}catch(a){xe.__e(a,r.__v)}})}function us(t,e,n,s,r,a,l,i,f,p){var u,b,w,h,E,z,G,A,C=n.props||Ao,M=e.props,T=e.type;if(T=="svg"?r="http://www.w3.org/2000/svg":T=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),a){for(u=0;u<a.length;u++)if((E=a[u])&&(T?E.localName==T:E.nodeType==3)){t=E,a[u]=null;break}}if(!t){if(A=p.ownerDocument||document,!T)return A.createTextNode(M);t=A.createElementNS(r,T,M.is?M:p),i&&(xe.__m&&xe.__m(e,a),i=!1),a=null}if(T){if(p=T=="template"&&t.content||t,a=T=="textarea"&&M.defaultValue!=null?null:a&&tr.call(p.childNodes),!i&&a)for(C={},u=0;u<t.attributes.length;u++)C[(E=t.attributes[u]).name]=E.value;for(u in C)E=C[u],u=="dangerouslySetInnerHTML"?w=E:u=="children"||u in M||u=="value"&&"defaultValue"in M||u=="checked"&&"defaultChecked"in M||ko(t,u,null,E,r);for(u in M)E=M[u],u=="children"?h=E:u=="dangerouslySetInnerHTML"?b=E:u=="value"?z=E:u=="checked"?G=E:i&&typeof E!="function"||C[u]===E||ko(t,u,E,C[u],r);b?(i||w&&(b.__html==w.__html||b.__html==t.innerHTML)||(t.innerHTML=b.__html),e.__k=[]):(w&&(t.textContent=""),(T=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&as.test(T))&&(r="http://www.w3.org/1999/xhtml"),zr(p,h,e,n,s,r,a,l,a?a[0]:n.__k&&Gn(n,0),i,f),a&&a.some(On)),i&&T!="textarea"||(u="value",T=="progress"&&z==null?t.removeAttribute(u):z==null||z===t[u]&&(T!="progress"||z)||ko(t,u,z,C[u],r),u="checked",G!=null&&G!=t[u]&&ko(t,u,G,C[u],r))}else C===M||i&&t.data==M||(t.data=M);return t}function rr(t,e,n,s){try{typeof t=="function"?e?e.__x=t(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(r){xe.__e(r,n)}}function ar(t,e,n){var s,r,a,l;if(xe.unmount&&xe.unmount(t),!(s=t.ref)||s.current&&s.current!=t.__e||rr(s,null,e,t),s=t.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(i){xe.__e(i,e)}s.__P=s.__n=null}if(s=t.__k)for(l=0;l<s.length;l++)s[l]&&ar(s[l],e,typeof t.type!="function"||n&&!t.props.__P);n||((s=t.__c)&&(s=s.__z)&&(r=Lo(s,a=[]))&&(s==t.__e&&a.some(On),On(r),On(s)),On(t.__e)),t.__e=t.__c=t.__=null}function cs(t,e,n){return this.constructor(t,n)}function Jn(t,e){var n,s,r,a;xe.__&&xe.__(t,e),e.nodeType==9&&(e=e.documentElement),s=(n=t&&32&t.__u)?null:e.__k,e.__k=po(Gt,{children:[t]}),r=[],a=[],or(e,e.__k,s||Ao,Ao,e.namespaceURI,s?null:e.firstChild?tr.call(e.childNodes):null,r,s?s.__e:e.firstChild,n,a),$r(r,e.__k,a),e.__k.props.children=null}xe={__e:function(t,e,n,s){for(var r,a,l;e=e.__;)if((r=e.__c)&&(e=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((l=(a=r.constructor)&&a.getDerivedStateFromError)&&r.setState(a.getDerivedStateFromError(t)),r.componentDidCatch&&(r.componentDidCatch(t,s||{}),l=1),l&&8&r.__g)return void(r.__g|=2)}catch(i){t=i}}throw Bo=0,t}},Gr=0,os=function(t){return t!=null&&t.constructor===go},Rn.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=Nn({},this.state)),typeof t=="function"&&(t=t(Nn({},n),this.props)),t&&(Nn(n,t),this.__v&&(e&&this.__k.push(e),Or(this)))},Rn.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),Or(this))},Rn.prototype.render=Gt,Tn=[],Bo=0,Ir=function(t,e){return t.__v.__b-e.__v.__b},Co=Symbol(),Hr=/(PointerCapture)$|Capture$/i,Qo=0,Zo={},rs=0;var Qr,In,Vr,ds=Object.is,sr=0,ea=[],Fo=[],gt=xe,qr=gt.__r,Yr=gt.diffed,jr=gt.__c,Kr=gt.unmount;function ta(t){var e=Qr++;gt.__h&&gt.__h(In,e,sr||t),sr=0;var n=In.__H||(In.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function gn(t,e){var n=ta(3);!gt.__s&&ra(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,In.__H.__h.push(n))}function Ct(t){return sr=5,na(function(){return{current:t}},[])}function na(t,e){var n=ta(7);return ra(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function oa(t){for(var e,n=[],s=function(){try{vo(e)}catch(r){t?gt.__e(r,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw r},n.push(e))}};e=Fo.shift();)s();Fo=n}function fs(){var t;do for(oa(1);t=ea.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(vo),e.__h.some(ir),e.__h=[]}catch(n){e.__h=[],gt.__e(n,t.__v)}}while(Fo.length)}gt.__k=oa,gt.__r=function(t){qr&&qr(t);var e=t.__c,n=e.__H;n&&(In==e?e.__h=[]:(n.__h.some(vo),n.__h.some(ir)),n.__h=[],n.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),In=e,Qr=0},gt.diffed=function(t){Yr&&Yr(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Zr(ea.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),In=null},gt.__c=function(t,e){e.some(function(n){try{n.__h.some(vo),n.__h=n.__h.filter(function(s){return!s.__||ir(s)})}catch(s){n.__h=[function(){throw s}]}}),jr&&jr(t,e)},gt.unmount=function(t){Kr&&Kr(t);var e,n,s=t.__c;s&&s.__H&&(s.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,Zr(Fo.push(r))}else vo(r)}catch(a){e=a}}),s.__H=void 0,e&&gt.__e(e,s.__v))};var Jr=typeof requestAnimationFrame=="function";function hs(t){var e=function(){clearTimeout(n),Jr&&cancelAnimationFrame(s),setTimeout(t)},n=setTimeout(e,35),s=Jr&&requestAnimationFrame(e)}function Zr(t){t!=1&&Vr==gt.requestAnimationFrame||((Vr=gt.requestAnimationFrame)||hs)(fs)}function vo(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function ir(t){t.__c=t.__()}function ra(t,e){return!t||t.length!=e.length||e.some(function(n,s){return!ds(n,t[s])})}var aa=Object.assign;var vs=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var xs=Symbol.for("react.element"),ws=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ys=/[A-Z0-9]/g,_s=typeof document<"u";var Ms=function(t){return/fil|che|rad/.test(t)};Rn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(Rn.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var sa=xe.event;xe.event=function(t){return sa&&(t=sa(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Ss={configurable:!0,get:function(){return this.class}},ia=xe.vnode;xe.vnode=function(t){if(typeof t.type=="string")(function(s){var r=s.props,a=s.type,l={},i=a.indexOf("-")==-1;for(var f in r){var p=r[f];if(!(f=="value"&&"defaultValue"in r&&p==null||_s&&f=="children"&&a=="noscript"||f=="class"||f=="className")){if(f=="style"&&p&&p.constructor==Object){var u=void 0;for(var b in p)typeof p[b]!="number"||vs.test(b)||(u||(u=p=aa({},p)),p[b]+="px")}else if(f=="defaultValue"&&"value"in r&&r.value==null)f="value";else if(f=="download"&&p===!0)p="";else if(f=="translate"&&p==="no")p=!1;else if(f[0]=="o"&&f[1]=="n"){var w=f.toLowerCase();w=="ondoubleclick"?f="ondblclick":w!="onchange"||a!="input"&&a!="textarea"||Ms(r.type)?w=="onfocus"?f="onfocusin":w=="onblur"&&(f="onfocusout"):w=f="oninput",w=="oninput"&&l[f=w]&&(f="oninputCapture")}else i&&f!="children"&&ws.test(f)?f=f.replace(ys,"-$&").toLowerCase():p===null&&(p=void 0);l[f]=p}}a=="select"&&(function(h,E){var z=E.defaultValue!=null?E.defaultValue:E.multiple&&Array.isArray(E.value)?E.value:null;z!=null&&(E.value=nr(h.children).forEach(function(G){G.props.selected=E.multiple?z.indexOf(G.props.value)!=-1:z==G.props.value}))})(r,l),r.class&&!r.className?(l.class=r.class,Object.defineProperty(l,"className",Ss)):r.className&&(l.class=l.className=r.className),s.props=l})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=aa({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=xs,ia&&ia(t)};var Es=["TopLeft","TopRight","BottomRight","BottomLeft"];function la(t,e,n){let s=t.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,n/2);let r=t.borderTopLeftRadius;return!r.includes("%")&&!r.includes(" ")&&r===t.borderTopRightRadius&&r===t.borderBottomRightRadius&&r===t.borderBottomLeftRadius?Math.min(parseFloat(r)||0,e/2,n/2):Es.map(a=>{let[l="0",i=l]=t[`border${a}Radius`].split(" ");return{x:Math.max(0,Hn(l,e)),y:Math.max(0,Hn(i,n))}})}var ba=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),Ts=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(n=>({x:Math.max(0,n.x-e),y:Math.max(0,n.y-e)})),wo=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function bn(t,e){let n=[],s=0,r=0;for(let a=0;a<t.length;a++){let l=t[a];l==="("?s++:l===")"?s--:l===e&&s===0&&(n.push(t.slice(r,a)),r=a+1)}return n.push(t.slice(r)),n.map(a=>a.trim()).filter(Boolean)}var Hn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Zn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?Hn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function dr(t,e,n){let[s,r,a,l]=bn(t," ");return l?[s==="right"?e-Zn(r,e):Zn(r,e),a==="bottom"?n-Zn(l,n):Zn(l,n)]:((s==="top"||s==="bottom"||r==="left"||r==="right")&&([s,r]=[r,s]),[Zn(s,e),Zn(r,n)])}var ua=new WeakMap;function eo(t,e=""){let n=ua.get(t);if(n&&n.key===e)return n.ok;let s=!1;try{let r=document.createElement("canvas");r.width=r.height=1;let a=r.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(t,0,0,1,1),a.getImageData(0,0,1,1),s=!0)}catch{}return ua.set(t,{key:e,ok:s}),s}var lr=new WeakMap;function fr(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=lr.get(t);if(!n){let s=n=new Set;lr.set(t,s),t.addEventListener("load",()=>{lr.delete(t),s.forEach(r=>r())},{once:!0})}return n.add(e),!1}var Rs=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Do=new Map;function va(t){let e=Do.get(t);return e||(Do.size>200&&Do.clear(),e=new Image,Rs(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Do.set(t,e)),e}function ca(t,e,n,s,r,a,l){let i=l.objectFit,f=r.w,p=r.h;if(i!=="fill"){let h=Math.min(r.w/n,r.h/s),E=i==="cover"?Math.max(r.w/n,r.h/s):i==="none"?1:i==="scale-down"?Math.min(1,h):h;f=n*E,p=s*E}let[u,b]=dr(l.objectPosition,r.w-f,r.h-p),w=ba(a)||f>r.w+.5||p>r.h+.5;w&&(t.save(),t.beginPath(),t.roundRect(r.x,r.y,r.w,r.h,a),t.clip()),t.drawImage(e,r.x+u,r.y+b,f,p),w&&t.restore()}var da=new WeakMap,fa=!1;function ks(t,e,n,s,r,a){if(fa)return;let l=`${n}|${a}|${Math.round(s.w)}x${Math.round(s.h)}`,i=da.get(e);if(!i||i.key!==l){let f=e.cloneNode(!0),p=[e,...e.querySelectorAll("*")],u=[f,...f.querySelectorAll("*")];p.forEach((w,h)=>{let E=getComputedStyle(w),z=u[h];z.removeAttribute("class"),z.style.fill=E.fill,z.style.stroke=E.stroke,z.style.animation="none"}),f.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.setAttribute("width",String(s.w)),f.setAttribute("height",String(s.h)),f.style.color=n;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`,i={key:l,image:b},da.set(e,i)}fr(i.image,r)&&(eo(i.image)?t.drawImage(i.image,s.x,s.y,s.w,s.h):fa=!0)}function ha(t,e){let n=[];for(let s of t){let r=bn(s," "),a=[];for(;r.length&&/^-?[\d.]+(%|px)$/.test(r[r.length-1]);)a.unshift(r.pop());if(!r.length)continue;let l=r.join(" ").replace(/currentcolor/gi,e);a.length||n.push({color:l,at:null,px:!1});for(let i of a)n.push({color:l,at:parseFloat(i),px:i.endsWith("px")})}return n.length>1?n:null}function xa(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!s)return null;let r=!!s[1],a=bn(s[3],","),l=a[0]??"",i=l.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),f=i===""&&l!=="";if(s[2]==="linear"){let E=Math.PI,z="",G=f;if(/^to\s/.test(i)){let C=/top/.test(i)?"t":/bottom/.test(i)?"b":"",M=/left/.test(i)?"l":/right/.test(i)?"r":"";C&&M?z=C+M:E={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[C||M]??Math.PI,G=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){let C=parseFloat(i);E=i.endsWith("turn")?C*Math.PI*2:i.endsWith("grad")?C*Math.PI/200:i.endsWith("rad")?C:C*Math.PI/180,G=!0}let A=ha(G?a.slice(1):a,e);return A&&{kind:"linear",repeating:r,stops:A,angle:E,corner:z}}let p=f||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[u="",b="center"]=p?i.split(/\s*\bat\s+/):[],w=u.match(/-?[\d.]+(px|%)/g)??[],h=ha(p?a.slice(1):a,e);return h&&{kind:"radial",repeating:r,stops:h,circle:/circle/.test(u)||w.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:w,at:b}}var Oo=new Map;function Cs(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,s=Oo.get(n);return s||(Oo.size>300&&Oo.clear(),s=bn(e,",").map(r=>xa(r,t.color)),Oo.set(n,s)),s}function ma(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function pa(t,e,n,s=1){let r=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);r[0]===null&&(r[0]=0),r[r.length-1]===null&&(r[r.length-1]=1);for(let u=1;u<r.length;u++){if(r[u]===null){let b=u;for(;r[b]===null;)b++;let w=r[u-1],h=Math.max(r[b],w);for(let E=u;E<b;E++)r[E]=w+(h-w)*(E-u+1)/(b-u+1)}r[u]=Math.max(r[u],r[u-1])}let a=[];t.forEach((u,b)=>{let w=r[b],h=t[b-1],E=t[b+1],z=!wo(u.color),G=z&&!!h&&wo(h.color),A=z&&!!E&&wo(E.color);G&&a.push([w,ma(h.color)]),A&&a.push([w,ma(E.color)]),!G&&!A&&a.push([w,u.color])});let l=a[0][0],i=a[a.length-1][0],f=i-l;if(n&&f>1e-4){let u=Math.floor(-l/f),b=Math.ceil((s-l)/f)-u;if(b>200)return null;let w=a;a=[];for(let h=u;h<u+b;h++)for(let[E,z]of w)a.push([E+h*f,z]);l+=u*f,i=l+b*f}let p=Math.max(i-l,.02/Math.max(e,1e-6));return{from:l,to:l+p,stops:a.map(([u,b])=>[Math.min(1,Math.max(0,(u-l)/p)),b])}}function wa(t,e,n,s){if(e.kind==="linear"){let E=e.angle;if(e.corner){let X=Math.atan2(s,n);E={tr:X,br:Math.PI-X,bl:Math.PI+X,tl:-X}[e.corner]??X}let z=Math.sin(E),G=Math.cos(E),A=Math.abs(n*z)+Math.abs(s*G),C=pa(e.stops,A,e.repeating);if(!C)return;let M=X=>n/2+z*A*(X-.5),T=X=>s/2-G*A*(X-.5),Z=t.createLinearGradient(M(C.from),T(C.from),M(C.to),T(C.to));for(let[X,le]of C.stops)Z.addColorStop(X,le);t.fillStyle=Z,t.fillRect(0,0,n,s);return}let[r,a]=dr(e.at,n,s),l=[Math.abs(r),Math.abs(n-r)],i=[Math.abs(a),Math.abs(s-a)],f=e.extent.startsWith("closest")?Math.min:Math.max,p=f(...l),u=f(...i);if(e.size.length?(p=Hn(e.size[0],n),u=e.size[1]?Hn(e.size[1],s):p):e.circle?p=u=e.extent.endsWith("corner")?Math.hypot(p,u):f(p,u):e.extent.endsWith("corner")&&(p*=Math.SQRT2,u*=Math.SQRT2),p<.01||u<.01)return;let b=pa(e.stops,p,e.repeating,Math.hypot(Math.max(...l)/p,Math.max(...i)/u));if(!b)return;let w=Math.max(0,p*b.from),h=t.createRadialGradient(0,0,w,0,0,Math.max(p*b.to,w+.001));for(let[E,z]of b.stops)h.addColorStop(E,z);t.save(),t.translate(r,a),t.scale(1,u/p),t.fillStyle=h,t.fillRect(-r,-a*p/u,n,s*p/u),t.restore()}function Ls(t,e,n,s,r){let a=Cs(e),l=bn(e.backgroundSize,","),i=bn(e.backgroundPosition,","),f=bn(e.backgroundRepeat,",");for(let p=a.length-1;p>=0;p--){let u=a[p];if(!u)continue;let b=null,w=n.w,h=n.h;if(u.kind==="url"){if(b=va(u.src),!fr(b,r)||!eo(b))continue;w=b.naturalWidth,h=b.naturalHeight}let E=l[p%l.length]??"auto";if(E==="cover"||E==="contain"){let x=(E==="cover"?Math.max:Math.min)(n.w/w,n.h/h);w*=x,h*=x}else{let[x="auto",S="auto"]=bn(E," "),I=w/h;x!=="auto"&&(w=Hn(x,n.w)),S!=="auto"&&(h=Hn(S,n.h)),b&&x!=="auto"&&S==="auto"&&(h=w/I),b&&x==="auto"&&S!=="auto"&&(w=h*I)}if(!(w>=.5&&h>=.5))continue;let[z,G]=dr(i[p%i.length]??"0% 0%",n.w-w,n.h-h),A=f[p%f.length]??"repeat",[C,M=C]=A.split(" "),T=A!=="repeat-y"&&C!=="no-repeat",Z=A!=="repeat-x"&&M!=="no-repeat",X=n.x+z,le=n.y+G,ne=T?Math.floor((s.x-X)/w):0,re=T?Math.floor((s.x+s.w-X-.01)/w):0,ie=Z?Math.floor((s.y-le)/h):0,m=Z?Math.floor((s.y+s.h-le-.01)/h):0;if(!((re-ne+1)*(m-ie+1)>400))try{for(let x=ie;x<=m;x++)for(let S=ne;S<=re;S++)t.save(),t.translate(X+S*w,le+x*h),b?t.drawImage(b,0,0,w,h):wa(t,u,w,h),t.restore()}catch{t.restore()}}}function Bs(t,e,n,s,r,a,l,i){let f=e.textContent??"",p=f.replace(/\s+/g," ").trim();if(!p)return;i.selectNodeContents(e);let u=[...i.getClientRects()].filter(M=>M.width>.5);if(!u.some(l))return;let b=n.textTransform;b==="uppercase"?p=p.toLocaleUpperCase(a):b==="lowercase"?p=p.toLocaleLowerCase(a):b==="capitalize"&&(p=p.replace(/(^|\s)(\S)/g,(M,T,Z)=>T+Z.toUpperCase()));let w=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=w?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let h=t.measureText("Hg\u0130\u015F"),E=h.fontBoundingBoxAscent,z=h.fontBoundingBoxDescent,G=t.measureText(" ").width,A=p.split(" "),C=0;u.forEach((M,T)=>{let Z="";if(T===u.length-1)Z=A.slice(C).join(" ");else for(;C<A.length;){let ne=Z?`${Z} ${A[C]}`:A[C];if(Z&&t.measureText(ne).width>M.width+1)break;Z=ne,C++}if(!Z||!l(M))return;let X=T===0&&!w&&/^\s/.test(f)&&M.width-t.measureText(Z).width>G*.5?G:0,le=M.top-r+(M.height-(E+z))/2+E;t.fillText(Z,M.left-s+X,le)})}var an;function As(t,e,n,s){let r=t.getTransform(),a=r.a,l=r.d,i=Math.max(0,Math.floor(e.x*a+r.e)),f=Math.max(0,Math.floor(e.y*l+r.f)),p=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a+r.e))-i,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*l+r.f))-f;if(p<1||u<1)return;let b=Math.ceil(s*a*3);an??(an=document.createElement("canvas")),an.width=p+2*b,an.height=u+2*b;let w=an.getContext("2d");w&&(w.imageSmoothingEnabled=!1,w.drawImage(t.canvas,i,f,p,u,b,b,p,u),w.drawImage(an,b,b,1,u,0,b,b,u),w.drawImage(an,b+p-1,b,1,u,b+p,b,b,u),w.drawImage(an,0,b,p+2*b,1,0,0,p+2*b,b),w.drawImage(an,0,b+u-1,p+2*b,1,0,b+u,p+2*b,b),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(i,f,p,u),t.filter=`blur(${s*a}px)`,t.drawImage(an,i-b,f-b),t.restore())}function Ps(t,e){let n=t.maskImage||t.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||bn(n,",").length!==1)return null;let s=t.maskSize||"auto",r=t.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(r))return null;let l=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?e.w:e.h,i=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(p,u,b,w)=>`${l*Number(u)/100+(b==="-"?-1:1)*Number(w)}px`);if(i.includes("calc("))return null;let f=xa(i,t.color);return f&&f.kind!=="url"?f:null}var ur=[],xo=0;function Fs(t,e,n,s){let r=t.getTransform(),a=Math.max(0,Math.floor(e.x*r.a+r.e)),l=Math.max(0,Math.floor(e.y*r.d+r.f)),i=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r.a+r.e))-a,f=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*r.d+r.f))-l;if(i<1||f<1)return;let p=ur[xo]??(ur[xo]=[document.createElement("canvas"),document.createElement("canvas")]),u=p.map(h=>(h.width=i,h.height=f,h.getContext("2d"))),[b,w]=u;if(!b||!w)return void s();b.drawImage(t.canvas,a,l,i,f,0,0,i,f),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),xo++;try{s()}finally{xo--,t.restore()}w.drawImage(t.canvas,a,l,i,f,0,0,i,f);try{for(let[h,E]of[[b,"destination-out"],[w,"destination-in"]])h.globalCompositeOperation=E,h.setTransform(r.a,0,0,r.d,r.e-a+e.x*r.a,r.f-l+e.y*r.d),wa(h,n,e.w,e.h),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(a,l,i,f),t.drawImage(p[0],a,l),t.globalCompositeOperation="lighter",t.drawImage(p[1],a,l),t.restore()}function Ds(t,e){let n=t.position!=="static",s=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Os(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let z=new Path2D;return z.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),z}let s=/^inset\((.*)\)$/s.exec(t);if(!s)return null;let[r,a=""]=s[1].split(/\s+round\s+/),l=(z,G)=>z.endsWith("%")?parseFloat(z)/100*G:parseFloat(z)||0,i=r.trim().split(/\s+/),f=l(i[0],e.h),p=l(i[1]??i[0],e.w),u=l(i[2]??i[0],e.h),b=l(i[3]??i[1]??i[0],e.w),w=Math.max(0,e.w-b-p),h=Math.max(0,e.h-f-u),E=new Path2D;return E.roundRect(e.x+b,e.y+f,w,h,Math.min(a?l(a.trim().split(/\s+/)[0],Math.min(w,h)):0,w/2,h/2)),E}var Ns=["Top","Right","Bottom","Left"],Qn=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],ga=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,cr;function Gs(t){if(cr?.of===t)return cr.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return cr={of:t,is:e},e}function yo(t,e,n){let{origin:s,region:r,pinnedIn:a,skip:l,onStale:i,cacheKey:f=document.documentElement.className,found:p}=n,u=s.left,b=s.top,w=[],h=M=>!r||M.right>r.left&&M.left<r.right&&M.bottom>r.top&&M.top<r.bottom,E=Gs(document.documentElement.lang),z=document.createRange(),G=(M,T,Z=!1,X=getComputedStyle(M),le)=>{if(l?.(M))return;let ne=X.display;if(ne==="none"||X.visibility==="hidden")return;let re=T*Number(X.opacity);if(re<.01)return;let ie=Z||M===e?"":X.position;if(ie==="sticky"&&(p?.pinned.push(M),p&&(p.touched=!0)),ie==="fixed"){w.push({element:M,opacity:T}),p?.pinned.push(M);return}let m=()=>{let N=/flex|grid/.test(ne),U=[];if(X.contentVisibility==="hidden")return;let D=M instanceof HTMLDetailsElement&&!M.open?M.querySelector(":scope > summary"):void 0;for(let H of M.childNodes){if(D!==void 0&&H!==D)continue;if(!(H instanceof Element)){U.push({node:H,childStyle:null,layer:1,z:0});continue}let P=getComputedStyle(H),W,ge=P.position;if(ge!=="fixed"&&ge!=="sticky"&&P.display!=="contents"&&(W=H.getBoundingClientRect(),ga(W)||!h(W)))continue;let[_e,Pe]=Ds(P,N);U.push({node:H,childStyle:P,layer:_e,z:Pe,rect:W})}U.sort((H,P)=>H.layer-P.layer||H.z-P.z);for(let{node:H,childStyle:P,rect:W}of U)P?G(H,re,!1,P,W):H.nodeType===Node.TEXT_NODE&&(t.globalAlpha=re,Bs(t,H,X,u,b,E,h,z))};if(ne==="contents"){m();return}let x=le??M.getBoundingClientRect();if(ga(x)||!h(x))return;if(p){if(Z)p.touched=!0;else if(!p.loose){let N=M.style;p.loose=X.animationName!=="none"||X.backgroundImage!=="none"&&X.backgroundAttachment.includes("fixed")||!!N&&!!(N.transform||N.translate||N.rotate||N.scale)}}let S={x:x.left-u,y:x.top-b,w:x.width,h:x.height},I=Os(X.clipPath,S);I&&(t.save(),t.clip(I));try{let N=Ps(X,S);N?Fs(t,S,N,()=>C(M,X,x,S,re,m,ne==="inline")):C(M,X,x,S,re,m,ne==="inline")}finally{I&&t.restore()}},A=(M,T,Z)=>{let X=M.backgroundClip!=="text",le=X?M.backgroundColor:"";if(X&&wo(le)&&(t.beginPath(),t.roundRect(T.x,T.y,T.w,T.h,Z()),t.fillStyle=le,t.fill()),X&&M.backgroundImage!=="none"){let ne={...T};r&&(ne.x=Math.max(T.x,r.left-u),ne.y=Math.max(T.y,r.top-b),ne.w=Math.min(T.x+T.w,r.right-u)-ne.x,ne.h=Math.min(T.y+T.h,r.bottom-b)-ne.y);let re=M.backgroundAttachment.includes("fixed")?{x:-u,y:-b,w:innerWidth,h:innerHeight}:T;t.save(),t.beginPath(),t.roundRect(T.x,T.y,T.w,T.h,Z()),t.clip(),Ls(t,M,re,ne,i),t.restore()}if(M.borderWidth!=="0px"){let ne=Ns.map(U=>({width:parseFloat(M[`border${U}Width`])||0,line:M[`border${U}Style`],color:M[`border${U}Color`]})),[re,ie,m,x]=ne.map(U=>U.width),S=ne.every(U=>U.width===re&&U.line===ne[0].line&&U.color===ne[0].color),I=[[T.x,T.y],[T.x+T.w,T.y],[T.x+T.w,T.y+T.h],[T.x,T.y+T.h]],N=[[T.x+x,T.y+re],[T.x+T.w-ie,T.y+re],[T.x+T.w-ie,T.y+T.h-m],[T.x+x,T.y+T.h-m]];ne.forEach(({width:U,line:D,color:H},P)=>{if(!(!(U>0)||D==="none"||!wo(H)||S&&P>0)){if(t.save(),t.beginPath(),S)t.roundRect(T.x+U/2,T.y+U/2,T.w-U,T.h-U,Ts(Z(),U/2));else{let[W,ge,_e,Pe]=[I[P],I[(P+1)%4],N[(P+1)%4],N[P]];ba(Z())&&(t.roundRect(T.x,T.y,T.w,T.h,Z()),t.clip(),t.beginPath());for(let[Qe,pe]of[Qn(W,Pe),Qn(ge,_e),Qn(_e,ge),Qn(Pe,W)])t.lineTo(Qe,pe);t.clip(),t.beginPath();let Be=[(W[0]+Pe[0])/2,(W[1]+Pe[1])/2],$e=[(ge[0]+_e[0])/2,(ge[1]+_e[1])/2];t.moveTo(...Qn(Be,$e)),t.lineTo(...Qn($e,Be))}t.lineWidth=U,t.strokeStyle=H,t.setLineDash(D==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},C=(M,T,Z,X,le,ne,re)=>{let ie,m=()=>ie??(ie=la(T,Z.width,Z.height)),x=/blur\(([\d.]+)px\)/.exec(T.backdropFilter);x&&As(t,X,m(),Number(x[1])),t.globalAlpha=le;let S=re?M.getClientRects():void 0;if(S&&S.length>1){let N=(T.boxDecorationBreak||T.getPropertyValue("-webkit-box-decoration-break"))==="clone",U=T.direction==="rtl",D=0;for(let P of S)D+=P.width;let H=0;for(let P of S){let W={x:P.left-u,y:P.top-b,w:P.width,h:P.height};t.save(),t.beginPath(),t.rect(W.x,W.y,W.w,W.h),t.clip(),N||(W.x-=U?D-H-P.width:H,W.w=D),H+=P.width;let ge;A(T,W,()=>ge??(ge=la(T,W.w,W.h))),t.restore()}}else A(T,X,m);if(M instanceof SVGSVGElement){ks(t,M,T.color,X,i,f);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&eo(M)&&t.drawImage(M,X.x,X.y,X.w,X.h);return}if(M instanceof HTMLImageElement){let N=M.currentSrc||M.src;if(!N)return;let U=M.complete&&M.naturalWidth&&eo(M,N)?M:va(N);fr(U,i)&&eo(U,N)&&ca(t,U,U.naturalWidth,U.naturalHeight,X,m(),T);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&eo(M,M.currentSrc)&&ca(t,M,M.videoWidth,M.videoHeight,X,m(),T);return}let I=M!==e&&T.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;I&&(t.save(),t.beginPath(),t.roundRect(X.x,X.y,X.w,X.h,m()),t.clip()),ne(),I&&t.restore()};G(e,1);for(let M=0;M<w.length;M++){if(a){let T=w[M].element.getBoundingClientRect();if(!(T.right>a.left&&T.left<a.right&&T.bottom>a.top&&T.top<a.bottom))continue}G(w[M].element,w[M].opacity,!0)}t.globalAlpha=1}function No(t,e,n,s,r){yo(t,e,{...r,origin:n,region:{left:n.left-s,top:n.top-s,right:n.left+n.width+s,bottom:n.top+n.height+s}})}function Ze(t,e,{omega:n,zeta:s},r){let a=t.x-e;if(s>.9995){let f=t.v+n*a,p=Math.exp(-n*r);t.x=e+(a+f*r)*p,t.v=(t.v-n*f*r)*p}else{let f=n*Math.sqrt(1-s*s),p=(t.v+s*n*a)/f,u=Math.exp(-s*n*r),b=Math.cos(f*r),w=Math.sin(f*r),h=(a*b+p*w)*u;t.x=e+h,t.v=u*f*(p*b-a*w)-s*n*h}let l=Math.max(1,Math.abs(e)),i=Math.abs(t.x-e)<5e-4*l&&Math.abs(t.v)<.005*l;return i&&(t.x=e,t.v=0),!i}var _o={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Me={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},hr={..._o,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Is={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ya={..._o,stack:3.5,hold:.5},Wi={...hr,stack:ya.stack,hold:ya.hold},Te={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},wt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},De={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Xt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function mr(t){return Xt.on?Math.min(Math.max(Xt.reach*t,Xt.reachMin),Math.max(Xt.reachMin,Xt.reachMax)):0}var Qt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Mo=new WeakSet;var Sa=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function _a(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var Re=(t,e,n)=>t+(e-t)*n,ee=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Zt=(t,e,n)=>{let s=ee((n-t)/(e-t));return s*s*(3-2*s)},Un=(t,e,n)=>[Re(t[0],e[0],n),Re(t[1],e[1],n),Re(t[2],e[2],n)],Ea=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Hs=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function to(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(Hs(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var no=120,Ma=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Us=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,zs=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Ws=`#version 300 es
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
`;function Xs(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let n=(o,c)=>{let g=e.createShader(o);return g?(e.shaderSource(g,c),e.compileShader(g),g):null},s=n(e.VERTEX_SHADER,Us),r=n(e.FRAGMENT_SHADER,Ws),a=e.createProgram();if(!s||!r||!a)return null;if(e.attachShader(a,s),e.attachShader(a,r),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){for(let o of[s,r])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=e.getAttribLocation(a,"a");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);let i=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},f=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},p=o=>{let c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),f(o),o&&e.generateMipmap(e.TEXTURE_2D),c},u=i(),b=(o,c,g,v)=>o.tex&&o.w===c&&o.h===g?(e.bindTexture(e.TEXTURE_2D,o.tex),!1):(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),f(v),e.texStorage2D(e.TEXTURE_2D,v?Math.floor(Math.log2(Math.max(c,g)))+1:1,e.RGBA8,c,g),o.w=c,o.h=g,!0),w=(o,c,g,v)=>{let R=c.width,_=c.height;if(b(o,R,_,g)&&(v=null),v&&u.ctx){let d=Math.min(R,Math.max(u.canvas.width,v.w)),k=Math.min(_,Math.max(u.canvas.height,v.h));(u.canvas.width!==d||u.canvas.height!==k)&&(u.canvas.width=d,u.canvas.height=k),v={x:Math.min(v.x,R-d),y:Math.min(v.y,_-k),w:d,h:k};let $=u.ctx;$.globalCompositeOperation="copy",$.imageSmoothingEnabled=!1,$.drawImage(c,v.x,v.y,v.w,v.h,0,0,v.w,v.h),e.texSubImage2D(e.TEXTURE_2D,0,v.x,_-v.y-v.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else v=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,c);return g&&e.generateMipmap(e.TEXTURE_2D),v??null},h=i(),E=i();if(!h.ctx||!E.ctx)return null;let z=12,G=new Map,A=0,C=(o,c)=>{let g=i();return g.canvas.width=o,g.canvas.height=c,g},M=(o,c,g,v)=>{let R=`${o}x${c}|${g}x${v}`,_=G.get(R);if(!_){if(G.size>=z){let d="",k=1/0;for(let[J,ae]of G)ae.used<k&&([d,k]=[J,ae.used]);let $=G.get(d);for(let J of $?[$.back,$.front]:[])J&&(J.canvas.width=J.canvas.height=0);G.delete(d)}G.set(R,_={back:C(o,c),front:null,used:0})}return g&&!_.front&&(_.front=C(g,v)),_.used=++A,_},T={most:2},Z=(o,c)=>{let g=o.refraction;if(!g||o.blob?.material||ee(g.blurMix??1)<1)return 0;let v=Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*c;return v>0?ee(Math.floor(Math.log2(v*.8)-.5),0,T.most):0},X=new Map,le=i();if(!le.ctx)return null;let ne=[],re=new Map,ie=.5,m=new Set,x=.25,S=2,I=document.createElement("canvas"),N=I.getContext("2d",{willReadFrequently:!0}),U=o=>{if(!N)return null;let c=Math.max(1,Math.round(o.width*x)),g=Math.max(1,Math.round(o.height*x));return(I.width<c||I.height<g)&&(I.width=Math.max(I.width,c),I.height=Math.max(I.height,g)),N.globalCompositeOperation="copy",N.imageSmoothingQuality="high",N.drawImage(o,0,0,o.width,o.height,0,0,c,g),N.getImageData(0,0,c,g).data},D=(o,c)=>{if(o.length!==c.length)return!0;for(let g=0;g<o.length;g++)if(Math.abs(o[g]-c[g])>S)return!0;return!1},H,P=()=>{if(H!==void 0)return H;H=null;let o=n(e.FRAGMENT_SHADER,zs),c=e.createProgram(),g=e.createFramebuffer();return!o||!c||!g||(e.attachShader(c,s),e.attachShader(c,o),e.bindAttribLocation(c,l,"a"),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))?null:(e.useProgram(c),e.uniform1i(e.getUniformLocation(c,"uWas"),4),e.uniform1i(e.getUniformLocation(c,"uNext"),5),e.useProgram(a),H={program:c,at:e.getUniformLocation(c,"uMix"),fbo:g,sure:!1})},W=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},ge=(o,c,g,v)=>{let R=P();if(!R)return W(o);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,o.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,o.next.tex),e.activeTexture(e.TEXTURE2),b(o.pic,o.w,o.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,R.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o.pic.tex,0),!R.sure&&(R.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),H=null,W(o);e.viewport(0,0,o.w,o.h),e.useProgram(R.program),e.uniform4f(R.at,o.dx,o.dy,c,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(a),e.viewport(0,0,g,v),e.generateMipmap(e.TEXTURE_2D)},_e=400,Pe=2e3,Be=!1,$e=!1,Qe={back:p(!0),front:p(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Qe.front),e.activeTexture(e.TEXTURE0);let pe=120,he={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(a,"uBack"),0),e.uniform1i(e.getUniformLocation(a,"uFront"),1),e.uniform1i(e.getUniformLocation(a,"uAround"),2);let ke={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(a,"uFrostPic"),3);let et=e.getUniformLocation(a,"uFrostPass"),yt=0,ue={tex:null,fbo:null,w:0,h:0,broken:!1},Ht=(o,c)=>{if(ue.broken)return!1;if(ue.tex&&ue.w>=o&&ue.h>=c)return!0;let g=Math.max(ue.w,o),v=Math.max(ue.h,c);return ue.tex&&e.deleteTexture(ue.tex),ue.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ue.tex),f(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,v),ue.fbo??(ue.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ue.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ue.tex,0),ue.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ue.w=g,ue.h=v,!ue.broken},O=new Map,Vt=o=>(O.has(o)||O.set(o,e.getUniformLocation(a,o)),O.get(o)??null),He=[],rt=[],Lt=[],F=(o,c,g,v,R)=>{rt.push(o),Lt.push(g===void 0?1:v===void 0?2:R===void 0?3:4),He.push(c,g??0,v??0,R??0)},Le=new Map,xn=()=>{for(let o=0;o<rt.length;o++){let c=o*4,g=He[c],v=He[c+1],R=He[c+2],_=He[c+3],d=Le.get(rt[o]);if(d&&d[0]===g&&d[1]===v&&d[2]===R&&d[3]===_)continue;d?[d[0],d[1],d[2],d[3]]=[g,v,R,_]:Le.set(rt[o],d=[g,v,R,_]);let k=Vt(rt[o]);Lt[o]===1?e.uniform1f(k,g):Lt[o]===2?e.uniform2f(k,g,v):Lt[o]===3?e.uniform3f(k,g,v,R):e.uniform4f(k,g,v,R,_)}},sn=new WeakMap,Ve=new Set,en=window.matchMedia("(prefers-reduced-motion: reduce)"),Bt=!1,tn=document.createElement("canvas");tn.width=tn.height=1;let Et=tn.getContext("2d",{willReadFrequently:!0}),ln=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,At=new Map,nn=o=>{if(!Et)return[1,1,1,1];let c=ln.test(o)&&!/currentcolor/i.test(o),g=c?At.get(o):void 0;if(g)return[g[0],g[1],g[2],g[3]];let v=document.createElement("span");v.style.color=o,document.body.appendChild(v);let R=getComputedStyle(v).color;v.remove(),Et.clearRect(0,0,1,1),Et.fillStyle=R,Et.fillRect(0,0,1,1);let[_,d,k,$]=Et.getImageData(0,0,1,1).data;return c&&(At.size>400&&At.clear(),At.set(o,[_/255,d/255,k/255,$/255])),[_/255,d/255,k/255,$/255]},Ce={x:0,y:0,active:!1,moved:!1,mix:0},L={x:0,y:0,over:null,id:-1},q=new Map,j=!1,K=o=>o.canvas.parentElement,de=o=>!!o.blob&&Math.abs(L.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(L.y-(o.sy+o.blob.y))<=o.blob.hy,Ue=(o,c)=>{if((Math.abs(L.x-c.sx)>c.hx||Math.abs(L.y-c.sy)>c.hy)&&!de(c))return!1;if(c.free)return!0;let g=K(o);return!!g&&L.over instanceof Node&&g.contains(L.over)&&!g.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Se=o=>{let c=K(o);for(let[g,v]of q){let R=K(g);if(g!==o&&!v.free&&g.visible&&c&&R&&R!==c&&c.contains(R)&&Ue(g,v))return!1}return!0},lt=(o,c,g)=>{let v=q.get(o);if(!v)return!1;let R=v.press||v.key,_=Te.on&&R?Te.press:0;if(g){let d=v.glow.x!==_;return v.glow.x=_,v.glow.v=0,d}return Ze(v.glow,_,R?{omega:2*Math.PI/Math.max(Te.rise,.01),zeta:ee(1-Te.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Te.fade,.01),zeta:1},c)},we=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",tt=new Map,Fe=(o,c=!1)=>{if(c)return{...Fe(o),...Is};if(o<=0)return _o;if(o>=1)return hr;let g={..._o};for(let v of Object.keys(g))g[v]=Re(_o[v],hr[v],o);return g},Pt=(o,c,g,v,R,_=!1,d=!1)=>{let k=K(o);if(!k)return null;let $=tt.get(o);$||tt.set(o,$={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=k.getBoundingClientRect();$.glow.x<.08&&($.spread.x=$.spread.v=0),$.x=c===void 0?0:ee(c-(J.left+J.width/2),-J.width/2,J.width/2),$.y=g===void 0?0:ee(g-(J.top+J.height/2),-J.height/2,J.height/2),$.choice=!!v,$.halo=_,$.brief=d,$.height=(v??R??k).offsetHeight,$.small=v?0:1-Zt(2,2.4,(R??k).offsetWidth/Math.max($.height,1));let ae=Fe($.small,$.brief);return $.level=Math.min(Math.max($.glow.x,0)+(v?ae.select:1),ae.stack),$.hold=ae.hold,Oe(),$},un=(o,c,g)=>{let v=tt.get(o);if(!v)return!1;if(g){let J=v.glow.x!==0;return v.glow.x=v.glow.v=v.spread.x=v.spread.v=v.hold=0,J}let R=v.by!==-1||v.key||v.hold>0,_=v.hold>0;v.hold=Math.max(0,v.hold-c);let d=Fe(v.small,v.brief),k=Ze(v.glow,R?v.level:0,{omega:R?d.riseSpeed:d.fadeSpeed,zeta:1},c),$=Ze(v.spread,R||v.glow.x>.004?1:0,{omega:d.spreadSpeed,zeta:1},c);return _||k||$&&v.glow.x>.004},Ft=o=>{let c=tt.get(o);if(!c||c.glow.x<=.004)return;let g=Fe(c.small,c.brief),v=Math.max(.5,o.grow??1),R=ee(c.spread.x),_=c.choice?g.selectReach+g.selectSpread*R:g.reach+g.spread*R;return{x:c.x/v,y:c.y/v,r:c.height*_,amount:Math.max(0,c.glow.x)*g.amount,blob:1,halo:c.halo?{around:"body",amount:g.halo}:void 0}},at=new Map,Ut=o=>{let c=at.get(o);return c||at.set(o,c={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),c},qe=(o,c)=>{let g=o.getBoundingClientRect();return{x:g.left+g.width/2-c.x.x,y:g.top+g.height/2-c.y.x}},Dt=(o,c)=>{c.by=null,o.held=!1},on=(o,c,g)=>{let v=at.get(o);if(!v&&o.grow===void 0)return!1;let R=K(o);if(!R)return!1;let _=v??Ut(o);_.by&&(o.pull!==!0||!De.on)&&Dt(o,_);let d=1,k=1,$=!1;if(g)_.x.x=_.x.v=_.y.x=_.y.v=_.driftX=_.driftY=0;else if(_.by||_.x.x!==0||_.y.x!==0||_.x.v!==0||_.y.v!==0||_.driftX!==0||_.driftY!==0){let ye=Math.max(R.offsetWidth,1),me=Math.max(R.offsetHeight,1),Ee=Math.max(ye,me),Ge=Ee<=De.smallUntil,oe=0,fe=0,te=_.by;if(te){let We=qe(R,_),zt=Ge?te.nowX-te.x-(We.x-te.cx):te.nowX-ee(te.nowX,We.x-ye/2,We.x+ye/2),jt=Ge?te.nowY-te.y-(We.y-te.cy):te.nowY-ee(te.nowY,We.y-me/2,We.y+me/2),Wt=Ge?De.smallReach+De.smallReachPerPx*Ee:Math.min(De.reachMax,De.reach+De.reachPerPx*Ee);oe=_a(zt,Wt,De.resistance),fe=_a(jt,Wt,De.resistance),c>0&&(_.driftX+=((We.x-te.lastX)/c-_.driftX)*Math.min(1,c*De.driftIn),_.driftY+=((We.y-te.lastY)/c-_.driftY)*Math.min(1,c*De.driftIn)),te.lastX=We.x,te.lastY=We.y}else _.driftX=Math.abs(_.driftX)<1?0:_.driftX*Math.exp(-c*De.driftOut),_.driftY=Math.abs(_.driftY)<1?0:_.driftY*Math.exp(-c*De.driftOut);let Ae=te?{omega:2*Math.PI/(De.follow+De.followPerPx*te.size),zeta:1}:{omega:2*Math.PI/De.release,zeta:1-De.releaseBounce},dt=Ze(_.x,oe,Ae,c),ft=Ze(_.y,fe,Ae,c),ht=Ge?De.smallStretchMax:De.stretchMax,se=(We,zt,jt)=>Math.min(ht,De.stretch*Math.abs(We.x)/zt+De.stretchPerSpeed*Math.abs(We.v)+De.stretchPerDrift*Math.abs(jt)),je=se(_.x,ye,_.driftX),Yt=se(_.y,me,_.driftY);d=(1+je)/Math.sqrt(1+Yt),k=(1+Yt)/Math.sqrt(1+je),$=!!te||dt||ft||_.driftX!==0||_.driftY!==0}let J=Math.abs(_.x.x)>.01||Math.abs(_.y.x)>.01,ae=`${_.x.x.toFixed(3)}px`,ce=`${_.y.x.toFixed(3)}px`,y=J?_.own?`calc(${_.own[0]} + ${ae}) calc(${_.own[1]??"0px"} + ${ce})`:`${ae} ${ce}`:"",Y=o.grow??1,Q=Math.abs(d-1)<1e-4&&Math.abs(k-1)<1e-4,V=Q?Y===1?"":Y.toFixed(4):`${(Y*d).toFixed(5)} ${(Y*k).toFixed(5)}`;(y!==_.moved||V!==_.scaled)&&($=!0),y!==_.moved&&(R.style.translate=_.moved=y),V!==_.scaled&&(R.style.scale=_.scaled=V);let ve=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ve.x=J?_.x.x:0,ve.y=J?_.y.x:0,ve.sx=Q?1:d,ve.sy=Q?1:k,$},io=o=>{let c=Ce.x-o.screenX,g=Ce.y-o.screenY,v=Math.hypot(c,g),R=o.cursorLight?Ce.mix:0;return{aim:R>0&&v>.5?Math.round(Math.atan2(g,c)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:R}},Eo=(o,c)=>{let g=Te.on&&c.pointerLight!==!1?ee(o.glow.x):0;if(g<=0)return null;let v=.2126*c.surface[0]+.7152*c.surface[1]+.0722*c.surface[2],R=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(c.hx,c.hy),_=ee(Te.size*2*R,Te.sizeMin,Math.max(Te.sizeMin,Te.sizeMax));return[o.x,o.y,_,g*ee(Re(Te.strengthDark,Te.strength,Zt(.25,.6,v)))]},be=4,_t=Array.from({length:be},(o,c)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(g=>`${g}[${c}]`)),ut=Array.from({length:be},(o,c)=>`uNearPair[${c}]`),ze=_t[0].length*4+2,mt=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ee((1-o.refraction.frost)/.4):0,Mt=o=>{let c=o.reflection?ee(o.reflection.height*Me.reach,Me.reachMin,Math.max(Me.reachMin,Me.reachMax)):0;return{deep:Math.max(.01,Me.depth)*Math.max(1,Math.min(o.hx,o.hy,c||1/0)),reach:mt(o)>0&&o.reflection?c:0,soft:Math.max(0,Me.soft)*c}},Ye=new Map,cn=new Set,rn=!1,Wn=(o,c)=>{let g=K(o);if(!g||!c||c.width<2||c.height<2)return null;let v=c.scale&&c.scale>0?c.scale:1,R=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)),_=c.refraction?(c.band??0)*c.unit:0;return{v:o,m:c,host:g,g:v,sx:c.screenX,sy:c.screenY,x:c.screenX+c.bodyX*v,y:c.screenY,hx:Math.max(c.hx,.5*c.unit)*v,hy:Math.max(c.hy,.5*c.unit)*v,r:R*v,fr:Math.min(Math.max(R,_),Math.max(0,Math.min(c.hx,c.hy)-.5))*v,rest:no*c.unit*v,du:c.unit*v}},Xn=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,bt=(o,c,g,v,R)=>{let _=1/o.du,d=c.m,k=d.refraction,$=d.border?Math.max(0,d.borderWidth??1):0,J=d.border??d.color;R.push((c.x-o.sx)*_,(c.y-o.sy)*_,c.hx*_,c.hy*_),R.push(c.r*_,c.fr*_,Math.max(g*_,.001),Math.max(d.bevel,2)*c.du*_),R.push(d.color[0],d.color[1],d.color[2],k?ee(k.frost):0),R.push(J[0],J[1],J[2],$>0?ee(d.borderAlpha??1):0),R.push((k?.refract??0)*c.du*_,k?1:0,$*c.g*_,io(d).aim),R.push(d.shadow*d.strength,d.shadowSoftness*c.du*_,d.shadowOffset*c.du*_,c.du*_);let ae=Mt(d),ce=mt(o.m);R.push(ae.deep*c.g*_,ae.reach*c.g*_,ae.soft*c.g*_,ce>0?mt(d)/ce:0);let y=d.glow??Ft(c.v);y?R.push((c.sx+y.x*c.g-o.sx)*_,(c.sy+y.y*c.g-o.sy)*_,y.r*c.g*_,Math.max(0,y.amount)):R.push(0,0,1,0);let Y=q.get(c.v),Q=Y?Eo(Y,d):null;Q?R.push((c.sx+Q[0]*c.g-o.sx)*_,(c.sy+Q[1]*c.g-o.sy)*_,Q[2]*c.g*_,Q[3]):R.push(0,0,1,0);let[V,ve]=[Xn(o.host),Xn(c.host)];R.push((V!==ve?ve>V:o.host.compareDocumentPosition(c.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,v)},Ot=o=>{let c=[],g=new Set;for(let d of Ve){if(d.button!==!0||!d.visible)continue;g.add(d);let k=o.get(d);k===void 0&&o.set(d,k=d.lens(!1));let $=Wn(d,k);$&&c.push($)}cn=g;let v=new Set,R=new Set,_=new Set;for(let d of c){let k=[];for(let y of c){if(y===d||d.host.contains(y.host)||y.host.contains(d.host))continue;let Y=mr(Math.min(d.rest,y.rest));if(Y<=0)continue;let Q=Math.max(Math.abs(y.x-d.x)-d.hx-y.hx,Math.abs(y.y-d.y)-d.hy-y.hy),V=Y*(1-Zt(.5,1,Q/Y));V>.05&&k.push({b:y,gap:Q,k:V,join:(1-Zt(Y/4,Y/2,Q))*ee(Xt.light)})}k.sort((y,Y)=>y.gap-Y.gap);let $=[],J=[];for(let{b:y,k:Y,join:Q}of k.slice(0,be))bt(d,y,Y,Q,$),J.push(y.host);let ae=Ye.get(d.v);((ae?.length??0)!==$.length||$.some((y,Y)=>y!==ae[Y]))&&v.add(d.v),$.length?(Ye.set(d.v,$),_.add(d.v)):Ye.delete(d.v);let ce=d.v.near??[];(ce.length!==J.length||J.some(y=>!ce.includes(y)))&&(d.v.near=J.length?J:void 0,R.add(d.v))}for(let d of[...Ye.keys()])_.has(d)||(Ye.delete(d),v.add(d));return{changed:v,regrouped:R}},dn={grain:32,most:.85},$n=(o,c,g,v,R,_)=>{let d=c.refraction;if(!d?.part||_||(d.blur??0)>0||(d.radial??0)>0||d.bezel&&d.bezel.depth>0||d.magnify<=-1||c.blob||c.droplet&&c.droplet.r>0||c.droplets?.length||o.button===!0&&Xt.on&&Ye.get(o)?.length)return null;let k=c.unit,$=d.magnify>=0?1:1/(1+d.magnify),J=Math.max(c.hx,k/2)+2,ae=Math.max(c.hy,k/2)+2,ce=Math.abs(d.refract)*(1+.35*Math.abs(d.dispersion))*k,y=Math.max(d.blurCenter,d.blurEdge)+Math.log2(Math.max(k*g/2.27,.001)),Y=2**(Math.ceil(Math.max(y,0))+2)+4,Q=(Ee,Ge,oe)=>{let fe=Math.max(0,Math.floor(ee(Ee*g,0,oe)-Y)),te=Math.min(oe,Math.ceil(ee(Ge*g,0,oe)+Y)),Ae=Math.min(oe,Math.ceil((te-fe)/dn.grain)*dn.grain);return[Math.max(0,Math.min(fe,oe-Ae)),Ae]},[V,ve]=Q(c.cx+Math.min(0,$*(c.bodyX-J))-ce,c.cx+Math.max(0,$*(c.bodyX+J))+ce,v),[ye,me]=Q(c.cy-$*ae-ce,c.cy+$*ae+ce,R);return ve*me<dn.most*v*R?{x:V,y:ye,w:ve,h:me}:null},Vn=(o,c)=>!o||!!c&&o.x<=c.x&&o.y<=c.y&&o.x+o.w>=c.x+c.w&&o.y+o.h>=c.y+c.h,Ne={pad:3,most:.85},Tt=(o,c,g,v,R,_)=>{if(R||_||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let d=o.unit,k=Math.max(o.hx/d,.5),$=Math.max(o.hy/d,.5),J=k,ae=$,ce=$;if(o.shadow*o.strength>0){let Ee=o.shadowSoftness,Ge=o.shadowOffset;if(!(Ee>0)||!Number.isFinite(Ge))return null;J=k+1.5*Ee,ae=$+Math.max(0,Ee-Ge,1.5*Ee-1.6*Ge),ce=$+Math.max(0,Ee+Ge,1.5*Ee+1.6*Ge)}let y=d*c,Y=(o.cx+o.bodyX)/d,Q=o.cy/d,V=Math.max(0,Math.floor((Y-J)*y)-Ne.pad),ve=Math.min(g,Math.ceil((Y+J)*y)+Ne.pad),ye=Math.max(0,Math.floor((Q-ae)*y)-Ne.pad),me=Math.min(v,Math.ceil((Q+ce)*y)+Ne.pad);return ve>V&&me>ye&&(ve-V)*(me-ye)<Ne.most*g*v?{x:V,y:ye,w:ve-V,h:me-ye}:null},Cn=(o,c,g,v,R=!1,_=!1)=>{let d=v!==void 0?v:o.lens(c),k=sn.get(o);if(k||sn.set(o,k={sent:[],box:""}),!d||d.width<2||d.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),k.sent.length=0;return}let $=`${d.left}|${d.top}|${d.width}|${d.height}`;if($!==k.box){k.box=$;let B=o.canvas.style;B.left=`${d.left}px`,B.top=`${d.top}px`,B.width=`${d.width}px`,B.height=`${d.height}px`}let J=Math.min(window.devicePixelRatio||1,2),ae=Math.max(2,Math.round(d.width*J)),ce=Math.max(2,Math.round(d.height*J));(o.canvas.width!==ae||o.canvas.height!==ce)&&(o.canvas.width=ae,o.canvas.height=ce,k.sent.length=0);let y=d.unit,Y=d.refraction,Q=!0,V,ve,ye=!!Y&&Y.paint.length>1,me=Z(d,J),Ee=Y?.part?$n(o,d,J,ae,ce,me):null;if(Y){V=X.get(o),V||X.set(o,V={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let B=performance.now(),xt=V.w===ae&&V.h===ce&&V.skip===me,pt=Vn(V.held,Ee);Ce.active&&Math.abs(Ce.x-d.screenX)<=d.width/2+he.reach&&Math.abs(Ce.y-d.screenY)<=d.height/2+he.reach&&(V.near=B);let kt=_&&B-V.near>he.after;if(Q=!g&&xt&&pt&&(R||kt||B-V.at<pe),!Q){let Kt=me?Math.max(2,Math.ceil(ae/2**me)):ae,Jt=me?Math.max(2,Math.ceil(ce/2**me)):ce,ot=M(Kt,Jt,ye?ae:0,ye?ce:0);ot.back.ctx.setTransform(1,0,0,1,0,0),ot.back.ctx.clearRect(0,0,Kt,Jt),me?ot.back.ctx.setTransform(Kt/d.width,0,0,Jt/d.height,0,0):ot.back.ctx.setTransform(J,0,0,J,0,0),ye&&ot.front&&(ot.front.ctx.setTransform(1,0,0,1,0,0),ot.front.ctx.clearRect(0,0,ae,ce),ot.front.ctx.setTransform(J,0,0,J,0,0)),Q=Y.paint(ot.back.ctx,(ot.front??E).ctx)===!1&&xt&&pt,Q||(ve=ot,V.w=ae,V.h=ce,V.skip=me,V.at=B)}}He.length=rt.length=Lt.length=0;let Ge=Y?ee((1-Y.frost)/.4):0,oe=d.strength*Math.max(0,d.tune?.mirror??1)*Ge,fe=oe>.001?d.reflection:void 0;if(c&&d.reflection&&!fe){let B=re.get(o);B&&(B.due=!0)}let te,Ae=!1,dt,ft=-1;if(fe){let B=re.get(o);B||(Me.fade>0&&P(),re.set(o,B={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),dt=B;let xt=B,pt=ee(fe.height*Me.reach,Me.reachMin,Math.max(Me.reachMin,Me.reachMax)),kt=Math.max(2,Math.ceil((d.width+2*pt)*ie)),Kt=Math.max(2,Math.ceil((d.height+2*pt)*ie)),Jt=performance.now();if((c||fe.live&&g||B.w!==kt||B.h!==Kt||B.reach!==pt)&&(B.due=!0),!(B.due&&B.w&&o.around==="moving"&&!fe.live)){if(B.due&&B.w&&Be&&!fe.live&&Jt-B.at<Pe)B.busy=!0;else if(B.due&&B.w&&Jt-B.at<_e)B.timer||(B.timer=window.setTimeout(()=>{xt.timer=0,re.get(o)===xt&&(o.repaint=!0,Oe())},_e-(Jt-B.at)));else if(B.due){B.due=!1,(le.canvas.width!==kt||le.canvas.height!==Kt)&&(le.canvas.width=kt,le.canvas.height=Kt);let ot=le.ctx;ot.setTransform(1,0,0,1,0,0),ot.clearRect(0,0,kt,Kt),ot.setTransform(ie,0,0,ie,pt*ie,pt*ie),fe.paint(ot,pt),te=B,B.since&&Jt-B.since>=B.over&&W(B);let Fr=Math.max(0,fe.live?Math.min(Me.fade,_e):Me.fade),Dr=B.pic.tex!==null&&B.w===kt&&B.h===Kt&&B.reach===pt,Ko=Fr>0?U(le.canvas):null;Dr&&Ko&&B.glance&&D(Ko,B.glance)&&P()?(Ae=!0,B.since=Jt,B.over=Fr,B.even=!!fe.live,B.dx=(d.left-B.left)*ie/kt,B.dy=-(d.top-B.top)*ie/Kt):Dr||(B.since=0),B.glance=Ko,B.w=kt,B.h=Kt,B.at=Jt,B.left=d.left,B.top=d.top,B.reach=pt,ne.push(B),Q=!1}}if(B.since){Q=!1;let ot=(Jt-B.since)/B.over;ft=ot>=1?1:B.even?ot:.5-.5*Math.cos(Math.PI*ot),ot<1&&m.add(o)}F("uAroundBox",(B.left-d.left-B.reach)/y,(B.top-d.top-B.reach)/y,B.w/ie/y,B.h/ie/y),F("uAroundScale",ie*y),F("uReach",pt/y)}else F("uAroundBox",0,0,1,1),F("uAroundScale",1),F("uReach",0);F("uTextured",Y?1:0),F("uRefract",Y?.refract??0),F("uMag",Y?.magnify??0),F("uDisp",Y?.dispersion??0),F("uBlurCenter",Y?.blurCenter??0),F("uBlurEdge",Y?.blurEdge??0),F("uBlurShift",Math.log2(Math.max(y*J/2.27,.001))),F("uFrost",Y?.frost??0),F("uBackSkip",me),F("uFrostBlur",Math.max(0,Y?.blur??0)/y),F("uFrostMix",ee(Y?.blurMix??1));let ht=Math.max(0,Y?.radial??0);F("uRadial",ht*window.innerWidth/y,ht*window.innerHeight/y);let se=Y?.bezel&&Y.bezel.depth>0?Y.bezel:void 0;F("uBezel",se?se.depth/y:0,se?se.bend/y:0,se?ee(se.zoom??1,.25,8):1,se?Math.max(0,se.split??0):0),F("uBezelShine",se?ee(se.shine??0):0),F("uCssPx",1/y),F("uSize",ae,ce),F("uRoom",Math.max(0,d.room?.x??0)*J,Math.max(0,d.room?.top??0)*J),F("uUnit",y*J),F("uDevicePx",1/(y*J)),F("uCenter",d.cx/y,d.cy/y),F("uHalf",Math.max(d.hx/y,.5),Math.max(d.hy/y,.5));let je=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)/y);F("uRadius",je);let Yt=Y?se?se.depth/y:d.band??0:0;F("uBand",Yt);let We=B=>Math.min(Math.max(B,Yt),Math.max(0,(Math.min(d.hx,d.hy)-.5)/y));F("uFieldRadius",We(je));let[zt,jt,Wt,Pn]=d.corners?d.corners.map(B=>Math.max(0,Math.min(B,d.hx-.5,d.hy-.5)/y)):[je,je,je,je];F("uCorners",zt,jt,Wt,Pn),F("uFieldCorners",We(zt),We(jt),We(Wt),We(Pn)),F("uBodyX",d.bodyX/y),F("uDrop",(d.droplet?.x??0)/y,(d.droplet?.r??0)/y,(d.droplet?.k??0)/y);let hn=d.droplets,fo=hn?Math.min(Ma.length,hn.length):0;F("uDropCount",fo);for(let B=0;B<fo;B++)F(Ma[B],hn[B].x/y,hn[B].y/y,hn[B].r/y,hn[B].k/y);let nt=d.blob;F("uBlob",(nt?.x??0)/y,(nt?.y??0)/y,(nt?.hx??0)/y,(nt?.hy??0)/y),F("uBlobShape",(nt?.r??0)/y,(nt?.k??0)/y),F("uBlobNeck",(nt?.neck?.x??0)/y,(nt?.neck?.w??0)/y),F("uBlobFade",nt?.fade?.amount??0,nt?.fade?.reach??.5);let Nt=nt?.material;F("uBlobMat",ee(Nt?.frost??0),Math.max(0,Nt?.blur??0)/y,Math.max(.05,Nt?.bendCurve??1.6),.35*Math.max(.05,Nt?.bendDepth??1)),F("uBlobLine",Math.max(0,Nt?.borderWidth??0)/y,ee(Nt?.borderAlpha??0),Nt?1:0,ee(Nt?.borderShade??1));let st=Nt?.color??d.color;F("uBlobLook",st[0],st[1],st[2],Math.max(0,Nt?.saturation??d.tune?.saturation??1)),F("uBevel",Math.max(d.bevel,2));let Ie=d.tune??{};F("uRim",.55*d.strength*(Ie.rim??1)),F("uCaustic",.08*d.strength*(Ie.caustic??1)),F("uInner",.1*d.strength*(Ie.inner??1)),F("uTopRefl",.3*d.strength*(Ie.reflection??1)),F("uTopBase",.02*d.strength*(Ie.reflection??1)),F("uRimWidth",Math.max(.05,Ie.rimWidth??1)),F("uFresnel",.02*(Ie.fresnel??1));let Fn=d.reflection?ee(d.reflection.height*Me.reach,Me.reachMin,Math.max(Me.reachMin,Me.reachMax)):0,Kn=Math.max(.01,Me.depth)*Math.max(1,Math.min(d.hx,d.hy,Fn||1/0))/y;F("uMirror",ee(Me.line)*oe,Me.band*oe,Kn,ee(Me.dim)),F("uSoft",Math.max(0,Me.soft)*Fn/y);let ho=Math.max(Me.near+Me.mid+Me.far,.001);F("uSeen",Me.near/ho,Me.mid/ho,Me.far/ho,Math.max(0,Me.gain)),F("uBounce",Math.max(0,Me.bounce),ee(Me.tint)*Ge),F("uFall",Math.max(.05,Me.fall)),F("uUnder",Math.max(0,Me.under),Math.max(Me.under+.001,Me.underFull)),F("uBendCurve",Math.max(.05,Ie.bendCurve??1.6)),F("uEdgeBand",.35*Math.max(.05,Ie.bendDepth??1)),F("uSaturation",Math.max(0,Ie.saturation??1)),F("uFrostEdge",Math.max(.05,Ie.frostEdge??1)),F("uShadow",d.shadow*d.strength),F("uShadowSoft",d.shadowSoftness),F("uShadowOffset",d.shadowOffset),F("uShadowFlush",d.shadowFlush?1:0),F("uSurface",...d.surface),F("uColor",...d.color),F("uEdgeClear",d.edgeClear),F("uBorder",...d.border??d.color);let Mn=d.outline&&d.outline.alpha>0?Math.max(0,d.outline.width):0;F("uBorderWidth",d.border?(Math.max(0,d.borderWidth??1)+Mn)/y:0),F("uOutline",...d.outline?.color??d.color,Mn?ee(d.outline.alpha):0),F("uOutlineWidth",Mn/y),F("uBorderAlpha",ee(d.borderAlpha??1));let{aim:Sn,mix:mn}=io(d);F("uLightDir",Math.cos(Sn),Math.sin(Sn)),F("uLightMix",mn);let it=d.glow??Ft(o);F("uGlow",(it?.x??0)/y,(it?.y??0)/y,(it?.r??0)/y,Math.max(0,it?.amount??0)),F("uGlowHalo",it?.halo?it.halo.around==="blob"&&nt?2:1:0,ee(it?.halo?.amount??0)),F("uGlowBlob",ee(it?.blob??1));let Xe=q.get(o),Dn=d.lightOf&&d.lightOf!==o?q.get(d.lightOf):void 0;if(Dn)Xe={...Dn,x:Dn.x+Dn.sx-Dn.bodyX-d.screenX,y:Dn.y+Dn.sy-d.screenY};else if(Te.on&&d.pointerLight!==!1){if(!Xe){let xt=K(o);Xe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!xt&&getComputedStyle(xt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},q.set(o,Xe)}Xe.sx=d.screenX+d.bodyX,Xe.sy=d.screenY,Xe.hx=d.hx,Xe.hy=d.hy,Xe.bodyX=d.bodyX,Xe.blob=nt?{x:nt.x,y:nt.y,hx:nt.hx,hy:nt.hy}:null;let B=Xe.press||L.id!==-1&&Ue(o,Xe)&&Se(o);B!==Xe.press&&(j=!0,B&&(Xe.x=L.x-d.screenX,Xe.y=L.y-d.screenY,Xe.onBlob=de(Xe)&&(Math.abs(L.x-Xe.sx)>Xe.hx||Math.abs(L.y-Xe.sy)>Xe.hy))),Xe.press=B}let mo=Xe?Eo(Xe,d):null;mo?F("uLight",mo[0]/y,mo[1]/y,mo[2]/y,mo[3]):F("uLight",0,0,1,0);let En=o.button===!0&&Xt.on?Ye.get(o):void 0,Ro=En?Math.min(be,En.length/ze):0;F("uNearCount",Ro),Ro&&F("uNearFade",Math.max(.01,Xt.lightFade));for(let B=0;B<Ro;B++){let xt=_t[B];for(let pt=0;pt<xt.length;pt++){let kt=B*ze+pt*4;F(xt[pt],En[kt],En[kt+1],En[kt+2],En[kt+3])}F(ut[B],En[B*ze+ze-2],En[B*ze+ze-1])}if(Q&&k.sent.length===He.length&&He.every((B,xt)=>B===k.sent[xt]))return;k.sent=He.slice(),(t.width<ae||t.height<ce)&&(t.width=Math.max(t.width,ae),t.height=Math.max(t.height,ce)),e.viewport(0,0,ae,ce),e.activeTexture(e.TEXTURE0),V&&ve?V.held=w(V.back,ve.back.canvas,!0,Ee):e.bindTexture(e.TEXTURE_2D,V?.back.tex??Qe.back),e.activeTexture(e.TEXTURE1),V&&ve?.front&&ye?w(V.front,ve.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ye&&V?.front.tex||Qe.front),te&&Ae?([te.pic,te.was]=[te.was,te.pic],e.activeTexture(e.TEXTURE5),w(te.next,le.canvas,!0)):te&&(e.activeTexture(te.since?e.TEXTURE5:e.TEXTURE2),w(te.since?te.next:te.pic,le.canvas,!0)),dt?.since&&(ft>=1?W(dt):ge(dt,ft,ae,ce)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,dt?.pic.tex||Qe.back),xn();let Br=Y&&!nt?.material?Math.max(0,Y.blur??0)*Math.min(1,Math.max(.05,Ie.frostEdge??1))*J:0,pn=Br>=ke.sigma&&4*d.hx*d.hy*J*J>=ke.area?Math.min(ke.most,Math.floor(Br/ke.texel)):0,Ar=pn>=2?Math.ceil(ae/pn)+1:0,Pr=pn>=2?Math.ceil(ce/pn)+1:0;if(pn>=2&&Ht(Ar,Pr)){let B=1/(pn*ue.w),xt=1/(pn*ue.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Qe.front),e.bindFramebuffer(e.FRAMEBUFFER,ue.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Ar,Pr),e.uniform4f(et,1,pn,B,xt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,ae,ce),e.bindTexture(e.TEXTURE_2D,ue.tex),e.uniform4f(et,2,pn,B,xt),yt=2}else yt&&(e.uniform4f(et,0,1,0,0),yt=0);let St=Tt(d,J,ae,ce,Ro,!!it?.halo);St&&(e.enable(e.SCISSOR_TEST),e.scissor(St.x,ce-St.y-St.h,St.w,St.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,ae,ce),St?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,St.x,t.height-ce+St.y,St.w,St.h,St.x,St.y,St.w,St.h)):o.ctx.drawImage(t,0,t.height-ce,ae,ce,0,0,ae,ce),o.drawn?.()},wn=new Set,Rt=o=>{let c=!1;for(let g of[...wn])g(o)?c=!0:wn.delete(g);return c},Ln=!1,Bn=0,To=o=>{let c=Bn?Math.min((o-Bn)/1e3,.03333333333333333):.016666666666666666;Bn=o,Ln=Rt(c),Ln?requestAnimationFrame(To):Bn=0},qn=()=>{Ln||!wn.size||(Ln=!0,requestAnimationFrame(To))},yn=0,fn=0,lo=o=>{if(yn=0,Bt)return;let c=fn?Math.min((o-fn)/1e3,1/30):1/60;fn=o;let g=en.matches,v=Ce.active&&!g?1:0,R=Ce.mix;Ce.mix+=(v-Ce.mix)*Math.min(1,c*6),Math.abs(Ce.mix-v)<.002&&(Ce.mix=v);let _=Ce.moved||Ce.mix!==R;Ce.moved=!1;let d=Ce.mix!==v;Be=$e||d,Rt(c)&&(d=Be=!0);let k=Xt.on;if(!k&&Ye.size){for(let y of Ye.keys())y.near=void 0,y.dirty=!0;Ye.clear()}let $=[],J=!1,ae=!1,ce=rn;rn=!1;for(let y of Ve){let Y=y.step(c,g),Q=on(y,c,g),V=Y||Q,ve=lt(y,c,g),ye=un(y,c,g),me=ve||ye;(V||me)&&(d=Be=!0);let Ee=k&&y.button===!0;Ee&&y.visible!==cn.has(y)&&(ce=!0);let Ge=m.delete(y);if(!y.visible)continue;let oe=y.repaint===!0;if(y.around==="changed"){let fe=re.get(y);fe&&J?ae=!0:(y.around=void 0,fe&&(J=Ge=fe.due=!0))}if(V||me||y.dirty||oe||_||Ge){let fe=!(V||me||y.dirty||oe||_),te=y.dirty;y.dirty=!1,y.repaint=!1;let Ae=!(V||me||te||oe);Ee?$.push({v:y,refresh:te,repaint:V||te||oe,kept:fe,lightOnly:Ae}):Cn(y,te,V||te||oe,void 0,fe,Ae)}}if(k&&($.length||ce)){let y=new Map;for(let V of $)y.set(V.v,V.v.lens(V.refresh));let{changed:Y,regrouped:Q}=Ot(y);for(let V of $)Cn(V.v,V.refresh,V.repaint||Q.has(V.v),y.get(V.v),V.kept,V.lightOnly&&!Y.has(V.v)&&!Q.has(V.v));for(let V of Y)V.visible&&!$.some(ve=>ve.v===V)&&Cn(V,!1,Q.has(V),y.get(V))}if(j&&(d=!0),j=!1,d)for(let y of ne)y.busy=!0;if(ne.length=0,$e=d,d)Oe();else{yn||(fn=0);let y=!1;for(let[Y,Q]of re)Q.busy&&(Q.busy=!1,Q.due=!0,Q.at=0,Y.repaint=!0,y=!0);y&&Oe()}(m.size||ae)&&Oe()},Oe=()=>{!yn&&!Bt&&(yn=requestAnimationFrame(lo))},An=()=>{for(let o of Ve)o.dirty=!0;Oe()},Je=120,ct={at:0,timer:0,boxes:new Set,beside:new Set},qt=()=>{let o=Je-(performance.now()-ct.at);if(o>1){ct.timer=window.setTimeout(qt,o);return}ct.timer=0,ct.boxes.clear();let c=!1;for(let g of ct.beside)Ve.has(g)&&(g.around="changed",c=!0);ct.beside.clear(),c&&Oe()};window.addEventListener("scroll",o=>{let c=o.target instanceof Element?o.target:null;if(!(!c||!re.size)){if(!ct.boxes.has(c)){ct.boxes.add(c);let g;for(let[v,R]of re){if(!v.visible||!R.w||ct.beside.has(v)||c.contains(v.canvas))continue;g??(g=c.getBoundingClientRect());let _=v.canvas.getBoundingClientRect();g.right>_.left-R.reach&&g.left<_.right+R.reach&&g.bottom>_.top-R.reach&&g.top<_.bottom+R.reach&&(ct.beside.add(v),v.around="moving")}}ct.at=o.timeStamp,ct.timer||(ct.timer=window.setTimeout(qt,Je))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Ce.x=o.clientX,Ce.y=o.clientY,Ce.active=!0,Ce.moved=!0,Oe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ce.active=!1,Ce.moved=!0,Oe()}),window.addEventListener("pointerdown",o=>{if(!De.on||o.button!==0||en.matches||!(o.target instanceof Node)||Mo.has(o))return;let c=null,g=null;for(let _ of Ve){let d=K(_);if(!(_.pull!==!0||!d||!d.contains(o.target)||d.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(at.get(_)?.by)return;(!g||g.contains(d))&&(c=_,g=d)}}if(!c||!g)return;let v=Ut(c);if(!v.moved){let _=getComputedStyle(g).translate;v.own=!_||_==="none"?null:_.split(" ")}let R=qe(g,v);v.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:R.x,cy:R.y,lastX:R.x,lastY:R.y,size:Math.max(g.offsetWidth,g.offsetHeight)},v.driftX=v.driftY=0,c.held=!0,Oe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let c of at.values())c.by?.id===o.pointerId&&(c.by.nowX=o.clientX,c.by.nowY=o.clientY,Oe())},{passive:!0,capture:!0});let vt=o=>{for(let[c,g]of at)g.by?.id===o.pointerId&&(Dt(c,g),Oe())};window.addEventListener("pointerup",vt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",vt,{passive:!0,capture:!0});let uo=()=>{Ce.moved=!0,Oe()};window.addEventListener("pointermove",o=>{!Te.on||o.pointerId!==L.id||(L.x=o.clientX,L.y=o.clientY,L.over=o.target,uo())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Te.on||o.button!==0||Mo.has(o)||(L.x=o.clientX,L.y=o.clientY,L.over=o.target,L.id=o.pointerId,uo())},{passive:!0,capture:!0});let Yn=o=>{if(o.pointerId===L.id){L.id=-1;for(let c of q.values())c.press=!1;uo()}};window.addEventListener("pointerup",Yn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Yn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Mo.has(o)||!(o.target instanceof Node))return;let c=o.target instanceof Element?o.target.closest(we):null,g=c&&!c.matches('[data-disabled], [aria-disabled="true"]')?c:null,v=null,R=null;for(let d of Ve){let k=K(d);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(d.button===!0?!(d.pressArea??k).contains(o.target):!g||d.choices===!1||!d.visible||!k.contains(g))||(!R||R.contains(k))&&(v=d,R=k)}let _=v&&Pt(v,o.clientX,o.clientY,v.button===!0?void 0:g??void 0);_&&(_.by=o.pointerId)},{passive:!0,capture:!0});let co=o=>{for(let c of tt.values())c.by===o.pointerId&&(c.by=-1,Oe())};window.addEventListener("pointerup",co,{passive:!0,capture:!0}),window.addEventListener("pointercancel",co,{passive:!0,capture:!0});let jn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let c=o.type==="keydown";if(c&&o.repeat)return;if(!c){for(let k of tt.values())k.key=!1;return Oe()}let g=document.activeElement;if(!g)return;let v=g.closest(we),R=v&&!v.matches('[data-disabled], [aria-disabled="true"]')?v:null,_=null,d=null;for(let k of Ve){let $=K(k);if(!(!$||$.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!g.contains(k.canvas))continue;let J=Pt(k);J&&(J.key=!0)}else R&&k.choices!==!1&&k.visible&&$.contains(R)&&(!d||d.contains($))&&(_=k,d=$)}if(_&&R){let k=R.getBoundingClientRect(),$=Pt(_,k.left+k.width/2,k.top+k.height/2,R);$&&($.key=!0)}Oe()};window.addEventListener("keydown",jn,!0),window.addEventListener("keyup",jn,!0),window.addEventListener("focusout",()=>{for(let o of tt.values())o.key=!1;Oe()},!0);let _n=o=>{if(o.key!==" "&&o.key!=="Enter")return;let c=o.type==="keydown";if(c&&(!Te.on||o.repeat))return;let g=document.activeElement;for(let[v,R]of q){let _=c&&!R.free&&!!g&&g.contains(v.canvas);_&&!R.key&&!R.press&&(R.x=R.bodyX,R.y=0),R.key=_}Oe()};return window.addEventListener("keydown",_n,!0),window.addEventListener("keyup",_n,!0),window.addEventListener("focusout",()=>{for(let o of q.values())o.key=!1;Oe()},!0),new MutationObserver(An).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(An).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",An),window.addEventListener("resize",An,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Bt=!0;for(let o of Ve)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,c]of at){let g=K(o);o.held=!1,g&&c.moved&&(g.style.translate=""),g&&c.scaled&&(g.style.scale="")}at.clear(),qn(),Go=void 0}),{add:o=>{Ve.add(o),rn=!0,Oe()},remove:o=>{Ve.delete(o),q.delete(o),tt.delete(o),o.button===!0&&(rn=!0,Oe()),Ye.delete(o),cn.delete(o),o.near=void 0;let c=at.get(o);if(c){at.delete(o),o.held=!1;let R=K(o);R&&c.moved&&(R.style.translate=""),R&&c.scaled&&(R.style.scale="")}let g=re.get(o);g&&(re.delete(o),m.delete(o),clearTimeout(g.timer),e.deleteTexture(g.pic.tex),e.deleteTexture(g.was.tex),e.deleteTexture(g.next.tex));let v=X.get(o);v&&(X.delete(o),e.deleteTexture(v.back.tex),e.deleteTexture(v.front.tex))},wake:Oe,light:(o,c)=>{o.button===!0||c?.press?Pt(o,void 0,void 0,void 0,c?.on,c?.press===!0&&o.button!==!0,c?.brief):Pt(o,void 0,void 0,c?.on??K(o)??void 0,void 0,!1,c?.brief)},lit:o=>(tt.get(o)?.glow.x??0)>.004||(q.get(o)?.glow.x??0)>.004,drive:o=>(wn.add(o),Bt?qn():Oe(),()=>{wn.delete(o)}),resolveColor:nn}}var Go;function zn(){return typeof window>"u"?null:(Go===void 0&&(Go=Xs()),Go)}var $s=Symbol.for("pv"),Vs=0;function vn(t,e,n,s,r,a){e||(e={});var l,i,f=e;if("ref"in f&&typeof t!="function")for(i in f={},e)i=="ref"?l=e[i]:f[i]=e[i];var p={type:t,props:f,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:$s,__v:--Vs,__i:-1,__u:0};return(r||a)&&(p.__source=r,p.__self=a),xe.vnode&&xe.vnode(p),p}var Ta=1.08,qs=1.04,Ra=.08,Ys=6,js=.25,ka=new WeakMap;var Ca=.16,La=.15,Io={x:24,y:20},So={amount:.5,in:30,out:5,even:4,back:12},Ho={after:120,apart:50},Ba=0,Aa=0;function Ks(t,e){let n=()=>{let s=Math.max(Ba,Aa+Ho.after)-performance.now();if(s>0)return t(window.setTimeout(n,s));Ba=performance.now()+Ho.apart,t(0),e()};t(window.setTimeout(n,Ho.after))}var pr=24,gr=128,br=`
${Sa}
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
`;function Js(){return vn("style",{href:"liquid-glass",precedence:"default",children:br})}function Pa({material:t="clear",droplet:e="none",tint:n=.6,blur:s=0,backdrop:r,live:a=!1,slack:l=0,except:i,trigger:f,disabled:p=!1,swell:u=!0,pulse:b,pulseHold:w,pull:h=!0,restHeight:E,optics:z}){let G=Ct(null),A=Ct(e);A.current=e;let C=Math.max(0,typeof l=="number"?l:l.x??0),M=Math.max(0,typeof l=="number"?l:l.y??0),T=typeof l=="object"&&!!l.fixedWidth,Z=Ct({tint:n,blur:s,optics:z,restHeight:E});Z.current={tint:n,blur:s,optics:z,restHeight:E};let X=Ct(null);gn(()=>X.current?.(),[e,n,s,z,E]);let le=Ct(null),ne=Ct(w);ne.current=w;let re=Ct(null),ie=Ct(e);gn(()=>{let x=ie.current;ie.current=e,x!==e&&x!=="none"&&e!=="none"&&re.current?.()},[e]);let m=Ct(b);return gn(()=>{Object.is(m.current,b)||(m.current=b,le.current?.())},[b]),gn(()=>{let x=G.current,S=x?.parentElement,I=x?.getContext("2d"),N=p?null:zn();if(!x||!S||!I||!N)return;let U=t==="clear",D=0,H=0,P=!1,W=null,ge=null,_e=[1,1,1],Pe=[[1,1,1],[1,1,1]],Be=null,$e=1,Qe=null,pe=!1,he=1,ke=!1,et=!1,yt=!1,ue=!1,Ht=!1,O={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Vt={x:0,v:0},He={x:0,v:0},rt={x:0,v:0},Lt={x:1,v:0},F={x:0,v:0},Le=[],xn=[],sn=(be,_t,ut,ze)=>{let mt=`${_t.toFixed(1)}|${ut.toFixed(3)}|${ze.toFixed(3)}`;if(xn[be]===mt)return;xn[be]=mt;let Mt=Le[be].el.style;Mt.setProperty("--glass-drop-x",`${_t.toFixed(1)}px`),Mt.setProperty("--glass-drop-size",ut.toFixed(3)),Mt.setProperty("--glass-drop-out",ze.toFixed(3))},Ve=0,en=0,Bt=0,tn=0,Et=[],ln=0,At=0,nn=0,Ce=!1,L=()=>{Ce=!1,ue?(He.v+=Io.x,rt.v+=Io.y):nn=Ca},q=0,j=0,K="",de="",Ue="",Se=be=>{K!==be&&(K=be,be?S.style.setProperty("--glass-bend",be):S.style.removeProperty("--glass-bend"))},lt=()=>1+2*Ys/Math.max(D,1),we={canvas:x,ctx:I,dirty:!0,visible:!1,button:u,pull:h&&u,grow:1,step:(be,_t)=>{if(_t){Vt.x=He.x=rt.x=Vt.v=He.v=rt.v=0,F.x=P&&A.current==="apart"?1:0,F.v=0;for(let Ne of Et)Ne.x=F.x,Ne.v=0;return ln=F.x?0:1,j=ue?1:0,At=nn=q=0,Ce=!1,Se(""),Lt.x=1,we.grow=1,he!==1&&(we.dirty=!0),he=1,!1}let ut=At>0;At=Math.max(0,At-be);let ze=nn>0;nn=Math.max(0,nn-be);let mt=ue||ut||ze?1:0,Mt=yt||u&&we.held===!0||ut,Ye=Mt?Math.min(Ta,lt()):mt?Math.min(qs,lt()):1,cn=Ze(Vt,Mt?1:0,wt.press,be),rn=Ze(He,mt,wt.hoverX,be),Wn=Ze(rt,mt,wt.hoverY,be),Xn=Ze(Lt,Ye,wt.press,be),bt=A.current==="apart"&&we.visible&&!yt,Ot=Le.length>0,dn=P?Ze(F,bt?1:0,Ot?bt?wt.budBody:wt.budIn:bt?wt.dropletOut:wt.dropletIn,be):!1;tn=Ot&&bt?tn+be:0;for(let Ne=0;Ne<Le.length;Ne++){let Tt=bt&&tn>=Qt.wait+(Ne?Qt.lead+(Ne-1)*Qt.stagger:0);(Ze(Et[Ne]??(Et[Ne]={x:0,v:0}),Tt?1:0,Tt?wt.budOut:wt.budIn,be)||bt&&!Tt)&&(dn=!0)}ln=ee(ln+(bt?-1:1)*be*12),Ce&&(bt||F.x<La)&&L(),q=ee(q+((ut?1:0)-q)*Math.min(1,be*(ut?So.in:So.out))),!ut&&q<.004&&(q=0),j=ee(j+(mt-j)*Math.min(1,be*(mt>j?So.even:So.back)));let $n=q*So.amount*2*Ra;Se(q?`${(1+$n*(He.x-j)*H/Math.max(D,1)).toFixed(4)} ${(1+$n*(rt.x-j)).toFixed(4)}`:""),we.grow=Lt.x;let Vn=1-he>.004;return he=Vn?he+(1-he)*Math.min(1,be*14):1,cn||rn||Wn||Xn||dn||ut||ze||Ce||q>0||Vn||U&&a&&we.visible},lens:be=>{if(be){D=S.offsetWidth,H=S.offsetHeight;let y=getComputedStyle(S),Y=oe=>oe.endsWith("%")?Math.min(D,H)*parseFloat(oe)/100:parseFloat(oe)||0,Q=Y(y.borderTopLeftRadius);W=Q>=Math.min(D,H)/2-.5?null:Q;let V=[Q,Y(y.borderTopRightRadius),Y(y.borderBottomRightRadius),Y(y.borderBottomLeftRadius)];ge=W!==null&&V.some(oe=>Math.abs(oe-Q)>.01)?V:null;let ve=P,ye=A.current==="none"?[]:[...S.children].filter(oe=>oe.hasAttribute("data-glass-drop"));P=ye.length>0;let me=ye.length===1?ye[0].dataset.glassDrop:"",Ee=me==="above"||me==="beside";Le=ye.length>1||Ee?ye.map(oe=>({x:oe.offsetLeft+S.clientLeft+oe.offsetWidth/2-D/2,y:oe.offsetTop+S.clientTop+oe.offsetHeight/2-H/2,r:oe.offsetWidth/2,el:oe})).sort((oe,fe)=>oe.x-fe.x).slice(0,4):[],xn.length=0,Ve=Le.length>1?Math.max(0,D/2-(Le[0].x-Le[0].r-Math.max(0,Le[1].x-Le[1].r-Le[0].x-Le[0].r))):0,en=me==="above"?Math.max(0,-H/2-(Le[0].y-Le[0].r)):0,Bt=me!=="beside"?0:Le[0].x<0?-Math.max(0,-D/2-(Le[0].x-Le[0].r)):Math.max(0,Le[0].x+Le[0].r-D/2),P!==ve&&N.wake();let Ge=N.resolveColor(to(S.parentElement));if(_e=[Ge[0],Ge[1],Ge[2]],U){let oe=Z.current.optics,fe=.2126*_e[0]+.7152*_e[1]+.0722*_e[2],te=oe?.tintColor||getComputedStyle(S).getPropertyValue("--glass-tint").trim()||(fe>.5?"":oe?.dark?.tintColor??""),Ae=te?N.resolveColor(te):null,dt=Ae?[Ae[0],Ae[1],Ae[2]]:fe>.5?[1,1,1]:[0,0,0],ft=.2126*dt[0]+.7152*dt[1]+.0722*dt[2]>.5?"light":"dark";S.dataset.glassTone!==ft&&(S.dataset.glassTone=ft),pe=ft==="dark",Pe=[dt,dt];let ht=pe?{...oe,...oe?.dark}:oe,se=ht?.borderColor&&(ht.borderAlpha??0)>0?N.resolveColor(ht.borderColor):null;Be=se?[[se[0],se[1],se[2]],[se[0],se[1],se[2]]]:null,$e=se?ee((ht?.borderAlpha??0)*se[3]):1;let je=(ht?.outlineAlpha??0)>0?N.resolveColor(ht?.outlineColor||"#000000"):null;Qe=je?{color:[je[0],je[1],je[2]],alpha:ee((ht?.outlineAlpha??0)*je[3])}:null,he=1,et=!0}else{let oe="glassReady"in S.dataset,fe=S.style.transition;S.style.transition="none",oe&&delete S.dataset.glassReady;let te=getComputedStyle(S),Ae=N.resolveColor(te.backgroundColor),dt=te.borderTopStyle==="solid"&&parseFloat(te.borderTopWidth)||0,ft=N.resolveColor(te.borderTopColor),ht=te.backgroundImage!=="none"||te.borderTopStyle!=="solid"&&te.borderTopStyle!=="none";oe&&(S.dataset.glassReady="",getComputedStyle(S).backgroundColor),S.style.transition=fe;let se=Un(_e,[Ae[0],Ae[1],Ae[2]],Ae[3]),je=dt>0&&ft[3]>.02?Un(se,[ft[0],ft[1],ft[2]],ft[3]):null;ke=ht||Ae[3]<.02&&!je;let Yt=et?Un(Pe[0],Pe[1],he):se,We=et&&Be?Un(Be[0],Be[1],he):je??se,zt=et&&(Yt.some((jt,Wt)=>Math.abs(jt-se[Wt])>.004)||!!Be!=!!je);Pe=[Yt,se],Be=je?[We,je]:null,he=zt?0:1,et=!0,zt&&N.wake()}}if(D<2||H<2)return null;if(ke)return Ht&&(Ht=!1,delete S.dataset.glassReady),null;let _t=ee(Vt.x,-.12,1.15),ut=Math.max(.5,Lt.x),ze=Re(1,Math.min(Ta,lt()),_t)/ut,mt=H*Ra/ut,Mt=Le.length>0,Ye=P?ee(F.x,0,Mt?1.2:1.06):0,cn=Mt?Ve*Ye:H*(1+js)*Ye,rn=en*(1-Ye),Wn=Math.abs(Bt)*(1-Ye),Xn=Math.sign(Bt),bt=Math.max(1,Z.current.restHeight??H),Ot=H/2*ze+mt*rt.x,dn=(D/2-H/2)*ze+mt*Re(He.x-rt.x,He.x*.5,Zt(0,.15,Ye)),$n=Mt?Math.ceil((Le[Le.length-1].x-(D/2-Ve))*Qt.overshoot)+2:0,Vn=Math.max(D/2*ze+mt*He.x,!Mt&&Ye>.001?dn+Ot:0),Ne=we.pulled?.sx??1,Tt=we.pulled?.sy??1,Cn=Ne===1&&Tt===1?0:Math.max(D,H)<=De.smallUntil?De.smallStretchMax:De.stretchMax,wn=u?Math.ceil(mr(H)/4)+3:0,Rt=Z.current.optics,Ln=(Rt?.shadow??1)>0,Bn=(u?34:34*.6)*Math.max(.05,Rt?.shadowSoftness??1)*1.5,To=((u?22:22*.5)*Math.max(0,Rt?.shadowOffset??1)*1.6+Bn)/no,qn=Ln&&(Rt?.shadowSoftness??1)>1?Math.ceil(bt*Bn/no)+8:0,yn=Rt?.bendMode!=="bezel"?0:Rt.bendDepth===void 0?Math.min(.3*Math.min(D,H),36):ee(Rt.bendDepth)*Math.min(D,H)/2,fn=yn>0?{depth:yn,bend:(Rt?.refraction??2)*.5*yn,zoom:Rt?.zoom,split:.2*Math.max(0,Rt?.dispersion??.6),shine:Rt?.rimShine}:void 0,lo=fn&&fn.bend<0?Math.ceil(-fn.bend)+2:0,Oe=y=>Math.max(8,Math.ceil(Vn*(1+y)-D/2+2),wn,$n,qn,lo,Bt?Math.ceil(Math.abs(Bt))+10:0),An=y=>Math.max(10,Math.ceil(Ot*(1+y)-H/2+2),wn,Math.ceil(qn/3),lo,en?Math.ceil(en)+10:0),Je=Oe(Cn),ct=An(Cn),qt=Math.max(Ln?Math.round(bt*Math.max(.8,To+.08)+4)+(qn?8:0):ct,lo),vt=ct+(C>0||M>0?(pr-(Math.ceil(H)+ct+qt)%pr)%pr:0),uo=Cn?{x:Je-Oe(0),top:ct-An(0)}:void 0,Yn=C>0&&!T?(gr-(Math.ceil(D)+2*Je)%gr)%gr:0,co=`${Je+D/2}px ${vt+H/2}px`,jn=Ne===1&&Tt===1?"":`${(1/Ne).toFixed(6)} ${(1/Tt).toFixed(6)}`;(jn!==de||jn&&co!==Ue)&&(x.style.transformOrigin=Ue=co,x.style.scale=de=jn);let _n=S.getBoundingClientRect(),o=ee(Vt.x),c=bt/no,g=Re(no*.42,62,o),v=W===null?999:W*(Ot/(H/2)),R=ge?ge.map(y=>y*(Ot/(H/2))):void 0,{tint:_,blur:d,optics:k}=Z.current,$=Math.max(ee(k?.light??1,0,3),1e-4),J=H*.34*Tt*Zt(0,.15,Ye)*(1-Zt(.8,1,Ye)),ae=Math.hypot(Ot*Tt,cn*ze*Ne/2)-Ot*Tt,ce=Mt?Le.flatMap((y,Y)=>{let Q=Math.min(Et[Y]?.x??0,1+Qt.overshoot),V=Re(Qt.seed,1,Zt(0,Math.min(1,Qt.grown+Y*Qt.grownStep),Q)),ve=Re(Re(Le[0].x,y.x,ee(Qt.from)),y.x,Q);if(sn(Y,ve-y.x,V,ee(Q)),Q<=.001)return[];let ye=bt*Qt.softness*Zt(0,.15,Q)*(1-Zt(.8,1,Q));return[{x:ve,y:y.y+rn/2,r:y.r*V,k:ye*(1-.6*ln)}]}):void 0;return{left:-Je-S.clientLeft,top:-vt-S.clientTop,width:D+2*Je+Yn,height:H+vt+qt,room:uo,unit:c,cx:Je+D/2,cy:vt+H/2-rn/2,hx:((D/2-cn/2)*ze+mt*He.x)*Ne+Wn/2,hy:Ot*Tt+rn/2,radius:v,corners:R,bodyX:-cn/2*ze*Ne+Xn*Wn/2,droplets:ce,droplet:!Mt&&Ye>.001?{x:dn*Ne,r:Ot*Tt,k:Re(J,Math.min(J,4*ae),ln)}:void 0,bevel:(W===null?g:Math.min(g,v/c*1.2))*Math.max(.05,k?.bevel??1),band:W===null||P?void 0:g*.35*Math.max(.05,k?.bendDepth??1),shadow:.12*Re(.55,1,o)*Math.max(0,k?.shadow??1)/$,shadowSoftness:34*Re(.6,1,o)*Math.max(.05,k?.shadowSoftness??1),shadowOffset:22*Re(.5,1,o)*Math.max(0,k?.shadowOffset??1),shadowFlush:k?.shadowFlush,strength:$,tune:k&&{rim:k.rim,rimWidth:k.rimWidth,fresnel:k.fresnel,inner:k.inner,reflection:k.reflection,caustic:k.caustic,mirror:k.mirror,bendCurve:k.bendCurve,bendDepth:k.bendDepth,saturation:k.saturation,frostEdge:k.frostEdge},color:Un(Pe[0],Pe[1],he),border:Be?Un(Be[0],Be[1],he):void 0,borderAlpha:U?$e:void 0,borderWidth:U?k?.borderWidth:void 0,outline:U&&Qe?{...Qe,width:Math.max(0,k?.outlineWidth??1)}:void 0,surface:_e,edgeClear:.2,cursorLight:k?.cursorLight??!0,pointerLight:!0,reflection:U?{height:bt,live:a,paint:(y,Y)=>{let Q=S.getBoundingClientRect(),V={left:Q.left+(Q.width-D)/2-Je,top:Q.top+(Q.height-H)/2-vt,width:D+2*Je+Yn,height:H+vt+qt};No(y,(r?S.closest(r):null)??document.body,V,Y,{skip:ve=>ve===S||ve.hasAttribute("data-glass-skip")||!!i&&ve.matches(i),onStale:Fe})}}:void 0,refraction:U?{paint:y=>{y.translate(Je,vt);let Y=Ea(_e),Q=Y!==O.fill;O.fill=Y,y.fillStyle=Y,y.fillRect(-Je,-vt,D+2*Je+Yn,H+vt+qt);let V=(r?S.closest(r):null)??document.body,ve=S.getBoundingClientRect(),ye=ve.left+(ve.width-D)/2,me=ve.top+(ve.height-H)/2,Ee=y.canvas,Ge=`${Ee.width}:${Ee.height}:${Math.round(ye*2)}:${Math.round(me*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,oe=performance.now();O.ctx||(O.ctx=O.canvas.getContext("2d"));let fe={left:ye-Je,top:me-vt,right:ye+D+Je,bottom:me+H+qt},te=ye-O.lx+scrollX-O.sx,Ae=me-O.ly+scrollY-O.sy,dt=O.pinned.filter(st=>{let Ie=st.getBoundingClientRect();return Ie.width>0&&Ie.height>0&&Ie.right>fe.left&&Ie.left<fe.right&&Ie.bottom>fe.top&&Ie.top<fe.bottom}),ft=scrollX===O.sx&&scrollY===O.sy?dt.every(st=>O.painted.includes(st)):O.rigid&&!dt.length&&!O.pins.some(st=>st.right>te-Je&&st.left<te+D+Je&&st.bottom>Ae-vt&&st.top<Ae+H+qt),ht=!a&&ft&&O.size===`${Ee.width}:${Ee.height}`&&Math.abs(te)<.05&&Math.abs(Ae)<.05,se=y.getTransform(),je=Ge!==O.key,Yt=!a&&O.ex+O.ey>0&&ft&&se.a===O.a&&se.d===O.d&&te-Je>O.box.left-.05&&Ae-vt>O.box.top-.05&&te+D+Je<O.box.right+.05&&Ae+H+qt<O.box.bottom+.05,We=O.scrolled;O.scrolled=!1,O.near!==we.near&&(O.near=we.near,O.stale=!0);let zt=oe-O.at>(a?12:"glassRapido"in S.dataset?30:120),jt=ht&&We,Wt=!!O.ctx&&(O.stale||(Yt?Q:je&&!ht||zt&&!jt));if(clearTimeout(O.timer),O.timer=0,O.ctx&&Wt){O.stale=!1,O.key=Ge,O.at=oe,O.size=`${Ee.width}:${Ee.height}`,O.lx=ye,O.ly=me,O.sx=scrollX,O.sy=scrollY;let st=a?0:C,Ie=a?0:M,Fn=Math.round(st*se.a),Kn=Math.round(Ie*se.d);O.ex=Fn,O.ey=Kn,O.a=se.a,O.d=se.d,O.e=se.e,O.f=se.f,O.box={left:-Je-st,top:-vt-Ie,right:D+Je+st,bottom:H+qt+Ie};let ho={left:fe.left-st,top:fe.top-Ie,right:fe.right+st,bottom:fe.bottom+Ie};(O.canvas.width!==Ee.width+2*Fn||O.canvas.height!==Ee.height+2*Kn)&&(O.canvas.width=Ee.width+2*Fn,O.canvas.height=Ee.height+2*Kn);let Mn=O.ctx;Mn.setTransform(1,0,0,1,0,0),Mn.clearRect(0,0,O.canvas.width,O.canvas.height),Mn.setTransform(se.a,se.b,se.c,se.d,se.e+Fn,se.f+Kn);let Sn={pinned:[],touched:!1,loose:!1};yo(Mn,V,{origin:{left:ye,top:me},region:ho,pinnedIn:fe,skip:mn=>mn===S||mn.hasAttribute("data-glass-skip")||!!we.near?.includes(mn)||!!i&&mn.matches(i),onStale:()=>{O.stale=!0,we.dirty=!0,N.wake()},found:Sn}),O.pinned=Sn.pinned,O.rigid=!Sn.loose,O.painted=[],O.pins=[];for(let mn of Sn.touched?Sn.pinned:[]){let it=mn.getBoundingClientRect();it.width>0&&it.height>0&&it.right>fe.left&&it.left<fe.right&&it.bottom>fe.top&&it.top<fe.bottom&&(O.painted.push(mn),O.pins.push({left:it.left-ye,top:it.top-me,right:it.right-ye,bottom:it.bottom-me}))}}y.save(),y.setTransform(1,0,0,1,0,0);let Pn=Yt&&!Wt,hn=Pn?-Math.round(O.ex+O.a*te+O.e-se.e):-O.ex,fo=Pn?-Math.round(O.ey+O.d*Ae+O.f-se.f):-O.ey;y.drawImage(O.canvas,hn,fo),y.restore(),(Pn?!ht||!We&&oe-O.at>Ho.after:jt&&zt&&!Wt)&&Ks(st=>O.timer=st,()=>{O.stale=!0,we.repaint=!0,N.wake()});let nt=`${Ee.width}:${Ee.height}:${hn}:${fo}`,Nt=nt!==O.read;return O.read=nt,Pn&&Nt&&(Aa=oe),Wt||Q||Nt},refract:Re(44,37,o)*Math.max(0,k?.refraction??1),magnify:Math.max(0,k?.magnify??0),dispersion:Math.max(0,k?.dispersion??.12),blurCenter:Math.max(0,k?.clearBlur??.35),blurEdge:Math.max(0,k?.clearBlurEdge??2.2),frost:ee(pe?k?.dark?.tint??_:_),blur:d,blurMix:k?.frostMix,radial:k?.bendMode==="radial"?.065*Math.max(0,k?.refraction??1):void 0,bezel:fn}:void 0,screenX:_n.left+_n.width/2,screenY:_n.top+_n.height/2,scale:_n.width/Math.max(D*Ne,.001)}},drawn:()=>{Ht||(Ht=!0,S.dataset.glassReady="")},lost:()=>{delete S.dataset.glassReady,we.grow=1}},tt=()=>S.matches(":disabled, [aria-disabled='true']"),Fe=()=>{we.dirty=!0,N.wake()};X.current=Fe,re.current=()=>{!u||S.matches(":disabled")||(P&&A.current==="merged"&&F.x>=La?Ce=!0:L(),Fe())},le.current=()=>{!u||S.matches(":disabled")||(ue&&(He.v+=Io.x,rt.v+=Io.y),At=Math.max(0,ne.current??Ca),N.light(we),Fe())},ka.set(S,()=>{N.light(we),Fe()});let Pt=()=>ka.delete(S),un=()=>{!u||tt()||(yt=!0,N.wake())},Ft=()=>{yt=!1,N.wake()},at=be=>{!u||be.pointerType!=="mouse"||tt()||(ue=!0,Fe())},Ut=()=>{yt=!1,ue=!1,Fe()},qe=(f?S.closest(f):null)??S;qe!==S&&(we.pressArea=qe),qe.addEventListener("pointerdown",un),qe.addEventListener("pointerup",Ft),qe.addEventListener("pointercancel",Ft),qe.addEventListener("pointerenter",at),qe.addEventListener("pointerleave",Ut);let Dt=new IntersectionObserver(([be])=>{we.visible=be.isIntersecting,Fe()});Dt.observe(S);let on=new ResizeObserver(Fe);on.observe(S),S.addEventListener("glass-measure",Fe);let io=new MutationObserver(Fe);io.observe(S,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Eo=be=>{let _t=be.target instanceof Element?be.target:null;if(!_t)O.scrolled=!0;else if(_t.contains(S))O.stale=!0;else{let ut=_t.getBoundingClientRect(),ze=x.getBoundingClientRect();if(!(ut.right>ze.left&&ut.left<ze.right&&ut.bottom>ze.top&&ut.top<ze.bottom))return}we.repaint=!0,N.wake()};return N.add(we),()=>{N.remove(we),clearTimeout(O.timer),I.clearRect(0,0,x.width,x.height),Dt.disconnect(),on.disconnect(),S.removeEventListener("glass-measure",Fe),io.disconnect(),qe.removeEventListener("pointerdown",un),qe.removeEventListener("pointerup",Ft),qe.removeEventListener("pointercancel",Ft),qe.removeEventListener("pointerenter",at),qe.removeEventListener("pointerleave",Ut),delete S.dataset.glassReady,delete S.dataset.glassTone,S.style.removeProperty("--glass-bend");for(let be of Le)for(let _t of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])be.el.style.removeProperty(_t);x.style.scale="",X.current=null,le.current=null,re.current=null,Pt()}},[t,r,a,C,M,T,i,f,p,u,h]),vn(Gt,{children:[vn(Js,{}),vn("canvas",{ref:G,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var vr=80,Uo=vr*1.35/120,Zs=.12,Qs=.35,ei=100,ti=80;function Fa(t,e,n){let s=getComputedStyle(t).borderTopLeftRadius;return s.endsWith("%")?Math.min(e,n)*parseFloat(s)/100:parseFloat(s)||0}var Da=new WeakMap;function Oa(t,e,n,s,r,a,l,i){let f=Da.get(e);f||Da.set(e,f=new Map);let p=f.get(n);if(!p){let u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(a)),u.setAttribute("height",String(l)),u.style.color=n,p=new Image,p.onload=i,p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,f.set(n,p)}p.complete&&p.naturalWidth&&t.drawImage(p,s,r,a,l)}var Na=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ni(t,e,n,s,r,a){let l=n.getBoundingClientRect(),i;try{i=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let f=p=>{if(p instanceof HTMLCanvasElement||p.hasAttribute("data-glass-highlight"))return;let u=getComputedStyle(p);if(u.display==="none"||u.visibility==="hidden")return;let b=p.getBoundingClientRect(),w=b.left-l.left,h=b.top-l.top;if(p instanceof SVGSVGElement){if(b.width<1||b.height<1)return;Oa(t,p,r(u.color),w,h,b.width,b.height,a),Oa(e,p,s,w,h,b.width,b.height,a);return}if(u.display!=="contents"&&b.width>1&&b.height>1){let E=Math.min(parseFloat(u.borderTopLeftRadius)||0,b.width/2,b.height/2);Na(u.backgroundColor)&&(t.beginPath(),t.roundRect(w,h,b.width,b.height,E),t.fillStyle=u.backgroundColor,t.fill());let z=parseFloat(u.borderTopWidth)||0;z>0&&u.borderTopStyle!=="none"&&Na(u.borderTopColor)&&(t.beginPath(),t.roundRect(w+z/2,h+z/2,b.width-z,b.height-z,Math.max(0,E-z/2)),t.lineWidth=z,t.strokeStyle=u.borderTopColor,t.stroke())}for(let E of p.childNodes)if(E instanceof Element)f(E);else if(E.nodeType===Node.TEXT_NODE&&E.textContent?.trim()){let z=document.createRange();z.selectNodeContents(E);let G=z.getBoundingClientRect();if(G.width<1)continue;let A=E.textContent.trim(),C=u.textTransform==="uppercase"?A.toLocaleUpperCase(i):u.textTransform==="lowercase"?A.toLocaleLowerCase(i):A;for(let[M,T]of[[t,r(u.color)],[e,s]]){M.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,M.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing,M.textAlign="left",M.textBaseline="alphabetic";let Z=M.measureText(C);M.fillStyle=T,M.fillText(C,G.left-l.left,G.top-l.top+(G.height-Z.fontBoundingBoxAscent-Z.fontBoundingBoxDescent)/2+Z.fontBoundingBoxAscent)}}};f(n)}function Ga({value:t,orientation:e,disabled:n=!1}){let s=Ct(null),r=Ct(null);return gn(()=>{let a=s.current,l=a?.parentElement,i=a?.getContext("2d"),f=n?null:zn();if(!a||!l||!i||!f)return;let p=window.matchMedia("(prefers-reduced-motion: reduce)"),u=null,b=!1,w=!1,h=!1,E=-1,z=!1,G=null,A=null,C=!1,M=!1,T=0,Z=0,X=0,le=0,ne=null,re=[0,0,0],ie=[1,1,1],m="white",x=[1,1,1],S=L=>{let[q,j,K]=L.map(de=>de<=.04045?de/12.92:((de+.055)/1.055)**2.4);return .2126*q+.7152*j+.0722*K},I=L=>{let q=f.resolveColor(L),j=S([0,1,2].map(de=>Re(x[de],q[de],q[3]))),K=S(x);return(Math.max(j,K)+.05)/(Math.min(j,K)+.05)},N=L=>!l.style.getPropertyValue("--glass-op-clara")&&I(m)>=I(L)?m:L,U={x:0,v:0},D={x:0,v:0},H={x:0,v:0},P={x:0,v:0},W={x:0,v:0},ge={x:0,v:0},_e={x:1,v:0},Pe=L=>{U.x=L.x,D.x=L.y,H.x=L.w,P.x=L.h,W.x=L.r??Math.min(L.w,L.h)/2,U.v=D.v=H.v=P.v=W.v=0},Be=()=>[...l.querySelectorAll("[data-glass-op]")].map(L=>{let q=l.getBoundingClientRect(),j=L.getBoundingClientRect();return{el:L,x:j.left-q.left+j.width/2,y:j.top-q.top+j.height/2,w:j.width,h:j.height}}),$e=L=>L.length>=2&&Math.min(...L.map(q=>q.x+q.w/2))>Math.max(...L.map(q=>q.x-q.w/2))&&Math.max(...L.map(q=>q.y))-Math.min(...L.map(q=>q.y))>.5,Qe=()=>{if(e==="vertical"||e==="horizontal")w=e==="vertical";else{let L=l.getAttribute("aria-orientation")??l.getAttribute("data-orientation");w=L==="vertical"||L==="horizontal"?L==="vertical":$e(Be())}l.style.touchAction=w?"pan-x":"pan-y"},pe=(L,q,j,K,de)=>{if(w){let Se=j.map(lt=>lt.y);return{x:K.x,y:ee(q,Math.min(...Se),Math.max(...Se)),w:K.w,h:K.h,r:de}}let Ue=j.map(Se=>Se.x);return{x:ee(L,Math.min(...Ue),Math.max(...Ue)),y:K.y,w:K.w,h:K.h,r:de}},he=(L,q,j=Be())=>{let K=w&&$e(j),de=null,Ue=1/0;for(let Se of j){let lt=w?Math.abs(Se.y-q)+(K?0:Math.max(0,Math.abs(Se.x-L)-Se.w/2)*4):Math.abs(Se.x-L)+Math.abs(Se.y-q)*4;lt<Ue&&(Ue=lt,de=Se)}return de},ke=()=>{b=!1,ge.x=ge.v=0,C=M=!1,_e.x=1,_e.v=0,ne?.cancel(),ne=null,u&&Pe(u),delete l.dataset.glassMoving,delete l.dataset.glassTraveling,ue.dirty=!0,setTimeout(()=>{let L=l.querySelector("[data-glass-highlight]")?.parentElement;!b&&L&&(m=getComputedStyle(L).color)},400)},et=!1,yt=()=>{b||!u||(Pe(u),b=!0)},ue={canvas:a,ctx:i,dirty:!1,visible:!1,step:(L,q)=>{if(!b||!u)return!1;if(q)return ke(),!1;let j=u,K=G!==null||A!==null;if(K){let Ut=Be(),qe=G??U.x,Dt=A??D.x,on=he(qe,Dt,Ut);on&&Ut.length&&(j=pe(qe,Dt,Ut,on,u.r))}else C&&(j={x:U.x,y:D.x,w:H.x,h:P.x,r:u.r});let de=K?wt.drag:wt.slide,Ue=Ze(U,j.x,de,L),Se=Ze(D,j.y,de,L),lt=Ze(H,j.w,de,L),we=Ze(P,j.h,de,L),tt=j.r!==null&&Ze(W,j.r,de,L),Fe=!K&&Math.hypot(U.x-j.x,D.x-j.y)>(w?u.h:u.w)*.06;et&&!Fe&&!h&&!C&&!M&&f.light(ue,{brief:!0}),et=Fe;let Pt=h||Fe||C;!Pt||M?delete l.dataset.glassTraveling:"glassMoving"in l.dataset&&(l.dataset.glassTraveling="");let un=Ze(ge,Pt?1:0,wt.press,L),Ft=Ze(_e,M?0:1,wt.press,L);if(M&&_e.x<.02)return ke(),!1;let at=Ue||Se||lt||we||un||tt||Ft;return!at&&!h&&!C&&!f.lit(ue)&&ke(),at},lens:()=>{if(!b||!u)return null;let L=ee(_e.x,0,1.15);if(L<.02)return null;let q=ee(ge.x,-.12,1.15),j=ee(ge.x),K=1-j,de=16,Ue=Math.max(u.h,P.x),Se=Math.round(Ue*.3+6),lt=Math.round(Ue*1.1+8),we=l.getBoundingClientRect(),tt=P.x/vr*L,Fe=1+Qs*q,Pt=H.x/2*(1+Zs*q)*L,un=P.x/2*Fe*L,Ft=Re(vr*.42,62*Uo,j),at=u.r===null,Ut=at?999:Math.min(W.x*Fe*L,Pt,un);return{left:-de,top:-Se,width:l.offsetWidth+2*de,height:l.offsetHeight+Se+lt,unit:tt,cx:de+U.x,cy:Se+D.x,hx:Pt,hy:un,radius:Ut,bodyX:0,bevel:at?Ft:Math.min(Ft,Ut/tt*1.2),band:at?void 0:Ft*.35,shadow:.12*Re(.55,1,j),shadowSoftness:34*Uo*Re(.6,1,j),shadowOffset:22*Uo*Re(.5,1,j),strength:j,color:re,surface:ie,edgeClear:0,refraction:{paint:(qe,Dt)=>{qe.translate(de,Se),Dt.translate(de,Se),ni(qe,Dt,l,m,N,()=>{ue.dirty=!0,f.wake()})},refract:Re(6,37,j)*Uo*Re(.06,1,j),magnify:.12*j,dispersion:.12*j,blurCenter:Re(.35,4,K),blurEdge:Re(2.2,4,K),frost:K},cursorLight:!0,pointerLight:!0,reflection:{height:Ue,paint:(qe,Dt)=>{No(qe,document.body,{left:we.left-de,top:we.top-Se,width:l.offsetWidth+2*de,height:l.offsetHeight+Se+lt},Dt,{skip:on=>on===a||on.hasAttribute("data-glass-skip"),onStale:()=>{ue.dirty=!0,f.wake()}})}},screenX:we.left+U.x,screenY:we.top+D.x}},drawn:()=>{!b||"glassMoving"in l.dataset||(l.dataset.glassMoving="",l.dataset.glassTraveling="")},lost:()=>{clearTimeout(T),clearTimeout(Z),h=!1,E=-1,G=A=null,ke()}},Ht=()=>{let L=l.querySelector("[data-glass-highlight]"),q=L?.parentElement;if(!L||!q)return null;let j=l.getBoundingClientRect(),K=q.getBoundingClientRect();if(K.width<2||K.height<2)return null;let de=f.resolveColor(getComputedStyle(L).backgroundColor),Ue=f.resolveColor(getComputedStyle(l).getPropertyValue("--glass-chao").trim()||to(l.parentElement));ie=[Ue[0],Ue[1],Ue[2]];let Se=f.resolveColor(getComputedStyle(l).backgroundColor);x=[Re(Ue[0],Se[0],Se[3]),Re(Ue[1],Se[1],Se[3]),Re(Ue[2],Se[2],Se[3])],re=[Re(x[0],de[0],de[3]),Re(x[1],de[1],de[3]),Re(x[2],de[2],de[3])];let lt=getComputedStyle(q);b||(m=lt.color);let we=Fa(L,K.width,K.height);(lt.overflowX!=="visible"||lt.overflowY!=="visible")&&(we=Math.max(we,Fa(q,K.width,K.height)));let tt=K.width,Fe=K.height;return{x:K.left-j.left+tt/2,y:K.top-j.top+Fe/2,w:tt,h:Fe,r:we>=Math.min(tt,Fe)/2-.5?null:we}},O=L=>{let q=m,j=u,K=Ht();if(!(K&&j&&Math.abs(K.x-j.x)<.5&&Math.abs(K.y-j.y)<.5&&Math.abs(K.w-j.w)<.5&&Math.abs(K.h-j.h)<.5&&K.r===j.r)){if(C&&(C=M=!1,clearTimeout(Z),ne?.cancel(),ne=null),!L||z||!K||!j||!ue.visible||p.matches){u=K,b&&!h&&ke();return}m=q,yt(),u=K,f.wake()}};r.current=O,O(!1);let Vt=0,He=0,rt=!1,Lt=L=>L.clientX-l.getBoundingClientRect().left,F=L=>L.clientY-l.getBoundingClientRect().top,Le=()=>{if(T=0,!h||b||!u||!ue.visible)return;let L=Be();if(!L.length)return;let q=G??Vt,j=A??He,K=he(q,j,L);if(!K)return;Pe(pe(q,j,L,K,u.r)),_e.x=_e.v=0,ge.x=1,ge.v=0,C=b=!0,G=q,A=j;let de=l.querySelector("[data-glass-highlight]");ne=de?.animate([{opacity:getComputedStyle(de).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,f.wake()},xn=()=>{Z=0,!(!C||h)&&(M=!0,ne?.reverse(),f.wake())},sn=L=>{if(L.pointerId!==E)return;le=performance.now();let q=Lt(L),j=F(L);!rt&&Math.abs(w?j-He:q-Vt)<4||(rt=!0,w?A=j:G=q,T&&(clearTimeout(T),Le()),f.wake())},Ve=L=>{if(L.pointerId===E){if(E=-1,removeEventListener("pointermove",sn),removeEventListener("pointerup",Ve),removeEventListener("pointercancel",Ve),clearTimeout(T),T=0,h=!1,rt&&(G!==null||A!==null)&&L.type==="pointerup"){let q=he(G??U.x,A??D.x);q&&!q.el.querySelector("[data-glass-highlight]")?(q.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),q.el.click()):C=!1}C&&(L.type==="pointercancel"?xn():Z=window.setTimeout(xn,ti)),G=A=null,f.wake(),clearTimeout(X),X=window.setTimeout(()=>{b&&!h&&ke(),f.wake()},1200)}},en=()=>{E=-1,removeEventListener("pointermove",sn),removeEventListener("pointerup",Ve),removeEventListener("pointercancel",Ve),clearTimeout(T),T=0,h=!1,G=A=null,ke(),f.wake()},Bt=L=>{if(z=!1,E!==-1&&performance.now()-le>800&&en(),L.button!==0||E!==-1||p.matches||!u||!ue.visible)return;let q=L.target instanceof Element?L.target.closest("[data-glass-op]"):null;if(!q)return;clearTimeout(T),clearTimeout(Z),M&&ke(),Qe(),h=!0,E=L.pointerId,le=performance.now(),clearTimeout(X),X=window.setTimeout(function K(){E!==-1&&(performance.now()-le>4e3?en():X=window.setTimeout(K,1e3))},1e3),rt=!1,Vt=Lt(L),He=F(L),!b&&!q.querySelector("[data-glass-highlight]")&&!q.matches(':disabled, [aria-disabled="true"], [data-disabled]')?T=window.setTimeout(Le,ei):yt(),addEventListener("pointermove",sn),addEventListener("pointerup",Ve),addEventListener("pointercancel",Ve),f.wake()},tn=()=>{z=!0},Et=L=>{E!==-1&&L.preventDefault()};l.addEventListener("pointerdown",Bt),l.addEventListener("keydown",tn,{capture:!0}),l.addEventListener("dragstart",Et);let ln=l.style.touchAction;Qe();let At=new MutationObserver(()=>Qe());At.observe(l,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let nn=new IntersectionObserver(([L])=>{ue.visible=L.isIntersecting});nn.observe(l);let Ce=new ResizeObserver(()=>{Qe(),b||O(!1)});return Ce.observe(l),f.add(ue),()=>{f.remove(ue),i.clearRect(0,0,a.width,a.height),nn.disconnect(),Ce.disconnect(),At.disconnect(),l.removeEventListener("pointerdown",Bt),l.removeEventListener("keydown",tn,{capture:!0}),l.removeEventListener("dragstart",Et),removeEventListener("pointermove",sn),removeEventListener("pointerup",Ve),removeEventListener("pointercancel",Ve),clearTimeout(T),clearTimeout(Z),clearTimeout(X),ne?.cancel(),l.style.touchAction=ln,r.current=null,delete l.dataset.glassMoving,delete l.dataset.glassTraveling}},[n,e]),gn(()=>{r.current?.(!0)},[t]),vn(Gt,{children:vn("canvas",{ref:s,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}function Ia(t,e,n,s,r,a){let l=Math.max(0,Math.min(a,s/2,r/2));t.beginPath(),t.roundRect(e,n,Math.max(s,0),Math.max(r,0),l)}function Ha(t,e){let{x:n,y:s,length:r,height:a,fillEnd:l}=e;Ia(t,n,s-a/2,r,a,a/2),t.fillStyle=e.track,t.fill();let i=Math.max(n+a,l);l<=n||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Ia(t,n,s-a/2,i-n,a,a/2),t.fillStyle=e.accent,t.fill(),t.restore())}function Ua(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function zo(t,e,n,s,r){let a=t.x-e;if(s>.9995){let i=t.v+n*a,f=Math.exp(-n*r);t.x=e+(a+i*r)*f,t.v=(t.v-n*i*r)*f}else{let i=n*Math.sqrt(1-s*s),f=(t.v+s*n*a)/i,p=Math.exp(-s*n*r),u=Math.cos(i*r),b=Math.sin(i*r),w=(a*u+f*b)*p;t.x=e+w,t.v=p*i*(f*u-a*b)-s*n*w}let l=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return l&&(t.x=e,t.v=0),!l}var xr={omega:16,zeta:.6};var $t=(t,e,n)=>t+(e-t)*n,Wo=t=>Math.max(0,Math.min(1,t)),wr={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function za(t,e,n,s,r=wr){let a=Math.max(-.12,Math.min(1.15,t)),l=Wo(t),i=$t(e.w/2,n.w/2,a),f=$t(e.h/2,n.h/2,a),p=s*(1-l),u=1-p;return{hx:i,hy:f,radius:Math.min($t(e.h/2,r.cornerRadius,l),Math.min(i,f)-1),bevel:Math.max($t(e.h*.42,r.bevelWidth,l),2),refract:$t(r.restRefraction,r.refraction,l)*$t(.06,1,u),mag:r.magnification*l,disp:r.dispersion*u,blurCenter:$t(r.blurCenter,r.frostBlur,p),blurEdge:$t(r.blurEdge,r.frostBlur,p),frost:p,rim:r.rimIntensity*$t(.04,1,u),caustic:r.causticStrength*u,inner:r.innerShading*u,topRefl:r.topReflection*u,shadowOpacity:r.shadowOpacity*$t(.55,1,l)*u,shadowSoftness:r.shadowSoftness*$t(.6,1,l),shadowOffset:r.shadowOffset*$t(.5,1,l)}}var Wa={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function Xa(t){let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var oi=2.27;function ri(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var ai=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),si=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ii=`#version 300 es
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
`,$a=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function Va(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function qa(t){let e=t.closest("[data-glass-tema]")?.getAttribute("data-glass-tema");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function yr(t,e){let[n,s,r]=Xa(e);t[0]=n,t[1]=s,t[2]=r}async function li(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let n=e,s=0,r=0,a,l=new Float32Array(0),i=!1;function f(){let m=(D,H)=>{let P=n.createShader(D);return n.shaderSource(P,H),n.compileShader(P),P},x=m(n.VERTEX_SHADER,si),S=m(n.FRAGMENT_SHADER,ii),I=n.createProgram();if(n.attachShader(I,x),n.attachShader(I,S),n.bindAttribLocation(I,0,"aPos"),n.bindAttribLocation(I,1,"aUv"),n.linkProgram(I),!n.getProgramParameter(I,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let D of[x,S])n.getShaderParameter(D,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(D));throw new Error("The glass shader did not link")}n.useProgram(I),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,ai,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let N=n.getUniformBlockIndex(I,"Lens");n.uniformBlockBinding(I,N,0);let U=n.getActiveUniforms(I,n.getUniformIndices(I,[...$a]),n.UNIFORM_OFFSET);return a=Object.fromEntries($a.map((D,H)=>[D,U[H]/4])),l=new Float32Array(n.getActiveUniformBlockParameter(I,N,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,l.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(I,"uBack"),0),n.uniform1i(n.getUniformLocation(I,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}i=f();function p(m,x,S,I){return n.activeTexture(n.TEXTURE0+x),m?n.bindTexture(n.TEXTURE_2D,m):(m=n.createTexture(),n.bindTexture(n.TEXTURE_2D,m),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,I?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,S),I&&n.generateMipmap(n.TEXTURE_2D),m}let u=new Set,b=window.matchMedia("(prefers-reduced-motion: reduce)"),w=0,h=()=>{w||(w=requestAnimationFrame(ie))};t.addEventListener("webglcontextlost",m=>{m.preventDefault(),i=!1}),t.addEventListener("webglcontextrestored",()=>{for(let m of u)m.bgTex=m.fgTex=null,m.dirty=!0;s=t.width,r=t.height,i=f(),h()});let E=new IntersectionObserver(m=>{for(let x of m)for(let S of u)S.canvas===x.target&&(S.visible=x.isIntersecting,S.visible&&(S.dirty=!0));h()}),z=()=>{u.forEach(m=>m.dirty=!0),h()};new MutationObserver(z).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(z).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function G(m,x){let S=Math.min(window.devicePixelRatio||1,2),I=Math.max(2,Math.round(x.width*S)),N=Math.max(2,Math.round(x.height*S));if(!(I===m.devW&&N===m.devH&&S===m.dpr)){m.devW=I,m.devH=N,m.dpr=S,m.canvas.width=I,m.canvas.height=N;for(let U of[m.bgCanvas,m.fgCanvas])U.width=I,U.height=N}}let A={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",m=>{A.x=m.clientX,A.y=m.clientY,A.active=!0,A.moved=!0,h()},{passive:!0}),window.addEventListener("scroll",()=>{A.moved=!0,h()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{A.active=!1,A.moved=!0,h()});for(let m of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(m,h,{passive:!0,capture:!0});let C={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",m=>{!Te.on||m.pointerId!==C.id||(C.x=m.clientX,C.y=m.clientY,C.over=m.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",m=>{!Te.on||m.button!==0||Mo.has(m)||(C.x=m.clientX,C.y=m.clientY,C.over=m.target,C.id=m.pointerId)},{passive:!0,capture:!0});let M=m=>{if(m.pointerId===C.id){C.id=-1;for(let x of u)x.light.press=!1}};window.addEventListener("pointerup",M,{passive:!0,capture:!0}),window.addEventListener("pointercancel",M,{passive:!0,capture:!0});let T=m=>{if(m.key!==" "&&m.key!=="Enter")return;let x=m.type==="keydown";if(x&&(!Te.on||m.repeat))return;let S=document.activeElement;for(let I of u){let N=I.canvas.parentElement,U=x&&!!S&&!!N&&(N.contains(S)||S.contains(N));U&&!I.light.key&&!I.light.press&&(I.light.x=I.light.y=0),I.light.key=U}h()};window.addEventListener("keydown",T,!0),window.addEventListener("keyup",T,!0),window.addEventListener("focusout",()=>{for(let m of u)m.light.key=!1;h()},!0);function Z(m,x,S,I){let N=m.light,U=m.u.light;if(!Te.on&&N.glow.x===0&&U[3]===0)return{changed:!1,moving:!1};if(Te.on&&m.lensHx>0&&C.id!==-1&&!N.press){let $e=m.canvas.getBoundingClientRect(),Qe=$e.left+m.lensX*x.unit,pe=$e.top+m.lensY*x.unit,he=m.canvas.parentElement;Math.abs(C.x-Qe)<=m.lensHx*x.unit&&Math.abs(C.y-pe)<=m.lensHy*x.unit&&he&&C.over instanceof Node&&he.contains(C.over)&&!he.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(N.press=!0,N.x=C.x-Qe,N.y=C.y-pe)}let D=N.press||N.key,H=Te.on&&D?Te.press:0,P=!1;I?(N.glow.x=H,N.glow.v=0):P=Ze(N.glow,H,D?{omega:2*Math.PI/Math.max(Te.rise,.01),zeta:Math.min(1,Math.max(.05,1-Te.riseBounce))}:{omega:2*Math.PI/Math.max(Te.fade,.01),zeta:1},S);let W=Math.min(1,Math.max(0,N.glow.x)),ge=qa(m.canvas)==="dark"?Te.strengthDark:Te.strength,_e=Math.min(Math.max(Te.sizeMin,Te.sizeMax),Math.max(Te.sizeMin,Te.size*2*Math.max(m.lensHx,m.lensHy)*x.unit)),Pe=W>0?[N.x/x.unit,N.y/x.unit,_e/x.unit,W*Math.min(1,Math.max(0,ge))]:[0,0,1,0],Be=Pe[0]!==U[0]||Pe[1]!==U[1]||Pe[2]!==U[2]||Pe[3]!==U[3];if(Be)for(let $e=0;$e<4;$e++)U[$e]=Pe[$e];return{changed:Be,moving:P}}function X(m,x){let S=m.canvas.getBoundingClientRect(),I=A.x-(S.left+m.lensX*x.unit),N=A.y-(S.top+m.lensY*x.unit),D=Math.hypot(I,N)>.5?Math.round(Math.atan2(N,I)*(360/Math.PI)):m.aim,H=x.cursorLight?A.mix:0,P=H===m.u.lightMix&&(H===0||D===m.aim);return D!==m.aim&&(m.aim=D,m.u.lightDir[0]=Math.cos(D*Math.PI/360),m.u.lightDir[1]=Math.sin(D*Math.PI/360)),m.u.lightMix=H,!P}function le(m){if(!i||!m.bgTex||!m.fgTex)return;(s<m.devW||r<m.devH)&&(s=t.width=Math.max(s,m.devW),r=t.height=Math.max(r,m.devH)),n.viewport(0,r-m.devH,m.devW,m.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,m.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,m.fgTex);let x=m.u;l.set(x.size,a.uSize),l[a.uUnit]=x.unit,l[a.uDevicePx]=x.devicePx,l[a.uBlurShift]=x.blurShift,l.set(x.center,a.uCenter),l.set(x.half,a.uHalf),l[a.uRadius]=x.radius,l[a.uBevel]=x.bevel,l[a.uRefract]=x.refract,l[a.uMag]=x.mag,l[a.uDisp]=x.disp,l[a.uBlurC]=x.blurC,l[a.uBlurE]=x.blurE,l[a.uFrost]=x.frost,l[a.uRim]=x.rim,l[a.uCaustic]=x.caustic,l[a.uInner]=x.inner,l[a.uTopRefl]=x.topRefl,l[a.uShOp]=x.shOp,l[a.uShSoft]=x.shSoft,l[a.uShOff]=x.shOff,l.set(x.stretch,a.uStretch),l.set(x.shift,a.uShift),l.set(x.frostCenter,a.uFrostCenter),l.set(x.frostEdge,a.uFrostEdge),l.set(x.surface,a.uSurface),l[a.uLensOn]=x.lensOn,l.set(x.lightDir,a.uLightDir),l[a.uLightMix]=x.lightMix,l.set(x.light,a.uLight),l[a.uFgHide]=x.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,l),n.drawArrays(n.TRIANGLES,0,6),m.ctx.clearRect(0,0,m.devW,m.devH),m.ctx.drawImage(t,0,0,m.devW,m.devH,0,0,m.devW,m.devH)}function ne(m,x){let S=performance.now(),I=m.spec();G(m,I);let N=qa(m.canvas),U=Wa[N],D=m.bgCanvas.getContext("2d"),H=m.fgCanvas.getContext("2d");for(let ge of[D,H])ge.setTransform(1,0,0,1,0,0),ge.clearRect(0,0,m.devW,m.devH),ge.setTransform(m.dpr,0,0,m.dpr,0,0);let P=I.draw(D,H,U,N);i&&(m.bgTex=p(m.bgTex,0,m.bgCanvas,!0),m.fgTex=p(m.fgTex,1,m.fgCanvas,!1));let W=m.u;W.size[0]=m.devW,W.size[1]=m.devH,W.unit=I.unit*m.dpr,W.devicePx=1/(I.unit*m.dpr),W.blurShift=Math.log2(Math.max(I.unit*m.dpr/oi,.001)),W.center[0]=P.x,W.center[1]=P.y,W.half[0]=Math.max(P.hx,.5),W.half[1]=Math.max(P.hy,.5),W.radius=Math.max(0,Math.min(P.radius,Math.min(P.hx,P.hy)-.5)),W.bevel=Math.max(P.bevel,1),W.refract=P.refract,W.mag=P.mag,W.disp=P.disp,W.blurC=P.blurCenter,W.blurE=P.blurEdge,W.frost=P.frost,W.rim=P.rim,W.caustic=P.caustic,W.inner=P.inner,W.topRefl=P.topRefl,W.shOp=P.shadowOpacity,W.shSoft=P.shadowSoftness,W.shOff=P.shadowOffset,W.stretch[0]=P.stretchX,W.stretch[1]=P.stretchY,W.shift[0]=P.shiftX,W.shift[1]=0,yr(W.frostCenter,P.frostCenter??U.frostCenter),yr(W.frostEdge,P.frostEdge??U.frostEdge),(x||!m.surface)&&(m.surface=getComputedStyle(m.canvas).getPropertyValue("--glass-surface").trim()||U.surface),yr(W.surface,m.surface.startsWith("#")?m.surface:U.surface),W.lensOn=P.visible===!1?0:1,W.fgHide=I.fgUnderLens??0,m.lensX=P.x,m.lensY=P.y,m.lensHx=P.visible===!1?0:P.hx*P.stretchX,m.lensHy=P.visible===!1?0:P.hy*P.stretchY,X(m,I),le(m),m.renders++,m.renderMs+=performance.now()-S}let re=0;function ie(m){w=0;let x=re?Math.min((m-re)/1e3,1/30):1/60;re=m;let S=A.active?1:0,I=A.mix;A.mix=b.matches?S:A.mix+(S-A.mix)*Math.min(1,x*6),Math.abs(A.mix-S)<.002&&(A.mix=S);let N=A.moved||A.mix!==I;A.moved=!1;let U=A.mix!==S;for(let D of u){let H=D.spec(),P=H.step?.(x,b.matches)??!1;if(P&&(U=!0),!D.visible)continue;let W=Z(D,H,x,b.matches);if(W.moving&&(U=!0),P||D.dirty||H.alwaysRender){let ge=D.dirty;D.dirty=!1,ne(D,ge),H.alwaysRender&&(U=!0)}else if(N&&D.devW>0){let ge=D.spec();(ge.cursorLight&&X(D,ge)||W.changed)&&le(D)}else W.changed&&D.devW>0&&le(D)}U?w=requestAnimationFrame(ie):re=0}return h(),{async createView(m,x){let S={canvas:m,ctx:m.getContext("2d",{willReadFrequently:!1}),spec:x,bgCanvas:Va(),fgCanvas:Va(),bgTex:null,fgTex:null,u:ri(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return u.add(S),E.observe(m),G(S,x()),h(),{invalidate:()=>{S.dirty=!0,h()},stats:()=>({renders:S.renders,ms:S.renderMs}),dispose:()=>{u.delete(S),E.unobserve(m),n.deleteTexture(S.bgTex),n.deleteTexture(S.fgTex)}}}}}var _r=null;function Ya(){return _r??(_r=li()),_r}var oo=60,$o=51,Mr=(oo-$o)/2,It={x:60,top:50,bottom:130},Xo=new Map,Vo=new Map,ui=t=>`${t.dataset.act||""}|${t.getAttribute("aria-label")||""}|${t.querySelector("input")?.getAttribute("name")||""}`,ja=t=>(t.getAttribute("aria-checked")??String(!!t.querySelector("input")?.checked))==="true";function ci(t){return"#"+(t.match(/[\d.]+/g)||[]).map(Number).slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,"0")).join("")}function di(t){for(let e=t.parentElement;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor,s=n.match(/[\d.]+/g);if(s&&(s.length<4||+s[3]>.6))return n}return getComputedStyle(document.body).backgroundColor}var fi=t=>{let[e,n,s]=(t.match(/[\d.]+/g)||[]).map(Number);return .299*e+.587*n+.114*s>140};function hi(t,e){let n=t.offsetWidth,s=t.offsetHeight,r=s/oo,a=n/r,l=Math.min(a*.59,a-Mr*2-8),i=a-l-Mr*2,f=ui(t),p=()=>ja(t),u={x:Xo.has(f)?Xo.get(f):p()?1:0,v:0},b={x:0,v:0},w=!1,h=null,E=null,z=0,G=!1,A=di(t);t.setAttribute("data-glass-tema",fi(A)?"light":"dark"),t.style.setProperty("--glass-surface",ci(A));let C=document.createElement("canvas");C.setAttribute("data-glass-sw",""),C.setAttribute("aria-hidden","true"),C.style.cssText=`position:absolute;pointer-events:none;z-index:2;left:${-It.x*r}px;top:${-It.top*r}px;width:${(a+It.x*2)*r}px;height:${(oo+It.top+It.bottom)*r}px`,t.append(C);let M=null,T=!1;Promise.resolve(Ya()).then(m=>m.createView(C,()=>({width:(a+It.x*2)*r,height:(oo+It.top+It.bottom)*r,unit:r,cursorLight:!0,step(x,S){let I=E??(p()?1:0);if(S)return u.x=I,u.v=0,b.x=w?1:0,!1;let N=E===null&&Math.abs(u.x-I)>.08,U=E!==null?zo(u,I,40,1,x):zo(u,I,15,.7,x);Xo.set(f,u.x);let D=zo(b,w||N?1:0,xr.omega,xr.zeta,x);return U||D},draw(x,S,I){Ha(x,{x:It.x*r,y:(It.top+oo/2)*r,length:n,height:s,fillEnd:It.x*r+n,track:I.track,accent:e,fillOpacity:Wo(u.x)});let N={...Ua(wr,$o*1.55/120),refraction:26,cornerRadius:999};return{...za(b.x,{w:l,h:$o},{w:l*1.55,h:$o*1.55},1,N),x:It.x+Mr+l/2+u.x*i,y:It.top+oo/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}))).then(m=>{if(T)return m.dispose();M=m,requestAnimationFrame(()=>t.setAttribute("data-glass-sw-pronto",""))}).catch(()=>C.remove());let Z=()=>{w=!1,M?.invalidate()},X=m=>m.clientX-t.getBoundingClientRect().left,le=m=>{if(w=!0,!h&&m.button===0){h={id:m.pointerId,x0:X(m),p0:p()?1:0,mexeu:!1,rastro:[{x:X(m),t:m.timeStamp}]};try{t.setPointerCapture(m.pointerId)}catch{}}M?.invalidate()},ne=m=>{let x=h;if(!x||m.pointerId!==x.id)return;for(x.rastro.push({x:X(m),t:m.timeStamp});x.rastro.length>2&&m.timeStamp-x.rastro[0].t>80;)x.rastro.shift();let S=X(m)-x.x0;!x.mexeu&&Math.abs(S)<4||(x.mexeu=!0,E=Wo(x.p0+S/(i*r)),M?.invalidate())},re=m=>{let x=h;if(!x||m.pointerId!==x.id)return;if(h=null,w=!1,!x.mexeu)return M?.invalidate();let S=E??x.p0;if(E=null,z=performance.now()+450,m.type==="pointerup"){let I=x.rastro[0],N=m.timeStamp-I.t,U=N>0&&N<=160?(X(m)-I.x)/N:0,D=Math.abs(U)>=.11?U>0:S>.5;Xo.set(f,S),D!==p()&&(G=!0,(t.querySelector("input")||t).click())}M?.invalidate()};t.style.touchAction="pan-y",t.addEventListener("pointermove",ne),t.addEventListener("pointerup",re),t.addEventListener("pointercancel",re),t.addEventListener("click",m=>{if(G){G=!1;return}performance.now()<z&&(m.preventDefault(),m.stopImmediatePropagation())},!0);let ie=new MutationObserver(()=>M?.invalidate());ie.observe(t,{attributes:!0,attributeFilter:["aria-checked"]}),t.addEventListener("pointerdown",le),t.addEventListener("change",()=>M?.invalidate()),addEventListener("pointerup",Z),addEventListener("pointercancel",Z),Vo.set(t,()=>{T=!0,M?.dispose(),ie.disconnect(),removeEventListener("pointerup",Z),removeEventListener("pointercancel",Z),C.remove()})}function Ka(t){for(let[e,n]of[...Vo])e.isConnected||(n(),Vo.delete(e));if(!(typeof WebGL2RenderingContext>"u"))for(let e of document.querySelectorAll(t)){if(Vo.has(e)||!e.offsetHeight||e.closest("[data-glass-skip]"))continue;let n=e.matches("button")?e:e.querySelector("span");if(!n)continue;let s=getComputedStyle(n).getPropertyValue("--glass-sw-on").trim();if(!s){let r=getComputedStyle(n);s=ja(e)?(r.backgroundImage.match(/(?:rgba?|color)\([^)]*\)/g)||[]).pop()||r.backgroundColor:getComputedStyle(document.documentElement).getPropertyValue("--bas-tom-1").trim()||"#1F45FF"}hi(e,s)}}var Ke={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},mi=120,pi=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,gi=`#version 300 es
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
}`,qo=.19;function bi(t,e,n,s){let r=i=>i*t*Math.exp(-i/n)+e*Math.exp(-2*i/n);if(t*n/Math.E+e*Math.exp(-96/n)<qo)return 0;if(r(s)>=qo)return s;let a=Math.min(n,s);if(r(a)<qo)return a;let l=s;for(let i=0;i<24;i++){let f=(a+l)/2;r(f)>=qo?a=f:l=f}return l}var ro;function Ja(){if(ro!==void 0)return ro;ro=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement("canvas"),s=n.getContext("2d");if(!e||!s)return null;let r=(u,b)=>{let w=e.createShader(u);return w?(e.shaderSource(w,b),e.compileShader(w),w):null},a=r(e.VERTEX_SHADER,pi),l=r(e.FRAGMENT_SHADER,gi),i=e.createProgram();if(!a||!l||!i)return null;if(e.attachShader(i,a),e.attachShader(i,l),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){for(let u of[a,l])e.getShaderParameter(u,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(u));return null}e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let f=e.getAttribLocation(i,"aPos");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(i,"uPage"),0);let p={};for(let u of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])p[u]=e.getUniformLocation(i,u);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{ao?.end(),ro=null}),ro={canvas:t,gl:e,at:p,tex:null,tw:0,th:0,picture:n,ctx:s},ro}var ao=null,Sr=t=>t*t*(3-2*t);function vi(t,e,n,s){if(!Yo())return null;let r=zn(),a=Ja();if(!r||!a)return null;let{canvas:l,gl:i,at:f,picture:p,ctx:u}=a,b=Math.max(120,e.span??Ke.span),w=b*Ke.reach,h=Math.max(0,Math.floor(t.x-w)),E=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-w)),z=Math.min(innerWidth,Math.ceil(t.x+w)),G=Math.min(innerHeight,Math.ceil(t.y+w)),A=z-h,C=G-E;if(A<8||C<8)return null;let M=Math.min(2,devicePixelRatio||1),T=ao?.gather??0;ao?.end();let Z=pe=>pe.hasAttribute("data-glass-skip")||!!e.skip?.(pe),X=!1,le=()=>{X=!1,u.setTransform(M,0,0,M,0,0),u.fillStyle=to(document.body),u.fillRect(0,0,A,C),yo(u,document.body,{origin:{left:h,top:E},region:{left:h,top:E,right:z,bottom:G},skip:Z,onStale:()=>{X=!0}}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,p),i.generateMipmap(i.TEXTURE_2D)},ne=()=>document.getAnimations().some(pe=>{if(pe.playState!=="running")return!1;let he=pe.effect?.target;if(!he)return!1;for(let et=he;et;et=et.parentElement)if(Z(et))return!1;let ke=he.getBoundingClientRect();return ke.width>0&&ke.height>0&&ke.right>h&&ke.left<z&&ke.bottom>E&&ke.top<G});p.width=Math.round(A*M),p.height=Math.round(C*M),l.width=p.width,l.height=p.height,l.style.left=`${h}px`,l.style.top=`${E}px`,l.style.width=`${A}px`,l.style.height=`${C}px`,i.viewport(0,0,l.width,l.height),i.activeTexture(i.TEXTURE0),!a.tex||a.tw!==p.width||a.th!==p.height?(a.tex&&i.deleteTexture(a.tex),a.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,a.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(p.width,p.height)))+1,i.RGBA8,p.width,p.height),a.tw=p.width,a.th=p.height):i.bindTexture(i.TEXTURE_2D,a.tex),le();let re=performance.now(),ie=ee(b/600,.25,1),m=.5*w/Math.sqrt(Ke.tight);i.uniform2f(f.uRes,A,C),i.uniform1f(f.uDpr,M),i.uniform2f(f.uO,t.x-h,t.y-E),i.uniform1f(f.uSpan,b),i.uniform1f(f.uReach,w),i.uniform1f(f.uScale,ie),i.uniform1f(f.uWidth,m);let x=Ke.pull,S=Ke.falloff*b,I=(e.haze??Ke.haze)*ie;i.uniform2f(f.uLean,x,Ke.falloff),i.uniform4f(f.uWave,e.haze??Ke.haze,Ke.crest,Ke.trough,Ke.wake),i.uniform1f(f.uSplit,Ke.split);let N=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,U=Math.max(0,e.soft??0),D="",H=()=>{let pe=e.keep?.getBoundingClientRect(),he=pe?`${pe.left},${pe.top},${pe.width},${pe.height}`:"";if(!pe||he===D)return;D=he,i.uniform4f(f.uKeep,pe.left+pe.width/2-h,pe.top+pe.height/2-E,pe.width/2,pe.height/2),i.uniform1f(f.uKeepR,Math.min(pe.width/2,pe.height/2,N));let ke=e.keep instanceof HTMLElement&&e.keep.offsetWidth?pe.width/e.keep.offsetWidth:1;i.uniform1f(f.uKeepSoft,U*ke)};i.uniform4f(f.uKeep,0,0,0,0),i.uniform1f(f.uKeepR,0),i.uniform1f(f.uKeepSoft,0),H();let P=performance.now(),W=!1,ge=()=>{},_e=()=>{W||(W=!0,ge(),removeEventListener("scroll",Pe,{capture:!0}),removeEventListener("resize",_e),l.remove(),ao===Be&&(ao=null))},Pe=()=>{s?.()||_e()},Be={end:_e,gather:T};ao=Be;let $e=!0,Qe=()=>{if(W)return!1;let pe=performance.now();s?.()||(X?le():pe-re>=mi&&(re=pe,ne()&&le())),e.keep?.isConnected&&!s?.()&&H();let he=n(pe-P,T,w);if(!he)return _e(),!1;Be.gather=he.gather;let ke=he.ring>0?w:bi(Math.abs(he.gather)*x,Math.abs(he.haze)*I,S,w);if(ke<=0)return $e||($e=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;$e=!1,i.uniform1f(f.uGather,he.gather),i.uniform1f(f.uHaze,he.haze),i.uniform1f(f.uFront,he.front),i.uniform1f(f.uRing,he.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);let et=Math.max(0,Math.floor((t.x-h-ke-1)*M)),yt=Math.min(l.width,Math.ceil((t.x-h+ke+1)*M)),ue=Math.max(0,Math.floor((t.y-E-ke-1)*M)),Ht=Math.min(l.height,Math.ceil((t.y-E+ke+1)*M)),O=yt-et<l.width||Ht-ue<l.height;return O&&(i.enable(i.SCISSOR_TEST),i.scissor(et,l.height-Ht,Math.max(0,yt-et),Math.max(0,Ht-ue))),i.drawArrays(i.TRIANGLES,0,3),O&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",Pe,{capture:!0,passive:!0}),addEventListener("resize",_e),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(l),ge=r.drive(Qe),{end:_e,canvas:l}}function Yo(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!zn()&&!!Ja()}function Er(t,e={}){let n=1,s=vi(t,e,(r,a,l)=>{if(r<Ke.in){let w=r/Ke.in;return n=a+(1-a)*Sr(w)*w,{gather:n,haze:n,front:0,ring:0}}let i=r-Ke.in,f=ee(i/Ke.run);if(f>=1)return null;let p=n*Math.max(0,1-i/Ke.release)**2,u=(Ke.peek+(1-Ke.peek)*(1-(1-f)**2.4))*l,b=(1-f)**1.2*Sr(ee(i/Ke.ramp))*Sr(ee(i/Ke.ringIn));return{gather:p,haze:p,front:u,ring:b}});return s&&s.end}Xt.on=!1;xe.__e=t=>console.error("[vidro]",t);var kn=new Map,es=new WeakMap,Za=new WeakMap;function ts(t){let e=[],n={nodeType:1,parentNode:t,ownerDocument:document,namespaceURI:t.namespaceURI,get firstChild(){return e[0]??null},get childNodes(){return e},insertBefore(s,r){let a=r?e.indexOf(r):-1;if(a>=0)e.splice(a,0,s),t.insertBefore(s,r);else{let l=e[e.length-1];t.insertBefore(s,l?l.nextSibling:t.firstChild),e.push(s)}return s},appendChild(s){return n.insertBefore(s,null)},removeChild(s){let r=e.indexOf(s);return r>=0&&e.splice(r,1),s.remove(),s},contains:s=>e.includes(s)};return n}function Rr(t,e={}){if(kn.has(t))return;t.setAttribute("data-glass-host","");let n=ts(t);Jn(bo(Pa,e),n);for(let s of[...t.children])s.tagName==="STYLE"&&s.getAttribute("href")==="liquid-glass"&&s.remove();kn.set(t,n),es.set(t,e)}function kr(t){let e=kn.get(t);e&&(Jn(null,e),kn.delete(t))}function Tr(){let t=performance.now();for(let e of[...kn.keys()]){if(!e.isConnected||"glassReady"in e.dataset||t-(Za.get(e)??-1e9)<1500)continue;let n=e.getBoundingClientRect();if(n.width<2||n.height<2||n.bottom<0||n.top>innerHeight||n.right<0||n.left>innerWidth)continue;let s=es.get(e)??{};s.material!=="tinted"&&(Za.set(e,t),kr(e),Rr(e,s))}}function xi(){for(let t of[...kn.keys()])t.isConnected||kr(t)}var so=new Map,Cr=["aria-pressed","aria-selected","aria-checked"],ns=t=>{let e=t.previousElementSibling;return e instanceof HTMLInputElement?e.checked:t.classList.contains("on")||Cr.some(n=>t.getAttribute(n)==="true")},Lr=t=>[...t.querySelectorAll(":scope > button, :scope > label > span")],Qa=t=>`${t.className}|${t.getAttribute("aria-label")}|${Lr(t).map(e=>e.dataset.act+":"+e.dataset.v).join()}`;function jo(t){let e=so.get(t);if(!e)return;let n=e.ops.findIndex(ns);e.ops.forEach((s,r)=>{for(let a of["background","box-shadow","backdrop-filter","-webkit-backdrop-filter"])r===n?s.style.setProperty(a,"none","important"):s.style.removeProperty(a);r===n?s.style.setProperty("border-color","transparent","important"):s.style.removeProperty("border-color")}),n<0?e.marca.remove():e.marca.parentElement!==e.ops[n]&&e.ops[n].prepend(e.marca),Jn(bo(Ga,{value:n}),e.pai)}function wi(t){let e=Lr(t),n=e.find(ns);if(so.has(t)||e.length<2||!n||!n.offsetWidth)return;let s=getComputedStyle(n),r=document.createElement("span");r.setAttribute("data-glass-highlight",""),r.setAttribute("aria-hidden","true");let a=parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=="none"?`inset 0 0 0 ${s.borderTopWidth} ${s.borderTopColor}`:"";r.style.cssText=`background:${s.background};box-shadow:${[s.boxShadow==="none"?"":s.boxShadow,a].filter(Boolean).join(",")||"none"}`,t.setAttribute("data-glass-abas","");for(let f of e)f.setAttribute("data-glass-op","");let l=getComputedStyle(e.find(f=>f!==n)).color;t.style.setProperty("--glass-op",l),(l.match(/[\d.]+/g)||[]).slice(0,3).every(f=>+f>180)&&t.style.setProperty("--glass-op-clara","1");let i=new MutationObserver(()=>jo(t));so.set(t,{pai:ts(t),marca:r,ops:e,olho:i}),jo(t),i.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class",...Cr]}),t.addEventListener("change",()=>jo(t))}function yi(t){for(let[e,n]of[...so]){if(e.isConnected)continue;let s=Qa(e),r=n.ops.every(a=>a.dataset.act)?[...document.querySelectorAll(t)].find(a=>!so.has(a)&&Qa(a)===s):null;if(!r){n.olho.disconnect(),Jn(null,n.pai),so.delete(e);continue}Lr(r).forEach((a,l)=>{let i=n.ops[l];i.className=a.className;for(let f of Cr)a.hasAttribute(f)?i.setAttribute(f,a.getAttribute(f)):i.removeAttribute(f)}),r.replaceWith(e),jo(e)}}function _i(t,e,n="",s=""){if(!document.getElementById("lg-css")){let u=document.createElement("style");u.id="lg-css",u.textContent=br,document.head.append(u)}let r=()=>{if(n&&(yi(n),document.querySelectorAll(n).forEach(wi)),xi(),s)try{Ka(s)}catch(u){console.error("[vidro]",u)}for(let u of document.querySelectorAll(t)){if(kn.has(u)||u.closest("[data-glass-skip]"))continue;let b=e(u);b&&Rr(u,b)}l()},a=0,l=()=>{clearTimeout(a),a=window.setTimeout(()=>{for(let u of kn.keys())u.dispatchEvent(new Event("glass-measure"));Tr()},350)},i=!1,f=u=>u.nodeName==="CANVAS"||u.nodeName==="STYLE"||u instanceof Element&&u.hasAttribute("data-glass-highlight"),p=()=>{i||(i=!0,requestAnimationFrame(()=>{i=!1,r()}))};new MutationObserver(u=>{u.every(b=>[...b.addedNodes,...b.removedNodes].every(f))||p()}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("animationend",p,{capture:!0}),r();for(let u of[1200,3e3,6e3])setTimeout(Tr,u);addEventListener("scroll",l,{passive:!0,capture:!0})}function Mi(t){if(!Yo())return 0;let e=t.getBoundingClientRect(),n=t.parentElement||t;return setTimeout(()=>{t.isConnected&&Er({x:e.left+e.width/2,y:e.top+e.height/2},{skip:s=>s===n,haze:40})},40),220}function Si(t,e,n){return!Yo()||!Er({x:t,y:e},{haze:40})?!1:(n&&setTimeout(n,Ke.in),!0)}window.LiquidGlass={iniciar:_i,ligar:Rr,desligar:kr,reavivar:Tr,chegar:Mi,onda:Si};})();
