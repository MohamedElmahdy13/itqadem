import { Component, inject } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { MenubarModule } from 'primeng/menubar';
import { BadgeModule } from 'primeng/badge';
import { CommonModule } from '@angular/common';
import { RippleModule } from 'primeng/ripple';
import { InputTextModule } from 'primeng/inputtext';
import { MenuItem } from 'primeng/api';
import { ContainerComponent } from '../container/container.component';
import { MenuModule } from 'primeng/menu';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    MenubarModule,
    BadgeModule,
    AvatarModule,
    InputTextModule,
    RippleModule,
    CommonModule,
    ContainerComponent,
    MenuModule,
    ButtonModule,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private routerObj = inject(Router);
  items: MenuItem[] = [
    {
      label: 'Home',
      route: '/',
    },
    {
      label: 'About',
      route: '/about',
    },
    {
      label: 'Categories',
      styleClass: 'menu__item--container',
      route: '/categories',
      items: [
        {
          label: 'Core',
          styleClass: 'menu__item--nested',

          items: [
            {
              label: 'Apollo',
            },
            {
              label: 'Ultima',
            },
          ],
        },
        {
          label: 'Blocks',

          styleClass: 'menu__item--nested',
        },
        {
          label: 'UI Kit',

          styleClass: 'menu__item--nested',
        },
        {
          separator: true,
        },
        {
          label: 'Templates',

          styleClass: 'menu__item--nested',

          items: [
            {
              label: 'Apollo',
            },
            {
              label: 'Ultima',
            },
          ],
        },
      ],
    },
  ];

  badgeOptions: MenuItem[] = [
    {
      label: 'Profile',
      items: [
        {
          label: 'Profile Settings',
          icon: 'pi pi-cog',
          route: '/profile-settings',
          command: () => {
            this.routerObj.navigate(['/profile/settings']);
          },
        },
        {
          label: 'Login',
          icon: 'pi pi-sign-in',
          command: () => {
            this.routerObj.navigate(['/auth']);
          },
        },
        {
          label: 'Logout',
          icon: 'pi pi-sign-out',
          // command: () => {
          //   this.routerObj.navigate(['/auth/signup']);
          // },
        },
      ],
    },
  ];

  ngOnInit() {}
}
