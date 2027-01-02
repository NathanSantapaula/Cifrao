'use strict';
// Ilha Dinâmica: o aviso começa no lugar exato da câmera, nunca passa do cartão e termina inteiro (src/app/ilha.js)
const fs = require('fs'), path = require('path'), vm = require('vm'); let ruim = 0;
const ok = (v, n) => { if (!v) ruim++; console.log(`${v ? '✓' : '✗'} ${n}`); };
const c = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/app/ilha.js'), 'utf8') + '\nthis.q = ilhaQuadros;', c);
const C = { L: 373, A: 151, l: 125, a: 36.667, r: 42 }, le = (x) => x.clipPath.match(/-?[\d.]+(?=px)/g).map(Number); // [lado, pé, lado, raio]
for (const [nome, abre] of [['abre', true], ['fecha', false]]) {
  const q = c.q(C, abre).map(le), cam = abre ? q[0] : q.at(-1), cheio = abre ? q.at(-1) : q[0];
  ok(Math.abs(cam[0] - 124) < .01 && Math.abs(C.A - cam[1] - C.a) < .01 && Math.abs(cam[3] - C.a / 2) < .01, `${nome}: uma ponta é a câmera, no lugar certo`);
  ok(cheio[0] === 0 && cheio[1] === 0 && cheio[3] === 42, `${nome}: a outra é o cartão inteiro`);
  ok(q.every(([x, y, , r]) => x >= 0 && x <= 124.01 && y >= 0 && y <= C.A - C.a + .01 && r > 0), `${nome}: nunca menor que a câmera nem maior que o cartão`);
}
// cada tipo de ilha (tabela `cameras`, SceneDelegate.swift), também com o zoom da tela ligado: o cartão nasce dela e as abas do cadeado cabem dos dois lados
const swift = fs.readFileSync(path.join(__dirname, '../ios/App/App/SceneDelegate.swift'), 'utf8'), T = [...swift.matchAll(/\("([\d, ]+)", (\d+), ([\d.]+), ([\d.]+), ([\d.]+), "Ilha\w*"\)/g)].map(([, m, W, y, l, a]) => ({ m, W: +W, y: +y, l: +l, a: +a }));
const lado = +/ILHA_LADO = (\d+)/.exec(fs.readFileSync(path.join(__dirname, '../src/app/ilha.js'), 'utf8'))[1]; ok(T.length >= 7, 'a tabela tem todos os tipos de ilha');
for (const t of T) for (const k of [1, 375 / t.W]) { const W = t.W * k, l = t.l * k, a = t.a * k, L = Math.min(420, W - 20), q = le(c.q({ L, A: 150, l, a, r: 42 }, true)[0]); ok(Math.abs(q[0] - (L - l) / 2) < .01 && Math.abs(150 - q[1] - a) < .01 && (W - l) / 2 - lado > 62 * k, `${t.m}${k === 1 ? '' : ' com zoom'}: nasce da câmera, e as abas não chegam ao meio do relógio`); }
// a fila do alto (chega.js), com relógio simulado: uma cena por vez, com respiro, por ordem de peso, sem repetir assunto e no máximo três sozinhas por minuto
const fonte = fs.readFileSync(path.join(__dirname, '../src/app/chega.js'), 'utf8').replace(/\r/g, ''), trecho = fonte.slice(fonte.indexOf('const FILA = []'), fonte.indexOf('function chegaMostra'));
function fila() {
  let agora = 1e6, n = 0, T = []; const na = [], f = { log: [], junto: 0 }, D = { hidden: false, querySelector: (q) => (q.startsWith('.chega') ? na[0] || null : null), querySelectorAll: () => na.slice() };
  const x = { document: D, window: {}, S: { screen: 'app' }, performance: { now: () => agora }, Date: { now: () => agora }, chegaCalmo: () => false, setTimeout: (g, ms) => { T.push({ id: ++n, em: agora + ms, g }); return n; }, clearTimeout: (id) => { T = T.filter((y) => y.id !== id); } };
  x.chegaMostra = (a, fim) => { const el = { remove: () => { const i = na.indexOf(el); if (i >= 0) na.splice(i, 1); } }; na.push(el); if (na.length > 1) f.junto++; f.log.push([a.id, agora - 1e6]); x.setTimeout(() => { if (na.includes(el)) { el.remove(); fim(); } }, a.dur || 5000); };
  vm.createContext(x); vm.runInContext(trecho + '\nthis.avisa = chegaAviso;', x); f.avisa = (a) => x.avisa(a); f.S = x.S;
  f.anda = (ms) => { const ate = agora + ms; for (;;) { T.sort((a, b) => a.em - b.em); if (!T.length || T[0].em > ate) break; const y = T.shift(); agora = y.em; y.g(); } agora = ate; }; return f;
}
{ const f = fila(); f.avisa({ id: 'a' }); f.avisa({ id: 'curioso', peso: 0 }); f.avisa({ id: 'dinheiro', peso: 2 }); f.avisa({ id: 'dinheiro', peso: 2 }); f.anda(30000);
  ok(!f.junto && f.log.map((l) => l[0]).join() === 'a,dinheiro,curioso' && f.log[1][1] - f.log[0][1] >= 6000, 'fila: uma por vez, o mais importante antes, sem repetir e com respiro'); }
{ const f = fila(); for (let i = 0; i < 5; i++) f.avisa({ id: 'n' + i, dur: 2000 }); f.anda(50000); const antes = f.log.length; f.anda(70000); ok(antes === 3 && f.log.length === 5 && !f.junto, 'fila: no máximo três sozinhas por minuto, e o resto espera'); }
{ const f = fila(); f.avisa({ id: 'a' }); f.anda(1000); f.avisa({ id: 'toque', ja: true }); ok(f.log[1][0] === 'toque' && !f.junto, 'fila: a resposta ao toque aparece na hora'); f.anda(20000); ok(f.log.map((l) => l[0]).join() === 'a,toque,a' && !f.junto, 'fila: o que foi interrompido no começo volta depois'); }
{ const f = fila(); f.S.basPilha = [1]; f.avisa({ id: 'a' }); f.anda(60000); const x = f.log.length; f.S.basPilha = []; f.anda(1000); ok(!x && f.log.length === 1, 'fila: espera a pessoa fechar a tela aberta'); f.S.basPilha = [1]; f.avisa({ id: 'b' }); f.anda(200000); f.S.basPilha = []; f.anda(5000); ok(f.log.length === 1, 'fila: o que esperou mais de três minutos perdeu a hora'); }
process.exit(ruim ? 1 : 0);
