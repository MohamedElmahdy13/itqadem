import { Component, Input, signal } from '@angular/core';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-panel-section',
  standalone: true,
  imports: [PanelModule],
  templateUrl: './panel-section.component.html',
  styleUrl: './panel-section.component.scss',
})
export class PanelSectionComponent {
  @Input() header!: {
    title: string;
    icon?: string;
  };

  bol: boolean = true;
  collapsed = signal<boolean>(false);

  onClick() {
    this.collapsed.update((val) => !val);

    console.log(this.collapsed());
  }
}
