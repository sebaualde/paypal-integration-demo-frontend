import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Product } from '../Interfaces/Product.interface';
import { PaypalPaymentLink } from '../Interfaces/PaypalPaymentLink.interface';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private http = inject(HttpClient);

  private API_URL = `${environment.apiUrl}`;

  public createPaymentLink(): Observable<PaypalPaymentLink> {
    return this.http.post<PaypalPaymentLink>(
      `${this.API_URL}/createPaymentLink`,
      {}
    );
  }

  public getShoppingCart(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.API_URL}/GetShoppingCart`);
  }
}
