export interface TotalesVenta {
  efectivo: number;
  tarjeta: number;
  pedidosYa: number;
  yango: number;
}

export interface ResumenVentas {
  am: TotalesVenta;
  pm: TotalesVenta;
}
