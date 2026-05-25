import { VentaItem } from './sale-item.model';

export interface Venta {
  id: number;
  clienteId: number;
  clienteNombre: string;
  fecha: Date;
  items: VentaItem[];
  total: number;
}