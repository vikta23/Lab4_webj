import { Notebook } from './notebook';

export class GeneralNotebook extends Notebook {
  coverMaterial: string;

  constructor(name: string, k: number, coverMaterial: string) {
    super(name, k);
    this.coverMaterial = coverMaterial;
  }

  override getCost(): number {
    return super.getCost() + 50;
  }
}
