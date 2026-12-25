/* Cenas dos avisos: todo aviso tem os três modelos e o texto curto, e nenhum desenho sai quebrado mesmo sem os números. */
const fs = require('fs'); const vm = require('vm'); const ler = (f) => fs.readFileSync(`${__dirname}/../src/${f}`, 'utf8');
const ctx = vm.createContext({ console, setTimeout: () => 0, clearTimeout() {}, VOZ: {}, S: { profile: {} }, icn: () => '<svg></svg>', esc: String, brl: String, brl0: String, pct: String });
['comum/avisos.js', 'comum/aviso-cenas.js', 'comum/aviso-cenas-2.js', 'comum/aviso-cenas-3.js', 'mascote/gestos.js'].forEach((f) => vm.runInContext(f.endsWith('gestos.js') ? `window = {};${ler(f)}` : ler(f), ctx));
const r = vm.runInContext(`(() => { const ruim = []; let n = 0; const C = avCartao.CENAS;
  Object.keys(NOTIF_TIT).forEach((k) => { ['', '_2', '_3'].forEach((s) => { if (!C[k + s]) ruim.push('sem cena ' + k + s); }); if (!NOTIF_CURTO[k] && !NOTIF_VOZ.direto[k]) ruim.push('sem texto ' + k); });
  const cheio = { area: 'Casa', valor: 320, limite: 900, pct: .92, dias: 6, media: 6, meta: 500, falta: 9, sobra: 9, antes: 9, porAno: 9, parado: 7, qtd: 3, soma: 120, dia: 2, f: .4 };
  Object.keys(C).forEach((k) => [{}, cheio].forEach((vars) => { n++; const h = avCartao({ cena: k, vars, titulo: 'T', texto: 'x' }); if (/NaN|undefined|Infinity/.test(h)) ruim.push('quebrado ' + k + ' ' + (h.match(/.{30}(NaN|undefined|Infinity)/) || [''])[0]); }));
  const g = new Set(Object.values(C).flatMap((c) => c.gestos)); return { ruim, n, cenas: Object.keys(C).length, gestos: [...g].filter((x) => x.includes(':') && !window.CIF_GESTOS[x]) }; })()`, ctx);
// confirmação óbvia some; o que a pessoa precisa saber fica
const OBV = eval(ler('nucleo/core.js').match(/const TOAST_OBVIO = (\/.*\/i);/)[1]);
['Metas salvas.', 'Limite salvo.', 'Gasto anotado.', 'Sonho principal trocado.', 'Excluído.', 'Cartão Nubank excluído.', 'Tema: claro.', 'Gasto de todo mês anotado.'].forEach((m) => { if (!OBV.test(m)) r.ruim.push('devia sumir: ' + m); });
['Senha atualizada.', 'Sua conta e seus dados foram excluídos.', 'Essa nota já foi anotada.', 'Esse gasto já estava no app.', 'Não foi possível salvar o ano 2026. Tente de novo.', 'Valor inválido.', 'Copiado.', 'Imagem salva. É só enviar de onde quiser.', 'Recomendação salva. O cliente já pode ver.', 'Falha ao salvar. Tentando de novo…', 'Período atualizado.', 'Verificação em duas etapas ligada.'].forEach((m) => { if (OBV.test(m)) r.ruim.push('não podia sumir: ' + m); });
r.ruim.concat(r.gestos.map((g) => 'gesto que não existe ' + g)).forEach((x) => console.log('✗', x));
console.log(`${r.cenas} cenas, ${r.n} desenhos conferidos`); process.exit(r.ruim.length || r.gestos.length ? 1 : 0);
