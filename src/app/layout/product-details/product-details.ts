import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product as ProductService } from '../../core/services/product/product';
import { IProduct } from '../../core/models/product.model';
import { CommonModule } from '@angular/common';
import { Environment } from '../../../environment/environment';
import { Product } from '../home/product/product';
import { CartService } from '../../core/services/cart/cart.service';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, Product],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  myProduct!: IProduct;
  relatedProducts!: IProduct[];
  staticURL = Environment.STATIC_URL;
  constructor(
    private _activatedRoute: ActivatedRoute,
    private _productService: ProductService,
    private _router: Router,
    private _cartService: CartService,
    private _popupService: PopupService,
  ) {}

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this._productService.getProductBySlug(slug).subscribe((res) => {
          this.myProduct = res.data;

          this._productService.getRelatedProducts(this.myProduct._id).subscribe((relatedRes) => {
            this.relatedProducts = relatedRes.data;
          });
        });
      } else {
        this._router.navigate(['products']);
      }
    });
  }

  quantity: number = 1;

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  selectedColor: string = '';
  selectedSize: string = '';
  availableSizes: string[] = [];

  get uniqueColors() {
    return [...new Set(this.myProduct?.variants.map((v) => v.color))];
  }

  selectColor(color: string) {
    this.selectedColor = color;
    this.selectedSize = '';
    this.availableSizes = this.myProduct.variants
      .filter((v) => v.color === color && v.numOfStock > 0)
      .map((v) => v.size);
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  addToCart(productId: string) {
    if (!this.selectedColor || !this.selectedSize) {
      this._popupService.show('Please select color and size', 'error');
      return;
    }
    this._cartService
      .addToCart(productId, this.quantity, this.selectedColor, this.selectedSize)
      .subscribe({
        next: (res) => {
          this._popupService.show('Added Successfully', 'success');
        },
        error: (err) => {
          console.error('Failed', err);
        },
      });
  }
}
