import { Component, OnInit } from '@angular/core';
import { IFAQ } from '../../core/models/FAQ.model';
import { FAQService } from '../../core/services/FAQ/faq.service';
import { Router, RouterLink } from '@angular/router';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-faq',
  imports: [RouterLink],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class FAQ implements OnInit {
  FaqData!: IFAQ[];
  constructor(
    private _FaqService: FAQService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  ngOnInit(): void {
    this._FaqService.getFaq().subscribe((res) => {
      if (res) {
        this.FaqData = res.data;
        console.log(res);
      }
    });
  }

  async deleteQuestion(id: string) {
    const confirm = await this._popupService.confirm(
      'Are you sure you want to delete this category?',
    );
    if (!confirm) return;
    this._FaqService.deleteFaq(id).subscribe({
      next: () => {
        this._popupService.show('Deleted successfully', 'success');
        this.FaqData = this.FaqData.filter((p) => p._id !== id);
      },
      error: (err) => {
        this._popupService.show('Failed to delete Faq', 'error');
      },
    });
  }

  editQuestion(id: string) {
    this._router.navigate(['/dashboard/FAQ', id]);
  }

}
