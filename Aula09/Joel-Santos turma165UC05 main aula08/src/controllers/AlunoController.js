import {AlunoModel } from "../models/AlunoModel.js";

export class AlunoController{

    static async listar(req, res){
        try {
            const result = await AlunoModel.listarTodos();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno no banco."});
                return;
            }
            res.status(200).json({msg: "Alunos encontrados!", alunos: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao listar os alunos", erro : error.message});
        }
    }
    static async buscarPorId(req, res){
        try {
            const {id} = req.params;
            const result = await AlunoModel.buscarPorId(id);
            if(result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado com este ID"});
                return;
            }
            res.status(200).json({msg: "Aluno encontrado", Aluno: result.rows[0]});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar aluno por ID", erro: error.message});
        }
    }
    static async criar (req, res){
        try {
            const {nome, idade} = req.body;
            if(!nome || !idade){
                res.status(400).json({msg: "Nome e idade são obrigatórios"});
                return;
            }
            const result = await AlunoModel.criar(nome, idade);
            res.status(201).json({msg: "Aluno criado com sucesso!", aluno: result.rows[0]});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao criar aluno", erro: error.message});
        }
    }
    static async deletar(req, res){
        try {
            const {id} = req.params;
            const result = await AlunoModel.deletar(id);
            if(result.rowCount === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado com este ID para deletar"});
                return;
            }
            res.status(200).json({msg: "Aluno deletado com sucesso!"});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao deletar aluno", erro: error.message});
        }
    }
    static async atualizar(req, res){
        try {
            const {id} = req.params;
            const {nome, curso, nota} = req.body;
if(!nome || !curso || !nota){
                res.status(400).json({msg: "Nome, curso e nota são obrigatórios para atualização"});
                return;
            }
            const result = await AlunoModel.atualizar(id, nome, curso, nota);
            if(result.rowCount === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado com este ID para atualizar"});
                return;
            }
            res.status(200).json({msg: "Aluno atualizado com sucesso!"});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao atualizar aluno", erro: error.message});
        }
    }

    static async buscarPorCurso(req, res){
        try {
            const {curso} = req.params;
            const result = await AlunoModel.buscarPorCurso(curso);
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado neste curso"});
                return;
            }
            res.status(200).json({msg: "Alunos encontrados!", alunos: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar alunos por curso", erro: error.message});
        }
    }

    static async listarAlunosAprovados(req, res){
        try {
            const result = await AlunoModel.listarAlunosAprovados();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno aprovado encontrado"});
                return;
            }
            res.status(200).json({msg: "Alunos aprovados encontrados!", alunos: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao listar alunos aprovados", erro: error.message});
        }
    }

    static async listarAlunosReprovados(req, res){
        try {
            const result = await AlunoModel.listarAlunosReprovados();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno reprovado encontrado"});
                return;
            }
            res.status(200).json({msg: "Alunos reprovados encontrados!", alunos: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao listar alunos reprovados", erro: error.message});
        }
    }

    static async buscarAlunoComMaiorNota(req, res){
        try {
            const result = await AlunoModel.buscarAlunoComMaiorNota();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado"});
                return;
            }
            res.status(200).json({msg: "Aluno com maior nota encontrado!", aluno: result.rows[0]});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar aluno com maior nota", erro: error.message});
        }
    }

    static async alunosOrdem(req, res){
        try {
            const result = await AlunoModel.alunosOrdem();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado"});
                return;
            }
            res.status(200).json({msg: "alunos Ordenados", aluno: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar alunos ordenados", erro: error.message});
        }
    }
    static async ranking(req, res){
        try {
            const result = await AlunoModel.ranking();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado"});
                return;
            }
            res.status(200).json({msg: "Ranking de alunos", aluno: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar Rank de alunos", erro: error.message});
        }
    }
    static async alunosNotas(req, res){
        try {
            const result = await AlunoModel.alunosNotas();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum aluno encontrado"});
                return;
            }
            res.status(200).json({msg: "nome de alunos e sua nota", aluno: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar aluno e nota", erro: error.message});
        }
    }
    static async cursos(req, res){
        try {
            const result = await AlunoModel.cursos();
            if(!result.rows || result.rows.length === 0){
                res.status(404).json({msg: "Nenhum curso encontrado"});
                return;
            }
            res.status(200).json({msg: "Cursos encontrados", cursos: result.rows});
        } catch (error) {
            res.status(500).json({msg: "Erro interno ao buscar cursos", erro: error.message});
        }
    }
     static async buscarNome(req, res){
    try{
        const { nome } = req.params;
        const result = await Aluno.buscarPorNome(nome);
        res.json(result.rows);
    }catch(error){
        res.status(500).json({erro: error.message});
    }
}
}
