import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  Renderer2,
  signal,
} from '@angular/core';
import { first } from 'rxjs';
import { SursoftLoaderComponent } from '../../Components/sursoft-loader/sursoft-loader.component';
import { RippleDirective } from '../../directives/ripple.directive';
import {
  createMercadoPagoButtonV2,
  loadMercadoPagoScriptV2,
} from '../../Helpers/mercadoPagoCheckout';
import { Product } from '../../Interfaces/MercadoPago.interfaces';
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
  private renderer = inject(Renderer2);

  cart = signal<Product[]>([]);
  total = signal<number>(0);
  creatingPaymentBtn = signal<boolean>(false);
  showPayButton = signal<boolean>(false);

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
    this.showPayButton.set(true);
    const productIds = this.cart().map((product) => product.id);

    this.orderService
      .createPaymentPreference(productIds)
      .pipe(first())
      .subscribe({
        next: (preferenceId: string) => {
          this.createMercadoPagoButton(preferenceId);
        },
        error: (error) => {
          console.error(error);
        },
      });
  }

  private createMercadoPagoButton(preferenceId: string) {
    this.creatingPaymentBtn.set(true);
    loadMercadoPagoScriptV2(this.renderer);
    //Mercado Pago V1
    //createMercadoPagoButtonV1(this.preferenceId()!, this.renderer);

    //Mercado Pago V2
    this.timeoutRef = setTimeout(() => {
      createMercadoPagoButtonV2(preferenceId);
      this.creatingPaymentBtn.set(false);
    }, 500);
  }
}
