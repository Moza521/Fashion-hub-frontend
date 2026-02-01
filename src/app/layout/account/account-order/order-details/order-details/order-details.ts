import { Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../../../../core/services/purchase/purchase-service';
import { IPurchaseDetails } from '../../../../../core/models/purchase.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupService } from '../../../../../core/services/popup.service';
import { Environment } from '../../../../../../environment/environment';

@Component({
  selector: 'app-order-details',
  imports: [CommonModule, FormsModule, CurrencyPipe, SlicePipe, RouterLink],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails implements OnInit {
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
      this._purchaseService.getOnePurchase(id).subscribe({
        next: (res) => {
          this.purchaseData = res.data;
          console.log(this.purchaseData);
        },
      });
    }
  }

  isModalOpen = false;
  returnReason = '';

  returned(order: any) {
    if (this.isEligibleForReturn(order)) {
      this.isModalOpen = true;
    } else {
      this._popupService.show(
        'This order is not eligible for return (either not received or 14 days passed)',
        'error',
      );
    }
  }

  confirmReturn() {
    if (!this.returnReason.trim()) {
      this._popupService.show('Please provide a reason for return', 'error');
      return;
    }

    const payload = {
      isRequested: true,
      reason: this.returnReason,
      requestDate: new Date(),
    };

    this._purchaseService.returnRequest(this.purchaseData._id, payload).subscribe({
      next: (res) => {
        this._popupService.show('Return request submitted successfully', 'success');
        this.isModalOpen = false;
        this.purchaseData.returnRequest.isRequested = true;
      },
      error: (err) => console.error(err),
    });
  }

  closeModal() {
    this.isModalOpen = false;
    this.returnReason = '';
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
