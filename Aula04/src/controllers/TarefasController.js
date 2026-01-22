import { TarefaModel } from "../models/TarefaModel.js";

export class TarefaController {

  static listarTarefas(req, res) {
    try {
      const tarefas = TarefaModel.listarTarefas();
      if (tarefas.length === 0) {
        return res.status(404).json({ msg: "Nenhuma tarefa encontrada." });
      }
      res.status(200).json({ msg: "Tarefas encontradas.", tarefas });
    } catch (error) {
      res.status(500).json({ msg: "Erro ao listar tarefas.", erro: error.message });
    }
  }

  static buscarTarefaPorId(req, res) {
    try {
      const { id } = req.params;
      const tarefa = TarefaModel.buscarTarefaPorId(id);
      if (!tarefa) {
        return res.status(404).json({ msg: "Tarefa não encontrada." });
      }
      res.status(200).json({ msg: "Tarefa encontrada.", tarefa });
    } catch (error) {
      res.status(500).json({ msg: "Erro ao buscar tarefa.", erro: error.message });
    }
  }

  static buscarTarefasPorStatus(req, res) {
    try {
      const { status } = req.params;
      const tarefas = TarefaModel.buscarTarefasPorStatus(status);
      if (tarefas.length === 0) {
        return res.status(404).json({ msg: "Nenhuma tarefa com esse status." });
      }
      res.status(200).json({ msg: "Tarefas encontradas.", tarefas });
    } catch (error) {
      res.status(500).json({ msg: "Erro ao buscar tarefas.", erro: error.message });
    }
  }

  static criarTarefa(req, res) {
    try {
      const { descricao, status, prioridade, responsavel } = req.body;

      if (!descricao || !status || !prioridade || !responsavel) {
        return res.status(400).json({ msg: "Todos os campos são obrigatórios." });
      }

      const novaTarefa = TarefaModel.criarTarefa(
        descricao,
        status,
        prioridade,
        responsavel
      );

      res.status(201).json({ msg: "Tarefa criada com sucesso.", tarefa: novaTarefa });
    } catch (error) {
      res.status(500).json({ msg: "Erro ao criar tarefa.", erro: error.message });
    }
  }

  static atualizarTarefa(req, res) {
    try {
      const { id } = req.params;
      const { descricao, status, prioridade, responsavel } = req.body;

      const tarefa = TarefaModel.buscarTarefaPorId(id);
      if (!tarefa) {
        return res.status(404).json({ msg: "Tarefa não encontrada." });
      }

      const tarefaAtualizada = TarefaModel.atualizarTarefa(
        id,
        descricao,
        status,
        prioridade,
        responsavel
      );

      res.status(200).json({ msg: "Tarefa atualizada com sucesso.", tarefa: tarefaAtualizada });
    } catch (error) {
      res.status(500).json({ msg: "Erro ao atualizar tarefa.", erro: error.message });
    }
  }

  static deletarTarefa(req, res) {
    try {
      const { id } = req.params;
      const tarefa = TarefaModel.buscarTarefaPorId(id);

      if (!tarefa) {
        return res.status(404).json({ msg: "Tarefa não encontrada." });
      }

      TarefaModel.deletarTarefa(id);
      res.status(200).json({ msg: "Tarefa deletada com sucesso." });
    } catch (error) {
      res.status(500).json({ msg: "Erro ao deletar tarefa.", erro: error.message });
    }
  }
}
