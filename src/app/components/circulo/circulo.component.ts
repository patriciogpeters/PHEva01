import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonItem,
  IonInput,
  IonButton,
  IonText
} from '@ionic/angular';
import { Circulo } from '../../models/figuras';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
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
    IonText
  ]
})
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {
    if (this.radio !== null && this.radio > 0) {
      const circulo = new Circulo(Number(this.radio));
      this.perimetro = circulo.calcularPerimetro();
      this.mostrarResultado = true;
    } else {
      this.mostrarResultado = false;
    }
  }
}