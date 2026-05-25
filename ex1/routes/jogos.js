const express = require("express");
const router = express.Router();
const jogoController = require("../controllers/jogoController");

router.get("/jogos", jogoController.list);
router.get("/jogos/:id", jogoController.getById);
router.post("/jogos", jogoController.create);
router.put("/jogos/:id", jogoController.update);
router.delete("/jogos/:id", jogoController.remove);

router.get("/autores", jogoController.getAutores);
router.get("/categorias", jogoController.getCategorias);

module.exports = router;
