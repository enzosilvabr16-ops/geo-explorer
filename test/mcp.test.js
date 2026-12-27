// Teste do servidor MCP: conecta um cliente de verdade ao servidor (em memória)
// e chama as ferramentas, como uma IDE ou um assistente de IA faria.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { criarServidor } from "../src/mcp/servidor.js";

// Cria servidor + cliente ligados entre si
async function conectar() {
  const [transporteCliente, transporteServidor] = InMemoryTransport.createLinkedPair();
  const servidor = criarServidor();
  const cliente = new Client({ name: "teste", version: "1.0.0" });
  await servidor.connect(transporteServidor);
  await cliente.connect(transporteCliente);
  return { cliente, servidor };
}

test("mcp: expõe as quatro ferramentas", async () => {
  const { cliente } = await conectar();
  const { tools } = await cliente.listTools();
  const nomes = tools.map((t) => t.name).sort();
  assert.deepEqual(nomes, ["certificado", "desafio", "listar_trilhas", "trilha"]);
  await cliente.close();
});

test("mcp: ferramenta 'trilha' devolve o plano de estudos", async () => {
  const { cliente } = await conectar();
  const r = await cliente.callTool({
    name: "trilha",
    arguments: { tecnologia: "java", nivel: "iniciante" },
  });
  assert.ok(!r.isError);
  assert.match(r.content[0].text, /TRILHA: Java - Iniciante/);
  await cliente.close();
});

test("mcp: ferramenta 'desafio' aceita o número do desafio", async () => {
  const { cliente } = await conectar();
  const r = await cliente.callTool({
    name: "desafio",
    arguments: { tecnologia: "js", nivel: "iniciante", numero: 2 },
  });
  assert.match(r.content[0].text, /FizzBuzz/);
  await cliente.close();
});

test("mcp: ferramenta 'certificado' gera o texto do certificado", async () => {
  const { cliente } = await conectar();
  const r = await cliente.callTool({
    name: "certificado",
    arguments: { nome: "Ana Souza", tecnologia: "python", nivel: "avancado" },
  });
  assert.match(r.content[0].text, /ANA SOUZA/);
  assert.match(r.content[0].text, /Python - Avançado/);
  await cliente.close();
});

test("mcp: entrada inválida volta como erro (isError), sem derrubar o servidor", async () => {
  const { cliente } = await conectar();
  const r = await cliente.callTool({
    name: "trilha",
    arguments: { tecnologia: "rust" },
  });
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /não encontrada/);

  // O servidor continua funcionando depois do erro
  const ok = await cliente.callTool({ name: "listar_trilhas", arguments: {} });
  assert.match(ok.content[0].text, /python/);
  await cliente.close();
});
