export interface Cita {
    id?: number;
    fecha: string;
    hora: string;
    observacion?: string;
    usuario?: { id: number; nombre: string };
    profesional?: { id: number; nombre: string };
    servicio?: { id: number; nombre: string };
    horario?: { id: number };
}