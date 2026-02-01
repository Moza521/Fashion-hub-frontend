import { Component, OnInit } from '@angular/core';
import { Product as ProductService } from '../../../core/services/product/product';
import { IProduct } from '../../../core/models/product.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Environment } from '../../../../environment/environment';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../core/services/category/category.service';
import { SubCategoryService } from '../../../core/services/subCategory/sub-category.service';
import { ICategory } from '../../../core/models/category.model';
import { ISubCategory } from '../../../core/models/subCategory.model';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-model-product',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './model-product.html',
  styleUrl: './model-product.css',
})
export class ModelProduct implements OnInit {
  productToEdit!: IProduct;
  categoryData!: ICategory[];
  subCategoryData!: ISubCategory[];
  imagePreview: string | null = null;
  selectedFile: File | null = null;
  staticURL = Environment.STATIC_URL;
  constructor(
    private _productService: ProductService,
    private _categoryService: CategoryService,
    private _subCategoryService: SubCategoryService,
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
    private _popupService: PopupService,
  ) {}

  myForm = new FormGroup({
    name: new FormControl('', Validators.required),
    description: new FormControl(''),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    stock: new FormControl({ value: 0, disabled: true }),
    sold: new FormControl(0, [Validators.required, Validators.min(0)]),
    category: new FormControl(''),
    subCategory: new FormControl(''),
    variants: new FormArray([]),
  });

  get variants() {
    return this.myForm.get('variants') as FormArray;
  }

  addVariant(color = '', size = '', numOfStock = 0) {
    this.variants.push(
      new FormGroup({
        color: new FormControl(color, Validators.required),
        size: new FormControl(size, Validators.required),
        numOfStock: new FormControl(numOfStock, [Validators.required, Validators.min(0)]),
      }),
    );
  }

  removeVariant(index: number) {
    this.variants.removeAt(index);
  }

  ngOnInit() {
    const slug = this._activatedRoute.snapshot.paramMap.get('slug');
    this.loadCategories();
    if (slug) {
      this._productService.getProductBySlug(slug).subscribe({
        next: (res) => {
          const product = res.data;
          this.productToEdit = product;
          this.myForm.patchValue({
            name: res.data.name,
            description: res.data.description,
            price: res.data.price,
            stock: res.data.stock,
            sold: res.data.sold,
            category: product.category._id,
            subCategory: product.subCategory._id,
          });

          this.variants.clear();
          if (product.variants && product.variants.length > 0) {
            product.variants.forEach((v: any) => this.addVariant(v.color, v.size, v.numOfStock));
          }

          if (res.data.category?._id) {
            this.loadSubCategories(res.data.category._id);
          }
        },
        error: () => this._router.navigate(['/dashboard']),
      });
    }

    this.myForm.get('category')?.valueChanges.subscribe((categoryId) => {
      if (categoryId) {
        this.loadSubCategories(categoryId);
        this.myForm.get('subCategory')?.reset();
      }
    });
  }

  loadCategories() {
    this._categoryService.getCategory().subscribe((res) => {
      if (res) this.categoryData = res.data;
    });
  }

  loadSubCategories(catId: string) {
    this._subCategoryService.getSubCategory(catId).subscribe((res) => {
      if (res) this.subCategoryData = res.data;
    });
  }

  async onSaveUpdate() {
    if (this.myForm.invalid) {
      this._popupService.show('Please check the form fields', 'error');
      return;
    }

    const confirm = await this._popupService.confirm('Are you sure you want to save changes?');
    if (!confirm) return;

    const fd = new FormData();

    fd.append('name', this.myForm.get('name')?.value ?? '');
    fd.append('description', this.myForm.get('description')?.value ?? '');
    fd.append('price', String(this.myForm.get('price')?.value));
    fd.append('category', this.myForm.get('category')?.value ?? '');
    fd.append('subCategory', this.myForm.get('subCategory')?.value ?? '');

    const variantsArray = this.variants.getRawValue();
    variantsArray.forEach((variant: any, index: number) => {
      fd.append(`variants[${index}][color]`, variant.color);
      fd.append(`variants[${index}][size]`, variant.size);
      fd.append(`variants[${index}][numOfStock]`, String(variant.numOfStock));
    });

    if (this.selectedFile) {
      fd.append('image', this.selectedFile, this.selectedFile.name);
    }

    this._productService.editProduct(this.productToEdit.slug, fd).subscribe({
      next: (res) => {
        this._popupService.show('Product updated successfully', 'success');
        this._router.navigate(['/dashboard/products']);
      },
      error: (err) => {
        const errorMsg = err.error?.message || 'Update failed';
        this._popupService.show(errorMsg, 'error');
      },
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
