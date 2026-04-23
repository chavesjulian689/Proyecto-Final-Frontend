import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SesionService } from '../../services/sesion/sesion-service';
import Swal from 'sweetalert2';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private router = inject(Router);
  private sesionService = inject(SesionService);

  correo: string = '';
  contrasena: string = '';

  iniciarSesion(): void {
    const correoVal = this.correo.trim();
    const passVal = this.contrasena.trim();

    if (!correoVal || !passVal) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Por favor, complete todos los campos.' });
      return;
    }

    this.sesionService.login(correoVal, passVal).subscribe({
      next: () => {
        Swal.fire({ icon: 'success', title: 'Éxito', text: 'Inicio de sesión exitoso.' }).then(() => {
          this.router.navigate(['/usuario/components']);
        });
      },
      error: (err: HttpErrorResponse | ProgressEvent) => {
        console.error('Error en login:', err);
        
        let mensaje = 'Error de conexión con el servidor.';
        
        if (err instanceof HttpErrorResponse) {
          if (err.status === 401) mensaje = 'Credenciales incorrectas.';
          else if (err.status === 0) mensaje = 'No se pudo conectar al backend. Verifique CORS y que el servidor esté activo.';
          else if (err.error instanceof ProgressEvent) mensaje = 'Error de red. Verifique su conexión o configuración CORS.';
          else if (typeof err.error === 'string') mensaje = err.error;
        } else {
          mensaje = 'Error inesperado de red.';
        }

        Swal.fire({ icon: 'error', title: 'Error', text: mensaje });
      }
    });
  }
}