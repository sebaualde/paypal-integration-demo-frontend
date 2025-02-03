import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RippleDirective } from '../../directives/ripple.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pending',
  imports: [RippleDirective, RouterLink],
  templateUrl: './pending.component.html',
  styleUrl: './pending.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PendingComponent {}
