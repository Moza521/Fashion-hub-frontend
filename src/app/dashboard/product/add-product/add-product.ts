import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CategoryService } from '../../../core/services/category/category.service';
import { SubCategoryService } from '../../../core/services/subCategory/sub-category.service';
import { Router, RouterLink } from '@angular/router';
import { Product as ProductService } from '../../../core/services/product/product';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule, RouterLink, FormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct implements OnInit {
  categoryData: any[] = [];
  subCategoryData: any[] = [];
  imagePreview: string | null = null;
  selectedFile: File | null = null;

  myForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(5)]),
    price: new FormControl(0, [Validators.required, Validators.min(0), Validators.max(5000)]),
    description: new FormControl(''),
    category: new FormControl(''),
    subCategory: new FormControl(''),
    // stock: new FormControl(0, [Validators.required, Validators.min(0)]),
    variants: new FormArray([]),
  });

  get variants() {
    return this.myForm.get('variants') as FormArray;
  }

  addVariant() {
    const variantGroup = new FormGroup({
      color: new FormControl('', Validators.required),
      size: new FormControl('', Validators.required),
      numOfStock: new FormControl(0, [Validators.required, Validators.min(1)]),
    });
    this.variants.push(variantGroup);
  }

  removeVariant(index: number) {
    this.variants.removeAt(index);
  }

  constructor(
    private _productService: ProductService,
    private _categoryService: CategoryService,
    private _subCategoryService: SubCategoryService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this.loadCategories();

    this.myForm.get('category')?.valueChanges.subscribe((catId) => {
      if (catId) this.loadSubCategories(catId);
    });
  }

  loadCategories() {
    this._categoryService.getCategory().subscribe((res) => (this.categoryData = res.data));
  }

  loadSubCategories(catId: string) {
    this._subCategoryService
      .getSubCategory(catId)
      .subscribe((res) => (this.subCategoryData = res.data));
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => (this.imagePreview = reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  async onAddProduct() {
    if (this.myForm.invalid) {
      this._popupService.show('Please fill all required fields', 'error');
      return;
    }

    const confirm = await this._popupService.confirm('Create this new product?');
    if (!confirm) return;

    const fd = new FormData();
    fd.append('name', this.myForm.get('name')?.value ?? '');
    fd.append('description', this.myForm.get('description')?.value ?? '');
    fd.append('price', String(this.myForm.get('price')?.value));
    // fd.append('stock', String(this.myForm.get('stock')?.value));
    fd.append('category', this.myForm.get('category')?.value ?? '');
    fd.append('subCategory', this.myForm.get('subCategory')?.value ?? '');
    const variantsArray = this.myForm.value.variants as any[];

    variantsArray.forEach((variant, index) => {
      fd.append(`variants[${index}][color]`, variant.color);
      fd.append(`variants[${index}][size]`, variant.size);
      fd.append(`variants[${index}][numOfStock]`, String(variant.numOfStock));
    });
    if (this.selectedFile) {
      fd.append('image', this.selectedFile, this.selectedFile.name);
    }

    this._productService.addProduct(fd).subscribe({
      next: (res) => {
        this._popupService.show('Product Created Successfully', 'success');
        this._router.navigate(['/dashboard/products']);
      },
      error: (err) => {
        const errorMsg =
          err.error?.errors?.[0]?.msg || err.error?.message || 'Something went wrong';
        this._popupService.show(errorMsg, 'error');
      },
    });
  }
}
