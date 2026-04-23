import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, output } from '@angular/core';
import { FormsModule as FromsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario/usuario-service';
import { Usuario } from '../../models/usuario';
import { ProfesionalService } from '../../services/profesional/profesional-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuario-crear',
  standalone: true,
  imports: [FromsModule, CommonModule],
  templateUrl: './usuario-crear.html',
  styleUrl: './usuario-crear.css',
})
export class UsuarioCrear {
  private usuarioService = inject(UsuarioService);
  private profesionalService = inject(ProfesionalService);
  private router = inject(Router);




  @Output() usuarioCreado = new EventEmitter<void>();
  @Output() cerrarModal = new EventEmitter<void>();

  profesionales: any[] = [];
  profesionalSeleccionado: string = '';

  usuarioNuevo: Usuario = {
    nombre: '',
    correo: '',
    contrasena: '',
    rol: '',
    fechaRegistro: ''
  };

  ngOnInit(): void {
    this.obtenerProfesionales();
  }
  obtenerProfesionales(): void {
    this.profesionalService.obtenerProfesionales().subscribe({
      next: (data) => {
        this.profesionales = data;
      },
      error: (error) => {
        console.error('Error al obtener los profesionales:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo obtener los profesionales.',
        });
      },
    });
  }

  guardarUsuario(): void {
    const nombre = this.usuarioNuevo.nombre;
    const correo = this.usuarioNuevo.correo;
    const contrasena = this.usuarioNuevo.contrasena;
    const rol = this.usuarioNuevo.rol;
    const fechaRegistro = new Date().toISOString();

    if (!nombre || !correo || !contrasena || !rol) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Por favor, complete todos los campos.',
      });
      return;
    }

    const clienteParaGuardar: Usuario = {
      nombre,
      correo,
      contrasena,
      rol,
      fechaRegistro
    };

    this.usuarioService.crearUsuario(clienteParaGuardar).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: 'Usuario  creado con éxito.',
        });
        this.usuarioCreado.emit();
      },
      error: (error) => {
        if (error.status === 401) {
          this.router.navigate(['/usuarios']); //aqui va el login
          return;
        }
        if (error.status === 403) {
          this.router.navigate(['/usuarios']); //aqui va el Sin permisos
          return;
        }
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo crear el usuario.',
        });
      },
    });
  }

  cerrar(): void {
    this.cerrarModal.emit();
  }
}

