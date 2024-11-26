import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-info',
  templateUrl: './product-info.component.html',
  styleUrl: './product-info.component.scss',
  standalone: false,
})
export class ProductInfoComponent {
  @Input() productInfo: any = {};

  star: number = 4;
}
