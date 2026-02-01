import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { UserService } from '../../../core/services/user/user.service';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-account-setting',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './account-setting.html',
  styleUrl: './account-setting.css',
})
export class AccountSetting implements OnInit {
  passwordForm!: FormGroup;

  constructor(
    private _userService: UserService,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.passwordForm = new FormGroup(
      {
        currentPassword: new FormControl('', [Validators.required]),
        newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
        confirmPassword: new FormControl('', [Validators.required]),
      },
      { validators: this.passwordMatchValidator },
    );
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('newPassword');
    const confirm = control.get('confirmPassword');
    return password && confirm && password.value !== confirm.value ? { mismatch: true } : null;
  }

  onUpdatePassword() {
    if (this.passwordForm.valid) {
      this._userService.changePassword(this.passwordForm.value).subscribe({
        next: (res) => {
          this._popupService.show('Password updated successfully', 'success');
          this.passwordForm.reset();
        },
        error: (err) => {
          this._popupService.show(err.error?.message || 'Update failed', 'error');
        },
      });
    }
  }
}
