import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Profesional } from '../../models/profesional';

@Injectable({ providedIn: 'root' })
export class ProfesionalService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/profesional';

  obtenerProfesionales(): Observable<Profesional[]> { return this.http.get<Profesional[]>(this.apiUrl, { withCredentials: true }); }
  crearProfesional(profesional: Profesional): Observable<Profesional> { return this.http.post<Profesional>(this.apiUrl, profesional, { withCredentials: true }); }
  actualizarProfesional(id: number, profesional: Profesional): Observable<Profesional> { return this.http.put<Profesional>(`${this.apiUrl}/${id}`, profesional, { withCredentials: true }); }
  eliminarProfesional(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`, { withCredentials: true }); }
}