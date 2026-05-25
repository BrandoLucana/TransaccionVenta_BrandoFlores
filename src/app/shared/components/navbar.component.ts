import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-brand">Agrimarket</a>
        <div class="nav-menu">
          <a routerLink="/ventas/nueva" routerLinkActive="active" class="nav-link">Nueva Venta</a>
          <a routerLink="/ventas" routerLinkActive="active" class="nav-link">Listado de Ventas</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background-color: #2e7d32;
      color: white;
      padding: 1rem 0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 1rem;
    }
    .nav-brand {
      font-size: 1.5rem;
      font-weight: bold;
      color: white;
      text-decoration: none;
    }
    .nav-menu {
      display: flex;
      gap: 2rem;
    }
    .nav-link {
      color: white;
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 0;
      border-bottom: 2px solid transparent;
      transition: border-color 0.3s;
    }
    .nav-link:hover,
    .nav-link.active {
      border-bottom-color: white;
    }
  `]
})
export class NavbarComponent {}