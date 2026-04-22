import { Component } from '@angular/core';
import { FichaEstudianteComponent } from './ficha-estudiante/ficha-estudiante.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FichaEstudianteComponent], // Importa el componente principal
  templateUrl: './app.html',
})
export class App {}