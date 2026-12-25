// carrega o tradutor de verdade (i18n.js) no Node
const fs=require('fs'),vm=require('vm'); const D='E:/Cifrao/.claude/worktrees/traducoes-680b76';
module.exports=(cod)=>{ const J={}; for(const l of ['pt',cod]) J[l]=JSON.parse(fs.readFileSync(`${D}/assets/i18n/${l}.json`,'utf8'));
  let src=fs.readFileSync(D+'/src/nucleo/i18n.js','utf8').replace('window.trd = (t) => traduz','window.__b = (s) => busca(s, 0); window.__re = re; window.trd = (t) => traduz');
  const c={console,Intl,Promise,Map,JSON,Date,RegExp,setTimeout,location:{},localStorage:{getItem:(k)=>k==='fp:idioma'?cod:k.startsWith('fp:i18n')?JSON.stringify([J.pt,J[cod]]):null,setItem(){}},document:{documentElement:{},body:null,addEventListener(){}},fetch:()=>new Promise(()=>{})}; c.window=c; c.navigator={}; vm.createContext(c); vm.runInContext(src,c);
  const set=new Set(J.pt); return { J, set, busca:c.__b, trd:c.trd, chave:(s)=>{let i=0;return s.replace(/\s+/g,' ').trim().replace(c.__re,()=>`{${i++}}`);} , tem(s){ s=s.replace(/\s+/g,' ').trim(); return c.__b(s)!=null||set.has(this.chave(s)); } }; };
