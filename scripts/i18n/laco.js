// laco.js <cod>: textos cuja tradução seria traduzida de novo (laço)
const cod=process.argv[2],N=require('./nucleo.js')(cod);const T=JSON.parse(require('fs').readFileSync('E:/Cifrao/.claude/worktrees/traducoes-680b76/assets/i18n/'+cod+'.json','utf8'));let n=0,c=0;const t0=Date.now();
for(const x of T){ if(Date.now()-t0>45000){console.log('parou em',c);break;} c++; let a=x.replace(/\{(\d+)\}/g,(_,i)=>['12','34','56','78','90'][i]||'7'),b=N.trd(a),k=1; if(b===a)continue; const L=[a,b]; while(k++<6){const d=N.trd(b); if(d===b)break; b=d;L.push(b);} if(L.length>2){n++; if(n<15)console.log(L.length,L.slice(0,4).map(z=>z.slice(0,70)).join(' >> '));}}
console.log('laços',n);
