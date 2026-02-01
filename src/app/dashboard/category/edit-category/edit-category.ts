import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../../core/services/category/category.service';
import { Environment } from '../../../../environment/environment';
import { PopupService } from '../../../core/services/popup.service';
import { ICategory } from '../../../core/models/category.model';
import { ISubCategory } from '../../../core/models/subCategory.model';
import { SubCategoryService } from '../../../core/services/subCategory/sub-category.service';

@Component({
  selector: 'app-edit-category',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-category.html',
  styleUrl: './edit-category.css',
})
export class EditCategory {
  categoryData!: ICategory;
  subCategoryData!: ISubCategory[];
  imagePreview: string | null = null;
  selectedFile: File | null = null;
  staticURL = Environment.STATIC_URL;
  constructor(
    private _categoryService: CategoryService,
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
    private _subCategoryService: SubCategoryService,
    private _popupService: PopupService
  ) {}

  myForm = new FormGroup({
    name: new FormControl('', Validators.required),
  });

  ngOnInit() {
    const slug = this._activatedRoute.snapshot.paramMap.get('slug');
    if (slug) {
      this._categoryService.getCategoryBySlug(slug).subscribe({
        next: (res) => {
          this.categoryData = res.data;
          this.myForm.patchValue({
            name: res.data.name,
          });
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

  loadSubCategories(catId: string) {
    this._subCategoryService.getSubCategory(catId).subscribe((res) => {
      if (res) this.subCategoryData = res.data;
    });
  }

  async onSaveUpdate() {
    if (this.myForm.valid) {
      const confirm = await this._popupService.confirm('Are you sure you want to save changes?');
      if (!confirm) return;

      const updateCategory = { ...this.categoryData, ...this.myForm.value };

      this._categoryService.editCategory(this.categoryData.slug, updateCategory).subscribe({
        next: () => {
          if (this.selectedFile) {
            this.uploadImageOnly();
          } else {
            this._popupService.show('Category updated successfully', 'success');
            this._router.navigate(['/dashboard/categories']);
          }
        },
        error: (err) => {
          this._popupService.show('Failed to update category', 'error');
        }
      });
    }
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

  uploadImageOnly() {
    const fd = new FormData();
    fd.append('image', this.selectedFile!);

    this._categoryService.editCategoryImage(this.categoryData.slug, fd).subscribe({
      next: () => {
        this._popupService.show('Category image updated successfully', 'success');
        this._router.navigate(['/dashboard/categories']);
      },
      error: (err) => this._popupService.show('Error uploading image', 'error'),
    });
  }

  async deleteSubCategory(slug: string) {
    const confirm = await this._popupService.confirm('Are you sure you want to delete this subcategory?');
    if (!confirm) return;

    this._subCategoryService.deleteSubCategory(slug).subscribe(() => {
      const subCategory = this.categoryData.subcategories.find((o) => o.slug === slug);
      if (subCategory) {
        subCategory.isDeleted = true;
        this.categoryData.subcategories = [...this.categoryData.subcategories];
      }
      this._popupService.show('Subcategory deleted', 'success');
    });
  }

  editSubCategory(slug: string) {
    this._router.navigate(['/dashboard/editSubCategory', slug]);
  }

  addSubCategory(id: string) {
    this._router.navigate(['/dashboard/addSubCategory', id]);
  }
}
