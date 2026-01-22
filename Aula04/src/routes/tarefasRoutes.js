import express from "express";
import { TarefaController } from "../controllers/TarefasController.js";

const router = express.Router();

// Listar tarefas
router.get("/tarefas", TarefaController.listarTarefas);

// Buscar tarefa por ID
router.get("/tarefas/:id", TarefaController.buscarTarefaPorId);

// Buscar por status
router.get("/tarefas/status/:status", TarefaController.buscarTarefasPorStatus);

// Criar
router.post("/tarefas", TarefaController.criarTarefa);

// Atualizar
router.put("/tarefas/:id", TarefaController.atualizarTarefa);

// Deletar
router.delete("/tarefas/:id", TarefaController.deletarTarefa);

export default router;
