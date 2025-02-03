import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RippleDirective } from '../../directives/ripple.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-success',
  imports: [RippleDirective, RouterLink],
  templateUrl: './success.component.html',
  styleUrl: './success.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SuccessComponent {}
