import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { ICartItem } from '../../models/cart.model';
import { BehaviorSubject, tap } from 'rxjs';
import { IOnePurchaseRes, IPurchaseRes } from '../../models/purchase.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  private cartDataSource = new BehaviorSubject<ICartItem[]>([]);
  cartData$ = this.cartDataSource.asObservable();

  apiURL = Environment.API_URL + 'purchase';

  constructor(private _http: HttpClient) {}

  createPurchase(purchaseData: any) {
    return this._http.post(this.apiURL, purchaseData);
  }

  getPurchaseFromCart(data: ICartItem[]) {
    this.cartDataSource.next(data);
  }

  returnCartData() {
    return this.cartDataSource.getValue();
  }

  getUserPurchase() {
    return this._http.get<IPurchaseRes>(this.apiURL + '/user');
  }

  getOnePurchase(id: string) {
    return this._http.get<IOnePurchaseRes>(this.apiURL + `/${id}`);
  }

  getAllPurchase() {
    return this._http.get<IPurchaseRes>(this.apiURL);
  }

  cancelPurchase(id: string) {
    return this._http.delete(this.apiURL + '/cancel/' + id);
  }

  refusedPurchase(id: string) {
    return this._http.delete(this.apiURL + '/refused/' + id);
  }

  updatePurchaseStatus(id: string, status: any) {
    return this._http.put(this.apiURL + '/' + id, { status: status });
  }

  returnRequest(id: string, payload: any) {
    return this._http.put(this.apiURL + `/return/${id}`, payload);
  }

  AdminReturnRequestUpdate(id: string, status: string) {
    return this._http.put(this.apiURL + `/adminReturn/${id}`, { status });
  }
}
