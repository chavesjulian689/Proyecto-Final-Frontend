import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfesionalService } from '../../services/profesional/profesional-service';
import { Profesional } from '../../models/profesional';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-profesionales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-profesionales.component.html',
  styleUrl: './admin-profesionales.component.css',
})
export class AdminProfesionalesComponent implements OnInit {
  private service = inject(ProfesionalService);
  profesionales: Profesional[] = [];
  nuevo: Profesional = { nombre: '', especialidad: '', correo: '', estado: 'ACTIVO' };
  editandoId: number | null = null;

  ngOnInit() { this.cargar(); }

  cargar() { this.service.obtenerProfesionales().subscribe(d => this.profesionales = d); }

  guardar() {
    if (!this.nuevo.nombre || !this.nuevo.especialidad || !this.nuevo.correo) {
      Swal.fire('Error', 'Complete nombre, especialidad y correo', 'error'); return;
    }
    const obs = this.editandoId 
      ? this.service.actualizarProfesional(this.editandoId, this.nuevo)
      : this.service.crearProfesional(this.nuevo);
    
    obs.subscribe({
      next: () => {
        Swal.fire('Guardado', this.editandoId ? 'Profesional actualizado' : 'Profesional creado', 'success');
        this.resetForm(); this.cargar();
      },
      error: () => Swal.fire('Error', 'No se pudo guardar', 'error')
    });
  }

  editar(p: Profesional) {
    this.editandoId = p.id!;
    this.nuevo = { ...p };
  }

  eliminar(id: number) {
    Swal.fire({ title: '¿Eliminar?', icon: 'warning', showCancelButton: true }).then(r => {
      if (r.isConfirmed) this.service.eliminarProfesional(id).subscribe(() => this.cargar());
    });
  }

  resetForm() {
    this.nuevo = { nombre: '', especialidad: '', correo: '', estado: 'ACTIVO' };
    this.editandoId = null;
  }
}