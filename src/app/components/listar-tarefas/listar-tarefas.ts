import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa';

@Component({
  selector: 'app-listar-tarefas',
  imports: [CommonModule, RouterLink],
  template: `
    <h2 class="text-xl font-bold mb-4">Lista de Tarefas</h2>

    <div class="mb-4 p-3 bg-gray-100 rounded-md">
      <p>
        Total:
        <span class="font-semibold">{{ tarefaService.totalTarefas() }}</span> |
        Concluídas:
        <span class="font-semibold text-green-600">{{
          tarefaService.tarefasConcluidas()
        }}</span>
        | Pendentes:
        <span class="font-semibold text-red-600">{{
          tarefaService.tarefasPendentes()
        }}</span>
      </p>
    </div>

    @if (tarefaService.listaTarefas().length === 0) {
      <p class="text-lg text-gray-500 italic mt-8">
        Nenhuma tarefa cadastrada.
      </p>
    } @else {
      <ul class="space-y-3">
        @for (tarefa of tarefaService.listaTarefas(); track tarefa.id) {
          <li
            class="flex items-center justify-between p-3 border rounded-md shadow-sm transition duration-150"
            role="listitem"
            [class]="tarefa.concluida ? 'border-green-300' : 'border-blue-300 bg-blue-50'"
          >
            <div class="flex-1 min-w-0 mr-4">
              <span
                class="block font-medium"
                role="presentation"
                [class.line-through]="tarefa.concluida"
                [class.text-blue-700]="!tarefa.concluida"
                [class.text-green-700]="tarefa.concluida"
                [style.text-decoration]="tarefa.concluida ? 'line-through' : 'none'"
                [style.font-weight]="tarefa.concluida ? 'normal' : 'bold'"
              >
                {{ tarefa.descricao }}
              </span>
              <small class="text-gray-500 block">
                Prazo: {{ tarefaService.formatoPrazo(tarefa.prazo) }}
              </small>
            </div>

            <div class="flex space-x-2">
              <button
                (click)="marcarConcluida(tarefa.id)"
                type="button"
                class="px-3 py-1 text-sm text-white font-medium rounded-md transition duration-150"
                [class]="
                  tarefa.concluida
                    ? 'bg-blue-500 hover:bg-blue-600'
                    : 'bg-blue-500 hover:bg-blue-600'
                "
              >
                {{ tarefa.concluida ? 'Reverter' : 'Concluir' }}
              </button>
              <button
                (click)="removerTarefa(tarefa.id)"
                type="button"
                class="px-3 py-1 text-sm text-red font-medium rounded-md bg-red-600 hover:bg-red-700 transition duration-150"
                aria-label="Remover Tarefa"
              >
                Remover
              </button>
            </div>
          </li>
        }
      </ul>
    }

    <div class="mt-8 text-center">
      <a [routerLink]="['/cadastro']" class="text-blue-500 hover:underline"
        >Voltar ao Cadastro</a
      >
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        max-width: 600px;
        margin: 2rem auto;
        padding: 20px;
        border: 1px solid #ccc;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListarTarefasComponent {

  public tarefaService = inject(TarefaService);

  removerTarefa(id: number): void {
    this.tarefaService.remover(id);
  }

  marcarConcluida(id: number): void {
    this.tarefaService.marcarConcluida(id);
  }
}
