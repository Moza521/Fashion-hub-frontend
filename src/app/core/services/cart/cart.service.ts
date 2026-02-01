import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ICart, ICartRes } from '../../models/cart.model';
import { Environment } from '../../../../environment/environment';
import { GuestService } from '../guest/guest.service';
import { Auth } from '../auth/auth';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiURL = Environment.API_URL + 'cart';
  constructor(
    private _http: HttpClient,
    private _guestService: GuestService,
    private _auth: Auth,
  ) {}

  addToCart(productId: string, quantity: number, color: string, size: string) {
    let userId = null;
    const decode = this._auth.returnDecoded();
    userId = decode?._id;

    const body: any = {
      productId: productId,
      quantity: quantity,
      color: color,
      size: size,
    };
    if (userId) {
      body.userId = userId;
    } else {
      body.guestId = this._guestService.getOrCreateGuestId();
    }
    return this._http.post(this.apiURL, body);
  }

  getCart(userId?: string, guestId?: string) {
    let params = new HttpParams();

    if (userId) params = params.set('userId', userId);
    if (guestId) params = params.set('guestId', guestId);

    return this._http.get<ICart>(this.apiURL, { params });
  }

  getCarts() {
    return this._http.get<ICartRes>(this.apiURL + '/all');
  }

  updateQuantity(productId: string, quantity: number, userId?: string, guestId?: string) {
    const body = { productId, quantity, userId, guestId };
    return this._http.put(this.apiURL + '/quantity', body);
  }

  updatePrice(productId: string, price: number, userId?: string, guestId?: string) {
    const body = { productId, price, userId, guestId };
    return this._http.put(this.apiURL + '/price', body);
  }

  removeItem(productId: string, userId?: string, guestId?: string) {
    const body = { userId, guestId };
    return this._http.put(this.apiURL + `/${productId}`, body);
  }

  deletedCart(userId?: string, guestId?: string) {
    let params = new HttpParams();
    if (userId) params = params.set('userId', userId);
    if (guestId) params = params.set('guestId', guestId);

    return this._http.delete(this.apiURL, { params });
  }
}
