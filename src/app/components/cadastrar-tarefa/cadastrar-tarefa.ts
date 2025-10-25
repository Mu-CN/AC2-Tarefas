import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TarefaService } from '../../services/tarefa';

@Component({
  selector: 'app-cadastrar-tarefa',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <h2 class="text-xl font-bold mb-4">Cadastrar Nova Tarefa</h2>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
      <div>
        <label for="descricao" class="block text-sm font-medium text-gray-700"
          >Descrição</label
        >
        <input
          id="descricao"
          formControlName="descricao"
          type="text"
          class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
        @if (form.get('descricao')?.hasError('required') && form.get('descricao')?.touched) {
          <p class="text-red-500 text-xs mt-1">A descrição é obrigatória.</p>
        }
      </div>

      <div>
        <label for="prazo" class="block text-sm font-medium text-gray-700"
          >Prazo de Conclusão (Opcional)</label
        >
        <input
          id="prazo"
          formControlName="prazo"
          type="date"
          class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
      </div>

      <button
        type="submit"
        [disabled]="form.invalid"
        class="w-full px-4 py-2 text-white font-semibold rounded-md transition duration-150"
        [class]="form.invalid ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'"
      >
        Cadastrar
      </button>
    </form>

    <div class="mt-6 text-center">
      <a [routerLink]="['/lista']" class="text-blue-500 hover:underline"
        >Ver Lista de Tarefas</a
      >
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        max-width: 400px;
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
export class CadastrarTarefaComponent {
  private fb = inject(FormBuilder);
  private tarefaService = inject(TarefaService);

  form = this.fb.group({
    descricao: ['', [Validators.required]],
    prazo: [null as string | null],
  });

  onSubmit(): void {
    if (this.form.valid) {
      const { descricao, prazo } = this.form.value

      this.tarefaService.adicionar(descricao!, prazo || null);

      this.form.reset({ descricao: '', prazo: null });
    }
  }
}
