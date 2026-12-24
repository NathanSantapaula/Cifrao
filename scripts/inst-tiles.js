/* Desenha os ícones das instituições prontos (assets/img/inst/pronto/<id>.png): o globo da oferta é um canvas e o Safari perde a máscara CSS em peças que giram.
   Uso: com o site local aberto, node scripts/inst-tiles.js <pasta do playwright-core> [endereço] */
const { chromium } = require(process.argv[2]); const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await (await b.newContext({ deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage(); await p.goto(process.argv[3] || 'http://localhost:5173/'); await p.waitForFunction(() => typeof INSTITUICOES !== 'undefined' && document.readyState === 'complete');
  const ids = await p.evaluate(() => { const l = INSTITUICOES.map((i) => i[0]); document.documentElement.innerHTML = document.documentElement.innerHTML.replace(/<body[\s\S]*/, '') + '<body></body>'; document.documentElement.style.cssText = document.body.style.cssText = 'background:none!important;margin:0'; document.body.innerHTML = l.map((id) => `<div id="t-${id}" style="display:inline-block;padding:2px">${instIcone(id)}</div>`).join(''); document.head.insertAdjacentHTML('beforeend', '<style>html::before,html::after,body::before,body::after{display:none!important}html,body{background:none!important}</style>'); document.querySelectorAll('.inst-ic').forEach((x) => { x.style.cssText += ';--t:var(--ib)!important;--g:var(--if)!important;width:64px;height:64px;border-radius:19px;background:var(--ib)!important;box-shadow:none!important;border:0'; }); return l; });
  await p.waitForTimeout(1200); const dir = path.join(__dirname, '../assets/img/inst/pronto'); fs.mkdirSync(dir, { recursive: true });
  for (const id of ids) await p.locator(`#t-${id} .inst-ic`).screenshot({ path: path.join(dir, id + '.png'), omitBackground: true });
  console.log(ids.length, 'ícones'); await b.close();
})();
