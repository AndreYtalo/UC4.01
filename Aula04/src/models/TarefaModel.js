import { tarefas } from "../data/tarefas.js";

export class TarefaModel {

  static listarTarefas() {
    return tarefas;
  }

  static buscarTarefaPorId(id) {
    return tarefas.find(t => t.id === parseInt(id));
  }

  static buscarTarefasPorStatus(status) {
    return tarefas.filter(t => t.status === status);
  }

  static criarTarefa(descricao, status, prioridade, responsavel) {
    const novaTarefa = {
      id: tarefas.length + 1,
      descricao,
      status,
      prioridade,
      responsavel
    };
    tarefas.push(novaTarefa);
    return novaTarefa;
  }

  static atualizarTarefa(id, descricao, status, prioridade, responsavel) {
    const index = tarefas.findIndex(t => t.id === parseInt(id));
    tarefas[index] = {
      id: parseInt(id),
      descricao,
      status,
      prioridade,
      responsavel
    };
    return tarefas[index];
  }

  static deletarTarefa(id) {
    const index = tarefas.findIndex(t => t.id === parseInt(id));
    if (index !== -1) {
      tarefas.splice(index, 1);
      return true;
    }
    return false;
  }
}
