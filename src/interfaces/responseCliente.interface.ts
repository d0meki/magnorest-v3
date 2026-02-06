export interface ResponseCliente {
  success: boolean;
  cliente: Cliente;
}

export interface Cliente {
  id: number;
  nombre: string;
  ci_nit: string;
  complemento?: string;
  empresa?: string;
  correo?: string;
  telefono?: string;
  contador_visitas?: number;
  created_at?: Date;
  updated_at?: Date;
}
