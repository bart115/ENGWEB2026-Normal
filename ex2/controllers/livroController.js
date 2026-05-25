const Livro = require("../models/livro");

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

exports.list = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? {
          $or: [
            { titulo: new RegExp(escapeRegex(search), "i") },
            { autor: new RegExp(escapeRegex(search), "i") }
          ]
        }
      : {};

    const livros = await Livro.find(filter).sort({ titulo: 1 }).lean();
    res.json(livros);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const livro = await Livro.create({
      titulo: req.body.titulo,
      autor: req.body.autor,
      paginas: Number(req.body.paginas),
      genero: req.body.genero,
      lido: false
    });
    res.status(201).json(livro);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
};

exports.updateReadState = async (req, res) => {
  try {
    const novoEstado = req.body.lido === true || req.body.lido === "true";
    const livro = await Livro.findByIdAndUpdate(
      req.params.id,
      { lido: novoEstado },
      { new: true, runValidators: true }
    ).lean();

    if (!livro) return res.status(404).json({ erro: "Livro nao encontrado" });
    res.json(livro);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const livro = await Livro.findByIdAndDelete(req.params.id).lean();
    if (!livro) return res.status(404).json({ erro: "Livro nao encontrado" });
    res.json({ mensagem: "Livro eliminado", id: req.params.id });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
