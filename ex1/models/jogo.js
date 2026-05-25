const mongoose = require("mongoose");

const { Schema } = mongoose;

const AutorSchema = new Schema(
  {
    id: String,
    name: String
  },
  { _id: false }
);

const EditoraSchema = new Schema(
  {
    id: String,
    name: String,
    country: String
  },
  { _id: false }
);

const MecanicaSchema = new Schema(
  {
    id: String,
    name: String
  },
  { _id: false }
);

const PremioSchema = new Schema(
  {
    id: String,
    name: String,
    year: Number
  },
  { _id: false }
);

const JogoSchema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    year: Number,
    category: String,
    minPlayers: Number,
    maxPlayers: Number,
    playingTimeMinutes: Number,
    descriptionEN: String,
    autores: { type: [AutorSchema], default: [] },
    editoras: { type: [EditoraSchema], default: [] },
    mecanicas: { type: [MecanicaSchema], default: [] },
    premios: { type: [PremioSchema], default: [] },
    autoresNames: { type: [String], default: [] },
    editorasIds: { type: [String], default: [] },
    editorasNames: { type: [String], default: [] },
    mecanicasNames: { type: [String], default: [] }
  },
  {
    collection: "jogos",
    versionKey: false
  }
);

module.exports = mongoose.model("Jogo", JogoSchema);
