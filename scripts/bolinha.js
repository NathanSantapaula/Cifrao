/* A sombra e o molde vazio do Cifrão na bolinha da barra (assets/img/bola-sombra.png e bola-molde.png), com transparência: servem em qualquer cor.
   São imagens porque o Safari não desfoca partes de um SVG: a sombra saía dura e em degraus. Uso: node scripts/bolinha.js <pasta do playwright-core> */
const { chromium } = require(process.argv[2]), fs = require('fs'), D = fs.readFileSync('src/assistente/assistente.js', 'utf8').match(/IA_PENSA_D = '([^']+)'/)[1], L = 264;
const P = (cls) => `<path class="${cls}" d="${D}"/>`;
const pecas = { sombra: P('s'), molde: `<defs><clipPath id="c">${P('')}</clipPath><mask id="f"><rect width="1000" height="1000" fill="#fff"/>${P('')}</mask></defs><g mask="url(#f)">${P('l')}</g><g style="clip-path:url(#c)">${P('f')}${P('d a')}${P('d b')}</g>` };
(async () => { const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }); const p = await b.newPage({ viewport: { width: L, height: L } });
  for (const [n, x] of Object.entries(pecas)) {
    await p.setContent(`<style>body{margin:0;background:none}svg{display:block}.s{fill:rgba(0,16,100,.34);transform:translate(-6px,26px);filter:blur(24px)}.l{fill:rgba(255,255,255,.4);transform:translate(5px,10px)}.f{fill:rgba(0,22,120,.36)}.d{fill:none;stroke:rgba(0,10,70,.3);filter:blur(30px);transform:translate(8px,20px)}.a{stroke-width:90}.b{stroke-width:36}</style><svg viewBox="0 0 1000 1000" width="${L}" height="${L}">${x}</svg>`);
    await p.screenshot({ path: `assets/img/bola-${n}.png`, omitBackground: true }); }
  await b.close(); })();
