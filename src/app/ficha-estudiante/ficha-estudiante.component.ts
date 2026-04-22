import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [FormsModule], // Permite usar ngModel
  templateUrl: './ficha-estudiante.component.html',
  styleUrls: ['./ficha-estudiante.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FichaEstudianteComponent {

  // Datos del formulario (enlace bidireccional)
  nombre = '';
  codigo: number | null = null;
  programa = '';
  semestre = 1;
  correo = '';
  tieneBeca = false;
  colorFavorito = '#ffffff';

  // Estado reactivo con signals
  contadorGuardados = signal(0);
  estado = signal('Sin guardar');

  // Controla si el botón guardar debe habilitarse
  puedeGuardar = computed(() => {
    return this.nombre.trim() !== '' && this.correo.trim() !== '';
  });

  // Guarda los datos y actualiza el estado
  guardar(): void {
    const data = {
      nombre: this.nombre,
      codigo: this.codigo,
      programa: this.programa,
      semestre: this.semestre,
      correo: this.correo,
      tieneBeca: this.tieneBeca,
      colorFavorito: this.colorFavorito,
    };

    console.log('Datos guardados:', data);
    alert('Datos guardados correctamente ✅');

    this.contadorGuardados.update(v => v + 1);
    this.estado.set('Guardado ✓');
  }

  // Reinicia el formulario
  limpiar(): void {
    this.nombre = '';
    this.codigo = null;
    this.programa = '';
    this.semestre = 1;
    this.correo = '';
    this.tieneBeca = false;
    this.colorFavorito = '#ffffff';

    this.estado.set('Sin guardar');
  }

  // Valida que el correo sea institucional
  correoValido(): boolean {
    return this.correo.endsWith('@unipaz.edu.co');
  }
}