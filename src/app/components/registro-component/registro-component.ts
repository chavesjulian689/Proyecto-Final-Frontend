import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../services/usuario/usuario-service';
import { Usuario } from '../../models/usuario';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro-component.html',
  styleUrl: './registro-component.css'
})
export class RegistroComponent {
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);
  nuevoUsuario: Usuario = { nombre: '', correo: '', contrasena: '', rol: 'USUARIO' };

  registrar() {
    if (!this.nuevoUsuario.nombre || !this.nuevoUsuario.correo || !this.nuevoUsuario.contrasena) {
      Swal.fire('Error', 'Completa todos los campos', 'error'); return;
    }
    this.usuarioService.crearUsuario(this.nuevoUsuario).subscribe({
      next: () => { Swal.fire('Éxito', 'Usuario registrado correctamente', 'success'); this.router.navigate(['/login']); },
      error: () => Swal.fire('Error', 'No se pudo registrar. El correo ya existe.', 'error')
    });
  }
}