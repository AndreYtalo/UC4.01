
// Arquivo principal da API: configura o servidor Express e conecta as rotas.
// Fluxo: Recebe requisições HTTP, direciona para as rotas, que chamam controladores, que usam modelos para acessar dados.
import express from "express";
import tarefasRoutes from "./src/routes/tarefasRoutes.js";

// Cria uma instância do aplicativo Express
const app = express();

// Middleware para parsear JSON no corpo das requisições
app.use(express.json());
// Usa as rotas de tarefas no aplicativo
app.use(tarefasRoutes);

// Rota raiz para verificar se a API está funcionando
app.get("/", (req, res) => {
  res.json({ msg: "API rodando" });
});

// Inicia o servidor na porta 3000
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
