export interface ResponseFactura {
  success: boolean;
  ventas: Factura;
  leyenda: Leyenda;
  venta_detalle: DetalleFactura[];
}

export interface Leyenda {
  id: number;
  fecha: Date;
  codigo_actividad: string;
  descripcion_leyenda: string;
  created_at: Date;
  updated_at: Date;
}

export interface DetalleFactura {
  plato_id: number;
  nombre: string;
  cantidad: string;
  precio: string;
  subtotal: string;
  descuento: string;
}

export interface Factura {
  numero_factura: number;
  cuf: string;
  idcliente: number;
  contador_visitas: number;
  nro_autorizacion: null;
  sucursal: number;
  sucursal_nombre: string;
  codigo_control: null;
  telefono: number;
  fecha_fin: null;
  nit: null;
  fecha_venta: Date;
  hora_venta: string;
  evento_significativo_id: null;
  nombre: string;
  ci_nit: string;
  complemento: null;
  total_venta: string;
  total_descuento: string;
  total_neto: string;
  tipo_pago: string;
  qr: string;
  correo: string;
  leyendaID: number;
  direccion: string;
  codigo_fiscal: number;
}
