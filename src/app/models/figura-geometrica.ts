// evelyntec.com

// Clase base abstracta que define el contrato común de las figuras geométricas.
export abstract class FiguraGeometrica {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Cada subclase debe implementar su propia fórmula de perímetro.
  abstract calcularPerimetro(): number;
}
