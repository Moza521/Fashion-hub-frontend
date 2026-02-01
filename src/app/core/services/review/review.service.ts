import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { IReviewRes } from '../../models/review.model';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private apiURL = Environment.API_URL + 'review';

  constructor(private _http: HttpClient) {}

  getAcceptedReviews() {
    return this._http.get<IReviewRes>(this.apiURL + '/accepted');
  }

  getAllReviews() {
    return this._http.get<IReviewRes>(this.apiURL);
  }

  createReview(payload: any) {
    return this._http.post(this.apiURL, payload);
  }

  updateReviewStatus(id: string, status: string) {
    return this._http.put(this.apiURL + `/status/${id}`, { status: status });
  }
}
