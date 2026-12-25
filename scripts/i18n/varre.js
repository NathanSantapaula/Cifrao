const nav=require('./nav.js'),fs=require('fs'); const [,,cod,plano='investidor',dm='7']=process.argv;
(async()=>{ const {b,p,err,W,misses}=await nav(cod,{plano,dm}); const T0=Date.now();
 const L=await p.evaluate(()=>Object.keys(BAS_TELAS));
 for(const a of ['inicio','gastos','investir','perfil']){ await p.evaluate((a)=>{__t=a;S.basPilha=[];S.basAba=a;render();},a); await W(350); }
 for(const t of L){ if(Date.now()-T0>50000){console.log('parou em',t);break;} await p.evaluate((t)=>{__t=t;S.basPilha=[];try{basAbrir(t);}catch(e){window.__e=(window.__e||[]).concat(t+': '+e.message);}},t); await W(110); }
 const m=await misses(); fs.writeFileSync(`m-${cod}-${plano}-${dm}.json`,JSON.stringify(m)); console.log(L.length,'telas',m.length,'faltas',Math.round((Date.now()-T0)/1000)+'s',err.slice(0,3),await p.evaluate(()=>window.__e)); await b.close(); })().catch((e)=>{console.log('ERRO',e.message.slice(0,400));process.exit(1);});
