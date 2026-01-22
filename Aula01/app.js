import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Hello World!!!");
});

app.get("/teste", (req, res) => {
    res.send("Hello World meu fi!!!");
});

app.get("/usuario", (req, res) => {
    res.json({
        nome: "André",
        idade: 23,
        cidade: "Natal - RN"
    });
});

app.get("/status", (req, res) => {
    res.status(200).send("Status OK");
});

app.get("/erro", (req, res) => {
    res.status(500).json({ error: "Erro interno do servidor" });
});

app.get("/usuario/:id", (req, res) => {
    const { id } = req.params;
    res.status(200).json({ id: id, nome: "User exemplo" });

});

app.listen(port, () => {
    console.log(`Aplicação rodando em http://localhost:${port}`);
});
