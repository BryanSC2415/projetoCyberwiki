const express = require("express");
const router = express.Router();

const categorias = [
  { id: 1, nome: "Personagens" },
  { id: 2, nome: "Gangues" },
  { id: 3, nome: "Locais" },
];

router.get("/", (req, res) => {
  res.json(categorias);
});

module.exports = router;
