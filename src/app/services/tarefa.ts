import { signal, computed, Signal } from '@angular/core';
import { Injectable } from '@angular/core';
import { Tarefa } from '../interfaces/tarefas';

@Injectable({
  providedIn: 'root',
})
export class TarefaService {

  private tarefas = signal<Tarefa[]>([]);

  public listaTarefas: Signal<Tarefa[]> = this.tarefas.asReadonly();


  public totalTarefas: Signal<number> = computed(() => this.tarefas().length);
  public tarefasConcluidas: Signal<number> = computed(() =>
    this.tarefas().filter((t) => t.concluida).length
  );
  public tarefasPendentes: Signal<number> = computed(() =>
    this.totalTarefas() - this.tarefasConcluidas()
  );

  private nextId = 0;

  constructor() {
    this.nextId = this.tarefas().length > 0 ? Math.max(...this.tarefas().map(t => t.id)) + 1 : 1;
  }


  listar(): Signal<Tarefa[]> {
    return this.listaTarefas;
  }


  adicionar(descricao: string, prazo: string | null): void {
    const novaTarefa: Tarefa = {
      id: this.nextId++,
      descricao,
      prazo: prazo ? new Date(prazo) : null,
      concluida: false,
      dataCriacao: new Date(),
    };

    this.tarefas.update((tarefasAtuais) => [...tarefasAtuais, novaTarefa]);
  }

  remover(id: number): void {
    this.tarefas.update((tarefasAtuais) =>
      tarefasAtuais.filter((t) => t.id !== id)
    );
  }

  marcarConcluida(id: number): void {
    this.tarefas.update((tarefasAtuais) =>
      tarefasAtuais.map((t) =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  formatoPrazo(prazo: Date | null): string {
    if (!prazo) {
      return 'Sem prazo';
    }
    return prazo.toLocaleDateString('pt-BR');
  }
}
export type { Tarefa };

