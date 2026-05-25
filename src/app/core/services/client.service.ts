import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Cliente } from '../../shared/models/client.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private clientes: Cliente[] = [
    { id: 1, nombre: 'Carlos Pérez', email: 'carlos@email.com' },
    { id: 2, nombre: 'María López', email: 'maria@email.com' },
    { id: 3, nombre: 'Juan Gómez', email: 'juan@email.com' }
  ];

  obtenerClientes(): Observable<Cliente[]> {
    return of(this.clientes).pipe(delay(300));
  }
}