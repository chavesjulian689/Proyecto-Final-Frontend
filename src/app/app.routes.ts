import { inject } from '@angular/core';
import { SesionService } from './services/sesion/sesion-service';


import { Routes, CanActivateFn, Router  } from '@angular/router';
import { Login } from './components/login/login';
import { RegistroComponent } from './components/registro-component/registro-component';
import { ServiciosListComponent } from './components/servicios-list.component/servicios-list.component';
import { ProfesionalesListComponent } from './components/profesionales-list.component/profesionales-list.component';
import { HorariosListComponent } from './components/horarios-list.component/horarios-list.component';
import { ReservarCitaComponent } from './components/reservar-cita.component/reservar-cita.component';
import { MisCitasComponent } from './components/mis-citas.component/mis-citas.component';
import { AdminServiciosComponent } from './components/admin-servicios.component/admin-servicios.component';
import { AdminProfesionalesComponent } from './components/admin-profesionales.component/admin-profesionales.component';
import { UsuarioCrear } from './components/usuario-crear/usuario-crear';
import { UsuarioEditar } from './components/usuario-editar/usuario-editar';
import { UsuariosComponent } from './components/usuarios-component/usuarios-component';


const adminGuard: CanActivateFn = () => {
  const sesion = inject(SesionService);
  const router = inject(Router);
  
  if (sesion.esAdmin()) return true;
  
  router.navigate(['/servicios']);
  return false;
};

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'registro', component: RegistroComponent },
  { path: 'servicios', component: ServiciosListComponent },
  { path: 'profesionales', component: ProfesionalesListComponent },
  { path: 'horarios', component: HorariosListComponent, canActivate: [adminGuard] },
  { path: 'reservar/:id', component: ReservarCitaComponent },
  { path: 'mis-citas', component: MisCitasComponent },
  { path: 'admin/servicios', component: AdminServiciosComponent, canActivate: [adminGuard] },
  { path: 'admin/profesionales', component: AdminProfesionalesComponent, canActivate: [adminGuard]},
  { path: 'usuario/crear', component: UsuarioCrear },
  { path: 'usuario/editar', component: UsuarioEditar },
  { path: 'usuario/components', component: UsuariosComponent },
  { path: '**', redirectTo: 'login' }
];