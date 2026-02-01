import { Component, OnInit } from '@angular/core';
import { IUserProfile } from '../../../core/models/auth.model';
import { Auth } from '../../../core/services/auth/auth';
import { UserService } from '../../../core/services/user/user.service';
import { RouterOutlet, Router } from '@angular/router';
import { PopupService } from '../../../core/services/popup.service';

@Component({
  selector: 'app-account-address',
  imports: [RouterOutlet],
  templateUrl: './account-address.html',
  styleUrl: './account-address.css',
})
export class AccountAddress implements OnInit {
  profileData!: IUserProfile;
  constructor(
    private _authService: Auth,
    private _userService: UserService,
    private _router: Router,
    private _popupService: PopupService,
  ) {}

  id = '';

  ngOnInit() {
    this._authService.loginData().subscribe((res) => {
      if (res) {
        this.id = res._id;
        this._userService.getUser(res?._id).subscribe({
          next: (res) => {
            this.profileData = res.data;
          },
          error: () => this._popupService.show('Error loading profile', 'error')
        });
      }
    });
  }

  async deleteAddress(addressId: string) {
    const confirm = await this._popupService.confirm('Are you sure you want to delete this address?');
    if (!confirm) return;

    this._userService.deleteAddress(this.id, addressId).subscribe({
      next: (res) => {
        this.profileData.addresses = this.profileData.addresses.filter(
          (addr) => addr._id !== addressId,
        );
        this._popupService.show('Address deleted', 'success');
      },
      error: (err) => this._popupService.show('Failed to delete address', 'error'),
    });
  }

  updateAddress(body: any) {
    this._userService.updateAddress(this.id, body).subscribe({
      next: () => this._popupService.show('Address updated', 'success'),
      error: () => this._popupService.show('Failed to update address', 'error')
    });
  }

  openEdit(address: any) {
    this._userService.setAddress(address);
    return this._router.navigate(['/account/address/model']);
  }

  openAdd() {
    this._userService.setAddress(null);
    return this._router.navigate(['/account/address/model']);
  }
}
