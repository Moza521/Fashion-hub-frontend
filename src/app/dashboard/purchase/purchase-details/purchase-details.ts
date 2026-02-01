import { Component, OnInit } from '@angular/core';
import { IPurchaseDetails } from '../../../core/models/purchase.model';
import { PurchaseService } from '../../../core/services/purchase/purchase-service';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe, DatePipe, SlicePipe, TitleCasePipe } from '@angular/common';
import { Environment } from '../../../../environment/environment';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-purchase-details',
  imports: [DatePipe, TitleCasePipe, CurrencyPipe, SlicePipe],
  templateUrl: './purchase-details.html',
  styleUrl: './purchase-details.css',
})
export class PurchaseDetails implements OnInit {
  purchaseData!: IPurchaseDetails;
  staticURL = Environment.STATIC_URL;
  constructor(
    private _purchaseService: PurchaseService,
    private _activatedRoute: ActivatedRoute,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this._purchaseService.getOnePurchase(id).subscribe((res) => {
        if (res) {
          this.purchaseData = res.data;
        }
      });
    }
  }

  async updateStatus(newStatus: string, selectElement: HTMLSelectElement) {
    const confirm = await this._popupService.confirm(`Change order status to ${newStatus}?`);

    if (!confirm) {
      selectElement.value = '';
      return;
    }

    const id = this.purchaseData._id;
    this._purchaseService.updatePurchaseStatus(id, newStatus).subscribe({
      next: (res) => {
        this._popupService.show('Status Updated to ' + newStatus, 'success');
        this.purchaseData.status = newStatus;
        selectElement.value = '';
      },
      error: (err) => {
        this._popupService.show('Failed to update status', 'error');
        selectElement.value = '';
      },
    });
  }

  allStatuses = ['pending', 'processing', 'ready', 'shipped', 'received', 'refused', 'cancelled'];

  get availableStatuses() {
    if (!this.purchaseData) return [];

    const currentIndex = this.allStatuses.indexOf(this.purchaseData.status);

    return this.allStatuses.filter((status, index) => {
      if (status === 'cancelled' || status === 'refused') {
        return this.purchaseData.status !== 'received';
      }
      return index > currentIndex;
    });
  }

  async AdminReturnRequestUpdate(id: string, status: string) {
    const confirm = await this._popupService.confirm(
      `Are you sure you want to ${status} this return request?`,
    );
    if (!confirm) return;

    this._purchaseService.AdminReturnRequestUpdate(id, status).subscribe({
      next: (res: any) => {
        this.purchaseData.returnRequest.status = status;
        this._popupService.show(`Order has been ${status} successfully!`, 'success');
      },
      error: (err) => {
        console.error(err);
        this._popupService.show('Something went wrong!', 'error');
      },
    });
  }
}
