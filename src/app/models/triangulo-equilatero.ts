// evelyntec.com

import { TrianguloEscaleno } from './triangulo-escaleno';

// Caso particular de triángulo con sus tres lados de igual medida.
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
  }
}
