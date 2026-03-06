import { UsuarioController } from "../controllers/UsuarioController.js";
import { autenticarToken } from "../middleware/authMiddleware.js";
import express from "express";


const router = express.Router();

router.get("/usuarios", UsuarioController.listarUsuarios);
router.post("/usuarios/:login", UsuarioController.login);



router.get("/usuarios", autenticarToken, UsuarioController.listarUsuarios);

router.post("/usuarios", UsuarioController.criarUsuario);

router.post("/usuarios/:login", UsuarioController.login);

router.get("/usuarios/:id", UsuarioController.buscarPorId);

router.delete("/usuarios/:id", UsuarioController.deletarUser);

router.put("/usuarios/:id", UsuarioController.atualizarUsuario);

router.patch("/usuarios/:id", UsuarioController.atualizarParcialmente);

export default router;