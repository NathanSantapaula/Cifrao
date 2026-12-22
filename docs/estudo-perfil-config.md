# Estudo: Perfil e Configurações (App)

Data: 22/12/2026, versão `20261229z`. Telas abertas no navegador do app a 390 × 844, no tema claro e algumas no escuro, no modo demonstração.

## 1. Mapa atual

```
Perfil (aba)
├─ topo azul: fechar (X), sino de avisos, "?" de dúvidas, foto com câmera, bolha do Globo, nome
├─ Dados pessoais ............ formulário: Sobre você, Contato, Sua conta (plano, desde)
├─ Família ................... pessoas, dois jeitos de usar, contas juntas
├─ Perfil de investidor ...... teste ou resultado + carteira x perfil
├─ Planejamento .............. 4.800 px de tela (ver item 3.2)
├─ Anotar gastos sozinho ..... captura pelo celular
├─ Configurações
│   ├─ Modo claro/escuro (chave sol e lua)
│   ├─ Personalização: Seu Cifrão · Barra de navegação · Aparência · Ícone do app · Idioma
│   ├─ Alertas: Notificações
│   ├─ Privacidade e segurança: Privacidade · Segurança
│   ├─ Conexões: Outras contas
│   └─ Sobre o app: Novidades
├─ Cartão "Seu plano"
└─ Sair
```

Código: `basPerfil` (app.js:803), `basTelaPerfil` (1926), `basTelaPerfilInv` (1904), `basTelaConfig*` (4577 a 4766), `basTelaPlanejamento` (4480 e `plano.js`), `basTelaSeuCif` (`seu-cifrao.js`), `basTelaConexoes` (`conexoes.js`), `basTelaFamilia` (`familia.js`).

## 2. Problemas que valem para todas as telas

1. **Três jeitos de cabeçalho.**
   - Dados pessoais, Família, Perfil de investidor, Planejamento e Anotar: pílula "Voltar" e título grande embaixo.
   - Configurações e todas as subtelas: seta redonda e título pequeno na mesma linha, com uma frase solta embaixo.
   - Perfil: X, sino e "?" sobre o topo azul.
2. **Dois níveis de profundidade sem diferença visual.** Perfil → Configurações → Aparência → folha de cores: quatro níveis, e nada mostra em que nível você está.
3. **Cabeçalhos de seção em excesso.** Configurações tem 6 grupos para 11 itens; vários grupos têm um item só (Alertas, Conexões, Sobre o app).
4. **Ícones coloridos sem regra.** Cada linha tem uma cor própria (laranja, azul, roxo, verde...) que não significa nada; em Notificações e Barra as cores mudam de novo.
5. **Frase de apoio sem função.** "Deixe o Cifrão com a sua cara", "Quem entra na sua conta e como" ficam soltas sob o título e repetem o que a lista já diz.
6. **Heróis decorativos que ocupam a primeira dobra:** Idioma ("Olá" quase invisível no claro), Privacidade e Segurança (cartão com frase genérica), Aparência (prévia quebrada no claro).

## 3. Tela por tela

### 3.1 Perfil (aba)
- O cartão de membro, a saúde financeira, a cor do app e a escolha de voz **não aparecem mais**, mas ainda são calculados em `basPerfil` (`membro`, `conq`, `cores`, `temas`, `vozes`, `modo`): código morto.
- **A bolha do Globo** flutua sozinha à esquerda da foto, sem nome, e parece um enfeite.
- **O topo azul** tem só a foto e o nome. Falta o e-mail, que no demo não aparece, e falta qualquer número.
- **"Sair"** aparece aqui e de novo em Segurança.
- **A lista mistura três tipos de coisa:**
  - quem você é: Dados pessoais, Perfil de investidor e Família;
  - o seu dinheiro: Planejamento;
  - o app: Anotar gastos e Configurações.
- **O cartão "Seu plano"** é o maior bloco da tela, maior que a lista inteira.

### 3.2 Planejamento (o maior problema)
- **4.800 px de altura,** cerca de 6 telas de celular.
- **Repete o que já existe em outras abas:** Entradas do mês, Contas do mês, Sonhos, Saúde financeira, Resumo do mês, Retrospectiva e Assistente.
- **"Minhas instituições"** é uma grade de cerca de 60 bancos, quase 3 telas sozinha, sem busca.
- O topo escuro "Comece pela renda" é um painel de Início dentro do Perfil.
- **O que é de fato planejamento** fica espalhado entre os blocos:
  - meta de investir;
  - limite de gastos;
  - limites por categoria;
  - meta do ano;
  - ano e ponto de partida.

### 3.3 Dados pessoais
- O formulário é correto, mas parece outra parte do app: títulos de seção pequenos e o botão Salvar azul no fim.
- "Sua conta" só tem o plano, que já aparece no Perfil.
- "Como prefere ser chamado" e "Nome completo" são dois campos para quase a mesma coisa.

### 3.4 Família
- O herói "Planejem juntos" ocupa meia tela antes da lista.
- "Dois jeitos de usar" explica o conceito no meio do caminho e logo depois vem um cartão escuro que repete "Contas juntas".

### 3.5 Perfil de investidor
- Sem teste feito, a tela tem só um cartão no topo e todo o resto vazio.
- O valor na lista do Perfil ("Fazer o teste") é bom e pode ser o modelo para as outras linhas.

### 3.6 Anotar gastos sozinho
- Está no Perfil, mas é uma configuração de captura. Também é acessada por Gastos.

### 3.7 Configurações (raiz)
- A chave de Modo escuro está aqui **e** o Tema também está em Aparência: são dois lugares para a mesma escolha.
- **"Ícone do app"** aparece aqui e de novo no fim de Aparência.
- "Seu Cifrão" tem como resumo "Assessor", que só faz sentido para quem já abriu a tela.
- **"Outras contas"** fica em Conexões, enquanto o Open Finance (Contas conectadas) fica em outro lugar.

### 3.8 Seu Cifrão
- Topo azul cheio, diferente de todas as outras Configurações, que agora são lisas.
- Os acessórios (Boina, Cartola, Gravata...) ficam em cartões grandes, dois por linha, com muito espaço vazio.

### 3.9 Barra de navegação
- A prévia da barra é boa.
- **As setas ↑ ↓** são pequenas e ficam ao lado do interruptor: é fácil tocar na errada.
- "Cifrão no meio" fica sozinho numa seção, desligado e esmaecido, sem dizer como liberar.

### 3.10 Aparência
- **Prévia quebrada no tema claro:** as barras somem e o rótulo "Entrou em novembro" não aparece.
- **Ordem da tela:** Tema, Cor do topo, Tamanho do texto, Leitura fácil, Estilo e Ícone do app. Ficam seis decisões numa página longa, misturando cor, texto e forma.
- A **cor de destaque do app** (`CORES_DESTAQUE`, ação `bas-cor`) não tem mais lugar em nenhuma tela.

### 3.11 Idioma
- **O "Olá" do herói** é azul-claro sobre branco e quase não se lê.
- São 3 idiomas, mas o herói ocupa mais espaço que a lista.

### 3.12 Notificações
- A prévia da tela de bloqueio é boa.
- **Com as notificações pausadas,** os avisos aparecem ligados e esmaecidos, o que confunde: parecem ligados, mas não chegam.
- "Toque" (vibração) é a única opção da seção e não tem relação com notificações.

### 3.13 Privacidade
- "Esconder valores" fica aqui e também no olho de toda tela, o que é bom; o resto da tela são só dois links.

### 3.14 Segurança
- **No demo,** a verificação em duas etapas some (só existe na nuvem) e a tela fica quase vazia.
- **"Excluir minha conta"** fica a um toque do "Sair", na mesma altura visual.

### 3.15 Outras contas
- É bonita, mas usa outro desenho: ilustração grande e grade de ícones, sem lista.

## 4. Proposta de estrutura

Princípio: **o Perfil é sobre você e o seu plano; Configurações é sobre o app.** Uma linha por decisão, com o valor atual à direita.

```
Perfil
├─ Cabeçalho: foto, nome, e-mail, plano (selo) — toque abre Dados pessoais
├─ Você
│   ├─ Dados pessoais
│   ├─ Perfil de investidor ........ "Moderado" / "Fazer o teste"
│   └─ Família ..................... rostos
├─ Seu plano financeiro
│   ├─ Metas ....................... "Investir R$ 3.500 · Gastar até R$ 9.500"
│   ├─ Limites por categoria ....... "3 de 9"
│   ├─ Minhas instituições ......... "4 marcadas" (tela própria, com busca)
│   └─ Ano e ponto de partida ...... "2026"
├─ Assinatura (cartão compacto: plano, status, 1 botão)
└─ Configurações

Configurações
├─ Aparência ...... Tema · Cor · Texto · Estilo · Ícone do app (uma tela, em seções curtas)
├─ Seu Cifrão ..... personalidade e acessórios
├─ Barra de navegação
├─ Notificações ... (vibração vai para Aparência ou Sons e vibração)
├─ Captura de gastos (Anotar gastos sozinho) · Contas conectadas · Outras contas
├─ Privacidade e segurança (uma tela só: esconder valores, 2FA, baixar dados, termos)
├─ Idioma
├─ Novidades · Sobre
└─ Sair  ·  Excluir conta (no fim, separado, dentro de Privacidade e segurança)
```

O que sai ou muda de lugar:
1. **Planejamento:** sai tudo que é de outra aba (sonhos, saúde, resumo, retrospectiva, assistente, entradas e contas do mês). Ficam só as metas, os limites, as instituições e o ano.
2. **Instituições:** ganham tela própria com busca, e as marcadas ficam primeiro.
3. **Modo escuro:** fica só dentro de Aparência. A chave de sol e lua vira o controle do Tema.
4. **Ícone do app:** fica num lugar só, dentro de Aparência.
5. **Privacidade e Segurança:** viram uma tela só, com Excluir conta no fim.
6. **Sair:** fica num lugar só, no fim de Configurações.
7. **Código morto em `basPerfil`:** sai. Fica decidir se a cor de destaque volta.

## 5. Padrão visual proposto (para todas as subtelas)

1. **Cabeçalho único:** "Voltar" à esquerda e título grande, sem frase solta embaixo.
2. **Lista agrupada** no jeito Ajustes do iPhone: grupos curtos, com o título do grupo só quando há 2 ou mais itens.
3. **Linha padrão:** ícone, nome, valor atual à direita e seta (ou interruptor). Os ícones ficam numa cor só, a da marca; só "Excluir conta" é vermelho.
4. **Herói só onde mostra algo que muda:** a prévia da barra, a prévia de Aparência e a tela de bloqueio de Notificações. Saem os heróis de Idioma, Privacidade e Segurança.
5. **Folha que sobe** (como o comprovante) para escolhas rápidas: cor, idioma e tema. Telas cheias só para o que tem várias seções.

## 6. Decisões que são suas

1. **A cor de destaque do app** volta, ou fica só a cor do topo?
2. **Cartão de membro e saúde financeira:** voltam ao Perfil ou ficam de fora de vez?
3. **"Anotar gastos sozinho":** vai para Configurações ou fica no Perfil?
4. **O Planejamento** fica dentro do Perfil ou vira uma tela fora dele?
5. **Seu Cifrão** mantém o topo azul cheio, como exceção, ou fica liso como as outras?
