import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { first } from 'rxjs';
import { SursoftLoaderComponent } from '../../Components/sursoft-loader/sursoft-loader.component';
import { RippleDirective } from '../../directives/ripple.directive';
import { PaypalPaymentLink } from '../../Interfaces/PaypalPaymentLink.interface';
import { Product } from '../../Interfaces/Product.interface';
import { OrdersService } from '../../services/orders.service';

@Component({
  selector: 'app-home',
  imports: [RippleDirective, CommonModule, SursoftLoaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomeComponent implements OnInit, OnDestroy {
  private timeoutRef: ReturnType<typeof setTimeout> | undefined;
  private orderService = inject(OrdersService);

  cart = signal<Product[]>([]);
  total = signal<number>(0);
  creatingPaymentBtn = signal<boolean>(false);
  showPayButton = signal<boolean>(false);

  paymentLink = signal('');

  isLoading = signal<boolean>(false);
  isReLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.isLoading.set(true);

    this.loadShoppingCart();
  }

  ngOnDestroy(): void {
    if (this.timeoutRef) {
      clearTimeout(this.timeoutRef);
    }
  }

  reloadCart() {
    this.showPayButton.set(false);
    this.loadShoppingCart();
  }

  private loadShoppingCart() {
    this.isReLoading.set(true);

    this.orderService
      .getShoppingCart()
      .pipe(first())
      .subscribe({
        next: (products) => {
          this.cart.set(products);
          this.total.set(
            this.cart().reduce(
              (acc, product) => acc + product.unitPrice * product.quantity,
              0
            )
          );
        },
        error: (error) => {
          console.error(error);
        },
        complete: () => {
          this.isReLoading.set(false);
          this.isLoading.set(false);
        },
      });
  }

  public generatePaymentBtn() {
    this.creatingPaymentBtn.set(true);

    this.orderService
      .createPaymentLink()
      .pipe(first())
      .subscribe({
        next: (paymentData: PaypalPaymentLink) => {
          this.paymentLink.set(paymentData.approvalLink);
          this.creatingPaymentBtn.set(false);
          this.showPayButton.set(true);
        },
        error: (error) => {
          console.error(error);
        },
      });
  }
}
