import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Product } from '../Interfaces/MercadoPago.interfaces';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private http = inject(HttpClient);

  private API_URL = `${environment.apiUrl}`;

  public createPaymentPreference(productIds: string[]): Observable<string> {
    return this.http.post<string>(
      `${this.API_URL}/CreatePreference`,
      productIds
    );
  }

  public getShoppingCart(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.API_URL}/GetShoppingCart`);
  }
}
