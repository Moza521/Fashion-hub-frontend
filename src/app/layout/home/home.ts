import { Component, OnInit } from '@angular/core';
import { Product as productService } from '../../core/services/product/product';
import { Router, RouterLink } from '@angular/router';
import { IProduct } from '../../core/models/product.model';
import { Product } from './product/product';
import { CategoryService } from '../../core/services/category/category.service';
import { ICategory } from '../../core/models/category.model';
import { ReviewService } from '../../core/services/review/review.service';
import { IReview } from '../../core/models/review.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../core/services/auth/auth';
import { DatePipe } from '@angular/common';
import { PopupService } from '../../core/services/popup.service';
import { AboutService } from '../../core/services/about/about.service';
import { IAbout } from '../../core/models/about.model';
import { FAQService } from '../../core/services/FAQ/faq.service';
import { IFAQ } from '../../core/models/FAQ.model';
import { Environment } from '../../../environment/environment';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Product, ReactiveFormsModule, DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  staticURL = Environment.STATIC_URL;
  constructor(
    private _productService: productService,
    private _categoryService: CategoryService,
    private _reviewService: ReviewService,
    private _authService: Auth,
    private _popupService: PopupService,
    private _aboutService: AboutService,
    private _FaqService: FAQService,
  ) {}
  myProducts!: {
    bestSellersForMen: IProduct[];
    bestSellersForWomen: IProduct[];
    menNew: IProduct[];
    womenNew: IProduct[];
  };
  myCategory!: ICategory[];
  reviewsData!: IReview[];
  aboutData!: IAbout[];
  FaqData!: IFAQ[];

  ngOnInit(): void {
    this._productService.getProduct().subscribe((res) => {
      this.myProducts = res.data;

      this._categoryService.getCategory().subscribe((res) => {
        this.myCategory = res.data;
      });

      this._reviewService.getAcceptedReviews().subscribe((res) => {
        if (res) {
          this.reviewsData = res.data;
        }
      });
      this._aboutService.getAbout().subscribe((res) => {
        if (res) {
          this.aboutData = res.data;
        }
      });
      this._FaqService.getFaq().subscribe((res) => {
        if (res) {
          this.FaqData = res.data;
        }
      });
    });
  }

  myForm = new FormGroup({
    message: new FormControl('', Validators.required),
  });

  createReview() {
    if (this.myForm.invalid) {
      this._popupService.show('Please fill all required fields', 'error');
      return;
    }

    const userId = this._authService.returnDecoded();

    const data = {
      message: this.myForm.get('message')?.value,
      user: userId?._id,
    };
    this._reviewService.createReview(data).subscribe({
      next: (res) => {
        this._popupService.show('Review Created Successfully', 'success');
      },
      error: (err) => {
        console.error(err);
        const errorMsg =
          err.error?.errors?.[0]?.msg || err.error?.message || 'Something went wrong';
        this._popupService.show(errorMsg, 'error');
      },
    });
  }

  toggleFaq(selectedFaq: any) {
    this.FaqData.forEach((faq) => {
      if (faq === selectedFaq) {
        faq.isOpen = !faq.isOpen;
      } else {
        faq.isOpen = false;
      }
    });
  }
}
