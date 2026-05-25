import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message" class="alert" [class.alert-danger]="type === 'error'" [class.alert-success]="type === 'success'">
      {{ message }}
    </div>
  `,
  styles: [`
    .alert {
      padding: 1rem;
      margin-bottom: 1rem;
      border-radius: 4px;
      text-align: center;
      font-weight: 500;
    }
    .alert-danger {
      background-color: #f8d7da;
      color: #842029;
      border: 1px solid #f5c2c7;
    }
    .alert-success {
      background-color: #d1e7dd;
      color: #0f5132;
      border: 1px solid #badbcc;
    }
  `]
})
export class AlertComponent {
  message: string = '';
  type: 'error' | 'success' = 'error';

  showSuccess(message: string) {
    this.message = message;
    this.type = 'success';
    setTimeout(() => this.clear(), 3000);
  }

  showError(message: string) {
    this.message = message;
    this.type = 'error';
    setTimeout(() => this.clear(), 3000);
  }

  clear() {
    this.message = '';
  }
}