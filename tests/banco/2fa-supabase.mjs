// Teste de ponta a ponta da verificação em duas etapas num projeto Supabase DE TESTE (nunca o de produção).
// Uso: SB_URL=... SB_ANON=... SB_SENHA=... node tests/banco/2fa-supabase.mjs   (precisa de @supabase/supabase-js; SB_JS = pasta do pacote)
// Contas: cliente.teste@cifrao.test (Assessoria) e consultor.teste@cifrao.test, criadas no projeto de teste.
import crypto from 'crypto';
const { createClient } = await import('file:///' + (process.env.SB_JS || 'E:/tools/sbtest/node_modules/@supabase/supabase-js') + '/dist/index.mjs');
const URL_ = process.env.SB_URL, ANON = process.env.SB_ANON, SENHA = process.env.SB_SENHA;
if (!URL_ || !ANON || !SENHA) { console.log('defina SB_URL, SB_ANON e SB_SENHA'); process.exit(2); }

// código TOTP (RFC 6238, o mesmo que o app autenticador mostra)
const b32 = (s) => { const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; let bits = ''; for (const c of s.replace(/=+$/, '').toUpperCase()) bits += a.indexOf(c).toString(2).padStart(5, '0'); return Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2))); };
const totp = (seg, desloc = 0) => { const t = Math.floor(Date.now() / 30000) + desloc; const m = Buffer.alloc(8); m.writeBigUInt64BE(BigInt(t)); const h = crypto.createHmac('sha1', b32(seg)).update(m).digest(); const o = h[h.length - 1] & 15; return String(((h.readUInt32BE(o) & 0x7fffffff) % 1e6)).padStart(6, '0'); };

let falhou = 0; const ok = (c, m, extra) => { console.log(c ? '✓' : '✗', m, c || extra === undefined ? '' : JSON.stringify(extra)); if (!c) falhou++; };
const novo = () => createClient(URL_, ANON, { auth: { persistSession: false, autoRefreshToken: false } });
const entra = async (email) => { const sb = novo(); const { error } = await sb.auth.signInWithPassword({ email, password: SENHA }); if (error) throw error; return sb; };
const planos = async (sb) => { const { data, error } = await sb.from('planos').select('ano'); return error ? -1 : data.length; };
const C = 'cliente.teste@cifrao.test', K = 'consultor.teste@cifrao.test';

// limpeza de rodadas anteriores: fatores que tenham ficado (só dá para apagar fator verificado com aal2; sem ele, usa o segredo salvo)
let sb = await entra(C);
let n = (await sb.auth.mfa.getAuthenticatorAssuranceLevel()).data;
ok(n.currentLevel === 'aal1' && n.nextLevel === 'aal1', 'sem 2FA: o login com senha já basta (aal1 → aal1)', n);
ok(await planos(sb) === 1, 'sem 2FA: lê o próprio planejamento');
ok(await planos(await entra(K)) >= 1, 'consultor sem 2FA lê o cliente Assessoria');

// ligar (mfaInscrever + mfaVerificar do app)
const l0 = (await sb.auth.mfa.listFactors()).data; for (const x of (l0.all || []).filter((y) => y.status !== 'verified')) await sb.auth.mfa.unenroll({ factorId: x.id });
const { data: en, error: e1 } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Cifrão teste ' + Date.now() });
ok(!e1 && en.totp.qr_code.startsWith('data:image/svg+xml') && /^otpauth:\/\/totp\//.test(en.totp.uri), 'ligar: o Supabase devolve QR (SVG em data:) e o link otpauth', e1 || en);
const fator = en.id, seg = en.totp.secret;
ok(await planos(sb) === 1, 'fator ainda não confirmado: nada muda');
let r = await sb.auth.mfa.challengeAndVerify({ factorId: fator, code: '000000' === totp(seg) ? '111111' : '000000' });
ok(!!r.error && /mfa_verification_failed|invalid/i.test(r.error.code + r.error.message), 'código errado é recusado', r.error);
r = await sb.auth.mfa.challengeAndVerify({ factorId: fator, code: totp(seg) });
ok(!r.error, 'código certo liga a verificação', r.error);
n = (await sb.auth.mfa.getAuthenticatorAssuranceLevel()).data;
ok(n.currentLevel === 'aal2', 'quem acabou de ligar já fica com a sessão verificada (aal2)', n);
ok(await planos(sb) === 1, 'aal2: lê normalmente');

// novo login só com a senha
const sb2 = await entra(C);
n = (await sb2.auth.mfa.getAuthenticatorAssuranceLevel()).data;
ok(n.currentLevel === 'aal1' && n.nextLevel === 'aal2', 'novo login: o app vê que falta o código (pendente)', n);
ok(await planos(sb2) === 0, 'só com a senha: não lê o planejamento');
ok(((await sb2.from('perfis').select('nome')).data || []).length === 0, 'só com a senha: não lê o perfil');
r = await sb2.from('planos').upsert({ user_id: '11111111-1111-4111-8111-111111111111', ano: 2027, dados: {} });
ok(!!r.error, 'só com a senha: não grava', r.error);
r = await sb2.rpc('excluir_minha_conta');
ok(!!r.error, 'só com a senha: não exclui a conta', r.error);
r = await sb2.rpc('atualizar_meu_plano');
ok(!r.error, 'só com a senha: o recálculo do plano não quebra o app (só não faz nada)', r.error);
r = await sb2.auth.mfa.unenroll({ factorId: fator });
ok(!!r.error, 'só com a senha: não consegue desligar a verificação', r.error);
const fs2 = (await sb2.auth.mfa.listFactors()).data;
ok((fs2.totp || []).some((x) => x.id === fator && x.status === 'verified'), 'o app encontra o fator para pedir o código (listFactors)', fs2);
r = await sb2.auth.mfa.challengeAndVerify({ factorId: fator, code: totp(seg) });
ok(!r.error, 'digitou o código: entra', r.error);
ok(await planos(sb2) === 1, 'depois do código: lê o planejamento');
ok(await planos(await entra(K)) >= 1, 'o 2FA do cliente não atrapalha o consultor');

// sessão renovada continua verificada (o app renova o token sozinho)
await sb2.auth.refreshSession();
ok((await sb2.auth.mfa.getAuthenticatorAssuranceLevel()).data.currentLevel === 'aal2', 'ao renovar a sessão, continua aal2');

// desligar (mfaRemover): só com aal2
r = await sb2.auth.mfa.unenroll({ factorId: fator });
ok(!r.error, 'desligar com a sessão verificada funciona', r.error);
await sb2.auth.refreshSession();
const sb3 = await entra(C);
n = (await sb3.auth.mfa.getAuthenticatorAssuranceLevel()).data;
ok(n.nextLevel === 'aal1' && await planos(sb3) === 1, 'desligado: volta a entrar só com a senha', n);

// códigos de recuperação (migration 010 + função recuperar-2fa): perdeu o celular, entra com a senha e um código
const sb4 = await entra(C);
const { data: en2 } = await sb4.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Cifrão rec ' + Date.now() });
await sb4.auth.mfa.challengeAndVerify({ factorId: en2.id, code: totp(en2.totp.secret) });
const uid = (await sb4.auth.getUser()).data.user.id; const AL = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const codigos = Array.from({ length: 10 }, () => [...crypto.randomBytes(10)].map((x) => AL[x & 31]).join(''));
const hash = (c) => crypto.createHash('sha256').update(`${uid}:${c}`).digest('hex');
await sb4.from('mfa_recuperacao').delete().eq('user_id', uid);
r = await sb4.from('mfa_recuperacao').insert(codigos.map((c) => ({ user_id: uid, hash: hash(c) })));
ok(!r.error, 'com o código do app: grava os 10 códigos de recuperação', r.error);
ok((await sb4.rpc('mfa_codigos_restantes')).data === 10, 'o app consegue mostrar quantos restam (10)');
ok(((await sb4.from('mfa_recuperacao').select('hash')).data || []).length === 0, 'ninguém lê os resumos dos códigos, nem o dono');
const sb5 = await entra(C);
r = await sb5.from('mfa_recuperacao').insert({ user_id: uid, hash: hash('AAAAAAAAAA') });
ok(!!r.error, 'só com a senha: não consegue trocar os códigos', r.error);
const chama = async (cli, codigo) => { const { data, error } = await cli.functions.invoke('recuperar-2fa', { body: { codigo } }); let e = null; if (error) { try { e = (await error.context.json()).erro; } catch { e = 'x'; } } return { data, e }; };
r = await chama(sb5, 'ZZZZZ-ZZZZZ'); ok(r.e === 'codigo', 'código de recuperação errado é recusado', r);
r = await chama(sb5, codigos[3].slice(0, 5) + '-' + codigos[3].slice(5).toLowerCase()); ok(r.data && r.data.ok, 'código certo (com hífen e minúsculas) desliga o 2FA', r);
await sb5.auth.refreshSession();
ok(await planos(sb5) === 1, 'depois da recuperação: entra e vê os dados só com a senha');
ok(((await sb5.auth.mfa.listFactors()).data.all || []).length === 0, 'os fatores do celular perdido foram apagados');
r = await chama(sb5, codigos[4]); ok(r.e === 'codigo', 'os outros códigos deixam de valer (foram apagados)', r);
r = await chama(novo(), codigos[5]); ok(!r.data, 'sem login, a recuperação não funciona', r);
const sb6 = await entra(C); let lim = null; for (let i = 0; i < 6; i++) lim = await chama(sb6, 'YYYYY-YYYY' + i);
ok(lim.e === 'limite', 'depois de 5 tentativas erradas, bloqueia por uma hora', lim);
process.exit(falhou ? 1 : 0);
