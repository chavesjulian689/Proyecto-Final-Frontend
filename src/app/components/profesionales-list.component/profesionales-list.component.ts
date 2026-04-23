import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ProfesionalService } from '../../services/profesional/profesional-service';
import { Profesional } from '../../models/profesional';

@Component({
  selector: 'app-profesionales-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profesionales-list.component.html',
  styleUrl: './profesionales-list.component.css',
})
export class ProfesionalesListComponent implements OnInit {
  profesionales: Profesional[] = [];
  private profService = inject(ProfesionalService);
  ngOnInit() { this.profService.obtenerProfesionales().subscribe(data => this.profesionales = data); }
}