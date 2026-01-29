// Arquivo de rotas: Define os endpoints da API para tarefas.
// Fluxo: Recebe a requisição HTTP, identifica o método/URL e chama o controlador correspondente.
import express from "express";
import { TarefaController } from "../controllers/tarefasController.js";

// Cria um roteador para definir as rotas de tarefas
const router = express.Router();

// Rota GET para listar todas as tarefas
// Fluxo: Recebe GET /tarefas → chama listarTarefas → controlador valida e retorna lista JSON
router.get("/tarefas", TarefaController.listarTarefas);

// Rota GET para buscar uma tarefa específica pelo ID
// Fluxo: Recebe GET /tarefas/:id → extrai ID → chama buscarTarefaPorId → retorna tarefa ou erro 404
router.get("/tarefas/:id", TarefaController.buscarTarefaPorId);

// Rota GET para buscar tarefas por status (ex.: pendente)
// Fluxo: Recebe GET /tarefas/status/:status → extrai status → chama buscarTarefasPorStatus → retorna lista filtrada
router.get("/tarefas/status/:status", TarefaController.buscarTarefasPorStatus);

// Rota POST para criar uma nova tarefa
// Fluxo: Recebe POST /tarefas com body JSON → valida campos → chama criarTarefa → adiciona ao modelo → retorna nova tarefa (201)
router.post("/tarefas", TarefaController.criarTarefa);

// Rota PUT para atualizar uma tarefa existente pelo ID
// Fluxo: Recebe PUT /tarefas/:id com body → verifica existência → chama atualizarTarefa → atualiza modelo → retorna tarefa atualizada
router.put("/tarefas/:id", TarefaController.atualizarTarefa);

// Rota DELETE para deletar uma tarefa pelo ID
// Fluxo: Recebe DELETE /tarefas/:id → verifica existência → chama deletarTarefa → remove do modelo → confirma deleção
router.delete("/tarefas/:id", TarefaController.deletarTarefa);

// Exporta o roteador para ser usado no app principal
export default router;
