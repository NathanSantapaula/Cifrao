/* A política tem de bater com o app: todo endereço de fora que o app usa precisa aparecer em "Empresas que ajudam o app" */
'use strict';
const fs = require('fs'); const path = require('path'); const R = path.join(__dirname, '..'); const le = (f) => fs.readFileSync(path.join(R, f), 'utf8');
global.icn = undefined; const { politicaHtml, politicaDocs, POLITICA_VERSAO, POL_QUEM } = require('../src/nucleo/politica.js');
let ruim = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) ruim++; };
const cfg = { marca: 'Cifrão', consultor: 'Fulano de Tal', email: 'a@b.co', testeDias: 7, legal: { nome: '<b>Fulano</b>', cpf: '000' } };
const h = politicaHtml(cfg, 'termos'); const quem = POL_QUEM.map((x) => x.join(' ')).join(' ').toLowerCase();
ok(/^\d{4}-\d{2}-\d{2}$/.test(POLITICA_VERSAO) && !/undefined|\[object|NaN/.test(h), 'texto completo, sem buraco');
ok(!h.includes('<b>Fulano</b>') && h.includes('&lt;b&gt;Fulano'), 'dados do config entram escapados');
ok(!politicaHtml(Object.assign({}, cfg, { legal: {} })).includes('<dt>CPF'), 'campo legal vazio não aparece');
const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); ok(new Set(ids).size === ids.length, 'cada seção tem o seu endereço');
const icones = le('src/comum/icones.js'); const D = politicaDocs(cfg); const usados = [D.termos, D.privacidade].flatMap((d) => d.pontos.map((x) => x[0]).concat(d.secoes.map((x) => x[1])));
ok(usados.every((n) => new RegExp(`^\\s*${n}: `, 'm').test(icones)), 'todos os ícones existem');
// domínios liberados na página (CSP) e quem é cada um; domínio novo sem dono aqui derruba o teste
const DONO = { 'jsdelivr.net': 'jsdelivr', 'cloudflare.com': 'cdnjs', 'pluggy.ai': 'pluggy', 'googleapis.com': 'google fonts', 'gstatic.com': 'google fonts', 'brapi.dev': 'brapi', 'supabase.co': 'supabase', 'huggingface.co': 'hugging face', 'hf.co': 'hugging face' };
const csp = le('index.html').match(/Content-Security-Policy" content="([^"]+)"/)[1]; const hosts = [...new Set([...csp.matchAll(/(?:https|wss):\/\/([\w.*-]+)/g)].map((m) => m[1].split('.').slice(-2).join('.')))];
const sem = hosts.filter((x) => !DONO[x] || !quem.includes(DONO[x])); ok(hosts.length > 5 && !sem.length, 'todo endereço liberado na página está na política' + (sem.length ? ': falta ' + sem.join(', ') : ''));
ok(/generativelanguage\.googleapis\.com/.test(le('supabase/functions/assistente/index.ts')) && quem.includes('gemini'), 'a IA que a função usa é a que a política diz');
ok(/iaTemNuvem\(\) && iaPermLigada\(\)/.test(le('src/assistente/assistente.js')), 'a IA de fora só recebe com a permissão');
// código engolido por // na mesma linha (já quebrou sete telas): o que vem depois do comentário não pode ser instrução que o Node entende
const vm = require('vm'); const fsC = require('fs'); const engolido = [];
const varre = (d) => fsC.readdirSync(d, { withFileTypes: true }).forEach((f) => { const p = d + '/' + f.name; if (f.isDirectory()) return varre(p); if (!/\.js$/.test(p) || /liquid-glass\.js|onda-lib/.test(p)) return;
  fsC.readFileSync(p, 'utf8').split(/\r?\n/).forEach((l, n) => { const m = l.match(/\S.*?[;{}] \/\/ (.*;)\s*$/); if (!m) return;
    const ps = m[1].split(/(?<=\s)(?=(?:const|let|if|return|for|await) |[\w$.]+\()/); for (let i = 0; i < ps.length; i++) { const c = ps.slice(i).join(''); if (c.length < 12 || !/[=(]/.test(c)) continue; try { new vm.Script(`(async()=>{${c}\n})`); engolido.push(p + ':' + (n + 1)); break; } catch (e) { /* é texto mesmo */ } } }); });
varre(require('path').join(__dirname, '../src')); ok(!engolido.length, 'nenhum código depois de // na mesma linha' + (engolido.length ? ': ' + engolido.join(', ') : ''));
// traduções: mesma quantidade de textos em todos os idiomas ligados e nenhuma letra trocada por "?" (já aconteceu com os acentos)
const LG = le('src/nucleo/i18n.js').match(/\.filter\(\(x\) => \[([^\]]+)\]/)[1].match(/[a-z]{2}/g); const I18 = LG.map((l) => JSON.parse(le(`assets/i18n/${l}.json`))); // o francês escreve " ?" com espaço
const quebrado = I18.flatMap((T, k) => T.filter((x) => (LG[k] === 'fr' ? /\p{L}\?\p{L}|(^| )\?\p{L}/u : /\p{L}\?\p{L}|(^| )\?\p{L}| \? /u).test(x)));
ok(I18.every((x) => x.length === I18[0].length) && !quebrado.length, 'traduções alinhadas e com os acentos inteiros' + (quebrado.length ? ': ' + quebrado.slice(0, 3).join(' | ') : ''));
if (ruim) process.exit(1);
