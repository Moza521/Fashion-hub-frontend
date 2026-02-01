import { Component, OnInit } from '@angular/core';
import { IUserProfile } from '../../../core/models/auth.model';
import { UserService } from '../../../core/services/user/user.service';
import { Auth } from '../../../core/services/auth/auth';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  profileData!: IUserProfile;
  constructor(
    private _userService: UserService,
    private _auth: Auth,
  ) {}

  ngOnInit() {
    const id = this._auth.returnDecoded()?._id;
    if (id) {
      this._userService.getUser(id).subscribe((res) => {
        if (res) {
          this.profileData = res.data;
        }
      });
    }
  }
}
