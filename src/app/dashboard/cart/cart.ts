import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart/cart.service';
import { ICartWithUser } from '../../core/models/cart.model';
import { DatePipe } from '@angular/common';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-cart',
  imports: [DatePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartData!: ICartWithUser[];
  constructor(
    private _cartService: CartService,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this._cartService.getCarts().subscribe({
      next: (res) => {
        if (res) {
          this.cartData = res.data;
        }
      },
      error: () => this._popupService.show('Error loading carts', 'error')
    });
  }

  getTotalItemsCount(): number {
    if (!this.cartData) return 0;

    return this.cartData.reduce((acc, cart) => {
      return acc + (cart.items ? cart.items.length : 0);
    }, 0);
  }

  getTotalPrice(): number {
    if (!this.cartData) return 0;

    return this.cartData.reduce((total, cart) => {
      const cartSum =
        cart.items?.reduce((sum, item) => {
          return sum + item.priceAtAdded * item.quantity;
        }, 0) || 0;

      return total + cartSum;
    }, 0);
  }
}
