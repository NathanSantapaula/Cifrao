(()=>{var re,ur,ca,en,Bo,_o,cr,go,dr,Ao,Po,da,no=Symbol.for("pv"),wo={},yo=[],fa=/^m(i|n|o|s|text|space)$/,No=Array.isArray,Fo=yo.slice,xn=Object.assign;function yn(t){t&&t.parentNode&&t.remove()}function xo(t,e,o){var s,a,l,u={},c=arguments.length;for(l in e)l=="key"?s=e[l]:l=="ref"&&typeof t!="function"?a=e[l]:u[l]=e[l];return c>2&&(u.children=c>3?Fo.call(arguments,2):o),to(t,u,s,a,null)}function to(t,e,o,s,a){var l={type:t,props:e,key:o,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:no,__v:a||++ur,__i:-1,__u:0};return!a&&re.vnode&&re.vnode(l),l}function Tt(t){return t.children}function tn(t,e){this.props=t,this.context=e,this.__g=0}function vn(t,e){if(e!=null){for(var o;e<t.__k.length;e++)if((o=t.__k[e])&&o.__e)return o.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&vn(t.__,t.__i+1)}function ir(t){(8&t.__g||(t.__g|=8,en.push(t),_o++))&&Bo==re.debounceRendering||((Bo=re.debounceRendering)||queueMicrotask)(fr)}function fr(){try{for(var t,e,o,s,a,l,u,c=1;en.length;)if(re.__k&&re.__k(),en.length>c&&en.sort(cr),t=en.shift(),c=en.length,t&&8&t.__g&&(a=t.__P)&&(s=(e=t.__v).__e,l=[],u=[],(o=xn({constructor:no},e)).__v=e.__v+1,re.vnode&&re.vnode(o),Oo(a,o,e,t.__n,a.namespaceURI,32&e.__u?[s]:null,l,s||vn(e),32&e.__u,u),o.__v=e.__v,o.__.__k[o.__i]=o,gr(l,o,u),e.__=e.__e=null,o.__e!=s))for(;(o=o.__)&&o.__c&&!o.props.__P;)o.__e=null,o.__k.some(function(b){return b&&(o.__e=b.__e)})}finally{(_o=en.length)&&(Bo||queueMicrotask)(fr)}}function hr(t,e,o,s,a,l,u,c,b,_,d){var w,M,h,R,G,F,U,A=s.__k||yo;for(No(e)||(e=[e]),b=ha(o,e,A,b,F=e.length),w=0;w<F;w++)(h=o.__k[w])!=null&&(M=~h.__i&&A[h.__i]||wo,h.__i=w,U=Oo(t,h,M,a,l,u,c,b,_,d),R=h.__e,(M.ref!=h.ref||8&M.__u)&&(M.ref&&Go(M.ref,null,h,M),h.ref&&d.push(h.ref,h.__c||R,h)),G=G||R,!(4&h.__u)||h.__v&&b&&b==M.__e&&typeof h.type=="function"?typeof h.type=="function"&&U!==void 0?b=U:R&&(b=R.nextSibling):b=mr(h,b,t,!M.__v),M.__&&(M.__=M.__e=null),h.__u&=-21);return o.__e=G,b}function ha(t,e,o,s,a){var l,u,c,b,_,d,w,M,h,R=o.length,G=R,F=0,U=0,A=t.__k=Array(a);for(l=0;l<a;l++)(u=e[l])!=null&&typeof u!="boolean"&&typeof u!="function"?(typeof u!="object"||u.constructor===String?u=A[l]=to(null,u):No(u)?u=A[l]=to(Tt,{children:u}):u.constructor===no&&u.__b?u=A[l]=to(u.type,u.props,u.key,u.ref,u.__v):A[l]=u,b=l+F,u.__=t,u.__b=t.__b+1,c=null,~(_=u.__i=ma(u,o,b,G))&&(G--,(c=o[_])&&(c.__u|=2)),c&&c.__v?(u.__u|=16,_==b-1?F--:_==b+1?F++:_!=b&&(_>b?F--:F++,U=1)):(~_||(a>R?F--:a<R&&F++),typeof u.type!="function"&&(u.__u|=4))):A[l]=null;if(U){for(d=[],w=[],l=0;l<a;l++)if((u=A[l])&&16&u.__u){for(F=0,M=d.length;F<M;)d[h=F+M>>1]<u.__i?F=h+1:M=h;d[F]=u.__i,w[l]=F+1}for(F=d.length;l--;)w[l]&&(w[l]==F?F--:A[l].__u|=4)}if(G)for(l=0;l<R;l++)!(c=o[l])||2&c.__u||(c.__e==s&&(s=vn(c)),Io(c,c));return s}function mr(t,e,o,s){var a,l,u,c,b;if(typeof t.type=="function"){if(t.props.__P)return e;if(a=t.__k)for(l=0;l<a.length;l++)(u=a[l])&&(u.__=t,e=mr(u,e,o,!1));return e}for(e&&!e.parentNode&&(e=vn(t))&&!e.parentNode&&(e=null),c=t.__e,b=e;b&&b.nodeType==8;)b=b.nextSibling;for(c!=b&&(!s&&o.moveBefore&&c.parentNode?o.moveBefore(c,e):o.insertBefore(c,e||null)),e=c;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Do(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(No(t)?t.some(function(o){Do(o,e)}):e.push(t)),e}function ma(t,e,o,s){var a,l=t.key,u=t.type,c=e[o],b=c&&!(2&c.__u);if(c===null&&l==null||b&&l==c.key&&u==c.type)return o;if(s>(b?1:0)){for(a=o-1;a>=0;a--)if((c=e[a])&&!(2&c.__u)&&l==c.key&&u==c.type)return a;for(a=o+1;a<e.length;a++)if((c=e[a])&&!(2&c.__u)&&l==c.key&&u==c.type)return a}return-1}function lr(t,e,o){o==null&&(o=""),e[0]=="-"?t.setProperty(e,o):t[e]=o}function po(t,e,o,s,a){var l,u;if(e=="style")if(typeof o=="string")t.style.cssText=o;else{if(typeof s=="string"&&(t.style.cssText=s=""),s)for(e in s)o&&e in o||lr(t.style,e);if(o)for(e in o)s&&o[e]===s[e]||lr(t.style,e,o[e])}else if(e[0]=="o"&&e[1]=="n")typeof o!="function"&&(o=null),(t.__e||(t.__e={}))[e]=o,o&&typeof s=="function"||(u=Po[e]||(Po[e]=pa(e)),(t.__a||(t.__a={}))[e]=Ao,l=e!=(e=e.replace(dr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),o?t.addEventListener(e,u,l):t.removeEventListener(e,u,l));else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=o??"")}catch{}if(typeof o=="function")return;o==null||o===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&o==1?"":o)}}function pa(t){return function(e){var o=this.__e;if(o){if(o=o[t],e[go]==null)e[go]=Ao++;else if(e[go]<this.__a[t])return;return o(re.event?re.event(e):e)}}}function Oo(t,e,o,s,a,l,u,c,b,_){var d,w,M,h,R,G,F,U,A,S,v,Q,D,de,J,le,se,fe,W=e.type;if(e.constructor!==no)return null;128&o.__u&&(b=32&o.__u,d=o.__c.__z)&&(e.__u|=b,w=l=[],d.nodeType==8?c=bo(d,l):l.push(d),c=l[0]||c),(d=re.__b)&&d(e);e:if(typeof W=="function"){M=u.length;try{if(U=e.props,A=(d=W.prototype)&&d.render,S=(d=W.contextType)&&s[d.__c],v=d?S?S.props.value:d.__:s,(h=o.__c)?(e.__c=h,2&h.__g&&(h.__g|=1)):(A?e.__c=h=new W(U,v):(e.__c=h=new tn(U,v),h.constructor=W,h.render=ba),S&&S.sub(h),h.state||(h.state={}),h.__n=s,h.__g|=8,h.__h=[],h.__k=[]),A&&(h.__s||(h.__s=h.state),W.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=xn({},h.__s)),xn(h.__s,W.getDerivedStateFromProps(U,h.__s)))),R=h.props,G=h.state,h.__v=e,o.__c){if(U!==R&&A&&!W.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(U,v),e.__v==o.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(U,h.__s,v)===!1){e.__v!=o.__v&&(h.props=U,h.state=h.__s,h.__g&=-9),e.__e=o.__e,e.__k=o.__k,e.__k.some(function(T){T&&(T.__=e)}),yo.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&u.push(h),c=vn(o);break e}h.componentWillUpdate&&h.componentWillUpdate(U,h.__s,v),A&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(R,G,F)})}else A&&!W.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),A&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=v,h.props=U,h.__P=t,h.__g&=-5,Q=re.__r,D=A?1:25;do h.__g&=-9,Q&&Q(e),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--D);A&&(yo.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(s=xn({},s,h.getChildContext())),A&&o.__c&&h.getSnapshotBeforeUpdate&&(F=h.getSnapshotBeforeUpdate(R,G)),de=d&&d.type===Tt&&d.key==null?d.props.children:d,U.__P&&(d=c,a=(t=U.__P).namespaceURI,b=l=null,o.props&&o.props.__P!=t&&(o.__k.some(function(T){T&&Io(T,T)}),o.__k=null),c=o.__k&&vn(o,0)),c=hr(t,de,e,o,s,a,l,u,c,b,_),U.__P&&(e.__e=null,c=d),e.__u&=-161,w&&w.some(yn),h.__h.length&&u.push(h),1&h.__g&&(h.__g&=-4)}catch(T){if(u.length=M,e.__v=null,b||l)if(T&&T.then){if(e.__u|=128|b,l){for(~(se=l.indexOf(c||void 0))||(se=l.length);(fe=l[se-1])&&fe.nodeType==8;)se--;for(;se<l.length;se++)if(fe=l[se])if(l[se]=null,J){if(fe==le)break}else{if(fe.nodeType!=8)break;fe.data.startsWith("$s")&&(le=bo(J=fe))}}if(!J){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;J=c}(d=bo(J=e.__c.__z||(e.__c.__z=J)))?(e.__e=J,c=d):e.__e=c,c=c&&c.nextSibling}else l&&l.some(yn);else e.__e=o.__e;e.__k||(e.__k=o.__k||[]),e.__k.some(function(ge){ge&&(ge.__=e)}),T&&T.then||pr(e),(d=o.__c)&&d.__v!=e&&((e.__c=d).__v=e),re.__e(T,e,o)}}else c=e.__e=ga(o.__e,e,o,s,a,l,u,b,_,t);return(d=re.diffed)&&d(e),c}function bo(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var o=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))o++;else if(t.data.startsWith("/$s")&&!--o)return t}e&&e.push(t)}}function pr(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(pr))}function gr(t,e,o){for(var s=0;s<o.length;)Go(o[s++],o[s++],o[s++]);re.__c&&re.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(l){l.call(a)})}catch(l){re.__e(l,a.__v)}})}function ga(t,e,o,s,a,l,u,c,b,_){var d,w,M,h,R,G,F,U,A=o.props||wo,S=e.props,v=e.type;if(v=="svg"?a="http://www.w3.org/2000/svg":v=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),l){for(d=0;d<l.length;d++)if((R=l[d])&&(v?R.localName==v:R.nodeType==3)){t=R,l[d]=null;break}}if(!t){if(U=_.ownerDocument||document,!v)return U.createTextNode(S);t=U.createElementNS(a,v,S.is?S:_),c&&(re.__m&&re.__m(e,l),c=!1),l=null}if(v){if(_=v=="template"&&t.content||t,l=v=="textarea"&&S.defaultValue!=null?null:l&&Fo.call(_.childNodes),!c&&l)for(A={},d=0;d<t.attributes.length;d++)A[(R=t.attributes[d]).name]=R.value;for(d in A)R=A[d],d=="dangerouslySetInnerHTML"?M=R:d=="children"||d in S||d=="value"&&"defaultValue"in S||d=="checked"&&"defaultChecked"in S||po(t,d,null,R,a);for(d in S)R=S[d],d=="children"?h=R:d=="dangerouslySetInnerHTML"?w=R:d=="value"?G=R:d=="checked"?F=R:c&&typeof R!="function"||A[d]===R||po(t,d,R,A[d],a);w?(c||M&&(w.__html==M.__html||w.__html==t.innerHTML)||(t.innerHTML=w.__html),e.__k=[]):(M&&(t.textContent=""),(v=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&fa.test(v))&&(a="http://www.w3.org/1999/xhtml"),hr(_,h,e,o,s,a,l,u,l?l[0]:o.__k&&vn(o,0),c,b),l&&l.some(yn)),c&&v!="textarea"||(d="value",v=="progress"&&G==null?t.removeAttribute(d):G==null||G===t[d]&&(v!="progress"||G)||po(t,d,G,A[d],a),d="checked",F!=null&&F!=t[d]&&po(t,d,F,A[d],a))}else A===S||c&&t.data==S||(t.data=S);return t}function Go(t,e,o,s){try{typeof t=="function"?e?e.__x=t(e)||1:s&&(s=s.__c||s.__e)&&(e=s.__x)&&(s.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(a){re.__e(a,o)}}function Io(t,e,o){var s,a,l,u;if(re.unmount&&re.unmount(t),!(s=t.ref)||s.current&&s.current!=t.__e||Go(s,null,e,t),s=t.__c){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(c){re.__e(c,e)}s.__P=s.__n=null}if(s=t.__k)for(u=0;u<s.length;u++)s[u]&&Io(s[u],e,typeof t.type!="function"||o&&!t.props.__P);o||((s=t.__c)&&(s=s.__z)&&(a=bo(s,l=[]))&&(s==t.__e&&l.some(yn),yn(a),yn(s)),yn(t.__e)),t.__e=t.__c=t.__=null}function ba(t,e,o){return this.constructor(t,o)}function vo(t,e){var o,s,a,l;re.__&&re.__(t,e),e.nodeType==9&&(e=e.documentElement),s=(o=t&&32&t.__u)?null:e.__k,e.__k=to(Tt,{children:[t]}),a=[],l=[],Oo(e,e.__k,s||wo,wo,e.namespaceURI,s?null:e.firstChild?Fo.call(e.childNodes):null,a,s?s.__e:e.firstChild,o,l),gr(a,e.__k,l),e.__k.props.children=null}re={__e:function(t,e,o,s){for(var a,l,u;e=e.__;)if((a=e.__c)&&(e=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((u=(l=a.constructor)&&l.getDerivedStateFromError)&&a.setState(l.getDerivedStateFromError(t)),a.componentDidCatch&&(a.componentDidCatch(t,s||{}),u=1),u&&8&a.__g)return void(a.__g|=2)}catch(c){t=c}}throw _o=0,t}},ur=0,ca=function(t){return t!=null&&t.constructor===no},tn.prototype.setState=function(t,e){var o=this.__s;o&&o!=this.state||(o=this.__s=xn({},this.state)),typeof t=="function"&&(t=t(xn({},o),this.props)),t&&(xn(o,t),this.__v&&(e&&this.__k.push(e),ir(this)))},tn.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),ir(this))},tn.prototype.render=Tt,en=[],_o=0,cr=function(t,e){return t.__v.__b-e.__v.__b},go=Symbol(),dr=/(PointerCapture)$|Capture$/i,Ao=0,Po={},da=0;var Sr,Mn,br,_a=Object.is,zo=0,Er=[],Mo=[],qe=re,_r=qe.__r,wr=qe.diffed,yr=qe.__c,xr=qe.unmount;function kr(t){var e=Sr++;qe.__h&&qe.__h(Mn,e,zo||t),zo=0;var o=Mn.__H||(Mn.__H={__:[],__h:[]});return o.__[e]||(o.__[e]={})}function Fn(t,e){var o=kr(3);!qe.__s&&Cr(o.__H,e)&&(o.__P=!0,o.__=t,o.u=e,Mn.__H.__h.push(o))}function Ct(t){return zo=5,Rr(function(){return{current:t}},[])}function Rr(t,e){var o=kr(7);return Cr(o.__H,e)&&(o.__=t(),o.__H=e),o.__}function Tr(t){for(var e,o=[],s=function(){try{oo(e)}catch(a){t?qe.__e(a,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw a},o.push(e))}};e=Mo.shift();)s();Mo=o}function wa(){var t;do for(Tr(1);t=Er.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(oo),e.__h.some(Uo),e.__h=[]}catch(o){e.__h=[],qe.__e(o,t.__v)}}while(Mo.length)}qe.__k=Tr,qe.__r=function(t){_r&&_r(t);var e=t.__c,o=e.__H;o&&(Mn==e?e.__h=[]:(o.__h.some(oo),o.__h.some(Uo)),o.__h=[],o.__.some(function(s){s.__N&&(s.__=s.__N),s.u=s.__N=void 0})),Mn=e,Sr=0},qe.diffed=function(t){wr&&wr(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Mr(Er.push(e)),e.__H.__.some(function(o){o.u&&(o.__H=o.u)})),Mn=null},qe.__c=function(t,e){e.some(function(o){try{o.__h.some(oo),o.__h=o.__h.filter(function(s){return!s.__||Uo(s)})}catch(s){o.__h=[function(){throw s}]}}),yr&&yr(t,e)},qe.unmount=function(t){xr&&xr(t);var e,o,s=t.__c;s&&s.__H&&(s.__H.__.some(function(a){try{if(a.__P&&a.__c){if(o===void 0){for(o=t.__;o&&(!o.__c||!o.__c.__P);)o=o.__;o=o&&o.__c}a.__P=o,Mr(Mo.push(a))}else oo(a)}catch(l){e=l}}),s.__H=void 0,e&&qe.__e(e,s.__v))};var vr=typeof requestAnimationFrame=="function";function ya(t){var e=function(){clearTimeout(o),vr&&cancelAnimationFrame(s),setTimeout(t)},o=setTimeout(e,35),s=vr&&requestAnimationFrame(e)}function Mr(t){t!=1&&br==qe.requestAnimationFrame||((br=qe.requestAnimationFrame)||ya)(wa)}function oo(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function Uo(t){t.__c=t.__()}function Cr(t,e){return!t||t.length!=e.length||e.some(function(o,s){return!_a(o,t[s])})}var Lr=Object.assign;var Ea=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var ka=Symbol.for("react.element"),Ra=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ta=/[A-Z0-9]/g,Ca=typeof document<"u";var La=function(t){return/fil|che|rad/.test(t)};tn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(tn.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Br=re.event;re.event=function(t){return Br&&(t=Br(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Ba={configurable:!0,get:function(){return this.class}},Pr=re.vnode;re.vnode=function(t){if(typeof t.type=="string")(function(s){var a=s.props,l=s.type,u={},c=l.indexOf("-")==-1;for(var b in a){var _=a[b];if(!(b=="value"&&"defaultValue"in a&&_==null||Ca&&b=="children"&&l=="noscript"||b=="class"||b=="className")){if(b=="style"&&_&&_.constructor==Object){var d=void 0;for(var w in _)typeof _[w]!="number"||Ea.test(w)||(d||(d=_=Lr({},_)),_[w]+="px")}else if(b=="defaultValue"&&"value"in a&&a.value==null)b="value";else if(b=="download"&&_===!0)_="";else if(b=="translate"&&_==="no")_=!1;else if(b[0]=="o"&&b[1]=="n"){var M=b.toLowerCase();M=="ondoubleclick"?b="ondblclick":M!="onchange"||l!="input"&&l!="textarea"||La(a.type)?M=="onfocus"?b="onfocusin":M=="onblur"&&(b="onfocusout"):M=b="oninput",M=="oninput"&&u[b=M]&&(b="oninputCapture")}else c&&b!="children"&&Ra.test(b)?b=b.replace(Ta,"-$&").toLowerCase():_===null&&(_=void 0);u[b]=_}}l=="select"&&(function(h,R){var G=R.defaultValue!=null?R.defaultValue:R.multiple&&Array.isArray(R.value)?R.value:null;G!=null&&(R.value=Do(h.children).forEach(function(F){F.props.selected=R.multiple?G.indexOf(F.props.value)!=-1:G==F.props.value}))})(a,u),a.class&&!a.className?(u.class=a.class,Object.defineProperty(u,"className",Ba)):a.className&&(u.class=u.className=a.className),s.props=u})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=Lr({},t.props);for(var o in t.type.defaultProps)e[o]===void 0&&(e[o]=t.type.defaultProps[o]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=ka,Pr&&Pr(t)};var Pa=["TopLeft","TopRight","BottomRight","BottomLeft"];function Ar(t,e,o){let s=t.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,o/2);let a=t.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===t.borderTopRightRadius&&a===t.borderBottomRightRadius&&a===t.borderBottomLeftRadius?Math.min(parseFloat(a)||0,e/2,o/2):Pa.map(l=>{let[u="0",c=u]=t[`border${l}Radius`].split(" ");return{x:Math.max(0,Sn(u,e)),y:Math.max(0,Sn(c,o))}})}var Wr=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),Aa=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(o=>({x:Math.max(0,o.x-e),y:Math.max(0,o.y-e)})),ao=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Vt(t,e){let o=[],s=0,a=0;for(let l=0;l<t.length;l++){let u=t[l];u==="("?s++:u===")"?s--:u===e&&s===0&&(o.push(t.slice(a,l)),a=l+1)}return o.push(t.slice(a)),o.map(l=>l.trim()).filter(Boolean)}var Sn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Dn(t,e){if(!t)return e/2;let o=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return o?e*Number(o[1])/100+(o[2]==="-"?-1:1)*Number(o[3]):/^-?[\d.]/.test(t)?Sn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Xo(t,e,o){let[s,a,l,u]=Vt(t," ");return u?[s==="right"?e-Dn(a,e):Dn(a,e),l==="bottom"?o-Dn(u,o):Dn(u,o)]:((s==="top"||s==="bottom"||a==="left"||a==="right")&&([s,a]=[a,s]),[Dn(s,e),Dn(a,o)])}var Nr=new WeakMap;function Gn(t,e=""){let o=Nr.get(t);if(o&&o.key===e)return o.ok;let s=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let l=a.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(t,0,0,1,1),l.getImageData(0,0,1,1),s=!0)}catch{}return Nr.set(t,{key:e,ok:s}),s}var Wo=new WeakMap;function Vo(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let o=Wo.get(t);if(!o){let s=o=new Set;Wo.set(t,s),t.addEventListener("load",()=>{Wo.delete(t),s.forEach(a=>a())},{once:!0})}return o.add(e),!1}var Na=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},So=new Map;function Hr(t){let e=So.get(t);return e||(So.size>200&&So.clear(),e=new Image,Na(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,So.set(t,e)),e}function Fr(t,e,o,s,a,l,u){let c=u.objectFit,b=a.w,_=a.h;if(c!=="fill"){let h=Math.min(a.w/o,a.h/s),R=c==="cover"?Math.max(a.w/o,a.h/s):c==="none"?1:c==="scale-down"?Math.min(1,h):h;b=o*R,_=s*R}let[d,w]=Xo(u.objectPosition,a.w-b,a.h-_),M=Wr(l)||b>a.w+.5||_>a.h+.5;M&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,l),t.clip()),t.drawImage(e,a.x+d,a.y+w,b,_),M&&t.restore()}var Dr=new WeakMap,Or=!1;function Fa(t,e,o,s,a,l){if(Or)return;let u=`${o}|${l}|${Math.round(s.w)}x${Math.round(s.h)}`,c=Dr.get(e);if(!c||c.key!==u){let b=e.cloneNode(!0),_=[e,...e.querySelectorAll("*")],d=[b,...b.querySelectorAll("*")];_.forEach((M,h)=>{let R=getComputedStyle(M),G=d[h];G.removeAttribute("class"),G.style.fill=R.fill,G.style.stroke=R.stroke,G.style.animation="none"}),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),b.setAttribute("width",String(s.w)),b.setAttribute("height",String(s.h)),b.style.color=o;let w=new Image;w.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(b))}`,c={key:u,image:w},Dr.set(e,c)}Vo(c.image,a)&&(Gn(c.image)?t.drawImage(c.image,s.x,s.y,s.w,s.h):Or=!0)}function Gr(t,e){let o=[];for(let s of t){let a=Vt(s," "),l=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)l.unshift(a.pop());if(!a.length)continue;let u=a.join(" ").replace(/currentcolor/gi,e);l.length||o.push({color:u,at:null,px:!1});for(let c of l)o.push({color:u,at:parseFloat(c),px:c.endsWith("px")})}return o.length>1?o:null}function $r(t,e){let o=/^url\((['"]?)(.*)\1\)$/.exec(t);if(o)return{kind:"url",src:o[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!s)return null;let a=!!s[1],l=Vt(s[3],","),u=l[0]??"",c=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),b=c===""&&u!=="";if(s[2]==="linear"){let R=Math.PI,G="",F=b;if(/^to\s/.test(c)){let A=/top/.test(c)?"t":/bottom/.test(c)?"b":"",S=/left/.test(c)?"l":/right/.test(c)?"r":"";A&&S?G=A+S:R={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[A||S]??Math.PI,F=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)){let A=parseFloat(c);R=c.endsWith("turn")?A*Math.PI*2:c.endsWith("grad")?A*Math.PI/200:c.endsWith("rad")?A:A*Math.PI/180,F=!0}let U=Gr(F?l.slice(1):l,e);return U&&{kind:"linear",repeating:a,stops:U,angle:R,corner:G}}let _=b||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c),[d="",w="center"]=_?c.split(/\s*\bat\s+/):[],M=d.match(/-?[\d.]+(px|%)/g)??[],h=Gr(_?l.slice(1):l,e);return h&&{kind:"radial",repeating:a,stops:h,circle:/circle/.test(d)||M.length===1,extent:/(closest|farthest)-(side|corner)/.exec(d)?.[0]??"farthest-corner",size:M,at:w}}var Eo=new Map;function Da(t){let e=t.backgroundImage,o=/currentcolor/i.test(e)?`${e}|${t.color}`:e,s=Eo.get(o);return s||(Eo.size>300&&Eo.clear(),s=Vt(e,",").map(a=>$r(a,t.color)),Eo.set(o,s)),s}function Ir(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let o=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return o?`${o[1]} / 0)`:t}function zr(t,e,o,s=1){let a=t.map(d=>d.at===null?null:d.px?d.at/Math.max(e,1e-6):d.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let d=1;d<a.length;d++){if(a[d]===null){let w=d;for(;a[w]===null;)w++;let M=a[d-1],h=Math.max(a[w],M);for(let R=d;R<w;R++)a[R]=M+(h-M)*(R-d+1)/(w-d+1)}a[d]=Math.max(a[d],a[d-1])}let l=[];t.forEach((d,w)=>{let M=a[w],h=t[w-1],R=t[w+1],G=!ao(d.color),F=G&&!!h&&ao(h.color),U=G&&!!R&&ao(R.color);F&&l.push([M,Ir(h.color)]),U&&l.push([M,Ir(R.color)]),!F&&!U&&l.push([M,d.color])});let u=l[0][0],c=l[l.length-1][0],b=c-u;if(o&&b>1e-4){let d=Math.floor(-u/b),w=Math.ceil((s-u)/b)-d;if(w>200)return null;let M=l;l=[];for(let h=d;h<d+w;h++)for(let[R,G]of M)l.push([R+h*b,G]);u+=d*b,c=u+w*b}let _=Math.max(c-u,.02/Math.max(e,1e-6));return{from:u,to:u+_,stops:l.map(([d,w])=>[Math.min(1,Math.max(0,(d-u)/_)),w])}}function Xr(t,e,o,s){if(e.kind==="linear"){let R=e.angle;if(e.corner){let D=Math.atan2(s,o);R={tr:D,br:Math.PI-D,bl:Math.PI+D,tl:-D}[e.corner]??D}let G=Math.sin(R),F=Math.cos(R),U=Math.abs(o*G)+Math.abs(s*F),A=zr(e.stops,U,e.repeating);if(!A)return;let S=D=>o/2+G*U*(D-.5),v=D=>s/2-F*U*(D-.5),Q=t.createLinearGradient(S(A.from),v(A.from),S(A.to),v(A.to));for(let[D,de]of A.stops)Q.addColorStop(D,de);t.fillStyle=Q,t.fillRect(0,0,o,s);return}let[a,l]=Xo(e.at,o,s),u=[Math.abs(a),Math.abs(o-a)],c=[Math.abs(l),Math.abs(s-l)],b=e.extent.startsWith("closest")?Math.min:Math.max,_=b(...u),d=b(...c);if(e.size.length?(_=Sn(e.size[0],o),d=e.size[1]?Sn(e.size[1],s):_):e.circle?_=d=e.extent.endsWith("corner")?Math.hypot(_,d):b(_,d):e.extent.endsWith("corner")&&(_*=Math.SQRT2,d*=Math.SQRT2),_<.01||d<.01)return;let w=zr(e.stops,_,e.repeating,Math.hypot(Math.max(...u)/_,Math.max(...c)/d));if(!w)return;let M=Math.max(0,_*w.from),h=t.createRadialGradient(0,0,M,0,0,Math.max(_*w.to,M+.001));for(let[R,G]of w.stops)h.addColorStop(R,G);t.save(),t.translate(a,l),t.scale(1,d/_),t.fillStyle=h,t.fillRect(-a,-l*_/d,o,s*_/d),t.restore()}function Oa(t,e,o,s,a){let l=Da(e),u=Vt(e.backgroundSize,","),c=Vt(e.backgroundPosition,","),b=Vt(e.backgroundRepeat,",");for(let _=l.length-1;_>=0;_--){let d=l[_];if(!d)continue;let w=null,M=o.w,h=o.h;if(d.kind==="url"){if(w=Hr(d.src),!Vo(w,a)||!Gn(w))continue;M=w.naturalWidth,h=w.naturalHeight}let R=u[_%u.length]??"auto";if(R==="cover"||R==="contain"){let W=(R==="cover"?Math.max:Math.min)(o.w/M,o.h/h);M*=W,h*=W}else{let[W="auto",T="auto"]=Vt(R," "),ge=M/h;W!=="auto"&&(M=Sn(W,o.w)),T!=="auto"&&(h=Sn(T,o.h)),w&&W!=="auto"&&T==="auto"&&(h=M/ge),w&&W==="auto"&&T!=="auto"&&(M=h*ge)}if(!(M>=.5&&h>=.5))continue;let[G,F]=Xo(c[_%c.length]??"0% 0%",o.w-M,o.h-h),U=b[_%b.length]??"repeat",[A,S=A]=U.split(" "),v=U!=="repeat-y"&&A!=="no-repeat",Q=U!=="repeat-x"&&S!=="no-repeat",D=o.x+G,de=o.y+F,J=v?Math.floor((s.x-D)/M):0,le=v?Math.floor((s.x+s.w-D-.01)/M):0,se=Q?Math.floor((s.y-de)/h):0,fe=Q?Math.floor((s.y+s.h-de-.01)/h):0;if(!((le-J+1)*(fe-se+1)>400))try{for(let W=se;W<=fe;W++)for(let T=J;T<=le;T++)t.save(),t.translate(D+T*M,de+W*h),w?t.drawImage(w,0,0,M,h):Xr(t,d,M,h),t.restore()}catch{t.restore()}}}function Ga(t,e,o,s,a,l,u,c){let b=e.textContent??"",_=b.replace(/\s+/g," ").trim();if(!_)return;c.selectNodeContents(e);let d=[...c.getClientRects()].filter(S=>S.width>.5);if(!d.some(u))return;let w=o.textTransform;w==="uppercase"?_=_.toLocaleUpperCase(l):w==="lowercase"?_=_.toLocaleLowerCase(l):w==="capitalize"&&(_=_.replace(/(^|\s)(\S)/g,(S,v,Q)=>v+Q.toUpperCase()));let M=o.direction==="rtl";t.font=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=o.letterSpacing==="normal"?"0px":o.letterSpacing),t.direction=M?"rtl":"ltr",t.textAlign="left",t.fillStyle=o.color,t.textBaseline="alphabetic";let h=t.measureText("Hg\u0130\u015F"),R=h.fontBoundingBoxAscent,G=h.fontBoundingBoxDescent,F=t.measureText(" ").width,U=_.split(" "),A=0;d.forEach((S,v)=>{let Q="";if(v===d.length-1)Q=U.slice(A).join(" ");else for(;A<U.length;){let J=Q?`${Q} ${U[A]}`:U[A];if(Q&&t.measureText(J).width>S.width+1)break;Q=J,A++}if(!Q||!u(S))return;let D=v===0&&!M&&/^\s/.test(b)&&S.width-t.measureText(Q).width>F*.5?F:0,de=S.top-a+(S.height-(R+G))/2+R;t.fillText(Q,S.left-s+D,de)})}var Ot;function Ia(t,e,o,s){let a=t.getTransform(),l=a.a,u=a.d,c=Math.max(0,Math.floor(e.x*l+a.e)),b=Math.max(0,Math.floor(e.y*u+a.f)),_=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*l+a.e))-c,d=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*u+a.f))-b;if(_<1||d<1)return;let w=Math.ceil(s*l*3);Ot??(Ot=document.createElement("canvas")),Ot.width=_+2*w,Ot.height=d+2*w;let M=Ot.getContext("2d");M&&(M.imageSmoothingEnabled=!1,M.drawImage(t.canvas,c,b,_,d,w,w,_,d),M.drawImage(Ot,w,w,1,d,0,w,w,d),M.drawImage(Ot,w+_-1,w,1,d,w+_,w,w,d),M.drawImage(Ot,0,w,_+2*w,1,0,0,_+2*w,w),M.drawImage(Ot,0,w+d-1,_+2*w,1,0,w+d,_+2*w,w),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,o),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(c,b,_,d),t.filter=`blur(${s*l}px)`,t.drawImage(Ot,c-w,b-w),t.restore())}function za(t,e){let o=t.maskImage||t.webkitMaskImage;if(!o||o==="none"||!o.includes("gradient(")||Vt(o,",").length!==1)return null;let s=t.maskSize||"auto",a=t.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(a))return null;let u=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(o)?e.w:e.h,c=o.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(_,d,w,M)=>`${u*Number(d)/100+(w==="-"?-1:1)*Number(M)}px`);if(c.includes("calc("))return null;let b=$r(c,t.color);return b&&b.kind!=="url"?b:null}var Ho=[],ro=0;function Ua(t,e,o,s){let a=t.getTransform(),l=Math.max(0,Math.floor(e.x*a.a+a.e)),u=Math.max(0,Math.floor(e.y*a.d+a.f)),c=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a.a+a.e))-l,b=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*a.d+a.f))-u;if(c<1||b<1)return;let _=Ho[ro]??(Ho[ro]=[document.createElement("canvas"),document.createElement("canvas")]),d=_.map(h=>(h.width=c,h.height=b,h.getContext("2d"))),[w,M]=d;if(!w||!M)return void s();w.drawImage(t.canvas,l,u,c,b,0,0,c,b),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),ro++;try{s()}finally{ro--,t.restore()}M.drawImage(t.canvas,l,u,c,b,0,0,c,b);try{for(let[h,R]of[[w,"destination-out"],[M,"destination-in"]])h.globalCompositeOperation=R,h.setTransform(a.a,0,0,a.d,a.e-l+e.x*a.a,a.f-u+e.y*a.d),Xr(h,o,e.w,e.h),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(l,u,c,b),t.drawImage(_[0],l,u),t.globalCompositeOperation="lighter",t.drawImage(_[1],l,u),t.restore()}function Wa(t,e){let o=t.position!=="static",s=(o||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[o||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Ha(t,e){if(!t||t==="none")return null;let o=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(o){let G=new Path2D;return G.addPath(new Path2D(o[1]),new DOMMatrix().translate(e.x,e.y)),G}let s=/^inset\((.*)\)$/s.exec(t);if(!s)return null;let[a,l=""]=s[1].split(/\s+round\s+/),u=(G,F)=>G.endsWith("%")?parseFloat(G)/100*F:parseFloat(G)||0,c=a.trim().split(/\s+/),b=u(c[0],e.h),_=u(c[1]??c[0],e.w),d=u(c[2]??c[0],e.h),w=u(c[3]??c[1]??c[0],e.w),M=Math.max(0,e.w-w-_),h=Math.max(0,e.h-b-d),R=new Path2D;return R.roundRect(e.x+w,e.y+b,M,h,Math.min(l?u(l.trim().split(/\s+/)[0],Math.min(M,h)):0,M/2,h/2)),R}var $a=["Top","Right","Bottom","Left"],On=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Ur=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,$o;function Xa(t){if($o?.of===t)return $o.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return $o={of:t,is:e},e}function qo(t,e,o){let{origin:s,region:a,pinnedIn:l,skip:u,onStale:c,cacheKey:b=document.documentElement.className,found:_}=o,d=s.left,w=s.top,M=[],h=S=>!a||S.right>a.left&&S.left<a.right&&S.bottom>a.top&&S.top<a.bottom,R=Xa(document.documentElement.lang),G=document.createRange(),F=(S,v,Q=!1,D=getComputedStyle(S),de)=>{if(u?.(S))return;let J=D.display;if(J==="none"||D.visibility==="hidden")return;let le=v*Number(D.opacity);if(le<.01)return;let se=Q||S===e?"":D.position;if(se==="fixed"||se==="sticky"){M.push({element:S,opacity:v}),_?.pinned.push(S);return}let fe=()=>{let q=/flex|grid/.test(J),Z=[];if(D.contentVisibility==="hidden")return;let j=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let I of S.childNodes){if(j!==void 0&&I!==j)continue;if(!(I instanceof Element)){Z.push({node:I,childStyle:null,layer:1,z:0});continue}let te=getComputedStyle(I),ue,je=te.position;if(je!=="fixed"&&je!=="sticky"&&te.display!=="contents"&&(ue=I.getBoundingClientRect(),Ur(ue)||!h(ue)))continue;let[Ge,nt]=Wa(te,q);Z.push({node:I,childStyle:te,layer:Ge,z:nt,rect:ue})}Z.sort((I,te)=>I.layer-te.layer||I.z-te.z);for(let{node:I,childStyle:te,rect:ue}of Z)te?F(I,le,!1,te,ue):I.nodeType===Node.TEXT_NODE&&(t.globalAlpha=le,Ga(t,I,D,d,w,R,h,G))};if(J==="contents"){fe();return}let W=de??S.getBoundingClientRect();if(Ur(W)||!h(W))return;if(_){if(Q)_.touched=!0;else if(!_.loose){let q=S.style;_.loose=D.animationName!=="none"||D.backgroundImage!=="none"&&D.backgroundAttachment.includes("fixed")||!!q&&!!(q.transform||q.translate||q.rotate||q.scale)}}let T={x:W.left-d,y:W.top-w,w:W.width,h:W.height},ge=Ha(D.clipPath,T);ge&&(t.save(),t.clip(ge));try{let q=za(D,T);q?Ua(t,T,q,()=>A(S,D,W,T,le,fe,J==="inline")):A(S,D,W,T,le,fe,J==="inline")}finally{ge&&t.restore()}},U=(S,v,Q)=>{let D=S.backgroundClip!=="text",de=D?S.backgroundColor:"";if(D&&ao(de)&&(t.beginPath(),t.roundRect(v.x,v.y,v.w,v.h,Q()),t.fillStyle=de,t.fill()),D&&S.backgroundImage!=="none"){let J={...v};a&&(J.x=Math.max(v.x,a.left-d),J.y=Math.max(v.y,a.top-w),J.w=Math.min(v.x+v.w,a.right-d)-J.x,J.h=Math.min(v.y+v.h,a.bottom-w)-J.y);let le=S.backgroundAttachment.includes("fixed")?{x:-d,y:-w,w:innerWidth,h:innerHeight}:v;t.save(),t.beginPath(),t.roundRect(v.x,v.y,v.w,v.h,Q()),t.clip(),Oa(t,S,le,J,c),t.restore()}if(S.borderWidth!=="0px"){let J=$a.map(Z=>({width:parseFloat(S[`border${Z}Width`])||0,line:S[`border${Z}Style`],color:S[`border${Z}Color`]})),[le,se,fe,W]=J.map(Z=>Z.width),T=J.every(Z=>Z.width===le&&Z.line===J[0].line&&Z.color===J[0].color),ge=[[v.x,v.y],[v.x+v.w,v.y],[v.x+v.w,v.y+v.h],[v.x,v.y+v.h]],q=[[v.x+W,v.y+le],[v.x+v.w-se,v.y+le],[v.x+v.w-se,v.y+v.h-fe],[v.x+W,v.y+v.h-fe]];J.forEach(({width:Z,line:j,color:I},te)=>{if(!(!(Z>0)||j==="none"||!ao(I)||T&&te>0)){if(t.save(),t.beginPath(),T)t.roundRect(v.x+Z/2,v.y+Z/2,v.w-Z,v.h-Z,Aa(Q(),Z/2));else{let[ue,je,Ge,nt]=[ge[te],ge[(te+1)%4],q[(te+1)%4],q[te]];Wr(Q())&&(t.roundRect(v.x,v.y,v.w,v.h,Q()),t.clip(),t.beginPath());for(let[yt,on]of[On(ue,nt),On(je,Ge),On(Ge,je),On(nt,ue)])t.lineTo(yt,on);t.clip(),t.beginPath();let He=[(ue[0]+nt[0])/2,(ue[1]+nt[1])/2],qt=[(je[0]+Ge[0])/2,(je[1]+Ge[1])/2];t.moveTo(...On(He,qt)),t.lineTo(...On(qt,He))}t.lineWidth=Z,t.strokeStyle=I,t.setLineDash(j==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},A=(S,v,Q,D,de,J,le)=>{let se,fe=()=>se??(se=Ar(v,Q.width,Q.height)),W=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);W&&Ia(t,D,fe(),Number(W[1])),t.globalAlpha=de;let T=le?S.getClientRects():void 0;if(T&&T.length>1){let q=(v.boxDecorationBreak||v.getPropertyValue("-webkit-box-decoration-break"))==="clone",Z=v.direction==="rtl",j=0;for(let te of T)j+=te.width;let I=0;for(let te of T){let ue={x:te.left-d,y:te.top-w,w:te.width,h:te.height};t.save(),t.beginPath(),t.rect(ue.x,ue.y,ue.w,ue.h),t.clip(),q||(ue.x-=Z?j-I-te.width:I,ue.w=j),I+=te.width;let je;U(v,ue,()=>je??(je=Ar(v,ue.w,ue.h))),t.restore()}}else U(v,D,fe);if(S instanceof SVGSVGElement){Fa(t,S,v.color,D,c,b);return}if(S instanceof HTMLCanvasElement){S.width&&S.height&&Gn(S)&&t.drawImage(S,D.x,D.y,D.w,D.h);return}if(S instanceof HTMLImageElement){let q=S.currentSrc||S.src;if(!q)return;let Z=S.complete&&S.naturalWidth&&Gn(S,q)?S:Hr(q);Vo(Z,c)&&Gn(Z,q)&&Fr(t,Z,Z.naturalWidth,Z.naturalHeight,D,fe(),v);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&Gn(S,S.currentSrc)&&Fr(t,S,S.videoWidth,S.videoHeight,D,fe(),v);return}let ge=S!==e&&v.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;ge&&(t.save(),t.beginPath(),t.roundRect(D.x,D.y,D.w,D.h,fe()),t.clip()),J(),ge&&t.restore()};F(e,1);for(let S=0;S<M.length;S++){if(l){let v=M[S].element.getBoundingClientRect();if(!(v.right>l.left&&v.left<l.right&&v.bottom>l.top&&v.top<l.bottom))continue}F(M[S].element,M[S].opacity,!0)}t.globalAlpha=1}function Vr(t,e,o,s,a){qo(t,e,{...a,origin:o,region:{left:o.left-s,top:o.top-s,right:o.left+o.width+s,bottom:o.top+o.height+s}})}function _t(t,e,{omega:o,zeta:s},a){let l=t.x-e;if(s>.9995){let b=t.v+o*l,_=Math.exp(-o*a);t.x=e+(l+b*a)*_,t.v=(t.v-o*b*a)*_}else{let b=o*Math.sqrt(1-s*s),_=(t.v+s*o*l)/b,d=Math.exp(-s*o*a),w=Math.cos(b*a),M=Math.sin(b*a),h=(l*w+_*M)*d;t.x=e+h,t.v=d*b*(_*w-l*M)-s*o*h}let u=Math.max(1,Math.abs(e)),c=Math.abs(t.x-e)<5e-4*u&&Math.abs(t.v)<.005*u;return c&&(t.x=e,t.v=0),!c}var so={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ie={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},jo={...so,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Va={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},qr={...so,stack:3.5,hold:.5},ks={...jo,stack:qr.stack,hold:qr.hold},tt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Bt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_e={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},wt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ko(t){return wt.on?Math.min(Math.max(wt.reach*t,wt.reachMin),Math.max(wt.reachMin,wt.reachMax)):0}var Pt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Yo=new WeakSet;var Kr=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Yr(t,e,o=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*o/e+1)):0}var Ye=(t,e,o)=>t+(e-t)*o,$=(t,e=0,o=1)=>Math.max(e,Math.min(o,t)),Lt=(t,e,o)=>{let s=$((o-t)/(e-t));return s*s*(3-2*s)},En=(t,e,o)=>[Ye(t[0],e[0],o),Ye(t[1],e[1],o),Ye(t[2],e[2],o)],Jr=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,qa=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Zr(t){for(let e=t;e;e=e.parentElement){let o=getComputedStyle(e).backgroundColor;if(qa(o))return o}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var In=120,jr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Ya=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ja=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Ka=`#version 300 es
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
`;function Ja(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let o=(n,r)=>{let f=e.createShader(n);return f?(e.shaderSource(f,r),e.compileShader(f),f):null},s=o(e.VERTEX_SHADER,Ya),a=o(e.FRAGMENT_SHADER,Ka),l=e.createProgram();if(!s||!a||!l)return null;if(e.attachShader(l,s),e.attachShader(l,a),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(let n of[s,a])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let u=e.getAttribLocation(l,"a");e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0);let c=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},b=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},_=n=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),b(n),n&&e.generateMipmap(e.TEXTURE_2D),r},d=c(),w=(n,r,f,m)=>n.tex&&n.w===r&&n.h===f?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),b(m),e.texStorage2D(e.TEXTURE_2D,m?Math.floor(Math.log2(Math.max(r,f)))+1:1,e.RGBA8,r,f),n.w=r,n.h=f,!0),M=(n,r,f,m)=>{let y=r.width,g=r.height;if(w(n,y,g,f)&&(m=null),m&&d.ctx){let i=Math.min(y,Math.max(d.canvas.width,m.w)),x=Math.min(g,Math.max(d.canvas.height,m.h));(d.canvas.width!==i||d.canvas.height!==x)&&(d.canvas.width=i,d.canvas.height=x),m={x:Math.min(m.x,y-i),y:Math.min(m.y,g-x),w:i,h:x};let L=d.ctx;L.globalCompositeOperation="copy",L.imageSmoothingEnabled=!1,L.drawImage(r,m.x,m.y,m.w,m.h,0,0,m.w,m.h),e.texSubImage2D(e.TEXTURE_2D,0,m.x,g-m.y-m.h,e.RGBA,e.UNSIGNED_BYTE,d.canvas)}else m=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return f&&e.generateMipmap(e.TEXTURE_2D),m??null},h=c(),R=c();if(!h.ctx||!R.ctx)return null;let G=12,F=new Map,U=0,A=(n,r)=>{let f=c();return f.canvas.width=n,f.canvas.height=r,f},S=(n,r,f,m)=>{let y=`${n}x${r}|${f}x${m}`,g=F.get(y);if(!g){if(F.size>=G){let i="",x=1/0;for(let[N,X]of F)X.used<x&&([i,x]=[N,X.used]);let L=F.get(i);for(let N of L?[L.back,L.front]:[])N&&(N.canvas.width=N.canvas.height=0);F.delete(i)}F.set(y,g={back:A(n,r),front:null,used:0})}return f&&!g.front&&(g.front=A(f,m)),g.used=++U,g},v={most:2},Q=(n,r)=>{let f=n.refraction;if(!f||n.blob?.material||$(f.blurMix??1)<1)return 0;let m=Math.max(0,f.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r;return m>0?$(Math.floor(Math.log2(m*.8)-.5),0,v.most):0},D=new Map,de=c();if(!de.ctx)return null;let J=[],le=new Map,se=.5,fe=new Set,W=.25,T=2,ge=document.createElement("canvas"),q=ge.getContext("2d",{willReadFrequently:!0}),Z=n=>{if(!q)return null;let r=Math.max(1,Math.round(n.width*W)),f=Math.max(1,Math.round(n.height*W));return(ge.width<r||ge.height<f)&&(ge.width=Math.max(ge.width,r),ge.height=Math.max(ge.height,f)),q.globalCompositeOperation="copy",q.imageSmoothingQuality="high",q.drawImage(n,0,0,n.width,n.height,0,0,r,f),q.getImageData(0,0,r,f).data},j=(n,r)=>{if(n.length!==r.length)return!0;for(let f=0;f<n.length;f++)if(Math.abs(n[f]-r[f])>T)return!0;return!1},I,te=()=>{if(I!==void 0)return I;I=null;let n=o(e.FRAGMENT_SHADER,ja),r=e.createProgram(),f=e.createFramebuffer();return!n||!r||!f||(e.attachShader(r,s),e.attachShader(r,n),e.bindAttribLocation(r,u,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(l),I={program:r,at:e.getUniformLocation(r,"uMix"),fbo:f,sure:!1})},ue=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},je=(n,r,f,m)=>{let y=te();if(!y)return ue(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),w(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,y.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!y.sure&&(y.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),I=null,ue(n);e.viewport(0,0,n.w,n.h),e.useProgram(y.program),e.uniform4f(y.at,n.dx,n.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(l),e.viewport(0,0,f,m),e.generateMipmap(e.TEXTURE_2D)},Ge=400,nt=2e3,He=!1,qt=!1,yt={back:_(!0),front:_(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,yt.front),e.activeTexture(e.TEXTURE0);let on=120,Ke={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(l,"uBack"),0),e.uniform1i(e.getUniformLocation(l,"uFront"),1),e.uniform1i(e.getUniformLocation(l,"uAround"),2);let rn={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(l,"uFrostPic"),3);let Gt=e.getUniformLocation(l,"uFrostPass"),It=0,he={tex:null,fbo:null,w:0,h:0,broken:!1},kn=(n,r)=>{if(he.broken)return!1;if(he.tex&&he.w>=n&&he.h>=r)return!0;let f=Math.max(he.w,n),m=Math.max(he.h,r);return he.tex&&e.deleteTexture(he.tex),he.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,he.tex),b(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,f,m),he.fbo??(he.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,he.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he.tex,0),he.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),he.w=f,he.h=m,!he.broken},C=new Map,an=n=>(C.has(n)||C.set(n,e.getUniformLocation(l,n)),C.get(n)??null),Ne=[],ot=[],At=[],k=(n,r,f,m,y)=>{ot.push(n),At.push(f===void 0?1:m===void 0?2:y===void 0?3:4),Ne.push(r,f??0,m??0,y??0)},be=new Map,Un=()=>{for(let n=0;n<ot.length;n++){let r=n*4,f=Ne[r],m=Ne[r+1],y=Ne[r+2],g=Ne[r+3],i=be.get(ot[n]);if(i&&i[0]===f&&i[1]===m&&i[2]===y&&i[3]===g)continue;i?[i[0],i[1],i[2],i[3]]=[f,m,y,g]:be.set(ot[n],i=[f,m,y,g]);let x=an(ot[n]);At[n]===1?e.uniform1f(x,f):At[n]===2?e.uniform2f(x,f,m):At[n]===3?e.uniform3f(x,f,m,y):e.uniform4f(x,f,m,y,g)}},lo=new WeakMap,lt=new Set,sn=window.matchMedia("(prefers-reduced-motion: reduce)"),Nt=!1,ln=document.createElement("canvas");ln.width=ln.height=1;let xt=ln.getContext("2d",{willReadFrequently:!0}),un=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ft=new Map,cn=n=>{if(!xt)return[1,1,1,1];let r=un.test(n)&&!/currentcolor/i.test(n),f=r?Ft.get(n):void 0;if(f)return[f[0],f[1],f[2],f[3]];let m=document.createElement("span");m.style.color=n,document.body.appendChild(m);let y=getComputedStyle(m).color;m.remove(),xt.clearRect(0,0,1,1),xt.fillStyle=y,xt.fillRect(0,0,1,1);let[g,i,x,L]=xt.getImageData(0,0,1,1).data;return r&&(Ft.size>400&&Ft.clear(),Ft.set(n,[g/255,i/255,x/255,L/255])),[g/255,i/255,x/255,L/255]},me={x:0,y:0,active:!1,moved:!1,mix:0},Se={x:0,y:0,over:null,id:-1},Be=new Map,vt=!1,Je=n=>n.canvas.parentElement,Wn=n=>!!n.blob&&Math.abs(Se.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(Se.y-(n.sy+n.blob.y))<=n.blob.hy,Hn=(n,r)=>{if((Math.abs(Se.x-r.sx)>r.hx||Math.abs(Se.y-r.sy)>r.hy)&&!Wn(r))return!1;if(r.free)return!0;let f=Je(n);return!!f&&Se.over instanceof Node&&f.contains(Se.over)&&!f.matches(':disabled, [data-disabled], [aria-disabled="true"]')},uo=n=>{let r=Je(n);for(let[f,m]of Be){let y=Je(f);if(f!==n&&!m.free&&f.visible&&r&&y&&y!==r&&r.contains(y)&&Hn(f,m))return!1}return!0},$n=(n,r,f)=>{let m=Be.get(n);if(!m)return!1;let y=m.press||m.key,g=tt.on&&y?tt.press:0;if(f){let i=m.glow.x!==g;return m.glow.x=g,m.glow.v=0,i}return _t(m.glow,g,y?{omega:2*Math.PI/Math.max(tt.rise,.01),zeta:$(1-tt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(tt.fade,.01),zeta:1},r)},ye=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",pt=new Map,$e=(n,r=!1)=>{if(r)return{...$e(n),...Va};if(n<=0)return so;if(n>=1)return jo;let f={...so};for(let m of Object.keys(f))f[m]=Ye(so[m],jo[m],n);return f},dn=(n,r,f,m,y,g=!1,i=!1)=>{let x=Je(n);if(!x)return null;let L=pt.get(n);L||pt.set(n,L={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let N=x.getBoundingClientRect();L.glow.x<.08&&(L.spread.x=L.spread.v=0),L.x=r===void 0?0:$(r-(N.left+N.width/2),-N.width/2,N.width/2),L.y=f===void 0?0:$(f-(N.top+N.height/2),-N.height/2,N.height/2),L.choice=!!m,L.halo=g,L.brief=i,L.height=(m??y??x).offsetHeight,L.small=m?0:1-Lt(2,2.4,(y??x).offsetWidth/Math.max(L.height,1));let X=$e(L.small,L.brief);return L.level=Math.min(Math.max(L.glow.x,0)+(m?X.select:1),X.stack),L.hold=X.hold,we(),L},co=(n,r,f)=>{let m=pt.get(n);if(!m)return!1;if(f){let N=m.glow.x!==0;return m.glow.x=m.glow.v=m.spread.x=m.spread.v=m.hold=0,N}let y=m.by!==-1||m.key||m.hold>0,g=m.hold>0;m.hold=Math.max(0,m.hold-r);let i=$e(m.small,m.brief),x=_t(m.glow,y?m.level:0,{omega:y?i.riseSpeed:i.fadeSpeed,zeta:1},r),L=_t(m.spread,y||m.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},r);return g||x||L&&m.glow.x>.004},fn=n=>{let r=pt.get(n);if(!r||r.glow.x<=.004)return;let f=$e(r.small,r.brief),m=Math.max(.5,n.grow??1),y=$(r.spread.x),g=r.choice?f.selectReach+f.selectSpread*y:f.reach+f.spread*y;return{x:r.x/m,y:r.y/m,r:r.height*g,amount:Math.max(0,r.glow.x)*f.amount,blob:1,halo:r.halo?{around:"body",amount:f.halo}:void 0}},ft=new Map,Xn=n=>{let r=ft.get(n);return r||ft.set(n,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},rt=(n,r)=>{let f=n.getBoundingClientRect();return{x:f.left+f.width/2-r.x.x,y:f.top+f.height/2-r.y.x}},Vn=(n,r)=>{r.by=null,n.held=!1},fo=(n,r,f)=>{let m=ft.get(n);if(!m&&n.grow===void 0)return!1;let y=Je(n);if(!y)return!1;let g=m??Xn(n);g.by&&(n.pull!==!0||!_e.on)&&Vn(n,g);let i=1,x=1,L=!1;if(f)g.x.x=g.x.v=g.y.x=g.y.v=g.driftX=g.driftY=0;else if(g.by||g.x.x!==0||g.y.x!==0||g.x.v!==0||g.y.v!==0||g.driftX!==0||g.driftY!==0){let ae=Math.max(y.offsetWidth,1),ee=Math.max(y.offsetHeight,1),ce=Math.max(ae,ee),ve=ce<=_e.smallUntil,H=0,K=0,z=g.by;if(z){let ke=rt(y,g),gt=ve?z.nowX-z.x-(ke.x-z.cx):z.nowX-$(z.nowX,ke.x-ae/2,ke.x+ae/2),Et=ve?z.nowY-z.y-(ke.y-z.cy):z.nowY-$(z.nowY,ke.y-ee/2,ke.y+ee/2),bt=ve?_e.smallReach+_e.smallReachPerPx*ce:Math.min(_e.reachMax,_e.reach+_e.reachPerPx*ce);H=Yr(gt,bt,_e.resistance),K=Yr(Et,bt,_e.resistance),r>0&&(g.driftX+=((ke.x-z.lastX)/r-g.driftX)*Math.min(1,r*_e.driftIn),g.driftY+=((ke.y-z.lastY)/r-g.driftY)*Math.min(1,r*_e.driftIn)),z.lastX=ke.x,z.lastY=ke.y}else g.driftX=Math.abs(g.driftX)<1?0:g.driftX*Math.exp(-r*_e.driftOut),g.driftY=Math.abs(g.driftY)<1?0:g.driftY*Math.exp(-r*_e.driftOut);let pe=z?{omega:2*Math.PI/(_e.follow+_e.followPerPx*z.size),zeta:1}:{omega:2*Math.PI/_e.release,zeta:1-_e.releaseBounce},ze=_t(g.x,H,pe,r),Ue=_t(g.y,K,pe,r),We=ve?_e.smallStretchMax:_e.stretchMax,V=(ke,gt,Et)=>Math.min(We,_e.stretch*Math.abs(ke.x)/gt+_e.stretchPerSpeed*Math.abs(ke.v)+_e.stretchPerDrift*Math.abs(Et)),Ce=V(g.x,ae,g.driftX),St=V(g.y,ee,g.driftY);i=(1+Ce)/Math.sqrt(1+St),x=(1+St)/Math.sqrt(1+Ce),L=!!z||ze||Ue||g.driftX!==0||g.driftY!==0}let N=Math.abs(g.x.x)>.01||Math.abs(g.y.x)>.01,X=`${g.x.x.toFixed(3)}px`,Y=`${g.y.x.toFixed(3)}px`,p=N?g.own?`calc(${g.own[0]} + ${X}) calc(${g.own[1]??"0px"} + ${Y})`:`${X} ${Y}`:"",P=n.grow??1,O=Math.abs(i-1)<1e-4&&Math.abs(x-1)<1e-4,B=O?P===1?"":P.toFixed(4):`${(P*i).toFixed(5)} ${(P*x).toFixed(5)}`;(p!==g.moved||B!==g.scaled)&&(L=!0),p!==g.moved&&(y.style.translate=g.moved=p),B!==g.scaled&&(y.style.scale=g.scaled=B);let oe=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return oe.x=N?g.x.x:0,oe.y=N?g.y.x:0,oe.sx=O?1:i,oe.sy=O?1:x,L},qn=n=>{let r=me.x-n.screenX,f=me.y-n.screenY,m=Math.hypot(r,f),y=n.cursorLight?me.mix:0;return{aim:y>0&&m>.5?Math.round(Math.atan2(f,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:y}},Yn=(n,r)=>{let f=tt.on&&r.pointerLight!==!1?$(n.glow.x):0;if(f<=0)return null;let m=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],y=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(r.hx,r.hy),g=$(tt.size*2*y,tt.sizeMin,Math.max(tt.sizeMin,tt.sizeMax));return[n.x,n.y,g,f*$(Ye(tt.strengthDark,tt.strength,Lt(.25,.6,m)))]},ne=4,at=Array.from({length:ne},(n,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(f=>`${f}[${r}]`)),Oe=Array.from({length:ne},(n,r)=>`uNearPair[${r}]`),Ee=at[0].length*4+2,Xe=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*$((1-n.refraction.frost)/.4):0,st=n=>{let r=n.reflection?$(n.reflection.height*ie.reach,ie.reachMin,Math.max(ie.reachMin,ie.reachMax)):0;return{deep:Math.max(.01,ie.depth)*Math.max(1,Math.min(n.hx,n.hy,r||1/0)),reach:Xe(n)>0&&n.reflection?r:0,soft:Math.max(0,ie.soft)*r}},Te=new Map,zt=new Set,Dt=!1,Rn=(n,r)=>{let f=Je(n);if(!f||!r||r.width<2||r.height<2)return null;let m=r.scale&&r.scale>0?r.scale:1,y=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),g=r.refraction?(r.band??0)*r.unit:0;return{v:n,m:r,host:f,g:m,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*m,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*m,hy:Math.max(r.hy,.5*r.unit)*m,r:y*m,fr:Math.min(Math.max(y,g),Math.max(0,Math.min(r.hx,r.hy)-.5))*m,rest:In*r.unit*m,du:r.unit*m}},Tn=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,Ze=(n,r,f,m,y)=>{let g=1/n.du,i=r.m,x=i.refraction,L=i.border?Math.max(0,i.borderWidth??1):0,N=i.border??i.color;y.push((r.x-n.sx)*g,(r.y-n.sy)*g,r.hx*g,r.hy*g),y.push(r.r*g,r.fr*g,Math.max(f*g,.001),Math.max(i.bevel,2)*r.du*g),y.push(i.color[0],i.color[1],i.color[2],x?$(x.frost):0),y.push(N[0],N[1],N[2],L>0?$(i.borderAlpha??1):0),y.push((x?.refract??0)*r.du*g,x?1:0,L*r.g*g,qn(i).aim),y.push(i.shadow*i.strength,i.shadowSoftness*r.du*g,i.shadowOffset*r.du*g,r.du*g);let X=st(i),Y=Xe(n.m);y.push(X.deep*r.g*g,X.reach*r.g*g,X.soft*r.g*g,Y>0?Xe(i)/Y:0);let p=i.glow??fn(r.v);p?y.push((r.sx+p.x*r.g-n.sx)*g,(r.sy+p.y*r.g-n.sy)*g,p.r*r.g*g,Math.max(0,p.amount)):y.push(0,0,1,0);let P=Be.get(r.v),O=P?Yn(P,i):null;O?y.push((r.sx+O[0]*r.g-n.sx)*g,(r.sy+O[1]*r.g-n.sy)*g,O[2]*r.g*g,O[3]):y.push(0,0,1,0);let[B,oe]=[Tn(n.host),Tn(r.host)];y.push((B!==oe?oe>B:n.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,m)},ht=n=>{let r=[],f=new Set;for(let i of lt){if(i.button!==!0||!i.visible)continue;f.add(i);let x=n.get(i);x===void 0&&n.set(i,x=i.lens(!1));let L=Rn(i,x);L&&r.push(L)}zt=f;let m=new Set,y=new Set,g=new Set;for(let i of r){let x=[];for(let p of r){if(p===i||i.host.contains(p.host)||p.host.contains(i.host))continue;let P=Ko(Math.min(i.rest,p.rest));if(P<=0)continue;let O=Math.max(Math.abs(p.x-i.x)-i.hx-p.hx,Math.abs(p.y-i.y)-i.hy-p.hy),B=P*(1-Lt(.5,1,O/P));B>.05&&x.push({b:p,gap:O,k:B,join:(1-Lt(P/4,P/2,O))*$(wt.light)})}x.sort((p,P)=>p.gap-P.gap);let L=[],N=[];for(let{b:p,k:P,join:O}of x.slice(0,ne))Ze(i,p,P,O,L),N.push(p.host);let X=Te.get(i.v);((X?.length??0)!==L.length||L.some((p,P)=>p!==X[P]))&&m.add(i.v),L.length?(Te.set(i.v,L),g.add(i.v)):Te.delete(i.v);let Y=i.v.near??[];(Y.length!==N.length||N.some(p=>!Y.includes(p)))&&(i.v.near=N.length?N:void 0,y.add(i.v))}for(let i of[...Te.keys()])g.has(i)||(Te.delete(i),m.add(i));return{changed:m,regrouped:y}},Ut={grain:32,most:.85},Cn=(n,r,f,m,y,g)=>{let i=r.refraction;if(!i?.part||g||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||n.button===!0&&wt.on&&Te.get(n)?.length)return null;let x=r.unit,L=i.magnify>=0?1:1/(1+i.magnify),N=Math.max(r.hx,x/2)+2,X=Math.max(r.hy,x/2)+2,Y=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*x,p=Math.max(i.blurCenter,i.blurEdge)+Math.log2(Math.max(x*f/2.27,.001)),P=2**(Math.ceil(Math.max(p,0))+2)+4,O=(ce,ve,H)=>{let K=Math.max(0,Math.floor($(ce*f,0,H)-P)),z=Math.min(H,Math.ceil($(ve*f,0,H)+P)),pe=Math.min(H,Math.ceil((z-K)/Ut.grain)*Ut.grain);return[Math.max(0,Math.min(K,H-pe)),pe]},[B,oe]=O(r.cx+Math.min(0,L*(r.bodyX-N))-Y,r.cx+Math.max(0,L*(r.bodyX+N))+Y,m),[ae,ee]=O(r.cy-L*X-Y,r.cy+L*X+Y,y);return oe*ee<Ut.most*m*y?{x:B,y:ae,w:oe,h:ee}:null},Ln=(n,r)=>!n||!!r&&n.x<=r.x&&n.y<=r.y&&n.x+n.w>=r.x+r.w&&n.y+n.h>=r.y+r.h,xe={pad:3,most:.85},ut=(n,r,f,m,y,g)=>{if(y||g||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let i=n.unit,x=Math.max(n.hx/i,.5),L=Math.max(n.hy/i,.5),N=x,X=L,Y=L;if(n.shadow*n.strength>0){let ce=n.shadowSoftness,ve=n.shadowOffset;if(!(ce>0)||!Number.isFinite(ve))return null;N=x+1.5*ce,X=L+Math.max(0,ce-ve,1.5*ce-1.6*ve),Y=L+Math.max(0,ce+ve,1.5*ce+1.6*ve)}let p=i*r,P=(n.cx+n.bodyX)/i,O=n.cy/i,B=Math.max(0,Math.floor((P-N)*p)-xe.pad),oe=Math.min(f,Math.ceil((P+N)*p)+xe.pad),ae=Math.max(0,Math.floor((O-X)*p)-xe.pad),ee=Math.min(m,Math.ceil((O+Y)*p)+xe.pad);return oe>B&&ee>ae&&(oe-B)*(ee-ae)<xe.most*f*m?{x:B,y:ae,w:oe-B,h:ee-ae}:null},hn=(n,r,f,m,y=!1,g=!1)=>{let i=m!==void 0?m:n.lens(r),x=lo.get(n);if(x||lo.set(n,x={sent:[],box:""}),!i||i.width<2||i.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),x.sent.length=0;return}let L=`${i.left}|${i.top}|${i.width}|${i.height}`;if(L!==x.box){x.box=L;let E=n.canvas.style;E.left=`${i.left}px`,E.top=`${i.top}px`,E.width=`${i.width}px`,E.height=`${i.height}px`}let N=Math.min(window.devicePixelRatio||1,2),X=Math.max(2,Math.round(i.width*N)),Y=Math.max(2,Math.round(i.height*N));(n.canvas.width!==X||n.canvas.height!==Y)&&(n.canvas.width=X,n.canvas.height=Y,x.sent.length=0);let p=i.unit,P=i.refraction,O=!0,B,oe,ae=!!P&&P.paint.length>1,ee=Q(i,N),ce=P?.part?Cn(n,i,N,X,Y,ee):null;if(P){B=D.get(n),B||D.set(n,B={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let E=performance.now(),et=B.w===X&&B.h===Y&&B.skip===ee,Ve=Ln(B.held,ce);me.active&&Math.abs(me.x-i.screenX)<=i.width/2+Ke.reach&&Math.abs(me.y-i.screenY)<=i.height/2+Ke.reach&&(B.near=E);let dt=g&&E-B.near>Ke.after;if(O=!f&&et&&Ve&&(y||dt||E-B.at<on),!O){let kt=ee?Math.max(2,Math.ceil(X/2**ee)):X,Rt=ee?Math.max(2,Math.ceil(Y/2**ee)):Y,Ae=S(kt,Rt,ae?X:0,ae?Y:0);Ae.back.ctx.setTransform(1,0,0,1,0,0),Ae.back.ctx.clearRect(0,0,kt,Rt),ee?Ae.back.ctx.setTransform(kt/i.width,0,0,Rt/i.height,0,0):Ae.back.ctx.setTransform(N,0,0,N,0,0),ae&&Ae.front&&(Ae.front.ctx.setTransform(1,0,0,1,0,0),Ae.front.ctx.clearRect(0,0,X,Y),Ae.front.ctx.setTransform(N,0,0,N,0,0)),O=P.paint(Ae.back.ctx,(Ae.front??R).ctx)===!1&&et&&Ve,O||(oe=Ae,B.w=X,B.h=Y,B.skip=ee,B.at=E)}}Ne.length=ot.length=At.length=0;let ve=P?$((1-P.frost)/.4):0,H=i.strength*Math.max(0,i.tune?.mirror??1)*ve,K=H>.001?i.reflection:void 0;if(r&&i.reflection&&!K){let E=le.get(n);E&&(E.due=!0)}let z,pe=!1,ze,Ue=-1;if(K){let E=le.get(n);E||(ie.fade>0&&te(),le.set(n,E={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),ze=E;let et=E,Ve=$(K.height*ie.reach,ie.reachMin,Math.max(ie.reachMin,ie.reachMax)),dt=Math.max(2,Math.ceil((i.width+2*Ve)*se)),kt=Math.max(2,Math.ceil((i.height+2*Ve)*se)),Rt=performance.now();if((r||K.live&&f||E.w!==dt||E.h!==kt||E.reach!==Ve)&&(E.due=!0),!(E.due&&E.w&&n.around==="moving"&&!K.live)){if(E.due&&E.w&&He&&!K.live&&Rt-E.at<nt)E.busy=!0;else if(E.due&&E.w&&Rt-E.at<Ge)E.timer||(E.timer=window.setTimeout(()=>{et.timer=0,le.get(n)===et&&(n.repaint=!0,we())},Ge-(Rt-E.at)));else if(E.due){E.due=!1,(de.canvas.width!==dt||de.canvas.height!==kt)&&(de.canvas.width=dt,de.canvas.height=kt);let Ae=de.ctx;Ae.setTransform(1,0,0,1,0,0),Ae.clearRect(0,0,dt,kt),Ae.setTransform(se,0,0,se,Ve*se,Ve*se),K.paint(Ae,Ve),z=E,E.since&&Rt-E.since>=E.over&&ue(E);let ar=Math.max(0,K.live?Math.min(ie.fade,Ge):ie.fade),sr=E.pic.tex!==null&&E.w===dt&&E.h===kt&&E.reach===Ve,Lo=ar>0?Z(de.canvas):null;sr&&Lo&&E.glance&&j(Lo,E.glance)&&te()?(pe=!0,E.since=Rt,E.over=ar,E.even=!!K.live,E.dx=(i.left-E.left)*se/dt,E.dy=-(i.top-E.top)*se/kt):sr||(E.since=0),E.glance=Lo,E.w=dt,E.h=kt,E.at=Rt,E.left=i.left,E.top=i.top,E.reach=Ve,J.push(E),O=!1}}if(E.since){O=!1;let Ae=(Rt-E.since)/E.over;Ue=Ae>=1?1:E.even?Ae:.5-.5*Math.cos(Math.PI*Ae),Ae<1&&fe.add(n)}k("uAroundBox",(E.left-i.left-E.reach)/p,(E.top-i.top-E.reach)/p,E.w/se/p,E.h/se/p),k("uAroundScale",se*p),k("uReach",Ve/p)}else k("uAroundBox",0,0,1,1),k("uAroundScale",1),k("uReach",0);k("uTextured",P?1:0),k("uRefract",P?.refract??0),k("uMag",P?.magnify??0),k("uDisp",P?.dispersion??0),k("uBlurCenter",P?.blurCenter??0),k("uBlurEdge",P?.blurEdge??0),k("uBlurShift",Math.log2(Math.max(p*N/2.27,.001))),k("uFrost",P?.frost??0),k("uBackSkip",ee),k("uFrostBlur",Math.max(0,P?.blur??0)/p),k("uFrostMix",$(P?.blurMix??1));let We=Math.max(0,P?.radial??0);k("uRadial",We*window.innerWidth/p,We*window.innerHeight/p);let V=P?.bezel&&P.bezel.depth>0?P.bezel:void 0;k("uBezel",V?V.depth/p:0,V?V.bend/p:0,V?$(V.zoom??1,.25,8):1,V?Math.max(0,V.split??0):0),k("uBezelShine",V?$(V.shine??0):0),k("uCssPx",1/p),k("uSize",X,Y),k("uRoom",Math.max(0,i.room?.x??0)*N,Math.max(0,i.room?.top??0)*N),k("uUnit",p*N),k("uDevicePx",1/(p*N)),k("uCenter",i.cx/p,i.cy/p),k("uHalf",Math.max(i.hx/p,.5),Math.max(i.hy/p,.5));let Ce=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/p);k("uRadius",Ce);let St=P?V?V.depth/p:i.band??0:0;k("uBand",St);let ke=E=>Math.min(Math.max(E,St),Math.max(0,(Math.min(i.hx,i.hy)-.5)/p));k("uFieldRadius",ke(Ce));let[gt,Et,bt,bn]=i.corners?i.corners.map(E=>Math.max(0,Math.min(E,i.hx-.5,i.hy-.5)/p)):[Ce,Ce,Ce,Ce];k("uCorners",gt,Et,bt,bn),k("uFieldCorners",ke(gt),ke(Et),ke(bt),ke(bn)),k("uBodyX",i.bodyX/p),k("uDrop",(i.droplet?.x??0)/p,(i.droplet?.r??0)/p,(i.droplet?.k??0)/p);let Ht=i.droplets,Zn=Ht?Math.min(jr.length,Ht.length):0;k("uDropCount",Zn);for(let E=0;E<Zn;E++)k(jr[E],Ht[E].x/p,Ht[E].y/p,Ht[E].r/p,Ht[E].k/p);let Pe=i.blob;k("uBlob",(Pe?.x??0)/p,(Pe?.y??0)/p,(Pe?.hx??0)/p,(Pe?.hy??0)/p),k("uBlobShape",(Pe?.r??0)/p,(Pe?.k??0)/p),k("uBlobNeck",(Pe?.neck?.x??0)/p,(Pe?.neck?.w??0)/p),k("uBlobFade",Pe?.fade?.amount??0,Pe?.fade?.reach??.5);let mt=Pe?.material;k("uBlobMat",$(mt?.frost??0),Math.max(0,mt?.blur??0)/p,Math.max(.05,mt?.bendCurve??1.6),.35*Math.max(.05,mt?.bendDepth??1)),k("uBlobLine",Math.max(0,mt?.borderWidth??0)/p,$(mt?.borderAlpha??0),mt?1:0,$(mt?.borderShade??1));let Fe=mt?.color??i.color;k("uBlobLook",Fe[0],Fe[1],Fe[2],Math.max(0,mt?.saturation??i.tune?.saturation??1)),k("uBevel",Math.max(i.bevel,2));let Me=i.tune??{};k("uRim",.55*i.strength*(Me.rim??1)),k("uCaustic",.08*i.strength*(Me.caustic??1)),k("uInner",.1*i.strength*(Me.inner??1)),k("uTopRefl",.3*i.strength*(Me.reflection??1)),k("uTopBase",.02*i.strength*(Me.reflection??1)),k("uRimWidth",Math.max(.05,Me.rimWidth??1)),k("uFresnel",.02*(Me.fresnel??1));let _n=i.reflection?$(i.reflection.height*ie.reach,ie.reachMin,Math.max(ie.reachMin,ie.reachMax)):0,Nn=Math.max(.01,ie.depth)*Math.max(1,Math.min(i.hx,i.hy,_n||1/0))/p;k("uMirror",$(ie.line)*H,ie.band*H,Nn,$(ie.dim)),k("uSoft",Math.max(0,ie.soft)*_n/p);let Qn=Math.max(ie.near+ie.mid+ie.far,.001);k("uSeen",ie.near/Qn,ie.mid/Qn,ie.far/Qn,Math.max(0,ie.gain)),k("uBounce",Math.max(0,ie.bounce),$(ie.tint)*ve),k("uFall",Math.max(.05,ie.fall)),k("uUnder",Math.max(0,ie.under),Math.max(ie.under+.001,ie.underFull)),k("uBendCurve",Math.max(.05,Me.bendCurve??1.6)),k("uEdgeBand",.35*Math.max(.05,Me.bendDepth??1)),k("uSaturation",Math.max(0,Me.saturation??1)),k("uFrostEdge",Math.max(.05,Me.frostEdge??1)),k("uShadow",i.shadow*i.strength),k("uShadowSoft",i.shadowSoftness),k("uShadowOffset",i.shadowOffset),k("uShadowFlush",i.shadowFlush?1:0),k("uSurface",...i.surface),k("uColor",...i.color),k("uEdgeClear",i.edgeClear),k("uBorder",...i.border??i.color);let Jt=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;k("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+Jt)/p:0),k("uOutline",...i.outline?.color??i.color,Jt?$(i.outline.alpha):0),k("uOutlineWidth",Jt/p),k("uBorderAlpha",$(i.borderAlpha??1));let{aim:Zt,mix:$t}=qn(i);k("uLightDir",Math.cos(Zt),Math.sin(Zt)),k("uLightMix",$t);let De=i.glow??fn(n);k("uGlow",(De?.x??0)/p,(De?.y??0)/p,(De?.r??0)/p,Math.max(0,De?.amount??0)),k("uGlowHalo",De?.halo?De.halo.around==="blob"&&Pe?2:1:0,$(De?.halo?.amount??0)),k("uGlowBlob",$(De?.blob??1));let Re=Be.get(n),wn=i.lightOf&&i.lightOf!==n?Be.get(i.lightOf):void 0;if(wn)Re={...wn,x:wn.x+wn.sx-wn.bodyX-i.screenX,y:wn.y+wn.sy-i.screenY};else if(tt.on&&i.pointerLight!==!1){if(!Re){let et=Je(n);Re={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!et&&getComputedStyle(et).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Be.set(n,Re)}Re.sx=i.screenX+i.bodyX,Re.sy=i.screenY,Re.hx=i.hx,Re.hy=i.hy,Re.bodyX=i.bodyX,Re.blob=Pe?{x:Pe.x,y:Pe.y,hx:Pe.hx,hy:Pe.hy}:null;let E=Re.press||Se.id!==-1&&Hn(n,Re)&&uo(n);E!==Re.press&&(vt=!0,E&&(Re.x=Se.x-i.screenX,Re.y=Se.y-i.screenY,Re.onBlob=Wn(Re)&&(Math.abs(Se.x-Re.sx)>Re.hx||Math.abs(Se.y-Re.sy)>Re.hy))),Re.press=E}let eo=Re?Yn(Re,i):null;eo?k("uLight",eo[0]/p,eo[1]/p,eo[2]/p,eo[3]):k("uLight",0,0,1,0);let Qt=n.button===!0&&wt.on?Te.get(n):void 0,mo=Qt?Math.min(ne,Qt.length/Ee):0;k("uNearCount",mo),mo&&k("uNearFade",Math.max(.01,wt.lightFade));for(let E=0;E<mo;E++){let et=at[E];for(let Ve=0;Ve<et.length;Ve++){let dt=E*Ee+Ve*4;k(et[Ve],Qt[dt],Qt[dt+1],Qt[dt+2],Qt[dt+3])}k(Oe[E],Qt[E*Ee+Ee-2],Qt[E*Ee+Ee-1])}if(O&&x.sent.length===Ne.length&&Ne.every((E,et)=>E===x.sent[et]))return;x.sent=Ne.slice(),(t.width<X||t.height<Y)&&(t.width=Math.max(t.width,X),t.height=Math.max(t.height,Y)),e.viewport(0,0,X,Y),e.activeTexture(e.TEXTURE0),B&&oe?B.held=M(B.back,oe.back.canvas,!0,ce):e.bindTexture(e.TEXTURE_2D,B?.back.tex??yt.back),e.activeTexture(e.TEXTURE1),B&&oe?.front&&ae?M(B.front,oe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ae&&B?.front.tex||yt.front),z&&pe?([z.pic,z.was]=[z.was,z.pic],e.activeTexture(e.TEXTURE5),M(z.next,de.canvas,!0)):z&&(e.activeTexture(z.since?e.TEXTURE5:e.TEXTURE2),M(z.since?z.next:z.pic,de.canvas,!0)),ze?.since&&(Ue>=1?ue(ze):je(ze,Ue,X,Y)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,ze?.pic.tex||yt.back),Un();let nr=P&&!Pe?.material?Math.max(0,P.blur??0)*Math.min(1,Math.max(.05,Me.frostEdge??1))*N:0,Xt=nr>=rn.sigma&&4*i.hx*i.hy*N*N>=rn.area?Math.min(rn.most,Math.floor(nr/rn.texel)):0,or=Xt>=2?Math.ceil(X/Xt)+1:0,rr=Xt>=2?Math.ceil(Y/Xt)+1:0;if(Xt>=2&&kn(or,rr)){let E=1/(Xt*he.w),et=1/(Xt*he.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,yt.front),e.bindFramebuffer(e.FRAMEBUFFER,he.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,or,rr),e.uniform4f(Gt,1,Xt,E,et),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,X,Y),e.bindTexture(e.TEXTURE_2D,he.tex),e.uniform4f(Gt,2,Xt,E,et),It=2}else It&&(e.uniform4f(Gt,0,1,0,0),It=0);let it=ut(i,N,X,Y,mo,!!De?.halo);it&&(e.enable(e.SCISSOR_TEST),e.scissor(it.x,Y-it.y-it.h,it.w,it.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,X,Y),it?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,it.x,t.height-Y+it.y,it.w,it.h,it.x,it.y,it.w,it.h)):n.ctx.drawImage(t,0,t.height-Y,X,Y,0,0,X,Y),n.drawn?.()},Yt=new Set,ct=n=>{let r=!1;for(let f of[...Yt])f(n)?r=!0:Yt.delete(f);return r},mn=!1,pn=0,ho=n=>{let r=pn?Math.min((n-pn)/1e3,.03333333333333333):.016666666666666666;pn=n,mn=ct(r),mn?requestAnimationFrame(ho):pn=0},Bn=()=>{mn||!Yt.size||(mn=!0,requestAnimationFrame(ho))},jt=0,Wt=0,jn=n=>{if(jt=0,Nt)return;let r=Wt?Math.min((n-Wt)/1e3,1/30):1/60;Wt=n;let f=sn.matches,m=me.active&&!f?1:0,y=me.mix;me.mix+=(m-me.mix)*Math.min(1,r*6),Math.abs(me.mix-m)<.002&&(me.mix=m);let g=me.moved||me.mix!==y;me.moved=!1;let i=me.mix!==m;He=qt||i,ct(r)&&(i=He=!0);let x=wt.on;if(!x&&Te.size){for(let p of Te.keys())p.near=void 0,p.dirty=!0;Te.clear()}let L=[],N=!1,X=!1,Y=Dt;Dt=!1;for(let p of lt){let P=p.step(r,f),O=fo(p,r,f),B=P||O,oe=$n(p,r,f),ae=co(p,r,f),ee=oe||ae;(B||ee)&&(i=He=!0);let ce=x&&p.button===!0;ce&&p.visible!==zt.has(p)&&(Y=!0);let ve=fe.delete(p);if(!p.visible)continue;let H=p.repaint===!0;if(p.around==="changed"){let K=le.get(p);K&&N?X=!0:(p.around=void 0,K&&(N=ve=K.due=!0))}if(B||ee||p.dirty||H||g||ve){let K=!(B||ee||p.dirty||H||g),z=p.dirty;p.dirty=!1,p.repaint=!1;let pe=!(B||ee||z||H);ce?L.push({v:p,refresh:z,repaint:B||z||H,kept:K,lightOnly:pe}):hn(p,z,B||z||H,void 0,K,pe)}}if(x&&(L.length||Y)){let p=new Map;for(let B of L)p.set(B.v,B.v.lens(B.refresh));let{changed:P,regrouped:O}=ht(p);for(let B of L)hn(B.v,B.refresh,B.repaint||O.has(B.v),p.get(B.v),B.kept,B.lightOnly&&!P.has(B.v)&&!O.has(B.v));for(let B of P)B.visible&&!L.some(oe=>oe.v===B)&&hn(B,!1,O.has(B),p.get(B))}if(vt&&(i=!0),vt=!1,i)for(let p of J)p.busy=!0;if(J.length=0,qt=i,i)we();else{jt||(Wt=0);let p=!1;for(let[P,O]of le)O.busy&&(O.busy=!1,O.due=!0,O.at=0,P.repaint=!0,p=!0);p&&we()}(fe.size||X)&&we()},we=()=>{!jt&&!Nt&&(jt=requestAnimationFrame(jn))},gn=()=>{for(let n of lt)n.dirty=!0;we()},Le=120,Ie={at:0,timer:0,boxes:new Set,beside:new Set},Mt=()=>{let n=Le-(performance.now()-Ie.at);if(n>1){Ie.timer=window.setTimeout(Mt,n);return}Ie.timer=0,Ie.boxes.clear();let r=!1;for(let f of Ie.beside)lt.has(f)&&(f.around="changed",r=!0);Ie.beside.clear(),r&&we()};window.addEventListener("scroll",n=>{let r=n.target instanceof Element?n.target:null;if(!(!r||!le.size)){if(!Ie.boxes.has(r)){Ie.boxes.add(r);let f;for(let[m,y]of le){if(!m.visible||!y.w||Ie.beside.has(m)||r.contains(m.canvas))continue;f??(f=r.getBoundingClientRect());let g=m.canvas.getBoundingClientRect();f.right>g.left-y.reach&&f.left<g.right+y.reach&&f.bottom>g.top-y.reach&&f.top<g.bottom+y.reach&&(Ie.beside.add(m),m.around="moving")}}Ie.at=n.timeStamp,Ie.timer||(Ie.timer=window.setTimeout(Mt,Le))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(me.x=n.clientX,me.y=n.clientY,me.active=!0,me.moved=!0,we())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{me.active=!1,me.moved=!0,we()}),window.addEventListener("pointerdown",n=>{if(!_e.on||n.button!==0||sn.matches||!(n.target instanceof Node)||Yo.has(n))return;let r=null,f=null;for(let g of lt){let i=Je(g);if(!(g.pull!==!0||!i||!i.contains(n.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(ft.get(g)?.by)return;(!f||f.contains(i))&&(r=g,f=i)}}if(!r||!f)return;let m=Xn(r);if(!m.moved){let g=getComputedStyle(f).translate;m.own=!g||g==="none"?null:g.split(" ")}let y=rt(f,m);m.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:y.x,cy:y.y,lastX:y.x,lastY:y.y,size:Math.max(f.offsetWidth,f.offsetHeight)},m.driftX=m.driftY=0,r.held=!0,we()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let r of ft.values())r.by?.id===n.pointerId&&(r.by.nowX=n.clientX,r.by.nowY=n.clientY,we())},{passive:!0,capture:!0});let Qe=n=>{for(let[r,f]of ft)f.by?.id===n.pointerId&&(Vn(r,f),we())};window.addEventListener("pointerup",Qe,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Qe,{passive:!0,capture:!0});let Kn=()=>{me.moved=!0,we()};window.addEventListener("pointermove",n=>{!tt.on||n.pointerId!==Se.id||(Se.x=n.clientX,Se.y=n.clientY,Se.over=n.target,Kn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!tt.on||n.button!==0||Yo.has(n)||(Se.x=n.clientX,Se.y=n.clientY,Se.over=n.target,Se.id=n.pointerId,Kn())},{passive:!0,capture:!0});let Pn=n=>{if(n.pointerId===Se.id){Se.id=-1;for(let r of Be.values())r.press=!1;Kn()}};window.addEventListener("pointerup",Pn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Pn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||Yo.has(n)||!(n.target instanceof Node))return;let r=n.target instanceof Element?n.target.closest(ye):null,f=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,m=null,y=null;for(let i of lt){let x=Je(i);!x||x.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0?!(i.pressArea??x).contains(n.target):!f||i.choices===!1||!i.visible||!x.contains(f))||(!y||y.contains(x))&&(m=i,y=x)}let g=m&&dn(m,n.clientX,n.clientY,m.button===!0?void 0:f??void 0);g&&(g.by=n.pointerId)},{passive:!0,capture:!0});let Jn=n=>{for(let r of pt.values())r.by===n.pointerId&&(r.by=-1,we())};window.addEventListener("pointerup",Jn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Jn,{passive:!0,capture:!0});let An=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&n.repeat)return;if(!r){for(let x of pt.values())x.key=!1;return we()}let f=document.activeElement;if(!f)return;let m=f.closest(ye),y=m&&!m.matches('[data-disabled], [aria-disabled="true"]')?m:null,g=null,i=null;for(let x of lt){let L=Je(x);if(!(!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(x.button===!0){if(!f.contains(x.canvas))continue;let N=dn(x);N&&(N.key=!0)}else y&&x.choices!==!1&&x.visible&&L.contains(y)&&(!i||i.contains(L))&&(g=x,i=L)}if(g&&y){let x=y.getBoundingClientRect(),L=dn(g,x.left+x.width/2,x.top+x.height/2,y);L&&(L.key=!0)}we()};window.addEventListener("keydown",An,!0),window.addEventListener("keyup",An,!0),window.addEventListener("focusout",()=>{for(let n of pt.values())n.key=!1;we()},!0);let Kt=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&(!tt.on||n.repeat))return;let f=document.activeElement;for(let[m,y]of Be){let g=r&&!y.free&&!!f&&f.contains(m.canvas);g&&!y.key&&!y.press&&(y.x=y.bodyX,y.y=0),y.key=g}we()};return window.addEventListener("keydown",Kt,!0),window.addEventListener("keyup",Kt,!0),window.addEventListener("focusout",()=>{for(let n of Be.values())n.key=!1;we()},!0),new MutationObserver(gn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(gn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",gn),window.addEventListener("resize",gn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Nt=!0;for(let n of lt)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of ft){let f=Je(n);n.held=!1,f&&r.moved&&(f.style.translate=""),f&&r.scaled&&(f.style.scale="")}ft.clear(),Bn(),ko=void 0}),{add:n=>{lt.add(n),Dt=!0,we()},remove:n=>{lt.delete(n),Be.delete(n),pt.delete(n),n.button===!0&&(Dt=!0,we()),Te.delete(n),zt.delete(n),n.near=void 0;let r=ft.get(n);if(r){ft.delete(n),n.held=!1;let y=Je(n);y&&r.moved&&(y.style.translate=""),y&&r.scaled&&(y.style.scale="")}let f=le.get(n);f&&(le.delete(n),fe.delete(n),clearTimeout(f.timer),e.deleteTexture(f.pic.tex),e.deleteTexture(f.was.tex),e.deleteTexture(f.next.tex));let m=D.get(n);m&&(D.delete(n),e.deleteTexture(m.back.tex),e.deleteTexture(m.front.tex))},wake:we,light:(n,r)=>{n.button===!0||r?.press?dn(n,void 0,void 0,void 0,r?.on,r?.press===!0&&n.button!==!0,r?.brief):dn(n,void 0,void 0,r?.on??Je(n)??void 0,void 0,!1,r?.brief)},lit:n=>(pt.get(n)?.glow.x??0)>.004||(Be.get(n)?.glow.x??0)>.004,drive:n=>(Yt.add(n),Nt?Bn():we(),()=>{Yt.delete(n)}),resolveColor:cn}}var ko;function Qr(){return typeof window>"u"?null:(ko===void 0&&(ko=Ja()),ko)}var Za=Symbol.for("pv"),Qa=0;function zn(t,e,o,s,a,l){e||(e={});var u,c,b=e;if("ref"in b&&typeof t!="function")for(c in b={},e)c=="ref"?u=e[c]:b[c]=e[c];var _={type:t,props:b,key:o,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Za,__v:--Qa,__i:-1,__u:0};return(a||l)&&(_.__source=a,_.__self=l),re.vnode&&re.vnode(_),_}var ea=1.08,es=1.04,ta=.08,ts=6,ns=.25,na=new WeakMap;var oa=.16,ra=.15,Ro={x:24,y:20},io={amount:.5,in:30,out:5,even:4,back:12},To={after:120,apart:50},aa=0,sa=0;function os(t,e){let o=()=>{let s=Math.max(aa,sa+To.after)-performance.now();if(s>0)return t(window.setTimeout(o,s));aa=performance.now()+To.apart,t(0),e()};t(window.setTimeout(o,To.after))}var Jo=24,Zo=128,Qo=`
${Kr}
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
`;function rs(){return zn("style",{href:"liquid-glass",precedence:"default",children:Qo})}function ia({material:t="clear",droplet:e="none",tint:o=.6,blur:s=0,backdrop:a,live:l=!1,slack:u=0,except:c,trigger:b,disabled:_=!1,swell:d=!0,pulse:w,pulseHold:M,pull:h=!0,restHeight:R,optics:G}){let F=Ct(null),U=Ct(e);U.current=e;let A=Math.max(0,typeof u=="number"?u:u.x??0),S=Math.max(0,typeof u=="number"?u:u.y??0),v=typeof u=="object"&&!!u.fixedWidth,Q=Ct({tint:o,blur:s,optics:G,restHeight:R});Q.current={tint:o,blur:s,optics:G,restHeight:R};let D=Ct(null);Fn(()=>D.current?.(),[e,o,s,G,R]);let de=Ct(null),J=Ct(M);J.current=M;let le=Ct(null),se=Ct(e);Fn(()=>{let W=se.current;se.current=e,W!==e&&W!=="none"&&e!=="none"&&le.current?.()},[e]);let fe=Ct(w);return Fn(()=>{Object.is(fe.current,w)||(fe.current=w,de.current?.())},[w]),Fn(()=>{let W=F.current,T=W?.parentElement,ge=W?.getContext("2d"),q=_?null:Qr();if(!W||!T||!ge||!q)return;let Z=t==="clear",j=0,I=0,te=!1,ue=null,je=null,Ge=[1,1,1],nt=[[1,1,1],[1,1,1]],He=null,qt=1,yt=null,on=!1,Ke=1,rn=!1,Gt=!1,It=!1,he=!1,kn=!1,C={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},an={x:0,v:0},Ne={x:0,v:0},ot={x:0,v:0},At={x:1,v:0},k={x:0,v:0},be=[],Un=[],lo=(ne,at,Oe,Ee)=>{let Xe=`${at.toFixed(1)}|${Oe.toFixed(3)}|${Ee.toFixed(3)}`;if(Un[ne]===Xe)return;Un[ne]=Xe;let st=be[ne].el.style;st.setProperty("--glass-drop-x",`${at.toFixed(1)}px`),st.setProperty("--glass-drop-size",Oe.toFixed(3)),st.setProperty("--glass-drop-out",Ee.toFixed(3))},lt=0,sn=0,Nt=0,ln=0,xt=[],un=0,Ft=0,cn=0,me=!1,Se=()=>{me=!1,he?(Ne.v+=Ro.x,ot.v+=Ro.y):cn=oa},Be=0,vt=0,Je="",Wn="",Hn="",uo=ne=>{Je!==ne&&(Je=ne,ne?T.style.setProperty("--glass-bend",ne):T.style.removeProperty("--glass-bend"))},$n=()=>1+2*ts/Math.max(j,1),ye={canvas:W,ctx:ge,dirty:!0,visible:!1,button:d,pull:h&&d,grow:1,step:(ne,at)=>{if(at){an.x=Ne.x=ot.x=an.v=Ne.v=ot.v=0,k.x=te&&U.current==="apart"?1:0,k.v=0;for(let xe of xt)xe.x=k.x,xe.v=0;return un=k.x?0:1,vt=he?1:0,Ft=cn=Be=0,me=!1,uo(""),At.x=1,ye.grow=1,Ke!==1&&(ye.dirty=!0),Ke=1,!1}let Oe=Ft>0;Ft=Math.max(0,Ft-ne);let Ee=cn>0;cn=Math.max(0,cn-ne);let Xe=he||Oe||Ee?1:0,st=It||d&&ye.held===!0||Oe,Te=st?Math.min(ea,$n()):Xe?Math.min(es,$n()):1,zt=_t(an,st?1:0,Bt.press,ne),Dt=_t(Ne,Xe,Bt.hoverX,ne),Rn=_t(ot,Xe,Bt.hoverY,ne),Tn=_t(At,Te,Bt.press,ne),Ze=U.current==="apart"&&ye.visible&&!It,ht=be.length>0,Ut=te?_t(k,Ze?1:0,ht?Ze?Bt.budBody:Bt.budIn:Ze?Bt.dropletOut:Bt.dropletIn,ne):!1;ln=ht&&Ze?ln+ne:0;for(let xe=0;xe<be.length;xe++){let ut=Ze&&ln>=Pt.wait+(xe?Pt.lead+(xe-1)*Pt.stagger:0);(_t(xt[xe]??(xt[xe]={x:0,v:0}),ut?1:0,ut?Bt.budOut:Bt.budIn,ne)||Ze&&!ut)&&(Ut=!0)}un=$(un+(Ze?-1:1)*ne*12),me&&(Ze||k.x<ra)&&Se(),Be=$(Be+((Oe?1:0)-Be)*Math.min(1,ne*(Oe?io.in:io.out))),!Oe&&Be<.004&&(Be=0),vt=$(vt+(Xe-vt)*Math.min(1,ne*(Xe>vt?io.even:io.back)));let Cn=Be*io.amount*2*ta;uo(Be?`${(1+Cn*(Ne.x-vt)*I/Math.max(j,1)).toFixed(4)} ${(1+Cn*(ot.x-vt)).toFixed(4)}`:""),ye.grow=At.x;let Ln=1-Ke>.004;return Ke=Ln?Ke+(1-Ke)*Math.min(1,ne*14):1,zt||Dt||Rn||Tn||Ut||Oe||Ee||me||Be>0||Ln||Z&&l&&ye.visible},lens:ne=>{if(ne){j=T.offsetWidth,I=T.offsetHeight;let p=getComputedStyle(T),P=H=>H.endsWith("%")?Math.min(j,I)*parseFloat(H)/100:parseFloat(H)||0,O=P(p.borderTopLeftRadius);ue=O>=Math.min(j,I)/2-.5?null:O;let B=[O,P(p.borderTopRightRadius),P(p.borderBottomRightRadius),P(p.borderBottomLeftRadius)];je=ue!==null&&B.some(H=>Math.abs(H-O)>.01)?B:null;let oe=te,ae=U.current==="none"?[]:[...T.children].filter(H=>H.hasAttribute("data-glass-drop"));te=ae.length>0;let ee=ae.length===1?ae[0].dataset.glassDrop:"",ce=ee==="above"||ee==="beside";be=ae.length>1||ce?ae.map(H=>({x:H.offsetLeft+T.clientLeft+H.offsetWidth/2-j/2,y:H.offsetTop+T.clientTop+H.offsetHeight/2-I/2,r:H.offsetWidth/2,el:H})).sort((H,K)=>H.x-K.x).slice(0,4):[],Un.length=0,lt=be.length>1?Math.max(0,j/2-(be[0].x-be[0].r-Math.max(0,be[1].x-be[1].r-be[0].x-be[0].r))):0,sn=ee==="above"?Math.max(0,-I/2-(be[0].y-be[0].r)):0,Nt=ee!=="beside"?0:be[0].x<0?-Math.max(0,-j/2-(be[0].x-be[0].r)):Math.max(0,be[0].x+be[0].r-j/2),te!==oe&&q.wake();let ve=q.resolveColor(Zr(T.parentElement));if(Ge=[ve[0],ve[1],ve[2]],Z){let H=Q.current.optics,K=.2126*Ge[0]+.7152*Ge[1]+.0722*Ge[2],z=H?.tintColor||getComputedStyle(T).getPropertyValue("--glass-tint").trim()||(K>.5?"":H?.dark?.tintColor??""),pe=z?q.resolveColor(z):null,ze=pe?[pe[0],pe[1],pe[2]]:K>.5?[1,1,1]:[0,0,0],Ue=.2126*ze[0]+.7152*ze[1]+.0722*ze[2]>.5?"light":"dark";T.dataset.glassTone!==Ue&&(T.dataset.glassTone=Ue),on=Ue==="dark",nt=[ze,ze];let We=on?{...H,...H?.dark}:H,V=We?.borderColor&&(We.borderAlpha??0)>0?q.resolveColor(We.borderColor):null;He=V?[[V[0],V[1],V[2]],[V[0],V[1],V[2]]]:null,qt=V?$((We?.borderAlpha??0)*V[3]):1;let Ce=(We?.outlineAlpha??0)>0?q.resolveColor(We?.outlineColor||"#000000"):null;yt=Ce?{color:[Ce[0],Ce[1],Ce[2]],alpha:$((We?.outlineAlpha??0)*Ce[3])}:null,Ke=1,Gt=!0}else{let H="glassReady"in T.dataset,K=T.style.transition;T.style.transition="none",H&&delete T.dataset.glassReady;let z=getComputedStyle(T),pe=q.resolveColor(z.backgroundColor),ze=z.borderTopStyle==="solid"&&parseFloat(z.borderTopWidth)||0,Ue=q.resolveColor(z.borderTopColor),We=z.backgroundImage!=="none"||z.borderTopStyle!=="solid"&&z.borderTopStyle!=="none";H&&(T.dataset.glassReady="",getComputedStyle(T).backgroundColor),T.style.transition=K;let V=En(Ge,[pe[0],pe[1],pe[2]],pe[3]),Ce=ze>0&&Ue[3]>.02?En(V,[Ue[0],Ue[1],Ue[2]],Ue[3]):null;rn=We||pe[3]<.02&&!Ce;let St=Gt?En(nt[0],nt[1],Ke):V,ke=Gt&&He?En(He[0],He[1],Ke):Ce??V,gt=Gt&&(St.some((Et,bt)=>Math.abs(Et-V[bt])>.004)||!!He!=!!Ce);nt=[St,V],He=Ce?[ke,Ce]:null,Ke=gt?0:1,Gt=!0,gt&&q.wake()}}if(j<2||I<2)return null;if(rn)return kn&&(kn=!1,delete T.dataset.glassReady),null;let at=$(an.x,-.12,1.15),Oe=Math.max(.5,At.x),Ee=Ye(1,Math.min(ea,$n()),at)/Oe,Xe=I*ta/Oe,st=be.length>0,Te=te?$(k.x,0,st?1.2:1.06):0,zt=st?lt*Te:I*(1+ns)*Te,Dt=sn*(1-Te),Rn=Math.abs(Nt)*(1-Te),Tn=Math.sign(Nt),Ze=Math.max(1,Q.current.restHeight??I),ht=I/2*Ee+Xe*ot.x,Ut=(j/2-I/2)*Ee+Xe*Ye(Ne.x-ot.x,Ne.x*.5,Lt(0,.15,Te)),Cn=st?Math.ceil((be[be.length-1].x-(j/2-lt))*Pt.overshoot)+2:0,Ln=Math.max(j/2*Ee+Xe*Ne.x,!st&&Te>.001?Ut+ht:0),xe=ye.pulled?.sx??1,ut=ye.pulled?.sy??1,hn=xe===1&&ut===1?0:Math.max(j,I)<=_e.smallUntil?_e.smallStretchMax:_e.stretchMax,Yt=d?Math.ceil(Ko(I)/4)+3:0,ct=Q.current.optics,mn=(ct?.shadow??1)>0,pn=(d?34:34*.6)*Math.max(.05,ct?.shadowSoftness??1)*1.5,ho=((d?22:22*.5)*Math.max(0,ct?.shadowOffset??1)*1.6+pn)/In,Bn=mn&&(ct?.shadowSoftness??1)>1?Math.ceil(Ze*pn/In)+8:0,jt=ct?.bendMode!=="bezel"?0:ct.bendDepth===void 0?Math.min(.3*Math.min(j,I),36):$(ct.bendDepth)*Math.min(j,I)/2,Wt=jt>0?{depth:jt,bend:(ct?.refraction??2)*.5*jt,zoom:ct?.zoom,split:.2*Math.max(0,ct?.dispersion??.6),shine:ct?.rimShine}:void 0,jn=Wt&&Wt.bend<0?Math.ceil(-Wt.bend)+2:0,we=p=>Math.max(8,Math.ceil(Ln*(1+p)-j/2+2),Yt,Cn,Bn,jn,Nt?Math.ceil(Math.abs(Nt))+10:0),gn=p=>Math.max(10,Math.ceil(ht*(1+p)-I/2+2),Yt,Math.ceil(Bn/3),jn,sn?Math.ceil(sn)+10:0),Le=we(hn),Ie=gn(hn),Mt=Math.max(mn?Math.round(Ze*Math.max(.8,ho+.08)+4)+(Bn?8:0):Ie,jn),Qe=Ie+(A>0||S>0?(Jo-(Math.ceil(I)+Ie+Mt)%Jo)%Jo:0),Kn=hn?{x:Le-we(0),top:Ie-gn(0)}:void 0,Pn=A>0&&!v?(Zo-(Math.ceil(j)+2*Le)%Zo)%Zo:0,Jn=`${Le+j/2}px ${Qe+I/2}px`,An=xe===1&&ut===1?"":`${(1/xe).toFixed(6)} ${(1/ut).toFixed(6)}`;(An!==Wn||An&&Jn!==Hn)&&(W.style.transformOrigin=Hn=Jn,W.style.scale=Wn=An);let Kt=T.getBoundingClientRect(),n=$(an.x),r=Ze/In,f=Ye(In*.42,62,n),m=ue===null?999:ue*(ht/(I/2)),y=je?je.map(p=>p*(ht/(I/2))):void 0,{tint:g,blur:i,optics:x}=Q.current,L=Math.max($(x?.light??1,0,3),1e-4),N=I*.34*ut*Lt(0,.15,Te)*(1-Lt(.8,1,Te)),X=Math.hypot(ht*ut,zt*Ee*xe/2)-ht*ut,Y=st?be.flatMap((p,P)=>{let O=Math.min(xt[P]?.x??0,1+Pt.overshoot),B=Ye(Pt.seed,1,Lt(0,Math.min(1,Pt.grown+P*Pt.grownStep),O)),oe=Ye(Ye(be[0].x,p.x,$(Pt.from)),p.x,O);if(lo(P,oe-p.x,B,$(O)),O<=.001)return[];let ae=Ze*Pt.softness*Lt(0,.15,O)*(1-Lt(.8,1,O));return[{x:oe,y:p.y+Dt/2,r:p.r*B,k:ae*(1-.6*un)}]}):void 0;return{left:-Le-T.clientLeft,top:-Qe-T.clientTop,width:j+2*Le+Pn,height:I+Qe+Mt,room:Kn,unit:r,cx:Le+j/2,cy:Qe+I/2-Dt/2,hx:((j/2-zt/2)*Ee+Xe*Ne.x)*xe+Rn/2,hy:ht*ut+Dt/2,radius:m,corners:y,bodyX:-zt/2*Ee*xe+Tn*Rn/2,droplets:Y,droplet:!st&&Te>.001?{x:Ut*xe,r:ht*ut,k:Ye(N,Math.min(N,4*X),un)}:void 0,bevel:(ue===null?f:Math.min(f,m/r*1.2))*Math.max(.05,x?.bevel??1),band:ue===null||te?void 0:f*.35*Math.max(.05,x?.bendDepth??1),shadow:.12*Ye(.55,1,n)*Math.max(0,x?.shadow??1)/L,shadowSoftness:34*Ye(.6,1,n)*Math.max(.05,x?.shadowSoftness??1),shadowOffset:22*Ye(.5,1,n)*Math.max(0,x?.shadowOffset??1),shadowFlush:x?.shadowFlush,strength:L,tune:x&&{rim:x.rim,rimWidth:x.rimWidth,fresnel:x.fresnel,inner:x.inner,reflection:x.reflection,caustic:x.caustic,mirror:x.mirror,bendCurve:x.bendCurve,bendDepth:x.bendDepth,saturation:x.saturation,frostEdge:x.frostEdge},color:En(nt[0],nt[1],Ke),border:He?En(He[0],He[1],Ke):void 0,borderAlpha:Z?qt:void 0,borderWidth:Z?x?.borderWidth:void 0,outline:Z&&yt?{...yt,width:Math.max(0,x?.outlineWidth??1)}:void 0,surface:Ge,edgeClear:.2,cursorLight:x?.cursorLight??!0,pointerLight:!0,reflection:Z?{height:Ze,live:l,paint:(p,P)=>{let O=T.getBoundingClientRect(),B={left:O.left+(O.width-j)/2-Le,top:O.top+(O.height-I)/2-Qe,width:j+2*Le+Pn,height:I+Qe+Mt};Vr(p,(a?T.closest(a):null)??document.body,B,P,{skip:oe=>oe===T||oe.hasAttribute("data-glass-skip")||!!c&&oe.matches(c),onStale:$e})}}:void 0,refraction:Z?{paint:p=>{p.translate(Le,Qe);let P=Jr(Ge),O=P!==C.fill;C.fill=P,p.fillStyle=P,p.fillRect(-Le,-Qe,j+2*Le+Pn,I+Qe+Mt);let B=(a?T.closest(a):null)??document.body,oe=T.getBoundingClientRect(),ae=oe.left+(oe.width-j)/2,ee=oe.top+(oe.height-I)/2,ce=p.canvas,ve=`${ce.width}:${ce.height}:${Math.round(ae*2)}:${Math.round(ee*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,H=performance.now();C.ctx||(C.ctx=C.canvas.getContext("2d"));let K={left:ae-Le,top:ee-Qe,right:ae+j+Le,bottom:ee+I+Mt},z=ae-C.lx+scrollX-C.sx,pe=ee-C.ly+scrollY-C.sy,ze=C.pinned.filter(Fe=>{let Me=Fe.getBoundingClientRect();return Me.width>0&&Me.height>0&&Me.right>K.left&&Me.left<K.right&&Me.bottom>K.top&&Me.top<K.bottom}),Ue=scrollX===C.sx&&scrollY===C.sy?ze.every(Fe=>C.painted.includes(Fe)):C.rigid&&!ze.length&&!C.pins.some(Fe=>Fe.right>z-Le&&Fe.left<z+j+Le&&Fe.bottom>pe-Qe&&Fe.top<pe+I+Mt),We=!l&&Ue&&C.size===`${ce.width}:${ce.height}`&&Math.abs(z)<.05&&Math.abs(pe)<.05,V=p.getTransform(),Ce=ve!==C.key,St=!l&&C.ex+C.ey>0&&Ue&&V.a===C.a&&V.d===C.d&&z-Le>C.box.left-.05&&pe-Qe>C.box.top-.05&&z+j+Le<C.box.right+.05&&pe+I+Mt<C.box.bottom+.05,ke=C.scrolled;C.scrolled=!1,C.near!==ye.near&&(C.near=ye.near,C.stale=!0);let gt=H-C.at>(l?12:120),Et=We&&ke,bt=!!C.ctx&&(C.stale||(St?O:Ce&&!We||gt&&!Et));if(clearTimeout(C.timer),C.timer=0,C.ctx&&bt){C.stale=!1,C.key=ve,C.at=H,C.size=`${ce.width}:${ce.height}`,C.lx=ae,C.ly=ee,C.sx=scrollX,C.sy=scrollY;let Fe=l?0:A,Me=l?0:S,_n=Math.round(Fe*V.a),Nn=Math.round(Me*V.d);C.ex=_n,C.ey=Nn,C.a=V.a,C.d=V.d,C.e=V.e,C.f=V.f,C.box={left:-Le-Fe,top:-Qe-Me,right:j+Le+Fe,bottom:I+Mt+Me};let Qn={left:K.left-Fe,top:K.top-Me,right:K.right+Fe,bottom:K.bottom+Me};(C.canvas.width!==ce.width+2*_n||C.canvas.height!==ce.height+2*Nn)&&(C.canvas.width=ce.width+2*_n,C.canvas.height=ce.height+2*Nn);let Jt=C.ctx;Jt.setTransform(1,0,0,1,0,0),Jt.clearRect(0,0,C.canvas.width,C.canvas.height),Jt.setTransform(V.a,V.b,V.c,V.d,V.e+_n,V.f+Nn);let Zt={pinned:[],touched:!1,loose:!1};qo(Jt,B,{origin:{left:ae,top:ee},region:Qn,pinnedIn:K,skip:$t=>$t===T||$t.hasAttribute("data-glass-skip")||!!ye.near?.includes($t)||!!c&&$t.matches(c),onStale:()=>{C.stale=!0,ye.dirty=!0,q.wake()},found:Zt}),C.pinned=Zt.pinned,C.rigid=!Zt.loose,C.painted=[],C.pins=[];for(let $t of Zt.touched?Zt.pinned:[]){let De=$t.getBoundingClientRect();De.width>0&&De.height>0&&De.right>K.left&&De.left<K.right&&De.bottom>K.top&&De.top<K.bottom&&(C.painted.push($t),C.pins.push({left:De.left-ae,top:De.top-ee,right:De.right-ae,bottom:De.bottom-ee}))}}p.save(),p.setTransform(1,0,0,1,0,0);let bn=St&&!bt,Ht=bn?-Math.round(C.ex+C.a*z+C.e-V.e):-C.ex,Zn=bn?-Math.round(C.ey+C.d*pe+C.f-V.f):-C.ey;p.drawImage(C.canvas,Ht,Zn),p.restore(),(bn?!We||!ke&&H-C.at>To.after:Et&&gt&&!bt)&&os(Fe=>C.timer=Fe,()=>{C.stale=!0,ye.repaint=!0,q.wake()});let Pe=`${ce.width}:${ce.height}:${Ht}:${Zn}`,mt=Pe!==C.read;return C.read=Pe,bn&&mt&&(sa=H),bt||O||mt},refract:Ye(44,37,n)*Math.max(0,x?.refraction??1),magnify:Math.max(0,x?.magnify??0),dispersion:Math.max(0,x?.dispersion??.12),blurCenter:Math.max(0,x?.clearBlur??.35),blurEdge:Math.max(0,x?.clearBlurEdge??2.2),frost:$(on?x?.dark?.tint??g:g),blur:i,blurMix:x?.frostMix,radial:x?.bendMode==="radial"?.065*Math.max(0,x?.refraction??1):void 0,bezel:Wt}:void 0,screenX:Kt.left+Kt.width/2,screenY:Kt.top+Kt.height/2,scale:Kt.width/Math.max(j*xe,.001)}},drawn:()=>{kn||(kn=!0,T.dataset.glassReady="")},lost:()=>{delete T.dataset.glassReady,ye.grow=1}},pt=()=>T.matches(":disabled, [aria-disabled='true']"),$e=()=>{ye.dirty=!0,q.wake()};D.current=$e,le.current=()=>{!d||T.matches(":disabled")||(te&&U.current==="merged"&&k.x>=ra?me=!0:Se(),$e())},de.current=()=>{!d||T.matches(":disabled")||(he&&(Ne.v+=Ro.x,ot.v+=Ro.y),Ft=Math.max(0,J.current??oa),q.light(ye),$e())},na.set(T,()=>{q.light(ye),$e()});let dn=()=>na.delete(T),co=()=>{!d||pt()||(It=!0,q.wake())},fn=()=>{It=!1,q.wake()},ft=ne=>{!d||ne.pointerType!=="mouse"||pt()||(he=!0,$e())},Xn=()=>{It=!1,he=!1,$e()},rt=(b?T.closest(b):null)??T;rt!==T&&(ye.pressArea=rt),rt.addEventListener("pointerdown",co),rt.addEventListener("pointerup",fn),rt.addEventListener("pointercancel",fn),rt.addEventListener("pointerenter",ft),rt.addEventListener("pointerleave",Xn);let Vn=new IntersectionObserver(([ne])=>{ye.visible=ne.isIntersecting,$e()});Vn.observe(T);let fo=new ResizeObserver($e);fo.observe(T),T.addEventListener("glass-measure",$e);let qn=new MutationObserver($e);qn.observe(T,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Yn=ne=>{let at=ne.target instanceof Element?ne.target:null;if(!at)T.closest("[data-glass-preso]")||(C.scrolled=!0);else if(at.contains(T))C.stale=!0;else{let Oe=at.getBoundingClientRect(),Ee=W.getBoundingClientRect();if(!(Oe.right>Ee.left&&Oe.left<Ee.right&&Oe.bottom>Ee.top&&Oe.top<Ee.bottom))return}ye.repaint=!0,q.wake()};return Z&&addEventListener("scroll",Yn,{passive:!0,capture:!0}),q.add(ye),()=>{q.remove(ye),clearTimeout(C.timer),ge.clearRect(0,0,W.width,W.height),Vn.disconnect(),fo.disconnect(),T.removeEventListener("glass-measure",$e),qn.disconnect(),removeEventListener("scroll",Yn,{capture:!0}),rt.removeEventListener("pointerdown",co),rt.removeEventListener("pointerup",fn),rt.removeEventListener("pointercancel",fn),rt.removeEventListener("pointerenter",ft),rt.removeEventListener("pointerleave",Xn),delete T.dataset.glassReady,delete T.dataset.glassTone,T.style.removeProperty("--glass-bend");for(let ne of be)for(let at of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])ne.el.style.removeProperty(at);W.style.scale="",D.current=null,de.current=null,le.current=null,dn()}},[t,a,l,A,S,v,c,b,_,d,h]),zn(Tt,{children:[zn(rs,{}),zn("canvas",{ref:F,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}wt.on=!1;re.__e=t=>console.error("[vidro]",t);var nn=new Map,ua=new WeakMap,la=new WeakMap;function as(t){let e=[],o={nodeType:1,parentNode:t,ownerDocument:document,namespaceURI:t.namespaceURI,get firstChild(){return e[0]??null},get childNodes(){return e},insertBefore(s,a){let l=a?e.indexOf(a):-1;if(l>=0)e.splice(l,0,s),t.insertBefore(s,a);else{let u=e[e.length-1];t.insertBefore(s,u?u.nextSibling:t.firstChild),e.push(s)}return s},appendChild(s){return o.insertBefore(s,null)},removeChild(s){let a=e.indexOf(s);return a>=0&&e.splice(a,1),s.remove(),s},contains:s=>e.includes(s)};return o}function er(t,e={}){if(nn.has(t))return;t.setAttribute("data-glass-host","");let o=as(t);vo(xo(ia,e),o);for(let s of[...t.children])s.tagName==="STYLE"&&s.getAttribute("href")==="liquid-glass"&&s.remove();nn.set(t,o),ua.set(t,e)}function tr(t){let e=nn.get(t);e&&(vo(null,e),nn.delete(t))}function Co(){let t=performance.now();for(let e of[...nn.keys()]){if(!e.isConnected||"glassReady"in e.dataset||t-(la.get(e)??-1e9)<1500)continue;let o=e.getBoundingClientRect();if(o.width<2||o.height<2||o.bottom<0||o.top>innerHeight||o.right<0||o.left>innerWidth)continue;let s=ua.get(e)??{};s.material!=="tinted"&&(la.set(e,t),tr(e),er(e,s))}}function ss(){for(let t of[...nn.keys()])t.isConnected||tr(t)}function is(t,e){if(!document.getElementById("lg-css")){let u=document.createElement("style");u.id="lg-css",u.textContent=Qo,document.head.append(u)}let o=()=>{ss();for(let u of nn.keys())u.dispatchEvent(new Event("glass-measure"));for(let u of document.querySelectorAll(t)){if(nn.has(u)||u.closest("[data-glass-skip]"))continue;let c=e(u);c&&er(u,c)}setTimeout(Co,700)},s=!1,a=u=>u.nodeName==="CANVAS"||u.nodeName==="STYLE";new MutationObserver(u=>{u.every(c=>[...c.addedNodes,...c.removedNodes].every(a))||s||(s=!0,requestAnimationFrame(()=>{s=!1,o()}))}).observe(document.body,{childList:!0,subtree:!0}),o();for(let u of[1200,3e3,6e3])setTimeout(Co,u);let l=0;addEventListener("scroll",()=>{clearTimeout(l),l=window.setTimeout(Co,250)},{passive:!0,capture:!0})}window.LiquidGlass={iniciar:is,ligar:er,desligar:tr,reavivar:Co};})();
