# Servidor MCP do Geo-Explorer

## O que é

**MCP** (Model Context Protocol) é um padrão que permite a uma ferramenta (uma IDE, um assistente de IA) descobrir e chamar "ferramentas" oferecidas por outro programa. O Geo-Explorer faz o papel de **servidor**: ele diz quais ferramentas tem e responde quando alguém as chama.

## Ferramentas oferecidas

| Ferramenta | Parâmetros | O que devolve |
|------------|------------|---------------|
| `listar_trilhas` | nenhum | Lista das tecnologias disponíveis |
| `trilha` | `tecnologia`, `nivel` (opcional) | Plano de estudos |
| `desafio` | `tecnologia`, `nivel`, `numero` (opcional) | Um desafio de código |
| `certificado` | `nome`, `tecnologia`, `nivel` | Texto do certificado fictício |

Quando a entrada é inválida (por exemplo, uma tecnologia que não existe), a ferramenta responde com `isError: true` e uma mensagem explicando, e o servidor continua funcionando.

## Como iniciar

```bash
npm install
npm run mcp
```

O programa fica parado, esperando um cliente. Isso é normal: ele conversa pela entrada e saída padrão (stdio). A mensagem "Servidor MCP Geo-Explorer iniciado" aparece no `stderr`, que é de propósito, porque o `stdout` é o canal do protocolo.

## Como configurar em uma ferramenta cliente

A maioria dos clientes MCP usa um arquivo de configuração parecido com este. Troque o caminho pelo caminho completo do projeto no seu computador:

```json
{
  "mcpServers": {
    "geo-explorer": {
      "command": "node",
      "args": ["C:/caminho/completo/geo-explorer/src/mcp-server.js"]
    }
  }
}
```

> O nome do arquivo e o lugar onde ele fica mudam de ferramenta para ferramenta. Confira na documentação do seu cliente (por exemplo, a IDE que você usa) onde cadastrar um servidor MCP local.

## Como testar sem nenhum cliente

O arquivo `test/mcp.test.js` cria um cliente de teste, conecta ao servidor e chama cada ferramenta:

```bash
npm test
```

## Como funciona por dentro

1. `src/mcp/servidor.js` cria o servidor e registra as ferramentas com `registerTool`, definindo os parâmetros com a biblioteca `zod`;
2. cada ferramenta chama a **mesma função** que a CLI usa (`gerarTrilha`, `gerarDesafio`, `gerarCertificado`);
3. `src/mcp-server.js` liga o servidor ao stdio.

Por isso, qualquer melhoria nos comandos aparece automaticamente na CLI e no MCP.
