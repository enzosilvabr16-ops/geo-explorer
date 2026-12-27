# Como o Geo-Explorer funciona

## Fluxo de um comando

```
usuário  →  cli.js  →  comandos/trilha.js  →  dados.js  →  data/trilhas.json
                                    ↓
                               texto na tela
```

O servidor MCP segue o mesmo caminho, trocando o `cli.js` por `mcp/servidor.js`.

## Responsabilidade de cada arquivo

| Arquivo | Responsabilidade |
|---------|------------------|
| `data/trilhas.json` | Guarda os dados fictícios. Para criar uma trilha nova, basta editar este arquivo |
| `src/dados.js` | Lê o JSON, procura a trilha e valida o nível |
| `src/util.js` | `normalizar` (tira acento e maiúscula) e o erro próprio do projeto |
| `src/comandos/*.js` | Uma função por comando; recebem dados e devolvem texto |
| `src/cli.js` | Lê os argumentos do terminal e mostra o resultado |
| `src/mcp/servidor.js` | Registra os comandos como ferramentas MCP |
| `src/mcp-server.js` | Inicia o servidor MCP |

## Decisões de projeto

**Dados separados do código.** As trilhas ficam em um JSON. Assim, adicionar uma tecnologia não exige mexer em nenhuma função, e o teste `toda trilha tem os três níveis...` avisa se algo ficar faltando.

**Comandos devolvem texto, não imprimem.** Cada função retorna uma string. Isso facilita testar (basta comparar o texto) e reaproveitar na CLI e no MCP.

**Erro próprio (`ErroGeoExplorer`).** Erros de uso (tecnologia errada, nome curto demais) são mostrados de forma amigável. Erros inesperados continuam aparecendo completos, para ajudar a achar bugs.

**Sorteio testável.** A função `gerarDesafio` recebe a função de aleatório como parâmetro. Nos testes, passamos uma função fixa e o resultado deixa de ser imprevisível.

**Código do certificado.** É gerado com SHA-256 a partir do nome, da trilha e do nível. É só um identificador ilustrativo: o certificado é fictício e não tem valor de verificação.

**Limites do projeto.** Não há banco de dados, login nem internet. Tudo roda localmente com os dados do JSON.

## Como adicionar uma trilha nova

1. Abra `data/trilhas.json`;
2. Copie o bloco de uma trilha existente e mude `id`, `nome`, `descricao` e `apelidos`;
3. Preencha os três níveis (`iniciante`, `intermediario`, `avancado`), cada um com `cargaHoraria`, `modulos` e `desafios`;
4. Rode `npm test`. O teste da base confere se todos os níveis têm módulos e desafios.
