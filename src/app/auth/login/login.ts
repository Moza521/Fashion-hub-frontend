import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Auth } from '../../core/services/auth/auth';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { GuestService } from '../../core/services/guest/guest.service';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(
    private _authService: Auth,
    private _activatedRoute: ActivatedRoute,
    private _router: Router,
    private _guestService: GuestService,
    private _popupService: PopupService,
  ) {}

  login(loginForm: NgForm) {
    const guestId = this._guestService.getOrCreateGuestId();
    const loginData = {
      ...loginForm.value,
      guestId: guestId,
    };

    this._authService.login(loginData).subscribe({
      next: (res) => {
        this._popupService.show('Logged in successfully', 'success');
        const returnedURL = this._activatedRoute.snapshot.queryParamMap.get('return');
        if (returnedURL) {
          this._router.navigateByUrl(returnedURL);
        } else {
          if (this._authService.isLoggedInWithRole('admin')) {
            this._router.navigate(['/dashboard']);
          } else {
            this._router.navigate(['/home']);
          }
        }
      },
      error: (err) => {
        const errorMsg = err.error?.message || 'Invalid email or password';
        this._popupService.show(errorMsg, 'error');
      }
    });
  }
}
