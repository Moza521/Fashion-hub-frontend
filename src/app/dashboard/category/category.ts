import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../core/services/category/category.service';
import { ICategory } from '../../core/models/category.model';
import { Router, RouterLink } from '@angular/router';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-category',
  imports: [RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  constructor(
    private _categoryService: CategoryService,
    private _router: Router,
    private _popupService: PopupService
  ) {}

  categoryData!: ICategory[];

  ngOnInit() {
    this._categoryService.getCategory().subscribe((res) => {
      if (res) {
        this.categoryData = res.data;
      }
    });
  }

  async deleteCategory(id: string) {
    const confirm = await this._popupService.confirm('Are you sure you want to delete this category?');
    if (!confirm) return;

    this._categoryService.deleteCategory(id).subscribe({
      next: () => {
        const category = this.categoryData.find((o) => o.slug === id);
        if (category) {
          category.isDeleted = true;
          this.categoryData = [...this.categoryData];
        }
        this._popupService.show('Category deleted successfully', 'success');
      },
      error: (err) => {
        this._popupService.show('Failed to delete category', 'error');
      },
    });
  }

  editCategory(slug: string) {
    this._router.navigate(['/dashboard/editCategory', slug]);
  }
}
