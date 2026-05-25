const express = require("express");
const router = express.Router();
const livroController = require("../controllers/livroController");

router.get("/", livroController.list);
router.post("/", livroController.create);
router.put("/:id", livroController.updateReadState);
router.delete("/:id", livroController.remove);

module.exports = router;
