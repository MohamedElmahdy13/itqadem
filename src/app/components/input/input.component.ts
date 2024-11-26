import { Component, Input } from '@angular/core';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FormsModule } from '@angular/forms';

import { InputNumberModule } from 'primeng/inputnumber';

import { InputMaskModule } from 'primeng/inputmask';
import { PasswordModule } from 'primeng/password';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';

type InputConfigType = {
  inputType: string;
  label: string;
  iconsConfig?: { position: 'left' | 'right'; styleClass: string };
};

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [
    IconFieldModule,
    InputIconModule,
    FormsModule,
    InputTextModule,
    InputNumberModule,

    InputMaskModule,
    PasswordModule,
    CommonModule,
    FloatLabelModule,
  ],

  styleUrl: './input.component.scss',
  templateUrl: './input.component.html',
})
export class InputComponent {
  @Input() inputConfig: InputConfigType = {
    inputType: 'text',
    label: 'test',
  };

  date: any;
}
// type InputType =
//   | 'text'
//   | 'number'
//   | 'email'
//   | 'password'
//   | 'checkbox'
//   | 'radio'
//   | 'date'
//   | 'file'
//   | 'hidden'
//   | 'image'
//   | 'reset'
//   | 'submit'
//   | 'tel'
//   | 'url'
//   | 'color';
