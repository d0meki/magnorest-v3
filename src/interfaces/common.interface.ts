export interface ResponseCommon {
  success: boolean;
  lugares: Lugar[];
  pagos: Pago[];
  delivery: Delivery[];
  documentosIdentidades: DocumentoIdentidad[];
}

export interface Delivery {
  delivery: string;
}

export interface Lugar {
  name: string;
}

export interface Pago {
  name: string;
}

export interface DocumentoIdentidad {
  id: number;
  codigo_clasificador: string;
  descripcion: string;
}
