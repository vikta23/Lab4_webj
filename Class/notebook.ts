export class Notebook {
  name: string;
  k: number;

  constructor(name: string, k: number) {
    this.name = name;
    this.k = k;
  }

  getCost(): number {
    return 15 * this.k;
  }
}
