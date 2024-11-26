import { Component, signal } from '@angular/core';

import { PanelModule } from 'primeng/panel';
import { ScrollPanelModule } from 'primeng/scrollpanel';
@Component({
  selector: 'app-filter-category',
  standalone: true,
  imports: [PanelModule, ScrollPanelModule],
  templateUrl: './filter-category.component.html',
  styleUrl: './filter-category.component.scss',
})
export class FilterCategoryComponent {
  items: { label?: string; icon?: string; separator?: boolean }[] = [];
  collapsed = false;

  show = signal<boolean>(false);

  handleCollapse() {
    this.collapsed = !this.collapsed;
  }

  ngOnInit() {
    this.items = [
      { label: 'Refresh', icon: 'pi pi-refresh' },
      { label: 'Search', icon: 'pi pi-search' },
      { separator: true },
      { label: 'Delete', icon: 'pi pi-times' },
    ];
  }
}
