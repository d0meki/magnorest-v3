export interface CierreVentas {
  success: boolean;
  ventas_x_plato: DetalleCierre[];
  ventas_x_categoria: DetalleCierre[];
  ventas_anuladas: DetalleCierre[];
  comida_personal: DetalleCierre[];
  comida_autorizada: DetalleCierre[];
  fecha: Date;
  hora_inicio: string;
  hora_fin: string;
  turno: string;
  tt: number;
  tp: number;
  cierre_caja?: CierreCaja;
}

export interface DetalleCierre {
  nombre: string;
  cantidad: string;
  subtotal: string;
  platos_categoria_id?: number;
}

export interface CierreCaja {
  efectivo?: number;
  linkser?: number;
  pedidosya?: number;
  prepago?: number;
  yango?: number;
  turno_ingreso_id?: number;
}
