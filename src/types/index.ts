export interface Presentacion {
  id: string;
  nombre: string;
  precio: number;
}

export interface ProductoCatalogo {
  nombre: string;
  presentaciones: Presentacion[];
}

export interface Usuario {
  id: number;
  username: string;
  password: string;
  role: 'admin' | 'operario';
  nombre: string;
}

export interface ItemInventario {
  id: number;
  producto: string;
  presentacion: string;
  presentacionId: string;
  ubicacion: string;
  lote: string;
  vencimiento: string;
  cantidad: number;
}

export interface LoteAfectado {
  idLote: number;
  cantidadDevolver: number;
}

export interface Venta {
  id: number;
  fecha: string;
  producto: string;
  presentacion: string;
  ubicacion: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
  medioPago: string;
  vendedor: string;
  lotesAfectados: LoteAfectado[];
  cliente: string | null;
  telefono: string | null;
  notas: string | null;
}
