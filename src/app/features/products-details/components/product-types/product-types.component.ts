import { Component } from '@angular/core';

@Component({
  selector: 'app-product-types',
  templateUrl: './product-types.component.html',
  styleUrl: './product-types.component.scss',
  standalone: false,
})
export class ProductTypesComponent {
  productTypes = [
    { label: 'option 1', value: 'option1' },
    { label: 'option 2', value: 'option2' },
    { label: 'option 3', value: 'option3' },
    // Add more types as needed
  ];
  selectedProductType: string = '';

  onProductTypeChange(event: any) {
    console.log('Selected Product Type:', this.selectedProductType);
    // Handle the selected product type here
  }
}
