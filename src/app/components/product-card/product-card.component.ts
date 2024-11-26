import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  // styleUrl: './product-card.component.scss',
  styleUrls: ['./product-card.component.scss'],
  standalone: true,
  imports: [CardModule, ButtonModule, RouterModule],
})
export class ProductCardComponent {}
