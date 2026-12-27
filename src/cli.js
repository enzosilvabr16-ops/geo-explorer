#!/usr/bin/env node
// cli.js
// Interface de linha de comando do Geo-Explorer.
//
// Exemplos:
//   node src/cli.js trilha java iniciante
//   node src/cli.js desafio python intermediario
//   node src/cli.js certificado "Ana Souza" javascript avancado

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { carregarTrilhas } from "./dados.js";
import { gerarTrilha } from "./comandos/trilha.js";
import { gerarDesafio } from "./comandos/desafio.js";
import { gerarCertificado } from "./comandos/certificado.js";
import { ErroGeoExplorer } from "./util.js";

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));
const PASTA_SAIDA = path.join(pastaAtual, "..", "output");

const AJUDA = `Geo-Explorer: trilhas de aprendizagem fictícias

Uso:
  node src/cli.js listar
  node src/cli.js trilha <tecnologia> [nivel]
  node src/cli.js desafio <tecnologia> <nivel> [numero]
  node src/cli.js certificado "<nome completo>" <tecnologia> <nivel>
  node src/cli.js ajuda

Níveis: iniciante, intermediario, avancado

Exemplos:
  node src/cli.js trilha java iniciante
  node src/cli.js desafio python intermediario
  node src/cli.js certificado "Ana Souza" javascript avancado`;

// Recebe a lista de argumentos e devolve o texto que deve ser mostrado
export function executar(args) {
  const [comando, ...resto] = args;

  switch (comando) {
    case "listar": {
      const linhas = carregarTrilhas().map((t) => `- ${t.id}: ${t.descricao}`);
      return "Trilhas disponíveis:\n" + linhas.join("\n");
    }

    case "trilha":
      return gerarTrilha(resto[0], resto[1]);

    case "desafio":
      return gerarDesafio(resto[0], resto[1], { indice: resto[2] });

    case "certificado": {
      const resultado = gerarCertificado({
        nome: resto[0],
        tecnologia: resto[1],
        nivel: resto[2],
      });

      // Salva o certificado em um arquivo dentro da pasta output/
      mkdirSync(PASTA_SAIDA, { recursive: true });
      const caminho = path.join(PASTA_SAIDA, resultado.nomeArquivo);
      writeFileSync(caminho, resultado.texto + "\n", "utf-8");

      return `${resultado.texto}\n\nArquivo salvo em: output/${resultado.nomeArquivo}`;
    }

    case undefined:
    case "ajuda":
    case "--help":
    case "-h":
      return AJUDA;

    default:
      throw new ErroGeoExplorer(
        `Comando "${comando}" não existe. Use: listar, trilha, desafio, certificado ou ajuda.`
      );
  }
}

// Só roda quando o arquivo é executado direto (e não quando é importado nos testes)
const executadoDiretamente = process.argv[1] === fileURLToPath(import.meta.url);

if (executadoDiretamente) {
  try {
    console.log(executar(process.argv.slice(2)));
  } catch (erro) {
    if (erro instanceof ErroGeoExplorer) {
      console.error(`Erro: ${erro.message}`);
      process.exit(1);
    }
    throw erro; // erro inesperado: mostra completo para facilitar a correção
  }
}
