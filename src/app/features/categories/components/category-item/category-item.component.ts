import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-category-item',
  templateUrl: './category-item.component.html',
  styleUrl: './category-item.component.scss',
  standalone: false,
})
export class CategoryItemComponent {
  @Input() categoryConfig: any = {
    name: 'Category',
    color: '#fba400',
  };
}
