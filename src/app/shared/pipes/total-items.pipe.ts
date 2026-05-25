import { Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VentaItem } from '../models/sale-item.model';

@Pipe({
  name: 'totalItems',
  standalone: true
})
export class TotalItemsPipe implements PipeTransform {
  transform(items: VentaItem[]): number {
    return items.reduce((sum, item) => sum + item.cantidad, 0);
  }
}