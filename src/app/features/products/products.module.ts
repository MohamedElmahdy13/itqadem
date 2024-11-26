import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsRoutingModule } from './products-routing.module';
import { ProductsComponent } from './products.component';
import { GalleriaModule } from 'primeng/galleria';
import { RatingModule } from 'primeng/rating';

import { SelectButtonModule } from 'primeng/selectbutton';
import { CardModule } from 'primeng/card';
import { ProductsListComponent } from '../../components/products-list/products-list.component';
import { FormsModule } from '@angular/forms';
import { DividerModule } from 'primeng/divider';
// import { ButtonComponent } from '../../components/button/button.component';
import { AvatarModule } from 'primeng/avatar';
import { RatingStarsComponent } from '../../components/rating-stars/rating-stars.component';
import { CartOperationsComponent } from '../../components/cart-operations/cart-operations.component';
import { ContainerComponent } from '../../components/container/container.component';
import { FiltersComponent } from '../../components/filters/filters/filters.component';
import { FilterCategoryComponent } from '../../components/filters/filter-category/filter-category.component';
import { FilterTypeComponent } from '../../components/filters/filter-type/filter-type.component';
import { FilterPriceComponent } from '../../components/filters/filter-price/filter-price.component';
import { ProductsPageComponent } from './pages/products-page/products-page.component';

@NgModule({
  declarations: [ProductsComponent, ProductsPageComponent],
  imports: [
    ProductsRoutingModule,
    CommonModule,
    CardModule,
    ProductsListComponent,
    FormsModule,
    RatingStarsComponent,
    CartOperationsComponent,
    ContainerComponent,
    FiltersComponent,
    FilterCategoryComponent,
    FilterTypeComponent,
    FilterPriceComponent,
    ProductsRoutingModule,
  ],
})
export class ProductsModule {}
