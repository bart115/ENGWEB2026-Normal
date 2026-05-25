const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "..", "jogos.json");
const outputPath = path.join(__dirname, "data", "jogos.json");

const jogos = JSON.parse(fs.readFileSync(inputPath, "utf8"));

const jogosNormalizados = jogos.map((jogo) => {
  const { id, ...resto } = jogo;
  return {
    _id: id,
    ...resto,
    autoresNames: (jogo.autores || []).map((autor) => autor.name),
    editorasIds: (jogo.editoras || []).map((editora) => editora.id),
    editorasNames: (jogo.editoras || []).map((editora) => editora.name),
    mecanicasNames: (jogo.mecanicas || []).map((mecanica) => mecanica.name)
  };
});

fs.writeFileSync(
  outputPath,
  JSON.stringify(jogosNormalizados, null, 2),
  "utf8"
);

console.log(`Dataset preparado: ${jogosNormalizados.length} jogos.`);
