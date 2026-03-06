import express from "express";
import "dotenv/config";
import UsuarioRoutes from "./src/routes/usuarioRoutes.js";


const app = express();
const PORT = process.env.PORT;


app.use(express.json());
app.use("/usuarios", UsuarioRoutes);


app.get("/", (req, res)=>{
    res.status(200).send("rodando tudo certo!");
});

app.listen(PORT, ()=>{
    console.log(`Aplicação rodando em http://localhost:${PORT}`);
});
