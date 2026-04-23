import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SesionService } from './services/sesion/sesion-service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private router = inject(Router);
  public sesionService = inject(SesionService);

  ngOnInit(): void {
    // Intenta restaurar la sesión al cargar la app
    this.sesionService.cargarDatos().subscribe({
      next: (data) => {
        // Sesión válida: el rol ya está guardado en sesionService
        console.log('Sesión activa:', data.nombre);
      },
      error: (err: HttpErrorResponse) => {
        // 401 = No hay sesión activa (comportamiento normal para usuarios no logueados)
        if (err.status === 401) {
          console.log('Usuario no autenticado, redirigiendo a login');
          this.router.navigate(['/login']);
        } 
        // Otros errores (0 = CORS/red, 500 = servidor, etc.)
        else {
          console.error('Error al verificar sesión:', err);
          this.router.navigate(['/login']);
        }
      }
    });
  }

  cerrarSesion(): void {
    this.sesionService.logout().subscribe({
      next: () => {
        this.sesionService.limpiar();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Error al cerrar sesión', err);
        this.sesionService.limpiar();
        this.router.navigate(['/login']);
      }
    });
  }
}