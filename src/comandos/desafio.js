// comandos/desafio.js
// Comando "desafio": sorteia um desafio de código de acordo com
// a tecnologia e o nível informados.

import { buscarTrilha, validarNivel, NOMES_NIVEIS } from "../dados.js";
import { ErroGeoExplorer } from "../util.js";

// Opções:
//  - indice: escolhe o desafio pela posição (1, 2, ...). Útil para testar.
//  - aleatorio: função que devolve um número entre 0 e 1 (padrão: Math.random).
export function gerarDesafio(tecnologia, nivel, opcoes = {}, trilhas) {
  const { indice, aleatorio = Math.random } = opcoes;

  const trilha = buscarTrilha(tecnologia, trilhas);
  const nivelValido = validarNivel(nivel);
  const desafios = trilha.niveis[nivelValido].desafios;

  let posicao;

  if (indice !== undefined) {
    // O usuário conta a partir do 1, mas o array começa no 0
    posicao = Number(indice) - 1;

    if (!Number.isInteger(posicao) || posicao < 0 || posicao >= desafios.length) {
      throw new ErroGeoExplorer(
        `Número de desafio inválido. Para ${trilha.nome} ${NOMES_NIVEIS[nivelValido]}, use de 1 a ${desafios.length}.`
      );
    }
  } else {
    posicao = Math.floor(aleatorio() * desafios.length);
  }

  const desafio = desafios[posicao];

  return [
    `DESAFIO: ${desafio.titulo}`,
    `Tecnologia: ${trilha.nome} | Nível: ${NOMES_NIVEIS[nivelValido]}`,
    "",
    "Enunciado:",
    `  ${desafio.enunciado}`,
    "",
    `Dica: ${desafio.dica}`,
  ].join("\n");
}
