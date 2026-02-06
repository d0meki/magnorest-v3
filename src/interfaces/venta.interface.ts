export interface Venta {
  nro_registro: number;
  id: number;
  fecha_venta: Date;
  nombre_delivery: null;
  cliente: string;
  ci_nit: string;
  name: string;
  hora_venta: string;
  turno: number;
  tipo_pago: string;
  total_venta: string;
  estado: string;
  estado_emision: string;
  numero_factura: number;
  lugar: string;
  nro_transaccion: number;
}
