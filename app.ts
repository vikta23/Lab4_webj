import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { NotebookComponent } from './notebook/notebook';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ Header, NotebookComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('notebook-app');
}
