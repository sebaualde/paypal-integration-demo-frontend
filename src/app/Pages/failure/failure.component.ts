import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RippleDirective } from '../../directives/ripple.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-failure',
  imports: [RippleDirective, RouterLink],
  templateUrl: './failure.component.html',
  styleUrl: './failure.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class FailureComponent {}
