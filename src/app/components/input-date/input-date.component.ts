import { Component } from '@angular/core';
import { CalendarModule } from 'primeng/calendar';
import { FloatLabelModule } from 'primeng/floatlabel';

@Component({
  selector: 'app-input-date',
  templateUrl: './input-date.component.html',
  styleUrl: './input-date.component.scss',
  standalone: true,
  imports: [CalendarModule, FloatLabelModule],
})
export class InputDateComponent {}
