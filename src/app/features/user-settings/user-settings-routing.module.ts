import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserSettingsComponent } from './user-settings.component';
import { ProfileSettingsComponent } from './profile-settings/profile-settings.component';
import { NotificationSettingsComponent } from './notification-settings/notification-settings.component';
import { PaymentSettingsComponent } from './payment-settings/payment-settings.component';
const routes: Routes = [
  {
    path: '',
    component: UserSettingsComponent,
    children: [
      {
        path: 'profile',
        component: ProfileSettingsComponent,
      },
      {
        path: 'notification',
        component: NotificationSettingsComponent,
      },
      {
        path: 'payment',
        component: PaymentSettingsComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],

  exports: [RouterModule],
})
export class UserSettingsRoutingModule {}
