import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../../core/services/user/user.service';
import { Auth } from '../../../../core/services/auth/auth';
import { PopupService } from '../../../../core/services/popup.service';

@Component({
  selector: 'app-address-model',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './address-model.html',
  styleUrl: './address-model.css',
})
export class AddressModel implements OnInit {
  isEditMode: boolean = false;
  currentAddressId: string | null = null;
  constructor(
    private _userService: UserService,
    private _router: Router,
    private _auth: Auth,
    private _popupService: PopupService,
  ) {}

  myForm = new FormGroup({
    addressType: new FormControl(''),
    governorate: new FormControl(''),
    city: new FormControl('', Validators.required),
    street: new FormControl('', Validators.required),
    building: new FormControl(''),
    floor: new FormControl(''),
    isDefault: new FormControl(false),
  });

  ngOnInit() {
    this._userService.selectedAddress$.subscribe((address) => {
      if (address) {
        this.isEditMode = true;
        this.currentAddressId = address._id;
        this.myForm.patchValue({
          addressType: address.addressType,
          city: address.city,
          street: address.street,
          governorate: address.governorate,
          building: address.building,
          floor: address.floor,
          isDefault: address.isDefault,
        });
      } else {
        this.isEditMode = false;
        this.currentAddressId = null;
        this.myForm.reset({ isDefault: false });
      }
    });
  }

  async onSubmit() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    const confirm = await this._popupService.confirm(this.isEditMode ? 'Save changes to address?' : 'Add this new address?');
    if (!confirm) return;

    const decode = this._auth.returnDecoded();
    if (!decode) return;

    const payload = { address: this.myForm.value };

    if (this.isEditMode && this.currentAddressId) {
      const updateData = { ...this.myForm.value, addressId: this.currentAddressId };

      this._userService.updateAddress(decode._id, updateData).subscribe({
        next: () => {
          this.onSuccess();
          this._popupService.show('Address updated successfully', 'success');
        },
        error: (err) => this._popupService.show('Failed to update address', 'error'),
      });
    } else {
      this._userService.addAddress(decode._id, payload).subscribe({
        next: () => {
          this.onSuccess();
          this._popupService.show('Address added successfully', 'success');
        },
        error: (err) => this._popupService.show('Failed to add address', 'error'),
      });
    }
  }

  private onSuccess() {
    this._userService.setAddress(null);
    this._router.navigate(['/account/address']);
  }
}
