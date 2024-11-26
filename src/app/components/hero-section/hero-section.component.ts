import { Component } from '@angular/core';
import { ContainerComponent } from "../container/container.component";
import { HeadersComponent } from "../headers/headers.component";

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [ContainerComponent, HeadersComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss'
})
export class HeroSectionComponent {

}
