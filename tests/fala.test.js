// A ponte da voz e das permissões do app das lojas (src/app/microfone.js), com um plugin nativo de mentira.
const fs = require('fs'), path = require('path'), vm = require('vm');
let falhas = 0; const ok = (nome, c) => { console.log(`${c ? '✓' : '✗'} ${nome}`); if (!c) falhas++; };
const tique = () => new Promise((r) => setTimeout(r, 0));

function monta(P, extra) {
  const c = vm.createContext(Object.assign({ console, setTimeout, clearTimeout, navigator: { userAgent: 'Android' }, localStorage: { m: {}, getItem(k) { return this.m[k] || null; }, setItem(k, v) { this.m[k] = v; }, removeItem(k) { delete this.m[k]; } },
    document: { addEventListener() {}, hidden: false }, nativoPl: () => P, basCelular: () => true, S: {}, modoBasico: () => true, render() {} }, extra)); c.window = c;
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/app/microfone.js'), 'utf8') + '\nthis.X = { FalaNativa, falaSR, micAntes, micErro, micSabe, avisosPede, avisosNega, permFolha: (f) => { permFolha = f; } };', c); return c.X;
}
function plugin(o) {
  const p = { chamadas: [], cb: null, addListener(n, f) { p.escutas = (p.escutas || 0) + 1; p.cb = f; }, ouvir: async (a) => { p.chamadas.push(['ouvir', a]); if (o && o.recusa) throw Object.assign(new Error('x'), { code: o.recusa }); },
    pararOuvir: async (a) => { p.chamadas.push(['parar', a]); }, permissao: async (a) => { p.chamadas.push(['permissao', a]); return o.perm; }, ajustes: async () => {} }; return p;
}
const liga = (SR) => { const r = new SR(), h = []; r.onstart = () => h.push('inicio'); r.onsoundstart = () => h.push('som'); r.onresult = (e) => h.push([...e.results].map((x) => x[0].transcript + (x.isFinal ? '!' : '')).join('')); r.onerror = (e) => h.push('erro:' + e.error); r.onend = () => h.push('fim'); return [r, h]; };

(async () => {
  { const P = plugin({}), X = monta(P); ok('no app da loja a voz é a nativa', X.falaSR() === X.FalaNativa);
    const [r, h] = liga(X.FalaNativa); r.lang = 'en-US'; r.start(); const pedido = P.chamadas.find((x) => x[0] === 'ouvir')[1], id = pedido.id; ok('manda o idioma', pedido.lang === 'en-US');
    for (const e of [{ tipo: 'inicio' }, { tipo: 'som' }, { tipo: 'texto', texto: 'gastei' }, { tipo: 'texto', texto: 'gastei 50', final: true }, { tipo: 'fim' }]) P.cb({ id, ...e });
    ok('início, parcial, final e fim, nessa ordem', h.join('|') === 'inicio|som|gastei|gastei 50!|fim');
    P.cb({ id, tipo: 'texto', texto: 'tarde' }); ok('depois do fim não chega mais nada', h.length === 5);
    const [r2, h2] = liga(X.FalaNativa); r2.start(); P.cb({ id, tipo: 'texto', texto: 'da outra' }); ok('aviso de uma fala antiga não entra na nova', !h2.length && P.escutas === 1);
    r2.stop(); ok('parar espera o texto final', !h2.length && P.chamadas.at(-1)[1].cancela === false);
    r2.abort(); ok('abortar encerra na hora', h2.join('|') === 'erro:aborted|fim' && P.chamadas.at(-1)[1].cancela === true); }
  { const X = monta(plugin({ recusa: 'service-not-allowed' })), [r, h] = liga(X.FalaNativa); r.start(); await tique(); ok('recusa chega como erro do navegador', h.join('|') === 'erro:service-not-allowed|fim'); }
  for (const [perm, quer] of [[{ estado: 'granted' }, 'ouve'], [{ estado: 'prompt' }, 'Fala que eu escuto'], [{ estado: 'denied' }, 'Permissões'], [{ estado: 'denied', falta: 'fala' }, 'Reconhecimento de Fala nos Ajustes do Cifrão']]) {
    let viu = ''; const X = monta(plugin({ perm }), perm.falta ? { navigator: { userAgent: 'iPhone' } } : {}); X.permFolha((o) => { viu = o.t + ' ' + o.p; }); X.micAntes(() => { viu = 'ouve'; }); await tique();
    ok(`microfone ${perm.estado}${perm.falta ? ' (fala)' : ''}: ${quer}`, viu.includes(quer) && !/navegador|site/.test(viu)); }
  { const X = monta(plugin({ perm: { estado: 'denied' } })); ok('avisos recusados no celular não ligam', await X.avisosPede() === false && X.avisosNega()); }
  { const X = monta(plugin({ perm: { estado: 'granted' } })); ok('avisos permitidos ligam', await X.avisosPede() === true && !X.avisosNega()); }
  { class W {} const X = monta(null, { webkitSpeechRecognition: W }); ok('no site segue a voz do navegador', X.falaSR() === W); }
  if (falhas) { console.log(`${falhas} falha(s)`); process.exit(1); }
})();
