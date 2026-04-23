import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { HorarioService } from '../../services/horario/horario-service';
import { Horario } from '../../models/horario';

@Component({
  selector: 'app-horarios-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './horarios-list.component.html',
  styleUrl: './horarios-list.component.css',
})
export class HorariosListComponent implements OnInit {
  horarios: Horario[] = [];
  private horarioService = inject(HorarioService);
  ngOnInit() { this.horarioService.obtenerHorarios().subscribe(data => this.horarios = data); }
}