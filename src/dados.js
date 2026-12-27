// dados.js
// Responsável por ler a base de trilhas (data/trilhas.json) e por
// validar a tecnologia e o nível que a pessoa digitou.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ErroGeoExplorer, normalizar } from "./util.js";

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));
const CAMINHO_PADRAO = path.join(pastaAtual, "..", "data", "trilhas.json");

// Os três níveis que existem no projeto, em ordem
export const NIVEIS = ["iniciante", "intermediario", "avancado"];

// Nomes bonitos (com acento) para mostrar na tela
export const NOMES_NIVEIS = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};

// Lê o arquivo JSON e devolve a lista de trilhas
export function carregarTrilhas(caminho = CAMINHO_PADRAO) {
  const conteudo = readFileSync(caminho, "utf-8");
  return JSON.parse(conteudo).trilhas;
}

// Procura uma trilha pelo id ("java") ou por apelido ("js").
// Se não achar, lança um erro dizendo quais opções existem.
export function buscarTrilha(tecnologia, trilhas = carregarTrilhas()) {
  const procurado = normalizar(tecnologia);

  if (procurado === "") {
    throw new ErroGeoExplorer(
      `Informe a tecnologia. Opções: ${listarIds(trilhas)}.`
    );
  }

  const trilha = trilhas.find(
    (t) => t.id === procurado || t.apelidos.map(normalizar).includes(procurado)
  );

  if (!trilha) {
    throw new ErroGeoExplorer(
      `Tecnologia "${tecnologia}" não encontrada. Opções: ${listarIds(trilhas)}.`
    );
  }

  return trilha;
}

// Confere se o nível é válido e devolve ele "limpo" (sem acento, minúsculo)
export function validarNivel(nivel) {
  const limpo = normalizar(nivel);

  if (!NIVEIS.includes(limpo)) {
    throw new ErroGeoExplorer(
      `Nível "${nivel}" inválido. Opções: ${NIVEIS.join(", ")}.`
    );
  }

  return limpo;
}

// Monta um texto como "java, javascript, python"
export function listarIds(trilhas = carregarTrilhas()) {
  return trilhas.map((t) => t.id).join(", ");
}
