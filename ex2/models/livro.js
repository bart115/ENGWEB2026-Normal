const mongoose = require("mongoose");

const LivroSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    autor: { type: String, required: true },
    paginas: { type: Number, required: true },
    genero: { type: String, required: true },
    lido: { type: Boolean, default: false }
  },
  {
    collection: "livros",
    versionKey: false
  }
);

module.exports = mongoose.model("Livro", LivroSchema);
