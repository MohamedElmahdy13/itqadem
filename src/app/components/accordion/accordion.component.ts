import { Component, Input } from '@angular/core';
import { AccordionModule } from 'primeng/accordion';
@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
  standalone: true,
  imports: [AccordionModule],
})
export class AccordionComponent {
  @Input() header!: {
    title: string;
    icon?: string;
  };
}
