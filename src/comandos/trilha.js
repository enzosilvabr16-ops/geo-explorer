// comandos/trilha.js
// Comando "trilha": mostra o plano de estudos de uma tecnologia.

import { buscarTrilha, validarNivel, NIVEIS, NOMES_NIVEIS } from "../dados.js";

// Monta o texto de UM nível da trilha
function textoDoNivel(trilha, nivel) {
  const dados = trilha.niveis[nivel];
  const linhas = [];

  linhas.push(`TRILHA: ${trilha.nome} - ${NOMES_NIVEIS[nivel]}`);
  linhas.push(`Carga horária: ${dados.cargaHoraria}h`);
  linhas.push("");
  linhas.push("Módulos:");

  // Percorre os módulos e seus tópicos
  dados.modulos.forEach((modulo, i) => {
    linhas.push(`  ${i + 1}. ${modulo.nome}`);
    modulo.topicos.forEach((topico) => {
      linhas.push(`     - ${topico}`);
    });
  });

  return linhas.join("\n");
}

// Função principal do comando.
// Se o nível não for informado, mostra os três níveis.
export function gerarTrilha(tecnologia, nivel, trilhas) {
  const trilha = buscarTrilha(tecnologia, trilhas);

  if (nivel === undefined || nivel === null || String(nivel).trim() === "") {
    const cabecalho = `${trilha.nome}: ${trilha.descricao}\n`;
    const todos = NIVEIS.map((n) => textoDoNivel(trilha, n));
    return cabecalho + "\n" + todos.join("\n\n");
  }

  const nivelValido = validarNivel(nivel);
  return textoDoNivel(trilha, nivelValido);
}
