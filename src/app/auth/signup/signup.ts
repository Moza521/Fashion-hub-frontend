import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth/auth';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-signup',
  imports: [RouterLink, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  constructor(
    private _authService: Auth,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  phoneNumber: string = '+20';

  preventPrefixDelete(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;

    if ((event.key === 'Backspace' || event.key === 'Delete') && input.selectionStart! <= 3) {
      event.preventDefault();
    }
  }

  signup(signupForm: NgForm) {
    this._authService.signup(signupForm.value).subscribe({
      next: (res) => {
        this._popupService.show('Account created successfully', 'success');
        this._router.navigate(['login']);
      },
      error: (err) => {
        console.error('error', err);
        const errorMsg = err.error?.message || err.error?.errors?.[0]?.msg || 'Signup failed';
        this._popupService.show(errorMsg, 'error');
      },
    });
  }
}
