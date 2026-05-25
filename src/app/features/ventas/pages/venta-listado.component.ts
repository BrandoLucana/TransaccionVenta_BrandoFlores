import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SaleService } from '../../../core/services/sale.service';
import { Venta } from '../../../shared/models/sale.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TotalItemsPipe } from '../../../shared/pipes/total-items.pipe';

@Component({
  selector: 'app-venta-listado',
  standalone: true,
  imports: [CommonModule, FormsModule, TotalItemsPipe],
  template: `
    <div class="container">
      <h1>Listado de Ventas</h1>
      <div class="filters">
        <input type="text" placeholder="Buscar por cliente" [(ngModel)]="searchTerm" (keyup)="applyFilters()">
        <input type="date" [(ngModel)]="dateFrom" (change)="applyFilters()"> 
        <input type="date" [(ngModel)]="dateTo" (change)="applyFilters()">
      </div>
      <table class="sales-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Total (S/)</th>
            <th>Cantidad de productos</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let venta of filteredVentas$ | async">
            <td>{{ venta.clienteNombre }}</td>
            <td>{{ venta.fecha | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ venta.total | number:'1.2-2' }}</td>
            <td>{{ venta.items | totalItems }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1000px;
      margin: 2rem auto;
      padding: 0 1rem;
    }
    h1 {
      text-align: center;
      color: #2e7d32;
      margin-bottom: 2rem;
    }
    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }
    .filters input {
      padding: 0.75rem;
      border: 1px solid #ced4da;
      border-radius: 4px;
      font-size: 1rem;
      min-width: 200px;
    }
    .sales-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 2rem;
    }
    .sales-table th,
    .sales-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    .sales-table th {
      background-color: #f8f9fa;
      font-weight: 600;
      color: #424242;
    }
    .sales-table tbody tr:hover {
      background-color: #f5f5f5;
    }
    .sales-table tbody tr:last-child td {
      border-bottom: none;
    }
  `]
})
export class VentaListadoComponent implements OnInit {
  ventas$: Observable<Venta[]>;
  filteredVentas$: Observable<Venta[]> = new Observable();
  searchTerm: string = '';
  dateFrom: string = '';
  dateTo: string = '';

  constructor(private saleService: SaleService) {
    this.ventas$ = this.saleService.obtenerVentas();
  }

  ngOnInit() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredVentas$ = this.ventas$.pipe(
      map(ventas => {
        let filtered = ventas;

        // Filter by search term (client name)
        if (this.searchTerm) {
          const term = this.searchTerm.toLowerCase();
          filtered = filtered.filter(v => 
            v.clienteNombre.toLowerCase().includes(term)
          );
        }

        // Filter by date range
        if (this.dateFrom) {
          const fromDate = new Date(this.dateFrom);
          filtered = filtered.filter(v => 
            v.fecha >= fromDate
          );
        }
        if (this.dateTo) {
          const toDate = new Date(this.dateTo);
          // Set to end of day
          toDate.setHours(23, 59, 59, 999);
          filtered = filtered.filter(v => 
            v.fecha <= toDate
          );
        }

        // Sort by date descending
        return filtered.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
      })
    );
  }
}