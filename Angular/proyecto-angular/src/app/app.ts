import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Módulos de Angular Material usados en los ejemplos
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatDividerModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Enlaces oficiales de Angular Material
  protected readonly urlAngularMaterial = 'https://material.angular.dev/';
  protected readonly urlComponentesMaterial = 'https://material.angular.dev/components/categories';

  // Estado reactivo para los ejemplos interactivos
  protected readonly contador = signal(0);
  protected readonly textoEjemplo = signal('Hola desde Angular Material');
  protected readonly saludo = computed(() => `Valor actual: ${this.textoEjemplo()}`);

  // Código de ejemplo para mostrar cómo se añade un componente en .ts y .html
  protected readonly ejemploTs = `import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-root',
  standalone: true,
  // 1. Importa aquí los módulos de Angular Material que vayas a usar
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // 2. Define propiedades o signals que quieras mostrar o modificar
  protected readonly mensaje = signal('Botón pulsado 0 veces');
  private veces = 0;

  protected pulsar(): void {
    this.veces++;
    this.mensaje.set(\`Botón pulsado \${this.veces} veces\`);
  }
}`;

  protected readonly ejemploHtml = `<!-- 3. Usa las etiquetas y directivas de Angular Material en la plantilla -->
<mat-card appearance="outlined">
  <mat-card-header>
    <mat-card-title>Ejemplo de componente</mat-card-title>
  </mat-card-header>
  <mat-card-content>
    <p>{{ mensaje() }}</p>
  </mat-card-content>
  <mat-card-actions>
    <button mat-flat-button color="primary" (click)="pulsar()">
      Pulsar aquí
    </button>
  </mat-card-actions>
</mat-card>`;

  protected incrementar(): void {
    this.contador.update((n) => n + 1);
  }

  protected resetear(): void {
    this.contador.set(0);
  }
}