import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../../core/services/purchase/purchase-service';
import { IPurchase } from '../../../core/models/purchase.model';
import { CurrencyPipe, DatePipe, SlicePipe } from '@angular/common';
import { Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-account-order',
  imports: [DatePipe, SlicePipe, CurrencyPipe],
  templateUrl: './account-order.html',
  styleUrl: './account-order.css',
})
export class AccountOrder implements OnInit {
  constructor(
    private _purchaseService: PurchaseService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}
  orderData!: IPurchase[];

  ngOnInit(): void {
    this._purchaseService.getUserPurchase().subscribe({
      next: (res) => {
        if (res) {
          this.orderData = res.data;
        }
      },
      error: () => this._popupService.show('Error loading orders', 'error'),
    });
  }

  cancel(id: string) {
    this._purchaseService.cancelPurchase(id).subscribe({
      next: () => {
        const order = this.orderData.find((o) => o._id === id);
        if (order) {
          order.status = 'cancelled';
        }
        this._popupService.show('Order cancelled', 'success');
      },
      error: () => this._popupService.show('Failed to cancel order', 'error'),
    });
  }

  refused(id: string) {
    this._purchaseService.refusedPurchase(id).subscribe({
      next: () => {
        const order = this.orderData.find((o) => o._id === id);
        if (order) {
          order.status = 'refused';
        }
        this._popupService.show('Order refused', 'success');
      },
      error: () => this._popupService.show('Failed to refuse order', 'error'),
    });
  }

  openOrder(id: string) {
    this._router.navigate(['/orderDetails', id]);
  }

  isEligibleForReturn(order: any): boolean {
    if (order.status !== 'received' || order.returnRequest.isRequested) {
      return false;
    }

    const deliveryDate = new Date(order.deliveryDate);
    const today = new Date();

    const diffTime = Math.abs(today.getTime() - deliveryDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays <= 14;
  }
}
