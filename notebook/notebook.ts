import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Notebook } from '../Class/notebook';
import { GeneralNotebook } from '../Class/general-notebook';

@Component({
  selector: 'app-notebook',
  imports: [CommonModule],
  templateUrl: './notebook.html',
  styleUrl: './notebook.css',
})
export class NotebookComponent {
  baseResult = '';
  generalResult = '';

  createBaseNotebook(name: string, k: string) {
    const kNum = Number(k);

    if (!name || !k || kNum <= 0) {
      this.baseResult = 'Помилка: введіть коректні дані!';
      return;
    }
    const nb = new Notebook(name, kNum);
    this.baseResult = `Базовий зошит "${nb.name}", ${nb.k} аркушів. Вартість: ${nb.getCost()} грн.`;
  }

  createGeneralNotebook(name: string, k: string, cover: string) {
    const kNum = Number(k);
    if (!name || !k || kNum <= 0 || !cover) {
      this.generalResult = 'Помилка: введіть коректні дані!';
      return;
    }
    const nb = new GeneralNotebook(name, kNum, cover);
    this.generalResult = `Похідний зошит "${nb.name}", ${nb.k} аркушів, обкладинка: ${nb.coverMaterial}. Вартість: ${nb.getCost()} грн.`;
  }
}

