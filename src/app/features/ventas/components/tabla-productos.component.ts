import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VentaItem } from '../../../shared/models/sale-item.model';

@Component({
  selector: 'app-tabla-productos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <table class="product-table">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Cantidad</th>
          <th>Precio unitario</th>
          <th>Subtotal</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let item of items">
          <td>{{ item.nombreProducto }}</td>
          <td>{{ item.cantidad }}</td>
          <td>{{ item.precioUnitario | number:'1.2-2' }}</td>
          <td>{{ item.subtotal | number:'1.2-2' }}</td>
          <td>
            <button class="btn btn-danger btn-sm" (click)="onRemove.emit(item.productoId)">
              Eliminar
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: [`
    .product-table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
    }
    .product-table th,
    .product-table td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    .product-table th {
      background-color: #f8f9fa;
      font-weight: 600;
    }
    .product-table tbody tr:hover {
      background-color: #f5f5f5;
    }
    .btn-danger {
      background-color: #d32f2f;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn-danger:hover {
      background-color: #b71c1c;
    }
    .btn-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.875rem;
    }
  `]
})
export class TablaProductosComponent {
  @Input() items: VentaItem[] = [];
  @Output() onRemove = new EventEmitter<number>();
}