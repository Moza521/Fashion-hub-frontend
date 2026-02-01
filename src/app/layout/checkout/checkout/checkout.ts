import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../../core/services/purchase/purchase-service';
import { ICartItem } from '../../../core/models/cart.model';
import { Environment } from '../../../../environment/environment';
import { CartService } from '../../../core/services/cart/cart.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user/user.service';
import { IUserProfileRes } from '../../../core/models/auth.model';
import { PopupService } from '../../../core/services/popup.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  staticURL = Environment.STATIC_URL;
  constructor(
    private _purchaseService: PurchaseService,
    private _cartService: CartService,
    private _activatedRoute: ActivatedRoute,
    private _userService: UserService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}
  cartData!: ICartItem[];
  checkoutForm!: FormGroup;
  createData = {};

  ngOnInit() {
    this.initForm();
    this._activatedRoute.queryParamMap.subscribe((params) => {
      const uId = params.get('userId');
      const gId = params.get('guestId');

      const existingData = this._purchaseService.returnCartData();
      if (existingData?.length > 0) {
        this.cartData = existingData;
      } else if (uId || gId) {
        this._cartService.getCart(uId!, gId!).subscribe((res) => {
          this.cartData = res.items;
          this._purchaseService.getPurchaseFromCart(res.items);
        });
      }

      if (uId) {
        this._userService.getUser(uId).subscribe((user) => {
          this.fillFormData(user);
        });
      }
    });
  }

  initForm() {
    this.checkoutForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      mobile: new FormControl('', Validators.required),
      addressType: new FormControl('', Validators.required),
      governorate: new FormControl('', Validators.required),
      city: new FormControl('', Validators.required),
      street: new FormControl('', Validators.required),
      building: new FormControl('', Validators.required),
      floor: new FormControl('', Validators.required),
    });
  }

  fillFormData(response: IUserProfileRes) {
    const user = response.data;

    const defaultAddress = user.addresses.find((addr) => addr.isDefault) || user.addresses[0];

    this.checkoutForm.patchValue({
      name: user.name,
      email: user.email,
      mobile: user.mobile && user.mobile.length > 0 ? user.mobile[0] : '',
      addressType: defaultAddress ? defaultAddress.addressType : '',
      governorate: defaultAddress ? defaultAddress.governorate : '',
      city: defaultAddress ? defaultAddress.city : '',
      street: defaultAddress ? defaultAddress.street : '',
      building: defaultAddress ? defaultAddress.building : '',
      floor: defaultAddress ? defaultAddress.floor : '',
    });
  }

  get subtotal(): number {
    if (!this.cartData) return 0;
    return this.cartData.reduce((total, item) => total + item.priceAtAdded * item.quantity, 0);
  }

  get shippingCost(): number {
    const currentSubtotal = this.subtotal;
    if (currentSubtotal === 0) return 0;
    return currentSubtotal > 1000 ? 0 : 10;
  }

  get grandTotal(): number {
    return this.subtotal + this.shippingCost;
  }

  createPurchase() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      this._popupService.show('Please fill all required fields', 'error');
      return;
    }

    const formValues = this.checkoutForm.value;
    const clientSnapshot = {
      name: formValues.name,
      email: formValues.email,
      mobile: formValues.mobile,
      address: {
        addressType: formValues.addressType,
        governorate: formValues.governorate,
        city: formValues.city,
        street: formValues.street,
        building: formValues.building,
        floor: formValues.floor,
      },
    };

    const productsToOrder = this.cartData
      .filter((item) => !item.priceChanged)
      .map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        color: item.color,
        size: item.size,
        priceAtAdded: item.priceAtAdded,
      }));

    if (productsToOrder.length === 0) {
      this._popupService.show('No valid products to purchase.', 'error');
      return;
    }

    const purchaseData = {
      products: productsToOrder,
      clientSnapshot: clientSnapshot,
      purchasedAt: new Date(),
    };

    this._purchaseService.createPurchase(purchaseData).subscribe({
      next: (res) => {
        this._popupService.show('Order placed successfully!', 'success');
        this._router.navigate(['/home']);
      },
      error: (err) => {
        this._popupService.show(err.error?.message || 'Stock issue detected', 'error');
      },
    });
  }
}
