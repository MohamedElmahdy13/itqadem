import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';
import { ProfileComponent } from './profile.component';
import { ContainerComponent } from '../../components/container/container.component';
import { ProfileSidebarComponent } from './profile-sidebar/profile-sidebar.component';
import { ProfileTestComponent } from './profile-test/profile-test.component';

@NgModule({
  declarations: [
    ProfileComponent,
    ProfileSidebarComponent,
    ProfileTestComponent,
  ],
  imports: [CommonModule, ProfileRoutingModule, ContainerComponent],
})
export class ProfileModule {}
