import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClientService } from '../../../core/services/client.service';
import { ProductService } from '../../../core/services/product.service';
import { SaleService } from '../../../core/services/sale.service';
import { Cliente } from '../../../shared/models/client.model';
import { Producto } from '../../../shared/models/product.model';
import { VentaItem } from '../../../shared/models/sale-item.model';
import { Observable } from 'rxjs';
import { AlertComponent } from '../../../shared/components/alert.component';
import { TablaProductosComponent } from '../components/tabla-productos.component';

@Component({
  selector: 'app-venta-registro',
  standalone: true,
  imports: [AlertComponent, ReactiveFormsModule, CommonModule, TablaProductosComponent],
  template: `
    <div class="container">
      <h1>Registro de Venta</h1>
      <app-alert #alert></app-alert>
      <form [formGroup]="ventaForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="cliente">Cliente:</label>
          <select id="cliente" formControlName="clienteId" class="form-control">
            <option value="">Seleccione un cliente</option>
            <option *ngFor="let cliente of clientes$ | async" [value]="cliente.id">
              {{ cliente.nombre }}
            </option>
          </select>
          <div *ngIf="ventaForm.get('clienteId')?.invalid && ventaForm.get('clienteId')?.touched" class="error-message">
            Cliente es requerido
          </div>
        </div>

        <div class="form-group">
          <label for="producto">Producto:</label>
          <select id="producto" formControlName="productoId" class="form-control">
            <option value="">Seleccione un producto</option>
            <option *ngFor="let producto of productos$ | async" [value]="producto.id">
              {{ producto.nombre }} (Stock: {{ producto.stock }})
            </option>
          </select>
        </div>

        <div class="form-group">
          <label for="cantidad">Cantidad:</label>
          <input type="number" id="cantidad" formControlName="cantidad" class="form-control" min="1">
          <div *ngIf="ventaForm.get('cantidad')?.invalid && ventaForm.get('cantidad')?.touched" class="error-message">
            Cantidad debe ser mayor a 0
          </div>
        </div>

        <button type="submit" class="btn btn-primary" [disabled]="ventaForm.pending || ventaForm.invalid">
          Agregar Producto
        </button>
      </form>

      <div class="table-container">
        <app-tabla-productos [items]="carrito" (onRemove)="removeItem($event)"></app-tabla-productos>
      </div>

      <div class="total-section">
        <p>Total: S/ {{ total | number:'1.2-2' }}</p>
        <button class="btn btn-success" [disabled]="carrito.length === 0" (click)="registrarVenta()">
          Registrar Venta
        </button>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 2rem auto;
      padding: 0 1rem;
    }
    h1 {
      text-align: center;
      color: #2e7d32;
      margin-bottom: 2rem;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #424242;
    }
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ced4da;
      border-radius: 4px;
      font-size: 1rem;
    }
    .error-message {
      color: #d32f2f;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.3s;
    }
    .btn-primary {
      background-color: #1976d2;
      color: white;
    }
    .btn-primary:hover {
      background-color: #1565c0;
    }
    .btn-success {
      background-color: #388e3c;
      color: white;
    }
    .btn-success:hover {
      background-color: #2e7d32;
    }
    .btn:disabled {
      background-color: #bdbdbd;
      cursor: not-allowed;
    }
    .table-container {
      margin: 2rem 0;
      overflow-x: auto;
    }
    .total-section {
      text-align: right;
      margin-top: 2rem;
    }
    .total-section p {
      font-size: 1.25rem;
      font-weight: bold;
      color: #2e7d32;
      margin-bottom: 1rem;
    }
  `]
})
export class VentaRegistroComponent {
  ventaForm: FormGroup;
  clientes$: Observable<Cliente[]>;
  productos$: Observable<Producto[]>;
  carrito: VentaItem[] = [];
  total: number = 0;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private productService: ProductService,
    private saleService: SaleService
  ) {
    this.clientes$ = this.clientService.obtenerClientes();
    this.productos$ = this.productService.obtenerProductos();

    this.ventaForm = this.fb.group({
      clienteId: ['', Validators.required],
      productoId: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit() {
    if (this.ventaForm.valid) {
      const { clienteId, productoId, cantidad } = this.ventaForm.value;
      this.clientes$.subscribe(clientes => {
        const cliente = clientes.find(c => c.id === clienteId);
        this.productos$.subscribe(productos => {
          const producto = productos.find(p => p.id === productoId);
          if (cliente && producto) {
            // Verificar stock
            if (cantidad > producto.stock) {
              alert(`No hay suficiente stock. Disponible: ${producto.stock}`);
              return;
            }

            // Verificar si el producto ya está en el carrito
            const existingItemIndex = this.carrito.findIndex(item => item.productoId === productoId);
            if (existingItemIndex >= 0) {
              const existingItem = this.carrito[existingItemIndex];
              const nuevaCantidad = existingItem.cantidad + cantidad;
              if (nuevaCantidad > producto.stock) {
                alert(`No hay suficiente stock. Disponible: ${producto.stock}`);
                return;
              }
              // Actualizar cantidad y subtotal
              this.carrito[existingItemIndex] = {
                ...existingItem,
                cantidad: nuevaCantidad,
                subtotal: nuevaCantidad * producto.precio
              };
            } else {
              // Agregar nuevo item
              const item: VentaItem = {
                productoId: producto.id,
                nombreProducto: producto.nombre,
                cantidad,
                precioUnitario: producto.precio,
                subtotal: cantidad * producto.precio
              };
              this.carrito.push(item);
            }
            this.calcularTotal();
            this.ventaForm.reset({ clienteId, productoId, cantidad: 1 });
          }
        });
      });
    }
  }

  removeItem(productoId: number) {
    this.carrito = this.carrito.filter(item => item.productoId !== productoId);
    this.calcularTotal();
  }

  calcularTotal() {
    this.total = this.carrito.reduce((sum, item) => sum + item.subtotal, 0);
  }

  registrarVenta() {
    if (this.carrito.length === 0) {
      alert('Debe agregar al menos un producto');
      return;
    }

    // Obtener nombre del cliente
    this.clientes$.subscribe(clientes => {
      const cliente = clientes.find(c => c.id === this.ventaForm.value.clienteId);
      if (cliente) {
        const venta = {
          clienteId: cliente.id,
          clienteNombre: cliente.nombre,
          items: this.carrito,
          total: this.total
        };

        this.saleService.registrarVenta(venta).subscribe({
          next: (ventaRegistrada) => {
            alert('Venta registrada exitosamente');
            // Limpiar formulario y carrito
            this.ventaForm.reset();
            this.carrito = [];
            this.total = 0;
            // Redirigir al listado (en una app real usaríamos router)
            // Por ahora, solo recargamos la página para simular
            window.location.href = '/ventas';
          },
          error: (err) => {
            alert('Error al registrar la venta');
            console.error(err);
          }
        });
      }
    });
  }
}