// Testes da CLI: roda o programa de verdade, como um usuário faria.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "cli.js");

function rodar(...args) {
  const r = spawnSync(process.execPath, [CLI, ...args], { encoding: "utf-8" });
  return { codigo: r.status, saida: r.stdout, erro: r.stderr };
}

test("cli: 'listar' mostra as trilhas", () => {
  const r = rodar("listar");
  assert.equal(r.codigo, 0);
  assert.match(r.saida, /java/);
  assert.match(r.saida, /python/);
});

test("cli: 'trilha java iniciante' funciona", () => {
  const r = rodar("trilha", "java", "iniciante");
  assert.equal(r.codigo, 0);
  assert.match(r.saida, /TRILHA: Java - Iniciante/);
});

test("cli: 'desafio' com número funciona", () => {
  const r = rodar("desafio", "python", "iniciante", "1");
  assert.equal(r.codigo, 0);
  assert.match(r.saida, /Conversor de temperatura/);
});

test("cli: erro de uso sai com código 1 e mensagem amigável", () => {
  const r = rodar("trilha", "rust");
  assert.equal(r.codigo, 1);
  assert.match(r.erro, /Erro: Tecnologia "rust" não encontrada/);
});

test("cli: comando desconhecido sai com código 1", () => {
  const r = rodar("xpto");
  assert.equal(r.codigo, 1);
  assert.match(r.erro, /não existe/);
});

test("cli: sem argumentos mostra a ajuda", () => {
  const r = rodar();
  assert.equal(r.codigo, 0);
  assert.match(r.saida, /Uso:/);
});
