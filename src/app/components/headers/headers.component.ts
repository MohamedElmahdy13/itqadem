import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-headers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './headers.component.html',
  styleUrl: './headers.component.scss',
})
export class HeadersComponent {
  @Input() text: string = 'Header';
  @Input() level: number = 1;
  @Input() description?: string;
}
