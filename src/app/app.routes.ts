import { Routes } from '@angular/router';
import { VentaRegistroComponent } from './features/ventas/pages/venta-registro.component';
import { VentaListadoComponent } from './features/ventas/pages/venta-listado.component';

export const routes: Routes = [
  { path: '', redirectTo: '/ventas/nueva', pathMatch: 'full' },
  { path: 'ventas/nueva', component: VentaRegistroComponent },
  { path: 'ventas', component: VentaListadoComponent },
  { path: '**', redirectTo: '/ventas/nueva' }
];