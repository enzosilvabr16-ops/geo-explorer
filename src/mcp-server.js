#!/usr/bin/env node
// mcp-server.js
// Ponto de entrada do servidor MCP. Ele conversa com o cliente (IDE, assistente
// de IA...) pela entrada e saída padrão (stdio).
//
// ATENÇÃO: em um servidor stdio, não use console.log para mensagens soltas,
// porque a saída padrão é o canal do protocolo. Para logs, use console.error.

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { criarServidor } from "./mcp/servidor.js";

const servidor = criarServidor();
await servidor.connect(new StdioServerTransport());
console.error("Servidor MCP Geo-Explorer iniciado (stdio).");
