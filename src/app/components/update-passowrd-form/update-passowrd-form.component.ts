import { Component } from '@angular/core';
import { InputComponent } from "../input/input.component";
import { ButtonComponent } from "../button/button.component";

@Component({
  selector: 'app-update-passowrd-form',
  standalone: true,
  imports: [InputComponent, ButtonComponent],
  templateUrl: './update-passowrd-form.component.html',
  styleUrl: './update-passowrd-form.component.scss'
})
export class UpdatePassowrdFormComponent {

}
