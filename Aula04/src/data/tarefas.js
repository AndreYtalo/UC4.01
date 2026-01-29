// Arquivo de dados: Armazena os dados das tarefas em memória (simula um banco de dados).
// Fluxo: Fornece os dados para o modelo manipular; neste projeto, é um array simples exportado.
let tarefas = [
  {
    id: 1, // ID único da tarefa
    descricao: "Estudar Node", // Descrição da tarefa
    status: "pendente", // Status atual (ex.: pendente, concluido)
    prioridade: "alta", // Nível de prioridade
    responsavel: "Andre" // Nome do responsável
  },
  {
    id: 2, // ID único da tarefa
    descricao: "Treinar peito", // Descrição da tarefa
    status: "concluido", // Status atual
    prioridade: "alta", // Nível de prioridade
    responsavel: "Andre" // Nome do responsável
  }
];

// Exporta o array para ser usado em outros arquivos
export { tarefas };
