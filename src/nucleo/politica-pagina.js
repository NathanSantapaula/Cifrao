/* privacidade.html: desenha os termos e o aviso (politica.js) com os dados de config.js. Fica em arquivo próprio porque a página não permite script embutido (CSP).
   #termos e #privacidade escolhem o documento; #pol-<documento>-<seção> abre direto na seção. */
'use strict';
(function () {
  const alvo = document.getElementById('politica'); const qual = () => (/termos/.test(location.hash) ? 'termos' : 'privacidade');
  alvo.innerHTML = politicaHtml(window.FP_CONFIG || {}, qual());
  const vai = () => { politicaMostra(alvo.firstElementChild, qual()); const s = document.getElementById(location.hash.slice(1)); if (s && s.tagName === 'DETAILS') { s.open = true; s.scrollIntoView({ block: 'start' }); } };
  vai(); addEventListener('hashchange', vai);
  addEventListener('beforeprint', () => alvo.querySelectorAll('details').forEach((d) => { d.open = true; }));
})();
