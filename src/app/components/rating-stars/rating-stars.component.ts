import { Component, Input, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';

@Component({
  selector: 'app-rating-stars',
  standalone: true,
  imports: [RatingModule, FormsModule],
  templateUrl: './rating-stars.component.html',
  styleUrl: './rating-stars.component.scss',
})
export class RatingStarsComponent {
  @Input() configs: ConfigRating = {
    count: 4,
    isDisabled: false,
  };
  stars$ = signal(4);
  num: number = 5;

  get stars() {
    return this.stars$.asReadonly();
  }
}

type ConfigRating = {
  count: number;
  isDisabled: boolean;
};
