const fs=require('fs'); const A=require('./arestas.json'); const NE=require('./nucleo.js')('en'),NS=require('./nucleo.js')('es'); const pos=new Map(NE.J.pt.map((p,i)=>[p,i])); let out=[];
for(const [pt,{ch,nl,L,R}] of A){ const i=pos.get(ch); if(i==null)continue; if(/\p{L}\u0001|\u0001\p{L}/u.test(L.slice(-1)+ch[0])&&L.endsWith('\u0001'))continue; const w=ch.replace(/\{\d+\}/g,'').trim(); if(!/\s/.test(w)&&w.length<5)continue;
 const arr=(t)=>{ let n=0; const l=L.replace(/\u0001/g,()=>`{${n++}}`); const core=t.replace(/\{(\d+)\}/g,(_,d)=>`{${+d+nl}}`); n=nl+(ch.match(/\{\d+\}/g)||[]).length; return l+core+R.replace(/\u0001/g,()=>`{${n++}}`); };
 out.push([pt,arr(NE.J.en[i]),arr(NS.J.es[i])].join('\t')); }
fs.writeFileSync('arestas.tsv',out.join('\n')+'\n'); console.log(out.length);

// as mesmas arestas nas outras línguas (monta.py lê cdx/ar-<cod>.tsv)
for(const c of ['fr','de','it']){ const f='E:/Cifrao/.claude/worktrees/traducoes-680b76/assets/i18n/'+c+'.json'; if(!fs.existsSync(f))continue; const T=JSON.parse(fs.readFileSync(f,'utf8')); const o=[];
 for(const [pt,{ch,nl,L,R}] of A){ const i=pos.get(ch); if(i==null||!T[i])continue; let n=0; const l=L.replace(/\u0001/g,()=>`{${n++}}`); const core=T[i].replace(/\{(\d+)\}/g,(_,d)=>`{${+d+nl}}`); n=nl+(ch.match(/\{\d+\}/g)||[]).length; o.push(pt+'\t'+l+core+R.replace(/\u0001/g,()=>`{${n++}}`)); }
 fs.appendFileSync('cdx/ar-'+c+'.tsv',o.join('\n')+'\n'); }
