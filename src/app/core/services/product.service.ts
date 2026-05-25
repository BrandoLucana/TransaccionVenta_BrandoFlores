import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Producto } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Abafin 1.8 EC', precio: 25.50, stock: 100, categoria: 'Insecticida' },
    { id: 2, nombre: 'Abamex 1.8 EC', precio: 28.00, stock: 80, categoria: 'Insecticida' },
    { id: 3, nombre: 'Absolute 60 SC', precio: 35.75, stock: 60, categoria: 'Fungicida' },
    { id: 4, nombre: 'Acrobat MZ', precio: 42.20, stock: 50, categoria: 'Fungicida' },
    { id: 5, nombre: 'Admire Pro', precio: 55.90, stock: 40, categoria: 'Insecticida' },
    { id: 6, nombre: 'Advion Cockroach Gel', precio: 18.50, stock: 120, categoria: 'Insecticida' },
    { id: 7, nombre: 'Agri-Mek 0.15 EC', precio: 32.80, stock: 70, categoria: 'Acaricida' },
    { id: 8, nombre: 'Altacor', precio: 48.60, stock: 55, categoria: 'Insecticida' }
  ];

  obtenerProductos(): Observable<Producto[]> {
    return of(this.productos).pipe(delay(300));
  }

  actualizarStock(productoId: number, cantidadVendida: number): Observable<void> {
    const producto = this.productos.find(p => p.id === productoId);
    if (producto) {
      producto.stock -= cantidadVendida;
      if (producto.stock < 0) {
        producto.stock = 0; // No permitir stock negativo
      }
    }
    return of(undefined).pipe(delay(200));
  }
}