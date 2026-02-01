import { Component, OnInit } from '@angular/core';
import { IUserProfile } from '../../core/models/auth.model';
import { UserService } from '../../core/services/user/user.service';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PopupService } from '../../core/services/popup.service';

@Component({
  selector: 'app-users',
  imports: [DatePipe, RouterLink],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  userData!: IUserProfile[];
  constructor(
    private _userService: UserService,
    private _popupService: PopupService,
    private _router: Router,
  ) {}

  ngOnInit() {
    this._userService.getUsers().subscribe({
      next: (res) => {
        if (res) {
          this.userData = res.data;
        }
      },
      error: () => this._popupService.show('Error loading users', 'error'),
    });
  }

  async deletedUser(id: string) {
    const confirm = await this._popupService.confirm('Are you sure you want to delete this user?');
    if (!confirm) return;

    this._userService.deletedUser(id).subscribe({
      next: () => {
        this.userData = this.userData.filter((user) => user._id !== id);
        this._popupService.show('User deleted successfully', 'success');
      },
      error: () => this._popupService.show('Failed to delete user', 'error'),
    });
  }
  edit(user: IUserProfile) {
    this._router.navigate(['/dashboard/editAdmin', user._id]);
  }
}
