export interface Turno {
  id: number;
  nombre_usuario: string;
  nombre_sucursal: string;
  fecha_turno: Date;
  turno: number;
  ventas?: number | null;
}
