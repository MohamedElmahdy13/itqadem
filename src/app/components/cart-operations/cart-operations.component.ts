import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-cart-operations',
  templateUrl: './cart-operations.component.html',
  styleUrl: './cart-operations.component.scss',
  standalone: true,
  imports: [ButtonModule, DividerModule ],
})
export class CartOperationsComponent {}
