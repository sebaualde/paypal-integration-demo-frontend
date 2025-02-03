import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { RippleDirective } from './directives/ripple.directive';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RippleDirective, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Sursoft | Mercado Pago';
}
