import { Component, Input } from '@angular/core';
import { CheckboxModule } from 'primeng/checkbox';
@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CheckboxModule],
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss',
})
export class CheckboxComponent {
  @Input() inputConfig!: InputConfig;
}

type InputConfig = {
  inputId: string;
  value: string | boolean | number;
  label?: string;
};
