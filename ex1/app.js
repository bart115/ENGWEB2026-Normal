const express = require("express");
const mongoose = require("mongoose");
const logger = require("morgan");
const swaggerUi = require("swagger-ui-express");

const jogosRouter = require("./routes/jogos");
const swaggerDocument = require("./swagger.json");
const Jogo = require("./models/jogo");
const jogosSeed = require("./data/jogos.json");

const app = express();
const port = process.env.PORT || 17000;
const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jogostabuleiro";

mongoose
  .connect(mongoUri)
  .then(async () => {
    console.log("MongoDB ligado em " + mongoUri);
    const total = await Jogo.countDocuments();
    if (total === 0) {
      await Jogo.insertMany(jogosSeed);
      console.log(`Base de dados inicializada com ${jogosSeed.length} jogos.`);
    }
  })
  .catch((err) => console.error("Erro ao ligar ao MongoDB:", err.message));

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/", jogosRouter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res) => {
  res.status(404).json({ erro: "Rota nao encontrada" });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ erro: err.message });
});

app.listen(port, () => {
  console.log("API de Jogos de Tabuleiro a escuta na porta " + port);
});

module.exports = app;
