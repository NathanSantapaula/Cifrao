# Anotar gastos sozinho (captura pelo celular)

Tela no App: Perfil › **Anotar gastos sozinho** (`src/app/anotar.js`, tela `anotar`). Também abre pela faixa no topo de Gastos, pela trilha de primeiros passos, pelo aviso "Gasto para anotar" do Android e por Contas conectadas.

## Android (automático)
1. O cliente toca em **Ligar agora** → o app pede a permissão de avisos (Android 13+) e abre **Acesso a notificações**.
2. Liga o Cifrão. Ao voltar, o app confere (`Captura.estado`) e avisa "Pronto".
3. A cada compra, o `CapturaService` guarda o aviso do app do banco; com o app fechado aparece "R$ X no <banco> · Anotar no Cifrão?" com **Anotar** e **Ignorar** (`GastoAviso`). Anotar já confirma o gasto ao abrir o app; tocar no aviso abre a tela `anotar`.

Teste no emulador (depois de ligar o acesso):
```bash
adb shell cmd notification post -S bigtext -t "Nubank" teste "Compra de R$ 58,90 APROVADA em IFOOD *RESTAURANTE para o cartão com final 1234."
```
Obs.: o `cmd notification post` publica como o pacote `com.android.shell`, que não é banco; para o teste, o serviço também aceita esse pacote só em build de depuração (`BuildConfig.DEBUG`).

## iPhone, iOS 17 ou depois: a compra na Ilha Dinâmica
A automação **Transação** chama a ação **Registrar compra** do Cifrão (`RegistrarCompraIntent`, em `ios/CifraoWidget/CifraoIlha.swift`), sem abrir o app: o gasto entra na fila do App Group (`compras`) e aparece na ilha (ou na tela bloqueada, sem ilha) com quanto ainda cabe hoje e o botão **Confirmar**. Ao abrir, o app lê a fila (`nativoCompras`, em `nativo.js`): a confirmada entra nos gastos e a outra vai para A confirmar.
- "Ainda cabem hoje" = a parte do dia no que resta do mês, menos o que já saiu hoje (`Compras.cabeHoje`; o app manda `dia` e `hoje` junto dos dados do widget). Sem limite nem renda, a frase vira "Confirme para anotar".
- O olho fechado do widget vale na ilha.
- Uma compra por vez na ilha; ela sai ao confirmar, ao abrir o app, com a compra seguinte ou, pela regra da Apple, em até 8 horas.
- Precisa do App Group e do App ID do widget na conta Apple Developer, como o widget.
- **Falta ver num iPhone**: se o Atalhos entrega Quantia, Comerciante e Cartão como texto, e se ela abre grande sozinha na chegada. No simulador: `-compraTeste` (prints `5-compra-*` do CI).

## iPhone com iOS 16 ou anterior (Atalhos)
A Apple não deixa app ler notificações. O caminho é a automação **Transação** do app Atalhos (compras com Apple Pay), que abre `cifrao://capturar?valor=&loja=&cartao=`. O guia está na tela, com o endereço para copiar e o botão "Abrir o Atalhos".

### Atalho pronto (opcional, Nathan cria uma vez)
Automação não pode ser compartilhada; atalho pode. Com um atalho pronto o cliente só cria a automação e escolhe "Executar atalho".
1. No iPhone, app Atalhos › **+** › nome **Anotar no Cifrão**.
2. Toque no (i) e ligue **Mostrar na Folha de Compartilhamento** não é preciso; em **Receber**, deixe a entrada do atalho.
3. Adicione a ação **Abrir URLs** com: `cifrao://capturar?valor=` + variável **Entrada do Atalho › Quantia** + `&loja=` + **Comerciante** + `&cartao=` + **Cartão**.
4. Compartilhar › **Copiar link do iCloud**.
5. Coloque o link em `config.js`: `capAtalhoUrl: 'https://www.icloud.com/shortcuts/...'`. A tela passa a mostrar "Baixar o atalho pronto".

### Só dá para testar num iPhone de verdade
- A automação Transação (simulador não tem Carteira/Apple Pay).
- Se o Atalhos codifica espaços da loja na URL (ex.: "PADARIA SOL"). Se não codificar, use a ação **Codificar URL** antes de Abrir URLs.
- O nome das variáveis em português (Quantia, Comerciante, Cartão) na versão do iOS do cliente.

Testado no navegador: o link `cifrao://capturar?valor=R%24%2023%2C50&loja=PADARIA%20SOL&cartao=Nubank` (mesma leitura de `?capturar=1&...` no site) entra na caixa como R$ 23,50, PADARIA SOL, Nubank.
