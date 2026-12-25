# App nas lojas (App Store e Google Play)

O app das lojas é o mesmo site, embutido com Capacitor. A compra dos planos é feita dentro do app, pelo RevenueCat.
No site nada muda: o link de pagamento e o comprovante continuam iguais.

## Como funciona
- `npm run app:sync` copia o site para `www/` e atualiza `android/` e `ios/`.
- `src/nucleo/loja.js`: no app, a tela de assinatura cobra pela loja (botões "Assinar" e "Restaurar compras"), sem link externo nem WhatsApp.
- `supabase/functions/loja`: o RevenueCat avisa cada compra, renovação e fim de assinatura, e a função grava o plano em `assinaturas`.

## O que você cria (uma vez)
1. **Contas de desenvolvedor**: Apple (US$ 99/ano) e Google Play (US$ 25, uma vez). App de finanças pode exigir conta de empresa (CNPJ).
2. **Assinaturas nas lojas**, com estes ids (mesmo id nas duas):
   - `cifrao_organizacao_mensal` (R$ 5,49) e `cifrao_organizacao_anual` (R$ 65,88, sem desconto)
   - `cifrao_investidor_mensal` (R$ 54,75) e `cifrao_investidor_anual` (R$ 547,50, com oferta introdutória de **7 dias grátis**: só aqui)
   - `cifrao_assessoria_mensal` (R$ 124,75) e `cifrao_assessoria_anual` (R$ 1.247,50)
   - `cifrao_investidor_oferta` (R$ 54,75 por mês com oferta introdutória de R$ 19,90 no 1º mês, para quem toca no X). Criou? Ligue `loja.primeiroMes` em `config.js`.
   Os ids dos anuais precisam ter "anual": é assim que o app separa do mensal. A oferta do app já diz "7 dias grátis" no Investidor anual, então configure a oferta introdutória antes de publicar.
3. **RevenueCat** (grátis até US$ 2.500/mês de receita): crie o projeto, ligue as duas lojas e crie:
   - os direitos (entitlements) `organizacao`, `investidor` e `completo`, cada um com os seus produtos;
   - uma oferta (offering) padrão com todos os produtos.
4. Cole as chaves públicas do SDK em `src/nucleo/config.js` (`loja.chaveIos` e `loja.chaveAndroid`).
5. **Webhook**: no RevenueCat, aponte para `https://<projeto>.supabase.co/functions/v1/loja` e escolha um texto para o campo Authorization. Depois:
   ```
   supabase secrets set REVENUECAT_WEBHOOK_AUTH="<o mesmo texto>"
   supabase functions deploy loja --no-verify-jwt
   ```

## Gerar o app
- Android (no Windows, sem Android Studio): Java em `E:/tools/jdk`, SDK em `E:/tools/android-sdk`, cache do Gradle em `E:/tools/gradle-home`. Rode `npm run app:sync` e, em `android/` (Git Bash):
  ```
  JAVA_HOME='E:/tools/jdk/jdk-21.0.13.1+2' GRADLE_USER_HOME='E:/tools/gradle-home' ./gradlew.bat assembleDebug
  ```
  O APK de teste sai em `android/app/build/outputs/apk/debug/app-debug.apk`.
- iPhone: só num Mac com Xcode: `npm run app:sync`, depois `npx cap open ios`.

## Voz e permissões
O app ouve pelo reconhecimento de fala do próprio celular (Apple ou Google), só no toque do microfone, e não grava o áudio. Nos formulários das lojas (Privacidade do App e Segurança dos dados), confira a pergunta sobre áudio.
Testar num celular de verdade, nos dois sistemas: permitir e falar; recusar, abrir os Ajustes, ligar e voltar; ficar em silêncio; bloquear a tela falando; receber uma ligação; falar com fone Bluetooth; e ouvir a resposta do Cifrão logo depois.

## Plano de família (1/3 do preço, migration 013)
Quem entra numa família por convite assina o mesmo plano de quem convidou por 1/3 do preço. Na loja é um produto à parte:
- Criar na App Store e no Google Play as assinaturas `cifrao_familia_assessoria` (e, se um dia houver família no Investidor, `cifrao_familia_investidor`), com o preço de 1/3.
- No RevenueCat: direitos `familia_completo` / `familia_investidor` ligados a esses produtos, num offering chamado `familia` (o app lê `offerings.all.familia`). Outros ids: `CFG.loja.produtosFamilia`.
- O webhook (`supabase/functions/loja`) grava a compra como origem `loja_familia`. O banco só a conta enquanto a pessoa estiver numa família e quem convidou pagar o plano por uma origem própria. Se quem convidou parar, o membro cai na hora e o app mostra "Plano da família pausado", pedindo para cancelar na loja.
- No site (sem cobrança automática), o membro pede a ativação ao assessor pelo WhatsApp e o consultor escolhe "Assessoria (família, 1/3)" em Clientes (origem `manual_familia`).
