import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'cadastro',
    loadComponent: () =>
      import('./components/cadastrar-tarefa/cadastrar-tarefa').then(
        (m) => m.CadastrarTarefaComponent
      ),
  },
  {
    path: 'lista',
    loadComponent: () =>
      import('./components/listar-tarefas/listar-tarefas').then(
        (m) => m.ListarTarefasComponent
      ),
  },

  { path: '', redirectTo: '/cadastro', pathMatch: 'full' },
  { path: '**', redirectTo: '/cadastro' },
];
