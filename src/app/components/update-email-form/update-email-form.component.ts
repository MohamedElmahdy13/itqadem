import { Component } from '@angular/core';
import { InputComponent } from "../input/input.component";
import { ButtonComponent } from "../button/button.component";

@Component({
  selector: 'app-update-email-form',
  standalone: true,
  imports: [InputComponent, ButtonComponent],
  templateUrl: './update-email-form.component.html',
  styleUrl: './update-email-form.component.scss'
})
export class UpdateEmailFormComponent {

}
