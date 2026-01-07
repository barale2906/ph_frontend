import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-health-check',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="health-check-container">
      <h1>Health Check</h1>
      <button (click)="checkHealth()" [disabled]="loading">
        {{ loading ? 'Verificando...' : 'Verificar Conexión' }}
      </button>
      
      @if (result) {
        <div class="result" [class.success]="result.success" [class.error]="!result.success">
          @if (result.success) {
            <p>✅ Conexión exitosa con el backend</p>
            <pre>{{ result.data | json }}</pre>
          } @else {
            <p>❌ Error al conectar con el backend</p>
            <p>{{ result.error }}</p>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .health-check-container {
      padding: 2rem;
      max-width: 600px;
      margin: 0 auto;
    }
    
    h1 {
      margin-bottom: 1.5rem;
    }
    
    button {
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin-bottom: 1rem;
    }
    
    button:hover:not(:disabled) {
      background-color: #0056b3;
    }
    
    button:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
    
    .result {
      padding: 1rem;
      border-radius: 4px;
      margin-top: 1rem;
    }
    
    .result.success {
      background-color: #d4edda;
      border: 1px solid #c3e6cb;
      color: #155724;
    }
    
    .result.error {
      background-color: #f8d7da;
      border: 1px solid #f5c6cb;
      color: #721c24;
    }
    
    pre {
      background-color: rgba(0, 0, 0, 0.1);
      padding: 0.5rem;
      border-radius: 4px;
      overflow-x: auto;
      margin-top: 0.5rem;
    }
  `]
})
export class HealthCheckComponent implements OnInit {
  loading = false;
  result: { success: boolean; data?: any; error?: string } | null = null;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Opcional: verificar automáticamente al cargar
    // this.checkHealth();
  }

  checkHealth() {
    this.loading = true;
    this.result = null;
    this.cdr.detectChanges();

    this.http.get<any>('http://localhost:8000/api/health').subscribe({
      next: (data) => {
        console.log('Respuesta recibida:', data);
        this.result = { success: true, data };
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error en la petición:', error);
        console.error('Estado del error:', error.status);
        console.error('Mensaje del error:', error.message);
        console.error('Error completo:', JSON.stringify(error, null, 2));
        
        // Si hay una respuesta del servidor, mostrarla
        if (error.error) {
          console.log('Error del servidor:', error.error);
        }
        
        this.result = {
          success: false,
          error: error.error?.message || error.message || JSON.stringify(error) || 'Error desconocido al conectar con el backend'
        };
        this.loading = false;
        this.cdr.detectChanges();
      },
      complete: () => {
        console.log('Petición completada');
        // Asegurarse de que loading se ponga en false incluso si hay algún problema
        if (this.loading) {
          this.loading = false;
          this.cdr.detectChanges();
        }
      }
    });
  }
}

