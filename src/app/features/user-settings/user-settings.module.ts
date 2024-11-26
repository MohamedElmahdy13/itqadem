import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserSettingsRoutingModule } from './user-settings-routing.module';
import { UserSettingsComponent } from './user-settings.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { UserSettingsTabsComponent } from './user-settings-tabs/user-settings-tabs.component';
import { ProfileSettingsComponent } from './profile-settings/profile-settings.component';
import { NotificationSettingsComponent } from './notification-settings/notification-settings.component';
import { PaymentSettingsComponent } from './payment-settings/payment-settings.component';
import { PanelSectionComponent } from '../../components/panel-section/panel-section.component';
import { UpdateProfileFormComponent } from '../../components/update-profile-form/update-profile-form.component';
import { AccordionComponent } from '../../components/accordion/accordion.component';
import { UpdateEmailFormComponent } from '../../components/update-email-form/update-email-form.component';
import { UpdatePassowrdFormComponent } from '../../components/update-passowrd-form/update-passowrd-form.component';
import { UpdateAddressComponent } from '../../components/update-address/update-address.component';

@NgModule({
  declarations: [
    UserSettingsComponent,
    UserInfoComponent,
    UserSettingsTabsComponent,
    ProfileSettingsComponent,
    NotificationSettingsComponent,
    PaymentSettingsComponent,
  ],
  imports: [
    CommonModule,
    UserSettingsRoutingModule,
    PanelSectionComponent,
    UpdateProfileFormComponent,
    AccordionComponent,
    UpdateEmailFormComponent,
    UpdatePassowrdFormComponent,
    UpdateAddressComponent,
  ],
})
export class UserSettingsModule {}
