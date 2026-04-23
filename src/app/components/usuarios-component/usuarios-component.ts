import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { catchError, map, Observable, of, startWith } from 'rxjs';
import { UsuarioService } from '../../services/usuario/usuario-service';
import { Usuario } from '../../models/usuario';
import Swal from 'sweetalert2';
import { UsuarioCrear } from '../usuario-crear/usuario-crear';
import { UsuarioEditar } from '../usuario-editar/usuario-editar';
import { HttpClient } from '@angular/common/http';

export interface UsuariosState {
  loading: boolean;
  data: Usuario[];
  error: string | null;
}

@Component({
  selector: 'app-usuarios-component',
  standalone: true,
  imports: [CommonModule, UsuarioCrear],
  templateUrl: './usuarios-component.html',
  styleUrl: './usuarios-component.css',
})
export class UsuariosComponent {

  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);
  private apiUrl = 'http://localhost:8080/api/clientes';
  private http = inject(HttpClient);
  
  modalCrearAbierto = false;
  modalEditarAbierto = false;
  
  usuarioSeleccionado: Usuario | null = null;
  

  estado$: Observable<UsuariosState>;
  
  constructor() {
    this.estado$ = this.obtenerUsuarios();
  }

  obtenerUsuarios(): Observable<UsuariosState> {
    return this.usuarioService.obtenerUsuarios().pipe(
      map((usuarios) => ({
        loading: false,
        data: usuarios,
        error: null,
      })),
      startWith({
        loading: true,
        data: [],
        error: null,
      }),
      catchError(() =>
        of({
          loading: false,
          data: [],
          error: "Error al obtener los usuarios",
        })
      )
      );
  }
  abrirModalcrear(): void {
    this.modalCrearAbierto = true;
  }

  cerrarModalcrear(): void {
    this.modalCrearAbierto = false; 
  }

    onUsuarioCreado(): void {
    this.cerrarModalcrear();
    this.recargarLista();
  }

  recargarLista(): void {
    this.estado$ = this.obtenerUsuarios();
    this.cdr.detectChanges();
  }
  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario,{
      withCredentials: true
      });
  }
  abrirModalEditar(usuario: Usuario): void {
    this.usuarioSeleccionado = usuario;
    this.modalEditarAbierto = true;
  }

  cerrarModalEditar(): void {
    this.usuarioSeleccionado = null;
    this.modalEditarAbierto = false;
  }

  onUsuarioEditado(): void {
    this.cerrarModalEditar();
    this.recargarLista();
  }
  
  eliminarUsuario(usuario: Usuario): void {
    if (!usuario.id) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo eliminar el usuario',
      });
      return;
    }

    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Quieres eliminar al usuario ${usuario.nombre}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      }).then((result) => {
        if (result.isConfirmed) {
          this.usuarioService.eliminarUsuario(usuario.id!).subscribe({
            next:() => {
              this.recargarLista();
              Swal.fire({
                icon: 'success',
                title: 'Éxito',
                text: `El usuario ${usuario.nombre} ha sido eliminado con éxito.`,
              });
              this.recargarLista();
            },
            error: () => {
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: `No se pudo eliminar al usuario ${usuario.nombre}.`,
              });
            },
          });
        }
      });
  }

  textoFiltro: string = '';

  usuariosFiltrados(clientes: any[]): any[]{

    const filtro = this.textoFiltro.toLowerCase();
    return clientes.filter(
      (cliente) => 
        cliente.nombre?.toLowerCase().includes(filtro) ||
        cliente.apellido?.toLowerCase().includes(filtro) ||
        cliente.id?.toString().includes(filtro),
    );
  }
}
