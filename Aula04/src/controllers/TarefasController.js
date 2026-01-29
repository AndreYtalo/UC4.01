// Arquivo controlador: Lida com a lógica de negócio das requisições.
// Fluxo: Recebe dados da rota, valida/processa, chama o modelo para operações nos dados, e retorna resposta JSON.
// Linha 1: Importa a classe TarefaModel do arquivo models/TarefaModel.js para usar seus métodos
import { TarefaModel } from "../models/TarefaModel.js";

// Linha 2: Linha em branco para separação
// Linha 3: Comentário explicando a classe
// Classe controladora para gerenciar operações de tarefas via API
// Cada método é estático (static) para não precisar instanciar a classe
export class TarefaController {

  // Método para listar todas as tarefas
  // Recebe req (requisição) e res (resposta) do Express
  static listarTarefas(req, res) { // Declara método estático que recebe req e res
    try { // Inicia bloco try para capturar erros
      const tarefas = TarefaModel.listarTarefas(); // Chama modelo para obter array de tarefas
      if (tarefas.length === 0) { // Verifica se array está vazio
        return res.status(404).json({ msg: "Nenhuma tarefa encontrada." }); // Define status 404 (Not Found) - indica que o recurso solicitado não existe; usado quando não há tarefas para listar
      }
      res.status(200).json({ msg: "Tarefas encontradas.", tarefas }); // Define status 200 (OK) - sucesso padrão para requisições GET bem-sucedidas; confirma que a operação foi realizada com sucesso
    } catch (error) { // Inicia bloco catch para erros
      res.status(500).json({ msg: "Erro ao listar tarefas.", erro: error.message }); // Define status 500 (Internal Server Error) - erro inesperado no servidor durante listagem
    }
  }

  // Método para buscar uma tarefa específica pelo ID
  // O ID vem da URL (req.params.id)
  static buscarTarefaPorId(req, res) { // Declara método estático para buscar tarefa por ID
    try { // Inicia bloco try
      const { id } = req.params; // Extrai ID de req.params usando destructuring
      const tarefa = TarefaModel.buscarTarefaPorId(id); // Chama modelo para buscar tarefa
      if (!tarefa) { // Verifica se tarefa não foi encontrada
        return res.status(404).json({ msg: "Tarefa não encontrada." }); // Define status 404 (Not Found) - usado quando a tarefa específica pelo ID não existe no sistema
      }
      res.status(200).json({ msg: "Tarefa encontrada.", tarefa }); // Define status 200 (OK) - confirma que a busca foi bem-sucedida e retorna os dados
    } catch (error) { // Inicia bloco catch
      res.status(500).json({ msg: "Erro ao buscar tarefa.", erro: error.message }); // Define status 500 (Internal Server Error) - erro no servidor ao buscar tarefa por ID
    }
  }

  // Método para buscar tarefas por status (ex.: pendente, concluida)
  // O status vem da URL (req.params.status)
  static buscarTarefasPorStatus(req, res) { // Declara método para buscar por status
    try { // Inicia try
      const { status } = req.params; // Extrai status de req.params
      const tarefas = TarefaModel.buscarTarefasPorStatus(status); // Chama modelo para filtrar
      if (tarefas.length === 0) { // Verifica se array filtrado está vazio
        return res.status(404).json({ msg: "Nenhuma tarefa com esse status." }); // Define status 404 (Not Found) - indica que não há tarefas com o status solicitado
      }
      res.status(200).json({ msg: "Tarefas encontradas.", tarefas }); // Define status 200 (OK) - sucesso na busca por status
    } catch (error) { // Inicia catch
      res.status(500).json({ msg: "Erro ao buscar tarefas.", erro: error.message }); // Define status 500 (Internal Server Error) - erro ao filtrar tarefas por status
    }
  }

  // Método para criar uma nova tarefa
  // Os dados vêm do corpo da requisição (req.body)
  static criarTarefa(req, res) { // Declara o método estático criarTarefa que recebe req e res
    try { // Inicia o bloco try para tentar executar o código
      const { descricao, status, prioridade, responsavel } = req.body; // Extrai os campos descricao, status, prioridade e responsavel do corpo da requisição JSON

      if (!descricao || !status || !prioridade || !responsavel) { // Verifica se algum dos campos obrigatórios está faltando (usando operador lógico OR)
        return res.status(400).json({ msg: "Todos os campos são obrigatórios." }); // Define status 400 (Bad Request) - erro do cliente; indica que a requisição está malformada ou faltam dados obrigatórios
      }

      const novaTarefa = TarefaModel.criarTarefa( // Chama o método criarTarefa do modelo, passando os parâmetros extraídos
        descricao, // Passa o valor de descricao
        status, // Passa o valor de status
        prioridade, // Passa o valor de prioridade
        responsavel // Passa o valor de responsavel
      );

      res.status(201).json({ msg: "Tarefa criada com sucesso.", tarefa: novaTarefa }); // Define status 201 (Created) - sucesso específico para criação de recursos; indica que um novo item foi criado com sucesso
    } catch (error) { // Inicia o bloco catch para capturar qualquer erro que ocorra no try
      res.status(500).json({ msg: "Erro ao criar tarefa.", erro: error.message }); // Define status 500 (Internal Server Error) - erro inesperado durante criação da tarefa
    }
  }

  // Método para atualizar uma tarefa existente pelo ID
  static atualizarTarefa(req, res) { // Declara o método estático atualizarTarefa que recebe req e res
    try { // Inicia o bloco try
      const { id } = req.params; // Extrai o id dos parâmetros da URL
      const { descricao, status, prioridade, responsavel } = req.body; // Extrai os campos do corpo da requisição

      const tarefa = TarefaModel.buscarTarefaPorId(id); // Chama o modelo para buscar a tarefa pelo id
      if (!tarefa) { // Verifica se a tarefa não foi encontrada
        return res.status(404).json({ msg: "Tarefa não encontrada." }); // Define status 404 (Not Found) - tarefa a ser atualizada não existe
      }

      const tarefaAtualizada = TarefaModel.atualizarTarefa( // Chama o modelo para atualizar a tarefa
        id, // Passa o id
        descricao, // Passa a nova descricao
        status, // Passa o novo status
        prioridade, // Passa a nova prioridade
        responsavel // Passa o novo responsável
      );

      res.status(200).json({ msg: "Tarefa atualizada com sucesso.", tarefa: tarefaAtualizada }); // Define status 200 (OK) - confirma que a atualização foi realizada com sucesso
    } catch (error) { // Inicia o bloco catch
      res.status(500).json({ msg: "Erro ao atualizar tarefa.", erro: error.message }); // Define status 500 (Internal Server Error) - erro no servidor durante atualização
    }
  }

  // Método para deletar uma tarefa pelo ID
  static deletarTarefa(req, res) { // Declara o método estático deletarTarefa que recebe req e res
    try { // Inicia o bloco try
      const { id } = req.params; // Extrai o id dos parâmetros da URL
      const tarefa = TarefaModel.buscarTarefaPorId(id); // Chama o modelo para verificar se a tarefa existe

      if (!tarefa) { // Verifica se a tarefa não foi encontrada
        return res.status(404).json({ msg: "Tarefa não encontrada." }); // Define status 404 (Not Found) - tarefa a ser deletada não existe
      }

      TarefaModel.deletarTarefa(id); // Chama o modelo para deletar a tarefa pelo id
      res.status(200).json({ msg: "Tarefa deletada com sucesso." }); // Define status 200 (OK) - confirma que a deleção foi realizada com sucesso
    } catch (error) { // Inicia o bloco catch
      res.status(500).json({ msg: "Erro ao deletar tarefa.", erro: error.message }); // Define status 500 (Internal Server Error) - erro inesperado durante deleção
    }
  }
}

