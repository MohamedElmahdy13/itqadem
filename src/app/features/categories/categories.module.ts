import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoriesRoutingModule } from './categories-routing.module';
import { CategoriesComponent } from './categories.component';
import { CategoryListComponent } from './components/category-list/category-list.component';
import { CategoryItemComponent } from './components/category-item/category-item.component';
import { ContainerComponent } from '../../components/container/container.component';

@NgModule({
  declarations: [
    CategoriesComponent,
    CategoryListComponent,
    CategoryItemComponent,
  ],
  imports: [CommonModule, CategoriesRoutingModule, ContainerComponent],

  exports: [CategoryListComponent],
})
export class CategoriesModule {}
