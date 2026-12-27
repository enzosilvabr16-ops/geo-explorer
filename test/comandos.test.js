// Testes dos três comandos: trilha, desafio e certificado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gerarTrilha } from "../src/comandos/trilha.js";
import { gerarDesafio } from "../src/comandos/desafio.js";
import { gerarCertificado } from "../src/comandos/certificado.js";
import { ErroGeoExplorer } from "../src/util.js";

// ---------- trilha ----------

test("trilha: mostra módulos e carga horária de um nível", () => {
  const texto = gerarTrilha("java", "iniciante");
  assert.match(texto, /TRILHA: Java - Iniciante/);
  assert.match(texto, /Carga horária: 40h/);
  assert.match(texto, /Primeiros passos/);
});

test("trilha: sem nível mostra os três níveis", () => {
  const texto = gerarTrilha("python");
  assert.match(texto, /Python - Iniciante/);
  assert.match(texto, /Python - Intermediário/);
  assert.match(texto, /Python - Avançado/);
});

test("trilha: aceita apelido e nível com acento", () => {
  assert.match(gerarTrilha("js", "Intermediário"), /JavaScript - Intermediário/);
});

test("trilha: tecnologia ou nível inválidos geram erro amigável", () => {
  assert.throws(() => gerarTrilha("rust", "iniciante"), ErroGeoExplorer);
  assert.throws(() => gerarTrilha("java", "expert"), ErroGeoExplorer);
});

// ---------- desafio ----------

test("desafio: escolhe pelo número informado", () => {
  const texto = gerarDesafio("java", "iniciante", { indice: 1 });
  assert.match(texto, /DESAFIO: Classificador de notas/);
  assert.match(texto, /Enunciado:/);
  assert.match(texto, /Dica:/);
});

test("desafio: o sorteio usa a função de aleatório recebida", () => {
  // aleatorio() = 0 sorteia o primeiro; 0.99 sorteia o último
  const primeiro = gerarDesafio("java", "iniciante", { aleatorio: () => 0 });
  const ultimo = gerarDesafio("java", "iniciante", { aleatorio: () => 0.99 });
  assert.match(primeiro, /Classificador de notas/);
  assert.match(ultimo, /Números pares/);
});

test("desafio: sem opções sorteia um desafio válido", () => {
  const texto = gerarDesafio("python", "avancado");
  assert.match(texto, /^DESAFIO: /);
});

test("desafio: número fora da faixa gera erro", () => {
  assert.throws(() => gerarDesafio("java", "iniciante", { indice: 0 }), ErroGeoExplorer);
  assert.throws(() => gerarDesafio("java", "iniciante", { indice: 99 }), ErroGeoExplorer);
  assert.throws(() => gerarDesafio("java", "iniciante", { indice: "abc" }), ErroGeoExplorer);
});

test("desafio: nível é obrigatório", () => {
  assert.throws(() => gerarDesafio("java"), ErroGeoExplorer);
});

// ---------- certificado ----------

const DATA_FIXA = new Date("2026-12-26T15:00:00Z");

test("certificado: contém nome em maiúsculas, trilha, carga horária e data", () => {
  const { texto } = gerarCertificado({
    nome: "Ana Souza",
    tecnologia: "java",
    nivel: "iniciante",
    data: DATA_FIXA,
  });
  assert.match(texto, /ANA SOUZA/);
  assert.match(texto, /Java - Iniciante/);
  assert.match(texto, /40 horas/);
  assert.match(texto, /26\/12\/2026/);
});

test("certificado: deixa claro que é fictício", () => {
  const { texto } = gerarCertificado({ nome: "Ana Souza", tecnologia: "java", nivel: "iniciante" });
  assert.match(texto, /FICTÍCIO, SEM VALOR OFICIAL/);
});

test("certificado: o código é estável e muda quando os dados mudam", () => {
  const base = { nome: "Ana Souza", tecnologia: "java", nivel: "iniciante" };
  const a = gerarCertificado(base);
  const b = gerarCertificado({ ...base, nome: "  ana souza " }); // mesma pessoa
  const c = gerarCertificado({ ...base, nivel: "avancado" });
  assert.match(a.codigo, /^GEO-[0-9A-F]{8}$/);
  assert.equal(a.codigo, b.codigo);
  assert.notEqual(a.codigo, c.codigo);
});

test("certificado: nome do arquivo é seguro (sem espaços nem acentos)", () => {
  const { nomeArquivo } = gerarCertificado({
    nome: "José da Conceição",
    tecnologia: "js",
    nivel: "Intermediário",
  });
  assert.equal(nomeArquivo, "certificado-jose-da-conceicao-javascript-intermediario.txt");
});

test("certificado: nome curto ou vazio gera erro", () => {
  assert.throws(
    () => gerarCertificado({ nome: "Al", tecnologia: "java", nivel: "iniciante" }),
    ErroGeoExplorer
  );
  assert.throws(
    () => gerarCertificado({ tecnologia: "java", nivel: "iniciante" }),
    ErroGeoExplorer
  );
});

test("certificado: trilha ou nível inválidos geram erro", () => {
  assert.throws(
    () => gerarCertificado({ nome: "Ana Souza", tecnologia: "rust", nivel: "iniciante" }),
    ErroGeoExplorer
  );
  assert.throws(
    () => gerarCertificado({ nome: "Ana Souza", tecnologia: "java", nivel: "expert" }),
    ErroGeoExplorer
  );
});
