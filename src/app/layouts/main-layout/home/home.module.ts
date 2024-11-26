import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { HeroSectionComponent } from '../../../components/hero-section/hero-section.component';
import { ProductsListComponent } from '../../../components/products-list/products-list.component';
import { ContainerComponent } from '../../../components/container/container.component';
import { HeadersComponent } from '../../../components/headers/headers.component';
import { ButtonComponent } from '../../../components/button/button.component';
import { CategoryListComponent } from '../../../features/categories/components/category-list/category-list.component';
import { CategoriesModule } from '../../../features/categories/categories.module';

@NgModule({
  declarations: [HomePageComponent],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HeroSectionComponent,
    ProductsListComponent,
    ContainerComponent,
    HeadersComponent,
    ButtonComponent,
    CategoriesModule,
  ],
  exports: [
    HeroSectionComponent,
    ProductsListComponent,
    ContainerComponent,
    ButtonComponent,
  ],
})
export class HomeModule {}
