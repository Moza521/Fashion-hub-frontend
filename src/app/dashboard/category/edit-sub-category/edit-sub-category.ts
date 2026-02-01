import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ISubCategory } from '../../../core/models/subCategory.model';
import { SubCategoryService } from '../../../core/services/subCategory/sub-category.service';
import { ActivatedRoute, Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-edit-sub-category',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-sub-category.html',
  styleUrl: './edit-sub-category.css',
})
export class EditSubCategory {
  subCategoryData!: ISubCategory;
  constructor(
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
    private _subCategoryService: SubCategoryService,
    private _popupService: PopupService,
  ) {}
  myForm = new FormGroup({
    name: new FormControl('', Validators.required),
  });

  ngOnInit() {
    const slug = this._activatedRoute.snapshot.paramMap.get('slug');
    if (slug) {
      this._subCategoryService.getSubCategoryBySlug(slug).subscribe({
        next: (res) => {
          this.subCategoryData = res.data;
          this.myForm.patchValue({
            name: res.data.name,
          });
        },
        error: () => this._router.navigate(['/dashboard']),
      });
    }
  }

  async onSaveUpdate() {
    if (this.myForm.valid) {
      const confirm = await this._popupService.confirm('Are you sure you want to save changes?');
      if (!confirm) return;

      const updateSubCategory = { ...this.subCategoryData, ...this.myForm.value };

      this._subCategoryService
        .editSubCategory(this.subCategoryData.slug, updateSubCategory)
        .subscribe({
          next: () => {
            this._popupService.show('Updated successfully', 'success');
            this._router.navigate(['/dashboard/categories']);
          },
        });
    }
  }
}
