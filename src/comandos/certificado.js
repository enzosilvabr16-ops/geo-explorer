// comandos/certificado.js
// Comando "certificado": cria um certificado FICTÍCIO para uma trilha concluída.

import { createHash } from "node:crypto";
import { buscarTrilha, validarNivel, NOMES_NIVEIS } from "../dados.js";
import { ErroGeoExplorer, normalizar } from "../util.js";

// Gera um código curto a partir do nome, da trilha e do nível.
// O mesmo conjunto de dados sempre gera o mesmo código.
function gerarCodigo(nome, idTrilha, nivel) {
  const base = `${normalizar(nome)}|${idTrilha}|${nivel}`;
  const hash = createHash("sha256").update(base).digest("hex");
  return "GEO-" + hash.slice(0, 8).toUpperCase();
}

// Transforma "Ana Souza" em "ana-souza" para usar no nome do arquivo
function virarNomeDeArquivo(texto) {
  return normalizar(texto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Centraliza um texto dentro de uma linha com a largura informada
function centralizar(texto, largura) {
  const espacos = Math.max(0, Math.floor((largura - texto.length) / 2));
  return " ".repeat(espacos) + texto;
}

export function gerarCertificado(dados, trilhas) {
  const { nome, tecnologia, nivel, data = new Date() } = dados;

  const nomeLimpo = String(nome ?? "").trim();
  if (nomeLimpo.length < 3) {
    throw new ErroGeoExplorer("Informe o nome completo (mínimo de 3 letras).");
  }

  const trilha = buscarTrilha(tecnologia, trilhas);
  const nivelValido = validarNivel(nivel);
  const cargaHoraria = trilha.niveis[nivelValido].cargaHoraria;

  const dataTexto = data.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const codigo = gerarCodigo(nomeLimpo, trilha.id, nivelValido);

  const largura = 60;
  const borda = "=".repeat(largura);

  const texto = [
    borda,
    centralizar("GEO-EXPLORER", largura),
    centralizar("CERTIFICADO DE CONCLUSÃO", largura),
    borda,
    "",
    centralizar("Certificamos que", largura),
    "",
    centralizar(nomeLimpo.toUpperCase(), largura),
    "",
    centralizar("concluiu a trilha", largura),
    centralizar(`${trilha.nome} - ${NOMES_NIVEIS[nivelValido]}`, largura),
    centralizar(`com carga horária de ${cargaHoraria} horas.`, largura),
    "",
    `Data de emissão: ${dataTexto}`,
    `Código: ${codigo}`,
    "",
    borda,
    centralizar("CERTIFICADO FICTÍCIO, SEM VALOR OFICIAL.", largura),
    centralizar("Gerado para fins de estudo.", largura),
    borda,
  ].join("\n");

  return {
    texto,
    codigo,
    nomeArquivo: `certificado-${virarNomeDeArquivo(nomeLimpo)}-${trilha.id}-${nivelValido}.txt`,
  };
}
