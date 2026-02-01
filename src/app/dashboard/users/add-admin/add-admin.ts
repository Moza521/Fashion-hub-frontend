import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../../core/services/user/user.service';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-add-admin',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './add-admin.html',
  styleUrl: './add-admin.css',
})
export class AddAdmin {
  constructor(
    private _userService: UserService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  preventPrefixDelete(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    if ((event.key === 'Backspace' || event.key === 'Delete') && input.selectionStart! <= 3) {
      event.preventDefault();
    }
  }

  myForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    passwordConfirm: new FormControl('', [Validators.required]),
    mobile: new FormControl('+20', [
      Validators.required,
      Validators.pattern(/^\+201[0125][0-9]{8}$/),
    ]),
  });

  async createAdmin() {
    if (this.myForm.invalid) {
      this._popupService.show('Please fill all required fields', 'error');
      this.myForm.markAllAsTouched();
      return;
    }

    const confirm = await this._popupService.confirm('Create this new admin account?');
    if (!confirm) return;

    const payload = this.myForm.getRawValue();

    this._userService.createAdmin(payload).subscribe({
      next: (res) => {
        this._popupService.show('Admin Created Successfully', 'success');
        this._router.navigate(['/dashboard/users']);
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
