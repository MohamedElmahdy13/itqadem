import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  standalone: true,
  imports: [ButtonModule],
})
export class ButtonComponent {
  @Input() buttonConfig: ButtonOptions = {
    label: 'click',
  };
  @Input() styleOptions: { [key: string]: string } = {};
  @Output() buttonClick: EventEmitter<void> = new EventEmitter<void>();

  onClick() {
    this.buttonClick.emit();
  }
}

type ButtonOptions = {
  label: string;
  color?:
    | 'success'
    | 'info'
    | 'warning'
    | 'danger'
    | 'help'
    | 'primary'
    | 'secondary'
    | 'contrast'
    | null;

  size?: 'small' | 'large';
  disabled?: boolean;
  icon?: string;
};


