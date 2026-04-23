import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiciosService } from '../../services/servicios/servicios-service';
import { Servicio } from '../../models/servicios';

@Component({
  selector: 'app-servicios-list', standalone: true, imports: [CommonModule, RouterLink],
  templateUrl: './servicios-list.component.html'
})
export class ServiciosListComponent implements OnInit {
  servicios: Servicio[] = [];
  private service = inject(ServiciosService);
  ngOnInit() { this.service.obtenerServicios().subscribe(d => this.servicios = d); }
}