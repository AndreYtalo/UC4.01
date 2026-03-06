import express from "express";
import { TarefaController } from "../controllers/tarefasController.js";

const router = express.Router();

router.get("/tarefas", TarefaController.listarTarefas);
router.get("/tarefas/:id", TarefaController.buscarTarefaPorId);
router.get("/tarefas/status/:status", TarefaController.buscarTarefasPorStatus);
router.post("/tarefas", TarefaController.criarTarefa);
router.put("/tarefas/:id", TarefaController.atualizarTarefa);
router.delete("/tarefas/:id", TarefaController.deletarTarefa);

export default router;
