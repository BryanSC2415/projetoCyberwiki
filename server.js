const express = require('express');
const rotasCategorias = require('./src/routes/categorias');
const rotasPaginas = require('./src/routes/paginas');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ mensagem: "Fala choom, bem-vindo à Wiki de Night City!"});
});

app.use("/api/categorias", rotasCategorias);
app.use("/api/paginas", rotasPaginas);


app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});