// util.js
// Funções pequenas que vários arquivos usam.

// Erro próprio do projeto: serve para mostrar mensagens amigáveis ao usuário
// (por exemplo, "tecnologia não encontrada") sem despejar um erro técnico enorme.
export class ErroGeoExplorer extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroGeoExplorer";
  }
}

// Deixa o texto "comparável": tira espaços, acentos e maiúsculas.
// Exemplo: "  Intermediário " vira "intermediario".
export function normalizar(texto) {
  return String(texto ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Transforma "intermediario" em "Intermediario" (primeira letra maiúscula)
export function primeiraMaiuscula(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
