import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';
import { FAQService } from '../../../core/services/FAQ/faq.service';

@Component({
  selector: 'app-add-faq',
  imports: [ReactiveFormsModule],
  templateUrl: './add-faq.html',
  styleUrl: './add-faq.css',
})
export class AddFaq {
  constructor(
    private _FaqService: FAQService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  myForm = new FormGroup({
    question: new FormControl('', Validators.required),
    answer: new FormControl('', Validators.required),
  });

  async onAddFaq() {
    if (this.myForm.invalid) {
      this._popupService.show('Please fill all required fields', 'error');
      return;
    }

    const confirm = await this._popupService.confirm('Create this new Faq?');
    if (!confirm) return;

    const data = {
      question: this.myForm.get('question')?.value,
      answer: this.myForm.get('answer')?.value,
    };

    this._FaqService.addFaq(data).subscribe({
      next: (res) => {
        this._popupService.show('Faq Created Successfully', 'success');
        this._router.navigate(['/dashboard/FAQ']);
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
