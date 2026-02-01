import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { Product as ProductService } from '../../core/services/product/product';
import { ActivatedRoute, Router } from '@angular/router';
import { SubCategoryService } from '../../core/services/subCategory/sub-category.service';
import { ISubCategory } from '../../core/models/subCategory.model';
import { Product } from '../home/product/product';
import { FormsModule } from '@angular/forms';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-men-collection',
  imports: [Product, FormsModule],
  templateUrl: './men-collection.html',
  styleUrl: './men-collection.css',
})
export class MenCollection implements OnInit {
  myProducts!: IProduct[];
  mySubCategories!: ISubCategory[];
  categoryId!: string;
  constructor(
    private _productService: ProductService,
    private _subCategoryService: SubCategoryService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe((params) => {
      this.categoryId = params.get('id') || '';
      if (this.categoryId) {
        this.loadInitialData();
      } else {
        this._router.navigate(['home']);
      }
    });
  }

  loadInitialData() {
    this._productService.getCollectionProducts(this.categoryId).subscribe({
      next: (res) => {
        this.myProducts = res.data;
      },
      error: () => this._popupService.show('Error loading products', 'error')
    });

    this._subCategoryService.getSubCategory(this.categoryId).subscribe({
      next: (res) => {
        this.mySubCategories = res.data;
      },
      error: () => this._popupService.show('Error loading subcategories', 'error')
    });
  }

  selectedSubCategory: string = '';

  onFilterChange(event: any) {
    const subId = event.target.value;
    const isChecked = event.target.checked;

    if (isChecked) {
      this.selectedSubCategory = subId;
      this._productService.getProductBySubCategory(subId).subscribe({
        next: (res) => {
          this.myProducts = res.data;
        },
        error: () => this._popupService.show('Error filtering products', 'error')
      });
    } else {
      this.selectedSubCategory = '';
      this.loadInitialData();
    }
  }
}
