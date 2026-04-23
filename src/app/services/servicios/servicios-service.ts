import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Servicio } from '../../models/servicios';

@Injectable({ providedIn: 'root' })
export class ServiciosService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/servicios';

  obtenerServicios(): Observable<Servicio[]> { return this.http.get<Servicio[]>(this.apiUrl, { withCredentials: true }); }
  crearServicio(servicio: Servicio): Observable<Servicio> { return this.http.post<Servicio>(this.apiUrl, servicio, { withCredentials: true }); }
  actualizarServicio(id: number, servicio: Servicio): Observable<Servicio> { return this.http.put<Servicio>(`${this.apiUrl}/${id}`, servicio, { withCredentials: true }); }
  eliminarServicio(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`, { withCredentials: true }); }
}