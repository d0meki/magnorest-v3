export interface ResponsePlatos {
  categoria_id: number;
  categoria_nombre: string;
  platos: Plato[];
}

export interface Plato {
  id: number;
  Plato: string;
  Precio: string;
  PrecioDelivery: null | string;
  imagen: null | string;
  CategoriaNombre: string;
  idCategoria: number;
  orden: number;
}
