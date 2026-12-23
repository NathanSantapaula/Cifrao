# Segurança: verificação em duas etapas (2FA) e LGPD

## O que existe
- **2FA por app autenticador** (Google Authenticator, Microsoft Authenticator, 1Password, app Senhas do iPhone). O cliente liga em
  Perfil › Configurações › Segurança (App) ou no painel do computador. Código em `src/comum/seguranca.js`.
- **Login:** com o 2FA ligado, depois da senha vem a tela "Código de verificação". Nenhum dado é carregado antes do código.
- **Banco (migration 009):** quem ligou o 2FA não lê, não grava e não exclui nada só com a senha (regra restritiva
  "2fa: exige o codigo" em todas as tabelas e nos arquivos). Funciona também para o consultor, se ele ligar.
- **Funções do servidor:** `pagamento` e `assistente` recusam a sessão sem o código. `pluggy` e `ingest-statement` já
  dependem das regras do banco.
- **LGPD (migration 003):** e-mail do perfil travado no do login, limites de tamanho e "Excluir minha conta" apagando tudo.

## Publicar em produção (nesta ordem)
1. Supabase de produção › SQL Editor: rode `supabase/migrations/003`, `005`, `006`, `007`, `008` e `009`, na ordem.
   Todas podem rodar de novo sem erro, e a ordem entre a 007 e a 009 não quebra a exigência do código.
2. Authentication › Multi-Factor: confirme que **TOTP** está ligado (vem ligado por padrão).
3. Publique as funções: `supabase functions deploy pagamento --no-verify-jwt` e `supabase functions deploy assistente`.
4. Publique o site (o `index.html` já carrega `seguranca.js`).
5. Recomendado: ligue o 2FA na sua própria conta de consultor (é a conta que vê os dados de todos os clientes).

## Cliente perdeu o celular
Confirme que é a pessoa (WhatsApp ou ligação). Depois, uma das duas:
- Supabase › Authentication › Users › abra o usuário › apague o fator (MFA).
- Ou no SQL Editor: `delete from auth.mfa_factors where user_id = (select id from auth.users where email = 'email@do.cliente');`
O cliente volta a entrar só com a senha e pode ligar o 2FA de novo no celular novo.

## Testes
- `node tests/banco/lgpd-2fa.mjs` e `node tests/banco/planos-origens.mjs`: Postgres embutido (PGlite), sem internet.
- `SB_URL=... SB_ANON=... SB_SENHA=... node tests/banco/2fa-supabase.mjs`: ponta a ponta num **projeto Supabase de teste**
  (nunca o de produção), com as contas `cliente.teste@cifrao.test` e `consultor.teste@cifrao.test`. Testado em 18/12/2026:
  23 de 23 no projeto "Cifrao TESTE 2FA".
- O app no localhost entra em demonstração. Para usar o projeto de teste: no console,
  `localStorage.setItem('fp:sbteste', JSON.stringify({ url: '...', anonKey: '<chave pública>' }))` e recarregue;
  `localStorage.removeItem('fp:sbteste')` volta à demonstração.

## Fora do código (painel do Supabase)
- Proteção contra senhas vazadas (Authentication › Policies): disponível só nos planos pagos do Supabase.
- Senha mínima de 8 caracteres, confirmação de e-mail ligada, limite de tentativas e URLs de redirecionamento só do site.

## Códigos de recuperação (migration 010 + função recuperar-2fa)
Ao ligar o 2FA, o cliente recebe 10 códigos de uso único (só o SHA-256 fica no banco). Perdeu o celular: senha + um código
desliga o 2FA (limite de 5 tentativas por hora). Publicar: rodar a 010 e `supabase functions deploy recuperar-2fa`.
Testado em 18/12/2026 no projeto de teste: 37 de 37 (tests/banco/2fa-supabase.mjs) e o fluxo inteiro no app.

## Código de confirmação do e-mail (pronto e desligado)
O App já tem a tela das 6 casas (`boas-vindas-email.js`, passo `verifica`; `Store.confirmaEmail`/`reenviaCodigo`). Hoje a produção cria a conta sem confirmar.
Para ligar, nesta ordem, no painel do Supabase de produção:
1. Authentication › Emails › SMTP Settings: um servidor próprio (Resend, Brevo...). O envio padrão do Supabase só entrega para a equipe do projeto.
2. Authentication › Emails › Confirm sign up: cole `supabase/templates/confirmar-email.html` (o código é `{{ .Token }}`).
3. Authentication › Sign In / Providers › Email: código com **6 números** (Email OTP length) e, por último, **Confirm email** ligado.
4. Crie uma conta de teste no celular e outra no computador (lá a confirmação é pelo link do mesmo e-mail).

## Entrar ou criar conta com Google e Apple
Código pronto (`seguranca.js`, `Store.entrarCom`). Site e iPhone mostram os dois; o app Android, só o Google. Os botões só aparecem
com `loginSocial: { google: true, apple: true }` em `config.js`, depois de configurar no Supabase (Authentication › Providers):
- **Google:** Google Cloud Console › Credenciais › ID do cliente OAuth (Aplicativo da Web). URI de redirecionamento autorizado:
  `https://amvxhgjtseeixhjwllkc.supabase.co/auth/v1/callback`. Cole o Client ID e o Client Secret no provedor Google do Supabase.
- **Apple:** Apple Developer › Identifiers › Services ID (Sign in with Apple), domínio do site e o mesmo endereço de callback;
  crie uma chave (Keys) com Sign in with Apple e informe Team ID, Key ID, Services ID e a chave no provedor Apple do Supabase.
- Authentication › URL Configuration: acrescente `cifrao://auth` às Redirect URLs (volta do login no app das lojas).
- Conta nova pelo Google/Apple entra direto no diagnóstico; o aceite dos termos aparece junto dos botões.

## Produção (18/12/2026)
Aplicadas no banco de produção: a parte que faltava do schema (recomendações, regra do consultor, espaço da leitura de PDF),
003, 008, 009 e 010. Publicada a função `recuperar-2fa`. O site ainda não foi publicado (o banco novo funciona com o site atual).
