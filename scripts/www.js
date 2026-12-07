// Copia o site para www/, a pasta que o Capacitor embute no app das lojas (sem build: só cópia).
const fs = require('fs'); const path = require('path');
const raiz = path.join(__dirname, '..'); const dest = path.join(raiz, 'www');
fs.rmSync(dest, { recursive: true, force: true });
for (const f of ['index.html', 'manifest.json', 'privacidade.html', 'src', 'assets']) fs.cpSync(path.join(raiz, f), path.join(dest, f), { recursive: true });
console.log('www/ pronta');
