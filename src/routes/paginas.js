const express = require("express");
const router = express.Router();

const paginas = [
  {
    id: 1,
    titulo: "Johnny Silverhand",
    categoriaId: 1,
    resumo: "Rockstar Lendário e Terrorista.",
  },
  {
    id: 2,
    titulo: "Afterlife",
    categoriaId: 3,
    resumo: "Clube noturno e ponto de encontro dos mercenários.",
  },
];

let proximoId = 3;

router.get("/", (req, res) => {
    res.json(paginas);
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const pagina = paginas.find((p) => p.id === id);

    if(!pagina) {
        return res.status(404).json({ erro: "Página não encontrada." });
    }

    res.json(pagina);
});

router.post("/", (req, res) => {
    const { titulo, categoriaId, resumo } = req.body;
    if (!titulo || !categoriaId || !resumo) {
        return res.status(400).json({ erro: "Todos os campos são obrigatórios." });
    }

    const nova = {
        id: proximoId++,
        titulo,
        categoriaId,
        resumo,
    };
    paginas.push(nova);
    res.status(201).json(nova);
});

module.exports = router;