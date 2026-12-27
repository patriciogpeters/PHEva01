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
import { TrianguloEscaleno } from '../../models/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {
    if (
      this.ladoA !== null && this.ladoA > 0 &&
      this.ladoB !== null && this.ladoB > 0 &&
      this.ladoC !== null && this.ladoC > 0
    ) {
      const triangulo = new TrianguloEscaleno(
        Number(this.ladoA),
        Number(this.ladoB),
        Number(this.ladoC)
      );
      this.perimetro = triangulo.calcularPerimetro();
      this.mostrarResultado = true;
    } else {
      this.mostrarResultado = false;
    }
  }
}