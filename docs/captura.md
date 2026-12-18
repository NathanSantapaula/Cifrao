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

## iPhone (Atalhos)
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
