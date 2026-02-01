import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product as ProductService } from '../../../core/services/product/product';
import { IProduct } from '../../../core/models/product.model';
import { Product } from '../../home/product/product';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-search-results',
  imports: [Product],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css',
})
export class SearchResults implements OnInit {
  products: IProduct[] = [];

  constructor(
    private _route: ActivatedRoute,
    private _productService: ProductService,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this._route.queryParams.subscribe((params) => {
      const name = params['name'];
      if (name) {
        this.fetchProducts(name);
      }
    });
  }

  fetchProducts(name: string) {
    this._productService.searchProducts(name).subscribe({
      next: (data) => {
        this.products = data;
      },
      error: () => this._popupService.show('Error searching products', 'error')
    });
  }
}
