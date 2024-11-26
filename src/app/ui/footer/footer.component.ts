import { Component } from '@angular/core';
import { ContainerComponent } from "../../components/container/container.component";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  standalone: true,
  imports: [ContainerComponent],
})
export class FooterComponent {}
