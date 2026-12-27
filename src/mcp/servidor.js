// mcp/servidor.js
// Monta o servidor MCP do Geo-Explorer.
// MCP (Model Context Protocol) é uma forma de outras ferramentas (como um
// assistente de IA ou uma IDE) chamarem os comandos do projeto.
// Aqui cada comando vira uma "tool" (ferramenta).

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { gerarTrilha } from "../comandos/trilha.js";
import { gerarDesafio } from "../comandos/desafio.js";
import { gerarCertificado } from "../comandos/certificado.js";
import { carregarTrilhas } from "../dados.js";
import { ErroGeoExplorer } from "../util.js";

// Executa uma função e devolve o resultado no formato que o MCP espera.
// Se der um erro "esperado" (ex.: tecnologia inválida), avisa com isError.
function responder(funcao) {
  try {
    return { content: [{ type: "text", text: funcao() }] };
  } catch (erro) {
    if (erro instanceof ErroGeoExplorer) {
      return { content: [{ type: "text", text: `Erro: ${erro.message}` }], isError: true };
    }
    throw erro;
  }
}

export function criarServidor() {
  const servidor = new McpServer({ name: "geo-explorer", version: "1.0.0" });

  servidor.registerTool(
    "listar_trilhas",
    {
      title: "Listar trilhas",
      description: "Lista as tecnologias que têm trilha de aprendizagem no Geo-Explorer.",
      inputSchema: {},
    },
    async () =>
      responder(() =>
        carregarTrilhas()
          .map((t) => `- ${t.id}: ${t.descricao}`)
          .join("\n")
      )
  );

  servidor.registerTool(
    "trilha",
    {
      title: "Trilha de estudos",
      description:
        "Mostra o plano de estudos (módulos e carga horária) de uma tecnologia. Se o nível não for informado, mostra os três níveis.",
      inputSchema: {
        tecnologia: z.string().describe("Tecnologia: java, javascript ou python"),
        nivel: z.string().optional().describe("Nível: iniciante, intermediario ou avancado"),
      },
    },
    async ({ tecnologia, nivel }) => responder(() => gerarTrilha(tecnologia, nivel))
  );

  servidor.registerTool(
    "desafio",
    {
      title: "Desafio de código",
      description: "Gera um desafio de código de acordo com a tecnologia e o nível.",
      inputSchema: {
        tecnologia: z.string().describe("Tecnologia: java, javascript ou python"),
        nivel: z.string().describe("Nível: iniciante, intermediario ou avancado"),
        numero: z.number().int().optional().describe("Número do desafio (opcional). Sem ele, sorteia um."),
      },
    },
    async ({ tecnologia, nivel, numero }) =>
      responder(() => gerarDesafio(tecnologia, nivel, { indice: numero }))
  );

  servidor.registerTool(
    "certificado",
    {
      title: "Certificado fictício",
      description: "Cria um certificado fictício (sem valor oficial) para uma trilha concluída.",
      inputSchema: {
        nome: z.string().describe("Nome completo da pessoa"),
        tecnologia: z.string().describe("Tecnologia: java, javascript ou python"),
        nivel: z.string().describe("Nível: iniciante, intermediario ou avancado"),
      },
    },
    async ({ nome, tecnologia, nivel }) =>
      responder(() => gerarCertificado({ nome, tecnologia, nivel }).texto)
  );

  return servidor;
}
