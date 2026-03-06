import { AlunoController } from "../controllers/AlunoController.js";
import express from "express";
const router = express.Router();


router.get("/aprovados", AlunoController.listarAlunosAprovados);
router.get("/reprovados", AlunoController.listarAlunosReprovados);
router.get("/melhor-nota", AlunoController.buscarAlunoComMaiorNota);
router.get("/curso/:curso", AlunoController.buscarPorCurso);
router.get("/ordem-alunos", AlunoController.alunosOrdem);
router.get("/ranking", AlunoController.ranking);
router.get("/alunos-notas", AlunoController.alunosNotas);
router.get("/cursos", AlunoController.cursos);
router.get('/buscar/:nome', AlunoController.buscarNome);

router.get("/", AlunoController.listar);
router.get("/:id", AlunoController.buscarPorId);
router.post("/", AlunoController.criar);
router.delete("/:id", AlunoController.deletar);
router.put("/:id", AlunoController.atualizar);



export default router;