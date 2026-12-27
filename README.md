# Geo-Explorer

Projeto do desafio **Geo-Explorer** da **DIO**. É uma ferramenta de linha de comando, feita em **Node.js**, para explorar **trilhas de aprendizagem fictícias**: consultar um plano de estudos, receber um desafio de código e gerar um certificado de mentirinha. Os mesmos comandos também ficam disponíveis para outras ferramentas por meio de um **servidor MCP**.

> Todos os dados (trilhas, módulos, cargas horárias) são \*\*fictícios\*\* e o certificado \*\*não tem valor oficial\*\*. É um projeto de estudo.

!\[Comandos funcionando](docs/print-execucao.png)

## O que é o Geo-Explorer

São três comandos principais:

|Comando|O que faz|
|-|-|
|`trilha`|Mostra o plano de estudos (módulos, tópicos e carga horária) de uma tecnologia|
|`desafio`|Gera um desafio de código de acordo com a tecnologia e o nível|
|`certificado`|Cria um certificado fictício para uma trilha concluída|

Existe também o comando `listar`, que mostra as trilhas disponíveis.

**Trilhas da base:** Java, JavaScript e Python, cada uma com três níveis (iniciante, intermediário e avançado). Todas ficam em [`data/trilhas.json`](data/trilhas.json).

## Como executar

**Requisitos:** [Node.js](https://nodejs.org) 20 ou mais novo. Para conferir: `node -v`.

```bash
# 1. Baixar o projeto
git clone https://github.com/enzosilvabr16-ops/geo-explorer.git
cd geo-explorer

# 2. Instalar as dependências
npm install

# 3. Testar se funciona
node src/cli.js listar
```

> No Windows, se o PowerShell bloquear o `npm` com a mensagem "a execução de scripts foi desabilitada neste sistema", rode uma vez `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, ou use `npm.cmd` no lugar de `npm`.

## Como usar os comandos

```bash
# Ver as trilhas disponíveis
node src/cli.js listar

# Trilha: plano de estudos de um nível (ou dos três, se não informar o nível)
node src/cli.js trilha java iniciante
node src/cli.js trilha python

# Desafio: sorteia um desafio (ou escolhe pelo número)
node src/cli.js desafio javascript intermediario
node src/cli.js desafio java iniciante 2

# Certificado: gera o texto e salva um arquivo em output/
node src/cli.js certificado "Ana Souza" python avancado
```

Detalhes úteis:

* **Tecnologias:** `java`, `javascript` (ou `js`) e `python` (ou `py`);
* **Níveis:** `iniciante`, `intermediario` e `avancado` (com ou sem acento, maiúsculas ou minúsculas);
* O nome no certificado vai entre aspas;
* Se algo estiver errado, o programa explica o que fazer, por exemplo:

```
$ node src/cli.js trilha rust
Erro: Tecnologia "rust" não encontrada. Opções: java, javascript, python.
```

Exemplo de saída do `trilha`:

```
TRILHA: Java - Iniciante
Carga horária: 40h

Módulos:
  1. Primeiros passos
     - Instalar o JDK
     - Estrutura de um programa Java
     - Variáveis e tipos de dados
  ...
```

Você também pode usar os atalhos do npm: `npm start -- trilha java iniciante`.

## Servidor MCP

O **MCP** (Model Context Protocol) é uma forma de outras ferramentas, como uma IDE ou um assistente de IA, usarem os comandos do projeto. Aqui, cada comando vira uma ferramenta: `listar\_trilhas`, `trilha`, `desafio` e `certificado`.

```bash
npm run mcp
```

O servidor conversa pela entrada e saída padrão (stdio) e fica aguardando um cliente conectar. Para configurar uma ferramenta que use o servidor, veja [`docs/mcp.md`](docs/mcp.md).

## Como executar os testes

```bash
npm test
```

!\[Testes passando](docs/print-test.png)

São **32 testes automatizados** (com o `node:test`, que já vem no Node, sem biblioteca extra). Eles cobrem:

* a leitura e a validação da base de dados;
* os três comandos, incluindo os casos de erro;
* a CLI rodando de verdade (códigos de saída e mensagens);
* o servidor MCP, com um cliente chamando cada ferramenta.

## Estrutura do projeto

```
geo-explorer/
├── data/
│   └── trilhas.json          # base fictícia de trilhas
├── src/
│   ├── cli.js                # interface de linha de comando
│   ├── dados.js              # leitura da base e validações
│   ├── util.js               # funções auxiliares e erro próprio
│   ├── comandos/
│   │   ├── trilha.js
│   │   ├── desafio.js
│   │   └── certificado.js
│   ├── mcp/servidor.js       # definição das ferramentas MCP
│   └── mcp-server.js         # inicia o servidor MCP (stdio)
├── test/                     # testes automatizados
├── docs/                     # documentação extra e prints
└── output/                   # certificados gerados (não vão para o GitHub)
```

Os comandos ficam em arquivos separados da CLI e do MCP. Assim, a mesma lógica é usada pelos dois, e os testes não dependem do terminal.

## Melhorias que realizei

Além do fluxo principal pedido no desafio:

* **Entrada flexível:** aceita maiúsculas, acentos e apelidos (`js`, `py`), então `Intermediário` e `intermediario` funcionam;
* **Mensagens de erro amigáveis**, que sempre dizem quais são as opções válidas;
* **Comando `listar`**, para descobrir as trilhas disponíveis;
* **Desafio por número**, além do sorteio, para repetir o mesmo desafio;
* **Código de verificação** no certificado, que é sempre o mesmo para a mesma pessoa, trilha e nível;
* **Certificado salvo em arquivo** na pasta `output/`, com o nome já tratado (sem espaços e acentos);
* **Testes** da CLI e do MCP, além dos testes dos comandos.

## Como usei IA neste projeto

Usei o Claude para gerar a primeira versão dos arquivos. Depois li o código, rodei os comandos e os testes no meu computador e conferi o resultado.

## O que aprendi

* **O que é um servidor MCP:** uma forma de outras ferramentas chamarem os comandos do meu projeto;
* **Por que separar a lógica dos comandos da CLI e do MCP:** a mesma função serve para os dois e fica mais fácil de testar;
* **Para que servem os testes automatizados:** vi na prática para que servem. Eles conferem se tudo continua funcionando, e rodei os 32 testes com todos passando;
* **O que foi mais difícil:** rodar o projeto no Windows. O PowerShell bloqueou o `npm` por causa da política de execução de scripts, e eu estava na pasta errada do projeto. Resolvi liberando os scripts para o meu usuário e entrando na pasta certa.

## Aviso

O projeto usa dados fictícios. O certificado é apenas ilustrativo e não deve ser usado como comprovante de nada. Não coloque senhas, tokens ou outros dados privados no repositório.

