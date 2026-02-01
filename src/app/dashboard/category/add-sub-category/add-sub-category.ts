import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SubCategoryService } from '../../../core/services/subCategory/sub-category.service';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-add-sub-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-sub-category.html',
  styleUrl: './add-sub-category.css',
})
export class AddSubCategory {
  constructor(
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
    private _subCategoryService: SubCategoryService,
    private _popupService: PopupService,
  ) {}
  myForm = new FormGroup({
    name: new FormControl('', Validators.required),
  });

  async onAddSubCategory() {
    if (this.myForm.invalid) {
      this._popupService.show('Please fill all required fields', 'error');
      return;
    }

    const confirm = await this._popupService.confirm('Create this new subcategory?');
    if (!confirm) return;

    const categoryId = this._activatedRoute.snapshot.paramMap.get('id');

    const data = {
      name: this.myForm.get('name')?.value,
      category: categoryId,
    };
    

    this._subCategoryService.addSubCategory(data).subscribe({
      next: (res) => {
        this._popupService.show('SubCategory Created Successfully', 'success');
        this._router.navigate(['/dashboard/categories']);
      },
      error: (err) => {
        console.error(err);
        const errorMsg =
          err.error?.errors?.[0]?.msg || err.error?.message || 'Something went wrong';
        this._popupService.show(errorMsg, 'error');
      },
    });
  }
}
