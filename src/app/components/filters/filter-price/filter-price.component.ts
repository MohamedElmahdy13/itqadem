import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { SliderModule } from 'primeng/slider';

@Component({
  selector: 'app-filter-price',
  standalone: true,
  imports: [InputNumberModule, FormsModule, SliderModule],
  templateUrl: './filter-price.component.html',
  styleUrl: './filter-price.component.scss',
})
export class FilterPriceComponent {
  min: number = 0;
  max: number = 1000;

  sliderValue: number = 0;
}
