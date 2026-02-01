import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../core/services/category/category.service';
import { Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
  imagePreview: string | null = null;
  selectedFile: File | null = null;

  constructor(
    private _categoryService: CategoryService,
    private _router: Router,
    private _popupService: PopupService
  ) {}
  myForm = new FormGroup({
    name: new FormControl('', Validators.required),
  });

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => (this.imagePreview = reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  async onAddCategory() {
    if (this.myForm.invalid) {
      this._popupService.show('Please fill all required fields', 'error');
      return;
    }

    const confirm = await this._popupService.confirm('Create this new category?');
    if (!confirm) return;

    const fd = new FormData();
    fd.append('name', this.myForm.get('name')?.value ?? '');

    if (this.selectedFile) {
      fd.append('image', this.selectedFile, this.selectedFile.name);
    }

    this._categoryService.addCategory(fd).subscribe({
      next: (res) => {
        this._popupService.show('Category Created Successfully', 'success');
        this._router.navigate(['/dashboard/categories']);
      },
      error: (err) => {
        console.log('Full Error Object:', err);
        const errorMsg =
          err.error?.errors?.[0]?.msg || err.error?.message || 'Something went wrong';
        this._popupService.show(errorMsg, 'error');
      },
    });
  }
}
