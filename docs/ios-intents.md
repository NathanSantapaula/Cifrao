# Siri, Atalhos e Central de Controle (iPhone)

- **Siri/Atalhos**: `AnotarGastoIntent` + `CifraoAtalhos` no fim de `ios/App/App/SceneDelegate.swift` (iOS 16+). Frases: "Anotar gasto no Cifrão", "Novo gasto no Cifrão". Abre o app e chama `Nativo.atalho("gasto")`, o mesmo do atalho do ícone.
- **Central de Controle / botão de Ação**: `NovoGastoControle` em `ios/CifraoWidget/CifraoWidget.swift` (iOS 18+), abre `cifrao://abrir/gasto`.
- **Registrar compra** (iOS 17+): `RegistrarCompraIntent` em `ios/CifraoWidget/CifraoIlha.swift`, para a automação Transação; veja `docs/captura.md`.

## Testar no Mac
1. `npm run app:sync` e abra `ios/App/App.xcworkspace` no Xcode 16+.
2. Rode o alvo App num iPhone (iOS 16+; Central de Controle pede iOS 18).
3. App Atalhos › procure "Cifrão": deve aparecer "Anotar gasto". Toque: abre o formulário de gasto.
4. Diga "E aí Siri, anotar gasto no Cifrão" (Siri em português). Com o app fechado, também deve abrir o formulário.
5. Central de Controle › editar › Adicionar controle › Cifrão › Novo gasto. Toque: abre o formulário.
6. Se as frases não aparecerem, apague o app, instale de novo (o iOS indexa os App Shortcuts na instalação).
