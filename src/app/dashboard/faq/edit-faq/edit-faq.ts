import { Component, OnInit } from '@angular/core';
import { FAQService } from '../../../core/services/FAQ/faq.service';
import { ActivatedRoute, Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IFAQ } from '../../../core/models/FAQ.model';

@Component({
  selector: 'app-edit-faq',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-faq.html',
  styleUrl: './edit-faq.css',
})
export class EditFaq implements OnInit {
  FaqData!: IFAQ;

  constructor(
    private _FaqService: FAQService,
    private _router: Router,
    private _popupService: PopupService,
    private _activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this._FaqService.getOneFaq(id).subscribe({
        next: (res) => {
          this.FaqData = res.data;
          this.myForm.patchValue({
            question: this.FaqData.question,
            answer: this.FaqData.answer,
          });
        },
        error: () => this._router.navigate(['/dashboard']),
      });
    }
  }

  myForm = new FormGroup({
    question: new FormControl('', Validators.required),
    answer: new FormControl('', Validators.required),
  });

  async onEditFaq() {
    if (this.myForm.valid) {
      const confirm = await this._popupService.confirm('Are you sure you want to save changes?');
      if (!confirm) return;

      const updateFaq = { ...this.FaqData, ...this.myForm.value };

      this._FaqService.editFaq(this.FaqData._id, updateFaq).subscribe({
        next: () => {
          this._popupService.show('Updated successfully', 'success');
          this._router.navigate(['/dashboard/FAQ']);
        },
      });
    }
  }
}
