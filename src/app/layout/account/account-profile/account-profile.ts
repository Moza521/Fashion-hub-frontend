import { Component, OnInit } from '@angular/core';
import { IUserProfile } from '../../../core/models/auth.model';
import { Auth } from '../../../core/services/auth/auth';
import { UserService } from '../../../core/services/user/user.service';
import { PopupService } from '../../../core/services/popup.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-account-profile',
  imports: [ReactiveFormsModule],
  templateUrl: './account-profile.html',
  styleUrl: './account-profile.css',
})
export class AccountProfile implements OnInit {
  profileDate!: IUserProfile;
  constructor(
    private _authService: Auth,
    private _userService: UserService,
    private _popupService: PopupService,
  ) {}

  ngOnInit() {
    this.initForm();

    this._authService.loginData().subscribe((userData) => {
      if (userData) {
        this._userService.getUser(userData._id).subscribe({
          next: (res) => {
            this.profileDate = res.data;
            if (this.profileDate) {
              this.profileForm.patchValue({
                name: this.profileDate.name,
                mobile: this.profileDate.mobile,
                email: this.profileDate.email,
              });
            }
          },
          error: () => this._popupService.show('Error loading profile', 'error'),
        });
      }
    });
  }

  profileForm!: FormGroup;
  initForm() {
    this.profileForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      mobile: new FormControl(''),
      email: new FormControl({ value: '', disabled: true }),
    });
  }

  onUpdate() {
    if (this.profileForm.valid) {
      const updatedData = this.profileForm.getRawValue();

      this._userService.updateUser(this.profileDate._id, updatedData).subscribe({
        next: (res) => {
          this._popupService.show('Profile Updated Successfully', 'success');
        },
        error: (err) => {
          this._popupService.show('Update Failed', 'error');
        },
      });
    }
  }
}
