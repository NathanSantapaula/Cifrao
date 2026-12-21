(()=>{var he,_r,Sa,wn,Oo,yo,vr,vo,wr,Io,Go,Ea,io=Symbol.for("pv"),xo={},Mo=[],ka=/^m(i|n|o|s|text|space)$/,zo=Array.isArray,Uo=Mo.slice,An=Object.assign;function Bn(t){t&&t.parentNode&&t.remove()}function lo(t,e,n){var s,a,i,c={},d=arguments.length;for(i in e)i=="key"?s=e[i]:i=="ref"&&typeof t!="function"?a=e[i]:c[i]=e[i];return d>2&&(c.children=d>3?Uo.call(arguments,2):n),so(t,c,s,a,null)}function so(t,e,n,s,a){var i={type:t,props:e,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:io,__v:a||++_r,__i:-1,__u:0};return!a&&he.vnode&&he.vnode(i),i}function Pt(t){return t.children}function yn(t,e){this.props=t,this.context=e,this.__g=0}function Pn(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&Pn(t.__,t.__i+1)}function gr(t){(8&t.__g||(t.__g|=8,wn.push(t),yo++))&&Oo==he.debounceRendering||((Oo=he.debounceRendering)||queueMicrotask)(yr)}function yr(){try{for(var t,e,n,s,a,i,c,d=1;wn.length;)if(he.__k&&he.__k(),wn.length>d&&wn.sort(vr),t=wn.shift(),d=wn.length,t&&8&t.__g&&(a=t.__P)&&(s=(e=t.__v).__e,i=[],c=[],(n=An({constructor:io},e)).__v=e.__v+1,he.vnode&&he.vnode(n),Wo(a,n,e,t.__n,a.namespaceURI,32&e.__u?[s]:null,i,s||Pn(e),32&e.__u,c),n.__v=e.__v,n.__.__k[n.__i]=n,Er(i,n,c),e.__=e.__e=null,n.__e!=s))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(h){return h&&(n.__e=h.__e)})}finally{(yo=wn.length)&&(Oo||queueMicrotask)(yr)}}function xr(t,e,n,s,a,i,c,d,h,v,u){var b,w,f,E,D,N,z,A=s.__k||Mo;for(zo(e)||(e=[e]),h=Ta(n,e,A,h,N=e.length),b=0;b<N;b++)(f=n.__k[b])!=null&&(w=~f.__i&&A[f.__i]||xo,f.__i=b,z=Wo(t,f,w,a,i,c,d,h,v,u),E=f.__e,(w.ref!=f.ref||8&w.__u)&&(w.ref&&$o(w.ref,null,f,w),f.ref&&u.push(f.ref,f.__c||E,f)),D=D||E,!(4&f.__u)||f.__v&&h&&h==w.__e&&typeof f.type=="function"?typeof f.type=="function"&&z!==void 0?h=z:E&&(h=E.nextSibling):h=Mr(f,h,t,!w.__v),w.__&&(w.__=w.__e=null),f.__u&=-21);return n.__e=D,h}function Ta(t,e,n,s,a){var i,c,d,h,v,u,b,w,f,E=n.length,D=E,N=0,z=0,A=t.__k=Array(a);for(i=0;i<a;i++)(c=e[i])!=null&&typeof c!="boolean"&&typeof c!="function"?(typeof c!="object"||c.constructor===String?c=A[i]=so(null,c):zo(c)?c=A[i]=so(Pt,{children:c}):c.constructor===io&&c.__b?c=A[i]=so(c.type,c.props,c.key,c.ref,c.__v):A[i]=c,h=i+N,c.__=t,c.__b=t.__b+1,d=null,~(v=c.__i=Ra(c,n,h,D))&&(D--,(d=n[v])&&(d.__u|=2)),d&&d.__v?(c.__u|=16,v==h-1?N--:v==h+1?N++:v!=h&&(v>h?N--:N++,z=1)):(~v||(a>E?N--:a<E&&N++),typeof c.type!="function"&&(c.__u|=4))):A[i]=null;if(z){for(u=[],b=[],i=0;i<a;i++)if((c=A[i])&&16&c.__u){for(N=0,w=u.length;N<w;)u[f=N+w>>1]<c.__i?N=f+1:w=f;u[N]=c.__i,b[i]=N+1}for(N=u.length;i--;)b[i]&&(b[i]==N?N--:A[i].__u|=4)}if(D)for(i=0;i<E;i++)!(d=n[i])||2&d.__u||(d.__e==s&&(s=Pn(d)),Xo(d,d));return s}function Mr(t,e,n,s){var a,i,c,d,h;if(typeof t.type=="function"){if(t.props.__P)return e;if(a=t.__k)for(i=0;i<a.length;i++)(c=a[i])&&(c.__=t,e=Mr(c,e,n,!1));return e}for(e&&!e.parentNode&&(e=Pn(t))&&!e.parentNode&&(e=null),d=t.__e,h=e;h&&h.nodeType==8;)h=h.nextSibling;for(d!=h&&(!s&&n.moveBefore&&d.parentNode?n.moveBefore(d,e):n.insertBefore(d,e||null)),e=d;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Ho(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(zo(t)?t.some(function(n){Ho(n,e)}):e.push(t)),e}function Ra(t,e,n,s){var a,i=t.key,c=t.type,d=e[n],h=d&&!(2&d.__u);if(d===null&&i==null||h&&i==d.key&&c==d.type)return n;if(s>(h?1:0)){for(a=n-1;a>=0;a--)if((d=e[a])&&!(2&d.__u)&&i==d.key&&c==d.type)return a;for(a=n+1;a<e.length;a++)if((d=e[a])&&!(2&d.__u)&&i==d.key&&c==d.type)return a}return-1}function br(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function _o(t,e,n,s,a){var i,c;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(e in s)n&&e in n||br(t.style,e);if(n)for(e in n)s&&n[e]===s[e]||br(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof s=="function"||(c=Go[e]||(Go[e]=Ca(e)),(t.__a||(t.__a={}))[e]=Io,i=e!=(e=e.replace(wr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,c,i):t.removeEventListener(e,c,i));else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function Ca(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[vo]==null)e[vo]=Io++;else if(e[vo]<this.__a[t])return;return n(he.event?he.event(e):e)}}}function Wo(t,e,n,s,a,i,c,d,h,v){var u,b,w,f,E,D,N,z,A,y,x,K,I,be,oe,ie,ce,_e,V=e.type;if(e.constructor!==io)return null;128&n.__u&&(h=32&n.__u,u=n.__c.__z)&&(e.__u|=h,b=i=[],u.nodeType==8?d=wo(u,i):i.push(u),d=i[0]||d),(u=he.__b)&&u(e);e:if(typeof V=="function"){w=c.length;try{if(z=e.props,A=(u=V.prototype)&&u.render,y=(u=V.contextType)&&s[u.__c],x=u?y?y.props.value:u.__:s,(f=n.__c)?(e.__c=f,2&f.__g&&(f.__g|=1)):(A?e.__c=f=new V(z,x):(e.__c=f=new yn(z,x),f.constructor=V,f.render=Ba),y&&y.sub(f),f.state||(f.state={}),f.__n=s,f.__g|=8,f.__h=[],f.__k=[]),A&&(f.__s||(f.__s=f.state),V.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=An({},f.__s)),An(f.__s,V.getDerivedStateFromProps(z,f.__s)))),E=f.props,D=f.state,f.__v=e,n.__c){if(z!==E&&A&&!V.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(z,x),e.__v==n.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(z,f.__s,x)===!1){e.__v!=n.__v&&(f.props=z,f.state=f.__s,f.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(C){C&&(C.__=e)}),Mo.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&c.push(f),d=Pn(n);break e}f.componentWillUpdate&&f.componentWillUpdate(z,f.__s,x),A&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(E,D,N)})}else A&&!V.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),A&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=x,f.props=z,f.__P=t,f.__g&=-5,K=he.__r,I=A?1:25;do f.__g&=-9,K&&K(e),u=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&--I);A&&(Mo.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(s=An({},s,f.getChildContext())),A&&n.__c&&f.getSnapshotBeforeUpdate&&(N=f.getSnapshotBeforeUpdate(E,D)),be=u&&u.type===Pt&&u.key==null?u.props.children:u,z.__P&&(u=d,a=(t=z.__P).namespaceURI,h=i=null,n.props&&n.props.__P!=t&&(n.__k.some(function(C){C&&Xo(C,C)}),n.__k=null),d=n.__k&&Pn(n,0)),d=xr(t,be,e,n,s,a,i,c,d,h,v),z.__P&&(e.__e=null,d=u),e.__u&=-161,b&&b.some(Bn),f.__h.length&&c.push(f),1&f.__g&&(f.__g&=-4)}catch(C){if(c.length=w,e.__v=null,h||i)if(C&&C.then){if(e.__u|=128|h,i){for(~(ce=i.indexOf(d||void 0))||(ce=i.length);(_e=i[ce-1])&&_e.nodeType==8;)ce--;for(;ce<i.length;ce++)if(_e=i[ce])if(i[ce]=null,oe){if(_e==ie)break}else{if(_e.nodeType!=8)break;_e.data.startsWith("$s")&&(ie=wo(oe=_e))}}if(!oe){for(;d&&d.nodeType==8&&d.nextSibling;)d=d.nextSibling;oe=d}(u=wo(oe=e.__c.__z||(e.__c.__z=oe)))?(e.__e=oe,d=u):e.__e=d,d=d&&d.nextSibling}else i&&i.some(Bn);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(me){me&&(me.__=e)}),C&&C.then||Sr(e),(u=n.__c)&&u.__v!=e&&((e.__c=u).__v=e),he.__e(C,e,n)}}else d=e.__e=La(n.__e,e,n,s,a,i,c,h,v,t);return(u=he.diffed)&&u(e),d}function wo(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Sr(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Sr))}function Er(t,e,n){for(var s=0;s<n.length;)$o(n[s++],n[s++],n[s++]);he.__c&&he.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(i){i.call(a)})}catch(i){he.__e(i,a.__v)}})}function La(t,e,n,s,a,i,c,d,h,v){var u,b,w,f,E,D,N,z,A=n.props||xo,y=e.props,x=e.type;if(x=="svg"?a="http://www.w3.org/2000/svg":x=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i){for(u=0;u<i.length;u++)if((E=i[u])&&(x?E.localName==x:E.nodeType==3)){t=E,i[u]=null;break}}if(!t){if(z=v.ownerDocument||document,!x)return z.createTextNode(y);t=z.createElementNS(a,x,y.is?y:v),d&&(he.__m&&he.__m(e,i),d=!1),i=null}if(x){if(v=x=="template"&&t.content||t,i=x=="textarea"&&y.defaultValue!=null?null:i&&Uo.call(v.childNodes),!d&&i)for(A={},u=0;u<t.attributes.length;u++)A[(E=t.attributes[u]).name]=E.value;for(u in A)E=A[u],u=="dangerouslySetInnerHTML"?w=E:u=="children"||u in y||u=="value"&&"defaultValue"in y||u=="checked"&&"defaultChecked"in y||_o(t,u,null,E,a);for(u in y)E=y[u],u=="children"?f=E:u=="dangerouslySetInnerHTML"?b=E:u=="value"?D=E:u=="checked"?N=E:d&&typeof E!="function"||A[u]===E||_o(t,u,E,A[u],a);b?(d||w&&(b.__html==w.__html||b.__html==t.innerHTML)||(t.innerHTML=b.__html),e.__k=[]):(w&&(t.textContent=""),(x=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&ka.test(x))&&(a="http://www.w3.org/1999/xhtml"),xr(v,f,e,n,s,a,i,c,i?i[0]:n.__k&&Pn(n,0),d,h),i&&i.some(Bn)),d&&x!="textarea"||(u="value",x=="progress"&&D==null?t.removeAttribute(u):D==null||D===t[u]&&(x!="progress"||D)||_o(t,u,D,A[u],a),u="checked",N!=null&&N!=t[u]&&_o(t,u,N,A[u],a))}else A===y||d&&t.data==y||(t.data=y);return t}function $o(t,e,n,s){try{typeof t=="function"?e?e.__x=t(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(a){he.__e(a,n)}}function Xo(t,e,n){var s,a,i,c;if(he.unmount&&he.unmount(t),!(s=t.ref)||s.current&&s.current!=t.__e||$o(s,null,e,t),s=t.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(d){he.__e(d,e)}s.__P=s.__n=null}if(s=t.__k)for(c=0;c<s.length;c++)s[c]&&Xo(s[c],e,typeof t.type!="function"||n&&!t.props.__P);n||((s=t.__c)&&(s=s.__z)&&(a=wo(s,i=[]))&&(s==t.__e&&i.some(Bn),Bn(a),Bn(s)),Bn(t.__e)),t.__e=t.__c=t.__=null}function Ba(t,e,n){return this.constructor(t,n)}function Xn(t,e){var n,s,a,i;he.__&&he.__(t,e),e.nodeType==9&&(e=e.documentElement),s=(n=t&&32&t.__u)?null:e.__k,e.__k=so(Pt,{children:[t]}),a=[],i=[],Wo(e,e.__k,s||xo,xo,e.namespaceURI,s?null:e.firstChild?Uo.call(e.childNodes):null,a,s?s.__e:e.firstChild,n,i),Er(a,e.__k,i),e.__k.props.children=null}he={__e:function(t,e,n,s){for(var a,i,c;e=e.__;)if((a=e.__c)&&(e=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((c=(i=a.constructor)&&i.getDerivedStateFromError)&&a.setState(i.getDerivedStateFromError(t)),a.componentDidCatch&&(a.componentDidCatch(t,s||{}),c=1),c&&8&a.__g)return void(a.__g|=2)}catch(d){t=d}}throw yo=0,t}},_r=0,Sa=function(t){return t!=null&&t.constructor===io},yn.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=An({},this.state)),typeof t=="function"&&(t=t(An({},n),this.props)),t&&(An(n,t),this.__v&&(e&&this.__k.push(e),gr(this)))},yn.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),gr(this))},yn.prototype.render=Pt,wn=[],yo=0,vr=function(t,e){return t.__v.__b-e.__v.__b},vo=Symbol(),wr=/(PointerCapture)$|Capture$/i,Io=0,Go={},Ea=0;var Pr,Nn,kr,Aa=Object.is,Vo=0,Nr=[],So=[],ut=he,Tr=ut.__r,Rr=ut.diffed,Cr=ut.__c,Lr=ut.unmount;function Fr(t){var e=Pr++;ut.__h&&ut.__h(Nn,e,Vo||t),Vo=0;var n=Nn.__H||(Nn.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function dn(t,e){var n=Fr(3);!ut.__s&&Gr(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,Nn.__H.__h.push(n))}function Rt(t){return Vo=5,Dr(function(){return{current:t}},[])}function Dr(t,e){var n=Fr(7);return Gr(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function Or(t){for(var e,n=[],s=function(){try{uo(e)}catch(a){t?ut.__e(a,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw a},n.push(e))}};e=So.shift();)s();So=n}function Pa(){var t;do for(Or(1);t=Nr.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(uo),e.__h.some(qo),e.__h=[]}catch(n){e.__h=[],ut.__e(n,t.__v)}}while(So.length)}ut.__k=Or,ut.__r=function(t){Tr&&Tr(t);var e=t.__c,n=e.__H;n&&(Nn==e?e.__h=[]:(n.__h.some(uo),n.__h.some(qo)),n.__h=[],n.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),Nn=e,Pr=0},ut.diffed=function(t){Rr&&Rr(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Ar(Nr.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),Nn=null},ut.__c=function(t,e){e.some(function(n){try{n.__h.some(uo),n.__h=n.__h.filter(function(s){return!s.__||qo(s)})}catch(s){n.__h=[function(){throw s}]}}),Cr&&Cr(t,e)},ut.unmount=function(t){Lr&&Lr(t);var e,n,s=t.__c;s&&s.__H&&(s.__H.__.some(function(a){try{if(a.__P&&a.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}a.__P=n,Ar(So.push(a))}else uo(a)}catch(i){e=i}}),s.__H=void 0,e&&ut.__e(e,s.__v))};var Br=typeof requestAnimationFrame=="function";function Na(t){var e=function(){clearTimeout(n),Br&&cancelAnimationFrame(s),setTimeout(t)},n=setTimeout(e,35),s=Br&&requestAnimationFrame(e)}function Ar(t){t!=1&&kr==ut.requestAnimationFrame||((kr=ut.requestAnimationFrame)||Na)(Pa)}function uo(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function qo(t){t.__c=t.__()}function Gr(t,e){return!t||t.length!=e.length||e.some(function(n,s){return!Aa(n,t[s])})}var Ir=Object.assign;var Ia=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var za=Symbol.for("react.element"),Ua=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ha=/[A-Z0-9]/g,Wa=typeof document<"u";var $a=function(t){return/fil|che|rad/.test(t)};yn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(yn.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var zr=he.event;he.event=function(t){return zr&&(t=zr(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Xa={configurable:!0,get:function(){return this.class}},Ur=he.vnode;he.vnode=function(t){if(typeof t.type=="string")(function(s){var a=s.props,i=s.type,c={},d=i.indexOf("-")==-1;for(var h in a){var v=a[h];if(!(h=="value"&&"defaultValue"in a&&v==null||Wa&&h=="children"&&i=="noscript"||h=="class"||h=="className")){if(h=="style"&&v&&v.constructor==Object){var u=void 0;for(var b in v)typeof v[b]!="number"||Ia.test(b)||(u||(u=v=Ir({},v)),v[b]+="px")}else if(h=="defaultValue"&&"value"in a&&a.value==null)h="value";else if(h=="download"&&v===!0)v="";else if(h=="translate"&&v==="no")v=!1;else if(h[0]=="o"&&h[1]=="n"){var w=h.toLowerCase();w=="ondoubleclick"?h="ondblclick":w!="onchange"||i!="input"&&i!="textarea"||$a(a.type)?w=="onfocus"?h="onfocusin":w=="onblur"&&(h="onfocusout"):w=h="oninput",w=="oninput"&&c[h=w]&&(h="oninputCapture")}else d&&h!="children"&&Ua.test(h)?h=h.replace(Ha,"-$&").toLowerCase():v===null&&(v=void 0);c[h]=v}}i=="select"&&(function(f,E){var D=E.defaultValue!=null?E.defaultValue:E.multiple&&Array.isArray(E.value)?E.value:null;D!=null&&(E.value=Ho(f.children).forEach(function(N){N.props.selected=E.multiple?D.indexOf(N.props.value)!=-1:D==N.props.value}))})(a,c),a.class&&!a.className?(c.class=a.class,Object.defineProperty(c,"className",Xa)):a.className&&(c.class=c.className=a.className),s.props=c})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=Ir({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=za,Ur&&Ur(t)};var Va=["TopLeft","TopRight","BottomRight","BottomLeft"];function Hr(t,e,n){let s=t.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,n/2);let a=t.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===t.borderTopRightRadius&&a===t.borderBottomRightRadius&&a===t.borderBottomLeftRadius?Math.min(parseFloat(a)||0,e/2,n/2):Va.map(i=>{let[c="0",d=c]=t[`border${i}Radius`].split(" ");return{x:Math.max(0,Fn(c,e)),y:Math.max(0,Fn(d,n))}})}var Jr=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),qa=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(n=>({x:Math.max(0,n.x-e),y:Math.max(0,n.y-e)})),fo=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function fn(t,e){let n=[],s=0,a=0;for(let i=0;i<t.length;i++){let c=t[i];c==="("?s++:c===")"?s--:c===e&&s===0&&(n.push(t.slice(a,i)),a=i+1)}return n.push(t.slice(a)),n.map(i=>i.trim()).filter(Boolean)}var Fn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Vn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?Fn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Jo(t,e,n){let[s,a,i,c]=fn(t," ");return c?[s==="right"?e-Vn(a,e):Vn(a,e),i==="bottom"?n-Vn(c,n):Vn(c,n)]:((s==="top"||s==="bottom"||a==="left"||a==="right")&&([s,a]=[a,s]),[Vn(s,e),Vn(a,n)])}var Wr=new WeakMap;function Yn(t,e=""){let n=Wr.get(t);if(n&&n.key===e)return n.ok;let s=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let i=a.getContext("2d",{willReadFrequently:!0});i&&(i.drawImage(t,0,0,1,1),i.getImageData(0,0,1,1),s=!0)}catch{}return Wr.set(t,{key:e,ok:s}),s}var Yo=new WeakMap;function Zo(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=Yo.get(t);if(!n){let s=n=new Set;Yo.set(t,s),t.addEventListener("load",()=>{Yo.delete(t),s.forEach(a=>a())},{once:!0})}return n.add(e),!1}var Ya=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Eo=new Map;function Zr(t){let e=Eo.get(t);return e||(Eo.size>200&&Eo.clear(),e=new Image,Ya(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Eo.set(t,e)),e}function $r(t,e,n,s,a,i,c){let d=c.objectFit,h=a.w,v=a.h;if(d!=="fill"){let f=Math.min(a.w/n,a.h/s),E=d==="cover"?Math.max(a.w/n,a.h/s):d==="none"?1:d==="scale-down"?Math.min(1,f):f;h=n*E,v=s*E}let[u,b]=Jo(c.objectPosition,a.w-h,a.h-v),w=Jr(i)||h>a.w+.5||v>a.h+.5;w&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,i),t.clip()),t.drawImage(e,a.x+u,a.y+b,h,v),w&&t.restore()}var Xr=new WeakMap,Vr=!1;function ja(t,e,n,s,a,i){if(Vr)return;let c=`${n}|${i}|${Math.round(s.w)}x${Math.round(s.h)}`,d=Xr.get(e);if(!d||d.key!==c){let h=e.cloneNode(!0),v=[e,...e.querySelectorAll("*")],u=[h,...h.querySelectorAll("*")];v.forEach((w,f)=>{let E=getComputedStyle(w),D=u[f];D.removeAttribute("class"),D.style.fill=E.fill,D.style.stroke=E.stroke,D.style.animation="none"}),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(s.w)),h.setAttribute("height",String(s.h)),h.style.color=n;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,d={key:c,image:b},Xr.set(e,d)}Zo(d.image,a)&&(Yn(d.image)?t.drawImage(d.image,s.x,s.y,s.w,s.h):Vr=!0)}function qr(t,e){let n=[];for(let s of t){let a=fn(s," "),i=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)i.unshift(a.pop());if(!a.length)continue;let c=a.join(" ").replace(/currentcolor/gi,e);i.length||n.push({color:c,at:null,px:!1});for(let d of i)n.push({color:c,at:parseFloat(d),px:d.endsWith("px")})}return n.length>1?n:null}function Qr(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!s)return null;let a=!!s[1],i=fn(s[3],","),c=i[0]??"",d=c.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),h=d===""&&c!=="";if(s[2]==="linear"){let E=Math.PI,D="",N=h;if(/^to\s/.test(d)){let A=/top/.test(d)?"t":/bottom/.test(d)?"b":"",y=/left/.test(d)?"l":/right/.test(d)?"r":"";A&&y?D=A+y:E={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[A||y]??Math.PI,N=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(d)){let A=parseFloat(d);E=d.endsWith("turn")?A*Math.PI*2:d.endsWith("grad")?A*Math.PI/200:d.endsWith("rad")?A:A*Math.PI/180,N=!0}let z=qr(N?i.slice(1):i,e);return z&&{kind:"linear",repeating:a,stops:z,angle:E,corner:D}}let v=h||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(d),[u="",b="center"]=v?d.split(/\s*\bat\s+/):[],w=u.match(/-?[\d.]+(px|%)/g)??[],f=qr(v?i.slice(1):i,e);return f&&{kind:"radial",repeating:a,stops:f,circle:/circle/.test(u)||w.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:w,at:b}}var ko=new Map;function Ka(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,s=ko.get(n);return s||(ko.size>300&&ko.clear(),s=fn(e,",").map(a=>Qr(a,t.color)),ko.set(n,s)),s}function Yr(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function jr(t,e,n,s=1){let a=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let u=1;u<a.length;u++){if(a[u]===null){let b=u;for(;a[b]===null;)b++;let w=a[u-1],f=Math.max(a[b],w);for(let E=u;E<b;E++)a[E]=w+(f-w)*(E-u+1)/(b-u+1)}a[u]=Math.max(a[u],a[u-1])}let i=[];t.forEach((u,b)=>{let w=a[b],f=t[b-1],E=t[b+1],D=!fo(u.color),N=D&&!!f&&fo(f.color),z=D&&!!E&&fo(E.color);N&&i.push([w,Yr(f.color)]),z&&i.push([w,Yr(E.color)]),!N&&!z&&i.push([w,u.color])});let c=i[0][0],d=i[i.length-1][0],h=d-c;if(n&&h>1e-4){let u=Math.floor(-c/h),b=Math.ceil((s-c)/h)-u;if(b>200)return null;let w=i;i=[];for(let f=u;f<u+b;f++)for(let[E,D]of w)i.push([E+f*h,D]);c+=u*h,d=c+b*h}let v=Math.max(d-c,.02/Math.max(e,1e-6));return{from:c,to:c+v,stops:i.map(([u,b])=>[Math.min(1,Math.max(0,(u-c)/v)),b])}}function ea(t,e,n,s){if(e.kind==="linear"){let E=e.angle;if(e.corner){let I=Math.atan2(s,n);E={tr:I,br:Math.PI-I,bl:Math.PI+I,tl:-I}[e.corner]??I}let D=Math.sin(E),N=Math.cos(E),z=Math.abs(n*D)+Math.abs(s*N),A=jr(e.stops,z,e.repeating);if(!A)return;let y=I=>n/2+D*z*(I-.5),x=I=>s/2-N*z*(I-.5),K=t.createLinearGradient(y(A.from),x(A.from),y(A.to),x(A.to));for(let[I,be]of A.stops)K.addColorStop(I,be);t.fillStyle=K,t.fillRect(0,0,n,s);return}let[a,i]=Jo(e.at,n,s),c=[Math.abs(a),Math.abs(n-a)],d=[Math.abs(i),Math.abs(s-i)],h=e.extent.startsWith("closest")?Math.min:Math.max,v=h(...c),u=h(...d);if(e.size.length?(v=Fn(e.size[0],n),u=e.size[1]?Fn(e.size[1],s):v):e.circle?v=u=e.extent.endsWith("corner")?Math.hypot(v,u):h(v,u):e.extent.endsWith("corner")&&(v*=Math.SQRT2,u*=Math.SQRT2),v<.01||u<.01)return;let b=jr(e.stops,v,e.repeating,Math.hypot(Math.max(...c)/v,Math.max(...d)/u));if(!b)return;let w=Math.max(0,v*b.from),f=t.createRadialGradient(0,0,w,0,0,Math.max(v*b.to,w+.001));for(let[E,D]of b.stops)f.addColorStop(E,D);t.save(),t.translate(a,i),t.scale(1,u/v),t.fillStyle=f,t.fillRect(-a,-i*v/u,n,s*v/u),t.restore()}function Ja(t,e,n,s,a){let i=Ka(e),c=fn(e.backgroundSize,","),d=fn(e.backgroundPosition,","),h=fn(e.backgroundRepeat,",");for(let v=i.length-1;v>=0;v--){let u=i[v];if(!u)continue;let b=null,w=n.w,f=n.h;if(u.kind==="url"){if(b=Zr(u.src),!Zo(b,a)||!Yn(b))continue;w=b.naturalWidth,f=b.naturalHeight}let E=c[v%c.length]??"auto";if(E==="cover"||E==="contain"){let V=(E==="cover"?Math.max:Math.min)(n.w/w,n.h/f);w*=V,f*=V}else{let[V="auto",C="auto"]=fn(E," "),me=w/f;V!=="auto"&&(w=Fn(V,n.w)),C!=="auto"&&(f=Fn(C,n.h)),b&&V!=="auto"&&C==="auto"&&(f=w/me),b&&V==="auto"&&C!=="auto"&&(w=f*me)}if(!(w>=.5&&f>=.5))continue;let[D,N]=Jo(d[v%d.length]??"0% 0%",n.w-w,n.h-f),z=h[v%h.length]??"repeat",[A,y=A]=z.split(" "),x=z!=="repeat-y"&&A!=="no-repeat",K=z!=="repeat-x"&&y!=="no-repeat",I=n.x+D,be=n.y+N,oe=x?Math.floor((s.x-I)/w):0,ie=x?Math.floor((s.x+s.w-I-.01)/w):0,ce=K?Math.floor((s.y-be)/f):0,_e=K?Math.floor((s.y+s.h-be-.01)/f):0;if(!((ie-oe+1)*(_e-ce+1)>400))try{for(let V=ce;V<=_e;V++)for(let C=oe;C<=ie;C++)t.save(),t.translate(I+C*w,be+V*f),b?t.drawImage(b,0,0,w,f):ea(t,u,w,f),t.restore()}catch{t.restore()}}}function Za(t,e,n,s,a,i,c,d){let h=e.textContent??"",v=h.replace(/\s+/g," ").trim();if(!v)return;d.selectNodeContents(e);let u=[...d.getClientRects()].filter(y=>y.width>.5);if(!u.some(c))return;let b=n.textTransform;b==="uppercase"?v=v.toLocaleUpperCase(i):b==="lowercase"?v=v.toLocaleLowerCase(i):b==="capitalize"&&(v=v.replace(/(^|\s)(\S)/g,(y,x,K)=>x+K.toUpperCase()));let w=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=w?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let f=t.measureText("Hg\u0130\u015F"),E=f.fontBoundingBoxAscent,D=f.fontBoundingBoxDescent,N=t.measureText(" ").width,z=v.split(" "),A=0;u.forEach((y,x)=>{let K="";if(x===u.length-1)K=z.slice(A).join(" ");else for(;A<z.length;){let oe=K?`${K} ${z[A]}`:z[A];if(K&&t.measureText(oe).width>y.width+1)break;K=oe,A++}if(!K||!c(y))return;let I=x===0&&!w&&/^\s/.test(h)&&y.width-t.measureText(K).width>N*.5?N:0,be=y.top-a+(y.height-(E+D))/2+E;t.fillText(K,y.left-s+I,be)})}var on;function Qa(t,e,n,s){let a=t.getTransform(),i=a.a,c=a.d,d=Math.max(0,Math.floor(e.x*i+a.e)),h=Math.max(0,Math.floor(e.y*c+a.f)),v=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*i+a.e))-d,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*c+a.f))-h;if(v<1||u<1)return;let b=Math.ceil(s*i*3);on??(on=document.createElement("canvas")),on.width=v+2*b,on.height=u+2*b;let w=on.getContext("2d");w&&(w.imageSmoothingEnabled=!1,w.drawImage(t.canvas,d,h,v,u,b,b,v,u),w.drawImage(on,b,b,1,u,0,b,b,u),w.drawImage(on,b+v-1,b,1,u,b+v,b,b,u),w.drawImage(on,0,b,v+2*b,1,0,0,v+2*b,b),w.drawImage(on,0,b+u-1,v+2*b,1,0,b+u,v+2*b,b),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(d,h,v,u),t.filter=`blur(${s*i}px)`,t.drawImage(on,d-b,h-b),t.restore())}function es(t,e){let n=t.maskImage||t.webkitMaskImage;if(!n||n==="none"||!n.includes("gradient(")||fn(n,",").length!==1)return null;let s=t.maskSize||"auto",a=t.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(a))return null;let c=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?e.w:e.h,d=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(v,u,b,w)=>`${c*Number(u)/100+(b==="-"?-1:1)*Number(w)}px`);if(d.includes("calc("))return null;let h=Qr(d,t.color);return h&&h.kind!=="url"?h:null}var jo=[],co=0;function ts(t,e,n,s){let a=t.getTransform(),i=Math.max(0,Math.floor(e.x*a.a+a.e)),c=Math.max(0,Math.floor(e.y*a.d+a.f)),d=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a.a+a.e))-i,h=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*a.d+a.f))-c;if(d<1||h<1)return;let v=jo[co]??(jo[co]=[document.createElement("canvas"),document.createElement("canvas")]),u=v.map(f=>(f.width=d,f.height=h,f.getContext("2d"))),[b,w]=u;if(!b||!w)return void s();b.drawImage(t.canvas,i,c,d,h,0,0,d,h),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),co++;try{s()}finally{co--,t.restore()}w.drawImage(t.canvas,i,c,d,h,0,0,d,h);try{for(let[f,E]of[[b,"destination-out"],[w,"destination-in"]])f.globalCompositeOperation=E,f.setTransform(a.a,0,0,a.d,a.e-i+e.x*a.a,a.f-c+e.y*a.d),ea(f,n,e.w,e.h),f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(i,c,d,h),t.drawImage(v[0],i,c),t.globalCompositeOperation="lighter",t.drawImage(v[1],i,c),t.restore()}function ns(t,e){let n=t.position!=="static",s=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function os(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let D=new Path2D;return D.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),D}let s=/^inset\((.*)\)$/s.exec(t);if(!s)return null;let[a,i=""]=s[1].split(/\s+round\s+/),c=(D,N)=>D.endsWith("%")?parseFloat(D)/100*N:parseFloat(D)||0,d=a.trim().split(/\s+/),h=c(d[0],e.h),v=c(d[1]??d[0],e.w),u=c(d[2]??d[0],e.h),b=c(d[3]??d[1]??d[0],e.w),w=Math.max(0,e.w-b-v),f=Math.max(0,e.h-h-u),E=new Path2D;return E.roundRect(e.x+b,e.y+h,w,f,Math.min(i?c(i.trim().split(/\s+/)[0],Math.min(w,f)):0,w/2,f/2)),E}var rs=["Top","Right","Bottom","Left"],qn=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Kr=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Ko;function as(t){if(Ko?.of===t)return Ko.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Ko={of:t,is:e},e}function Qo(t,e,n){let{origin:s,region:a,pinnedIn:i,skip:c,onStale:d,cacheKey:h=document.documentElement.className,found:v}=n,u=s.left,b=s.top,w=[],f=y=>!a||y.right>a.left&&y.left<a.right&&y.bottom>a.top&&y.top<a.bottom,E=as(document.documentElement.lang),D=document.createRange(),N=(y,x,K=!1,I=getComputedStyle(y),be)=>{if(c?.(y))return;let oe=I.display;if(oe==="none"||I.visibility==="hidden")return;let ie=x*Number(I.opacity);if(ie<.01)return;let ce=K||y===e?"":I.position;if(ce==="fixed"||ce==="sticky"){w.push({element:y,opacity:x}),v?.pinned.push(y);return}let _e=()=>{let q=/flex|grid/.test(oe),te=[];if(I.contentVisibility==="hidden")return;let J=y instanceof HTMLDetailsElement&&!y.open?y.querySelector(":scope > summary"):void 0;for(let U of y.childNodes){if(J!==void 0&&U!==J)continue;if(!(U instanceof Element)){te.push({node:U,childStyle:null,layer:1,z:0});continue}let ne=getComputedStyle(U),le,Xe=ne.position;if(Xe!=="fixed"&&Xe!=="sticky"&&ne.display!=="contents"&&(le=U.getBoundingClientRect(),Kr(le)||!f(le)))continue;let[Ne,Ze]=ns(ne,q);te.push({node:U,childStyle:ne,layer:Ne,z:Ze,rect:le})}te.sort((U,ne)=>U.layer-ne.layer||U.z-ne.z);for(let{node:U,childStyle:ne,rect:le}of te)ne?N(U,ie,!1,ne,le):U.nodeType===Node.TEXT_NODE&&(t.globalAlpha=ie,Za(t,U,I,u,b,E,f,D))};if(oe==="contents"){_e();return}let V=be??y.getBoundingClientRect();if(Kr(V)||!f(V))return;if(v){if(K)v.touched=!0;else if(!v.loose){let q=y.style;v.loose=I.animationName!=="none"||I.backgroundImage!=="none"&&I.backgroundAttachment.includes("fixed")||!!q&&!!(q.transform||q.translate||q.rotate||q.scale)}}let C={x:V.left-u,y:V.top-b,w:V.width,h:V.height},me=os(I.clipPath,C);me&&(t.save(),t.clip(me));try{let q=es(I,C);q?ts(t,C,q,()=>A(y,I,V,C,ie,_e,oe==="inline")):A(y,I,V,C,ie,_e,oe==="inline")}finally{me&&t.restore()}},z=(y,x,K)=>{let I=y.backgroundClip!=="text",be=I?y.backgroundColor:"";if(I&&fo(be)&&(t.beginPath(),t.roundRect(x.x,x.y,x.w,x.h,K()),t.fillStyle=be,t.fill()),I&&y.backgroundImage!=="none"){let oe={...x};a&&(oe.x=Math.max(x.x,a.left-u),oe.y=Math.max(x.y,a.top-b),oe.w=Math.min(x.x+x.w,a.right-u)-oe.x,oe.h=Math.min(x.y+x.h,a.bottom-b)-oe.y);let ie=y.backgroundAttachment.includes("fixed")?{x:-u,y:-b,w:innerWidth,h:innerHeight}:x;t.save(),t.beginPath(),t.roundRect(x.x,x.y,x.w,x.h,K()),t.clip(),Ja(t,y,ie,oe,d),t.restore()}if(y.borderWidth!=="0px"){let oe=rs.map(te=>({width:parseFloat(y[`border${te}Width`])||0,line:y[`border${te}Style`],color:y[`border${te}Color`]})),[ie,ce,_e,V]=oe.map(te=>te.width),C=oe.every(te=>te.width===ie&&te.line===oe[0].line&&te.color===oe[0].color),me=[[x.x,x.y],[x.x+x.w,x.y],[x.x+x.w,x.y+x.h],[x.x,x.y+x.h]],q=[[x.x+V,x.y+ie],[x.x+x.w-ce,x.y+ie],[x.x+x.w-ce,x.y+x.h-_e],[x.x+V,x.y+x.h-_e]];oe.forEach(({width:te,line:J,color:U},ne)=>{if(!(!(te>0)||J==="none"||!fo(U)||C&&ne>0)){if(t.save(),t.beginPath(),C)t.roundRect(x.x+te/2,x.y+te/2,x.w-te,x.h-te,qa(K(),te/2));else{let[le,Xe,Ne,Ze]=[me[ne],me[(ne+1)%4],q[(ne+1)%4],q[ne]];Jr(K())&&(t.roundRect(x.x,x.y,x.w,x.h,K()),t.clip(),t.beginPath());for(let[gt,xt]of[qn(le,Ze),qn(Xe,Ne),qn(Ne,Xe),qn(Ze,le)])t.lineTo(gt,xt);t.clip(),t.beginPath();let Ie=[(le[0]+Ze[0])/2,(le[1]+Ze[1])/2],zt=[(Xe[0]+Ne[0])/2,(Xe[1]+Ne[1])/2];t.moveTo(...qn(Ie,zt)),t.lineTo(...qn(zt,Ie))}t.lineWidth=te,t.strokeStyle=U,t.setLineDash(J==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},A=(y,x,K,I,be,oe,ie)=>{let ce,_e=()=>ce??(ce=Hr(x,K.width,K.height)),V=/blur\(([\d.]+)px\)/.exec(x.backdropFilter);V&&Qa(t,I,_e(),Number(V[1])),t.globalAlpha=be;let C=ie?y.getClientRects():void 0;if(C&&C.length>1){let q=(x.boxDecorationBreak||x.getPropertyValue("-webkit-box-decoration-break"))==="clone",te=x.direction==="rtl",J=0;for(let ne of C)J+=ne.width;let U=0;for(let ne of C){let le={x:ne.left-u,y:ne.top-b,w:ne.width,h:ne.height};t.save(),t.beginPath(),t.rect(le.x,le.y,le.w,le.h),t.clip(),q||(le.x-=te?J-U-ne.width:U,le.w=J),U+=ne.width;let Xe;z(x,le,()=>Xe??(Xe=Hr(x,le.w,le.h))),t.restore()}}else z(x,I,_e);if(y instanceof SVGSVGElement){ja(t,y,x.color,I,d,h);return}if(y instanceof HTMLCanvasElement){y.width&&y.height&&Yn(y)&&t.drawImage(y,I.x,I.y,I.w,I.h);return}if(y instanceof HTMLImageElement){let q=y.currentSrc||y.src;if(!q)return;let te=y.complete&&y.naturalWidth&&Yn(y,q)?y:Zr(q);Zo(te,d)&&Yn(te,q)&&$r(t,te,te.naturalWidth,te.naturalHeight,I,_e(),x);return}if(y instanceof HTMLVideoElement){y.readyState>=2&&y.videoWidth&&Yn(y,y.currentSrc)&&$r(t,y,y.videoWidth,y.videoHeight,I,_e(),x);return}let me=y!==e&&x.overflow!=="visible"&&y!==document.body&&y!==document.documentElement;me&&(t.save(),t.beginPath(),t.roundRect(I.x,I.y,I.w,I.h,_e()),t.clip()),oe(),me&&t.restore()};N(e,1);for(let y=0;y<w.length;y++){if(i){let x=w[y].element.getBoundingClientRect();if(!(x.right>i.left&&x.left<i.right&&x.bottom>i.top&&x.top<i.bottom))continue}N(w[y].element,w[y].opacity,!0)}t.globalAlpha=1}function To(t,e,n,s,a){Qo(t,e,{...a,origin:n,region:{left:n.left-s,top:n.top-s,right:n.left+n.width+s,bottom:n.top+n.height+s}})}function Ye(t,e,{omega:n,zeta:s},a){let i=t.x-e;if(s>.9995){let h=t.v+n*i,v=Math.exp(-n*a);t.x=e+(i+h*a)*v,t.v=(t.v-n*h*a)*v}else{let h=n*Math.sqrt(1-s*s),v=(t.v+s*n*i)/h,u=Math.exp(-s*n*a),b=Math.cos(h*a),w=Math.sin(h*a),f=(i*b+v*w)*u;t.x=e+f,t.v=u*h*(v*b-i*w)-s*n*f}let c=Math.max(1,Math.abs(e)),d=Math.abs(t.x-e)<5e-4*c&&Math.abs(t.v)<.005*c;return d&&(t.x=e,t.v=0),!d}var ho={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ge={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},tr={...ho,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},ss={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ta={...ho,stack:3.5,hold:.5},Vs={...tr,stack:ta.stack,hold:ta.hold},mt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},pt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ke={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},It={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function nr(t){return It.on?Math.min(Math.max(It.reach*t,It.reachMin),Math.max(It.reachMin,It.reachMax)):0}var Kt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},er=new WeakSet;var ra=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function na(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var Se=(t,e,n)=>t+(e-t)*n,j=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),jt=(t,e,n)=>{let s=j((n-t)/(e-t));return s*s*(3-2*s)},Dn=(t,e,n)=>[Se(t[0],e[0],n),Se(t[1],e[1],n),Se(t[2],e[2],n)],aa=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,is=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Co(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(is(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var jn=120,oa=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],ls=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,us=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,cs=`#version 300 es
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
`;function ds(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let n=(o,r)=>{let m=e.createShader(o);return m?(e.shaderSource(m,r),e.compileShader(m),m):null},s=n(e.VERTEX_SHADER,ls),a=n(e.FRAGMENT_SHADER,cs),i=e.createProgram();if(!s||!a||!i)return null;if(e.attachShader(i,s),e.attachShader(i,a),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){for(let o of[s,a])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let c=e.getAttribLocation(i,"a");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);let d=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},h=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},v=o=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),h(o),o&&e.generateMipmap(e.TEXTURE_2D),r},u=d(),b=(o,r,m,p)=>o.tex&&o.w===r&&o.h===m?(e.bindTexture(e.TEXTURE_2D,o.tex),!1):(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),h(p),e.texStorage2D(e.TEXTURE_2D,p?Math.floor(Math.log2(Math.max(r,m)))+1:1,e.RGBA8,r,m),o.w=r,o.h=m,!0),w=(o,r,m,p)=>{let M=r.width,_=r.height;if(b(o,M,_,m)&&(p=null),p&&u.ctx){let l=Math.min(M,Math.max(u.canvas.width,p.w)),S=Math.min(_,Math.max(u.canvas.height,p.h));(u.canvas.width!==l||u.canvas.height!==S)&&(u.canvas.width=l,u.canvas.height=S),p={x:Math.min(p.x,M-l),y:Math.min(p.y,_-S),w:l,h:S};let P=u.ctx;P.globalCompositeOperation="copy",P.imageSmoothingEnabled=!1,P.drawImage(r,p.x,p.y,p.w,p.h,0,0,p.w,p.h),e.texSubImage2D(e.TEXTURE_2D,0,p.x,_-p.y-p.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else p=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return m&&e.generateMipmap(e.TEXTURE_2D),p??null},f=d(),E=d();if(!f.ctx||!E.ctx)return null;let D=12,N=new Map,z=0,A=(o,r)=>{let m=d();return m.canvas.width=o,m.canvas.height=r,m},y=(o,r,m,p)=>{let M=`${o}x${r}|${m}x${p}`,_=N.get(M);if(!_){if(N.size>=D){let l="",S=1/0;for(let[H,Q]of N)Q.used<S&&([l,S]=[H,Q.used]);let P=N.get(l);for(let H of P?[P.back,P.front]:[])H&&(H.canvas.width=H.canvas.height=0);N.delete(l)}N.set(M,_={back:A(o,r),front:null,used:0})}return m&&!_.front&&(_.front=A(m,p)),_.used=++z,_},x={most:2},K=(o,r)=>{let m=o.refraction;if(!m||o.blob?.material||j(m.blurMix??1)<1)return 0;let p=Math.max(0,m.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*r;return p>0?j(Math.floor(Math.log2(p*.8)-.5),0,x.most):0},I=new Map,be=d();if(!be.ctx)return null;let oe=[],ie=new Map,ce=.5,_e=new Set,V=.25,C=2,me=document.createElement("canvas"),q=me.getContext("2d",{willReadFrequently:!0}),te=o=>{if(!q)return null;let r=Math.max(1,Math.round(o.width*V)),m=Math.max(1,Math.round(o.height*V));return(me.width<r||me.height<m)&&(me.width=Math.max(me.width,r),me.height=Math.max(me.height,m)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(o,0,0,o.width,o.height,0,0,r,m),q.getImageData(0,0,r,m).data},J=(o,r)=>{if(o.length!==r.length)return!0;for(let m=0;m<o.length;m++)if(Math.abs(o[m]-r[m])>C)return!0;return!1},U,ne=()=>{if(U!==void 0)return U;U=null;let o=n(e.FRAGMENT_SHADER,us),r=e.createProgram(),m=e.createFramebuffer();return!o||!r||!m||(e.attachShader(r,s),e.attachShader(r,o),e.bindAttribLocation(r,c,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(i),U={program:r,at:e.getUniformLocation(r,"uMix"),fbo:m,sure:!1})},le=o=>{[o.pic,o.next]=[o.next,o.pic],o.since=0},Xe=(o,r,m,p)=>{let M=ne();if(!M)return le(o);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,o.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,o.next.tex),e.activeTexture(e.TEXTURE2),b(o.pic,o.w,o.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,M.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o.pic.tex,0),!M.sure&&(M.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),U=null,le(o);e.viewport(0,0,o.w,o.h),e.useProgram(M.program),e.uniform4f(M.at,o.dx,o.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(i),e.viewport(0,0,m,p),e.generateMipmap(e.TEXTURE_2D)},Ne=400,Ze=2e3,Ie=!1,zt=!1,gt={back:v(!0),front:v(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,gt.front),e.activeTexture(e.TEXTURE0);let xt=120,je={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(i,"uBack"),0),e.uniform1i(e.getUniformLocation(i,"uFront"),1),e.uniform1i(e.getUniformLocation(i,"uAround"),2);let Jt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(i,"uFrostPic"),3);let Ue=e.getUniformLocation(i,"uFrostPass"),Ut=0,ve={tex:null,fbo:null,w:0,h:0,broken:!1},Zt=(o,r)=>{if(ve.broken)return!1;if(ve.tex&&ve.w>=o&&ve.h>=r)return!0;let m=Math.max(ve.w,o),p=Math.max(ve.h,r);return ve.tex&&e.deleteTexture(ve.tex),ve.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ve.tex),h(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,m,p),ve.fbo??(ve.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ve.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve.tex,0),ve.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ve.w=m,ve.h=p,!ve.broken},L=new Map,Nt=o=>(L.has(o)||L.set(o,e.getUniformLocation(i,o)),L.get(o)??null),Fe=[],Qe=[],Ct=[],T=(o,r,m,p,M)=>{Qe.push(o),Ct.push(m===void 0?1:p===void 0?2:M===void 0?3:4),Fe.push(r,m??0,p??0,M??0)},ye=new Map,Ft=()=>{for(let o=0;o<Qe.length;o++){let r=o*4,m=Fe[r],p=Fe[r+1],M=Fe[r+2],_=Fe[r+3],l=ye.get(Qe[o]);if(l&&l[0]===m&&l[1]===p&&l[2]===M&&l[3]===_)continue;l?[l[0],l[1],l[2],l[3]]=[m,p,M,_]:ye.set(Qe[o],l=[m,p,M,_]);let S=Nt(Qe[o]);Ct[o]===1?e.uniform1f(S,m):Ct[o]===2?e.uniform2f(S,m,p):Ct[o]===3?e.uniform3f(S,m,p,M):e.uniform4f(S,m,p,M,_)}},Mn=new WeakMap,rt=new Set,Qt=window.matchMedia("(prefers-reduced-motion: reduce)"),Dt=!1,en=document.createElement("canvas");en.width=en.height=1;let Mt=en.getContext("2d",{willReadFrequently:!0}),tn=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,R=new Map,$=o=>{if(!Mt)return[1,1,1,1];let r=tn.test(o)&&!/currentcolor/i.test(o),m=r?R.get(o):void 0;if(m)return[m[0],m[1],m[2],m[3]];let p=document.createElement("span");p.style.color=o,document.body.appendChild(p);let M=getComputedStyle(p).color;p.remove(),Mt.clearRect(0,0,1,1),Mt.fillStyle=M,Mt.fillRect(0,0,1,1);let[_,l,S,P]=Mt.getImageData(0,0,1,1).data;return r&&(R.size>400&&R.clear(),R.set(o,[_/255,l/255,S/255,P/255])),[_/255,l/255,S/255,P/255]},B={x:0,y:0,active:!1,moved:!1,mix:0},G={x:0,y:0,over:null,id:-1},Y=new Map,Me=!1,re=o=>o.canvas.parentElement,Ke=o=>!!o.blob&&Math.abs(G.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(G.y-(o.sy+o.blob.y))<=o.blob.hy,at=(o,r)=>{if((Math.abs(G.x-r.sx)>r.hx||Math.abs(G.y-r.sy)>r.hy)&&!Ke(r))return!1;if(r.free)return!0;let m=re(o);return!!m&&G.over instanceof Node&&m.contains(G.over)&&!m.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Lt=o=>{let r=re(o);for(let[m,p]of Y){let M=re(m);if(m!==o&&!p.free&&m.visible&&r&&M&&M!==r&&r.contains(M)&&at(m,p))return!1}return!0},ct=(o,r,m)=>{let p=Y.get(o);if(!p)return!1;let M=p.press||p.key,_=mt.on&&M?mt.press:0;if(m){let l=p.glow.x!==_;return p.glow.x=_,p.glow.v=0,l}return Ye(p.glow,_,M?{omega:2*Math.PI/Math.max(mt.rise,.01),zeta:j(1-mt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(mt.fade,.01),zeta:1},r)},xe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",st=new Map,De=(o,r=!1)=>{if(r)return{...De(o),...ss};if(o<=0)return ho;if(o>=1)return tr;let m={...ho};for(let p of Object.keys(m))m[p]=Se(ho[p],tr[p],o);return m},St=(o,r,m,p,M,_=!1,l=!1)=>{let S=re(o);if(!S)return null;let P=st.get(o);P||st.set(o,P={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let H=S.getBoundingClientRect();P.glow.x<.08&&(P.spread.x=P.spread.v=0),P.x=r===void 0?0:j(r-(H.left+H.width/2),-H.width/2,H.width/2),P.y=m===void 0?0:j(m-(H.top+H.height/2),-H.height/2,H.height/2),P.choice=!!p,P.halo=_,P.brief=l,P.height=(p??M??S).offsetHeight,P.small=p?0:1-jt(2,2.4,(M??S).offsetWidth/Math.max(P.height,1));let Q=De(P.small,P.brief);return P.level=Math.min(Math.max(P.glow.x,0)+(p?Q.select:1),Q.stack),P.hold=Q.hold,Te(),P},Ht=(o,r,m)=>{let p=st.get(o);if(!p)return!1;if(m){let H=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,H}let M=p.by!==-1||p.key||p.hold>0,_=p.hold>0;p.hold=Math.max(0,p.hold-r);let l=De(p.small,p.brief),S=Ye(p.glow,M?p.level:0,{omega:M?l.riseSpeed:l.fadeSpeed,zeta:1},r),P=Ye(p.spread,M||p.glow.x>.004?1:0,{omega:l.spreadSpeed,zeta:1},r);return _||S||P&&p.glow.x>.004},bt=o=>{let r=st.get(o);if(!r||r.glow.x<=.004)return;let m=De(r.small,r.brief),p=Math.max(.5,o.grow??1),M=j(r.spread.x),_=r.choice?m.selectReach+m.selectSpread*M:m.reach+m.spread*M;return{x:r.x/p,y:r.y/p,r:r.height*_,amount:Math.max(0,r.glow.x)*m.amount,blob:1,halo:r.halo?{around:"body",amount:m.halo}:void 0}},He=new Map,Wt=o=>{let r=He.get(o);return r||He.set(o,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},_t=(o,r)=>{let m=o.getBoundingClientRect();return{x:m.left+m.width/2-r.x.x,y:m.top+m.height/2-r.y.x}},Jn=(o,r)=>{r.by=null,o.held=!1},po=(o,r,m)=>{let p=He.get(o);if(!p&&o.grow===void 0)return!1;let M=re(o);if(!M)return!1;let _=p??Wt(o);_.by&&(o.pull!==!0||!ke.on)&&Jn(o,_);let l=1,S=1,P=!1;if(m)_.x.x=_.x.v=_.y.x=_.y.v=_.driftX=_.driftY=0;else if(_.by||_.x.x!==0||_.y.x!==0||_.x.v!==0||_.y.v!==0||_.driftX!==0||_.driftY!==0){let pe=Math.max(M.offsetWidth,1),ue=Math.max(M.offsetHeight,1),we=Math.max(pe,ue),Ce=we<=ke.smallUntil,Z=0,se=0,X=_.by;if(X){let Ae=_t(M,_),Ot=Ce?X.nowX-X.x-(Ae.x-X.cx):X.nowX-j(X.nowX,Ae.x-pe/2,Ae.x+pe/2),Vt=Ce?X.nowY-X.y-(Ae.y-X.cy):X.nowY-j(X.nowY,Ae.y-ue/2,Ae.y+ue/2),Gt=Ce?ke.smallReach+ke.smallReachPerPx*we:Math.min(ke.reachMax,ke.reach+ke.reachPerPx*we);Z=na(Ot,Gt,ke.resistance),se=na(Vt,Gt,ke.resistance),r>0&&(_.driftX+=((Ae.x-X.lastX)/r-_.driftX)*Math.min(1,r*ke.driftIn),_.driftY+=((Ae.y-X.lastY)/r-_.driftY)*Math.min(1,r*ke.driftIn)),X.lastX=Ae.x,X.lastY=Ae.y}else _.driftX=Math.abs(_.driftX)<1?0:_.driftX*Math.exp(-r*ke.driftOut),_.driftY=Math.abs(_.driftY)<1?0:_.driftY*Math.exp(-r*ke.driftOut);let Ee=X?{omega:2*Math.PI/(ke.follow+ke.followPerPx*X.size),zeta:1}:{omega:2*Math.PI/ke.release,zeta:1-ke.releaseBounce},tt=Ye(_.x,Z,Ee,r),nt=Ye(_.y,se,Ee,r),ot=Ce?ke.smallStretchMax:ke.stretchMax,ee=(Ae,Ot,Vt)=>Math.min(ot,ke.stretch*Math.abs(Ae.x)/Ot+ke.stretchPerSpeed*Math.abs(Ae.v)+ke.stretchPerDrift*Math.abs(Vt)),Ge=ee(_.x,pe,_.driftX),Xt=ee(_.y,ue,_.driftY);l=(1+Ge)/Math.sqrt(1+Xt),S=(1+Xt)/Math.sqrt(1+Ge),P=!!X||tt||nt||_.driftX!==0||_.driftY!==0}let H=Math.abs(_.x.x)>.01||Math.abs(_.y.x)>.01,Q=`${_.x.x.toFixed(3)}px`,ae=`${_.y.x.toFixed(3)}px`,g=H?_.own?`calc(${_.own[0]} + ${Q}) calc(${_.own[1]??"0px"} + ${ae})`:`${Q} ${ae}`:"",O=o.grow??1,W=Math.abs(l-1)<1e-4&&Math.abs(S-1)<1e-4,F=W?O===1?"":O.toFixed(4):`${(O*l).toFixed(5)} ${(O*S).toFixed(5)}`;(g!==_.moved||F!==_.scaled)&&(P=!0),g!==_.moved&&(M.style.translate=_.moved=g),F!==_.scaled&&(M.style.scale=_.scaled=F);let fe=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return fe.x=H?_.x.x:0,fe.y=H?_.y.x:0,fe.sx=W?1:l,fe.sy=W?1:S,P},Zn=o=>{let r=B.x-o.screenX,m=B.y-o.screenY,p=Math.hypot(r,m),M=o.cursorLight?B.mix:0;return{aim:M>0&&p>.5?Math.round(Math.atan2(m,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:M}},Qn=(o,r)=>{let m=mt.on&&r.pointerLight!==!1?j(o.glow.x):0;if(m<=0)return null;let p=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],M=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(r.hx,r.hy),_=j(mt.size*2*M,mt.sizeMin,Math.max(mt.sizeMin,mt.sizeMax));return[o.x,o.y,_,m*j(Se(mt.strengthDark,mt.strength,jt(.25,.6,p)))]},de=4,vt=Array.from({length:de},(o,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(m=>`${m}[${r}]`)),Je=Array.from({length:de},(o,r)=>`uNearPair[${r}]`),Be=vt[0].length*4+2,it=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*j((1-o.refraction.frost)/.4):0,wt=o=>{let r=o.reflection?j(o.reflection.height*ge.reach,ge.reachMin,Math.max(ge.reachMin,ge.reachMax)):0;return{deep:Math.max(.01,ge.depth)*Math.max(1,Math.min(o.hx,o.hy,r||1/0)),reach:it(o)>0&&o.reflection?r:0,soft:Math.max(0,ge.soft)*r}},Oe=new Map,rn=new Set,nn=!1,On=(o,r)=>{let m=re(o);if(!m||!r||r.width<2||r.height<2)return null;let p=r.scale&&r.scale>0?r.scale:1,M=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),_=r.refraction?(r.band??0)*r.unit:0;return{v:o,m:r,host:m,g:p,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*p,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*p,hy:Math.max(r.hy,.5*r.unit)*p,r:M*p,fr:Math.min(Math.max(M,_),Math.max(0,Math.min(r.hx,r.hy)-.5))*p,rest:jn*r.unit*p,du:r.unit*p}},Gn=o=>Number.parseInt(getComputedStyle(o).zIndex)||0,dt=(o,r,m,p,M)=>{let _=1/o.du,l=r.m,S=l.refraction,P=l.border?Math.max(0,l.borderWidth??1):0,H=l.border??l.color;M.push((r.x-o.sx)*_,(r.y-o.sy)*_,r.hx*_,r.hy*_),M.push(r.r*_,r.fr*_,Math.max(m*_,.001),Math.max(l.bevel,2)*r.du*_),M.push(l.color[0],l.color[1],l.color[2],S?j(S.frost):0),M.push(H[0],H[1],H[2],P>0?j(l.borderAlpha??1):0),M.push((S?.refract??0)*r.du*_,S?1:0,P*r.g*_,Zn(l).aim),M.push(l.shadow*l.strength,l.shadowSoftness*r.du*_,l.shadowOffset*r.du*_,r.du*_);let Q=wt(l),ae=it(o.m);M.push(Q.deep*r.g*_,Q.reach*r.g*_,Q.soft*r.g*_,ae>0?it(l)/ae:0);let g=l.glow??bt(r.v);g?M.push((r.sx+g.x*r.g-o.sx)*_,(r.sy+g.y*r.g-o.sy)*_,g.r*r.g*_,Math.max(0,g.amount)):M.push(0,0,1,0);let O=Y.get(r.v),W=O?Qn(O,l):null;W?M.push((r.sx+W[0]*r.g-o.sx)*_,(r.sy+W[1]*r.g-o.sy)*_,W[2]*r.g*_,W[3]):M.push(0,0,1,0);let[F,fe]=[Gn(o.host),Gn(r.host)];M.push((F!==fe?fe>F:o.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,p)},Bt=o=>{let r=[],m=new Set;for(let l of rt){if(l.button!==!0||!l.visible)continue;m.add(l);let S=o.get(l);S===void 0&&o.set(l,S=l.lens(!1));let P=On(l,S);P&&r.push(P)}rn=m;let p=new Set,M=new Set,_=new Set;for(let l of r){let S=[];for(let g of r){if(g===l||l.host.contains(g.host)||g.host.contains(l.host))continue;let O=nr(Math.min(l.rest,g.rest));if(O<=0)continue;let W=Math.max(Math.abs(g.x-l.x)-l.hx-g.hx,Math.abs(g.y-l.y)-l.hy-g.hy),F=O*(1-jt(.5,1,W/O));F>.05&&S.push({b:g,gap:W,k:F,join:(1-jt(O/4,O/2,W))*j(It.light)})}S.sort((g,O)=>g.gap-O.gap);let P=[],H=[];for(let{b:g,k:O,join:W}of S.slice(0,de))dt(l,g,O,W,P),H.push(g.host);let Q=Oe.get(l.v);((Q?.length??0)!==P.length||P.some((g,O)=>g!==Q[O]))&&p.add(l.v),P.length?(Oe.set(l.v,P),_.add(l.v)):Oe.delete(l.v);let ae=l.v.near??[];(ae.length!==H.length||H.some(g=>!ae.includes(g)))&&(l.v.near=H.length?H:void 0,M.add(l.v))}for(let l of[...Oe.keys()])_.has(l)||(Oe.delete(l),p.add(l));return{changed:p,regrouped:M}},an={grain:32,most:.85},In=(o,r,m,p,M,_)=>{let l=r.refraction;if(!l?.part||_||(l.blur??0)>0||(l.radial??0)>0||l.bezel&&l.bezel.depth>0||l.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||o.button===!0&&It.on&&Oe.get(o)?.length)return null;let S=r.unit,P=l.magnify>=0?1:1/(1+l.magnify),H=Math.max(r.hx,S/2)+2,Q=Math.max(r.hy,S/2)+2,ae=Math.abs(l.refract)*(1+.35*Math.abs(l.dispersion))*S,g=Math.max(l.blurCenter,l.blurEdge)+Math.log2(Math.max(S*m/2.27,.001)),O=2**(Math.ceil(Math.max(g,0))+2)+4,W=(we,Ce,Z)=>{let se=Math.max(0,Math.floor(j(we*m,0,Z)-O)),X=Math.min(Z,Math.ceil(j(Ce*m,0,Z)+O)),Ee=Math.min(Z,Math.ceil((X-se)/an.grain)*an.grain);return[Math.max(0,Math.min(se,Z-Ee)),Ee]},[F,fe]=W(r.cx+Math.min(0,P*(r.bodyX-H))-ae,r.cx+Math.max(0,P*(r.bodyX+H))+ae,p),[pe,ue]=W(r.cy-P*Q-ae,r.cy+P*Q+ae,M);return fe*ue<an.most*p*M?{x:F,y:pe,w:fe,h:ue}:null},zn=(o,r)=>!o||!!r&&o.x<=r.x&&o.y<=r.y&&o.x+o.w>=r.x+r.w&&o.y+o.h>=r.y+r.h,Re={pad:3,most:.85},Et=(o,r,m,p,M,_)=>{if(M||_||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let l=o.unit,S=Math.max(o.hx/l,.5),P=Math.max(o.hy/l,.5),H=S,Q=P,ae=P;if(o.shadow*o.strength>0){let we=o.shadowSoftness,Ce=o.shadowOffset;if(!(we>0)||!Number.isFinite(Ce))return null;H=S+1.5*we,Q=P+Math.max(0,we-Ce,1.5*we-1.6*Ce),ae=P+Math.max(0,we+Ce,1.5*we+1.6*Ce)}let g=l*r,O=(o.cx+o.bodyX)/l,W=o.cy/l,F=Math.max(0,Math.floor((O-H)*g)-Re.pad),fe=Math.min(m,Math.ceil((O+H)*g)+Re.pad),pe=Math.max(0,Math.floor((W-Q)*g)-Re.pad),ue=Math.min(p,Math.ceil((W+ae)*g)+Re.pad);return fe>F&&ue>pe&&(fe-F)*(ue-pe)<Re.most*m*p?{x:F,y:pe,w:fe-F,h:ue-pe}:null},Sn=(o,r,m,p,M=!1,_=!1)=>{let l=p!==void 0?p:o.lens(r),S=Mn.get(o);if(S||Mn.set(o,S={sent:[],box:""}),!l||l.width<2||l.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),S.sent.length=0;return}let P=`${l.left}|${l.top}|${l.width}|${l.height}`;if(P!==S.box){S.box=P;let k=o.canvas.style;k.left=`${l.left}px`,k.top=`${l.top}px`,k.width=`${l.width}px`,k.height=`${l.height}px`}let H=Math.min(window.devicePixelRatio||1,2),Q=Math.max(2,Math.round(l.width*H)),ae=Math.max(2,Math.round(l.height*H));(o.canvas.width!==Q||o.canvas.height!==ae)&&(o.canvas.width=Q,o.canvas.height=ae,S.sent.length=0);let g=l.unit,O=l.refraction,W=!0,F,fe,pe=!!O&&O.paint.length>1,ue=K(l,H),we=O?.part?In(o,l,H,Q,ae,ue):null;if(O){F=I.get(o),F||I.set(o,F={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let k=performance.now(),ht=F.w===Q&&F.h===ae&&F.skip===ue,lt=zn(F.held,we);B.active&&Math.abs(B.x-l.screenX)<=l.width/2+je.reach&&Math.abs(B.y-l.screenY)<=l.height/2+je.reach&&(F.near=k);let Tt=_&&k-F.near>je.after;if(W=!m&&ht&&lt&&(M||Tt||k-F.at<xt),!W){let qt=ue?Math.max(2,Math.ceil(Q/2**ue)):Q,Yt=ue?Math.max(2,Math.ceil(ae/2**ue)):ae,$e=y(qt,Yt,pe?Q:0,pe?ae:0);$e.back.ctx.setTransform(1,0,0,1,0,0),$e.back.ctx.clearRect(0,0,qt,Yt),ue?$e.back.ctx.setTransform(qt/l.width,0,0,Yt/l.height,0,0):$e.back.ctx.setTransform(H,0,0,H,0,0),pe&&$e.front&&($e.front.ctx.setTransform(1,0,0,1,0,0),$e.front.ctx.clearRect(0,0,Q,ae),$e.front.ctx.setTransform(H,0,0,H,0,0)),W=O.paint($e.back.ctx,($e.front??E).ctx)===!1&&ht&&lt,W||(fe=$e,F.w=Q,F.h=ae,F.skip=ue,F.at=k)}}Fe.length=Qe.length=Ct.length=0;let Ce=O?j((1-O.frost)/.4):0,Z=l.strength*Math.max(0,l.tune?.mirror??1)*Ce,se=Z>.001?l.reflection:void 0;if(r&&l.reflection&&!se){let k=ie.get(o);k&&(k.due=!0)}let X,Ee=!1,tt,nt=-1;if(se){let k=ie.get(o);k||(ge.fade>0&&ne(),ie.set(o,k={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),tt=k;let ht=k,lt=j(se.height*ge.reach,ge.reachMin,Math.max(ge.reachMin,ge.reachMax)),Tt=Math.max(2,Math.ceil((l.width+2*lt)*ce)),qt=Math.max(2,Math.ceil((l.height+2*lt)*ce)),Yt=performance.now();if((r||se.live&&m||k.w!==Tt||k.h!==qt||k.reach!==lt)&&(k.due=!0),!(k.due&&k.w&&o.around==="moving"&&!se.live)){if(k.due&&k.w&&Ie&&!se.live&&Yt-k.at<Ze)k.busy=!0;else if(k.due&&k.w&&Yt-k.at<Ne)k.timer||(k.timer=window.setTimeout(()=>{ht.timer=0,ie.get(o)===ht&&(o.repaint=!0,Te())},Ne-(Yt-k.at)));else if(k.due){k.due=!1,(be.canvas.width!==Tt||be.canvas.height!==qt)&&(be.canvas.width=Tt,be.canvas.height=qt);let $e=be.ctx;$e.setTransform(1,0,0,1,0,0),$e.clearRect(0,0,Tt,qt),$e.setTransform(ce,0,0,ce,lt*ce,lt*ce),se.paint($e,lt),X=k,k.since&&Yt-k.since>=k.over&&le(k);let mr=Math.max(0,se.live?Math.min(ge.fade,Ne):ge.fade),pr=k.pic.tex!==null&&k.w===Tt&&k.h===qt&&k.reach===lt,Do=mr>0?te(be.canvas):null;pr&&Do&&k.glance&&J(Do,k.glance)&&ne()?(Ee=!0,k.since=Yt,k.over=mr,k.even=!!se.live,k.dx=(l.left-k.left)*ce/Tt,k.dy=-(l.top-k.top)*ce/qt):pr||(k.since=0),k.glance=Do,k.w=Tt,k.h=qt,k.at=Yt,k.left=l.left,k.top=l.top,k.reach=lt,oe.push(k),W=!1}}if(k.since){W=!1;let $e=(Yt-k.since)/k.over;nt=$e>=1?1:k.even?$e:.5-.5*Math.cos(Math.PI*$e),$e<1&&_e.add(o)}T("uAroundBox",(k.left-l.left-k.reach)/g,(k.top-l.top-k.reach)/g,k.w/ce/g,k.h/ce/g),T("uAroundScale",ce*g),T("uReach",lt/g)}else T("uAroundBox",0,0,1,1),T("uAroundScale",1),T("uReach",0);T("uTextured",O?1:0),T("uRefract",O?.refract??0),T("uMag",O?.magnify??0),T("uDisp",O?.dispersion??0),T("uBlurCenter",O?.blurCenter??0),T("uBlurEdge",O?.blurEdge??0),T("uBlurShift",Math.log2(Math.max(g*H/2.27,.001))),T("uFrost",O?.frost??0),T("uBackSkip",ue),T("uFrostBlur",Math.max(0,O?.blur??0)/g),T("uFrostMix",j(O?.blurMix??1));let ot=Math.max(0,O?.radial??0);T("uRadial",ot*window.innerWidth/g,ot*window.innerHeight/g);let ee=O?.bezel&&O.bezel.depth>0?O.bezel:void 0;T("uBezel",ee?ee.depth/g:0,ee?ee.bend/g:0,ee?j(ee.zoom??1,.25,8):1,ee?Math.max(0,ee.split??0):0),T("uBezelShine",ee?j(ee.shine??0):0),T("uCssPx",1/g),T("uSize",Q,ae),T("uRoom",Math.max(0,l.room?.x??0)*H,Math.max(0,l.room?.top??0)*H),T("uUnit",g*H),T("uDevicePx",1/(g*H)),T("uCenter",l.cx/g,l.cy/g),T("uHalf",Math.max(l.hx/g,.5),Math.max(l.hy/g,.5));let Ge=Math.max(0,Math.min(l.radius,l.hx-.5,l.hy-.5)/g);T("uRadius",Ge);let Xt=O?ee?ee.depth/g:l.band??0:0;T("uBand",Xt);let Ae=k=>Math.min(Math.max(k,Xt),Math.max(0,(Math.min(l.hx,l.hy)-.5)/g));T("uFieldRadius",Ae(Ge));let[Ot,Vt,Gt,Rn]=l.corners?l.corners.map(k=>Math.max(0,Math.min(k,l.hx-.5,l.hy-.5)/g)):[Ge,Ge,Ge,Ge];T("uCorners",Ot,Vt,Gt,Rn),T("uFieldCorners",Ae(Ot),Ae(Vt),Ae(Gt),Ae(Rn)),T("uBodyX",l.bodyX/g),T("uDrop",(l.droplet?.x??0)/g,(l.droplet?.r??0)/g,(l.droplet?.k??0)/g);let ln=l.droplets,oo=ln?Math.min(oa.length,ln.length):0;T("uDropCount",oo);for(let k=0;k<oo;k++)T(oa[k],ln[k].x/g,ln[k].y/g,ln[k].r/g,ln[k].k/g);let We=l.blob;T("uBlob",(We?.x??0)/g,(We?.y??0)/g,(We?.hx??0)/g,(We?.hy??0)/g),T("uBlobShape",(We?.r??0)/g,(We?.k??0)/g),T("uBlobNeck",(We?.neck?.x??0)/g,(We?.neck?.w??0)/g),T("uBlobFade",We?.fade?.amount??0,We?.fade?.reach??.5);let At=We?.material;T("uBlobMat",j(At?.frost??0),Math.max(0,At?.blur??0)/g,Math.max(.05,At?.bendCurve??1.6),.35*Math.max(.05,At?.bendDepth??1)),T("uBlobLine",Math.max(0,At?.borderWidth??0)/g,j(At?.borderAlpha??0),At?1:0,j(At?.borderShade??1));let Ve=At?.color??l.color;T("uBlobLook",Ve[0],Ve[1],Ve[2],Math.max(0,At?.saturation??l.tune?.saturation??1)),T("uBevel",Math.max(l.bevel,2));let Le=l.tune??{};T("uRim",.55*l.strength*(Le.rim??1)),T("uCaustic",.08*l.strength*(Le.caustic??1)),T("uInner",.1*l.strength*(Le.inner??1)),T("uTopRefl",.3*l.strength*(Le.reflection??1)),T("uTopBase",.02*l.strength*(Le.reflection??1)),T("uRimWidth",Math.max(.05,Le.rimWidth??1)),T("uFresnel",.02*(Le.fresnel??1));let Cn=l.reflection?j(l.reflection.height*ge.reach,ge.reachMin,Math.max(ge.reachMin,ge.reachMax)):0,$n=Math.max(.01,ge.depth)*Math.max(1,Math.min(l.hx,l.hy,Cn||1/0))/g;T("uMirror",j(ge.line)*Z,ge.band*Z,$n,j(ge.dim)),T("uSoft",Math.max(0,ge.soft)*Cn/g);let ro=Math.max(ge.near+ge.mid+ge.far,.001);T("uSeen",ge.near/ro,ge.mid/ro,ge.far/ro,Math.max(0,ge.gain)),T("uBounce",Math.max(0,ge.bounce),j(ge.tint)*Ce),T("uFall",Math.max(.05,ge.fall)),T("uUnder",Math.max(0,ge.under),Math.max(ge.under+.001,ge.underFull)),T("uBendCurve",Math.max(.05,Le.bendCurve??1.6)),T("uEdgeBand",.35*Math.max(.05,Le.bendDepth??1)),T("uSaturation",Math.max(0,Le.saturation??1)),T("uFrostEdge",Math.max(.05,Le.frostEdge??1)),T("uShadow",l.shadow*l.strength),T("uShadowSoft",l.shadowSoftness),T("uShadowOffset",l.shadowOffset),T("uShadowFlush",l.shadowFlush?1:0),T("uSurface",...l.surface),T("uColor",...l.color),T("uEdgeClear",l.edgeClear),T("uBorder",...l.border??l.color);let bn=l.outline&&l.outline.alpha>0?Math.max(0,l.outline.width):0;T("uBorderWidth",l.border?(Math.max(0,l.borderWidth??1)+bn)/g:0),T("uOutline",...l.outline?.color??l.color,bn?j(l.outline.alpha):0),T("uOutlineWidth",bn/g),T("uBorderAlpha",j(l.borderAlpha??1));let{aim:_n,mix:un}=Zn(l);T("uLightDir",Math.cos(_n),Math.sin(_n)),T("uLightMix",un);let qe=l.glow??bt(o);T("uGlow",(qe?.x??0)/g,(qe?.y??0)/g,(qe?.r??0)/g,Math.max(0,qe?.amount??0)),T("uGlowHalo",qe?.halo?qe.halo.around==="blob"&&We?2:1:0,j(qe?.halo?.amount??0)),T("uGlowBlob",j(qe?.blob??1));let Pe=Y.get(o),Ln=l.lightOf&&l.lightOf!==o?Y.get(l.lightOf):void 0;if(Ln)Pe={...Ln,x:Ln.x+Ln.sx-Ln.bodyX-l.screenX,y:Ln.y+Ln.sy-l.screenY};else if(mt.on&&l.pointerLight!==!1){if(!Pe){let ht=re(o);Pe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!ht&&getComputedStyle(ht).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Y.set(o,Pe)}Pe.sx=l.screenX+l.bodyX,Pe.sy=l.screenY,Pe.hx=l.hx,Pe.hy=l.hy,Pe.bodyX=l.bodyX,Pe.blob=We?{x:We.x,y:We.y,hx:We.hx,hy:We.hy}:null;let k=Pe.press||G.id!==-1&&at(o,Pe)&&Lt(o);k!==Pe.press&&(Me=!0,k&&(Pe.x=G.x-l.screenX,Pe.y=G.y-l.screenY,Pe.onBlob=Ke(Pe)&&(Math.abs(G.x-Pe.sx)>Pe.hx||Math.abs(G.y-Pe.sy)>Pe.hy))),Pe.press=k}let ao=Pe?Qn(Pe,l):null;ao?T("uLight",ao[0]/g,ao[1]/g,ao[2]/g,ao[3]):T("uLight",0,0,1,0);let vn=o.button===!0&&It.on?Oe.get(o):void 0,bo=vn?Math.min(de,vn.length/Be):0;T("uNearCount",bo),bo&&T("uNearFade",Math.max(.01,It.lightFade));for(let k=0;k<bo;k++){let ht=vt[k];for(let lt=0;lt<ht.length;lt++){let Tt=k*Be+lt*4;T(ht[lt],vn[Tt],vn[Tt+1],vn[Tt+2],vn[Tt+3])}T(Je[k],vn[k*Be+Be-2],vn[k*Be+Be-1])}if(W&&S.sent.length===Fe.length&&Fe.every((k,ht)=>k===S.sent[ht]))return;S.sent=Fe.slice(),(t.width<Q||t.height<ae)&&(t.width=Math.max(t.width,Q),t.height=Math.max(t.height,ae)),e.viewport(0,0,Q,ae),e.activeTexture(e.TEXTURE0),F&&fe?F.held=w(F.back,fe.back.canvas,!0,we):e.bindTexture(e.TEXTURE_2D,F?.back.tex??gt.back),e.activeTexture(e.TEXTURE1),F&&fe?.front&&pe?w(F.front,fe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,pe&&F?.front.tex||gt.front),X&&Ee?([X.pic,X.was]=[X.was,X.pic],e.activeTexture(e.TEXTURE5),w(X.next,be.canvas,!0)):X&&(e.activeTexture(X.since?e.TEXTURE5:e.TEXTURE2),w(X.since?X.next:X.pic,be.canvas,!0)),tt?.since&&(nt>=1?le(tt):Xe(tt,nt,Q,ae)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,tt?.pic.tex||gt.back),Ft();let dr=O&&!We?.material?Math.max(0,O.blur??0)*Math.min(1,Math.max(.05,Le.frostEdge??1))*H:0,cn=dr>=Jt.sigma&&4*l.hx*l.hy*H*H>=Jt.area?Math.min(Jt.most,Math.floor(dr/Jt.texel)):0,fr=cn>=2?Math.ceil(Q/cn)+1:0,hr=cn>=2?Math.ceil(ae/cn)+1:0;if(cn>=2&&Zt(fr,hr)){let k=1/(cn*ve.w),ht=1/(cn*ve.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,gt.front),e.bindFramebuffer(e.FRAMEBUFFER,ve.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,fr,hr),e.uniform4f(Ue,1,cn,k,ht),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Q,ae),e.bindTexture(e.TEXTURE_2D,ve.tex),e.uniform4f(Ue,2,cn,k,ht),Ut=2}else Ut&&(e.uniform4f(Ue,0,1,0,0),Ut=0);let yt=Et(l,H,Q,ae,bo,!!qe?.halo);yt&&(e.enable(e.SCISSOR_TEST),e.scissor(yt.x,ae-yt.y-yt.h,yt.w,yt.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,Q,ae),yt?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,yt.x,t.height-ae+yt.y,yt.w,yt.h,yt.x,yt.y,yt.w,yt.h)):o.ctx.drawImage(t,0,t.height-ae,Q,ae,0,0,Q,ae),o.drawn?.()},mn=new Set,kt=o=>{let r=!1;for(let m of[...mn])m(o)?r=!0:mn.delete(m);return r},En=!1,kn=0,go=o=>{let r=kn?Math.min((o-kn)/1e3,.03333333333333333):.016666666666666666;kn=o,En=kt(r),En?requestAnimationFrame(go):kn=0},Un=()=>{En||!mn.size||(En=!0,requestAnimationFrame(go))},pn=0,sn=0,eo=o=>{if(pn=0,Dt)return;let r=sn?Math.min((o-sn)/1e3,1/30):1/60;sn=o;let m=Qt.matches,p=B.active&&!m?1:0,M=B.mix;B.mix+=(p-B.mix)*Math.min(1,r*6),Math.abs(B.mix-p)<.002&&(B.mix=p);let _=B.moved||B.mix!==M;B.moved=!1;let l=B.mix!==p;Ie=zt||l,kt(r)&&(l=Ie=!0);let S=It.on;if(!S&&Oe.size){for(let g of Oe.keys())g.near=void 0,g.dirty=!0;Oe.clear()}let P=[],H=!1,Q=!1,ae=nn;nn=!1;for(let g of rt){let O=g.step(r,m),W=po(g,r,m),F=O||W,fe=ct(g,r,m),pe=Ht(g,r,m),ue=fe||pe;(F||ue)&&(l=Ie=!0);let we=S&&g.button===!0;we&&g.visible!==rn.has(g)&&(ae=!0);let Ce=_e.delete(g);if(!g.visible)continue;let Z=g.repaint===!0;if(g.around==="changed"){let se=ie.get(g);se&&H?Q=!0:(g.around=void 0,se&&(H=Ce=se.due=!0))}if(F||ue||g.dirty||Z||_||Ce){let se=!(F||ue||g.dirty||Z||_),X=g.dirty;g.dirty=!1,g.repaint=!1;let Ee=!(F||ue||X||Z);we?P.push({v:g,refresh:X,repaint:F||X||Z,kept:se,lightOnly:Ee}):Sn(g,X,F||X||Z,void 0,se,Ee)}}if(S&&(P.length||ae)){let g=new Map;for(let F of P)g.set(F.v,F.v.lens(F.refresh));let{changed:O,regrouped:W}=Bt(g);for(let F of P)Sn(F.v,F.refresh,F.repaint||W.has(F.v),g.get(F.v),F.kept,F.lightOnly&&!O.has(F.v)&&!W.has(F.v));for(let F of O)F.visible&&!P.some(fe=>fe.v===F)&&Sn(F,!1,W.has(F),g.get(F))}if(Me&&(l=!0),Me=!1,l)for(let g of oe)g.busy=!0;if(oe.length=0,zt=l,l)Te();else{pn||(sn=0);let g=!1;for(let[O,W]of ie)W.busy&&(W.busy=!1,W.due=!0,W.at=0,O.repaint=!0,g=!0);g&&Te()}(_e.size||Q)&&Te()},Te=()=>{!pn&&!Dt&&(pn=requestAnimationFrame(eo))},Tn=()=>{for(let o of rt)o.dirty=!0;Te()},ze=120,et={at:0,timer:0,boxes:new Set,beside:new Set},$t=()=>{let o=ze-(performance.now()-et.at);if(o>1){et.timer=window.setTimeout($t,o);return}et.timer=0,et.boxes.clear();let r=!1;for(let m of et.beside)rt.has(m)&&(m.around="changed",r=!0);et.beside.clear(),r&&Te()};window.addEventListener("scroll",o=>{let r=o.target instanceof Element?o.target:null;if(!(!r||!ie.size)){if(!et.boxes.has(r)){et.boxes.add(r);let m;for(let[p,M]of ie){if(!p.visible||!M.w||et.beside.has(p)||r.contains(p.canvas))continue;m??(m=r.getBoundingClientRect());let _=p.canvas.getBoundingClientRect();m.right>_.left-M.reach&&m.left<_.right+M.reach&&m.bottom>_.top-M.reach&&m.top<_.bottom+M.reach&&(et.beside.add(p),p.around="moving")}}et.at=o.timeStamp,et.timer||(et.timer=window.setTimeout($t,ze))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(B.x=o.clientX,B.y=o.clientY,B.active=!0,B.moved=!0,Te())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{B.active=!1,B.moved=!0,Te()}),window.addEventListener("pointerdown",o=>{if(!ke.on||o.button!==0||Qt.matches||!(o.target instanceof Node)||er.has(o))return;let r=null,m=null;for(let _ of rt){let l=re(_);if(!(_.pull!==!0||!l||!l.contains(o.target)||l.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(He.get(_)?.by)return;(!m||m.contains(l))&&(r=_,m=l)}}if(!r||!m)return;let p=Wt(r);if(!p.moved){let _=getComputedStyle(m).translate;p.own=!_||_==="none"?null:_.split(" ")}let M=_t(m,p);p.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:M.x,cy:M.y,lastX:M.x,lastY:M.y,size:Math.max(m.offsetWidth,m.offsetHeight)},p.driftX=p.driftY=0,r.held=!0,Te()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let r of He.values())r.by?.id===o.pointerId&&(r.by.nowX=o.clientX,r.by.nowY=o.clientY,Te())},{passive:!0,capture:!0});let ft=o=>{for(let[r,m]of He)m.by?.id===o.pointerId&&(Jn(r,m),Te())};window.addEventListener("pointerup",ft,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ft,{passive:!0,capture:!0});let to=()=>{B.moved=!0,Te()};window.addEventListener("pointermove",o=>{!mt.on||o.pointerId!==G.id||(G.x=o.clientX,G.y=o.clientY,G.over=o.target,to())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!mt.on||o.button!==0||er.has(o)||(G.x=o.clientX,G.y=o.clientY,G.over=o.target,G.id=o.pointerId,to())},{passive:!0,capture:!0});let Hn=o=>{if(o.pointerId===G.id){G.id=-1;for(let r of Y.values())r.press=!1;to()}};window.addEventListener("pointerup",Hn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Hn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||er.has(o)||!(o.target instanceof Node))return;let r=o.target instanceof Element?o.target.closest(xe):null,m=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,p=null,M=null;for(let l of rt){let S=re(l);!S||S.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(l.button===!0?!(l.pressArea??S).contains(o.target):!m||l.choices===!1||!l.visible||!S.contains(m))||(!M||M.contains(S))&&(p=l,M=S)}let _=p&&St(p,o.clientX,o.clientY,p.button===!0?void 0:m??void 0);_&&(_.by=o.pointerId)},{passive:!0,capture:!0});let no=o=>{for(let r of st.values())r.by===o.pointerId&&(r.by=-1,Te())};window.addEventListener("pointerup",no,{passive:!0,capture:!0}),window.addEventListener("pointercancel",no,{passive:!0,capture:!0});let Wn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let r=o.type==="keydown";if(r&&o.repeat)return;if(!r){for(let S of st.values())S.key=!1;return Te()}let m=document.activeElement;if(!m)return;let p=m.closest(xe),M=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,_=null,l=null;for(let S of rt){let P=re(S);if(!(!P||P.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(S.button===!0){if(!m.contains(S.canvas))continue;let H=St(S);H&&(H.key=!0)}else M&&S.choices!==!1&&S.visible&&P.contains(M)&&(!l||l.contains(P))&&(_=S,l=P)}if(_&&M){let S=M.getBoundingClientRect(),P=St(_,S.left+S.width/2,S.top+S.height/2,M);P&&(P.key=!0)}Te()};window.addEventListener("keydown",Wn,!0),window.addEventListener("keyup",Wn,!0),window.addEventListener("focusout",()=>{for(let o of st.values())o.key=!1;Te()},!0);let gn=o=>{if(o.key!==" "&&o.key!=="Enter")return;let r=o.type==="keydown";if(r&&(!mt.on||o.repeat))return;let m=document.activeElement;for(let[p,M]of Y){let _=r&&!M.free&&!!m&&m.contains(p.canvas);_&&!M.key&&!M.press&&(M.x=M.bodyX,M.y=0),M.key=_}Te()};return window.addEventListener("keydown",gn,!0),window.addEventListener("keyup",gn,!0),window.addEventListener("focusout",()=>{for(let o of Y.values())o.key=!1;Te()},!0),new MutationObserver(Tn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Tn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Tn),window.addEventListener("resize",Tn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Dt=!0;for(let o of rt)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,r]of He){let m=re(o);o.held=!1,m&&r.moved&&(m.style.translate=""),m&&r.scaled&&(m.style.scale="")}He.clear(),Un(),Ro=void 0}),{add:o=>{rt.add(o),nn=!0,Te()},remove:o=>{rt.delete(o),Y.delete(o),st.delete(o),o.button===!0&&(nn=!0,Te()),Oe.delete(o),rn.delete(o),o.near=void 0;let r=He.get(o);if(r){He.delete(o),o.held=!1;let M=re(o);M&&r.moved&&(M.style.translate=""),M&&r.scaled&&(M.style.scale="")}let m=ie.get(o);m&&(ie.delete(o),_e.delete(o),clearTimeout(m.timer),e.deleteTexture(m.pic.tex),e.deleteTexture(m.was.tex),e.deleteTexture(m.next.tex));let p=I.get(o);p&&(I.delete(o),e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex))},wake:Te,light:(o,r)=>{o.button===!0||r?.press?St(o,void 0,void 0,void 0,r?.on,r?.press===!0&&o.button!==!0,r?.brief):St(o,void 0,void 0,r?.on??re(o)??void 0,void 0,!1,r?.brief)},lit:o=>(st.get(o)?.glow.x??0)>.004||(Y.get(o)?.glow.x??0)>.004,drive:o=>(mn.add(o),Dt?Un():Te(),()=>{mn.delete(o)}),resolveColor:$}}var Ro;function Lo(){return typeof window>"u"?null:(Ro===void 0&&(Ro=ds()),Ro)}var fs=Symbol.for("pv"),hs=0;function hn(t,e,n,s,a,i){e||(e={});var c,d,h=e;if("ref"in h&&typeof t!="function")for(d in h={},e)d=="ref"?c=e[d]:h[d]=e[d];var v={type:t,props:h,key:n,ref:c,__k:null,__:null,__b:0,__e:null,__c:null,constructor:fs,__v:--hs,__i:-1,__u:0};return(a||i)&&(v.__source=a,v.__self=i),he.vnode&&he.vnode(v),v}var sa=1.08,ms=1.04,ia=.08,ps=6,gs=.25,la=new WeakMap;var ua=.16,ca=.15,Bo={x:24,y:20},mo={amount:.5,in:30,out:5,even:4,back:12},Ao={after:120,apart:50},da=0,fa=0;function bs(t,e){let n=()=>{let s=Math.max(da,fa+Ao.after)-performance.now();if(s>0)return t(window.setTimeout(n,s));da=performance.now()+Ao.apart,t(0),e()};t(window.setTimeout(n,Ao.after))}var or=24,rr=128,ar=`
${ra}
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
`;function _s(){return hn("style",{href:"liquid-glass",precedence:"default",children:ar})}function ha({material:t="clear",droplet:e="none",tint:n=.6,blur:s=0,backdrop:a,live:i=!1,slack:c=0,except:d,trigger:h,disabled:v=!1,swell:u=!0,pulse:b,pulseHold:w,pull:f=!0,restHeight:E,optics:D}){let N=Rt(null),z=Rt(e);z.current=e;let A=Math.max(0,typeof c=="number"?c:c.x??0),y=Math.max(0,typeof c=="number"?c:c.y??0),x=typeof c=="object"&&!!c.fixedWidth,K=Rt({tint:n,blur:s,optics:D,restHeight:E});K.current={tint:n,blur:s,optics:D,restHeight:E};let I=Rt(null);dn(()=>I.current?.(),[e,n,s,D,E]);let be=Rt(null),oe=Rt(w);oe.current=w;let ie=Rt(null),ce=Rt(e);dn(()=>{let V=ce.current;ce.current=e,V!==e&&V!=="none"&&e!=="none"&&ie.current?.()},[e]);let _e=Rt(b);return dn(()=>{Object.is(_e.current,b)||(_e.current=b,be.current?.())},[b]),dn(()=>{let V=N.current,C=V?.parentElement,me=V?.getContext("2d"),q=v?null:Lo();if(!V||!C||!me||!q)return;let te=t==="clear",J=0,U=0,ne=!1,le=null,Xe=null,Ne=[1,1,1],Ze=[[1,1,1],[1,1,1]],Ie=null,zt=1,gt=null,xt=!1,je=1,Jt=!1,Ue=!1,Ut=!1,ve=!1,Zt=!1,L={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Nt={x:0,v:0},Fe={x:0,v:0},Qe={x:0,v:0},Ct={x:1,v:0},T={x:0,v:0},ye=[],Ft=[],Mn=(de,vt,Je,Be)=>{let it=`${vt.toFixed(1)}|${Je.toFixed(3)}|${Be.toFixed(3)}`;if(Ft[de]===it)return;Ft[de]=it;let wt=ye[de].el.style;wt.setProperty("--glass-drop-x",`${vt.toFixed(1)}px`),wt.setProperty("--glass-drop-size",Je.toFixed(3)),wt.setProperty("--glass-drop-out",Be.toFixed(3))},rt=0,Qt=0,Dt=0,en=0,Mt=[],tn=0,R=0,$=0,B=!1,G=()=>{B=!1,ve?(Fe.v+=Bo.x,Qe.v+=Bo.y):$=ua},Y=0,Me=0,re="",Ke="",at="",Lt=de=>{re!==de&&(re=de,de?C.style.setProperty("--glass-bend",de):C.style.removeProperty("--glass-bend"))},ct=()=>1+2*ps/Math.max(J,1),xe={canvas:V,ctx:me,dirty:!0,visible:!1,button:u,pull:f&&u,grow:1,step:(de,vt)=>{if(vt){Nt.x=Fe.x=Qe.x=Nt.v=Fe.v=Qe.v=0,T.x=ne&&z.current==="apart"?1:0,T.v=0;for(let Re of Mt)Re.x=T.x,Re.v=0;return tn=T.x?0:1,Me=ve?1:0,R=$=Y=0,B=!1,Lt(""),Ct.x=1,xe.grow=1,je!==1&&(xe.dirty=!0),je=1,!1}let Je=R>0;R=Math.max(0,R-de);let Be=$>0;$=Math.max(0,$-de);let it=ve||Je||Be?1:0,wt=Ut||u&&xe.held===!0||Je,Oe=wt?Math.min(sa,ct()):it?Math.min(ms,ct()):1,rn=Ye(Nt,wt?1:0,pt.press,de),nn=Ye(Fe,it,pt.hoverX,de),On=Ye(Qe,it,pt.hoverY,de),Gn=Ye(Ct,Oe,pt.press,de),dt=z.current==="apart"&&xe.visible&&!Ut,Bt=ye.length>0,an=ne?Ye(T,dt?1:0,Bt?dt?pt.budBody:pt.budIn:dt?pt.dropletOut:pt.dropletIn,de):!1;en=Bt&&dt?en+de:0;for(let Re=0;Re<ye.length;Re++){let Et=dt&&en>=Kt.wait+(Re?Kt.lead+(Re-1)*Kt.stagger:0);(Ye(Mt[Re]??(Mt[Re]={x:0,v:0}),Et?1:0,Et?pt.budOut:pt.budIn,de)||dt&&!Et)&&(an=!0)}tn=j(tn+(dt?-1:1)*de*12),B&&(dt||T.x<ca)&&G(),Y=j(Y+((Je?1:0)-Y)*Math.min(1,de*(Je?mo.in:mo.out))),!Je&&Y<.004&&(Y=0),Me=j(Me+(it-Me)*Math.min(1,de*(it>Me?mo.even:mo.back)));let In=Y*mo.amount*2*ia;Lt(Y?`${(1+In*(Fe.x-Me)*U/Math.max(J,1)).toFixed(4)} ${(1+In*(Qe.x-Me)).toFixed(4)}`:""),xe.grow=Ct.x;let zn=1-je>.004;return je=zn?je+(1-je)*Math.min(1,de*14):1,rn||nn||On||Gn||an||Je||Be||B||Y>0||zn||te&&i&&xe.visible},lens:de=>{if(de){J=C.offsetWidth,U=C.offsetHeight;let g=getComputedStyle(C),O=Z=>Z.endsWith("%")?Math.min(J,U)*parseFloat(Z)/100:parseFloat(Z)||0,W=O(g.borderTopLeftRadius);le=W>=Math.min(J,U)/2-.5?null:W;let F=[W,O(g.borderTopRightRadius),O(g.borderBottomRightRadius),O(g.borderBottomLeftRadius)];Xe=le!==null&&F.some(Z=>Math.abs(Z-W)>.01)?F:null;let fe=ne,pe=z.current==="none"?[]:[...C.children].filter(Z=>Z.hasAttribute("data-glass-drop"));ne=pe.length>0;let ue=pe.length===1?pe[0].dataset.glassDrop:"",we=ue==="above"||ue==="beside";ye=pe.length>1||we?pe.map(Z=>({x:Z.offsetLeft+C.clientLeft+Z.offsetWidth/2-J/2,y:Z.offsetTop+C.clientTop+Z.offsetHeight/2-U/2,r:Z.offsetWidth/2,el:Z})).sort((Z,se)=>Z.x-se.x).slice(0,4):[],Ft.length=0,rt=ye.length>1?Math.max(0,J/2-(ye[0].x-ye[0].r-Math.max(0,ye[1].x-ye[1].r-ye[0].x-ye[0].r))):0,Qt=ue==="above"?Math.max(0,-U/2-(ye[0].y-ye[0].r)):0,Dt=ue!=="beside"?0:ye[0].x<0?-Math.max(0,-J/2-(ye[0].x-ye[0].r)):Math.max(0,ye[0].x+ye[0].r-J/2),ne!==fe&&q.wake();let Ce=q.resolveColor(Co(C.parentElement));if(Ne=[Ce[0],Ce[1],Ce[2]],te){let Z=K.current.optics,se=.2126*Ne[0]+.7152*Ne[1]+.0722*Ne[2],X=Z?.tintColor||getComputedStyle(C).getPropertyValue("--glass-tint").trim()||(se>.5?"":Z?.dark?.tintColor??""),Ee=X?q.resolveColor(X):null,tt=Ee?[Ee[0],Ee[1],Ee[2]]:se>.5?[1,1,1]:[0,0,0],nt=.2126*tt[0]+.7152*tt[1]+.0722*tt[2]>.5?"light":"dark";C.dataset.glassTone!==nt&&(C.dataset.glassTone=nt),xt=nt==="dark",Ze=[tt,tt];let ot=xt?{...Z,...Z?.dark}:Z,ee=ot?.borderColor&&(ot.borderAlpha??0)>0?q.resolveColor(ot.borderColor):null;Ie=ee?[[ee[0],ee[1],ee[2]],[ee[0],ee[1],ee[2]]]:null,zt=ee?j((ot?.borderAlpha??0)*ee[3]):1;let Ge=(ot?.outlineAlpha??0)>0?q.resolveColor(ot?.outlineColor||"#000000"):null;gt=Ge?{color:[Ge[0],Ge[1],Ge[2]],alpha:j((ot?.outlineAlpha??0)*Ge[3])}:null,je=1,Ue=!0}else{let Z="glassReady"in C.dataset,se=C.style.transition;C.style.transition="none",Z&&delete C.dataset.glassReady;let X=getComputedStyle(C),Ee=q.resolveColor(X.backgroundColor),tt=X.borderTopStyle==="solid"&&parseFloat(X.borderTopWidth)||0,nt=q.resolveColor(X.borderTopColor),ot=X.backgroundImage!=="none"||X.borderTopStyle!=="solid"&&X.borderTopStyle!=="none";Z&&(C.dataset.glassReady="",getComputedStyle(C).backgroundColor),C.style.transition=se;let ee=Dn(Ne,[Ee[0],Ee[1],Ee[2]],Ee[3]),Ge=tt>0&&nt[3]>.02?Dn(ee,[nt[0],nt[1],nt[2]],nt[3]):null;Jt=ot||Ee[3]<.02&&!Ge;let Xt=Ue?Dn(Ze[0],Ze[1],je):ee,Ae=Ue&&Ie?Dn(Ie[0],Ie[1],je):Ge??ee,Ot=Ue&&(Xt.some((Vt,Gt)=>Math.abs(Vt-ee[Gt])>.004)||!!Ie!=!!Ge);Ze=[Xt,ee],Ie=Ge?[Ae,Ge]:null,je=Ot?0:1,Ue=!0,Ot&&q.wake()}}if(J<2||U<2)return null;if(Jt)return Zt&&(Zt=!1,delete C.dataset.glassReady),null;let vt=j(Nt.x,-.12,1.15),Je=Math.max(.5,Ct.x),Be=Se(1,Math.min(sa,ct()),vt)/Je,it=U*ia/Je,wt=ye.length>0,Oe=ne?j(T.x,0,wt?1.2:1.06):0,rn=wt?rt*Oe:U*(1+gs)*Oe,nn=Qt*(1-Oe),On=Math.abs(Dt)*(1-Oe),Gn=Math.sign(Dt),dt=Math.max(1,K.current.restHeight??U),Bt=U/2*Be+it*Qe.x,an=(J/2-U/2)*Be+it*Se(Fe.x-Qe.x,Fe.x*.5,jt(0,.15,Oe)),In=wt?Math.ceil((ye[ye.length-1].x-(J/2-rt))*Kt.overshoot)+2:0,zn=Math.max(J/2*Be+it*Fe.x,!wt&&Oe>.001?an+Bt:0),Re=xe.pulled?.sx??1,Et=xe.pulled?.sy??1,Sn=Re===1&&Et===1?0:Math.max(J,U)<=ke.smallUntil?ke.smallStretchMax:ke.stretchMax,mn=u?Math.ceil(nr(U)/4)+3:0,kt=K.current.optics,En=(kt?.shadow??1)>0,kn=(u?34:34*.6)*Math.max(.05,kt?.shadowSoftness??1)*1.5,go=((u?22:22*.5)*Math.max(0,kt?.shadowOffset??1)*1.6+kn)/jn,Un=En&&(kt?.shadowSoftness??1)>1?Math.ceil(dt*kn/jn)+8:0,pn=kt?.bendMode!=="bezel"?0:kt.bendDepth===void 0?Math.min(.3*Math.min(J,U),36):j(kt.bendDepth)*Math.min(J,U)/2,sn=pn>0?{depth:pn,bend:(kt?.refraction??2)*.5*pn,zoom:kt?.zoom,split:.2*Math.max(0,kt?.dispersion??.6),shine:kt?.rimShine}:void 0,eo=sn&&sn.bend<0?Math.ceil(-sn.bend)+2:0,Te=g=>Math.max(8,Math.ceil(zn*(1+g)-J/2+2),mn,In,Un,eo,Dt?Math.ceil(Math.abs(Dt))+10:0),Tn=g=>Math.max(10,Math.ceil(Bt*(1+g)-U/2+2),mn,Math.ceil(Un/3),eo,Qt?Math.ceil(Qt)+10:0),ze=Te(Sn),et=Tn(Sn),$t=Math.max(En?Math.round(dt*Math.max(.8,go+.08)+4)+(Un?8:0):et,eo),ft=et+(A>0||y>0?(or-(Math.ceil(U)+et+$t)%or)%or:0),to=Sn?{x:ze-Te(0),top:et-Tn(0)}:void 0,Hn=A>0&&!x?(rr-(Math.ceil(J)+2*ze)%rr)%rr:0,no=`${ze+J/2}px ${ft+U/2}px`,Wn=Re===1&&Et===1?"":`${(1/Re).toFixed(6)} ${(1/Et).toFixed(6)}`;(Wn!==Ke||Wn&&no!==at)&&(V.style.transformOrigin=at=no,V.style.scale=Ke=Wn);let gn=C.getBoundingClientRect(),o=j(Nt.x),r=dt/jn,m=Se(jn*.42,62,o),p=le===null?999:le*(Bt/(U/2)),M=Xe?Xe.map(g=>g*(Bt/(U/2))):void 0,{tint:_,blur:l,optics:S}=K.current,P=Math.max(j(S?.light??1,0,3),1e-4),H=U*.34*Et*jt(0,.15,Oe)*(1-jt(.8,1,Oe)),Q=Math.hypot(Bt*Et,rn*Be*Re/2)-Bt*Et,ae=wt?ye.flatMap((g,O)=>{let W=Math.min(Mt[O]?.x??0,1+Kt.overshoot),F=Se(Kt.seed,1,jt(0,Math.min(1,Kt.grown+O*Kt.grownStep),W)),fe=Se(Se(ye[0].x,g.x,j(Kt.from)),g.x,W);if(Mn(O,fe-g.x,F,j(W)),W<=.001)return[];let pe=dt*Kt.softness*jt(0,.15,W)*(1-jt(.8,1,W));return[{x:fe,y:g.y+nn/2,r:g.r*F,k:pe*(1-.6*tn)}]}):void 0;return{left:-ze-C.clientLeft,top:-ft-C.clientTop,width:J+2*ze+Hn,height:U+ft+$t,room:to,unit:r,cx:ze+J/2,cy:ft+U/2-nn/2,hx:((J/2-rn/2)*Be+it*Fe.x)*Re+On/2,hy:Bt*Et+nn/2,radius:p,corners:M,bodyX:-rn/2*Be*Re+Gn*On/2,droplets:ae,droplet:!wt&&Oe>.001?{x:an*Re,r:Bt*Et,k:Se(H,Math.min(H,4*Q),tn)}:void 0,bevel:(le===null?m:Math.min(m,p/r*1.2))*Math.max(.05,S?.bevel??1),band:le===null||ne?void 0:m*.35*Math.max(.05,S?.bendDepth??1),shadow:.12*Se(.55,1,o)*Math.max(0,S?.shadow??1)/P,shadowSoftness:34*Se(.6,1,o)*Math.max(.05,S?.shadowSoftness??1),shadowOffset:22*Se(.5,1,o)*Math.max(0,S?.shadowOffset??1),shadowFlush:S?.shadowFlush,strength:P,tune:S&&{rim:S.rim,rimWidth:S.rimWidth,fresnel:S.fresnel,inner:S.inner,reflection:S.reflection,caustic:S.caustic,mirror:S.mirror,bendCurve:S.bendCurve,bendDepth:S.bendDepth,saturation:S.saturation,frostEdge:S.frostEdge},color:Dn(Ze[0],Ze[1],je),border:Ie?Dn(Ie[0],Ie[1],je):void 0,borderAlpha:te?zt:void 0,borderWidth:te?S?.borderWidth:void 0,outline:te&&gt?{...gt,width:Math.max(0,S?.outlineWidth??1)}:void 0,surface:Ne,edgeClear:.2,cursorLight:S?.cursorLight??!0,pointerLight:!0,reflection:te?{height:dt,live:i,paint:(g,O)=>{let W=C.getBoundingClientRect(),F={left:W.left+(W.width-J)/2-ze,top:W.top+(W.height-U)/2-ft,width:J+2*ze+Hn,height:U+ft+$t};To(g,(a?C.closest(a):null)??document.body,F,O,{skip:fe=>fe===C||fe.hasAttribute("data-glass-skip")||!!d&&fe.matches(d),onStale:De})}}:void 0,refraction:te?{paint:g=>{g.translate(ze,ft);let O=aa(Ne),W=O!==L.fill;L.fill=O,g.fillStyle=O,g.fillRect(-ze,-ft,J+2*ze+Hn,U+ft+$t);let F=(a?C.closest(a):null)??document.body,fe=C.getBoundingClientRect(),pe=fe.left+(fe.width-J)/2,ue=fe.top+(fe.height-U)/2,we=g.canvas,Ce=`${we.width}:${we.height}:${Math.round(pe*2)}:${Math.round(ue*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Z=performance.now();L.ctx||(L.ctx=L.canvas.getContext("2d"));let se={left:pe-ze,top:ue-ft,right:pe+J+ze,bottom:ue+U+$t},X=pe-L.lx+scrollX-L.sx,Ee=ue-L.ly+scrollY-L.sy,tt=L.pinned.filter(Ve=>{let Le=Ve.getBoundingClientRect();return Le.width>0&&Le.height>0&&Le.right>se.left&&Le.left<se.right&&Le.bottom>se.top&&Le.top<se.bottom}),nt=scrollX===L.sx&&scrollY===L.sy?tt.every(Ve=>L.painted.includes(Ve)):L.rigid&&!tt.length&&!L.pins.some(Ve=>Ve.right>X-ze&&Ve.left<X+J+ze&&Ve.bottom>Ee-ft&&Ve.top<Ee+U+$t),ot=!i&&nt&&L.size===`${we.width}:${we.height}`&&Math.abs(X)<.05&&Math.abs(Ee)<.05,ee=g.getTransform(),Ge=Ce!==L.key,Xt=!i&&L.ex+L.ey>0&&nt&&ee.a===L.a&&ee.d===L.d&&X-ze>L.box.left-.05&&Ee-ft>L.box.top-.05&&X+J+ze<L.box.right+.05&&Ee+U+$t<L.box.bottom+.05,Ae=L.scrolled;L.scrolled=!1,L.near!==xe.near&&(L.near=xe.near,L.stale=!0);let Ot=Z-L.at>(i||"glassRapido"in C.dataset?12:120),Vt=ot&&Ae,Gt=!!L.ctx&&(L.stale||(Xt?W:Ge&&!ot||Ot&&!Vt));if(clearTimeout(L.timer),L.timer=0,L.ctx&&Gt){L.stale=!1,L.key=Ce,L.at=Z,L.size=`${we.width}:${we.height}`,L.lx=pe,L.ly=ue,L.sx=scrollX,L.sy=scrollY;let Ve=i?0:A,Le=i?0:y,Cn=Math.round(Ve*ee.a),$n=Math.round(Le*ee.d);L.ex=Cn,L.ey=$n,L.a=ee.a,L.d=ee.d,L.e=ee.e,L.f=ee.f,L.box={left:-ze-Ve,top:-ft-Le,right:J+ze+Ve,bottom:U+$t+Le};let ro={left:se.left-Ve,top:se.top-Le,right:se.right+Ve,bottom:se.bottom+Le};(L.canvas.width!==we.width+2*Cn||L.canvas.height!==we.height+2*$n)&&(L.canvas.width=we.width+2*Cn,L.canvas.height=we.height+2*$n);let bn=L.ctx;bn.setTransform(1,0,0,1,0,0),bn.clearRect(0,0,L.canvas.width,L.canvas.height),bn.setTransform(ee.a,ee.b,ee.c,ee.d,ee.e+Cn,ee.f+$n);let _n={pinned:[],touched:!1,loose:!1};Qo(bn,F,{origin:{left:pe,top:ue},region:ro,pinnedIn:se,skip:un=>un===C||un.hasAttribute("data-glass-skip")||!!xe.near?.includes(un)||!!d&&un.matches(d),onStale:()=>{L.stale=!0,xe.dirty=!0,q.wake()},found:_n}),L.pinned=_n.pinned,L.rigid=!_n.loose,L.painted=[],L.pins=[];for(let un of _n.touched?_n.pinned:[]){let qe=un.getBoundingClientRect();qe.width>0&&qe.height>0&&qe.right>se.left&&qe.left<se.right&&qe.bottom>se.top&&qe.top<se.bottom&&(L.painted.push(un),L.pins.push({left:qe.left-pe,top:qe.top-ue,right:qe.right-pe,bottom:qe.bottom-ue}))}}g.save(),g.setTransform(1,0,0,1,0,0);let Rn=Xt&&!Gt,ln=Rn?-Math.round(L.ex+L.a*X+L.e-ee.e):-L.ex,oo=Rn?-Math.round(L.ey+L.d*Ee+L.f-ee.f):-L.ey;g.drawImage(L.canvas,ln,oo),g.restore(),(Rn?!ot||!Ae&&Z-L.at>Ao.after:Vt&&Ot&&!Gt)&&bs(Ve=>L.timer=Ve,()=>{L.stale=!0,xe.repaint=!0,q.wake()});let We=`${we.width}:${we.height}:${ln}:${oo}`,At=We!==L.read;return L.read=We,Rn&&At&&(fa=Z),Gt||W||At},refract:Se(44,37,o)*Math.max(0,S?.refraction??1),magnify:Math.max(0,S?.magnify??0),dispersion:Math.max(0,S?.dispersion??.12),blurCenter:Math.max(0,S?.clearBlur??.35),blurEdge:Math.max(0,S?.clearBlurEdge??2.2),frost:j(xt?S?.dark?.tint??_:_),blur:l,blurMix:S?.frostMix,radial:S?.bendMode==="radial"?.065*Math.max(0,S?.refraction??1):void 0,bezel:sn}:void 0,screenX:gn.left+gn.width/2,screenY:gn.top+gn.height/2,scale:gn.width/Math.max(J*Re,.001)}},drawn:()=>{Zt||(Zt=!0,C.dataset.glassReady="")},lost:()=>{delete C.dataset.glassReady,xe.grow=1}},st=()=>C.matches(":disabled, [aria-disabled='true']"),De=()=>{xe.dirty=!0,q.wake()};I.current=De,ie.current=()=>{!u||C.matches(":disabled")||(ne&&z.current==="merged"&&T.x>=ca?B=!0:G(),De())},be.current=()=>{!u||C.matches(":disabled")||(ve&&(Fe.v+=Bo.x,Qe.v+=Bo.y),R=Math.max(0,oe.current??ua),q.light(xe),De())},la.set(C,()=>{q.light(xe),De()});let St=()=>la.delete(C),Ht=()=>{!u||st()||(Ut=!0,q.wake())},bt=()=>{Ut=!1,q.wake()},He=de=>{!u||de.pointerType!=="mouse"||st()||(ve=!0,De())},Wt=()=>{Ut=!1,ve=!1,De()},_t=(h?C.closest(h):null)??C;_t!==C&&(xe.pressArea=_t),_t.addEventListener("pointerdown",Ht),_t.addEventListener("pointerup",bt),_t.addEventListener("pointercancel",bt),_t.addEventListener("pointerenter",He),_t.addEventListener("pointerleave",Wt);let Jn=new IntersectionObserver(([de])=>{xe.visible=de.isIntersecting,De()});Jn.observe(C);let po=new ResizeObserver(De);po.observe(C),C.addEventListener("glass-measure",De);let Zn=new MutationObserver(De);Zn.observe(C,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Qn=de=>{let vt=de.target instanceof Element?de.target:null;if(!vt)C.closest("[data-glass-preso]")||(L.scrolled=!0);else if(vt.contains(C))L.stale=!0;else{let Je=vt.getBoundingClientRect(),Be=V.getBoundingClientRect();if(!(Je.right>Be.left&&Je.left<Be.right&&Je.bottom>Be.top&&Je.top<Be.bottom))return}xe.repaint=!0,q.wake()};return te&&addEventListener("scroll",Qn,{passive:!0,capture:!0}),q.add(xe),()=>{q.remove(xe),clearTimeout(L.timer),me.clearRect(0,0,V.width,V.height),Jn.disconnect(),po.disconnect(),C.removeEventListener("glass-measure",De),Zn.disconnect(),removeEventListener("scroll",Qn,{capture:!0}),_t.removeEventListener("pointerdown",Ht),_t.removeEventListener("pointerup",bt),_t.removeEventListener("pointercancel",bt),_t.removeEventListener("pointerenter",He),_t.removeEventListener("pointerleave",Wt),delete C.dataset.glassReady,delete C.dataset.glassTone,C.style.removeProperty("--glass-bend");for(let de of ye)for(let vt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])de.el.style.removeProperty(vt);V.style.scale="",I.current=null,be.current=null,ie.current=null,St()}},[t,a,i,A,y,x,d,h,v,u,f]),hn(Pt,{children:[hn(_s,{}),hn("canvas",{ref:N,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var sr=80,Po=sr*1.35/120,vs=.12,ws=.35,ys=100,xs=80;function ma(t,e,n){let s=getComputedStyle(t).borderTopLeftRadius;return s.endsWith("%")?Math.min(e,n)*parseFloat(s)/100:parseFloat(s)||0}var pa=new WeakMap;function ga(t,e,n,s,a,i,c,d){let h=pa.get(e);h||pa.set(e,h=new Map);let v=h.get(n);if(!v){let u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(i)),u.setAttribute("height",String(c)),u.style.color=n,v=new Image,v.onload=d,v.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,h.set(n,v)}v.complete&&v.naturalWidth&&t.drawImage(v,s,a,i,c)}var ba=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Ms(t,e,n,s,a,i){let c=n.getBoundingClientRect(),d;try{d=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let h=v=>{if(v instanceof HTMLCanvasElement||v.hasAttribute("data-glass-highlight"))return;let u=getComputedStyle(v);if(u.display==="none"||u.visibility==="hidden")return;let b=v.getBoundingClientRect(),w=b.left-c.left,f=b.top-c.top;if(v instanceof SVGSVGElement){if(b.width<1||b.height<1)return;ga(t,v,a(u.color),w,f,b.width,b.height,i),ga(e,v,s,w,f,b.width,b.height,i);return}if(u.display!=="contents"&&b.width>1&&b.height>1){let E=Math.min(parseFloat(u.borderTopLeftRadius)||0,b.width/2,b.height/2);ba(u.backgroundColor)&&(t.beginPath(),t.roundRect(w,f,b.width,b.height,E),t.fillStyle=u.backgroundColor,t.fill());let D=parseFloat(u.borderTopWidth)||0;D>0&&u.borderTopStyle!=="none"&&ba(u.borderTopColor)&&(t.beginPath(),t.roundRect(w+D/2,f+D/2,b.width-D,b.height-D,Math.max(0,E-D/2)),t.lineWidth=D,t.strokeStyle=u.borderTopColor,t.stroke())}for(let E of v.childNodes)if(E instanceof Element)h(E);else if(E.nodeType===Node.TEXT_NODE&&E.textContent?.trim()){let D=document.createRange();D.selectNodeContents(E);let N=D.getBoundingClientRect();if(N.width<1)continue;let z=E.textContent.trim(),A=u.textTransform==="uppercase"?z.toLocaleUpperCase(d):u.textTransform==="lowercase"?z.toLocaleLowerCase(d):z;for(let[y,x]of[[t,a(u.color)],[e,s]]){y.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,y.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing,y.textAlign="left",y.textBaseline="alphabetic";let K=y.measureText(A);y.fillStyle=x,y.fillText(A,N.left-c.left,N.top-c.top+(N.height-K.fontBoundingBoxAscent-K.fontBoundingBoxDescent)/2+K.fontBoundingBoxAscent)}}};h(n)}function _a({value:t,orientation:e,disabled:n=!1}){let s=Rt(null),a=Rt(null);return dn(()=>{let i=s.current,c=i?.parentElement,d=i?.getContext("2d"),h=n?null:Lo();if(!i||!c||!d||!h)return;let v=window.matchMedia("(prefers-reduced-motion: reduce)"),u=null,b=!1,w=!1,f=!1,E=-1,D=!1,N=null,z=null,A=!1,y=!1,x=0,K=0,I=null,be=[0,0,0],oe=[1,1,1],ie="white",ce=[1,1,1],_e=R=>{let[$,B,G]=R.map(Y=>Y<=.04045?Y/12.92:((Y+.055)/1.055)**2.4);return .2126*$+.7152*B+.0722*G},V=R=>{let $=h.resolveColor(R),B=_e([0,1,2].map(Y=>Se(ce[Y],$[Y],$[3]))),G=_e(ce);return(Math.max(B,G)+.05)/(Math.min(B,G)+.05)},C=R=>!c.style.getPropertyValue("--glass-op-clara")&&V(ie)>=V(R)?ie:R,me={x:0,v:0},q={x:0,v:0},te={x:0,v:0},J={x:0,v:0},U={x:0,v:0},ne={x:0,v:0},le={x:1,v:0},Xe=R=>{me.x=R.x,q.x=R.y,te.x=R.w,J.x=R.h,U.x=R.r??Math.min(R.w,R.h)/2,me.v=q.v=te.v=J.v=U.v=0},Ne=()=>[...c.querySelectorAll("[data-glass-op]")].map(R=>{let $=c.getBoundingClientRect(),B=R.getBoundingClientRect();return{el:R,x:B.left-$.left+B.width/2,y:B.top-$.top+B.height/2,w:B.width,h:B.height}}),Ze=R=>R.length>=2&&Math.min(...R.map($=>$.x+$.w/2))>Math.max(...R.map($=>$.x-$.w/2))&&Math.max(...R.map($=>$.y))-Math.min(...R.map($=>$.y))>.5,Ie=()=>{if(e==="vertical"||e==="horizontal")w=e==="vertical";else{let R=c.getAttribute("aria-orientation")??c.getAttribute("data-orientation");w=R==="vertical"||R==="horizontal"?R==="vertical":Ze(Ne())}c.style.touchAction=w?"pan-x":"pan-y"},zt=(R,$,B,G,Y)=>{if(w){let re=B.map(Ke=>Ke.y);return{x:G.x,y:j($,Math.min(...re),Math.max(...re)),w:G.w,h:G.h,r:Y}}let Me=B.map(re=>re.x);return{x:j(R,Math.min(...Me),Math.max(...Me)),y:G.y,w:G.w,h:G.h,r:Y}},gt=(R,$,B=Ne())=>{let G=w&&Ze(B),Y=null,Me=1/0;for(let re of B){let Ke=w?Math.abs(re.y-$)+(G?0:Math.max(0,Math.abs(re.x-R)-re.w/2)*4):Math.abs(re.x-R)+Math.abs(re.y-$)*4;Ke<Me&&(Me=Ke,Y=re)}return Y},xt=()=>{b=!1,ne.x=ne.v=0,A=y=!1,le.x=1,le.v=0,I?.cancel(),I=null,u&&Xe(u),delete c.dataset.glassMoving,delete c.dataset.glassTraveling,Ue.dirty=!0,setTimeout(()=>{let R=c.querySelector("[data-glass-highlight]")?.parentElement;!b&&R&&(ie=getComputedStyle(R).color)},400)},je=!1,Jt=()=>{b||!u||(Xe(u),b=!0)},Ue={canvas:i,ctx:d,dirty:!1,visible:!1,step:(R,$)=>{if(!b||!u)return!1;if($)return xt(),!1;let B=u,G=N!==null||z!==null;if(G){let Ht=Ne(),bt=N??me.x,He=z??q.x,Wt=gt(bt,He,Ht);Wt&&Ht.length&&(B=zt(bt,He,Ht,Wt,u.r))}else A&&(B={x:me.x,y:q.x,w:te.x,h:J.x,r:u.r});let Y=G?pt.drag:pt.slide,Me=Ye(me,B.x,Y,R),re=Ye(q,B.y,Y,R),Ke=Ye(te,B.w,Y,R),at=Ye(J,B.h,Y,R),Lt=B.r!==null&&Ye(U,B.r,Y,R),ct=!G&&Math.hypot(me.x-B.x,q.x-B.y)>(w?u.h:u.w)*.06;je&&!ct&&!f&&!A&&!y&&h.light(Ue,{brief:!0}),je=ct;let xe=f||ct||A;!xe||y?delete c.dataset.glassTraveling:"glassMoving"in c.dataset&&(c.dataset.glassTraveling="");let st=Ye(ne,xe?1:0,pt.press,R),De=Ye(le,y?0:1,pt.press,R);if(y&&le.x<.02)return xt(),!1;let St=Me||re||Ke||at||st||Lt||De;return!St&&!f&&!A&&!h.lit(Ue)&&xt(),St},lens:()=>{if(!b||!u)return null;let R=j(le.x,0,1.15);if(R<.02)return null;let $=j(ne.x,-.12,1.15),B=j(ne.x),G=1-B,Y=16,Me=Math.max(u.h,J.x),re=Math.round(Me*.3+6),Ke=Math.round(Me*1.1+8),at=c.getBoundingClientRect(),Lt=J.x/sr*R,ct=1+ws*$,xe=te.x/2*(1+vs*$)*R,st=J.x/2*ct*R,De=Se(sr*.42,62*Po,B),St=u.r===null,Ht=St?999:Math.min(U.x*ct*R,xe,st);return{left:-Y,top:-re,width:c.offsetWidth+2*Y,height:c.offsetHeight+re+Ke,unit:Lt,cx:Y+me.x,cy:re+q.x,hx:xe,hy:st,radius:Ht,bodyX:0,bevel:St?De:Math.min(De,Ht/Lt*1.2),band:St?void 0:De*.35,shadow:.12*Se(.55,1,B),shadowSoftness:34*Po*Se(.6,1,B),shadowOffset:22*Po*Se(.5,1,B),strength:B,color:be,surface:oe,edgeClear:0,refraction:{paint:(bt,He)=>{bt.translate(Y,re),He.translate(Y,re),Ms(bt,He,c,ie,C,()=>{Ue.dirty=!0,h.wake()})},refract:Se(6,37,B)*Po*Se(.06,1,B),magnify:.12*B,dispersion:.12*B,blurCenter:Se(.35,4,G),blurEdge:Se(2.2,4,G),frost:G},cursorLight:!0,pointerLight:!0,reflection:{height:Me,paint:(bt,He)=>{To(bt,document.body,{left:at.left-Y,top:at.top-re,width:c.offsetWidth+2*Y,height:c.offsetHeight+re+Ke},He,{skip:Wt=>Wt===i||Wt.hasAttribute("data-glass-skip"),onStale:()=>{Ue.dirty=!0,h.wake()}})}},screenX:at.left+me.x,screenY:at.top+q.x}},drawn:()=>{!b||"glassMoving"in c.dataset||(c.dataset.glassMoving="",c.dataset.glassTraveling="")},lost:()=>{clearTimeout(x),clearTimeout(K),f=!1,E=-1,N=z=null,xt()}},Ut=()=>{let R=c.querySelector("[data-glass-highlight]"),$=R?.parentElement;if(!R||!$)return null;let B=c.getBoundingClientRect(),G=$.getBoundingClientRect();if(G.width<2||G.height<2)return null;let Y=h.resolveColor(getComputedStyle(R).backgroundColor);be=[Y[0],Y[1],Y[2]];let Me=h.resolveColor(getComputedStyle(c).getPropertyValue("--glass-chao").trim()||Co(c.parentElement));oe=[Me[0],Me[1],Me[2]];let re=h.resolveColor(getComputedStyle(c).backgroundColor);ce=[Se(Me[0],re[0],re[3]),Se(Me[1],re[1],re[3]),Se(Me[2],re[2],re[3])];let Ke=getComputedStyle($);b||(ie=Ke.color);let at=ma(R,G.width,G.height);(Ke.overflowX!=="visible"||Ke.overflowY!=="visible")&&(at=Math.max(at,ma($,G.width,G.height)));let Lt=G.width,ct=G.height;return{x:G.left-B.left+Lt/2,y:G.top-B.top+ct/2,w:Lt,h:ct,r:at>=Math.min(Lt,ct)/2-.5?null:at}},ve=R=>{let $=ie,B=u,G=Ut();if(!(G&&B&&Math.abs(G.x-B.x)<.5&&Math.abs(G.y-B.y)<.5&&Math.abs(G.w-B.w)<.5&&Math.abs(G.h-B.h)<.5&&G.r===B.r)){if(A&&(A=y=!1,clearTimeout(K),I?.cancel(),I=null),!R||D||!G||!B||!Ue.visible||v.matches){u=G,b&&!f&&xt();return}ie=$,Jt(),u=G,h.wake()}};a.current=ve,ve(!1);let Zt=0,L=0,Nt=!1,Fe=R=>R.clientX-c.getBoundingClientRect().left,Qe=R=>R.clientY-c.getBoundingClientRect().top,Ct=()=>{if(x=0,!f||b||!u||!Ue.visible)return;let R=Ne();if(!R.length)return;let $=N??Zt,B=z??L,G=gt($,B,R);if(!G)return;Xe(zt($,B,R,G,u.r)),le.x=le.v=0,ne.x=1,ne.v=0,A=b=!0,N=$,z=B;let Y=c.querySelector("[data-glass-highlight]");I=Y?.animate([{opacity:getComputedStyle(Y).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,h.wake()},T=()=>{K=0,!(!A||f)&&(y=!0,I?.reverse(),h.wake())},ye=R=>{if(R.pointerId!==E)return;let $=Fe(R),B=Qe(R);!Nt&&Math.abs(w?B-L:$-Zt)<4||(Nt=!0,w?z=B:N=$,x&&(clearTimeout(x),Ct()),h.wake())},Ft=R=>{if(R.pointerId===E){if(E=-1,removeEventListener("pointermove",ye),removeEventListener("pointerup",Ft),removeEventListener("pointercancel",Ft),clearTimeout(x),x=0,f=!1,Nt&&(N!==null||z!==null)&&R.type==="pointerup"){let $=gt(N??me.x,z??q.x);$&&!$.el.querySelector("[data-glass-highlight]")?($.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),$.el.click()):A=!1}A&&(R.type==="pointercancel"?T():K=window.setTimeout(T,xs)),N=z=null,h.wake()}},Mn=R=>{if(D=!1,R.button!==0||E!==-1||v.matches||!u||!Ue.visible)return;let $=R.target instanceof Element?R.target.closest("[data-glass-op]"):null;if(!$)return;clearTimeout(x),clearTimeout(K),y&&xt(),Ie(),f=!0,E=R.pointerId,Nt=!1,Zt=Fe(R),L=Qe(R),!b&&!$.querySelector("[data-glass-highlight]")&&!$.matches(':disabled, [aria-disabled="true"], [data-disabled]')?x=window.setTimeout(Ct,ys):Jt(),addEventListener("pointermove",ye),addEventListener("pointerup",Ft),addEventListener("pointercancel",Ft),h.wake()},rt=()=>{D=!0},Qt=R=>{E!==-1&&R.preventDefault()};c.addEventListener("pointerdown",Mn),c.addEventListener("keydown",rt,{capture:!0}),c.addEventListener("dragstart",Qt);let Dt=c.style.touchAction;Ie();let en=new MutationObserver(()=>Ie());en.observe(c,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let Mt=new IntersectionObserver(([R])=>{Ue.visible=R.isIntersecting});Mt.observe(c);let tn=new ResizeObserver(()=>{Ie(),b||ve(!1)});return tn.observe(c),h.add(Ue),()=>{h.remove(Ue),d.clearRect(0,0,i.width,i.height),Mt.disconnect(),tn.disconnect(),en.disconnect(),c.removeEventListener("pointerdown",Mn),c.removeEventListener("keydown",rt,{capture:!0}),c.removeEventListener("dragstart",Qt),removeEventListener("pointermove",ye),removeEventListener("pointerup",Ft),removeEventListener("pointercancel",Ft),clearTimeout(x),clearTimeout(K),I?.cancel(),c.style.touchAction=Dt,a.current=null,delete c.dataset.glassMoving,delete c.dataset.glassTraveling}},[n,e]),dn(()=>{a.current?.(!0)},[t]),hn(Pt,{children:hn("canvas",{ref:s,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})})}It.on=!1;he.__e=t=>console.error("[vidro]",t);var xn=new Map,ya=new WeakMap,va=new WeakMap;function xa(t){let e=[],n={nodeType:1,parentNode:t,ownerDocument:document,namespaceURI:t.namespaceURI,get firstChild(){return e[0]??null},get childNodes(){return e},insertBefore(s,a){let i=a?e.indexOf(a):-1;if(i>=0)e.splice(i,0,s),t.insertBefore(s,a);else{let c=e[e.length-1];t.insertBefore(s,c?c.nextSibling:t.firstChild),e.push(s)}return s},appendChild(s){return n.insertBefore(s,null)},removeChild(s){let a=e.indexOf(s);return a>=0&&e.splice(a,1),s.remove(),s},contains:s=>e.includes(s)};return n}function ir(t,e={}){if(xn.has(t))return;t.setAttribute("data-glass-host","");let n=xa(t);Xn(lo(ha,e),n);for(let s of[...t.children])s.tagName==="STYLE"&&s.getAttribute("href")==="liquid-glass"&&s.remove();xn.set(t,n),ya.set(t,e)}function lr(t){let e=xn.get(t);e&&(Xn(null,e),xn.delete(t))}function No(){let t=performance.now();for(let e of[...xn.keys()]){if(!e.isConnected||"glassReady"in e.dataset||t-(va.get(e)??-1e9)<1500)continue;let n=e.getBoundingClientRect();if(n.width<2||n.height<2||n.bottom<0||n.top>innerHeight||n.right<0||n.left>innerWidth)continue;let s=ya.get(e)??{};s.material!=="tinted"&&(va.set(e,t),lr(e),ir(e,s))}}function Ss(){for(let t of[...xn.keys()])t.isConnected||lr(t)}var Kn=new Map,ur=["aria-pressed","aria-selected","aria-checked"],Ma=t=>{let e=t.previousElementSibling;return e instanceof HTMLInputElement?e.checked:t.classList.contains("on")||ur.some(n=>t.getAttribute(n)==="true")},cr=t=>[...t.querySelectorAll(":scope > button, :scope > label > span")],wa=t=>`${t.className}|${t.getAttribute("aria-label")}|${cr(t).map(e=>e.dataset.act+":"+e.dataset.v).join()}`;function Fo(t){let e=Kn.get(t);if(!e)return;let n=e.ops.findIndex(Ma);e.ops.forEach((s,a)=>{for(let i of["background","box-shadow","backdrop-filter","-webkit-backdrop-filter"])a===n?s.style.setProperty(i,"none","important"):s.style.removeProperty(i)}),n<0?e.marca.remove():e.marca.parentElement!==e.ops[n]&&e.ops[n].prepend(e.marca),Xn(lo(_a,{value:n}),e.pai)}function Es(t){let e=cr(t),n=e.find(Ma);if(Kn.has(t)||e.length<2||!n||!n.offsetWidth)return;let s=getComputedStyle(n),a=document.createElement("span");a.setAttribute("data-glass-highlight",""),a.setAttribute("aria-hidden","true"),a.style.cssText=`background:${s.background};box-shadow:${s.boxShadow}`,t.setAttribute("data-glass-abas","");for(let d of e)d.setAttribute("data-glass-op","");let i=getComputedStyle(e.find(d=>d!==n)).color;t.style.setProperty("--glass-op",i),(i.match(/[\d.]+/g)||[]).slice(0,3).every(d=>+d>180)&&t.style.setProperty("--glass-op-clara","1");let c=new MutationObserver(()=>Fo(t));Kn.set(t,{pai:xa(t),marca:a,ops:e,olho:c}),Fo(t),c.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class",...ur]}),t.addEventListener("change",()=>Fo(t))}function ks(t){for(let[e,n]of[...Kn]){if(e.isConnected)continue;let s=wa(e),a=n.ops.every(i=>i.dataset.act)?[...document.querySelectorAll(t)].find(i=>!Kn.has(i)&&wa(i)===s):null;if(!a){n.olho.disconnect(),Xn(null,n.pai),Kn.delete(e);continue}cr(a).forEach((i,c)=>{let d=n.ops[c];d.className=i.className;for(let h of ur)i.hasAttribute(h)?d.setAttribute(h,i.getAttribute(h)):d.removeAttribute(h)}),a.replaceWith(e),Fo(e)}}function Ts(t,e,n=""){if(!document.getElementById("lg-css")){let d=document.createElement("style");d.id="lg-css",d.textContent=ar,document.head.append(d)}let s=()=>{n&&(ks(n),document.querySelectorAll(n).forEach(Es)),Ss();for(let d of xn.keys())d.dispatchEvent(new Event("glass-measure"));for(let d of document.querySelectorAll(t)){if(xn.has(d)||d.closest("[data-glass-skip]"))continue;let h=e(d);h&&ir(d,h)}setTimeout(No,700)},a=!1,i=d=>d.nodeName==="CANVAS"||d.nodeName==="STYLE"||d instanceof Element&&d.hasAttribute("data-glass-highlight");new MutationObserver(d=>{d.every(h=>[...h.addedNodes,...h.removedNodes].every(i))||a||(a=!0,requestAnimationFrame(()=>{a=!1,s()}))}).observe(document.body,{childList:!0,subtree:!0}),s();for(let d of[1200,3e3,6e3])setTimeout(No,d);let c=0;addEventListener("scroll",()=>{clearTimeout(c),c=window.setTimeout(No,250)},{passive:!0,capture:!0})}window.LiquidGlass={iniciar:Ts,ligar:ir,desligar:lr,reavivar:No};})();
