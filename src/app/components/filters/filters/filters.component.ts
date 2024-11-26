import { Component } from '@angular/core';
import { FilterTypeComponent } from '../filter-type/filter-type.component';
import { FilterCategoryComponent } from '../filter-category/filter-category.component';
import { FilterRatingComponent } from '../filter-rating/filter-rating.component';
import { FilterPriceComponent } from '../filter-price/filter-price.component';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [
    FilterTypeComponent,
    FilterCategoryComponent,
    FilterRatingComponent,
    FilterPriceComponent,
  ],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent {}
