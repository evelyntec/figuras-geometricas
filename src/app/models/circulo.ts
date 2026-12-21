// evelyntec.com

import { FiguraGeometrica } from './figura-geometrica';

// Representa un círculo definido por su radio.
export class Circulo extends FiguraGeometrica {
  private radio: number;

  constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  // Perímetro del círculo: P = 2πr.
  calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}
