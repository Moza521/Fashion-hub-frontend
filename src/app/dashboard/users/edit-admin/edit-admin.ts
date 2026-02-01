import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-edit-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-admin.html',
  styleUrl: './edit-admin.css',
})
export class EditAdmin implements OnInit {
  adminId!: string;

  infoForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    mobile: new FormControl('+20', [
      Validators.required,
      Validators.pattern(/^\+201[0125][0-9]{8}$/),
    ]),
  });

  passwordForm = new FormGroup({
    currentPassword: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required]),
  });

  constructor(
    private _userService: UserService,
    private _activatedRoute: ActivatedRoute,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this.adminId = this._activatedRoute.snapshot.params['id'];
    this.loadAdminData();
  }

  loadAdminData() {
    this._userService.getUser(this.adminId).subscribe({
      next: (res) => {
        if (res && res.data) {
          const adminData = res.data;

          this.infoForm.patchValue({
            name: adminData.name,
            email: adminData.email,
            mobile: adminData.mobile && adminData.mobile.length > 0 ? adminData.mobile[0] : '+20',
          });
        }
      },
      error: (err) => this._popupService.show('Failed to load admin data', 'error'),
    });
  }

  async editAdmin() {
    if (this.infoForm.invalid) return;

    const confirm = await this._popupService.confirm('Update admin information?');
    if (!confirm) return;

    this._userService.updateAdmin(this.adminId, this.infoForm.value).subscribe({
      next: () => this._popupService.show('Information Updated', 'success'),
      error: (err) => this._popupService.show(err.error?.message, 'error'),
    });
  }

  async updatePassword() {
    if (this.passwordForm.invalid) return;

    this._userService.changePassword(this.passwordForm.value).subscribe({
      next: () => {
        this._popupService.show('Password Updated', 'success');
        this.passwordForm.reset();
      },
      error: (err) => this._popupService.show(err.error?.message, 'error'),
    });
  }

  preventPrefixDelete(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    if ((event.key === 'Backspace' || event.key === 'Delete') && input.selectionStart! <= 3) {
      event.preventDefault();
    }
  }
}
