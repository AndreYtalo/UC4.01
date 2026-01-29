// Arquivo modelo: Gerencia o acesso e manipulação dos dados das tarefas.
// Fluxo: Recebe chamadas do controlador, executa operações CRUD no array de dados, e retorna resultados.
import { tarefas } from "../data/tarefas.js";

// Classe modelo para gerenciar operações nos dados das tarefas
export class TarefaModel {

  // Método para listar todas as tarefas
  // Fluxo: Retorna diretamente o array de tarefas (sem modificações)
  static listarTarefas() {
    return tarefas; // Retorna o array completo
  }

  // Método para buscar uma tarefa pelo ID
  // Fluxo: Converte ID para número, usa find() para localizar, retorna tarefa ou undefined
  static buscarTarefaPorId(id) {
    return tarefas.find(t => t.id === parseInt(id)); // Busca tarefa com ID correspondente
  }

  // Método para buscar tarefas por status
  // Fluxo: Filtra o array por status exato, retorna novo array com tarefas filtradas
  static buscarTarefasPorStatus(status) {
    return tarefas.filter(t => t.status === status); // Retorna array filtrado
  }

  // Método para criar uma nova tarefa
  // Fluxo: Cria objeto com ID gerado, adiciona ao array, retorna nova tarefa
  static criarTarefa(descricao, status, prioridade, responsavel) {
    const novaTarefa = { // Cria objeto da tarefa
      id: tarefas.length + 1, // ID único: tamanho atual + 1
      descricao, // Copia descrição
      status, // Copia status
      prioridade, // Copia prioridade
      responsavel // Copia responsável
    };
    tarefas.push(novaTarefa); // Adiciona ao final do array
    return novaTarefa; // Retorna a tarefa criada
  }

  // Método para atualizar uma tarefa existente
  // Fluxo: Encontra índice, substitui objeto, retorna tarefa atualizada
  static atualizarTarefa(id, descricao, status, prioridade, responsavel) {
    const index = tarefas.findIndex(t => t.id === parseInt(id)); // Localiza índice da tarefa
    tarefas[index] = { // Substitui o objeto na posição
      id: parseInt(id), // Mantém ID original
      descricao, // Nova descrição
      status, // Novo status
      prioridade, // Nova prioridade
      responsavel // Novo responsável
    };
    return tarefas[index]; // Retorna tarefa atualizada
  }

  // Método para deletar uma tarefa pelo ID
  // Fluxo: Encontra índice, remove do array se existir, retorna true/false
  static deletarTarefa(id) {
    const index = tarefas.findIndex(t => t.id === parseInt(id)); // Localiza índice
    if (index !== -1) { // Se encontrou (índice válido)
      tarefas.splice(index, 1); // Remove 1 elemento na posição
      return true; // Confirma deleção
    }
    return false; // Não encontrou, retorna false
  }
}
