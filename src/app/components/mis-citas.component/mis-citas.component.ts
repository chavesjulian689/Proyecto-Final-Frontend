import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { CitaService } from '../../services/citas/citas-service';
import { Cita } from '../../models/citas';

@Component({
  selector: 'app-mis-citas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mis-citas.component.html',
  styleUrl: './mis-citas.component.css',
})
export class MisCitasComponent implements OnInit {
  citas: Cita[] = [];
  private citaService = inject(CitaService);
  ngOnInit() { this.citaService.obtenerMisCitas().subscribe(data => this.citas = data); }
}