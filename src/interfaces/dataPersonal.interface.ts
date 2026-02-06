export interface ResponseComidaPersonal {
  success: boolean;
  ventas: CabeceraPersonal;
  venta_detalle: DetalleVentaPersonal[];
}

export interface DetalleVentaPersonal {
  plato_id: number;
  nombre: string;
  cantidad: string;
  precio: string;
  subtotal: string;
  descuento: string;
}

export interface CabeceraPersonal {
  fecha_venta: Date;
  hora_venta: string;
  nombre: string;
  sucursal: string;
  total_venta: string;
}
