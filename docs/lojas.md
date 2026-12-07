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
   - `cifrao_investidor_mensal` (Investidor)
   - `cifrao_assessoria_mensal` (Assessoria)
3. **RevenueCat** (grátis até US$ 2.500/mês de receita): crie o projeto, ligue as duas lojas e crie:
   - os direitos (entitlements) `investidor` e `completo`, cada um com o seu produto;
   - uma oferta (offering) padrão com os dois produtos.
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
