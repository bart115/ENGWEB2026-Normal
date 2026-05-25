const express = require("express");
const mongoose = require("mongoose");
const logger = require("morgan");
const cors = require("cors");

const livrosRouter = require("./routes/livros");
const Livro = require("./models/livro");
const livrosSeed = require("./data/livros.json");

const app = express();
const port = process.env.PORT || 19020;
const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/listaleituras";

mongoose
  .connect(mongoUri)
  .then(async () => {
    console.log("MongoDB ligado em " + mongoUri);
    const total = await Livro.countDocuments();
    if (total === 0) {
      await Livro.insertMany(livrosSeed);
      console.log(`Base de dados inicializada com ${livrosSeed.length} livros.`);
    }
  })
  .catch((err) => console.error("Erro ao ligar ao MongoDB:", err.message));

app.use(logger("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/livros", livrosRouter);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota nao encontrada" });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ erro: err.message });
});

app.listen(port, () => {
  console.log("API da lista de leituras a escuta na porta " + port);
});

module.exports = app;
