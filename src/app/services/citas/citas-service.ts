import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cita } from '../../models/citas';

@Injectable({ providedIn: 'root' })
export class CitaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/cita';

  obtenerMisCitas(): Observable<Cita[]> { return this.http.get<Cita[]>(`${this.apiUrl}/mis-citas`, { withCredentials: true }); }
  obtenerTodas(): Observable<Cita[]> { return this.http.get<Cita[]>(this.apiUrl, { withCredentials: true }); }
  crearCita(cita: Cita): Observable<Cita> { return this.http.post<Cita>(this.apiUrl, cita, { withCredentials: true }); }
  actualizarCita(id: number, cita: Cita): Observable<Cita> { return this.http.put<Cita>(`${this.apiUrl}/${id}`, cita, { withCredentials: true }); }
  eliminarCita(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`, { withCredentials: true }); }
}