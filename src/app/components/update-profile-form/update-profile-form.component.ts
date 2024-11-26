import { Component } from '@angular/core';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-update-profile-form',
  standalone: true,
  imports: [InputComponent, ButtonComponent],
  templateUrl: './update-profile-form.component.html',
  styleUrl: './update-profile-form.component.scss',
})
export class UpdateProfileFormComponent {}
