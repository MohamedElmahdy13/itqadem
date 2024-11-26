import { Component, Input } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
  standalone: true,
  imports: [ProductCardComponent, CommonModule],
})
export class ProductsListComponent {
  @Input() girdValue: number = 4;
  data: any = [{}];

  getGridClass(): string {
    const baseClass = 'sm:col-12'; // Default for small screens

    switch (this.girdValue) {
      case 1:
        return `${baseClass} md:col-12 lg:col-12`;
      case 2:
        return `${baseClass} md:col-6 lg:col-6`;
      case 3:
        return `${baseClass} md:col-4 lg:col-4`;
      case 4:
        return `${baseClass} md:col-3 lg:col-3`;
      default:
        return `${baseClass} md:col-6 lg:col-3`; // Default case if girdValue is invalid
    }
  }
}
