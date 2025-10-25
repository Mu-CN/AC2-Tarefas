import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="container mx-auto p-4">
      <header class="text-center mb-8">
        <h1 class="text-3xl font-extrabold text-gray-800">Gerenciador de Tarefas</h1>
      </header>
      <main>
        <router-outlet />
      </main>
    </div>
  `,
  styles: [
    `
      .container {
        max-width: 800px;
      }
    `,
  ],
})
export class App {
  title = 'gerenciador-tarefas';
}