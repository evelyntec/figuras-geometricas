// evelyntec.com

import { Component } from '@angular/core';
import { DecimalPipe, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonImg,
  IonInput,
  IonItem,
  IonText,
} from '@ionic/angular';
import { FiguraGeometrica } from '../../models/figura-geometrica';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno';
import { TrianguloEquilatero } from '../../models/triangulo-equilatero';

// Componente que solicita los tres lados y muestra el perímetro del triángulo.
@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    DecimalPipe,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonItem,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mensajeError = '';

  // Valida los lados con la desigualdad triangular y calcula el perímetro.
  calcularPerimetro(): void {
    const a = Number(this.ladoA);
    const b = Number(this.ladoB);
    const c = Number(this.ladoC);
    this.perimetro = null;
    this.mensajeError = '';

    if (!a || !b || !c || a <= 0 || b <= 0 || c <= 0) {
      this.mensajeError = 'Ingrese tres lados mayores que cero.';
      return;
    }

    if (a + b <= c || a + c <= b || b + c <= a) {
      this.mensajeError = 'Estas medidas no forman un triángulo: cada lado debe ser menor que la suma de los otros dos.';
      return;
    }

    const triangulo: FiguraGeometrica =
      a === b && b === c ? new TrianguloEquilatero(a) : new TrianguloEscaleno(a, b, c);
    this.perimetro = triangulo.calcularPerimetro();
  }
}