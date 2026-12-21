// evelyntec.com

import { FiguraGeometrica } from './figura-geometrica';

// Representa un triángulo definido por la medida de sus tres lados.
export class TrianguloEscaleno extends FiguraGeometrica {
  private ladoA: number;
  private ladoB: number;
  private ladoC: number;

  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('Triángulo');
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  // Perímetro del triángulo: P = a + b + c.
  calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}