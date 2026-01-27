import { cursoModel } from '../../models/curso/CursoModel.js';

export class CursoController {
    static async listarCursos(req, res) {
        try {
            const cursos = cursoModel.listarCursos();
            if (cursos.length === 0 || !cursos) {
                return res.status(404).json({ message: 'NENHUM CURSO CADASTRADO' });
            }
            return res.status(200).json(cursos);
        } catch (error) {
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }

    static async buscarCursoPorId(req, res) {
        try {
            const { id } = req.params;
            const curso = cursoModel.buscarCursoId(id);
            if (!curso) {
                return res.status(404).json({ message: 'Curso não encontrado' });
            }
            return res.status(200).json(curso);
        } catch (error) {
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }

    static async criarCurso(req, res) {
        try {
            const { nome } = req.body;
            if (!nome) {
                return res.status(400).json({ message: 'Nome do curso é obrigatório' });
            }
            const novoCurso = cursoModel.criarCurso(nome);
            return res.status(201).json(novoCurso);
        } catch (error) {
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }

    static async atualizarCurso(req, res) {
        try {
            const { id } = req.params;
            const { nome } = req.body;
            if (!nome) {
                return res.status(400).json({ message: 'Nome do curso é obrigatório' });
            }
            const cursoAtualizado = cursoModel.atualizarCurso(id, nome);
            if (!cursoAtualizado) {
                return res.status(404).json({ message: 'Curso não encontrado' });
            }
            return res.status(200).json(cursoAtualizado);
        } catch (error) {
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }

    static async deletarCurso(req, res) {
        try {
            const { id } = req.params;
            const deletado = cursoModel.deletarCurso(id);
            if (!deletado) {
                return res.status(404).json({ message: 'Curso não encontrado' });
            }
            return res.status(200).json({ message: 'Curso deletado com sucesso' });
        } catch (error) {
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }

    static async listarAlunosPorCurso(req, res) {
        try {
            const { id } = req.params;
            const alunos = cursoModel.listarAlunosPorCurso(id);
            return res.status(200).json(alunos);
        } catch (error) {
            return res.status(500).json({ message: 'Erro interno do servidor' });
        }
    }
}