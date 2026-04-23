export interface Horario {
    id?: number;
    fecha: string; // Formato: YYYY-MM-DD
    hora: string;  // Formato: HH:mm:ss
    disponible: string; // "DISPONIBLE" o "OCUPADO"
    profesional: { id: number; nombre: string }; // Para mostrar nombre sin llamada extra
}