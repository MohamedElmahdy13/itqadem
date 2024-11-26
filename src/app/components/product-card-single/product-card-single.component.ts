import { Component } from '@angular/core';
import { RatingStarsComponent } from './../rating-stars/rating-stars.component';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from "../button/button.component";
@Component({
  selector: 'app-product-card-single',
  templateUrl: './product-card-single.component.html',
  styleUrl: './product-card-single.component.scss',
  standalone: true,
  imports: [RatingStarsComponent, RouterModule, ButtonComponent],
})
export class ProductCardSingleComponent {}
