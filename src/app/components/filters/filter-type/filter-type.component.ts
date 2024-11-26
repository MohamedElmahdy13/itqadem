import { Component, inject, Input, signal, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'app-filter-type',
  standalone: true,
  imports: [CardModule, FormsModule, CheckboxModule],
  templateUrl: './filter-type.component.html',
  styleUrl: './filter-type.component.scss',
})
export class FilterTypeComponent {
  @Input() configs: InputConfigs = {
    label: 'new ywork',
    value: 'world',
    category: 'women',
  };
  inputValue = signal<boolean>(false);
  localInputValue: boolean = this.inputValue();
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  onInputChange() {
    this.inputValue.set(this.localInputValue);
    this.updateUrlParams();
  }

  updateUrlParams() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [this.configs.category]: this.inputValue() },
      queryParamsHandling: 'merge',
    });
  }
}

type InputConfigs = {
  label: string;
  value: string;
  category: string;
};
