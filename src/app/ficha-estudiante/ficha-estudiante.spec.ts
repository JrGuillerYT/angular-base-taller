import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FichaEstudianteComponent } from './ficha-estudiante.component';

describe('FichaEstudianteComponent', () => {
  let component: FichaEstudianteComponent;
  let fixture: ComponentFixture<FichaEstudianteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Importa el componente standalone
      imports: [FichaEstudianteComponent],
    }).compileComponents();

    // Crea la instancia del componente para pruebas
    fixture = TestBed.createComponent(FichaEstudianteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Verifica que el componente se cree correctamente
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});