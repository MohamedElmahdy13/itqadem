import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsDetailsRoutingModule } from './products-details-routing.module';
import { ProductDetailsPageComponent } from './pages/product-details-page/product-details-page.component';
import { ProductImgComponent } from './components/product-img/product-img.component';
import { ProductReviewsComponent } from './components/product-reviews/product-reviews.component';
import { ProductTypesComponent } from './components/product-types/product-types.component';
import { ProductInfoComponent } from './components/product-info/product-info.component';
import { DividerModule } from 'primeng/divider';
import { CartOperationsComponent } from '../../components/cart-operations/cart-operations.component';
import { AvatarModule } from 'primeng/avatar';
import { RatingStarsComponent } from '../../components/rating-stars/rating-stars.component';
import { CardModule } from 'primeng/card';
import { ContainerComponent } from '../../components/container/container.component';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { GalleriaModule } from 'primeng/galleria';

@NgModule({
  declarations: [
    ProductDetailsPageComponent,
    ProductImgComponent,
    ProductReviewsComponent,
    ProductTypesComponent,
    ProductInfoComponent,
  ],

  imports: [
    CommonModule,
    ProductsDetailsRoutingModule,
    DividerModule,
    CartOperationsComponent,
    AvatarModule,
    RatingStarsComponent,
    CardModule,
    ContainerComponent,
    SelectButtonModule,
    FormsModule,
    GalleriaModule,
  ],
})
export class ProductsDetailsModule {}
