// Testes da leitura dos dados e das validações.
import { test } from "node:test";
import assert from "node:assert/strict";
import { carregarTrilhas, buscarTrilha, validarNivel, NIVEIS } from "../src/dados.js";
import { ErroGeoExplorer, normalizar } from "../src/util.js";

test("normalizar tira acentos, espaços e maiúsculas", () => {
  assert.equal(normalizar("  Intermediário "), "intermediario");
  assert.equal(normalizar("JAVA"), "java");
});

test("a base carrega as três trilhas", () => {
  const ids = carregarTrilhas().map((t) => t.id);
  assert.deepEqual(ids, ["java", "javascript", "python"]);
});

test("toda trilha tem os três níveis, com módulos e desafios", () => {
  for (const trilha of carregarTrilhas()) {
    for (const nivel of NIVEIS) {
      const dados = trilha.niveis[nivel];
      assert.ok(dados, `${trilha.id} sem nível ${nivel}`);
      assert.ok(dados.cargaHoraria > 0, `${trilha.id}/${nivel} sem carga horária`);
      assert.ok(dados.modulos.length > 0, `${trilha.id}/${nivel} sem módulos`);
      assert.ok(dados.desafios.length > 0, `${trilha.id}/${nivel} sem desafios`);
    }
  }
});

test("buscarTrilha aceita id, maiúsculas e apelido", () => {
  assert.equal(buscarTrilha("java").id, "java");
  assert.equal(buscarTrilha("  JAVA ").id, "java");
  assert.equal(buscarTrilha("js").id, "javascript");
  assert.equal(buscarTrilha("py").id, "python");
});

test("buscarTrilha avisa quando a tecnologia não existe ou está vazia", () => {
  assert.throws(() => buscarTrilha("rust"), ErroGeoExplorer);
  assert.throws(() => buscarTrilha(""), ErroGeoExplorer);
  assert.throws(() => buscarTrilha(undefined), ErroGeoExplorer);
});

test("validarNivel aceita acento e rejeita nível desconhecido", () => {
  assert.equal(validarNivel("Intermediário"), "intermediario");
  assert.equal(validarNivel("AVANCADO"), "avancado");
  assert.throws(() => validarNivel("expert"), ErroGeoExplorer);
});
