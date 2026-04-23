import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SesionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/sesion';

  rol: string | null = null;
  nombre: string | null = null;
  estaLogueado: boolean = false;

  login(correo: string, contrasena: string): Observable<any> {
    const params = new HttpParams()
      .set('correo', correo)
      .set('contrasena', contrasena);
    
    return this.http.post(`${this.apiUrl}/login`, null, { 
      params, 
      withCredentials: true,
      responseType: 'text'  // Backend devuelve string
    });
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, null, { 
      withCredentials: true,
      responseType: 'text'  // ✅ AGREGAR ESTO: Backend devuelve "Sesión cerrada"
    });
  }

  obtenerSesion(): Observable<any> {
    return this.http.get(`${this.apiUrl}/me`, { withCredentials: true }).pipe(
      tap((data: any) => {
        if (data) {
          this.rol = data.rol;
          this.nombre = data.nombre;
          this.estaLogueado = true;
        }
      })
    );
  }

  cargarDatos(): Observable<any> {
    return this.obtenerSesion();
  }

  limpiar() {
    this.rol = null;
    this.nombre = null;
    this.estaLogueado = false;
  }

  esAdmin(): boolean {
    return this.rol === 'ADMIN'; 
  }
}