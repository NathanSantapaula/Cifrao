// tela.js <cod> <plano> <largura> <saida.png> tela1 tela2 ... : print de telas do App lado a lado
const nav=require('./nav.js');const [,,cod,plano,w,...L]=process.argv;(async()=>{const {b,p,W}=await nav(cod,{plano,w:+w});for(const t of L){await p.evaluate((t)=>{S.basPilha=[];basAbrir(t);},t);await W(700);await p.screenshot({path:`t-${cod}-${t}.png`});}await b.close();})();
