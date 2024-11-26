import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { LogoutComponent } from './logout/logout.component';
import { AuthenticationRoutingModule } from './authentication-routing-module';
import { SignupComponent } from './signup/signup.component';
import { ContainerComponent } from '../../components/container/container.component';
import { InputComponent } from '../../components/input/input.component';
import { ButtonComponent } from '../../components/button/button.component';
import { CheckboxComponent } from '../../components/checkbox/checkbox.component';
import { SelectComponent } from '../../components/select/select.component';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { CalendarModule } from 'primeng/calendar';
import { InputDateComponent } from '../../components/input-date/input-date.component';
@NgModule({
  declarations: [LoginComponent, LogoutComponent, SignupComponent],
  imports: [
    CommonModule,
    AuthenticationRoutingModule,
    ContainerComponent,
    InputComponent,
    ButtonComponent,
    CheckboxComponent,
    SelectComponent,
    InputGroupModule,
    InputGroupAddonModule,
    CalendarModule,
    InputDateComponent,
  ],
})
export class AuthenticationModule {}
