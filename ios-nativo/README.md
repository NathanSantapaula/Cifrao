# Cifrão nativo (SwiftUI)

Interface do iPhone em SwiftUI. Os cálculos continuam no motor do site (`src/nucleo/engine.js`), rodando no JavaScriptCore por `Cifrao/Ponte/ponte.js` (testada em `tests/ponte.test.js`, que já entra no `npm test`).

## Rodar (precisa de um Mac com Xcode 16+)

```
brew install xcodegen
cd ios-nativo && xcodegen
open Cifrao.xcodeproj
```

## Feito
- Abas e navegação do sistema (`TabView`, `NavigationStack`), Início com patrimônio, mês, investimentos, contas e gastos por área, período no menu do topo, olho oculto, haptic ao trocar o mês. Dados de demonstração (`Recursos/demo.json`, gerado do `demo.js`).

## Próximas etapas
1. Login e dados reais (supabase-swift, tabelas `perfis` e `planos`).
2. Gastos, Investir e Perfil.
3. Formulários (novo gasto, aporte) gravando no mesmo formato do site.
4. Compras (RevenueCat), captura e Open Finance.
5. Trocar o bundle id para `br.com.cifrao.app` ao substituir o app da loja.
