/* Aviso de cookies e armazenamento. Recusar tem o mesmo peso que aceitar (ANPD).
   Hoje o app não usa cookies opcionais: o armazenamento é só o essencial (sessão e preferências).
   Cookie opcional futuro: só carregar se cookiesPermitido('opcional') for true. */
(() => {
  const CHAVE = 'fp:cookies';
  const lido = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  const grava = (v) => { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento: o aviso volta na próxima visita */ } };
  window.cookiesPermitido = (cat) => cat === 'essencial' || lido() === 'todos';
  const mostra = () => {
    const app = (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    const cel = window.matchMedia && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600; // celular: mesma regra do App (basCelular)
    if (lido() || app || cel) return; // no app e no celular (lojas ou instalado na tela inicial) o aviso não aparece: só no site
    const b = document.createElement('section');
    b.className = 'ck'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Aviso de cookies');
    b.innerHTML = '<i class="ck-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2a8.8 8.8 0 1 0 8.8 9.4 3 3 0 0 1-3.6-3.3 3 3 0 0 1-3.4-3.4A3 3 0 0 1 12 3.2z"/><circle cx="8.6" cy="10.4" r=".9" fill="currentColor"/><circle cx="10.4" cy="15.6" r=".9" fill="currentColor"/><circle cx="15.4" cy="15" r=".9" fill="currentColor"/></svg></i>'
      + '<div class="ck-t"><b>Sua privacidade vem primeiro</b><p>Usamos só o essencial para o site funcionar. Nada de anúncios. <a href="privacidade.html">Saiba mais</a></p></div>'
      + '<div class="ck-b"><button type="button" class="btn" data-ck="essencial">Só o essencial</button><button type="button" class="btn primary" data-ck="todos">Aceitar</button></div>';
    b.addEventListener('click', (e) => { const k = e.target.closest('[data-ck]'); if (!k) return; grava(k.dataset.ck); b.remove(); });
    document.body.appendChild(b);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostra); else mostra();
})();
