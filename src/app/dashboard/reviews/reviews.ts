import { Component, OnInit } from '@angular/core';
import { IReview } from '../../core/models/review.model';
import { ReviewService } from '../../core/services/review/review.service';
import { DatePipe } from '@angular/common';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-reviews',
  imports: [DatePipe],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
})
export class Reviews implements OnInit {
  reviewsData!: IReview[];
  constructor(
    private _reviewService: ReviewService,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this._reviewService.getAllReviews().subscribe({
      next: (res) => {
        if (res) {
          this.reviewsData = res.data;
        }
      },
      error: () => this._popupService.show('Error loading reviews', 'error')
    });
  }

  async accept(id: string) {
    const confirm = await this._popupService.confirm('Accept this review?');
    if (!confirm) return;

    this._reviewService.updateReviewStatus(id, 'accept').subscribe({
      next: () => this._popupService.show('Review accepted', 'success'),
      error: () => this._popupService.show('Failed to accept review', 'error')
    })
  }
  
  async refused(id: string) {
    const confirm = await this._popupService.confirm('Refuse this review?');
    if (!confirm) return;

    this._reviewService.updateReviewStatus(id, 'refused').subscribe({
      next: () => this._popupService.show('Review refused', 'success'),
      error: () => this._popupService.show('Failed to refuse review', 'error')
    })
  }
}
