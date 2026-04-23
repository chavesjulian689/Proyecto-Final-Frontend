import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProfesionalService } from '../../services/profesional/profesional-service';
import { HorarioService } from '../../services/horario/horario-service';
import { CitaService } from '../../services/citas/citas-service';
import { Profesional } from '../../models/profesional';
import { Horario } from '../../models/horario';
import Swal from 'sweetalert2';
import { Cita } from '../../models/citas';

@Component({
  selector: 'app-reservar-cita', standalone: true, imports: [CommonModule, FormsModule],
  templateUrl: './reservar-cita.component.html'
})
export class ReservarCitaComponent implements OnInit {
  private route = inject(ActivatedRoute); private router = inject(Router);
  private profService = inject(ProfesionalService); private horarioService = inject(HorarioService); private citaService = inject(CitaService);
  
  profesionales: Profesional[] = [];
  horarios: Horario[] = [];
  servicioId: number = 0; // Cambiado de number | null a number
  cita: any = { profesionalId: 0, horarioId: 0, observacion: '' }; // Cambiado null por 0

  ngOnInit() {
    this.servicioId = +this.route.snapshot.paramMap.get('id')!;
    this.profService.obtenerProfesionales().subscribe(d => this.profesionales = d);
  }

  cargarHorarios(event: any) {
    const profId = event.target.value;
    this.horarioService.obtenerPorProfesional(+profId).subscribe(d => 
      this.horarios = d.filter(h => h.disponible === 'DISPONIBLE')
    );
  }

   reservar() {
    // Búsqueda segura evitando comparación number vs null
    const horarioSel = this.horarios.find(h => h.id === Number(this.cita.horarioId));

    const payload: Cita = {
      servicio: { id: this.servicioId } as any,
      profesional: { id: this.cita.profesionalId } as any,
      horario: { id: this.cita.horarioId } as any,
      fecha: horarioSel?.fecha || '',
      hora: horarioSel?.hora || '',
      observacion: this.cita.observacion
    };

    this.citaService.crearCita(payload).subscribe({
      next: () => { Swal.fire('Éxito', 'Cita reservada correctamente', 'success'); this.router.navigate(['/mis-citas']); },
      error: (err) => Swal.fire('Error', err.error?.message || 'No se pudo reservar', 'error')
    });
  }
}