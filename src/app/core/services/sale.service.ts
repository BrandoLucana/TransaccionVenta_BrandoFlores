import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Venta } from '../../shared/models/sale.model';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private ventas: Venta[] = [];
  private nextId = 1;

  constructor(private productService: ProductService) {}

  registrarVenta(venta: Omit<Venta, 'id' | 'fecha'>): Observable<Venta> {
    const nuevaVenta: Venta = {
      ...venta,
      id: this.nextId++,
      fecha: new Date()
    };
    this.ventas.push(nuevaVenta);

    // Actualizar stock de cada producto vendido
    venta.items.forEach(item => {
      this.productService.actualizarStock(item.productoId, item.cantidad).subscribe();
    });

    return of(nuevaVenta).pipe(delay(400));
  }

  obtenerVentas(): Observable<Venta[]> {
    return of(this.ventas).pipe(delay(300));
  }

  obtenerVentaPorId(id: number): Observable<Venta | undefined> {
    const venta = this.ventas.find(v => v.id === id);
    return of(venta).pipe(delay(200));
  }
}