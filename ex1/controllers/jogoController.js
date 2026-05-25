const Jogo = require("../models/jogo");

function normalizePayload(payload) {
  const data = { ...payload };
  if (data.id && !data._id) data._id = data.id;
  delete data.id;
  data.autoresNames = (data.autores || []).map((autor) => autor.name);
  data.editorasIds = (data.editoras || []).map((editora) => editora.id);
  data.editorasNames = (data.editoras || []).map((editora) => editora.name);
  data.mecanicasNames = (data.mecanicas || []).map((mecanica) => mecanica.name);
  return data;
}

function normalizeUpdatePayload(payload) {
  const data = { ...payload };
  delete data.id;
  delete data._id;
  if (Array.isArray(data.autores)) {
    data.autoresNames = data.autores.map((autor) => autor.name);
  }
  if (Array.isArray(data.editoras)) {
    data.editorasIds = data.editoras.map((editora) => editora.id);
    data.editorasNames = data.editoras.map((editora) => editora.name);
  }
  if (Array.isArray(data.mecanicas)) {
    data.mecanicasNames = data.mecanicas.map((mecanica) => mecanica.name);
  }
  return data;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function sortNestedGames(items) {
  return items.map((item) => ({
    ...item,
    jogos: item.jogos.sort((a, b) => a.nome.localeCompare(b.nome))
  }));
}

exports.list = async (req, res) => {
  try {
    const { editora } = req.query;
    const projection = editora
      ? { _id: 1, name: 1, year: 1 }
      : { _id: 1, name: 1, year: 1, category: 1, minPlayers: 1 };
    const editoraRegex = editora ? new RegExp(`^${escapeRegex(editora)}$`, "i") : null;
    const filter = editoraRegex
      ? {
          $or: [
            { "editoras.name": editoraRegex },
            { "editoras.id": editoraRegex },
            { editorasNames: editoraRegex },
            { editorasIds: editoraRegex }
          ]
        }
      : {};

    const jogos = await Jogo.find(filter)
      .select(projection)
      .sort({ name: 1 })
      .lean();

    res.json(jogos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const jogo = await Jogo.findOne({ _id: req.params.id }).lean();
    if (!jogo) return res.status(404).json({ erro: "Jogo nao encontrado" });
    res.json(jogo);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

exports.getAutores = async (req, res) => {
  try {
    const autores = await Jogo.aggregate([
      { $unwind: "$autores" },
      {
        $group: {
          _id: "$autores.name",
          jogos: { $addToSet: { id: "$_id", nome: "$name" } }
        }
      },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, nome: "$_id", jogos: 1 } }
    ]);

    res.json(sortNestedGames(autores));
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

exports.getCategorias = async (req, res) => {
  try {
    const categorias = await Jogo.aggregate([
      {
        $group: {
          _id: "$category",
          jogos: { $addToSet: { id: "$_id", nome: "$name" } }
        }
      },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, categoria: "$_id", jogos: 1 } }
    ]);

    res.json(sortNestedGames(categorias));
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const jogo = await Jogo.create(normalizePayload(req.body));
    res.status(201).json(jogo);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const jogo = await Jogo.findOneAndUpdate(
      { _id: req.params.id },
      normalizeUpdatePayload(req.body),
      { new: true, runValidators: true }
    ).lean();

    if (!jogo) return res.status(404).json({ erro: "Jogo nao encontrado" });
    res.json(jogo);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const result = await Jogo.findOneAndDelete({ _id: req.params.id }).lean();
    if (!result) return res.status(404).json({ erro: "Jogo nao encontrado" });
    res.json({ mensagem: "Jogo eliminado", id: req.params.id });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
