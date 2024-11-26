import { Component, inject, signal } from '@angular/core';
import { RatingStarsComponent } from '../../rating-stars/rating-stars.component';
import { CheckboxModule } from 'primeng/checkbox';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-rating',
  standalone: true,
  imports: [RatingStarsComponent, CheckboxModule, FormsModule],
  templateUrl: './filter-rating.component.html',
  styleUrl: './filter-rating.component.scss',
})
export class FilterRatingComponent {
  inputValue = signal<string[]>([]);
  localInputValue: string[] = this.inputValue();
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  onInputChange() {
    this.inputValue.set(this.localInputValue);
    console.log(this.localInputValue);
    this.updateUrlParams();
  }

  updateUrlParams() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { ['ratings']: this.inputValue() },
      queryParamsHandling: 'merge',
    });
  }
}
