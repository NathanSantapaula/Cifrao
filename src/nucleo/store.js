/* Camada de dados: LocalStore (navegador, modo demonstração) e SupabaseStore (nuvem).
   O app só conversa com `Store`; trocar de serviço de nuvem significa reescrever apenas este arquivo. */
'use strict';
const Store = (() => {
  const CFG = window.FP_CONFIG;
  const cloud = !!(CFG.supabase && CFG.supabase.url && CFG.supabase.anonKey);
  const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
  const SUPABASE_SRI = 'sha384-0w2KAL2YHP6wKOkUDzkCDGgVvfmHnj02DHeQ6XcHOgTfFsGyonKOpShMH1x6nk9o'; // conferido com o hash publicado pelo jsDelivr; trocou a versão, troque o hash

  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) { /* ignora */ } };
  const lsKeys = () => { const r = []; try { for (let i = 0; i < localStorage.length; i++) r.push(localStorage.key(i)); } catch (e) { /* ignora */ } return r; };
  const parse = (s) => { try { return JSON.parse(s); } catch (e) { return null; } };
  const erro = (m) => Object.assign(new Error(m), { amigavel: true });

  /* ===================== modo demonstração (navegador) ===================== */
  const Local = {
    mode: 'local',
    async sessao() { lsDel('fp:out'); return parse(lsGet('fp:user')); },
    async init() { return lsGet('fp:out') === '1' ? null : parse(lsGet('fp:user')); },
    async signUp({ nome, email, whatsapp }) {
      const atual = parse(lsGet('fp:user'));
      if (atual && atual.email.toLowerCase() !== String(email).trim().toLowerCase()) throw erro(`Este navegador já tem uma conta de demonstração (${atual.email}). Entre com ela.`);
      const user = atual || { id: 'local', email, nome, whatsapp };
      if (!lsSet('fp:user', JSON.stringify(user))) throw erro('Seu navegador bloqueou o armazenamento local.');
      lsDel('fp:out'); return { user, needsVerify: false };
    },
    async signIn({ email }) {
      const u = parse(lsGet('fp:user'));
      if (!u || (email && u.email.toLowerCase() !== String(email).trim().toLowerCase())) throw erro('Não encontramos essa conta neste navegador. Crie uma conta para começar.');
      lsDel('fp:out'); return { user: u };
    },
    async signOut() { lsSet('fp:out', '1'); /* mantém os dados; só encerra a sessão */ },
    async contaExiste(email) { const u = parse(lsGet('fp:user')); return u && u.email.toLowerCase() === String(email).trim().toLowerCase() ? 'senha' : 'nao'; },
    async confirmaEmail() { return { user: parse(lsGet('fp:user')) }; },
    async reenviaCodigo() {},
    async resetPassword() { throw erro('No modo demonstração não há senha para recuperar.'); },
    async entrarCom() { throw erro('Na demonstração não há login: os dados ficam só neste aparelho.'); },
    async mfaEstado() { return { disponivel: false, ligado: false, pendente: false }; },
    async cotacoes() { return null; }, async acessos() { return null; }, async acessoSai() {},
    async updatePassword() { throw erro('No modo demonstração não há senha.'); },
    onAuth() { /* sem eventos externos */ },
    async loadAll() {
      const planos = {};
      lsKeys().forEach((k) => { const m = /^fp:plan:(\d{4})$/.exec(k || ''); if (m) planos[+m[1]] = parse(lsGet(k)); });
      return { perfil: parse(lsGet('fp:profile')), planos, assinatura: { plano: 'completo', status: 'ativo', demo: true }, isAdmin: false, recomendacao: null };
    },
    async saveProfile(p) { if (!lsSet('fp:profile', JSON.stringify(p))) throw new Error('storage'); },
    async savePlan(year, dados) { if (!lsSet('fp:plan:' + year, JSON.stringify(dados))) throw new Error('storage'); },
    async deletePlan(year) { lsDel('fp:plan:' + year); },
    async listClients() { return []; },
    funilConta() { /* demonstração não conta */ },
    async funilLe() { return {}; },
    async setPlano() { /* sem efeito no modo demonstração */ },
    async assinar() { throw erro('Disponível com o Supabase configurado.'); },
    async lerAssinatura() { return { plano: 'completo', status: 'ativo' }; },
    async comecarTeste() { return new Date(Date.now() + 7 * 864e5).toISOString(); },
    async loadClient() { throw erro('Disponível com o Supabase configurado.'); },
    async saveRecomendacao() { throw erro('Disponível com o Supabase configurado.'); },
    // conversa com o assessor no aparelho (demonstração): só as mensagens que você escreve; as dele são de exemplo
    async listMensagens() { return parse(lsGet('fp:assessoria')) || []; },
    async enviarMensagem(_, m) { const l = parse(lsGet('fp:assessoria')) || []; l.push(m); if (!lsSet('fp:assessoria', JSON.stringify(l.slice(-200)))) throw erro('Seu navegador bloqueou o armazenamento local.'); },
    async urlAnexo() { return null; },
    async uploadIngest() { throw erro('A leitura de PDF por IA precisa do Supabase configurado.'); },
    async ingestIA() { throw erro('A leitura de PDF por IA precisa do Supabase configurado.'); },
    async pluggy() { throw erro('Conectar banco precisa do Supabase configurado.'); },
    async deleteAccount() { lsKeys().filter((k) => k && k.startsWith('fp:')).forEach(lsDel); },
    // Família, juntar contas: só com conta de verdade (cada um com o próprio login)
    async familiaLigacoes() { return []; },
    async familiaConvidar() { throw erro('Juntar contas precisa de conta de verdade: na demonstração os dados ficam só neste aparelho.'); },
    async familiaAceitar() { throw erro('Entre na sua conta para aceitar o convite.'); },
    async familiaEstado() { return {}; },
    async familiaPlanos() { return {}; },
    async familiaDesfazer() {},
  };

  /* ===================== Supabase ===================== */
  let sb = null;
  const loadScript = (src, sri) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; if (sri) { s.integrity = sri; s.crossOrigin = 'anonymous'; } s.onload = res; s.onerror = () => rej(new Error('script')); document.head.appendChild(s); });
  const mapErr = (e) => {
    const m = String((e && e.message) || e || ''); const code = String((e && e.code) || '');
    if (e) console.warn('[auth]', code || (e && e.status) || '', m); // o texto original ajuda a diagnosticar no console
    // envio do e-mail de confirmação: limite de envios por hora ou servidor de e-mail do Supabase recusando o endereço
    if (/over_email_send_rate_limit|email_address_not_authorized/.test(code) || /email rate limit|sending (confirmation|magic link|recovery)|confirmation email|not authorized/i.test(m)) {
      return Object.assign(erro('Não conseguimos enviar o e-mail de confirmação agora. Seus dados não foram perdidos: tente de novo em alguns minutos ou fale com o assessor.'), { email: true });
    }
    if (/Invalid login credentials/i.test(m)) return erro('E-mail ou senha incorretos.');
    if (/provider is not enabled|Unsupported provider/i.test(m)) return erro('Esse jeito de entrar ainda não foi ligado. Use o e-mail e a senha por enquanto.');
    if (/mfa_verification_failed|mfa_challenge_expired/.test(code) || /invalid (totp|mfa)|challenge.*expired/i.test(m)) return erro('Código incorreto ou vencido. Confira o app autenticador e digite o código que está na tela agora.');
    if (/Email not confirmed/i.test(m)) return Object.assign(erro('Confirme seu e-mail antes de entrar. Procure a mensagem de confirmação na sua caixa de entrada.'), { confirmar: true });
    if (/already registered|already been registered/i.test(m)) return erro('Este e-mail já tem conta. Entre ou recupere a senha.');
    if (/Password should be at least|weak/i.test(m)) return erro('Use uma senha com pelo menos 8 caracteres.');
    if (/rate limit|too many/i.test(m) || (e && e.status === 429)) return erro('Muitas tentativas seguidas deste aparelho. Aguarde alguns minutos e tente de novo.');
    if (/network|fetch/i.test(m)) return erro('Sem conexão com o servidor. Verifique sua internet.');
    // qualquer outro erro: mostra o código do Supabase para o cliente poder repassar ao assessor
    const ref = code || (/database error/i.test(m) ? 'erro no banco' : e && e.status ? 'status ' + e.status : '');
    return erro(`Não foi possível concluir agora. Tente novamente.${ref ? ` (motivo: ${ref})` : ''}`);
  };
  const U = (u) => (u ? { id: u.id, email: u.email, nome: (u.user_metadata && (u.user_metadata.nome || u.user_metadata.full_name || u.user_metadata.name)) || '', whatsapp: (u.user_metadata && u.user_metadata.whatsapp) || '' } : null);
  const need = ({ data, error }) => { if (error) throw error; return data; };
  // erros das funções da família chegam com o texto da exceção do banco; os conhecidos viram frase para o cliente
  const famErr = (e) => { const m = String((e && e.message) || ''); const k = [[/Assessoria/, 'Juntar contas é do plano Assessoria.'], [/limite/, 'Vocês já juntaram 5 contas, o máximo.'], [/inválido|vencido/, 'Código não encontrado ou vencido. Confira as letras ou peça um convite novo.'], [/é seu/, 'Esse convite é seu: envie para a outra pessoa.'], [/outra família/, 'Você já está em outra família. Saia dela antes de entrar nesta.'], [/começou uma família/, 'Você já começou uma família. Desfaça as contas juntas antes de entrar em outra.'], [/só quem começou/, 'Só quem começou a família pode convidar.'], [/tentativas/, 'Muitos códigos errados. Espere uma hora e tente de novo.'], [/duas etapas/, 'Confirme o código do app autenticador antes.']].find(([r]) => r.test(m)); return k ? erro(k[1]) : mapErr(e); };
  const siteUrl = () => (CFG.siteUrl || (location.origin + location.pathname));

  const PV = new Map(); // por ano: versão lida do servidor (atualizado_em) e a cópia lida, base da junção entre aparelhos
  let PF = null; // o mesmo para o perfil: { ver, base }
  const copia = (x) => JSON.parse(JSON.stringify(x));
  const perfilDe = (l) => Object.assign({}, l.dados || {}, { nome: l.nome, email: l.email, whatsapp: l.whatsapp, criadoEm: l.criado_em });
  const Cloud = {
    mode: 'cloud',
    async init() {
      if (!(window.supabase && window.supabase.createClient)) await loadScript(SUPABASE_JS, SUPABASE_SRI);
      const nativo = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
      // no app das lojas o login com Google/Apple volta por cifrao://auth?code=... (PKCE); no site segue o fluxo de sempre
      sb = sb || window.supabase.createClient(CFG.supabase.url, CFG.supabase.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: !nativo, flowType: nativo ? 'pkce' : 'implicit' } });
      const { data } = await sb.auth.getSession();
      return U(data && data.session && data.session.user);
    },
    async signUp({ nome, email, password, whatsapp }) {
      try {
        const d = need(await sb.auth.signUp({ email, password, options: { data: { nome, whatsapp }, emailRedirectTo: siteUrl() } }));
        if (!d.session && d.user && Array.isArray(d.user.identities) && !d.user.identities.length) throw new Error('already registered'); // o Supabase finge que criou quando o e-mail já tem conta
        return { user: U(d.user), needsVerify: !d.session };
      } catch (e) { throw mapErr(e); }
    },
    async signIn({ email, password }) {
      try { const d = need(await sb.auth.signInWithPassword({ email, password })); return { user: U(d.user) }; } catch (e) { throw mapErr(e); }
    },
    // código de 6 números do e-mail de confirmação ({{ .Token }} no modelo do Supabase, docs/seguranca.md)
    async confirmaEmail(email, codigo) {
      let r; try { r = await sb.auth.verifyOtp({ email, token: codigo, type: 'email' }); } catch (e) { throw mapErr(e); }
      if (r.error) throw /expired|invalid/i.test(r.error.message || '') ? erro('Código errado ou vencido. Tente de novo.') : mapErr(r.error); return { user: U(r.data.user) };
    },
    async reenviaCodigo(email) { try { need(await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: siteUrl() } })); } catch (e) { throw mapErr(e); } },
    // 'senha', 'social' ou 'nao'; null = não deu para saber (limite, sem rede ou função ainda não publicada) e a tela pede a senha
    async contaExiste(email) { try { return await Promise.race([sb.rpc('conta_existe', { p_email: String(email).trim() }).then(({ data, error }) => (error ? null : data)), new Promise((r) => setTimeout(r, 5000, null))]); } catch (e) { return null; } },
    async acessos() { return need(await sb.rpc('meus_acessos')) || null; }, async acessoSai(id) { if (id) need(await sb.rpc('encerrar_acesso', { p: id })); else { const { error } = await sb.auth.signOut({ scope: 'others' }); if (error) throw error; } }, // sessões abertas da própria conta (migration 022)
    async signOut() { await sb.auth.signOut({ scope: 'local' }); }, // só deste aparelho: os outros continuam dentro
    // a sessão que ficou no aparelho (conta guardada com o bloqueio ligado); null = venceu
    async sessao() { const { data, error } = await sb.auth.getSession(); if (error && !navigator.onLine) throw erro('Sem conexão. Tente de novo.'); return U(data && data.session && data.session.user); },
    async resetPassword(email) { try { need(await sb.auth.resetPasswordForEmail(email, { redirectTo: siteUrl() })); } catch (e) { throw mapErr(e); } },
    async updatePassword(password) { try { need(await sb.auth.updateUser({ password })); } catch (e) { throw mapErr(e); } },
    onAuth(cb) { sb.auth.onAuthStateChange((event, session) => cb(event, U(session && session.user))); },
    // verificação em duas etapas (TOTP do Supabase): o login com senha dá nível aal1; quem tem um fator verificado precisa
    // do código do app autenticador para chegar ao aal2, e o banco (migration 009) só entrega os dados com aal2.
    // entrar ou criar conta com Google ou Apple (OAuth do Supabase). Conta nova nasce no primeiro login, como no cadastro.
    async entrarCom(provedor) {
      const nativo = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
      try {
        const d = need(await sb.auth.signInWithOAuth({ provider: provedor, options: { redirectTo: nativo ? 'cifrao://auth' : siteUrl(), skipBrowserRedirect: nativo, queryParams: provedor === 'google' ? { prompt: 'select_account' } : undefined } }));
        if (nativo) { const B = window.Capacitor.Plugins && window.Capacitor.Plugins.Browser; if (B) await B.open({ url: d.url, presentationStyle: 'popover' }); else location.href = d.url; }
      } catch (e) { throw mapErr(e); }
    },
    // volta do navegador no app: troca o código pela sessão (o onAuth avisa o app e o login segue, com 2FA se houver)
    async voltaOAuth(url) {
      const q = new URL(url.replace(/^cifrao:\/\//, 'https://x/')).searchParams; const B = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
      try { if (B) await B.close(); } catch (e) { /* já fechou */ }
      if (q.get('error')) throw erro(q.get('error_description') || 'O login foi cancelado.');
      if (q.get('code')) need(await sb.auth.exchangeCodeForSession(q.get('code')));
    },
    async mfaEstado() {
      const n = need(await sb.auth.mfa.getAuthenticatorAssuranceLevel()); const l = need(await sb.auth.mfa.listFactors());
      const f = ((l && l.totp) || []).find((x) => x.status === 'verified');
      return { disponivel: true, ligado: !!f, fator: f ? f.id : null, criado: f ? f.created_at : null, pendente: n.nextLevel === 'aal2' && n.currentLevel !== 'aal2' };
    },
    async mfaInscrever() {
      try {
        const l = need(await sb.auth.mfa.listFactors()); // tentativa anterior que não foi confirmada: apaga para não acumular
        for (const x of ((l && l.all) || []).filter((y) => y.factor_type === 'totp' && y.status !== 'verified')) await sb.auth.mfa.unenroll({ factorId: x.id });
        const d = need(await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: `${CFG.marca || 'Conta'} ${new Date().toISOString().slice(0, 16)}` }));
        return { fator: d.id, qr: d.totp.qr_code, segredo: d.totp.secret, uri: d.totp.uri };
      } catch (e) { throw mapErr(e); }
    },
    async mfaVerificar(fator, codigo) { try { need(await sb.auth.mfa.challengeAndVerify({ factorId: fator, code: String(codigo) })); } catch (e) { throw mapErr(e); } },
    // códigos de recuperação (migration 010): 10 de uso único, gerados aqui, mostrados uma vez; no banco só o SHA-256
    async mfaCodigosNovos() {
      try {
        const { data: { user } } = await sb.auth.getUser(); const AL = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
        const codigos = Array.from({ length: 10 }, () => { const b = crypto.getRandomValues(new Uint8Array(10)); return [...b].map((x) => AL[x & 31]).join(''); });
        const resumo = async (c) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${user.id}:${c}`)))].map((x) => x.toString(16).padStart(2, '0')).join('');
        need(await sb.from('mfa_recuperacao').delete().eq('user_id', user.id));
        need(await sb.from('mfa_recuperacao').insert(await Promise.all(codigos.map(async (c) => ({ user_id: user.id, hash: await resumo(c) })))));
        return codigos.map((c) => c.slice(0, 5) + '-' + c.slice(5));
      } catch (e) { throw mapErr(e); }
    },
    async cotacoes(tickers, moedas) { const { data, error } = await sb.functions.invoke('cotacoes', { body: { tickers, ...(moedas ? { moedas } : {}) } }); if (error || !data || data.erro) return null; return data; },
    async mfaCodigosRestantes() { const { data } = await sb.rpc('mfa_codigos_restantes'); return +data || 0; },
    async mfaRecuperar(codigo) {
      const { data, error } = await sb.functions.invoke('recuperar-2fa', { body: { codigo } });
      if (error) { let c = ''; try { c = (await error.context.json()).erro; } catch (e) { /* sem corpo */ }
        throw erro(c === 'limite' ? 'Muitas tentativas. Espere uma hora e tente de novo, ou fale com o seu assessor.' : c === 'codigo' ? 'Código de recuperação inválido ou já usado.' : 'Não foi possível conferir agora. Tente de novo em instantes.'); }
      await sb.auth.refreshSession(); return data;
    },
    async mfaRemover(fator) { try { const { data: { user } } = await sb.auth.getUser(); await sb.from('mfa_recuperacao').delete().eq('user_id', user.id); need(await sb.auth.mfa.unenroll({ factorId: fator })); await sb.auth.refreshSession(); } catch (e) { throw mapErr(e); } },
    async loadAll(user) {
      const uid = user.id;
      const [p, pl, a, c, rc] = await Promise.all([
        sb.from('perfis').select('*').eq('user_id', uid).maybeSingle(),
        sb.from('planos').select('ano,dados,atualizado_em').eq('user_id', uid),
        sb.rpc('atualizar_meu_plano').then(() => sb.from('assinaturas').select('*').eq('user_id', uid).maybeSingle(), () => sb.from('assinaturas').select('*').eq('user_id', uid).maybeSingle()), // recalcula (pacote vencido) antes de ler
        sb.from('consultores').select('user_id').eq('user_id', uid).maybeSingle(),
        sb.from('recomendacoes').select('carteira,notas,atualizado_em').eq('user_id', uid).maybeSingle(),
      ]);
      [p, pl, a, c].forEach((r) => { if (r.error) throw r.error; });
      const planos = {}; PV.clear(); (pl.data || []).forEach((r) => { planos[r.ano] = r.dados; PV.set(+r.ano, { ver: r.atualizado_em, base: JSON.parse(JSON.stringify(r.dados)) }); });
      const perfil = p.data ? perfilDe(p.data) : null; PF = p.data ? { ver: p.data.atualizado_em, base: copia(perfil) } : null;
      return { perfil, planos, assinatura: a.data || { plano: 'gratis', status: 'ativo' }, isAdmin: !!c.data, recomendacao: rc && !rc.error ? rc.data : null };
    },
    // o que foi lido do servidor, já com os campos padrão que o app completa ao abrir (hydrateProfile, hydratePlan): sem isso, um padrão deste
    // aparelho parecia uma mudança feita aqui e passava por cima da escolha feita no outro
    baseLida(perfil, planos) { if (PF && perfil) PF.base = copia(perfil); Object.keys(planos || {}).forEach((y) => { const v = PV.get(+y); if (v) v.base = copia(planos[y]); }); },
    // o perfil segue a regra dos planos: só grava por cima da versão que leu; se o outro aparelho salvou antes, junta campo a campo.
    // Conexões do Open Finance: só sai a que foi desconectada de propósito (pluggyRemovidos), nunca por uma cópia antiga
    async saveProfile(p, user) {
      let juntou = null, conflitos = 0;
      for (let t = 0; t < 4; t++) {
        const cur = need(await sb.from('perfis').select('*').eq('user_id', user.id).maybeSingle());
        if (cur && PF && cur.atualizado_em !== PF.ver) { const srv = perfilDe(cur); const j = FPEngine.juntarPlano(PF.base, p, srv); conflitos += j.conflitos; j.plano.criadoEm = srv.criadoEm; p = juntou = j.plano; }
        if (cur) {
          const srv = (cur.dados && cur.dados.pluggyItens) || []; const rem = new Set((p.pluggyRemovidos || []).concat((cur.dados && cur.dados.pluggyRemovidos) || [])); if (rem.size) p.pluggyRemovidos = [...rem].slice(-50);
          const meus = Array.isArray(p.pluggyItens) ? p.pluggyItens : []; const ids = new Set(meus.map((x) => x.id)); const falta = srv.filter((x) => x && !ids.has(x.id) && !rem.has(x.id)); if (falta.length) p.pluggyItens = meus.concat(falta);
        }
        const { nome, email, whatsapp, criadoEm, ...dados } = p; const ts = new Date().toISOString(); const linha = { nome, email: email || user.email, whatsapp, dados, atualizado_em: ts };
        const g = cur ? await sb.from('perfis').update(linha).eq('user_id', user.id).eq('atualizado_em', cur.atualizado_em).select('atualizado_em') : await sb.from('perfis').upsert(Object.assign({ user_id: user.id }, linha), { onConflict: 'user_id' }).select('atualizado_em');
        if (g.error) throw g.error;
        if (g.data && g.data.length) { PF = { ver: g.data[0].atualizado_em, base: copia(p) }; return juntou ? { juntou, conflitos } : null; }
        if (cur) PF = { ver: cur.atualizado_em, base: juntou ? copia(perfilDe(cur)) : (PF || { base: perfilDe(cur) }).base }; // mudou entre ler e gravar: lê de novo
      }
      throw erro('Outro aparelho está salvando ao mesmo tempo. Tentando de novo…');
    },
    // o que mudou no servidor desde a última leitura (a outra tela salvou): primeiro só as datas, e o conteúdo apenas do que mudou.
    // Devolve null quando está tudo igual; base é a versão que este aparelho tinha, para juntar com o que está na tela
    async novidades(user) {
      const uid = user.id; const antes = new Map([...PV].map(([y, v]) => [y, v.ver])); const pfVer = PF && PF.ver;
      const [pl, pf, as, rc] = await Promise.all([
        sb.from('planos').select('ano,atualizado_em').eq('user_id', uid), sb.from('perfis').select('atualizado_em').eq('user_id', uid).maybeSingle(),
        sb.from('assinaturas').select('*').eq('user_id', uid).maybeSingle(), sb.from('recomendacoes').select('carteira,notas,atualizado_em').eq('user_id', uid).maybeSingle()]);
      if (pl.error || pf.error) throw pl.error || pf.error;
      const out = { planos: {}, sairam: [], perfil: null, assinatura: as.error ? undefined : as.data, recomendacao: rc.error ? undefined : rc.data };
      const anos = pl.data.filter((r) => antes.get(+r.ano) !== r.atualizado_em).map((r) => +r.ano); const tem = new Set(pl.data.map((r) => +r.ano));
      antes.forEach((v, y) => { if (!tem.has(y)) out.sairam.push(y); });
      if (anos.length) need(await sb.from('planos').select('ano,dados,atualizado_em').eq('user_id', uid).in('ano', anos)).forEach((r) => { const v = PV.get(+r.ano); if ((v && v.ver) !== antes.get(+r.ano)) return; // gravou enquanto lia: fica para a próxima
        out.planos[r.ano] = { dados: r.dados, base: v ? v.base : null }; PV.set(+r.ano, { ver: r.atualizado_em, base: copia(r.dados) }); });
      if (pf.data && pf.data.atualizado_em !== pfVer) { const l = need(await sb.from('perfis').select('*').eq('user_id', uid).maybeSingle()); if (l && (PF && PF.ver) === pfVer) { const d = perfilDe(l); out.perfil = { dados: d, base: PF ? PF.base : null }; PF = { ver: l.atualizado_em, base: copia(d) }; } }
      out.sairam.forEach((y) => PV.delete(y));
      return out;
    },
    // salva só se ninguém salvou este ano desde a última leitura (atualizado_em é a versão); se outro aparelho salvou, junta e tenta de novo.
    // Devolve { juntou, conflitos } quando houve junção, para a tela trocar pelo plano juntado. forcar: sobrescreve (restaurar backup).
    async savePlan(year, dados, user, o) {
      year = +year; const agora = () => new Date().toISOString();
      if (o && o.forcar) { const r = need(await sb.from('planos').upsert({ user_id: user.id, ano: year, dados, atualizado_em: agora() }, { onConflict: 'user_id,ano' }).select('atualizado_em').single()); PV.set(year, { ver: r.atualizado_em, base: JSON.parse(JSON.stringify(dados)) }); return null; }
      let juntou = null, conflitos = 0;
      for (let t = 0; t < 4; t++) {
        const pv = PV.get(year); const ts = agora(); let r;
        if (pv) r = await sb.from('planos').update({ dados, atualizado_em: ts }).eq('user_id', user.id).eq('ano', year).eq('atualizado_em', pv.ver).select('atualizado_em');
        else r = await sb.from('planos').insert({ user_id: user.id, ano: year, dados, atualizado_em: ts }).select('atualizado_em');
        if (r.error && r.error.code !== '23505') throw r.error;
        if (!r.error && r.data && r.data.length) { PV.set(year, { ver: r.data[0].atualizado_em, base: JSON.parse(JSON.stringify(dados)) }); return juntou ? { juntou, conflitos } : null; }
        const cur = need(await sb.from('planos').select('dados,atualizado_em').eq('user_id', user.id).eq('ano', year).maybeSingle());
        if (!cur) { PV.delete(year); continue; } // o outro aparelho apagou o ano: grava de novo como novo
        const j = FPEngine.juntarPlano(pv && pv.base, dados, cur.dados); conflitos += j.conflitos;
        dados = juntou = j.plano; PV.set(year, { ver: cur.atualizado_em, base: JSON.parse(JSON.stringify(cur.dados)) });
      }
      throw erro('Outro aparelho está salvando ao mesmo tempo. Tentando de novo…');
    },
    async deletePlan(year, user) { PV.delete(+year); need(await sb.from('planos').delete().eq('user_id', user.id).eq('ano', year)); },
    async listClients() {
      const [p, a] = await Promise.all([
        // só cadastro e diagnóstico (migration 019); sem ela no banco, a leitura antiga
        sb.rpc('clientes_lista').then((r) => (r.error ? sb.from('perfis').select('user_id,nome,email,whatsapp,dados,criado_em').order('criado_em', { ascending: false }) : r)),
        sb.from('assinaturas').select('user_id,plano,status,origem,valido_ate'),
      ]);
      [p, a].forEach((r) => { if (r.error) throw r.error; });
      const by = {}; (a.data || []).forEach((x) => { by[x.user_id] = x.valido_ate && new Date(x.valido_ate) <= new Date() ? { ...x, plano: 'gratis' } : x; }); // vencido: o banco só troca quando a pessoa entra
      return (p.data || []).map((x) => ({ id: x.user_id, nome: x.nome, email: x.email, whatsapp: x.whatsapp, dados: x.dados || {}, criadoEm: x.criado_em, plano: (by[x.user_id] || {}).plano || 'gratis', status: (by[x.user_id] || {}).status || 'ativo', origem: (by[x.user_id] || {}).origem || '', ate: (by[x.user_id] || {}).valido_ate || '' }));
    },
    funilConta(k) { sb.rpc('funil_conta', { p_passo: k }).then(() => {}, () => {}); }, // nunca atrapalha a tela
    async funilLe(dias) { const o = {}; need(await sb.rpc('funil_le', { p_dias: dias })).forEach((x) => { o[x.passo] = +x.n; }); return o; },
    async loadClient(userId) { // consultor: perfil, assinatura, recomendação e, só para clientes da Assessoria, os planejamentos (RLS)
      const [p, pl, a, rc] = await Promise.all([
        sb.from('perfis').select('*').eq('user_id', userId).maybeSingle(),
        sb.from('planos').select('ano,dados').eq('user_id', userId),
        sb.from('assinaturas').select('plano,status').eq('user_id', userId).maybeSingle(),
        sb.from('recomendacoes').select('carteira,notas,atualizado_em').eq('user_id', userId).maybeSingle(),
      ]);
      [p, pl, a].forEach((r) => { if (r.error) throw r.error; });
      const planos = {}; (pl.data || []).forEach((r) => { planos[r.ano] = r.dados; });
      const perfil = p.data ? Object.assign({}, p.data.dados || {}, { nome: p.data.nome, email: p.data.email, whatsapp: p.data.whatsapp }) : null;
      return { perfil, planos, assinatura: a.data || { plano: 'gratis', status: 'ativo' }, recomendacao: rc && !rc.error ? rc.data : null };
    },
    // conversa com o assessor (tabela assessoria_mensagens, migração 006): o cliente lê a dele e escreve como "cliente"; o consultor lê e escreve em todas.
    // Sem a tabela ainda (migração não aplicada), devolve null e a tela mostra "em breve".
    async listMensagens(userId) { const r = await sb.from('assessoria_mensagens').select('id,de,texto,anexo,anexo_nome,criado_em').eq('user_id', userId).order('criado_em', { ascending: true }).limit(300); return r.error ? null : r.data || []; },
    async recados() { const r = await sb.from('assessoria_mensagens').select('id,user_id,de,texto,criado_em').order('criado_em', { ascending: false }).limit(600); if (r.error) throw r.error; return r.data || []; }, // consultor (RLS): as mais novas de todos os clientes
    async enviarMensagem(userId, m, de) { need(await sb.from('assessoria_mensagens').insert({ user_id: userId, de: de || 'cliente', texto: m.texto, anexo: m.anexo || null, anexo_nome: m.anexo_nome || null })); },
    async uploadAssessoria(file, userId) { const nome = String(file.name || 'relatorio.pdf').replace(/[^\w.\-]+/g, '_'); const caminho = `${userId}/${Date.now()}-${nome}`;
      const r = await sb.storage.from('assessoria').upload(caminho, file, { contentType: file.type || 'application/pdf', upsert: false }); if (r.error) throw erro('Não foi possível enviar o arquivo.'); return caminho; },
    async urlAnexo(caminho) { const r = await sb.storage.from('assessoria').createSignedUrl(caminho, 600); if (r.error) throw erro('Não foi possível abrir o arquivo.'); return r.data.signedUrl; },
    async saveRecomendacao(userId, rec) { need(await sb.from('recomendacoes').upsert({ user_id: userId, carteira: rec.carteira || [], notas: rec.notas || '', atualizado_em: new Date().toISOString() }, { onConflict: 'user_id' })); },
    async uploadIngest(file, user) { // PDF vai para o bucket privado "ingestao", numa pasta com o id do usuário
      const bucket = (CFG.ingestao && CFG.ingestao.bucket) || 'ingestao'; const nome = String(file.name || 'arquivo').replace(/[^\w.\-]+/g, '_'); const caminho = `${user.id}/${Date.now()}-${nome}`;
      const r = await sb.storage.from(bucket).upload(caminho, file, { contentType: file.type || 'application/pdf', upsert: false }); if (r.error) throw erro('Não foi possível enviar o arquivo para leitura.');
      return caminho;
    },
    async assistente(body) {
      const r = await sb.functions.invoke((CFG.assistente && CFG.assistente.funcao) || 'assistente', { body });
      const d = r.data; if (r.error || !d || !(d.texto || (Array.isArray(d.consultas) && d.consultas.length))) throw erro('O assistente não respondeu.');
      // a IA pode pedir consultas ao app antes de responder (ia-consultas.js devolve os resultados com o mesmo contexto)
      if (Array.isArray(d.consultas) && d.consultas.length) return { consultas: d.consultas, contexto: d.contexto };
      return { texto: String(d.texto), acoes: Array.isArray(d.acoes) ? d.acoes : [], relatorio: d.relatorio && typeof d.relatorio === 'object' ? d.relatorio : null, visual: d.visual && typeof d.visual === 'object' ? d.visual : null };
    },
    async pluggy(body) { // Open Finance: acao 'token' (abre o widget) ou 'dados' (lê uma conexão do próprio usuário)
      const r = await sb.functions.invoke((CFG.openFinance && CFG.openFinance.funcao) || 'pluggy', { body });
      let msg = r.data && r.data.erro; // erro HTTP: a mensagem da função vem no corpo da resposta
      if (r.error && !msg) { try { msg = (await r.error.context.json()).erro; } catch (e) { /* sem corpo legível */ } }
      if (r.error || !r.data || msg) throw erro(msg || 'O Open Finance não respondeu agora. Tente de novo em instantes.'); return r.data;
    },
    async ingestIA(payload) {
      const r = await sb.functions.invoke((CFG.ingestao && CFG.ingestao.funcao) || 'ingest-statement', { body: payload });
      if (r.error) throw erro('A leitura por IA não respondeu agora. Tente de novo em instantes.'); return r.data;
    },
    // exclui a conta: apaga os arquivos que tenham sobrado na pasta privada e chama a função do banco, que remove o usuário e,
    // em cascata, perfil, planejamentos, assinatura e recomendação (migration 003)
    async deleteAccount(user) {
      for (const bucket of [(CFG.ingestao && CFG.ingestao.bucket) || 'ingestao', 'assessoria']) { // PDFs enviados e relatórios recebidos do consultor (019)
        try { const l = await sb.storage.from(bucket).list(user.id); if (l.data && l.data.length) await sb.storage.from(bucket).remove(l.data.map((f) => `${user.id}/${f.name}`)); } catch (e) { /* segue: a conta é apagada de qualquer jeito */ }
      }
      try { need(await sb.rpc('excluir_minha_conta')); } catch (e) { throw erro('Não foi possível excluir a conta agora. Tente de novo ou fale com o assessor.'); }
      try { await sb.auth.signOut({ scope: 'local' }); } catch (e) { /* a conta já não existe */ }
    },
    // assinatura mensal pelo Mercado Pago (Edge Function "pagamento"): devolve o endereço de pagamento
    async assinar(plano, acao) {
      const r = await sb.functions.invoke('pagamento', { body: { acao: acao || 'assinar', plano } });
      if (r.error && r.error.context && r.error.context.status === 409) throw erro('Você já tem a assinatura pela loja do celular. Para mudar de plano, use a App Store ou o Google Play.');
      if (r.error || !r.data || !r.data.url) throw erro('Não foi possível abrir o pagamento agora. Tente de novo em instantes.');
      return r.data.url;
    },
    async comecarTeste() { return need(await sb.rpc('comecar_teste')); }, // até quando vale; null se a conta já testou ou já teve plano pago (migration 017)
    async lerAssinatura(user) { return need(await sb.from('assinaturas').select('*').eq('user_id', user.id).maybeSingle()) || { plano: 'gratis', status: 'ativo' }; },
    // o consultor grava a origem "manual"; o gatilho recalcula o plano (sem a migration 008, grava direto como antes)
    // Família, juntar contas (migration 012): ligações em que estou, convite por link, aceitar e os planos (só leitura) de quem está ligado
    async familiaLigacoes() { const r = await sb.from('familia_ligacoes').select('id,dono,membro,nome_dono,nome_membro,criado_em,expira_em,aceito_em').order('criado_em'); return r.error ? [] : r.data || []; },
    async familiaConvidar() { try { return need(await sb.rpc('familia_convidar')); } catch (e) { throw famErr(e); } },
    async familiaAceitar(codigo, confirmar) { let d; try { d = need(await sb.rpc('familia_aceitar', { codigo, confirmar: confirmar !== false })); } catch (e) { throw famErr(e); } if (d && d.erro) throw famErr({ message: d.erro }); return d; }, // { nome, plano }
    async familiaEstado() { const r = await sb.rpc('familia_estado'); return r.error ? {} : r.data || {}; },
    async familiaPlanos(uid) { const r = await sb.from('planos').select('ano,dados').eq('user_id', uid); const o = {}; (r.data || []).forEach((x) => { o[x.ano] = x.dados; }); return o; },
    async familiaDesfazer(id) { need(await sb.from('familia_ligacoes').delete().eq('id', id)); },
    async setPlano(userId, plano, status, familia) { // familia: liberado à mão com o preço de família (só vale dentro da família, migration 013)
      const ativo = plano !== 'gratis' && (status || 'ativo') === 'ativo'; const ag = new Date().toISOString();
      const r = await sb.from('assinaturas_origens').upsert([{ user_id: userId, origem: familia ? 'manual_familia' : 'manual', plano, ativo, atualizado_em: ag }, { user_id: userId, origem: familia ? 'manual' : 'manual_familia', plano: 'gratis', ativo: false, atualizado_em: ag }], { onConflict: 'user_id,origem' });
      if (r.error) need(await sb.from('assinaturas').upsert({ user_id: userId, plano, status: status || 'ativo', atualizado_em: new Date().toISOString() }, { onConflict: 'user_id' }));
    },
  };

  return cloud ? Cloud : Local;
})();
