import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart/cart.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ICart } from '../../core/models/cart.model';
import { Environment } from '../../../environment/environment';
import { PurchaseService } from '../../core/services/purchase/purchase-service';
import { PopupService } from '../../core/services/popup.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartData!: ICart;
  staticURl = Environment.STATIC_URL;
  constructor(
    private _cartService: CartService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router,
    private _purchaseService: PurchaseService,
    private _popupService: PopupService,
  ) {}

  ngOnInit(): void {
    this._activatedRoute.queryParamMap.subscribe((params) => {
      const uId = params.get('userId');
      const gId = params.get('guestId');

      if (uId || gId) {
        this.fetchCart(uId, gId);
      } else {
        console.warn('No ID found in URL');
      }
    });
  }

  fetchCart(uId: string | null, gId: string | null) {
    this._cartService.getCart(uId || undefined, gId || undefined).subscribe({
      next: (res) => {
        this.cartData = res;
      },
      error: (err) => {
        this._popupService.show('Error fetching cart', 'error');
      },
    });
  }

  get totalPrice(): number {
    if (!this.cartData || !this.cartData.items) return 0;

    return this.cartData.items.reduce((acc, item) => {
      const productPrice = item.priceChanged ? 0 : item.productId.price || 0;
      return acc + productPrice * item.quantity;
    }, 0);
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.updateCartQuantity(item);
    }
  }

  increaseQuantity(item: any) {
    item.quantity++;
    this.updateCartQuantity(item);
  }

  private updateCartQuantity(item: any) {
    const uId = this._activatedRoute.snapshot.queryParamMap.get('userId') || undefined;
    const gId = this._activatedRoute.snapshot.queryParamMap.get('guestId') || undefined;

    this._cartService.updateQuantity(item.productId._id, item.quantity, uId, gId).subscribe({
      next: (res) => console.log('Quantity updated on server'),
      error: (err) => {
        this._popupService.show('Update failed', 'error');
      },
    });
  }

  updateCartPrice(item: any) {
    const uId = this._activatedRoute.snapshot.queryParamMap.get('userId') || undefined;
    const gId = this._activatedRoute.snapshot.queryParamMap.get('guestId') || undefined;

    this._cartService.updatePrice(item.productId._id, item.productId.price, uId, gId).subscribe({
      next: (res) => {
        this._popupService.show('Price updated on server', 'success');
        item.priceChanged = false;
      },
      error: (err) => {
        this._popupService.show('Update failed', 'error');
      },
    });
  }

  removeItem(productId: string) {
    const uId = this._activatedRoute.snapshot.queryParamMap.get('userId') || undefined;
    const gId = this._activatedRoute.snapshot.queryParamMap.get('guestId') || undefined;

    this._cartService.removeItem(productId, uId, gId).subscribe({
      next: (res) => {
        this.cartData.items = this.cartData.items.filter(
          (item) => item.productId._id !== productId,
        );
        this._popupService.show('Item removed', 'success');

        if (this.cartData.items.length === 0) {
          this._cartService.deletedCart(uId, gId).subscribe();
        }
      },
      error: (err) => {
        this._popupService.show('Failed to remove item', 'error');
      },
    });
  }

  checkout() {
    const uId = this._activatedRoute.snapshot.queryParamMap.get('userId');
    const gId = this._activatedRoute.snapshot.queryParamMap.get('guestId');
    const itemsToPurchase = this.cartData.items.filter((item) => !item.priceChanged);

    this._purchaseService.getPurchaseFromCart(itemsToPurchase);
    this._router.navigate(['/checkout'], {
      queryParams: { userId: uId, guestId: gId },
    });
  }
}
