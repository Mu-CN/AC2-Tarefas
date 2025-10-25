
export interface Tarefa {
  id: number;
  descricao: string;
  prazo: Date | null;
  concluida: boolean;
  dataCriacao: Date;
}
