/* Os quatro níveis de som (src/app/ajuste-sons.js): cada tipo de sons.js tem o seu nível e o seu arquivo, e cada nível soma o de antes. */
const fs = require('fs'), path = require('path'); const R = path.join(__dirname, '..');
const { SNS_NIVEIS, snsMin, snsNivel, snsToca } = require('../src/app/ajuste-sons.js'); const s = fs.readFileSync(path.join(R, 'src/app/sons.js'), 'utf8');
let bad = 0; const ok = (v, t) => { if (!v) bad++; console.log(`${v ? '✓' : '✗'} ${t}`); };
ok(SNS_NIVEIS.length === 4 && SNS_NIVEIS.every((x) => x[0] && x[1]), 'quatro níveis com nome e frase');
ok(snsNivel(null) === 2 && snsNivel({}) === 2 && snsNivel({ sons: true }) === 2, 'quem nunca escolheu fica como sempre foi');
ok(snsNivel({ sons: false }) === 0 && snsNivel({ sons: false, somNivel: 3 }) === 0 && snsNivel({ sons: true, somNivel: 3 }) === 3 && snsNivel({ somNivel: 9 }) === 2, 'desligado vence o nível guardado, e valor estranho volta ao padrão');
const MI = Function(`return ${s.match(/const MI = (\{[\s\S]*?\});/)[1].replace(/\\r/g, '')}`)(), DO_APP = JSON.parse(s.match(/const DO_APP = (\[.*?\]);/)[1].replace(/'/g, '"'));
ok(['ok', 'pago', 'gasto', 'invest', 'conquista', 'aviso', 'serio', 'recado', 'erro', 'ia-fala'].every((t) => snsMin(t) === 1), 'Essencial: salvar, investir, conquistar, avisos e o assistente');
ok(['vidrinho', 'dente', 'carta', 'liga', 'cor', 'cifrao', 'plim', 'ab-marca'].every((t) => snsMin(t) === 2), 'Movimentos: gráficos, cartões, chaves, tema e o Cifrão');
ok(['aba', 'volta', 'num', 'toque'].every((t) => snsMin(t) === 3), 'Completo: abas, voltar e números');
const T = [...DO_APP, ...Object.keys(MI)]; ok(T.every((t) => !snsToca(t, 0) && snsToca(t, 3) && [1, 2].every((n) => !snsToca(t, n) || snsToca(t, n + 1))), 'no Desligado nada toca, no Completo toca tudo, e subir nunca cala um som');
const falta = [...DO_APP, ...Object.entries(MI).flatMap(([t, [n]]) => { const b = `mi-${t === 'moeda-gira' ? 'moeda' : t}`; return n > 1 ? Array.from({ length: n }, (_, i) => `${b}_${i + 1}`) : [b]; })].filter((f) => !fs.existsSync(path.join(R, `assets/sons/${f}.mp3`)));
ok(!falta.length, `todo som tem arquivo ${falta.join(', ')}`);
process.exit(bad ? 1 : 0);
