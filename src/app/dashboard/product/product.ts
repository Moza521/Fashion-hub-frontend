import { Component, OnInit } from '@angular/core';
import { Product as ProductService } from '../../core/services/product/product';
import { IProduct, IProductsWithPaginationRes } from '../../core/models/product.model';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PopupService } from '../../core/services/popup.service';
import { Environment } from '../../../environment/environment';
import { CategoryService } from '../../core/services/category/category.service';
import { ICategory } from '../../core/models/category.model';

@Component({
  selector: 'app-product',
  imports: [RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  categoryData!: ICategory[];

  staticURL = Environment.STATIC_URL;
  currentFilter: string = 'all';
  constructor(
    private _productService: ProductService,
    private _router: Router,
    private _popupService: PopupService,
    private _categoryService: CategoryService,
  ) {}

  myForm = new FormGroup({
    category: new FormControl(''),
  });

  productsData: IProduct[] = [];

  paginationInfo = {
    totalProducts: 0,
    totalPages: 0,
    currentPage: 1,
  };

  edit(product: IProduct) {
    this._router.navigate(['/dashboard/productModel', product.slug]);
  }

  ngOnInit() {
    this.getAll();
    this.myForm.get('category')?.valueChanges.subscribe((id) => {
      this.getAll(1, id || null);
    });
  }

  currentCategoryId: string | null = null;

  getAll(page: number = 1, categoryId: string | null = this.currentCategoryId) {
    this.currentCategoryId = categoryId;

    const productObservable = categoryId
      ? this._productService.getCollectionProducts(categoryId, page)
      : this._productService.getAllProductsWithPagination(page);

    productObservable.subscribe({
      next: (res: IProductsWithPaginationRes) => {
        this.productsData = res.data;
        this.paginationInfo = {
          totalProducts: res.meta.totalDocuments,
          totalPages: res.meta.totalPages,
          currentPage: res.meta.currentPage,
        };

        this._categoryService
          .getCategory()
          .subscribe((catRes) => (this.categoryData = catRes.data));
      },
      error: (err) => console.error('Error:', err),
    });
  }

  getUnActive(page: number = 1) {
    this._productService.getUnActiveProducts(page).subscribe({
      next: (res: IProductsWithPaginationRes) => {
        this.productsData = res.data;
        this.paginationInfo = {
          totalProducts: res.meta.totalDocuments,
          totalPages: res.meta.totalPages,
          currentPage: res.meta.currentPage,
        };
        this._categoryService.getCategory().subscribe((res) => (this.categoryData = res.data));
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      },
    });
  }

  async deletedProduct(slug: string) {
    const confirm = await this._popupService.confirm(
      'Are you sure you want to delete this product?',
    );
    if (!confirm) return;

    this._productService.deleteProduct(slug).subscribe({
      next: () => {
        this._popupService.show('Deleted successfully', 'success');
        this.productsData = this.productsData.filter((p) => p.slug !== slug);
      },
      error: (err) => this._popupService.show('Something went wrong', 'error'),
    });
  }

  selectedSlugs: string[] = [];

  toggleSelection(slug: string) {
    if (this.selectedSlugs.includes(slug)) {
      this.selectedSlugs = this.selectedSlugs.filter((s) => s !== slug);
    } else {
      this.selectedSlugs.push(slug);
    }
  }

  toggleAll(event: any) {
    if (event.target.checked) {
      this.selectedSlugs = this.productsData.map((p) => p.slug);
    } else {
      this.selectedSlugs = [];
    }
  }

  isSelected(slug: string): boolean {
    return this.selectedSlugs.includes(slug);
  }

  async changeStatus(slug: string) {
    const confirm = await this._popupService.confirm('Change product season status?');
    if (!confirm) return;

    this._productService.updateSeason(slug).subscribe({
      next: (res: any) => {
        this.productsData = this.productsData.filter((p) => p.slug !== slug);
        this._popupService.show(res.message, 'success');
      },
      error: (err) => this._popupService.show('Something Is Wrong', 'error'),
    });
  }

  async updateSelectedProducts() {
    if (this.selectedSlugs.length === 0) {
      this._popupService.show('Please Select Products First', 'error');
      return;
    }

    const confirm = await this._popupService.confirm(
      `Update ${this.selectedSlugs.length} products?`,
    );
    if (!confirm) return;

    this._productService.updateBulkSeason(this.selectedSlugs).subscribe({
      next: (res: any) => {
        this.productsData = this.productsData.filter(
          (product) => !this.selectedSlugs.includes(product.slug),
        );

        this._popupService.show('Updated Successfully', 'success');
        this.selectedSlugs = [];
      },
      error: (err) => this._popupService.show('Error: Something Is Wrong', 'error'),
    });
  }

  async updateAllSeason() {
    const confirm = await this._popupService.confirm('Update all products season?');
    if (!confirm) return;

    this._productService.updateAllSeason().subscribe({
      next: (res: any) => {
        this._popupService.show('Updated Successfully', 'success');
        this.ngOnInit();
      },
      error: (err) => this._popupService.show('Error: Something Is Wrong', 'error'),
    });
  }
}
