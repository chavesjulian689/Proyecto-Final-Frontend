export interface Profesional {
  id?: number;
  nombre: string;
  especialidad: string;
  correo: string;
  telefono?: number;
  estado: string;
  servicios?: { id: number }[];
}