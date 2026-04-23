import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../../models/usuario';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/usuarios';

  obtenerUsuarios(): Observable<Usuario[]> { return this.http.get<Usuario[]>(this.apiUrl, { withCredentials: true }); }
  crearUsuario(usuario: Usuario): Observable<Usuario> { return this.http.post<Usuario>(this.apiUrl, usuario, { withCredentials: true }); }
  actualizarUsuario(id: number, usuario: Usuario): Observable<Usuario> { return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario, { withCredentials: true }); }
  eliminarUsuario(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`, { withCredentials: true }); }
}