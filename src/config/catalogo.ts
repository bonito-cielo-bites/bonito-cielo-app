import type { ProductoCatalogo } from '../types';

export const CATALOGO: Record<'pandebonos' | 'confitura', ProductoCatalogo> = {
  pandebonos: {
    nombre: 'Minipandebonitos',
    presentaciones: [
      { id: 'p_fam', nombre: 'Familiar (50 und)', precio: 56000 },
      { id: 'p_com', nombre: "Pa' compartir (25 und)", precio: 29000 },
      { id: 'p_ant', nombre: "Pal' antojo (13 und)", precio: 16500 },
    ],
  },
  confitura: {
    nombre: 'Confitura Frutos Rojos',
    presentaciones: [
      { id: 'c_105', nombre: 'Pequeña (105 ml)', precio: 8000 },
      { id: 'c_140', nombre: 'Grande (140 ml)', precio: 17000 },
    ],
  },
};

export const PUNTOS_DISTRIBUCION = ['Cafeto - Sur', 'Manzanares - Sur', 'Aranjuez - Centro'];
export const MEDIOS_PAGO = ['Efectivo', 'Transferencia', 'Datáfono'];
