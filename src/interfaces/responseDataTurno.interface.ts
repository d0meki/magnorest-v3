export interface ResponseTurno {
  status: boolean;
  msj: string;
  turno?: TurnoIngreso;
}

export interface TurnoIngreso {
  id: number;
  fecha: Date;
  turno: number;
  estado: number;
  hora_inicio: string;
  hora_fin?: string;
  ventas?: number;
  nro_transacciones: number;
  user_id: number;
  sucursal_id: number;
}
