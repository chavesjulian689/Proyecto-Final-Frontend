import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServiciosService } from '../../services/servicios/servicios-service';
import { Servicio } from '../../models/servicios';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-servicios.component.html',
  styleUrl: './admin-servicios.component.css',
})
export class AdminServiciosComponent implements OnInit {
  private service = inject(ServiciosService);
  servicios: Servicio[] = [];
  nuevo: Servicio = { nombre: '', descripcion: '', duracion: 0, precio: 0 };

  ngOnInit() { this.service.obtenerServicios().subscribe(d => this.servicios = d); }
  guardar() {
    this.service.crearServicio(this.nuevo).subscribe({ next: () => { Swal.fire('Creado', '', 'success'); this.ngOnInit(); this.nuevo = { nombre: '', descripcion: '', duracion: 0, precio: 0 }; }});
  }
  eliminar(id: number) {
    Swal.fire({ title: '¿Eliminar?', icon: 'warning', showCancelButton: true }).then(r => {
      if (r.isConfirmed) this.service.eliminarServicio(id).subscribe(() => this.ngOnInit());
    });
  }
}