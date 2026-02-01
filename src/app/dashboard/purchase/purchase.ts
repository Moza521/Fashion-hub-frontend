import { Component, OnInit } from '@angular/core';
import { IPurchase } from '../../core/models/purchase.model';
import { PurchaseService } from '../../core/services/purchase/purchase-service';
import { CurrencyPipe, DatePipe, SlicePipe } from '@angular/common';
import { Router } from '@angular/router';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-purchase',
  imports: [DatePipe, SlicePipe, CurrencyPipe],
  templateUrl: './purchase.html',
  styleUrl: './purchase.css',
})
export class Purchase implements OnInit {
  purchasesData!: IPurchase[];
  purchaseUnits = 0;
  constructor(
    private _purchaseService: PurchaseService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this._purchaseService.getAllPurchase().subscribe({
      next: (res) => {
        if (res) {
          this.purchasesData = res.data;
        }
      },
      error: () => this._popupService.show('Error loading purchases', 'error'),
    });
  }

  async cancelOrder(id: string) {
    const confirm = await this._popupService.confirm('Are you sure you want to cancel this order?');
    if (!confirm) return;

    this._purchaseService.cancelPurchase(id).subscribe({
      next: () => {
        const purchases = this.purchasesData.find((o) => o._id === id);
        if (purchases) {
          purchases.status = 'cancelled';
          this.purchasesData = [...this.purchasesData];
        }
        this._popupService.show('Order cancelled', 'success');
      },
      error: () => this._popupService.show('Failed to cancel order', 'error'),
    });
  }

  editOrderStatus(id: string) {
    this._router.navigate(['/dashboard/purchases', id]);
  }
}
