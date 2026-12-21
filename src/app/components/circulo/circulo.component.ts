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
import { Circulo } from '../../models/circulo';

// Componente que solicita el radio y muestra el perímetro del círculo.
@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  mensajeError = '';

  // Valida el radio, crea el objeto Circulo y calcula su perímetro.
  calcularPerimetro(): void {
    const radio = Number(this.radio);
    this.perimetro = null;
    this.mensajeError = '';

    if (!radio || radio <= 0) {
      this.mensajeError = 'Ingrese un radio mayor que cero.';
      return;
    }

    const circulo = new Circulo(radio);
    this.perimetro = circulo.calcularPerimetro();
  }
}